import { Router } from 'express';
import { z } from 'zod';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const router = Router();

// 簡易インメモリDB（実運用ではDBに置き換え）
interface UserRecord {
  id: string;
  email: string;
  passwordHash: string;
  createdAt: number;
}
const users = new Map<string, UserRecord>();

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';
const JWT_EXPIRES = '7d';

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

const loginSchema = registerSchema;

function signAuthToken(userId: string) {
  return jwt.sign({ sub: userId }, JWT_SECRET, { expiresIn: JWT_EXPIRES });
}

router.post('/register', async (req, res) => {
  const parse = registerSchema.safeParse(req.body);
  if (!parse.success) {
    return res.status(400).json({ error: 'invalid_body', details: parse.error.flatten() });
  }
  const { email, password } = parse.data;
  const existing = Array.from(users.values()).find((u) => u.email === email.toLowerCase());
  if (existing) {
    return res.status(409).json({ error: 'email_in_use' });
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const id = cryptoRandomId();
  const record: UserRecord = {
    id,
    email: email.toLowerCase(),
    passwordHash,
    createdAt: Date.now(),
  };
  users.set(id, record);
  const token = signAuthToken(id);
  setAuthCookie(res, token);
  return res.status(201).json({ id, email: record.email });
});

router.post('/login', async (req, res) => {
  const parse = loginSchema.safeParse(req.body);
  if (!parse.success) {
    return res.status(400).json({ error: 'invalid_body', details: parse.error.flatten() });
  }
  const { email, password } = parse.data;
  const user = Array.from(users.values()).find((u) => u.email === email.toLowerCase());
  if (!user) return res.status(401).json({ error: 'invalid_credentials' });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: 'invalid_credentials' });
  const token = signAuthToken(user.id);
  setAuthCookie(res, token);
  return res.json({ id: user.id, email: user.email });
});

router.post('/logout', (req, res) => {
  res.clearCookie('auth', cookieOptions());
  return res.status(204).send();
});

router.get('/me', (req, res) => {
  const token = req.cookies?.auth as string | undefined;
  if (!token) return res.status(401).json({ authenticated: false });
  try {
    const payload = jwt.verify(token, JWT_SECRET) as { sub: string };
    const user = users.get(payload.sub);
    if (!user) return res.status(401).json({ authenticated: false });
    return res.json({ authenticated: true, id: user.id, email: user.email });
  } catch {
    return res.status(401).json({ authenticated: false });
  }
});

function cookieOptions() {
  const prod = process.env.NODE_ENV === 'production';
  return {
    httpOnly: true,
    sameSite: prod ? 'strict' as const : 'lax' as const,
    secure: prod,
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  };
}

function setAuthCookie(res: any, token: string) {
  res.cookie('auth', token, cookieOptions());
}

function cryptoRandomId() {
  return 'usr_' + Math.random().toString(36).slice(2, 10);
}

export default router;
