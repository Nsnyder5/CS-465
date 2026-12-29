const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

const User = mongoose.model('users');

const register = async (req, res) => {
  if (!req.body.name || !req.body.email || !req.body.password) {
    return res.status(400).json({ message: 'All fields (name, email, password) are required.' });
  }

  try {
    const existing = await User.findOne({ email: req.body.email.toLowerCase().trim() });
    if (existing) {
      return res.status(409).json({ message: 'An account with that email already exists.' });
    }

    const user = new User({
      name: req.body.name,
      email: req.body.email
    });
    user.setPassword(req.body.password);
    await user.save();

    const token = user.generateJwt();
    return res.status(201).json({ token });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
};

const login = async (req, res) => {
  if (!req.body.email || !req.body.password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  try {
    const user = await User.findOne({ email: req.body.email.toLowerCase().trim() });
    if (!user || !user.validPassword(req.body.password)) {
      return res.status(401).json({ message: 'Incorrect email or password.' });
    }

    const token = user.generateJwt();
    return res.status(200).json({ token });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
};

const authenticateJWT = (req, res, next) => {
  const authHeader = req.headers.authorization || '';
  const parts = authHeader.split(' ');

  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    return res.status(401).json({ message: 'Missing or malformed Authorization header.' });
  }

  jwt.verify(parts[1], process.env.JWT_SECRET || 'dev-only-change-in-env', (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: 'Invalid or expired token.' });
    }
    req.auth = decoded;
    next();
  });
};

module.exports = {
  register,
  login,
  authenticateJWT
};