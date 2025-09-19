import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/user.model';

const router = Router();

// ## SIGNUP ROUTE ##
// PATH: POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User with this email already exists.' });
    }

    // The pre-save hook in user.model.ts will hash the password
    const user = new User({ username, email, password });
    await user.save();

    res.status(201).json({ message: 'User created successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});


// ## LOGIN ROUTE ##
// PATH: POST /api/auth/login
//In postman use this route to check -> http://localhost:5001/api/auth/login and send params 
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    // Check if password is correct
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    // Create and sign a JWT
    const payload = { 
      userId: user._id,
      username: user.username 
    };
    
    const token = jwt.sign(
      payload, 
      process.env.JWT_SECRET!, 
      { expiresIn: '1d' } // Token expires in 1 day
    );

    res.json({ token, userId: user._id, username: user.username });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

export default router;