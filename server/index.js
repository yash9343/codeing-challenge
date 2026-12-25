const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const FILE = path.join(__dirname, 'credentials.json');
const BUILD = path.join(__dirname, '..', 'client', 'build');
app.use(express.json());

const readUsers = () =>
  fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : [];
const hash = (password, salt) =>
  crypto.scryptSync(password, salt, 64).toString('hex');

app.post('/api/signup', (req, res) => {
  const { fullName, email, password } = req.body || {};
  if (
    typeof fullName !== 'string' || !fullName.trim() ||
    typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    typeof password !== 'string' || password.length < 6
  ) {
    return res.status(400).json({ message: 'Please enter valid details' });
  }
  const users = readUsers();
  const mail = email.toLowerCase();
  if (users.some((u) => u.email === mail)) {
    return res.status(409).json({ message: 'Email already registered' });
  }
  const salt = crypto.randomBytes(16).toString('hex');
  users.push({ fullName: fullName.trim(), email: mail, salt, password: hash(password, salt) });
  fs.writeFileSync(FILE, JSON.stringify(users, null, 2));
  res.status(201).json({ message: 'Registered successfully' });
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body || {};
  const user = readUsers().find((u) => u.email === String(email).toLowerCase());
  if (!user || hash(String(password), user.salt) !== user.password) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }
  res.json({ fullName: user.fullName, email: user.email });
});

app.use(express.static(BUILD));
app.use((req, res) => res.sendFile(path.join(BUILD, 'index.html')));

app.listen(5000, () => console.log('API running on http://localhost:5000'));