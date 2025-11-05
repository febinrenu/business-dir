import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import bodyParser from 'body-parser';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Set default NODE_ENV if not provided
process.env.NODE_ENV = process.env.NODE_ENV || 'production';

const app = express();
const PORT = process.env.PORT || 5000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/businessDirectory';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// Business Schema
const businessSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Business = mongoose.model('Business', businessSchema);

// Routes

// GET all businesses
app.get('/api/businesses', async (req, res) => {
  try {
    const businesses = await Business.find().sort({ createdAt: -1 });
    res.json(businesses);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching businesses', error: error.message });
  }
});

// GET single business
app.get('/api/businesses/:id', async (req, res) => {
  try {
    const business = await Business.findById(req.params.id);
    if (!business) {
      return res.status(404).json({ message: 'Business not found' });
    }
    res.json(business);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching business', error: error.message });
  }
});

// POST create new business
app.post('/api/businesses', async (req, res) => {
  try {
    const { name, category, phone, address } = req.body;

    if (!name || !category || !phone || !address) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const newBusiness = new Business({
      name,
      category,
      phone,
      address
    });

    const savedBusiness = await newBusiness.save();
    res.status(201).json(savedBusiness);
  } catch (error) {
    res.status(500).json({ message: 'Error creating business', error: error.message });
  }
});

// PUT update business
app.put('/api/businesses/:id', async (req, res) => {
  try {
    const { name, category, phone, address } = req.body;

    const updatedBusiness = await Business.findByIdAndUpdate(
      req.params.id,
      { name, category, phone, address },
      { new: true, runValidators: true }
    );

    if (!updatedBusiness) {
      return res.status(404).json({ message: 'Business not found' });
    }

    res.json(updatedBusiness);
  } catch (error) {
    res.status(500).json({ message: 'Error updating business', error: error.message });
  }
});

// DELETE business
app.delete('/api/businesses/:id', async (req, res) => {
  try {
    const deletedBusiness = await Business.findByIdAndDelete(req.params.id);

    if (!deletedBusiness) {
      return res.status(404).json({ message: 'Business not found' });
    }

    res.json({ message: 'Business deleted successfully', business: deletedBusiness });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting business', error: error.message });
  }
});

// Serve static files from the React app build directory
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'dist')));

  // Catch all handler: send back React's index.html file for client-side routing
  app.get(/^\/(?!api).*/, (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
}

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
});
