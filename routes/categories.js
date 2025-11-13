// routes/categories.js
const express = require('express');
const { protect } = require('../middleware/auth');
const { checkPermission } = require('../middleware/permission');
const {
  createCategory,
  getAllCategories,
  getCategory,
  updateCategory,
  deleteCategory
} = require('../controllers/categoryController');

const router = express.Router();

router.use(protect);

router.post('/', checkPermission('category', 'create'), createCategory);
router.get('/', checkPermission('category', 'read'), getAllCategories);
router.get('/:id', checkPermission('category', 'read'), getCategory);
router.put('/:id', checkPermission('category', 'update'), updateCategory);
router.delete('/:id', checkPermission('category', 'delete'), deleteCategory);

module.exports = router;