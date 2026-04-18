// backend/models/User.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

/**
 * User Schema
 * Represents a user in the system.
 */
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\S+@\S+\.\S+$/,
        'Please provide a valid email address',
      ],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters long'],
    },
    role: {
      type: String,
      enum: ['member', 'admin'],
      default: 'member',
    },
    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active',
    },
    bio: {
      type: String,
      default: '',
      trim: true,
    },
    profilePic: {
      type: String,
      default: '', // Could be replaced with a default image URL
    },
  },
  { timestamps: true } // Automatically adds createdAt and updatedAt
);

/**
 * Pre-save hook
 * Hashes the password before saving to the database
 */
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;

  try {
    const saltRounds = 12;
    this.password = await bcrypt.hash(this.password, saltRounds);
  } catch (err) {
    throw new Error('Error hashing password');
  }
});

/**
 * Instance method
 * Compare a given password with the hashed password in the database
 * @param {string} enteredPassword
 * @returns {Promise<boolean>}
 */
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);