import bcrypt from 'bcryptjs';
import { z } from 'zod';
import User from '../models/User.js';
import { signToken } from '../utils/token.js';
const signupSchema = z.object({ name: z.string().trim().min(2).max(80), email: z.string().email(), password: z.string().min(8).max(72) });
export async function signup(req,res) {
  const data = signupSchema.parse(req.body); const email = data.email.toLowerCase();
  if (await User.exists({ email })) return res.status(409).json({ message: 'An account with this email already exists.' });
  const user = await User.create({ ...data, email, password: await bcrypt.hash(data.password, 12) });
  return res.status(201).json({ token: signToken(user), user: publicUser(user) });
}
export async function login(req,res) {
  const email = String(req.body.email || '').toLowerCase().trim(); const password = String(req.body.password || '');
  const user = await User.findOne({ email }).select('+password');
  if (!user || !user.password || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: 'Email or password is incorrect.' });
  if (!user.isActive) return res.status(403).json({ message: 'This account has been disabled.' });
  return res.json({ token: signToken(user), user: publicUser(user) });
}
export function me(req,res) { res.json({ user: publicUser(req.user) }); }
export function publicUser(user) { return { id: user._id, name: user.name, email: user.email, role: user.role, avatar: user.avatar }; }
