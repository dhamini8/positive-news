const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a title'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
    },
    content: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ['Sports', 'Environment', 'Health', 'Education', 'Community', 'Innovation', 'Other'],
      default: 'Other',
    },
    image: {
      type: String,
    },
    source: {
      type: String,
      required: true,
    },
    sourceUrl: {
      type: String,
      required: true,
    },
    author: {
      type: String,
    },
    publishedAt: {
      type: Date,
      required: true,
    },
    positivityScore: {
      type: Number, // Raw integer score from our algorithm
      default: 0,
    },
    isApproved: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for better search performance
newsSchema.index({ title: 'text', description: 'text', content: 'text' });
newsSchema.index({ category: 1, publishedAt: -1 });

module.exports = mongoose.model('News', newsSchema);
