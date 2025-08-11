import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import path from 'path';
import authRouter from './routes/auth';

const app = express();
const PORT = process.env.PORT || 5173;
const CLIENT_DIR = path.resolve(__dirname, '../../');

app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: true,
  credentials: true,
}));

app.use('/api/auth', authRouter);

// 静的ファイル: プロジェクト直下(上位ディレクトリ)の index.html を配信
app.use(express.static(CLIENT_DIR));

app.get(/.*/, (_req, res) => {
  res.sendFile(path.join(CLIENT_DIR, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
