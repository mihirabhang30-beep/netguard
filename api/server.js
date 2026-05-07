import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

import authRoutes from './auth.js';
import dashboardRoutes from './dashboard.js';
import threatRoutes from './threats.js';
import alertRoutes from './alerts.js';
import blockedRoutes from './blocked.js';
import adminRoutes from './admin.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '.env') });

const app = express();

app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/threats', threatRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/blocked', blockedRoutes);
app.use('/api/admin', adminRoutes);

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok', time: new Date().toISOString() }));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`\n${'='.repeat(50)}`);
  console.log(`  NetGuard API Server running on port ${PORT}`);
  console.log(`  http://localhost:${PORT}/api/health`);
  console.log(`${'='.repeat(50)}\n`);
});

export default app;
