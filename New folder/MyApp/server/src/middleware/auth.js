const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';

function auth(req, res, next) {
	const header = req.headers.authorization || '';
	const token = header.startsWith('Bearer ') ? header.slice(7) : null;
	if (!token) return res.status(401).json({ error: 'Unauthorized' });
	try {
		const payload = jwt.verify(token, JWT_SECRET);
		req.userId = payload.sub;
		next();
	} catch (e) {
		return res.status(401).json({ error: 'Unauthorized' });
	}
}

function signToken(user) {
	return jwt.sign({ sub: user._id?.toString?.() || user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
}

module.exports = { auth, signToken };

