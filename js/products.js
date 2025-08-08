// Products Page JavaScript

// Sample bakery products data
const bakeryProducts = [
    // Cakes
    {
        id: 'cake-1',
        name: 'Chocolate Cake',
        category: 'cakes',
        description: 'Rich chocolate cake with chocolate frosting',
        price: 25.99,
        icon: 'fas fa-birthday-cake',
        badge: 'popular'
    },
    {
        id: 'cake-2',
        name: 'Vanilla Cake',
        category: 'cakes',
        description: 'Classic vanilla cake with buttercream frosting',
        price: 22.99,
        icon: 'fas fa-birthday-cake'
    },
    {
        id: 'cake-3',
        name: 'Red Velvet Cake',
        category: 'cakes',
        description: 'Southern classic with cream cheese frosting',
        price: 28.99,
        icon: 'fas fa-birthday-cake',
        badge: 'new'
    },
    {
        id: 'cake-4',
        name: 'Carrot Cake',
        category: 'cakes',
        description: 'Moist carrot cake with walnuts and cream cheese frosting',
        price: 24.99,
        icon: 'fas fa-birthday-cake'
    },
    
    // Bread & Rolls
    {
        id: 'bread-1',
        name: 'Sourdough Bread',
        category: 'bread',
        description: 'Traditional sourdough with crispy crust',
        price: 4.99,
        icon: 'fas fa-bread-slice',
        badge: 'popular'
    },
    {
        id: 'bread-2',
        name: 'Whole Wheat Bread',
        category: 'bread',
        description: 'Healthy whole wheat bread',
        price: 3.99,
        icon: 'fas fa-bread-slice'
    },
    {
        id: 'bread-3',
        name: 'Cinnamon Rolls',
        category: 'bread',
        description: 'Sweet cinnamon rolls with cream cheese frosting',
        price: 2.99,
        icon: 'fas fa-bread-slice',
        badge: 'new'
    },
    {
        id: 'bread-4',
        name: 'French Baguette',
        category: 'bread',
        description: 'Crusty French baguette',
        price: 3.49,
        icon: 'fas fa-bread-slice'
    },
    
    // Pastries
    {
        id: 'pastry-1',
        name: 'Croissant',
        category: 'pastries',
        description: 'Buttery French croissant',
        price: 2.49,
        icon: 'fas fa-cookie-bite',
        badge: 'popular'
    },
    {
        id: 'pastry-2',
        name: 'Danish Pastry',
        category: 'pastries',
        description: 'Sweet Danish with fruit filling',
        price: 3.49,
        icon: 'fas fa-cookie-bite'
    },
    {
        id: 'pastry-3',
        name: 'Éclair',
        category: 'pastries',
        description: 'Chocolate éclair with cream filling',
        price: 3.99,
        icon: 'fas fa-cookie-bite'
    },
    {
        id: 'pastry-4',
        name: 'Pain au Chocolat',
        category: 'pastries',
        description: 'Chocolate-filled French pastry',
        price: 2.99,
        icon: 'fas fa-cookie-bite'
    },
    
    // Cookies
    {
        id: 'cookie-1',
        name: 'Chocolate Chip Cookies',
        category: 'cookies',
        description: 'Classic chocolate chip cookies',
        price: 1.99,
        icon: 'fas fa-cookie',
        badge: 'popular'
    },
    {
        id: 'cookie-2',
        name: 'Oatmeal Raisin Cookies',
        category: 'cookies',
        description: 'Healthy oatmeal cookies with raisins',
        price: 1.79,
        icon: 'fas fa-cookie'
    },
    {
        id: 'cookie-3',
        name: 'Sugar Cookies',
        category: 'cookies',
        description: 'Decorated sugar cookies',
        price: 2.49,
        icon: 'fas fa-cookie'
    },
    {
        id: 'cookie-4',
        name: 'Peanut Butter Cookies',
        category: 'cookies',
        description: 'Soft peanut butter cookies',
        price: 1.89,
        icon: 'fas fa-cookie'
    },
    
    // Desserts
    {
        id: 'dessert-1',
        name: 'Tiramisu',
        category: 'desserts',
        description: 'Italian coffee-flavored dessert',
        price: 6.99,
        icon: 'fas fa-ice-cream',
        badge: 'new'
    },
    {
        id: 'dessert-2',
        name: 'Cheesecake',
        category: 'desserts',
        description: 'New York style cheesecake',
        price: 5.99,
        icon: 'fas fa-ice-cream',
        badge: 'popular'
    },
    {
        id: 'dessert-3',
        name: 'Apple Pie',
        category: 'desserts',
        description: 'Classic apple pie with cinnamon',
        price: 4.99,
        icon: 'fas fa-ice-cream'
    },
    {
        id: 'dessert-4',
        name: 'Chocolate Mousse',
        category: 'desserts',
        description: 'Rich chocolate mousse',
        price: 5.49,
        icon: 'fas fa-ice-cream'
    }
];

// Global variables
let currentCategory = 'all';
let filteredProducts = [...bakeryProducts];

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeProductsPage();
});

// Initialize products page
function initializeProductsPage() {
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
            <p>Loading products...</p>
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
                <h3>No products found</h3>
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
        filteredProducts = [...bakeryProducts];
    } else {
        filteredProducts = bakeryProducts.filter(product => product.category === category);
    }
    
    displayProducts(filteredProducts);
}

// Setup search functionality
function setupSearchFunctionality() {
    // Add search input if needed
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search products...';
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
        filteredProducts = currentCategory === 'all' ? [...bakeryProducts] : bakeryProducts.filter(product => product.category === currentCategory);
    } else {
        filteredProducts = bakeryProducts.filter(product => 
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
    const product = bakeryProducts.find(p => p.id === productId);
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
window.productsApp = {
    filterProducts,
    searchProducts,
    addProductToCart,
    updateProductQuantity,
    showNotification
}; 