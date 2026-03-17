/**
 * Özkök Temizlik - API ve statik dosya sunucusu
 * İçerik CRUD, giriş ve görsel yükleme
 */
require('dotenv').config();
const path = require('path');
const fs = require('fs');
const express = require('express');
const cookieParser = require('cookie-parser');
const multer = require('multer');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
const CONTENT_FILE = path.join(__dirname, 'data', 'content.json');
const RESERVATIONS_FILE = path.join(__dirname, 'data', 'reservations.json');
const UPLOAD_DIR = path.join(__dirname, 'uploads');
const SESSION_COOKIE = 'ozkok_admin_session';
const SESSION_SECRET = process.env.SESSION_SECRET || 'ozkok-secret-change-in-production';

if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, UPLOAD_DIR);
  },
  filename: function (req, file, cb) {
    const ext = (file.originalname && path.extname(file.originalname)) || '.jpg';
    cb(null, Date.now() + '-' + Math.random().toString(36).slice(2) + ext);
  }
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

app.use(cookieParser());
app.use(express.json({ limit: '2mb' }));
// Admin route MUST be before static so GET /admin is handled correctly
app.get('/admin', function (req, res) {
  res.sendFile(path.join(__dirname, 'admin', 'index.html'));
});
app.get('/admin/', function (req, res) {
  res.redirect(301, '/admin');
});
app.use(express.static(__dirname));
app.use('/uploads', express.static(UPLOAD_DIR));

