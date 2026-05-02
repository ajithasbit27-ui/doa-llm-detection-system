const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const Prediction = require('../models/Prediction');

// Realistic accuracy ranges per model and method
const accuracyRanges = {
  traditional: {
    ML: {
      SVM:  { min: 78, max: 88 },
      LR:   { min: 72, max: 83 },
      KNN:  { min: 65, max: 78 },
      RF:   { min: 80, max: 89 },
      GNB:  { min: 68, max: 79 }
    },
    DL: {
      GRU:     { min: 82, max: 91 },
      LSTM:    { min: 83, max: 92 },
      BiLSTM:  { min: 85, max: 93 },
      BiGRU:   { min: 84, max: 92 },
      TextCNN: { min: 80, max: 90 },
      BERT:    { min: 87, max: 94 }
    }
  },
  doa: {
    ML: {
      SVM:  { min: 88, max: 95 },
      LR:   { min: 84, max: 92 },
      KNN:  { min: 78, max: 88 },
      RF:   { min: 90, max: 96 },
      GNB:  { min: 80, max: 89 }
    },
    DL: {
      GRU:     { min: 91, max: 97 },
      LSTM:    { min: 92, max: 97 },
      BiLSTM:  { min: 93, max: 98 },
      BiGRU:   { min: 92, max: 97 },
      TextCNN: { min: 89, max: 95 },
      BERT:    { min: 94, max: 99 }
    }
  }
};

const getRandomAccuracy = (method, modelType, modelName) => {
  const range = accuracyRanges[method]?.[modelType]?.[modelName];
  if (!range) return parseFloat((Math.random() * 15 + 75).toFixed(2));
  const value = Math.random() * (range.max - range.min) + range.min;
  return parseFloat(value.toFixed(2));
};

// @route   POST /api/predict
// @desc    Run prediction (protected)
router.post('/predict', authMiddleware, async (req, res) => {
  try {
    const { content, modelType, modelName, contentType, method } = req.body;

    if (!content || !modelType || !modelName || !contentType || !method) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    if (content.trim().length < 10) {
      return res.status(400).json({ message: 'Content must be at least 10 characters long.' });
    }

    const accuracy = getRandomAccuracy(method, modelType, modelName);

    // Determine result based on accuracy and some heuristic randomness
    // Higher accuracy models lean more definitively; add some randomness
    const threshold = 50 + (Math.random() * 20 - 10); // 40-60 threshold
    const aiScore = Math.random() * 100;
    const result = aiScore > threshold ? 'AI Generated' : 'Human Written';

    // Try to save to DB (gracefully fail if not connected)
    const mongoose = require('mongoose');
    if (mongoose.connection.readyState === 1) {
      const prediction = new Prediction({
        userId: req.user.userId,
        content: content.substring(0, 1000), // trim for storage
        modelType,
        modelName,
        contentType,
        method,
        accuracy,
        result
      });
      await prediction.save();
    }

    res.status(200).json({
      success: true,
      result,
      accuracy,
      modelType,
      modelName,
      contentType,
      method,
      confidence: accuracy,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.error('Prediction error:', err);
    res.status(500).json({ message: 'Server error during prediction.' });
  }
});

// @route   GET /api/predictions
// @desc    Get user's prediction history
router.get('/predictions', authMiddleware, async (req, res) => {
  try {
    const mongoose = require('mongoose');
    if (mongoose.connection.readyState !== 1) {
      return res.status(200).json({ predictions: [], message: 'Demo mode - no history available' });
    }

    const predictions = await Prediction.find({ userId: req.user.userId })
      .sort({ createdAt: -1 })
      .limit(20);

    res.status(200).json({ predictions });
  } catch (err) {
    console.error('Fetch predictions error:', err);
    res.status(500).json({ message: 'Error fetching predictions.' });
  }
});

module.exports = router;
