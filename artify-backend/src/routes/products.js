const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');
const { protect, seller } = require('../middleware/authMiddleware');

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
router.get('/', asyncHandler(async (req, res) => {
  const keyword = req.query.keyword
    ? { name: { $regex: req.query.keyword, $options: 'i' } }
    : {};

  const products = await Product.find({ ...keyword }).populate('seller', 'name');
  res.json(products);
}));

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
router.get('/:id', asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate('seller', 'name');
  if (product) {
    res.json(product);
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
}));

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Seller
router.post('/', protect, seller, asyncHandler(async (req, res) => {
  const { name, description, price, images, category, countInStock } = req.body;

  const product = new Product({
    name,
    description,
    price,
    images: images || [],
    category,
    countInStock,
    seller: req.user._id,
  });

  const createdProduct = await product.save();
  res.status(201).json(createdProduct);
}));

module.exports = router;
