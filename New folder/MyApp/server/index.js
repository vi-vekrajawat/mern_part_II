// const express = require('express');
// const cors = require('cors');
// const jwt = require('jsonwebtoken');
// const bcrypt = require('bcryptjs');
// const mongoose = require('mongoose');
// require('dotenv').config();

// const APP_PORT = process.env.PORT || 4000;
// const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';

// const app = express();
// app.use(cors());
// app.use(express.json());

// // DB setup (MongoDB)
// const DEFAULT_ATLAS = 'mongodb+srv://infovivek123456:A5Yb2AIMTk5BqBrb@cluster0.2rjcwhy.mongodb.net/insta_clone?retryWrites=true&w=majority&appName=Cluster0';
// const MONGO_URL = process.env.DB_URL || process.env.MONGO_URL || DEFAULT_ATLAS;
// const maskedUrl = MONGO_URL.replace(/:\/\/([^:]+):[^@]+@/, '://$1:*****@');
// console.log('Using Mongo URL:', maskedUrl);

// const UserSchema = new mongoose.Schema({
//   email: { type: String, required: true, unique: true },
//   passwordHash: { type: String, required: true },
// }, { timestamps: true });

// const AttendanceSchema = new mongoose.Schema({
//   // store as string to support legacy UUIDs and ObjectId strings seamlessly
//   userId: { type: String, required: true, index: true },
//   type: { type: String, enum: ['in', 'out'], required: true },
//   at: { type: Date, required: true },
//   coords: {
//     latitude: Number,
//     longitude: Number,
//   },
// }, { timestamps: true, index: true });

// const User = mongoose.model('User', UserSchema);
// const Attendance = mongoose.model('Attendance', AttendanceSchema);

// function signToken(user) {
//   return jwt.sign({ sub: user._id.toString(), email: user.email }, JWT_SECRET, { expiresIn: '7d' });
// }

// function authMiddleware(req, res, next) {
//   const header = req.headers.authorization || '';
//   const token = header.startsWith('Bearer ') ? header.slice(7) : null;
//   if (!token) return res.status(401).json({ error: 'Unauthorized' });
//   try {
//     const payload = jwt.verify(token, JWT_SECRET);
//     req.userId = payload.sub;
//     next();
//   } catch {
//     return res.status(401).json({ error: 'Unauthorized' });
//   }
// }

// // Auth routes
// app.post('/auth/signup', async (req, res) => {
//   const { email, password } = req.body || {};
//   if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
//   const exists = await User.findOne({ email: new RegExp(`^${email}$`, 'i') });
//   if (exists) return res.status(409).json({ error: 'Email already registered' });
//   const passwordHash = await bcrypt.hash(password, 10);
//   const user = await User.create({ email, passwordHash });
//   const token = signToken(user);
//   return res.json({ token, user: { id: user._id.toString(), email: user.email } });
// });

// app.post('/auth/login', async (req, res) => {
//   const { email, password } = req.body || {};
//   if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
//   let user = await User.findOne({ email: new RegExp(`^${email}$`, 'i') });
//   if (!user) {
//     // bootstrap admin on first login if credentials match
//     if (String(email).toLowerCase() === 'admin@gmail.com' && String(password) === '12345') {
//       const passwordHash = await bcrypt.hash(password, 10);
//       user = await User.create({ email: 'admin@gmail.com', passwordHash });
//     } else {
//       return res.status(401).json({ error: 'Invalid credentials' });
//     }
//   }
//   const ok = await bcrypt.compare(password, user.passwordHash);
//   if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
//   const token = signToken(user);
//   return res.json({ token, user: { id: user._id.toString(), email: user.email } });
// });

// app.get('/me', authMiddleware, async (req, res) => {
//   const user = await User.findById(req.userId);
//   if (!user) return res.status(404).json({ error: 'Not found' });
//   res.json({ id: user._id.toString(), email: user.email });
// });

// // Attendance routes
// app.post('/attendance/check-in', authMiddleware, async (req, res) => {
//   const { latitude, longitude } = req.body || {};
//   const at = new Date();
//   await Attendance.create({ userId: req.userId, type: 'in', at, coords: { latitude, longitude } });
//   res.json({ ok: true, at });
// });

