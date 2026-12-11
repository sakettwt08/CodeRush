import express from 'express';

export const app = express();
app.use(express.json({ limit: '50kb' }));
app.get('/api/health', (req, res) => res.json({ ok: true }));
