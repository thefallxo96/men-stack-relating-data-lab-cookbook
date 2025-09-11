const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true },
  email: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true },
  pantry: [
    {
      name: { type: String, required: true },
      category: { type: String, default: 'Other' },
      quantity: { type: Number, default: 1 },
      expiresOn: { type: Date }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
