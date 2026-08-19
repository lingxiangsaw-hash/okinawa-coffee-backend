const jwt = require('jsonwebtoken');

const SECRET = process.env.JWT_SECRET;
if (!SECRET) {
  console.warn('WARNING: JWT_SECRET is not set in .env — using an insecure fallback for local dev only.');
}

function signToken(userId) {
  return jwt.sign({ sub: userId }, SECRET || 'insecure-dev-secret', { expiresIn: '30d' });
}

function verifyToken(token) {
  return jwt.verify(token, SECRET || 'insecure-dev-secret');
}

module.exports = { signToken, verifyToken };
