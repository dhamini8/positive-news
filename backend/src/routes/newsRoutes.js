const express = require('express');
const router = express.Router();
const {
  getAllNews,
  getNewsById,
  getNewsByCategory,
  searchNews,
  createNews,
  updateNews,
  deleteNews,
  fetchNews,
  getCategoryStats,
} = require('../controllers/newsController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Public routes
router.get('/', getAllNews);
router.get('/search', searchNews);
router.get('/stats/categories', getCategoryStats);
router.get('/category/:category', getNewsByCategory);
router.get('/:id', getNewsById);

// Protected routes (Admin only)
router.post('/', protect, authorize('admin'), createNews);
router.post('/fetch', protect, authorize('admin'), fetchNews);
router.put('/:id', protect, authorize('admin'), updateNews);
router.delete('/:id', protect, authorize('admin'), deleteNews);

module.exports = router;