// app.post('/attendance/check-out', authMiddleware, async (req, res) => {
//   const { latitude, longitude } = req.body || {};
//   const at = new Date();
//   await Attendance.create({ userId: req.userId, type: 'out', at, coords: { latitude, longitude } });
//   res.json({ ok: true, at });
// });

// app.get('/attendance/my', authMiddleware, async (req, res) => {
//   const { from, to } = req.query || {};
//   const q = { userId: req.userId };
//   const dateFilter = {};
//   if (from) dateFilter.$gte = new Date(String(from));
//   if (to) dateFilter.$lte = new Date(String(to));
//   if (Object.keys(dateFilter).length) q.at = dateFilter;
//   const records = await Attendance.find(q).sort({ at: -1 }).lean();
//   res.json({ records });
// });

// app.get('/health', (req, res) => res.json({ ok: true }));

// mongoose.connect(MONGO_URL).then(() => {
//   console.log('MongoDB connected');
//   app.listen(APP_PORT, '0.0.0.0', () => console.log(`API listening on http://0.0.0.0:${APP_PORT}`));
// }).catch((e) => {
//   console.error('Mongo connection error', e);
//   process.exit(1);
// });

// const express = require('express');
// const cors = require('cors');
// const jwt = require('jsonwebtoken');
// const bcrypt = require('bcryptjs');
// const mongoose = require('mongoose');
// require('dotenv').config();

// const APP_PORT = process.env.PORT || 4000;
// const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';

// const app = express();
// app.use(cors());
// app.use(express.json());

// // DB setup (MongoDB)
// const DEFAULT_ATLAS = 'mongodb+srv://infovivek123456:A5Yb2AIMTk5BqBrb@cluster0.2rjcwhy.mongodb.net/insta_clone?retryWrites=true&w=majority&appName=Cluster0';
// const MONGO_URL = process.env.DB_URL || process.env.MONGO_URL || DEFAULT_ATLAS;
// const maskedUrl = MONGO_URL.replace(/:\/\/([^:]+):[^@]+@/, '://$1:*****@');
// console.log('Using Mongo URL:', maskedUrl);

// const UserSchema = new mongoose.Schema({
//   email: { type: String, required: true, unique: true },
//   passwordHash: { type: String, required: true },
// }, { timestamps: true });

// const AttendanceSchema = new mongoose.Schema({
//   userId: { type: String, required: true, index: true },
//   type: { type: String, enum: ['in', 'out'], required: true },
//   at: { type: Date, required: true },
//   coords: {
//     latitude: Number,
//     longitude: Number,
//   },
// }, { timestamps: true, index: true });

// const User = mongoose.model('User', UserSchema);
// const Attendance = mongoose.model('Attendance', AttendanceSchema);

// function signToken(user) {
//   return jwt.sign({ sub: user._id.toString(), email: user.email }, JWT_SECRET, { expiresIn: '7d' });
// }

// function authMiddleware(req, res, next) {
//   const header = req.headers.authorization || '';
//   const token = header.startsWith('Bearer ') ? header.slice(7) : null;
//   if (!token) return res.status(401).json({ error: 'Unauthorized' });
//   try {
//     const payload = jwt.verify(token, JWT_SECRET);
//     req.userId = payload.sub;
//     next();
//   } catch {
//     return res.status(401).json({ error: 'Unauthorized' });
//   }
// }

// // Auth routes
// app.post('/auth/signup', async (req, res) => {
//   const { email, password } = req.body || {};
//   if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
//   const exists = await User.findOne({ email: new RegExp(`^${email}$`, 'i') });
//   if (exists) return res.status(409).json({ error: 'Email already registered' });
//   const passwordHash = await bcrypt.hash(password, 10);
//   const user = await User.create({ email, passwordHash });
//   const token = signToken(user);
//   return res.json({ token, user: { id: user._id.toString(), email: user.email } });
// });

// app.post('/auth/login', async (req, res) => {
//   const { email, password } = req.body || {};
//   if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
//   let user = await User.findOne({ email: new RegExp(`^${email}$`, 'i') });
//   if (!user) {
//     if (String(email).toLowerCase() === 'admin@gmail.com' && String(password) === '12345') {
//       const passwordHash = await bcrypt.hash(password, 10);
//       user = await User.create({ email: 'admin@gmail.com', passwordHash });
//     } else {
//       return res.status(401).json({ error: 'Invalid credentials' });
//     }
//   }
//   const ok = await bcrypt.compare(password, user.passwordHash);
//   if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
//   const token = signToken(user);
//   return res.json({ token, user: { id: user._id.toString(), email: user.email } });
// });

