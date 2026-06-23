import { validationResult } from 'express-validator';
import User from '../models/User.js';
import { signToken } from '../utils/token.js';

const sendValidation = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) { res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() }); return true; }
  return false;
};

export const register = async (req, res) => {
  if (sendValidation(req, res)) return;
  const { name, email, password } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: 'Email already registered' });
  const user = await User.create({ name, email, password });
  res.status(201).json({ token: signToken(user._id), user: { id: user._id, name: user.name, email: user.email } });
};

export const login = async (req, res) => {
  if (sendValidation(req, res)) return;
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.matchPassword(password))) return res.status(401).json({ message: 'Invalid email or password' });
  res.json({ token: signToken(user._id), user: { id: user._id, name: user.name, email: user.email } });
};

export const me = async (req, res) => res.json({ user: req.user });
