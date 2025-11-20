const mongoose = require('mongoose');

const AttendanceSchema = new mongoose.Schema(
	{
		userId: { type: String, required: true, index: true },
		checkInAt: { type: Date, required: true },
		checkInCoords: { latitude: Number, longitude: Number },
		checkOutAt: { type: Date },
		checkOutCoords: { latitude: Number, longitude: Number },
	},
	{ timestamps: true }
);

module.exports = mongoose.model('Attendance', AttendanceSchema);

