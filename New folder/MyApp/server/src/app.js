const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { connectDB } = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const attendanceRoutes = require('./routes/attendanceRoutes');

async function createApp() {
	await connectDB();
	const app = express();
	app.use(cors());
	app.use(express.json());

	app.get('/health', (req, res) => res.json({ ok: true }));
	app.use('/auth', authRoutes);
	app.use('/attendance', attendanceRoutes);

	app.use((err, _req, res, _next) => {
		console.error(err);
		res.status(500).json({ error: 'Server error' });
	});
	return app;
}

module.exports = { createApp };

