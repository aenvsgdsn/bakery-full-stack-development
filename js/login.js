// Login Page JavaScript

// Tab switching functionality
function switchTab(tabName) {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const loginTab = document.querySelector('.tab-btn:first-child');
    const registerTab = document.querySelector('.tab-btn:last-child');
    
    if (tabName === 'login') {
        loginForm.classList.add('active');
        registerForm.classList.remove('active');
        loginTab.classList.add('active');
        registerTab.classList.remove('active');
    } else {
        registerForm.classList.add('active');
        loginForm.classList.remove('active');
        registerTab.classList.add('active');
        loginTab.classList.remove('active');
    }
}

// Password visibility toggle
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const icon = input.nextElementSibling;
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Form validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

function validatePhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const formGroup = field.closest('.form-group');
    
    formGroup.classList.add('error');
    formGroup.classList.remove('success');
    
    let errorMessage = formGroup.querySelector('.error-message');
    if (!errorMessage) {
        errorMessage = document.createElement('div');
        errorMessage.className = 'error-message';
        formGroup.appendChild(errorMessage);
    }
    errorMessage.textContent = message;
}

function showFieldSuccess(fieldId) {
    const field = document.getElementById(fieldId);
    const formGroup = field.closest('.form-group');
    
    formGroup.classList.remove('error');
    formGroup.classList.add('success');
    
    const errorMessage = formGroup.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

function clearFieldValidation(fieldId) {
    const field = document.getElementById(fieldId);
    const formGroup = field.closest('.form-group');
    
    formGroup.classList.remove('error', 'success');
    
    const errorMessage = formGroup.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

// Real-time validation
document.addEventListener('DOMContentLoaded', function() {
    // Login form validation
    const loginEmail = document.getElementById('login-email');
    const loginPassword = document.getElementById('login-password');
    
    if (loginEmail) {
        loginEmail.addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                showFieldError('login-email', 'Please enter a valid email address');
            } else if (this.value) {
                showFieldSuccess('login-email');
            } else {
                clearFieldValidation('login-email');
            }
        });
        
        loginEmail.addEventListener('input', function() {
            if (this.value && validateEmail(this.value)) {
                showFieldSuccess('login-email');
            }
        });
    }
    
    if (loginPassword) {
        loginPassword.addEventListener('blur', function() {
            if (this.value && !validatePassword(this.value)) {
                showFieldError('login-password', 'Password must be at least 6 characters');
            } else if (this.value) {
                showFieldSuccess('login-password');
            } else {
                clearFieldValidation('login-password');
            }
        });
        
        loginPassword.addEventListener('input', function() {
            if (this.value && validatePassword(this.value)) {
                showFieldSuccess('login-password');
            }
        });
    }
    
    // Register form validation
    const registerName = document.getElementById('register-name');
    const registerEmail = document.getElementById('register-email');
    const registerPhone = document.getElementById('register-phone');
    const registerPassword = document.getElementById('register-password');
    const registerConfirmPassword = document.getElementById('register-confirm-password');
    
    if (registerName) {
        registerName.addEventListener('blur', function() {
            if (this.value && this.value.length < 2) {
                showFieldError('register-name', 'Name must be at least 2 characters');
            } else if (this.value) {
                showFieldSuccess('register-name');
            } else {
                clearFieldValidation('register-name');
            }
        });
    }
    
    if (registerEmail) {
        registerEmail.addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                showFieldError('register-email', 'Please enter a valid email address');
            } else if (this.value) {
                showFieldSuccess('register-email');
            } else {
                clearFieldValidation('register-email');
            }
        });
    }
    
    if (registerPhone) {
        registerPhone.addEventListener('blur', function() {
            if (this.value && !validatePhone(this.value)) {
                showFieldError('register-phone', 'Please enter a valid phone number');
            } else if (this.value) {
                showFieldSuccess('register-phone');
            } else {
                clearFieldValidation('register-phone');
            }
        });
    }
    
    if (registerPassword) {
        registerPassword.addEventListener('blur', function() {
            if (this.value && !validatePassword(this.value)) {
                showFieldError('register-password', 'Password must be at least 6 characters');
            } else if (this.value) {
                showFieldSuccess('register-password');
            } else {
                clearFieldValidation('register-password');
            }
        });
    }
    
    if (registerConfirmPassword) {
        registerConfirmPassword.addEventListener('blur', function() {
            const password = registerPassword.value;
            if (this.value && this.value !== password) {
                showFieldError('register-confirm-password', 'Passwords do not match');
            } else if (this.value && this.value === password) {
                showFieldSuccess('register-confirm-password');
            } else {
                clearFieldValidation('register-confirm-password');
            }
        });
    }
    
    // Form submissions
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    // Social login buttons
    const facebookBtn = document.querySelector('.social-btn.facebook');
    const googleBtn = document.querySelector('.social-btn.google');
    
    if (facebookBtn) {
        facebookBtn.addEventListener('click', function() {
            showNotification('Facebook login coming soon!', 'info');
        });
    }
    
    if (googleBtn) {
        googleBtn.addEventListener('click', function() {
            showNotification('Google login coming soon!', 'info');
        });
    }
});

