
    // Shopping cart functionality
    let cart = [];
    let cartTotal = 0;

    const formatCurrency = (value) => 
        new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);

    function addToCart(name, price, emoji) {
        const existingItem = cart.find(item => item.name === name);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                name: name,
                price: price,
                emoji: emoji,
                quantity: 1
            });
        }
        
        updateCartDisplay();
        showCartNotification(name);
    }

    function removeFromCart(index) {
        cart.splice(index, 1);
        updateCartDisplay();
    }

    function updateQuantity(index, change) {
        cart[index].quantity += change;
        if (cart[index].quantity <= 0) {
            removeFromCart(index);
        } else {
            updateCartDisplay();
        }
    }

    function updateCartDisplay() {
        const cartItemsContainer = document.getElementById('cart-items');
        const cartCountElement = document.getElementById('cart-count');
        const cartTotalElement = document.getElementById('cart-total');
        
        cartItemsContainer.innerHTML = '';
        cartTotal = 0;
        let totalItems = 0;
        
        cart.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            cartTotal += itemTotal;
            totalItems += item.quantity;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-image">${item.emoji}</div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${formatCurrency(item.price)} each</div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${index}, -1)">-</button>
                        <span style="margin: 0 10px; font-weight: bold;">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${index}, 1)">+</button>
                        <button class="quantity-btn" onclick="removeFromCart(${index})" style="background: #ff4757; margin-left: 10px;">×</button>
                    </div>
                </div>
            `;
            cartItemsContainer.appendChild(cartItem);
        });
        
        cartCountElement.textContent = totalItems;
        cartTotalElement.textContent = cartTotal.toFixed(2);
        
        // Hide cart count if empty
        cartCountElement.style.display = totalItems > 0 ? 'flex' : 'none';
    }

    function toggleCart() {
        const cartSidebar = document.querySelector('.cart-sidebar');
        const cartOverlay = document.querySelector('.cart-overlay');
        
        cartSidebar.classList.toggle('active');
        cartOverlay.classList.toggle('active');
    }

    function checkout() {
        if (cart.length === 0) {
            alert('Your cart is empty! Add some products first.');
            return;
        }
        
        const itemsList = cart.map(item => 
            `${item.quantity}x ${item.name} - ${formatCurrency(item.price * item.quantity)}`
        ).join('\n');

        alert(`Thank you for your order!\n\nItems:\n${itemsList}\n\nTotal: ${formatCurrency(cartTotal)}\n\nYou'll be redirected to our secure payment system. Your order will be ready for pickup at your preferred FitZone location within 24 hours.`);
        
        // Clear cart after checkout
        cart = [];
        updateCartDisplay();
        toggleCart();
    }

    function showCartNotification(productName) {
        // Create a temporary notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--secondary-gradient);
            color: white;
            padding: 15px 25px;
            border-radius: 25px;
            z-index: 3000;
            font-weight: 600;
            box-shadow: var(--shadow-medium);
            transform: translateX(400px);
            transition: transform 0.3s ease;
        `;
        notification.textContent = `${productName} added to cart!`;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    // Page navigation with loading animation
    function showPage(pageId, event) {
        const loader = document.querySelector('.page-loader');
        loader.classList.add('active');
        
        setTimeout(() => {
            // Hide all pages
            const pages = document.querySelectorAll('.page');
            pages.forEach(page => page.classList.remove('active'));
            
            // Show selected page
            document.getElementById(pageId).classList.add('active');
            
            // Update active nav link
            const navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach(link => link.classList.remove('active'));
            if (event) event.target.classList.add('active');
            
            // Close mobile menu if open
            const navMenu = document.querySelector('.nav-menu');
            navMenu.classList.remove('active');
            
            // Scroll to top
            window.scrollTo(0, 0);
            
            // Hide loader
            loader.classList.remove('active');
        }, 300);
    }

    // Mobile menu toggle
    function toggleMenu() {
        const navMenu = document.querySelector('.nav-menu');
        navMenu.classList.toggle('active');
    }

    // Contact form submission
    function submitContactForm(event) {
        event.preventDefault();
        
        const formData = new FormData(event.target);
        const name = formData.get('name');
        const email = formData.get('email');
        const location = formData.get('location') || 'any location';
        const subject = formData.get('subject');
        
        // Simulate form submission
        alert(`Thank you, ${name}! Your message about "${subject}" has been received. We'll get back to you at ${email} within 24 hours. We've noted your interest in our ${location} location.`);
        
        // Reset form
        event.target.reset();
    }

    // Smooth navbar background change on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(0, 0, 0, 0.98)';
        } else {
            navbar.style.background = 'rgba(0, 0, 0, 0.95)';
        }
    });

    // Close mobile menu and cart when clicking outside
    document.addEventListener('click', function(event) {
        const navMenu = document.querySelector('.nav-menu');
        const hamburger = document.querySelector('.hamburger');
        const cartSidebar = document.querySelector('.cart-sidebar');
        const cartIcon = document.querySelector('.cart-icon');
        
        if (!navMenu.contains(event.target) && !hamburger.contains(event.target)) {
            navMenu.classList.remove('active');
        }
        
        if (!cartSidebar.contains(event.target) && !cartIcon.contains(event.target)) {
            cartSidebar.classList.remove('active');
            document.querySelector('.cart-overlay').classList.remove('active');
        }
    });

    // Add smooth animations on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all glass cards for animation
    document.addEventListener('DOMContentLoaded', function() {
        const cards = document.querySelectorAll('.glass-card');
        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'all 0.6s ease';
            observer.observe(card);
        });
    });

    // Add click handlers for booking buttons and directions
    document.addEventListener('click', function(event) {
        if (event.target.textContent === 'Book Session') {
            const trainerName = event.target.closest('.glass-card').querySelector('h3').textContent;
            alert(`Booking session with ${trainerName}! You'll be redirected to our booking system. Please call (555) 123-4567 or visit any location to complete your booking.`);
        }
        
        if (event.target.textContent === 'Get Directions') {
            const locationName = event.target.closest('.glass-card').querySelector('h4').textContent;
            alert(`Opening directions to ${locationName}! In a real application, this would open your preferred maps application.`);
        }
    });
