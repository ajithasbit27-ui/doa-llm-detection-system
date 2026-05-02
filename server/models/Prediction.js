const mongoose = require('mongoose');

const predictionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  content: {
    type: String,
    required: true
  },
  modelType: {
    type: String,
    enum: ['ML', 'DL'],
    required: true
  },
  modelName: {
    type: String,
    required: true
  },
  contentType: {
    type: String,
    enum: ['Article', 'Code', 'Paraphrase'],
    required: true
  },
  method: {
    type: String,
    enum: ['traditional', 'doa'],
    required: true
  },
  accuracy: {
    type: Number,
    required: true
  },
  result: {
    type: String,
    enum: ['AI Generated', 'Human Written'],
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Prediction', predictionSchema);
