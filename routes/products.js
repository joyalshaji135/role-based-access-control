// routes/products.js
const express = require('express');
const { protect } = require('../middleware/auth');
const { checkPermission } = require('../middleware/permission');
const {
  createProduct,
  getAllProducts,
  getProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');

const router = express.Router();

router.use(protect);

router.post('/', checkPermission('product', 'create'), createProduct);
router.get('/', checkPermission('product', 'read'), getAllProducts);
router.get('/:id', checkPermission('product', 'read'), getProduct);
router.put('/:id', checkPermission('product', 'update'), updateProduct);
router.delete('/:id', checkPermission('product', 'delete'), deleteProduct);

module.exports = router;