// Fast Food Page JavaScript

// Sample fast food products data
const fastFoodProducts = [
    // Pizza
    {
        id: 'pizza-1',
        name: 'Margherita Pizza',
        category: 'pizza',
        description: 'Classic tomato sauce, mozzarella, and basil',
        price: 12.99,
        icon: 'fas fa-pizza-slice',
        badge: 'popular'
    },
    {
        id: 'pizza-2',
        name: 'Pepperoni Pizza',
        category: 'pizza',
        description: 'Spicy pepperoni with melted cheese',
        price: 14.99,
        icon: 'fas fa-pizza-slice',
        badge: 'popular'
    },
    {
        id: 'pizza-3',
        name: 'Vegetarian Pizza',
        category: 'pizza',
        description: 'Fresh vegetables with mozzarella cheese',
        price: 13.99,
        icon: 'fas fa-pizza-slice'
    },
    {
        id: 'pizza-4',
        name: 'BBQ Chicken Pizza',
        category: 'pizza',
        description: 'BBQ sauce, grilled chicken, and onions',
        price: 15.99,
        icon: 'fas fa-pizza-slice',
        badge: 'new'
    },
    
    // Sandwiches
    {
        id: 'sandwich-1',
        name: 'Club Sandwich',
        category: 'sandwiches',
        description: 'Turkey, bacon, lettuce, tomato, and mayo',
        price: 8.99,
        icon: 'fas fa-hamburger',
        badge: 'popular'
    },
    {
        id: 'sandwich-2',
        name: 'Chicken Caesar Wrap',
        category: 'sandwiches',
        description: 'Grilled chicken with Caesar dressing and romaine',
        price: 9.99,
        icon: 'fas fa-hamburger'
    },
    {
        id: 'sandwich-3',
        name: 'Veggie Delight',
        category: 'sandwiches',
        description: 'Fresh vegetables with hummus spread',
        price: 7.99,
        icon: 'fas fa-hamburger'
    },
    {
        id: 'sandwich-4',
        name: 'Italian Sub',
        category: 'sandwiches',
        description: 'Salami, ham, provolone, and Italian dressing',
        price: 10.99,
        icon: 'fas fa-hamburger'
    },
    
    // Burgers
    {
        id: 'burger-1',
        name: 'Classic Cheeseburger',
        category: 'burgers',
        description: 'Beef patty with cheese, lettuce, and tomato',
        price: 9.99,
        icon: 'fas fa-hamburger',
        badge: 'popular'
    },
    {
        id: 'burger-2',
        name: 'Bacon Deluxe',
        category: 'burgers',
        description: 'Beef patty with bacon, cheese, and special sauce',
        price: 11.99,
        icon: 'fas fa-hamburger'
    },
    {
        id: 'burger-3',
        name: 'Veggie Burger',
        category: 'burgers',
        description: 'Plant-based patty with fresh vegetables',
        price: 8.99,
        icon: 'fas fa-hamburger'
    },
    {
        id: 'burger-4',
        name: 'Mushroom Swiss',
        category: 'burgers',
        description: 'Beef patty with sautéed mushrooms and Swiss cheese',
        price: 10.99,
        icon: 'fas fa-hamburger'
    },
    
    // Wraps
    {
        id: 'wrap-1',
        name: 'Chicken Fajita Wrap',
        category: 'wraps',
        description: 'Grilled chicken with peppers and onions',
        price: 8.99,
        icon: 'fas fa-burrito',
        badge: 'new'
    },
    {
        id: 'wrap-2',
        name: 'Falafel Wrap',
        category: 'wraps',
        description: 'Crispy falafel with tahini sauce and vegetables',
        price: 7.99,
        icon: 'fas fa-burrito'
    },
    {
        id: 'wrap-3',
        name: 'Greek Gyro',
        category: 'wraps',
        description: 'Lamb with tzatziki sauce and fresh vegetables',
        price: 9.99,
        icon: 'fas fa-burrito'
    },
    {
        id: 'wrap-4',
        name: 'Buffalo Chicken Wrap',
        category: 'wraps',
        description: 'Spicy buffalo chicken with ranch dressing',
        price: 8.99,
        icon: 'fas fa-burrito'
    },
    
    // Sides
    {
        id: 'side-1',
        name: 'French Fries',
        category: 'sides',
        description: 'Crispy golden fries with sea salt',
        price: 3.99,
        icon: 'fas fa-french-fries',
        badge: 'popular'
    },
    {
        id: 'side-2',
        name: 'Onion Rings',
        category: 'sides',
        description: 'Beer-battered onion rings',
        price: 4.99,
        icon: 'fas fa-french-fries'
    },
    {
        id: 'side-3',
        name: 'Garlic Bread',
        category: 'sides',
        description: 'Toasted bread with garlic butter and herbs',
        price: 2.99,
        icon: 'fas fa-bread-slice'
    },
    {
        id: 'side-4',
        name: 'Side Salad',
        category: 'sides',
        description: 'Fresh mixed greens with vinaigrette',
        price: 3.99,
        icon: 'fas fa-leaf'
    }
];

// Global variables
let currentCategory = 'all';
let filteredProducts = [...fastFoodProducts];

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeFastFoodPage();
});

// Initialize fast food page
function initializeFastFoodPage() {
    loadProducts();
    setupFilterButtons();
    setupSearchFunctionality();
}

