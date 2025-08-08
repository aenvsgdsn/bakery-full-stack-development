// Global variables
let cart = [];
let isLoggedIn = false;
let currentUser = null;

// API base URL - Update this to match your server setup
const API_BASE_URL = window.location.origin + '/courser%20project/php/api';

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initializeApp();
    
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });
    
    // Load cart from localStorage
    loadCart();
    updateCartDisplay();
});

// Initialize application
function initializeApp() {
    // Check if user is logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        isLoggedIn = true;
        updateLoginStatus();
    }
    
    // Add fade-in animation to elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.category-card, .hero-content, .offer-content');
    animatedElements.forEach(el => observer.observe(el));
}

// Cart Functions
function addToCart(item) {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartDisplay();
    showNotification('Item added to cart!', 'success');
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCart();
    updateCartDisplay();
    showNotification('Item removed from cart!', 'info');
}

function updateQuantity(itemId, newQuantity) {
    const item = cart.find(item => item.id === itemId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(itemId);
        } else {
            item.quantity = newQuantity;
            saveCart();
            updateCartDisplay();
        }
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
    
    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>$${item.price.toFixed(2)}</p>
                    </div>
                    <div class="cart-item-controls">
                        <button onclick="updateQuantity('${item.id}', ${item.quantity - 1})">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
                        <button class="remove-btn" onclick="removeFromCart('${item.id}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `).join('');
        }
    }
    
    if (cartTotal) {
        const total = calculateTotal();
        cartTotal.textContent = total.toFixed(2);
    }
}

function calculateTotal() {
    let total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Apply 5% discount for logged-in users
    if (isLoggedIn) {
        total = total * 0.95;
    }
    
    return total;
}

// Modal Functions
function openCart() {
    const modal = document.getElementById('cart-modal');
    if (modal) {
        modal.style.display = 'block';
        updateCartDisplay();
    }
}

function closeCart() {
    const modal = document.getElementById('cart-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('cart-modal');
    if (event.target === modal) {
        closeCart();
    }
}

// Login Functions
async function login(email, password) {
    try {
        const response = await fetch(`${API_BASE_URL}/auth.php`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                action: 'login',
                email: email,
                password: password
            })
        });

        const data = await response.json();
        
        if (data.success) {
            currentUser = data.user;
            isLoggedIn = true;
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            updateLoginStatus();
            showNotification(data.message, 'success');
            return true;
        } else {
            showNotification(data.message, 'error');
            return false;
        }
    } catch (error) {
        console.error('Login error:', error);
        showNotification('Login failed. Please try again.', 'error');
        return false;
    }
}

async function logout() {
    try {
        if (currentUser && currentUser.id) {
            const response = await fetch(`${API_BASE_URL}/auth.php`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    action: 'logout',
                    user_id: currentUser.id
                })
            });

            const data = await response.json();
            if (data.success) {
                showNotification(data.message, 'info');
            }
        }
    } catch (error) {
        console.error('Logout error:', error);
    }
    
    currentUser = null;
    isLoggedIn = false;
    localStorage.removeItem('currentUser');
    updateLoginStatus();
    showNotification('Logged out successfully!', 'info');
}

function updateLoginStatus() {
    const loginBtn = document.querySelector('.login-btn');
    if (loginBtn) {
        if (isLoggedIn) {
            loginBtn.textContent = `Hi, ${currentUser.name}`;
            loginBtn.onclick = function() {
                logout();
                window.location.href = 'index.html';
            };
        } else {
            loginBtn.textContent = 'Login';
            loginBtn.onclick = function() {
                window.location.href = 'login.html';
            };
        }
    }
}

// Checkout Function
async function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    
    try {
        // Prepare order data for PHP backend
        const orderData = {
            action: 'create',
            user_id: isLoggedIn ? currentUser.id : null,
            is_logged_in_user: isLoggedIn,
            items: cart.map(item => ({
                id: item.id,
                name: item.name,
                category: item.category,
                price: item.price,
                quantity: item.quantity
            }))
        };
        
        // If guest user, prompt for contact info
        if (!isLoggedIn) {
            const guestName = prompt('Please enter your name:');
            const guestEmail = prompt('Please enter your email:');
            const guestPhone = prompt('Please enter your phone number (optional):');
            
            if (!guestName || !guestEmail) {
                showNotification('Name and email are required for guest orders!', 'error');
                return;
            }
            
            orderData.guest_name = guestName;
            orderData.guest_email = guestEmail;
            orderData.guest_phone = guestPhone || '';
        }
        
        const response = await fetch(`${API_BASE_URL}/orders.php`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(orderData)
        });

        const data = await response.json();
        
        if (data.success) {
            // Clear cart
            cart = [];
            saveCart();
            updateCartDisplay();
            closeCart();
            
            showNotification('Order placed successfully! Order #' + data.order_number, 'success');
            
            // Save order to localStorage for reference
            const orders = JSON.parse(localStorage.getItem('orders') || '[]');
            orders.push({
                id: data.order_id,
                order_number: data.order_number,
                items: cart,
                timestamp: new Date().toISOString()
            });
            localStorage.setItem('orders', JSON.stringify(orders));
            
            // Redirect to order confirmation
            setTimeout(() => {
                window.location.href = 'order-confirmation.html?id=' + data.order_id + '&number=' + data.order_number;
            }, 1500);
        } else {
            showNotification(data.message, 'error');
        }
    } catch (error) {
        console.error('Checkout error:', error);
        showNotification('Order placement failed. Please try again.', 'error');
    }
}

// Utility Functions
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;
    
    // Add styles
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
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 3000);
}

// Add CSS for notifications
const notificationStyles = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .notification-content button {
        background: none;
        border: none;
        color: white;
        font-size: 18px;
        cursor: pointer;
        padding: 0;
        margin-left: 10px;
    }
    
    .cart-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 15px 0;
        border-bottom: 1px solid #eee;
    }
    
    .cart-item-info h4 {
        margin: 0 0 5px 0;
        color: #333;
    }
    
    .cart-item-info p {
        margin: 0;
        color: #8B4513;
        font-weight: 600;
    }
    
    .cart-item-controls {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .cart-item-controls button {
        background: #8B4513;
        color: white;
        border: none;
        border-radius: 50%;
        width: 30px;
        height: 30px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .cart-item-controls .remove-btn {
        background: #f44336;
    }
    
    .empty-cart {
        text-align: center;
        color: #666;
        font-style: italic;
    }
`;

// Inject notification styles
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

// Export functions for use in other pages
window.bakeryApp = {
    addToCart,
    removeFromCart,
    updateQuantity,
    openCart,
    closeCart,
    login,
    logout,
    checkout,
    showNotification,
    isLoggedIn: () => isLoggedIn,
    currentUser: () => currentUser
}; 