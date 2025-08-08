# Sweet Dreams Bakery Website

A comprehensive bakery website with e-commerce functionality, user authentication, and modern responsive design.

## 🎂 Features

### Frontend (HTML, CSS, JavaScript)
- **Responsive Design**: Mobile-first approach with beautiful bakery-themed styling
- **5 Main Pages**:
  1. **Home** - Welcome page with featured categories and special offers
  2. **Bakery Items** - Cakes, bread, pastries, cookies, and desserts
  3. **Fast Food** - Pizza, sandwiches, burgers, wraps, and sides
  4. **Login/Register** - User authentication with 5% discount for logged-in users
  5. **Contact** - Contact form with social media links (Facebook, Instagram, WhatsApp)

### Key Features
- **Shopping Cart**: Add items, manage quantities, and checkout
- **User Authentication**: Login/Register system with localStorage
- **5% Discount**: Automatic discount for logged-in users
- **Product Filtering**: Filter by categories and search functionality
- **Social Media Integration**: Facebook, Instagram, and WhatsApp links
- **Contact Form**: Fully functional with validation
- **Responsive Navigation**: Mobile-friendly hamburger menu

### Backend (Java)
- **User Management**: Separate databases for logged-in and guest users
- **Order Processing**: Track orders with user information
- **Database Integration**: Store user data and order details
- **API Endpoints**: RESTful API for frontend communication

## 📁 Project Structure

```
bakery-website/
├── index.html                 # Homepage
├── login.html                 # Login/Register page
├── bakery-items.html          # Bakery products page
├── fastfood.html              # Fast food menu page
├── contact.html               # Contact page
├── css/
│   ├── style.css              # Main stylesheet
│   ├── login.css              # Login page styles
│   ├── products.css           # Product page styles
│   └── contact.css            # Contact page styles
├── js/
│   ├── script.js              # Main JavaScript functionality
│   ├── login.js               # Login page functionality
│   ├── products.js            # Bakery products functionality
│   ├── fastfood.js            # Fast food functionality
│   └── contact.js             # Contact page functionality
├── java/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/
│   │       │       └── bakery/
│   │       │           ├── controller/
│   │       │           ├── model/
│   │       │           ├── service/
│   │       │           └── repository/
│   │       └── resources/
│   └── pom.xml
└── README.md
```

## 🚀 Getting Started

### Frontend Setup
1. Clone the repository
2. Open `index.html` in your web browser
3. Navigate through the different pages
4. Test the shopping cart and login functionality

### Backend Setup (Java)
1. Ensure you have Java 11+ and Maven installed
2. Navigate to the `java` directory
3. Run `mvn clean install`
4. Start the application with `mvn spring-boot:run`

## 🎨 Design Features

### Color Scheme
- **Primary**: Warm browns (#8B4513, #D2691E)
- **Secondary**: Golden yellows (#FFD700, #FFA500)
- **Background**: Cream and beige tones (#FFF8DC, #F5DEB3)
- **Accent**: Orange (#FF6B35)

### Typography
- **Headings**: Dancing Script (cursive)
- **Body**: Poppins (sans-serif)

### Responsive Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🛒 Shopping Features

### Cart Functionality
- Add/remove items
- Quantity controls
- Real-time total calculation
- 5% discount for logged-in users
- Persistent cart (localStorage)

### Product Categories
- **Bakery Items**: Cakes, Bread, Pastries, Cookies, Desserts
- **Fast Food**: Pizza, Sandwiches, Burgers, Wraps, Sides

## 👥 User Features

### Authentication
- Login/Register forms
- Form validation
- Password visibility toggle
- Social login options (Facebook, Google)
- Remember me functionality

### User Benefits
- 5% discount on all orders
- Order history tracking
- Personalized experience

## 📞 Contact & Social Media

### Contact Information
- **Address**: 123 Bakery Street, Downtown District
- **Phone**: +1 (234) 567-8900
- **Email**: info@sweetdreamsbakery.com
- **Hours**: Mon-Fri 7AM-8PM, Sat 8AM-9PM, Sun 8AM-6PM

### Social Media Links
- **Facebook**: Follow for daily updates and promotions
- **Instagram**: Beautiful cake designs and bakery creations
- **WhatsApp**: Quick orders and instant support

## 🔧 Technical Details

### Frontend Technologies
- **HTML5**: Semantic markup
- **CSS3**: Flexbox, Grid, Animations, Responsive design
- **JavaScript**: ES6+, LocalStorage, DOM manipulation
- **Font Awesome**: Icons
- **Google Fonts**: Typography

### Backend Technologies
- **Java**: Core language
- **Spring Boot**: Framework
- **Maven**: Dependency management
- **Database**: Separate tables for users and orders

### Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📱 Mobile Features

### Responsive Design
- Mobile-first approach
- Touch-friendly interfaces
- Optimized navigation
- Fast loading times

### Mobile Navigation
- Hamburger menu
- Swipe gestures
- Touch-optimized buttons
- Mobile-friendly forms

## 🎯 Future Enhancements

### Planned Features
- Online payment integration
- Real-time order tracking
- Customer reviews and ratings
- Loyalty program
- Delivery scheduling
- Multi-language support

### Technical Improvements
- PWA (Progressive Web App) features
- Service worker for offline functionality
- Push notifications
- Advanced search filters
- Wishlist functionality

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Email: support@sweetdreamsbakery.com
- Phone: +1 (234) 567-8900
- WhatsApp: +1 (234) 567-8900

---

**Sweet Dreams Bakery** - Fresh baked goods made with love and the finest ingredients! 🎂✨ 