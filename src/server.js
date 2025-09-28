import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import announcementsRoutes from './routes/announcementsRoutes.js';

const app = express();

app.use(cors({
  origin: [
    'http://localhost:5173',
    (globalThis.process?.env?.FRONTEND_ORIGIN) || '*'
  ]
}));
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'GoBasera Announcements API' });
});

app.use('/announcements', announcementsRoutes);

// Global error handler
app.use((err, req, res) => {
  console.error(err);
  res.status(500).json({ message: 'Internal Server Error' });
});

const PORT = (globalThis.process?.env?.PORT) || 4000;
app.listen(PORT, () => console.log(`API running on port ${PORT}`));
