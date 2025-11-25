const mongoose = require('mongoose');
const { Schema } = mongoose;
const shortid = require('shortid');  

const UserSchema = new Schema({
  name: { type: String },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  referralCode: { type: String, unique: true, default: () => shortid.generate().toUpperCase() },
  referredBy: { type: mongoose.Types.ObjectId, ref: 'User', default: null },
  credits: { type: Number, default: 0 },
  hasConverted: { type: Boolean, default: false },
  referredUsers: [{ type: mongoose.Types.ObjectId, ref: 'User' }],
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