// app.get('/me', authMiddleware, async (req, res) => {
//   const user = await User.findById(req.userId);
//   if (!user) return res.status(404).json({ error: 'Not found' });
//   res.json({ id: user._id.toString(), email: user.email });
// });

// // Attendance routes - FIXED
// app.post('/attendance/check-in', authMiddleware, async (req, res) => {
//   const { latitude, longitude } = req.body || {};
//   console.log('✅ Check-in received:', { latitude, longitude, type: typeof latitude, userId: req.userId });
  
//   const at = new Date();
//   const record = { 
//     userId: req.userId, 
//     type: 'in', 
//     at 
//   };
  
//   // Only save coords if both values are valid numbers
//   if (typeof latitude === 'number' && typeof longitude === 'number' && 
//       !isNaN(latitude) && !isNaN(longitude)) {
//     record.coords = { latitude, longitude };
//     console.log('✅ Coords will be saved:', record.coords);
//   } else {
//     console.log('⚠️ Coords not valid, skipping');
//   }
  
//   const saved = await Attendance.create(record);
//   console.log('✅ Saved record:', saved);
//   res.json({ ok: true, at, record: saved });
// });

// app.post('/attendance/check-out', authMiddleware, async (req, res) => {
//   const { latitude, longitude } = req.body || {};
//   console.log('✅ Check-out received:', { latitude, longitude, type: typeof latitude, userId: req.userId });
  
//   const at = new Date();
//   const record = { 
//     userId: req.userId, 
//     type: 'out', 
//     at 
//   };
  
//   // Only save coords if both values are valid numbers
//   if (typeof latitude === 'number' && typeof longitude === 'number' && 
//       !isNaN(latitude) && !isNaN(longitude)) {
//     record.coords = { latitude, longitude };
//     console.log('✅ Coords will be saved:', record.coords);
//   } else {
//     console.log('⚠️ Coords not valid, skipping');
//   }
  
//   const saved = await Attendance.create(record);
//   console.log('✅ Saved record:', saved);
//   res.json({ ok: true, at, record: saved });
// });

// app.get('/attendance/my', authMiddleware, async (req, res) => {
//   const { from, to } = req.query || {};
//   const q = { userId: req.userId };
//   const dateFilter = {};
//   if (from) dateFilter.$gte = new Date(String(from));
//   if (to) dateFilter.$lte = new Date(String(to));
//   if (Object.keys(dateFilter).length) q.at = dateFilter;
//   const records = await Attendance.find(q).sort({ at: -1 }).lean();
//   res.json({ records });
// });

// app.get('/health', (req, res) => res.json({ ok: true }));

// mongoose.connect(MONGO_URL).then(() => {
//   console.log('MongoDB connected');
//   app.listen(APP_PORT, '0.0.0.0', () => console.log(`API listening on http://0.0.0.0:${APP_PORT}`));
// }).catch((e) => {
//   console.error('Mongo connection error', e);
//   process.exit(1);
// });

const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
require('dotenv').config();

const APP_PORT = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';

const app = express();
app.use(cors());
app.use(express.json());

// DB setup (MongoDB)
const DEFAULT_ATLAS = 'mongodb+srv://infovivek123456:A5Yb2AIMTk5BqBrb@cluster0.2rjcwhy.mongodb.net/attendance_app?retryWrites=true&w=majority&appName=Cluster0';
const MONGO_URL = process.env.DB_URL || process.env.MONGO_URL || DEFAULT_ATLAS;
const maskedUrl = MONGO_URL.replace(/:\/\/([^:]+):[^@]+@/, '://$1:*****@');
console.log('Using Mongo URL:', maskedUrl);

// Define Schemas with proper configuration
const UserSchema = new mongoose.Schema({
  email: { 
    type: String, 
    required: true, 
    unique: true,
    lowercase: true,
    trim: true,
    index: true 
  },
  passwordHash: { 
    type: String, 
    required: true 
  },
}, { 
  timestamps: true,
  collection: 'users' // Explicitly set collection name
});

