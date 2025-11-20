const { register, login } = require('../services/authService');
const { signToken } = require('../middleware/auth');

async function postRegister(req, res) {
	try {
		const user = await register(req.body || {});
		const token = signToken(user);
		res.json({ token, user: { id: user._id.toString(), email: user.email, name: user.name } });
	} catch (e) {
		res.status(400).json({ error: e.message || 'Failed' });
	}
}

async function postLogin(req, res) {
	try {
		const user = await login(req.body || {});
		const token = signToken(user);
		res.json({ token, user: { id: user._id.toString(), email: user.email, name: user.name } });
	} catch (e) {
		res.status(401).json({ error: e.message || 'Unauthorized' });
	}
}

function postLogout(_req, res) {
	// stateless JWT: client deletes token
	res.json({ ok: true });
}

module.exports = { postRegister, postLogin, postLogout };

