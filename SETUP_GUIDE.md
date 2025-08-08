# Sweet Dreams Bakery - Complete Setup Guide

## 🎯 Project Overview

A complete bakery website with PHP backend and MySQL database, featuring:
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: PHP with MySQL database
- **Features**: User authentication, order management, contact form, 5% discount for logged-in users

## 📁 Project Structure

```
courser project/
├── index.html                 # Homepage
├── login.html                 # Login/Register page
├── bakery-items.html          # Bakery products page
├── fastfood.html              # Fast food products page
├── contact.html               # Contact page
├── css/                       # Stylesheets
│   ├── style.css              # Main styles
│   ├── login.css              # Login page styles
│   ├── products.css           # Product page styles
│   └── contact.css            # Contact page styles
├── js/                        # JavaScript files
│   ├── script.js              # Main functionality
│   ├── login.js               # Login/Register logic
│   ├── products.js            # Bakery products
│   ├── fastfood.js            # Fast food products
│   └── contact.js             # Contact form logic
├── php/                       # PHP Backend
│   ├── config/
│   │   └── database.php       # Database configuration
│   ├── models/
│   │   ├── User.php           # User model
│   │   └── Order.php          # Order model
│   ├── api/
│   │   ├── auth.php           # Authentication API
│   │   ├── orders.php         # Orders API
│   │   └── contact.php        # Contact API
│   ├── init_database.php      # Database initialization
│   └── README.md              # PHP backend documentation
└── README.md                  # Main project documentation
```

## 🚀 Quick Setup Instructions

### Prerequisites
- **XAMPP/WAMP/MAMP** (or Apache + MySQL + PHP)
- **PHP 7.4+** with PDO and MySQL extensions
- **MySQL 5.7+** or **MariaDB 10.2+**

### Step 1: Setup Web Server

#### Using XAMPP (Recommended for beginners):
1. Download and install XAMPP from https://www.apachefriends.org/
2. Start Apache and MySQL services
3. Copy the entire project folder to `htdocs/` directory
4. Access via: `http://localhost/courser%20project/`

#### Using WAMP:
1. Download and install WAMP from https://www.wampserver.com/
2. Start WAMP services
3. Copy project to `www/` directory
4. Access via: `http://localhost/courser%20project/`

### Step 2: Setup Database

#### Option A: Automatic Setup (Recommended)
```bash
# Navigate to the php directory
cd php

# Run the database initialization script
php init_database.php
```

#### Option B: Manual Setup
1. Open phpMyAdmin (usually at `http://localhost/phpmyadmin`)
2. Create a new database named `sweet_dreams_bakery`
3. The tables will be created automatically when you first access the API

### Step 3: Configure Database Connection

Edit `php/config/database.php` if needed:
```php
private $host = "localhost";        // Your MySQL host
private $db_name = "sweet_dreams_bakery";  // Database name
private $username = "root";         // MySQL username
private $password = "";             // MySQL password
```

### Step 4: Test the Website

1. Open your browser and go to: `http://localhost/courser%20project/`
2. Test the following features:
   - Browse bakery and fast food items
   - Add items to cart
   - Register a new account
   - Login with your account
   - Place an order (with 5% discount for logged-in users)
   - Submit contact form

## 🔧 API Endpoints

### Authentication
- **Register**: `POST /php/api/auth.php`
- **Login**: `POST /php/api/auth.php`
- **Logout**: `POST /php/api/auth.php`

### Orders
- **Create Order**: `POST /php/api/orders.php`
- **Get Orders**: `GET /php/api/orders.php`

### Contact
- **Submit Form**: `POST /php/api/contact.php`

## 🎨 Features

### Frontend Features
- ✅ Responsive design (mobile-friendly)
- ✅ Modern bakery-themed UI
- ✅ Interactive product catalog
- ✅ Shopping cart functionality
- ✅ User authentication forms
- ✅ Contact form with validation
- ✅ Social media integration
- ✅ Smooth animations and transitions

### Backend Features
- ✅ Secure user authentication
- ✅ Password hashing
- ✅ Order management system
- ✅ Guest user support
- ✅ 5% discount for logged-in users
- ✅ Contact form processing
- ✅ Database integration
- ✅ API endpoints
- ✅ Input validation and sanitization

### Database Features
- ✅ Users table (authentication)
- ✅ Orders table (order management)
- ✅ Order items table (order details)
- ✅ Contact messages table (inquiries)
- ✅ Separate tracking for logged-in vs guest users

## 🧪 Testing

### Test User Registration
1. Go to Login page
2. Click "Register" tab
3. Fill in your details
4. Submit the form
5. Check for success message

### Test User Login
1. Use the credentials from registration
2. Login and verify 5% discount message
3. Check that cart shows discount

### Test Order Placement
1. Add items to cart
2. Login to get 5% discount
3. Place order
4. Verify order number is generated

### Test Guest Order
1. Add items to cart without logging in
2. Checkout as guest
3. Provide contact information
4. Verify order is placed

### Test Contact Form
1. Go to Contact page
2. Fill out the form
3. Submit and verify success message

## 🔒 Security Features

- **Password Security**: All passwords are hashed using PHP's `password_hash()`
- **SQL Injection Prevention**: All queries use prepared statements
- **Input Validation**: Comprehensive validation for all inputs
- **Data Sanitization**: HTML escaping to prevent XSS attacks
- **CORS Support**: Proper CORS headers for secure cross-origin requests

## 🆘 Troubleshooting

### Common Issues

#### Database Connection Failed
- Check MySQL service is running
- Verify database credentials in `php/config/database.php`
- Ensure database exists

#### API Returns 500 Error
- Check PHP error logs
- Verify file permissions (755 for directories, 644 for files)
- Ensure all required files exist

#### CORS Issues
- Check CORS headers in API files
- Verify frontend URL is allowed

#### Permission Denied
- Set proper file permissions
- Ensure web server can read PHP files

### Getting Help

1. Check PHP error logs in your web server directory
2. Enable error reporting in development
3. Test database connection separately
4. Verify all dependencies are installed

## 📱 Mobile Responsiveness

The website is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones
- All modern browsers

## 🎯 Key Features Summary

### For Customers
- Browse bakery and fast food items
- Add items to shopping cart
- Register/login for 5% discount
- Place orders (logged-in or guest)
- Contact bakery via form
- Access social media links

### For Administrators
- View all orders in database
- Track user registrations
- Monitor contact inquiries
- Manage order statuses
- View order statistics

## 🚀 Deployment

### Local Development
- Use XAMPP/WAMP for local development
- Database is automatically created
- All features work out of the box

### Production Deployment
1. Upload files to web server
2. Configure database connection
3. Set proper file permissions
4. Update API base URL in JavaScript files
5. Test all functionality

## 📄 License

This project is created for educational purposes. All rights reserved.

---

**Sweet Dreams Bakery** - Fresh baked goods made with love and the finest ingredients! 🎂✨

## 🎉 Success!

Your bakery website is now fully functional with:
- ✅ Complete frontend (HTML/CSS/JS)
- ✅ PHP backend with MySQL database
- ✅ User authentication system
- ✅ Order management
- ✅ Contact form processing
- ✅ 5% discount for logged-in users
- ✅ Responsive design
- ✅ Security features

Enjoy your new bakery website! 🍰 