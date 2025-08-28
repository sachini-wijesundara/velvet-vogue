import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export function signToken(payload, opts = {}) {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: '7d', ...opts });
}

export function verifyToken(token) {
  return jwt.verify(token, env.JWT_SECRET);
}
