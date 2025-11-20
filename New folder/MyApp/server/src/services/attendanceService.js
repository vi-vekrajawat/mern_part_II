const Attendance = require('../models/Attendance');

async function checkIn({ userId, latitude, longitude }) {
	const checkInAt = new Date();
	const rec = await Attendance.create({ userId, checkInAt, checkInCoords: { latitude, longitude } });
	return rec;
}

async function checkOut({ id, latitude, longitude }) {
	const rec = await Attendance.findById(id);
	if (!rec) throw new Error('Not found');
	rec.checkOutAt = new Date();
	rec.checkOutCoords = { latitude, longitude };
	await rec.save();
	return rec;
}

async function listByUser({ userId, from, to }) {
	const q = { userId };
	if (from || to) {
		q.checkInAt = {};
		if (from) q.checkInAt.$gte = new Date(from);
		if (to) q.checkInAt.$lte = new Date(to);
	}
	return Attendance.find(q).sort({ checkInAt: -1 }).lean();
}

async function remove({ id }) {
	return Attendance.findByIdAndDelete(id);
}

module.exports = { checkIn, checkOut, listByUser, remove };

