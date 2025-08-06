
const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Register a new user
router.post('/register', async (req, res) => {
  try {
    const {
      name,
      email,
      mobile,
      dateOfBirth,
      role,
      therapyType,
      sessionMode,
      selectedProvider,
      concerns,
      preferredTime,
      emergencyContact,
      emergencyPhone
    } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }

    // Create new user
    const newUser = new User({
      name,
      email,
      mobile,
      dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : undefined,
      role: role || 'user',
      therapyType,
      sessionMode,
      selectedProvider,
      concerns,
      preferredTime,
      emergencyContact,
      emergencyPhone
    });

    await newUser.save();
    res.status(201).json({ 
      message: 'User registered successfully', 
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Failed to register user' });
  }
});

// Get user by email
router.get('/user/:email', async (req, res) => {
  try {
    const user = await User.findOne({ email: req.params.email });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Failed to get user' });
  }
});

// Update user role
router.put('/user/:email/role', async (req, res) => {
  try {
    const { role } = req.body;
    const user = await User.findOneAndUpdate(
      { email: req.params.email },
      { role },
      { new: true }
    );
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ message: 'Role updated successfully', user });
  } catch (error) {
    console.error('Update role error:', error);
    res.status(500).json({ error: 'Failed to update role' });
  }
});

module.exports = router;
