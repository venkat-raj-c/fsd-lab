const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Product name is required'],
        trim: true,
        minlength: [2, 'Product name must be at least 2 characters long'],
        maxlength: [100, 'Product name cannot exceed 100 characters']
    },
    description: {
        type: String,
        trim: true,
        maxlength: [500, 'Description cannot exceed 500 characters']
    },
    category: {
        type: String,
        required: [true, 'Product category is required'],
        trim: true,
        enum: {
            values: ['Electronics', 'Clothing', 'Books', 'Home', 'Sports', 'Toys', 'Food', 'Other'],
            message: 'Category must be one of: Electronics, Clothing, Books, Home, Sports, Toys, Food, Other'
        }
    },
    price: {
        type: Number,
        required: [true, 'Product price is required'],
        min: [0, 'Price cannot be negative'],
        max: [99999.99, 'Price cannot exceed 99999.99']
    },
    quantity: {
        type: Number,
        required: [true, 'Product quantity is required'],
        min: [0, 'Quantity cannot be negative'],
        default: 0
    },
    sku: {
        type: String,
        required: [true, 'SKU is required'],
        unique: true,
        trim: true,
        uppercase: true,
        match: [/^[A-Z0-9-]+$/, 'SKU must contain only uppercase letters, numbers, and hyphens']
    },
    brand: {
        type: String,
        trim: true,
        maxlength: [50, 'Brand name cannot exceed 50 characters']
    },
    weight: {
        type: Number,
        min: [0, 'Weight cannot be negative']
    },
    dimensions: {
        length: {
            type: Number,
            min: [0, 'Length cannot be negative']
        },
        width: {
            type: Number,
            min: [0, 'Width cannot be negative']
        },
        height: {
            type: Number,
            min: [0, 'Height cannot be negative']
        }
    },
    tags: [{
        type: String,
        trim: true,
        maxlength: [30, 'Tag cannot exceed 30 characters']
    }],
    isActive: {
        type: Boolean,
        default: true
    },
    images: [{
        url: {
            type: String,
            validate: {
                validator: function(v) {
                    return /^https?:\/\/.+/.test(v);
                },
                message: 'Image URL must be a valid HTTP or HTTPS URL'
            }
        },
        alt: {
            type: String,
            trim: true,
            maxlength: [100, 'Alt text cannot exceed 100 characters']
        }
    }]
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Virtual for inventory value
productSchema.virtual('inventoryValue').get(function() {
    return this.price * this.quantity;
});

// Virtual for availability status
productSchema.virtual('availability').get(function() {
    if (this.quantity === 0) return 'Out of Stock';
    if (this.quantity < 10) return 'Low Stock';
    return 'In Stock';
});

// Indexes for better query performance
productSchema.index({ name: 1 });
productSchema.index({ category: 1 });
productSchema.index({ sku: 1 });
productSchema.index({ price: 1 });
productSchema.index({ quantity: 1 });
productSchema.index({ tags: 1 });
productSchema.index({ createdAt: -1 });

// Pre-save middleware to ensure SKU is uppercase
productSchema.pre('save', function(next) {
    if (this.sku) {
        this.sku = this.sku.toUpperCase();
    }
    next();
});

// Static method to find low stock products
productSchema.statics.findLowStock = function(threshold = 10) {
    return this.find({ quantity: { $lt: threshold }, isActive: true });
};

// Static method to find products by category
productSchema.statics.findByCategory = function(category) {
    return this.find({ category: category, isActive: true });
};

// Instance method to update stock
productSchema.methods.updateStock = function(quantity) {
    if (quantity < 0) {
        throw new Error('Stock quantity cannot be negative');
    }
    this.quantity = quantity;
    return this.save();
};

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