// Handle login form submission
async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const remember = document.querySelector('input[name="remember"]').checked;
    
    // Validate form
    let isValid = true;
    
    if (!email) {
        showFieldError('login-email', 'Email is required');
        isValid = false;
    } else if (!validateEmail(email)) {
        showFieldError('login-email', 'Please enter a valid email address');
        isValid = false;
    }
    
    if (!password) {
        showFieldError('login-password', 'Password is required');
        isValid = false;
    } else if (!validatePassword(password)) {
        showFieldError('login-password', 'Password must be at least 6 characters');
        isValid = false;
    }
    
    if (!isValid) {
        return;
    }
    
    // Show loading state
    const submitBtn = document.querySelector('.login-submit');
    const originalText = submitBtn.innerHTML;
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    try {
        // Use the login function from main script
        if (window.bakeryApp && window.bakeryApp.login) {
            const success = await window.bakeryApp.login(email, password);
            if (success) {
                showNotification('Login successful! You now get 5% off!', 'success');
                submitBtn.classList.add('success-animation');
                
                // Redirect to home page after a short delay
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            } else {
                showNotification('Login failed. Please try again.', 'error');
            }
        }
    } catch (error) {
        console.error('Login error:', error);
        showNotification('Login failed. Please try again.', 'error');
    } finally {
        // Reset button state
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
    }
}

// Handle register form submission
async function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const phone = document.getElementById('register-phone').value;
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm-password').value;
    const terms = document.querySelector('input[name="terms"]').checked;
    
    // Validate form
    let isValid = true;
    
    if (!name || name.length < 2) {
        showFieldError('register-name', 'Name must be at least 2 characters');
        isValid = false;
    }
    
    if (!email) {
        showFieldError('register-email', 'Email is required');
        isValid = false;
    } else if (!validateEmail(email)) {
        showFieldError('register-email', 'Please enter a valid email address');
        isValid = false;
    }
    
    if (!phone) {
        showFieldError('register-phone', 'Phone number is required');
        isValid = false;
    } else if (!validatePhone(phone)) {
        showFieldError('register-phone', 'Please enter a valid phone number');
        isValid = false;
    }
    
    if (!password) {
        showFieldError('register-password', 'Password is required');
        isValid = false;
    }
    
    if (!confirmPassword) {
        showFieldError('register-confirm-password', 'Please confirm your password');
        isValid = false;
    } else if (password !== confirmPassword) {
        showFieldError('register-confirm-password', 'Passwords do not match');
        isValid = false;
    }
    
    if (!terms) {
        showNotification('Please accept the Terms & Conditions', 'error');
        isValid = false;
    }
    
    if (!isValid) {
        return;
    }
    
    // Show loading state
    const submitBtn = document.querySelector('.register-submit');
    const originalText = submitBtn.innerHTML;
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    try {
        // API base URL - Update this to match your server setup
        const API_BASE_URL = window.location.origin + '/courser%20project/php/api';
        
        const response = await fetch(`${API_BASE_URL}/auth.php`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                action: 'register',
                full_name: name,
                email: email,
                password: password,
                phone_number: phone
            })
        });

        const data = await response.json();
        
        if (data.success) {
            showNotification(data.message, 'success');
            submitBtn.classList.add('success-animation');
            
            // Switch to login tab
            setTimeout(() => {
                switchTab('login');
                // Pre-fill email
                document.getElementById('login-email').value = email;
                submitBtn.classList.remove('loading', 'success-animation');
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            }, 1500);
        } else {
            showNotification(data.message, 'error');
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    } catch (error) {
        console.error('Registration error:', error);
        showNotification('Registration failed. Please try again.', 'error');
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
    }
}

// Enhanced notification function for login page
function showNotification(message, type = 'info') {
    // Use the main notification function if available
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