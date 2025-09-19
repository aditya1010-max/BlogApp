import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose'; // Import mongoose
import authRoutes from './routes/auth.routes'; // 1. Import the routes
import postRoutes from './routes/post.routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// --- Middlewares ---
app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes); // 2. Use the auth routes
app.use('/api/posts', postRoutes); // 2. Use the post routes

// --- Database Connection ---
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI!);
    console.log('MongoDB connected successfully.');
  } catch (error) {
    console.error('MongoDB connection failed:', error);
    process.exit(1); // Exit process with failure
  }
};
connectDB(); // Call the function to connect

// --- Routes ---
app.get('/', (req, res) => {
  res.send('Blog API is running!');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});