// Load and display products
function loadProducts() {
    const productsGrid = document.getElementById('products-grid');
    
    if (!productsGrid) return;
    
    // Show loading state
    productsGrid.innerHTML = `
        <div class="products-loading">
            <i class="fas fa-spinner"></i>
            <p>Loading menu...</p>
        </div>
    `;
    
    // Simulate loading delay
    setTimeout(() => {
        displayProducts(filteredProducts);
    }, 500);
}

// Display products in grid
function displayProducts(products) {
    const productsGrid = document.getElementById('products-grid');
    
    if (!productsGrid) return;
    
    if (products.length === 0) {
        productsGrid.innerHTML = `
            <div class="products-empty">
                <i class="fas fa-search"></i>
                <h3>No items found</h3>
                <p>Try adjusting your filters or search terms.</p>
            </div>
        `;
        return;
    }
    
    const productsHTML = products.map(product => createProductCard(product)).join('');
    productsGrid.innerHTML = productsHTML;
    
    // Add animation to cards
    const cards = productsGrid.querySelectorAll('.product-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('fade-in');
        }, index * 100);
    });
}

// Create product card HTML
function createProductCard(product) {
    const badgeHTML = product.badge ? `<div class="product-badge ${product.badge}">${product.badge.toUpperCase()}</div>` : '';
    
    return `
        <div class="product-card" data-category="${product.category}" data-id="${product.id}">
            ${badgeHTML}
            <div class="product-image">
                <i class="${product.icon} product-icon"></i>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-actions">
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateProductQuantity('${product.id}', -1)">-</button>
                        <span class="quantity-display" id="qty-${product.id}">1</span>
                        <button class="quantity-btn" onclick="updateProductQuantity('${product.id}', 1)">+</button>
                    </div>
                    <button class="add-to-cart-btn" onclick="addProductToCart('${product.id}')">
                        <i class="fas fa-shopping-cart"></i>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Setup filter buttons
function setupFilterButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            filterProducts(category);
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Filter products by category
function filterProducts(category) {
    currentCategory = category;
    
    if (category === 'all') {
        filteredProducts = [...fastFoodProducts];
    } else {
        filteredProducts = fastFoodProducts.filter(product => product.category === category);
    }
    
    displayProducts(filteredProducts);
}

// Setup search functionality
function setupSearchFunctionality() {
    // Add search input
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search menu items...';
    searchInput.className = 'search-input';
    searchInput.style.cssText = `
        width: 100%;
        max-width: 300px;
        padding: 10px 15px;
        border: 2px solid #8B4513;
        border-radius: 25px;
        margin: 1rem auto;
        display: block;
        font-size: 1rem;
    `;
    
    const filterSection = document.querySelector('.filter-section .container');
    if (filterSection) {
        filterSection.appendChild(searchInput);
        
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            searchProducts(searchTerm);
        });
    }
}

// Search products
function searchProducts(searchTerm) {
    if (!searchTerm) {
        filteredProducts = currentCategory === 'all' ? [...fastFoodProducts] : fastFoodProducts.filter(product => product.category === currentCategory);
    } else {
        filteredProducts = fastFoodProducts.filter(product => 
            (currentCategory === 'all' || product.category === currentCategory) &&
            (product.name.toLowerCase().includes(searchTerm) || 
             product.description.toLowerCase().includes(searchTerm))
        );
    }
    
    displayProducts(filteredProducts);
}

// Update product quantity
function updateProductQuantity(productId, change) {
    const quantityDisplay = document.getElementById(`qty-${productId}`);
    if (!quantityDisplay) return;
    
    let currentQuantity = parseInt(quantityDisplay.textContent);
    let newQuantity = currentQuantity + change;
    
    if (newQuantity < 1) {
        newQuantity = 1;
    }
    
    quantityDisplay.textContent = newQuantity;
}

// Add product to cart
function addProductToCart(productId) {
    const product = fastFoodProducts.find(p => p.id === productId);
    if (!product) return;
    
    const quantityDisplay = document.getElementById(`qty-${productId}`);
    const quantity = quantityDisplay ? parseInt(quantityDisplay.textContent) : 1;
    
    // Use the main cart function
    if (window.bakeryApp && window.bakeryApp.addToCart) {
        const itemToAdd = {
            ...product,
            quantity: quantity
        };
        
        // Add to cart multiple times based on quantity
        for (let i = 0; i < quantity; i++) {
            window.bakeryApp.addToCart(product);
        }
        
        // Reset quantity to 1
        if (quantityDisplay) {
            quantityDisplay.textContent = '1';
        }
        
        // Show success message
        showNotification(`${quantity} ${product.name} added to cart!`, 'success');
    }
}

// Show notification
function showNotification(message, type = 'info') {
    if (window.bakeryApp && window.bakeryApp.showNotification) {
        window.bakeryApp.showNotification(message, type);
    } else {
        // Fallback notification
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span>${message}</span>
                <button onclick="this.parentElement.parentElement.remove()">&times;</button>
            </div>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 3000;
            animation: slideInRight 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 3000);
    }
}

// Export functions for use in other scripts
window.fastFoodApp = {
    filterProducts,
    searchProducts,
    addProductToCart,
    updateProductQuantity,
    showNotification
}; 