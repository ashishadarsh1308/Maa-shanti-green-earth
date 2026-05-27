import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

// Load environmental variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Standard MERN Middlewares
app.use(cors());
app.use(express.json());

// MongoDB connection boilerplate (uncomment when your URI is ready in .env)
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/maashantigreenearth';

console.log('Initiating MongoDB connection pipeline...');
/*
mongoose.connect(mongoURI)
  .then(() => console.log('✅ MongoDB Database connected successfully.'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));
*/

// Basic API Health-Check Route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'Healthy',
    timestamp: new Date(),
    service: 'Maa Shanti Green Earth Backend API',
    stack: 'MERN (Express + Node + Mongoose)'
  });
});

// Mock B2B RFQ (Request for Quote) Route Placeholder
app.post('/api/rfq', (req, res) => {
  const { name, company, email, product, qty, notes } = req.body;
  console.log(`📥 Received new B2B Lead/RFQ from ${name} (${company}):`, { product, qty });
  res.status(201).json({
    success: true,
    message: 'RFQ received successfully. Our sales team has been notified.',
    leadId: 'MOCK_LEAD_' + Math.random().toString(36).substr(2, 9).toUpperCase()
  });
});

// Placeholder API routes mapping for your future controllers
// app.use('/api/auth', authRoutes);
// app.use('/api/products', productRoutes);
// app.use('/api/orders', orderRoutes);

// Start listening
app.listen(PORT, () => {
  console.log(`🚀 Maa Shanti Green Earth Server running successfully on port ${PORT}`);
  console.log(`👉 API Health check: http://localhost:${PORT}/api/health`);
});
