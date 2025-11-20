const bcrypt = require('bcryptjs');
const User = require('../models/User');

async function register({ email, password, name }) {
	const exists = await User.findOne({ email: new RegExp(`^${email}$`, 'i') });
	if (exists) throw new Error('Email already registered');
	const passwordHash = await bcrypt.hash(password, 10);
	const user = await User.create({ email, passwordHash, name });
	return user;
}

async function login({ email, password }) {
	let user = await User.findOne({ email: new RegExp(`^${email}$`, 'i') });
	if (!user) throw new Error('Invalid credentials');
	const ok = await bcrypt.compare(password, user.passwordHash);
	if (!ok) throw new Error('Invalid credentials');
	return user;
}

module.exports = { register, login };

