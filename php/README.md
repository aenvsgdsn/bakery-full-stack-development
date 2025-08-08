# Sweet Dreams Bakery - PHP Backend

A complete PHP backend for the Sweet Dreams Bakery website with MySQL database integration, user authentication, order management, and contact form handling.

## 🚀 Features

### Core Functionality
- **User Authentication**: Register, login, logout with password hashing
- **Order Management**: Create, retrieve, and manage orders
- **Guest Orders**: Support for non-registered users
- **5% Discount**: Automatic discount for logged-in users
- **Contact Form**: Handle customer inquiries
- **Database Integration**: MySQL with PDO for secure queries

### Security Features
- **Password Hashing**: Secure password storage using PHP's password_hash()
- **SQL Injection Prevention**: Prepared statements with PDO
- **Input Validation**: Comprehensive validation for all inputs
- **CORS Support**: Cross-origin resource sharing configuration
- **Data Sanitization**: HTML escaping and input cleaning

## 📁 Project Structure

```
php/
├── config/
│   └── database.php              # Database configuration and connection
├── models/
│   ├── User.php                  # User model with authentication
│   └── Order.php                 # Order model with management
├── api/
│   ├── auth.php                  # Authentication API endpoints
│   ├── orders.php                # Orders API endpoints
│   └── contact.php               # Contact form API
├── init_database.php             # Database initialization script
└── README.md                     # This file
```

## 🛠️ Setup Instructions

### Prerequisites
- **PHP 7.4+** with PDO and MySQL extensions
- **MySQL 5.7+** or **MariaDB 10.2+**
- **Web Server** (Apache/Nginx) or **XAMPP/WAMP/MAMP**

### 1. Database Setup

#### Option A: Using the Initialization Script
```bash
# Navigate to the php directory
cd php

# Run the database initialization script
php init_database.php
```

#### Option B: Manual Setup
```sql
-- Create database
CREATE DATABASE sweet_dreams_bakery CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Use the database
USE sweet_dreams_bakery;

-- The tables will be created automatically when you first access the API
```

### 2. Configuration

Edit `config/database.php` to match your database settings:

```php
private $host = "localhost";        // Your MySQL host
private $db_name = "sweet_dreams_bakery";  // Database name
private $username = "root";         // MySQL username
private $password = "";             // MySQL password
```

### 3. Web Server Setup

#### Using XAMPP/WAMP/MAMP:
1. Copy the entire project to your web server's document root
2. Start Apache and MySQL services
3. Access via: `http://localhost/your-project-folder`

#### Using Apache/Nginx:
1. Configure your web server to serve the project directory
2. Ensure PHP is properly configured
3. Set appropriate file permissions

## 📡 API Endpoints

### Authentication API (`/php/api/auth.php`)

#### Register User
```http
POST /php/api/auth.php
Content-Type: application/json

{
    "action": "register",
    "full_name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "phone_number": "+1234567890"
}
```

#### Login User
```http
POST /php/api/auth.php
Content-Type: application/json

{
    "action": "login",
    "email": "john@example.com",
    "password": "password123"
}
```

#### Logout User
```http
POST /php/api/auth.php
Content-Type: application/json

{
    "action": "logout",
    "user_id": 1
}
```

#### Check Authentication
```http
GET /php/api/auth.php?action=check&user_id=1
```

### Orders API (`/php/api/orders.php`)

#### Create Order
```http
POST /php/api/orders.php
Content-Type: application/json

{
    "action": "create",
    "user_id": 1,
    "is_logged_in_user": true,
    "items": [
        {
            "id": "cake-1",
            "name": "Chocolate Cake",
            "category": "cakes",
            "price": 25.99,
            "quantity": 2
        }
    ]
}
```

#### Get Order by ID
```http
GET /php/api/orders.php?action=get_by_id&order_id=1
```

#### Get Orders by User
```http
GET /php/api/orders.php?action=get_by_user&user_id=1
```

#### Get All Orders (Admin)
```http
GET /php/api/orders.php?action=get_all&limit=50&offset=0
```

#### Update Order Status
```http
PUT /php/api/orders.php
Content-Type: application/json

{
    "action": "update_status",
    "order_id": 1,
    "status": "confirmed"
}
```

