# Product Catalog Management API

A comprehensive Node.js and MongoDB REST API for product catalog management with full CRUD operations, advanced filtering, and inventory management.

## Features

- **MongoDB Integration**: Full MongoDB integration with Mongoose ODM
- **CRUD Operations**: Complete Create, Read, Update, Delete operations
- **Advanced Filtering**: Filter by category, price range, stock status, and search
- **Pagination**: Efficient pagination for large datasets
- **Inventory Management**: Stock tracking, low stock alerts, bulk updates
- **Validation**: Comprehensive input validation and error handling
- **Statistics**: Product analytics and reporting
- **Security**: Helmet for security headers, CORS enabled
- **Logging**: Morgan for request logging

## Installation

1. **Install Dependencies**:
   ```bash
   cd exp_8
   npm install
   ```

2. **Set up MongoDB**:
   - Make sure MongoDB is running on your system
   - Default connection: `mongodb://localhost:27017/product_catalog`
   - You can modify the connection string in `.env` file

3. **Environment Variables**:
   Create a `.env` file with:
   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/product_catalog
   NODE_ENV=development
   ```

## Usage

Start the server:
```bash
npm start
```

The API will be available at `http://localhost:3000`

## API Endpoints

### Base URL: `http://localhost:3000/api/products`

### Product Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Get all products with filtering and pagination |
| GET | `/:id` | Get single product by ID |
| GET | `/sku/:sku` | Get product by SKU |
| POST | `/` | Create new product |
| PUT | `/:id` | Update entire product |
| PATCH | `/:id` | Partially update product |
| DELETE | `/:id` | Soft delete product |

### Specialized Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/category/:category` | Get products by category |
| GET | `/stock/low` | Get low stock products |
| POST | `/stock/bulk-update` | Bulk update stock quantities |
| GET | `/stats/summary` | Get product statistics |

### Utility

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | API health check |

## Request/Response Examples

### Create Product
```bash
POST /api/products
Content-Type: application/json

{
  "name": "Wireless Headphones",
  "description": "High-quality wireless headphones with noise cancellation",
  "category": "Electronics",
  "price": 199.99,
  "quantity": 50,
  "sku": "WH-001",
  "brand": "AudioTech",
  "weight": 0.5,
  "tags": ["wireless", "audio", "bluetooth"],
  "images": [
    {
      "url": "https://example.com/headphones.jpg",
      "alt": "Wireless Headphones"
    }
  ]
}
```

### Get Products with Filtering
```bash
GET /api/products?category=Electronics&minPrice=50&maxPrice=500&page=1&limit=10&sortBy=price&sortOrder=asc
```

### Search Products
```bash
GET /api/products?search=wireless
```

### Bulk Stock Update
```bash
POST /api/products/stock/bulk-update
Content-Type: application/json

{
  "updates": [
    { "id": "product_id_1", "quantity": 25 },
    { "id": "product_id_2", "quantity": 15 }
  ]
}
```

## Data Model

### Product Schema
```javascript
{
  name: String (required, 2-100 chars),
  description: String (max 500 chars),
  category: String (required, enum),
  price: Number (required, >= 0),
  quantity: Number (required, >= 0),
  sku: String (required, unique, uppercase),
  brand: String (max 50 chars),
  weight: Number (>= 0),
  dimensions: {
    length: Number (>= 0),
    width: Number (>= 0),
    height: Number (>= 0)
  },
  tags: [String],
  isActive: Boolean (default: true),
  images: [{
    url: String (valid URL),
    alt: String (max 100 chars)
  }],
  timestamps: true
}
```

### Virtual Fields
- `inventoryValue`: price × quantity
- `availability`: "In Stock", "Low Stock", or "Out of Stock"

### Categories
- Electronics
- Clothing
- Books
- Home
- Sports
- Toys
- Food
- Other

## Query Parameters

### Filtering
- `category`: Filter by category
- `minPrice`/`maxPrice`: Price range filter
- `inStock`: true/false to filter by stock status
- `search`: Search in name, description, brand, and tags

### Pagination
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)

### Sorting
- `sortBy`: Field to sort by (default: createdAt)
- `sortOrder`: asc/desc (default: desc)

## Error Handling

All errors follow this format:
```json
{
  "success": false,
  "error": "Error message",
  "details": ["Detailed error messages"] // For validation errors
}
```

Common HTTP status codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request (validation error)
- `404`: Not Found
- `500`: Internal Server Error

## Database Schema

The application uses MongoDB with the following collections:
- `products`: Stores all product information with indexes for optimal performance

### Indexes
- `name`: 1
- `category`: 1
- `sku`: 1 (unique)
- `price`: 1
- `quantity`: 1
- `tags`: 1
- `createdAt`: -1

## Dependencies

- **express**: Web framework
- **mongoose**: MongoDB ODM
- **cors**: Cross-Origin Resource Sharing
- **helmet**: Security middleware
- **morgan**: HTTP request logger
- **dotenv**: Environment variable management

## Testing

You can use tools like Postman, curl, or any HTTP client to test the API.

Example with curl:
```bash
# Health check
curl http://localhost:3000/api/health

# Get all products
curl http://localhost:3000/api/products

# Create product
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Product","category":"Electronics","price":99.99,"quantity":10,"sku":"TEST-001"}'
```

## Development

The application includes comprehensive error handling, validation, and logging for development and debugging purposes.
