const svc = require('../services/attendanceService');

async function postCheckIn(req, res) {
	try {
		const { latitude, longitude } = req.body || {};
		const rec = await svc.checkIn({ userId: req.userId, latitude, longitude });
		res.json({ id: rec._id.toString(), record: rec });
	} catch (e) {
		res.status(400).json({ error: e.message || 'Failed to check in' });
	}
}

async function patchCheckOut(req, res) {
	try {
		const { id } = req.params;
		const { latitude, longitude } = req.body || {};
		const rec = await svc.checkOut({ id, latitude, longitude });
		res.json({ id: rec._id.toString(), record: rec });
	} catch (e) {
		res.status(400).json({ error: e.message || 'Failed to check out' });
	}
}

async function getUserRecords(req, res) {
	try {
		const { id } = req.params;
		const { from, to } = req.query || {};
		const records = await svc.listByUser({ userId: id, from, to });
		res.json({ records });
	} catch (e) {
		res.status(400).json({ error: e.message || 'Failed to list' });
	}
}

async function deleteRecord(req, res) {
	try {
		const { id } = req.params;
		await svc.remove({ id });
		res.json({ ok: true });
	} catch (e) {
		res.status(400).json({ error: e.message || 'Failed to delete' });
	}
}

module.exports = { postCheckIn, patchCheckOut, getUserRecords, deleteRecord };

