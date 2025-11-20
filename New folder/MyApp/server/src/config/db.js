const mongoose = require('mongoose');

const DEFAULT_ATLAS = process.env.DB_URL || process.env.MONGO_URL || 'mongodb+srv://infovivek123456:A5Yb2AIMTk5BqBrb@cluster0.2rjcwhy.mongodb.net/insta_clone?retryWrites=true&w=majority&appName=Cluster0';

async function connectDB() {
	const url = DEFAULT_ATLAS;
	const maskedUrl = url.replace(/:\/\/([^:]+):[^@]+@/, '://$1:*****@');
	console.log('Mongo URL:', maskedUrl);
	await mongoose.connect(url);
	console.log('Mongo connected');
}

module.exports = { connectDB };