function readContent() {
  try {
    const raw = fs.readFileSync(CONTENT_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (e) {
    return {};
  }
}

const CONTENT_FALLBACK_FILE = path.join(__dirname, 'data', 'content-fallback.js');

function writeContent(data) {
  const dir = path.dirname(CONTENT_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const json = JSON.stringify(data, null, 2);
  fs.writeFileSync(CONTENT_FILE, json, 'utf8');
  fs.writeFileSync(CONTENT_FALLBACK_FILE, 'window.__CONTENT_FALLBACK__=' + json + ';', 'utf8');
}

function readReservations() {
  try {
    const raw = fs.readFileSync(RESERVATIONS_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (e) {
    return { reservations: [] };
  }
}

function writeReservations(data) {
  const dir = path.dirname(RESERVATIONS_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(RESERVATIONS_FILE, JSON.stringify(data, null, 2), 'utf8');
}

// E-posta gönderimi (SMTP .env'de tanımlıysa kullanılır)
let mailTransporter = null;
if (process.env.SMTP_HOST && process.env.SMTP_USER) {
  try {
    mailTransporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587', 10),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS || ''
      }
    });
  } catch (e) {
    console.warn('SMTP yapılandırması atlandı:', e.message);
  }
}

function sendApprovalEmail(reservation, callback) {
  if (!mailTransporter || !reservation.email) {
    return callback(null, false);
  }
  const subject = 'Randevunuz Onaylandı – Özkök Temizlik';
  const body = 'Sayın ' + (reservation.name || 'Müşterimiz') + ',\n\n' +
    'Randevu talebiniz onaylanmıştır.\n\n' +
    'Özet:\n' +
    '- Paket: ' + (reservation.packageName || '') + '\n' +
    '- Tarih: ' + (reservation.date || '') + '\n' +
    '- Saat: ' + (reservation.timeSlot || '') + '\n\n' +
    'Sorularınız için bize ulaşabilirsiniz.\n\n' +
    'Özkök Temizlik';
  const mailOptions = {
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to: reservation.email,
    subject: subject,
    text: body
  };
  mailTransporter.sendMail(mailOptions, function (err) {
    callback(err, !err);
  });
}

// Randevu için kullanılan saat dilimleri (başka biri tarafından alınmasın diye bloklanacak)
const RESERVATION_SLOTS = ['09:00-12:00', '12:00-15:00', '15:00-18:00'];

function isLoggedIn(req) {
  const token = req.cookies[SESSION_COOKIE];
  if (!token) return false;
  try {
    const decoded = Buffer.from(token, 'base64').toString('utf8');
    const [secret] = decoded.split('|');
    return secret === SESSION_SECRET;
  } catch {
    return false;
  }
}

function requireAuth(req, res, next) {
  if (isLoggedIn(req)) return next();
  res.status(401).json({ error: 'Yetkisiz' });
}

// --- API: İçerik (herkese açık okuma)
app.get('/api/content', function (req, res) {
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  res.set('Pragma', 'no-cache');
  res.set('Expires', '0');
  res.json(readContent());
});

// --- API: İçerik güncelleme (sadece giriş yapmış admin)
app.post('/api/content', requireAuth, function (req, res) {
  const body = req.body;
  if (!body || typeof body !== 'object') {
    return res.status(400).json({ error: 'Geçersiz veri' });
  }
  const existing = readContent();
  const merged = deepMerge(existing, body);
  writeContent(merged);
  res.json({ ok: true });
});

function deepMerge(target, source) {
  if (source === undefined) return target;
  if (source === null || typeof source !== 'object') return source;
  const out = Array.isArray(source) ? source.slice() : { ...target };
  for (const key of Object.keys(source)) {
    if (source[key] != null && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      out[key] = deepMerge((target && target[key]) || {}, source[key]);
    } else {
      out[key] = source[key];
    }
  }
  return out;
}

// --- API: Görsel yükleme
app.post('/api/upload', requireAuth, upload.single('file'), function (req, res) {
  if (!req.file) return res.status(400).json({ error: 'Dosya yok' });
  const url = 'uploads/' + req.file.filename;
  res.json({ url });
});

// --- API: Giriş
app.post('/api/login', function (req, res) {
  const { password } = req.body || {};
  if (password !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Şifre hatalı' });
  }
  const token = Buffer.from(SESSION_SECRET + '|' + Date.now(), 'utf8').toString('base64');
  res.cookie(SESSION_COOKIE, token, { httpOnly: true, maxAge: 7 * 24 * 60 * 60 * 1000, path: '/' });
  res.json({ ok: true });
});

// --- API: Çıkış
app.post('/api/logout', function (req, res) {
  res.clearCookie(SESSION_COOKIE, { path: '/' });
  res.json({ ok: true });
});

// --- API: Oturum kontrolü
app.get('/api/me', function (req, res) {
  res.json({ loggedIn: isLoggedIn(req) });
});

// --- API: Rezervasyon (randevu) sistemi

// Dolu saatleri döndür (onaylı veya bekleyen randevular; aynı gün/saat başkasına verilmesin)
app.get('/api/availability', function (req, res) {
  const date = req.query.date;
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return res.status(400).json({ error: 'Geçerli bir tarih gerekli (YYYY-MM-DD)' });
  }
  const data = readReservations();
  const list = (data.reservations || []).filter(function (r) {
    return r.date === date && (r.status === 'approved' || r.status === 'pending');
  });
  const taken = list.map(function (r) { return r.timeSlot; }).filter(Boolean);
  res.json({ date, taken });
});

// Müşteri randevu talebi oluşturur (beklemede)
app.post('/api/reservations', function (req, res) {
  const body = req.body || {};
  const packageId = body.packageId || body.package_id;
  const packageName = body.packageName || body.package_name || '';
  const date = body.date;
  const timeSlot = body.timeSlot || body.time_slot;
  const name = body.name || '';
  const email = body.email || '';
  const phone = body.phone || '';
  const note = body.note || '';

  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return res.status(400).json({ error: 'Geçerli bir tarih seçin (YYYY-MM-DD).' });
  }
  if (!timeSlot || !RESERVATION_SLOTS.includes(timeSlot)) {
    return res.status(400).json({ error: 'Geçerli bir saat dilimi seçin.' });
  }
  if (!name.trim()) return res.status(400).json({ error: 'Ad soyad gerekli.' });
  if (!email.trim()) return res.status(400).json({ error: 'E-posta gerekli.' });

  const data = readReservations();
  if (!data.reservations) data.reservations = [];
  const conflict = data.reservations.some(function (r) {
    return r.date === date && r.timeSlot === timeSlot && (r.status === 'approved' || r.status === 'pending');
  });
  if (conflict) {
    return res.status(409).json({ error: 'Bu tarih ve saat için zaten bir randevu mevcut. Lütfen başka bir saat seçin.' });
  }

  const id = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
  data.reservations.push({
    id,
    packageId: String(packageId || ''),
    packageName: String(packageName).trim(),
    date,
    timeSlot,
    name: String(name).trim(),
    email: String(email).trim(),
    phone: String(phone).trim(),
    note: String(note).trim(),
    status: 'pending',
    createdAt: new Date().toISOString(),
    approvedAt: null,
    notifiedAt: null
  });
  writeReservations(data);
  res.status(201).json({ ok: true, id, message: 'Randevu talebiniz alındı. Onay sonrası bilgilendirileceksiniz.' });
});

// Admin: tüm randevuları listele
app.get('/api/reservations', requireAuth, function (req, res) {
  const data = readReservations();
  const list = (data.reservations || []).sort(function (a, b) {
    return (a.date + a.timeSlot).localeCompare(b.date + b.timeSlot);
  });
  res.json({ reservations: list });
});

// Admin: randevu onayla (e-posta gönderilir; müşteriye WhatsApp/mailto linkleri admin panelde)
app.patch('/api/reservations/:id/approve', requireAuth, function (req, res) {
  const id = req.params.id;
  const data = readReservations();
  const list = data.reservations || [];
  const idx = list.findIndex(function (r) { return r.id === id; });
  if (idx === -1) return res.status(404).json({ error: 'Randevu bulunamadı.' });
  list[idx].status = 'approved';
  list[idx].approvedAt = new Date().toISOString();
  list[idx].notifiedAt = new Date().toISOString();
  writeReservations(data);
  const reservation = list[idx];
  sendApprovalEmail(reservation, function (err, sent) {
    if (err) console.warn('Onay e-postası gönderilemedi:', err.message);
    res.json({
      ok: true,
      reservation: reservation,
      emailSent: !!sent
    });
  });
});

// Admin: randevu reddet
app.patch('/api/reservations/:id/reject', requireAuth, function (req, res) {
  const id = req.params.id;
  const data = readReservations();
  const list = data.reservations || [];
  const idx = list.findIndex(function (r) { return r.id === id; });
  if (idx === -1) return res.status(404).json({ error: 'Randevu bulunamadı.' });
  list[idx].status = 'rejected';
  writeReservations(data);
  res.json({ ok: true });
});

// Admin: randevu sil
app.delete('/api/reservations/:id', requireAuth, function (req, res) {
  const id = req.params.id;
  const data = readReservations();
  const list = data.reservations || [];
  const idx = list.findIndex(function (r) { return r.id === id; });
  if (idx === -1) return res.status(404).json({ error: 'Randevu bulunamadı.' });
  list.splice(idx, 1);
  writeReservations(data);
  res.json({ ok: true });
});

// Admin: randevu tarih/saat güncelle
app.patch('/api/reservations/:id', requireAuth, function (req, res) {
  const id = req.params.id;
  const body = req.body || {};
  const newDate = body.date;
  const newTimeSlot = body.timeSlot || body.time_slot;
  const data = readReservations();
  const list = data.reservations || [];
  const idx = list.findIndex(function (r) { return r.id === id; });
  if (idx === -1) return res.status(404).json({ error: 'Randevu bulunamadı.' });
  const r = list[idx];
  const date = newDate !== undefined && newDate !== null ? String(newDate).trim() : r.date;
  const timeSlot = newTimeSlot !== undefined && newTimeSlot !== null ? String(newTimeSlot).trim() : r.timeSlot;
  if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) return res.status(400).json({ error: 'Geçerli bir tarih girin (YYYY-MM-DD).' });
  if (timeSlot && !RESERVATION_SLOTS.includes(timeSlot)) return res.status(400).json({ error: 'Geçerli bir saat dilimi seçin.' });
  const conflict = list.some(function (x, i) {
    return i !== idx && x.date === date && x.timeSlot === timeSlot && (x.status === 'approved' || x.status === 'pending');
  });
  if (conflict) return res.status(409).json({ error: 'Bu tarih ve saat için zaten başka bir randevu var.' });
  r.date = date;
  r.timeSlot = timeSlot;
  writeReservations(data);
  res.json({ ok: true, reservation: r });
});

// --- Admin paneli tek sayfa (yukarıda tanımlı, static'ten önce)

function startServer(port) {
  const maxTry = Math.min(PORT + 10, 65535);
  const server = app.listen(port, function () {
    console.log('Özkök Temizlik sunucusu http://localhost:' + port + ' adresinde çalışıyor.');
    console.log('Admin paneli: http://localhost:' + port + '/admin');
  });
  server.on('error', function (err) {
    if (err.code === 'EADDRINUSE' && port < maxTry) {
      console.warn('Port ' + port + ' kullanımda, port ' + (port + 1) + ' deneniyor...');
      startServer(port + 1);
    } else {
      throw err;
    }
  });
}
startServer(PORT);
