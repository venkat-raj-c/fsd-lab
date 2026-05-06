const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET all products with pagination and filtering
router.get('/', async (req, res) => {
    try {
        const {
            page = 1,
            limit = 10,
            category,
            minPrice,
            maxPrice,
            inStock,
            sortBy = 'createdAt',
            sortOrder = 'desc',
            search
        } = req.query;

        // Build query
        const query = { isActive: true };

        if (category) {
            query.category = category;
        }

        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) query.price.$gte = parseFloat(minPrice);
            if (maxPrice) query.price.$lte = parseFloat(maxPrice);
        }

        if (inStock === 'true') {
            query.quantity = { $gt: 0 };
        } else if (inStock === 'false') {
            query.quantity = { $lte: 0 };
        }

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
                { brand: { $regex: search, $options: 'i' } },
                { tags: { $in: [new RegExp(search, 'i')] } }
            ];
        }

        // Sort options
        const sort = {};
        sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

        // Execute query with pagination
        const products = await Product.find(query)
            .sort(sort)
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .exec();

        const total = await Product.countDocuments(query);

        res.json({
            success: true,
            data: products,
            pagination: {
                currentPage: parseInt(page),
                totalPages: Math.ceil(total / limit),
                totalItems: total,
                itemsPerPage: parseInt(limit)
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// GET single product by ID
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        
        if (!product) {
            return res.status(404).json({
                success: false,
                error: 'Product not found'
            });
        }

        res.json({
            success: true,
            data: product
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// GET product by SKU
router.get('/sku/:sku', async (req, res) => {
    try {
        const product = await Product.findOne({ sku: req.params.sku.toUpperCase() });
        
        if (!product) {
            return res.status(404).json({
                success: false,
                error: 'Product not found'
            });
        }

        res.json({
            success: true,
            data: product
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// POST create new product
router.post('/', async (req, res) => {
    try {
        const productData = {
            ...req.body,
            sku: req.body.sku?.toUpperCase()
        };

        const product = new Product(productData);
        await product.save();

        res.status(201).json({
            success: true,
            data: product
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
});

// PUT update entire product
router.put('/:id', async (req, res) => {
    try {
        const updateData = {
            ...req.body,
            sku: req.body.sku?.toUpperCase()
        };

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                error: 'Product not found'
            });
        }

        res.json({
            success: true,
            data: product
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
});

// PATCH partially update product
router.patch('/:id', async (req, res) => {
    try {
        const updateData = { ...req.body };
        
        if (updateData.sku) {
            updateData.sku = updateData.sku.toUpperCase();
        }

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                error: 'Product not found'
            });
        }

        res.json({
            success: true,
            data: product
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
});

// DELETE product (soft delete)
router.delete('/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            { isActive: false },
            { new: true }
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                error: 'Product not found'
            });
        }

        res.json({
            success: true,
            message: 'Product deleted successfully',
            data: product
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// GET products by category
router.get('/category/:category', async (req, res) => {
    try {
        const products = await Product.findByCategory(req.params.category);
        
        res.json({
            success: true,
            data: products,
            count: products.length
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// GET low stock products
router.get('/stock/low', async (req, res) => {
    try {
        const threshold = parseInt(req.query.threshold) || 10;
        const products = await Product.findLowStock(threshold);
        
        res.json({
            success: true,
            data: products,
            count: products.length,
            threshold
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// POST update stock for multiple products
router.post('/stock/bulk-update', async (req, res) => {
    try {
        const { updates } = req.body;
        
        if (!Array.isArray(updates)) {
            return res.status(400).json({
                success: false,
                error: 'Updates must be an array'
            });
        }

        const results = [];
        const errors = [];

        for (const update of updates) {
            try {
                const product = await Product.findById(update.id);
                if (!product) {
                    errors.push({ id: update.id, error: 'Product not found' });
                    continue;
                }

                await product.updateStock(update.quantity);
                results.push(product);
            } catch (error) {
                errors.push({ id: update.id, error: error.message });
            }
        }

        res.json({
            success: true,
            data: results,
            updated: results.length,
            errors: errors.length > 0 ? errors : undefined
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
});

// GET product statistics
router.get('/stats/summary', async (req, res) => {
    try {
        const stats = await Product.aggregate([
            { $match: { isActive: true } },
            {
                $group: {
                    _id: null,
                    totalProducts: { $sum: 1 },
                    totalValue: { $sum: { $multiply: ['$price', '$quantity'] } },
                    averagePrice: { $avg: '$price' },
                    totalQuantity: { $sum: '$quantity' },
                    lowStockCount: {
                        $sum: { $cond: [{ $lt: ['$quantity', 10] }, 1, 0] }
                    },
                    outOfStockCount: {
                        $sum: { $cond: [{ $eq: ['$quantity', 0] }, 1, 0] }
                    }
                }
            }
        ]);

        const categoryStats = await Product.aggregate([
            { $match: { isActive: true } },
            {
                $group: {
                    _id: '$category',
                    count: { $sum: 1 },
                    totalValue: { $sum: { $multiply: ['$price', '$quantity'] } },
                    averagePrice: { $avg: '$price' }
                }
            },
            { $sort: { count: -1 } }
        ]);

        res.json({
            success: true,
            data: {
                summary: stats[0] || {},
                byCategory: categoryStats
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

module.exports = router;
