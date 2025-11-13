// routes/subcategories.js
const express = require('express');
const { protect } = require('../middleware/auth');
const { checkPermission } = require('../middleware/permission');
const {
  createSubCategory,
  getAllSubCategories,
  getSubCategoriesByCategory,
  getSubCategory,
  updateSubCategory,
  deleteSubCategory
} = require('../controllers/subCategoryController');

const router = express.Router();

router.use(protect);

router.post('/', checkPermission('subcategory', 'create'), createSubCategory);
router.get('/', checkPermission('subcategory', 'read'), getAllSubCategories);
router.get('/category/:categoryId', checkPermission('subcategory', 'read'), getSubCategoriesByCategory);
router.get('/:id', checkPermission('subcategory', 'read'), getSubCategory);
router.put('/:id', checkPermission('subcategory', 'update'), updateSubCategory);
router.delete('/:id', checkPermission('subcategory', 'delete'), deleteSubCategory);

module.exports = router;