const AttendanceSchema = new mongoose.Schema({
  userId: { 
    type: String, 
    required: true, 
    index: true 
  },
  type: { 
    type: String, 
    enum: ['in', 'out'], 
    required: true 
  },
  at: { 
    type: Date, 
    required: true,
    index: true 
  },
  coords: {
    latitude: { 
      type: Number,
      required: false 
    },
    longitude: { 
      type: Number,
      required: false 
    },
  },
}, { 
  timestamps: true,
  collection: 'attendance' // Explicitly set collection name
});

// Create compound index for better query performance
AttendanceSchema.index({ userId: 1, at: -1 });

const User = mongoose.model('User', UserSchema);
const Attendance = mongoose.model('Attendance', AttendanceSchema);

function signToken(user) {
  return jwt.sign(
    { sub: user._id.toString(), email: user.email }, 
    JWT_SECRET, 
    { expiresIn: '7d' }
  );
}

function authMiddleware(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  
  if (!token) {
    console.log('❌ No token provided');
    return res.status(401).json({ error: 'Unauthorized - No token provided' });
  }
  
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.userId = payload.sub;
    req.userEmail = payload.email;
    console.log('✅ Auth successful for user:', req.userEmail);
    next();
  } catch (err) {
    console.log('❌ Invalid token:', err.message);
    return res.status(401).json({ error: 'Unauthorized - Invalid token' });
  }
}

// Auth routes
app.post('/auth/signup', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }
    
    if (password.length < 4) {
      return res.status(400).json({ error: 'Password must be at least 4 characters' });
    }
    
    const emailLower = email.toLowerCase().trim();
    
    // Check if user already exists
    const exists = await User.findOne({ email: emailLower });
    if (exists) {
      console.log('❌ Email already registered:', emailLower);
      return res.status(409).json({ error: 'Email already registered' });
    }
    
    // Hash password and create user
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ email: emailLower, passwordHash });
    
    console.log('✅ New user created:', emailLower, 'ID:', user._id.toString());
    
    const token = signToken(user);
    return res.json({ 
      token, 
      user: { 
        id: user._id.toString(), 
        email: user.email 
      } 
    });
  } catch (err) {
    console.error('❌ Signup error:', err);
    return res.status(500).json({ error: 'Server error during signup' });
  }
});

app.post('/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }
    
    const emailLower = email.toLowerCase().trim();
    
    // Find user
    let user = await User.findOne({ email: emailLower });
    
    // Auto-create admin if logging in as admin
    if (!user && emailLower === 'admin@gmail.com' && password === '12345') {
      console.log('📝 Creating default admin user');
      const passwordHash = await bcrypt.hash(password, 10);
      user = await User.create({ email: emailLower, passwordHash });
    }
    
    if (!user) {
      console.log('❌ User not found:', emailLower);
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // Verify password
    const passwordMatch = await bcrypt.compare(password, user.passwordHash);
    if (!passwordMatch) {
      console.log('❌ Invalid password for:', emailLower);
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    console.log('✅ Login successful:', emailLower);
    
    const token = signToken(user);
    return res.json({ 
      token, 
      user: { 
        id: user._id.toString(), 
        email: user.email 
      } 
    });
  } catch (err) {
    console.error('❌ Login error:', err);
    return res.status(500).json({ error: 'Server error during login' });
  }
});