### Contact API (`/php/api/contact.php`)

#### Submit Contact Form
```http
POST /php/api/contact.php
Content-Type: application/json

{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "subject": "General Inquiry",
    "message": "I would like to know more about your services."
}
```

#### Get Contact Messages (Admin)
```http
GET /php/api/contact.php?action=get_messages&limit=50&offset=0
```

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone_number VARCHAR(20),
    is_logged_in BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL
);
```

### Orders Table
```sql
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_number VARCHAR(50) UNIQUE NOT NULL,
    user_id INT NULL,
    guest_email VARCHAR(100) NULL,
    guest_name VARCHAR(100) NULL,
    guest_phone VARCHAR(20) NULL,
    subtotal DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    discount_amount DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    total_amount DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    order_status ENUM('pending', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled') DEFAULT 'pending',
    is_logged_in_user BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);
```

### Order Items Table
```sql
CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id VARCHAR(50) NOT NULL,
    product_name VARCHAR(100) NOT NULL,
    product_category VARCHAR(50) NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    unit_price DECIMAL(10,2) NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);
```

### Contact Messages Table
```sql
CREATE TABLE contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    subject VARCHAR(100) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🔧 Configuration Options

### Database Settings
Edit `config/database.php` to customize:
- Database host, name, username, password
- Character set and collation
- Connection timeout settings

### API Settings
Each API file includes:
- CORS headers for cross-origin requests
- Content-Type headers for JSON responses
- Error handling and validation

## 🧪 Testing

### Test Database Connection
```bash
php init_database.php
```

### Test API Endpoints
Use tools like Postman, curl, or your browser's developer tools:

```bash
# Test authentication
curl -X POST http://localhost/your-project/php/api/auth.php \
  -H "Content-Type: application/json" \
  -d '{"action":"register","full_name":"Test User","email":"test@example.com","password":"password123"}'

# Test order creation
curl -X POST http://localhost/your-project/php/api/orders.php \
  -H "Content-Type: application/json" \
  -d '{"action":"create","user_id":1,"is_logged_in_user":true,"items":[{"id":"cake-1","name":"Chocolate Cake","category":"cakes","price":25.99,"quantity":1}]}'
```

## 🔒 Security Considerations

1. **Password Security**: All passwords are hashed using PHP's `password_hash()`
2. **SQL Injection**: All queries use prepared statements
3. **Input Validation**: Comprehensive validation for all inputs
4. **Data Sanitization**: HTML escaping to prevent XSS attacks
5. **CORS**: Proper CORS headers for secure cross-origin requests

## 🚨 Error Handling

The API returns appropriate HTTP status codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request (validation errors)
- `401`: Unauthorized (login failed)
- `404`: Not Found
- `405`: Method Not Allowed
- `500`: Internal Server Error

## 📝 Response Format

All API responses follow this format:
```json
{
    "success": true/false,
    "message": "Response message",
    "data": {} // Optional data object
}
```

## 🔄 Integration with Frontend

The PHP backend is designed to work seamlessly with the HTML/CSS/JavaScript frontend:

1. **Authentication**: Frontend stores user data in localStorage
2. **Orders**: Cart data is sent to PHP backend for processing
3. **Contact**: Form submissions are handled by PHP API
4. **CORS**: Configured to allow frontend requests

## 🆘 Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Check MySQL service is running
   - Verify database credentials
   - Ensure database exists

2. **API Returns 500 Error**
   - Check PHP error logs
   - Verify file permissions
   - Ensure all required files exist

3. **CORS Issues**
   - Check CORS headers in API files
   - Verify frontend URL is allowed

4. **Permission Denied**
   - Set proper file permissions (755 for directories, 644 for files)
   - Ensure web server can read PHP files

### Getting Help

1. Check PHP error logs
2. Enable error reporting in development
3. Test database connection separately
4. Verify all dependencies are installed

## 📄 License

This project is part of the Sweet Dreams Bakery website. All rights reserved.

---

**Sweet Dreams Bakery** - Fresh baked goods made with love and the finest ingredients! 🎂✨ 