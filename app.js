const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: process.env.SESSION_SECRET || 'bt03-secret-demo',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, maxAge: 30 * 60 * 1000 }
}));

// Dem tong so yeu cau gui den server
let requestCount = 0;
app.use((req, res, next) => {
  requestCount += 1;
  req.requestCount = requestCount;
  next();
});

// Ghi nhat ky: thoi gian, phuong thuc HTTP va duong dan
app.use((req, res, next) => {
  const time = new Date().toLocaleString('vi-VN');
  console.log(`[${time}] ${req.method} ${req.originalUrl}`);
  next();
});

app.get('/', (req, res) => {
  res.status(200).render('home', { title: 'Trang chủ' });
});

app.get('/news', (req, res) => {
  res.status(200).render('news', { title: 'Tin tức' });
});

// Trang dang nhap quan tri, ma truy cap mo phong la 123456
app.get('/admin/login', (req, res) => {
  res.status(200).render('login', { title: 'Đăng nhập quản trị', error: null });
});

app.post('/admin/login', (req, res) => {
  if (req.body.accessCode === '123456') {
    req.session.isAdmin = true;
    return res.redirect('/admin');
  }
  res.status(403).render('login', {
    title: 'Đăng nhập quản trị',
    error: 'Mã truy cập không đúng. Vui lòng thử lại.'
  });
});

// Middleware kiem soat truy cap trang quan tri
function requireAdmin(req, res, next) {
  if (req.session.isAdmin) return next();
  return res.status(403).render('forbidden', { title: '403 - Bị từ chối truy cập' });
}

app.get('/admin', requireAdmin, (req, res) => {
  res.status(200).render('admin', { title: 'Quản trị hệ thống' });
});

app.post('/admin/logout', requireAdmin, (req, res) => {
  req.session.destroy(() => res.redirect('/'));
});

// Trang thong ke so luong request
app.get('/stats', (req, res) => {
  res.status(200).render('stats', {
    title: 'Thống kê truy cập',
    requestCount
  });
});

// Xu ly duong dan khong ton tai
app.use((req, res) => {
  res.status(404).render('notfound', { title: '404 - Không tìm thấy trang' });
});

// Middleware xu ly loi he thong
app.use((err, req, res, next) => {
  console.error('SERVER ERROR:', err.stack);
  res.status(500).render('error', { title: '500 - Lỗi máy chủ' });
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
  console.log('Mã truy cập quản trị demo: 123456');
});