app.get('/me', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ 
      id: user._id.toString(), 
      email: user.email 
    });
  } catch (err) {
    console.error('❌ /me error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// Attendance routes
app.post('/attendance/check-in', authMiddleware, async (req, res) => {
  try {
    const { latitude, longitude } = req.body || {};
    console.log('📥 Check-in request:', { 
      userId: req.userId, 
      email: req.userEmail,
      latitude, 
      longitude, 
      latType: typeof latitude,
      lonType: typeof longitude
    });
    
    const at = new Date();
    const record = { 
      userId: req.userId, 
      type: 'in', 
      at 
    };
    
    // Save coords if valid
    if (typeof latitude === 'number' && typeof longitude === 'number' && 
        !isNaN(latitude) && !isNaN(longitude)) {
      record.coords = { latitude, longitude };
      console.log('✅ Coords will be saved:', record.coords);
    } else {
      console.log('⚠️ No valid coords provided, saving without location');
    }
    
    const saved = await Attendance.create(record);
    console.log('✅ Check-in saved:', saved._id.toString());
    
    res.json({ 
      ok: true, 
      at: saved.at, 
      record: {
        id: saved._id.toString(),
        type: saved.type,
        at: saved.at,
        coords: saved.coords
      }
    });
  } catch (err) {
    console.error('❌ Check-in error:', err);
    return res.status(500).json({ error: 'Failed to check in' });
  }
});

app.post('/attendance/check-out', authMiddleware, async (req, res) => {
  try {
    const { latitude, longitude } = req.body || {};
    console.log('📥 Check-out request:', { 
      userId: req.userId,
      email: req.userEmail,
      latitude, 
      longitude,
      latType: typeof latitude,
      lonType: typeof longitude
    });
    
    const at = new Date();
    const record = { 
      userId: req.userId, 
      type: 'out', 
      at 
    };
    
    // Save coords if valid
    if (typeof latitude === 'number' && typeof longitude === 'number' && 
        !isNaN(latitude) && !isNaN(longitude)) {
      record.coords = { latitude, longitude };
      console.log('✅ Coords will be saved:', record.coords);
    } else {
      console.log('⚠️ No valid coords provided, saving without location');
    }
    
    const saved = await Attendance.create(record);
    console.log('✅ Check-out saved:', saved._id.toString());
    
    res.json({ 
      ok: true, 
      at: saved.at, 
      record: {
        id: saved._id.toString(),
        type: saved.type,
        at: saved.at,
        coords: saved.coords
      }
    });
  } catch (err) {
    console.error('❌ Check-out error:', err);
    return res.status(500).json({ error: 'Failed to check out' });
  }
});

app.get('/attendance/my', authMiddleware, async (req, res) => {
  try {
    const { from, to } = req.query || {};
    console.log('📥 Fetching attendance:', { userId: req.userId, email: req.userEmail, from, to });
    
    const query = { userId: req.userId };
    const dateFilter = {};
    
    if (from) dateFilter.$gte = new Date(String(from));
    if (to) dateFilter.$lte = new Date(String(to));
    if (Object.keys(dateFilter).length) query.at = dateFilter;
    
    const records = await Attendance.find(query).sort({ at: -1 }).lean();
    console.log(`✅ Found ${records.length} attendance records`);
    
    res.json({ records });
  } catch (err) {
    console.error('❌ Fetch attendance error:', err);
    return res.status(500).json({ error: 'Failed to fetch attendance' });
  }
});

// Admin routes (optional - for debugging)
app.get('/admin/users', authMiddleware, async (req, res) => {
  try {
    // Only allow admin
    if (req.userEmail !== 'admin@gmail.com') {
      return res.status(403).json({ error: 'Admin only' });
    }
    
    const users = await User.find({}).select('-passwordHash').lean();
    res.json({ users });
  } catch (err) {
    console.error('❌ Admin users error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

app.get('/admin/attendance', authMiddleware, async (req, res) => {
  try {
    // Only allow admin
    if (req.userEmail !== 'admin@gmail.com') {
      return res.status(403).json({ error: 'Admin only' });
    }
    
    const records = await Attendance.find({}).sort({ at: -1 }).limit(100).lean();
    res.json({ records });
  } catch (err) {
    console.error('❌ Admin attendance error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// Health check
app.get('/health', (req, res) => res.json({ ok: true, timestamp: new Date() }));

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('❌ Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Database connection and server start
async function startServer() {
  try {
    // Connect to MongoDB with better options
    await mongoose.connect(MONGO_URL, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    
    console.log('✅ MongoDB connected successfully');
    
    // Create indexes
    await User.createIndexes();
    await Attendance.createIndexes();
    console.log('✅ Database indexes created');
    
    // Count existing records
    const userCount = await User.countDocuments();
    const attendanceCount = await Attendance.countDocuments();
    console.log(`📊 Database stats: ${userCount} users, ${attendanceCount} attendance records`);
    
    // Start server
    app.listen(APP_PORT, '0.0.0.0', () => {
      console.log(`🚀 API server running on http://0.0.0.0:${APP_PORT}`);
      console.log(`📍 Health check: http://0.0.0.0:${APP_PORT}/health`);
    });
  } catch (err) {
    console.error('❌ Failed to start server:', err);
    process.exit(1);
  }
}

// Handle graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Shutting down gracefully...');
  await mongoose.connection.close();
  console.log('✅ Database connection closed');
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n🛑 Shutting down gracefully...');
  await mongoose.connection.close();
  console.log('✅ Database connection closed');
  process.exit(0);
});

// Start the server
startServer();