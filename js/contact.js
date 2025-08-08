// Contact Page JavaScript

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeContactPage();
});

// Initialize contact page
function initializeContactPage() {
    setupContactForm();
    setupSocialLinks();
    setupMapFunctionality();
    addAnimationEffects();
}

// Setup contact form
function setupContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (!contactForm) return;
    
    // Real-time validation
    const formInputs = contactForm.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this);
            }
        });
    });
    
    // Form submission
    contactForm.addEventListener('submit', handleContactForm);
}

// Validate individual field
function validateField(field) {
    const fieldName = field.name;
    const fieldValue = field.value.trim();
    const formGroup = field.closest('.form-group');
    
    // Remove existing validation classes
    formGroup.classList.remove('error', 'success');
    
    // Remove existing error message
    const existingError = formGroup.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    let isValid = true;
    let errorMessage = '';
    
    switch (fieldName) {
        case 'name':
            if (!fieldValue) {
                isValid = false;
                errorMessage = 'Name is required';
            } else if (fieldValue.length < 2) {
                isValid = false;
                errorMessage = 'Name must be at least 2 characters';
            }
            break;
            
        case 'email':
            if (!fieldValue) {
                isValid = false;
                errorMessage = 'Email is required';
            } else if (!isValidEmail(fieldValue)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
            break;
            
        case 'phone':
            if (fieldValue && !isValidPhone(fieldValue)) {
                isValid = false;
                errorMessage = 'Please enter a valid phone number';
            }
            break;
            
        case 'subject':
            if (!fieldValue) {
                isValid = false;
                errorMessage = 'Please select a subject';
            }
            break;
            
        case 'message':
            if (!fieldValue) {
                isValid = false;
                errorMessage = 'Message is required';
            } else if (fieldValue.length < 10) {
                isValid = false;
                errorMessage = 'Message must be at least 10 characters';
            }
            break;
    }
    
    if (!isValid) {
        formGroup.classList.add('error');
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = errorMessage;
        formGroup.appendChild(errorDiv);
    } else if (fieldValue) {
        formGroup.classList.add('success');
    }
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Phone validation
function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// Handle contact form submission
async function handleContactForm(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const submitBtn = form.querySelector('button[type="submit"]');
    
    // Validate all fields
    const formInputs = form.querySelectorAll('input, select, textarea');
    let isFormValid = true;
    
    formInputs.forEach(input => {
        validateField(input);
        if (input.closest('.form-group').classList.contains('error')) {
            isFormValid = false;
        }
    });
    
    if (!isFormValid) {
        showNotification('Please fix the errors in the form.', 'error');
        return;
    }
    
    // Show loading state
    const originalText = submitBtn.innerHTML;
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    try {
        // API base URL - Update this to match your server setup
        const API_BASE_URL = window.location.origin + '/courser%20project/php/api';
        
        // Prepare form data for API
        const formDataObj = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            subject: formData.get('subject'),
            message: formData.get('message')
        };
        
        const response = await fetch(`${API_BASE_URL}/contact.php`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formDataObj)
        });

        const data = await response.json();
        
        if (data.success) {
            // Show success message
            showNotification(data.message, 'success');
            submitBtn.classList.add('success-animation');
            
            // Reset form
            setTimeout(() => {
                form.reset();
                form.querySelectorAll('.form-group').forEach(group => {
                    group.classList.remove('error', 'success');
                    const errorMessage = group.querySelector('.error-message');
                    if (errorMessage) {
                        errorMessage.remove();
                    }
                });
                
                // Reset button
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
        console.error('Contact form error:', error);
        showNotification('Failed to send message. Please try again.', 'error');
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
    }
}

// Setup social media links
function setupSocialLinks() {
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const platform = this.closest('.social-card').classList.contains('facebook') ? 'Facebook' :
                           this.closest('.social-card').classList.contains('instagram') ? 'Instagram' : 'WhatsApp';
            
            // Track social media clicks (in real app, this would be analytics)
            console.log(`User clicked on ${platform} link`);
            
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
}

// Setup map functionality
function setupMapFunctionality() {
    // This would integrate with Google Maps API in a real application
    console.log('Map functionality would be implemented here');
}

// Open map directions
function openMap() {
    // In a real app, this would open Google Maps with directions
    const address = '123 Bakery Street, Downtown District, City, State 12345';
    const encodedAddress = encodeURIComponent(address);
    const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
    
    window.open(mapUrl, '_blank');
    
    showNotification('Opening directions in Google Maps...', 'info');
}

// Add animation effects
function addAnimationEffects() {
    // Intersection Observer for fade-in animations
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
    const animatedElements = document.querySelectorAll('.contact-item, .social-card, .contact-form-container');
    animatedElements.forEach(el => observer.observe(el));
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
window.contactApp = {
    validateField,
    handleContactForm,
    openMap,
    showNotification
}; 