document.addEventListener('DOMContentLoaded', () => {

    // Mobile Navigation Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-links a');

    mobileToggle.addEventListener('click', () => {
        navbar.classList.toggle('active');
        const icon = mobileToggle.querySelector('i');
        if (navbar.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('active');
            const icon = mobileToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // Sticky Header
    const header = document.getElementById('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
            header.style.padding = '10px 0';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
            header.style.padding = '15px 0';
        }
    });

    // Active Link Highlight on Scroll
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // Simple Reveal Animation
    const revealElements = document.querySelectorAll('.menu-card, .about-content, .about-image');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // Initialize styles for reveal animation
    revealElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease-out';
    });

    window.addEventListener('scroll', revealOnScroll);
    // Trigger once on load
    revealOnScroll();

    // Reservation Form Handler
    const reservationForm = document.getElementById('reservation-form');
    if (reservationForm) {
        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your reservation! We will contact you shortly to confirm.');
            reservationForm.reset();
        });
    }


    // Login Modal Logic
    const loginModal = document.getElementById('login-modal');
    const loginBtn = document.getElementById('login-btn');
    const closeBtn = document.querySelector('.close-modal');

    // Open Modal
    loginBtn.addEventListener('click', () => {
        loginModal.style.display = 'block';
        setTimeout(() => {
            loginModal.classList.add('show');
        }, 10); // Small delay for transition
    });

    // Close Modal
    const closeModal = () => {
        loginModal.classList.remove('show');
        setTimeout(() => {
            loginModal.style.display = 'none';
        }, 300); // Wait for transition
    };

    closeBtn.addEventListener('click', closeModal);

    // Close on outside click
    window.addEventListener('click', (e) => {
        if (e.target == loginModal) {
            closeModal();
        }
    });

    // Login Form Submit (Simulation)
    const loginForm = document.querySelector('.login-form');
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = loginForm.querySelector('input[type="email"]').value;
        alert(`Welcome back, ${email}! You have successfully logged in.`);
        closeModal();
        loginForm.reset();

        // Update login button to show "Account" (Simulation)
        loginBtn.textContent = 'Account';
        loginBtn.classList.remove('btn-outline');
        loginBtn.classList.add('btn-primary');
    });
    
    /* --- Cart System Logic --- */
    
    let cart = [];
    const cartBtn = document.getElementById('cart-btn');
    const cartModal = document.getElementById('cart-modal');
    const closeCartBtn = document.querySelector('.close-cart');
    const cartCount = document.getElementById('cart-count');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const checkoutBtn = document.getElementById('checkout-btn');
    const addToCartBtns = document.querySelectorAll('.menu-card .btn-icon');

    // Add to Cart
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.menu-card');
            const title = card.querySelector('h3').textContent;
            const priceStr = card.querySelector('.price').textContent;
            const price = parseFloat(priceStr.replace('$', ''));
            const image = card.querySelector('img').src;

            const existingItem = cart.find(item => item.title === title);
            
            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({
                    title,
                    price,
                    image,
                    quantity: 1
                });
            }

            updateCartCount();
            showToast(`${title} added to cart!`);
            
            // Animation effect on button
            const originalIcon = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-check"></i>';
            setTimeout(() => {
                btn.innerHTML = originalIcon;
            }, 1000);
        });
    });

    function updateCartCount() {
        const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
        cartCount.textContent = totalItems;
    }

    function renderCartItems() {
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p style="text-align: center; color: #666;">Your cart is empty.</p>';
            cartTotalPrice.textContent = '$0';
            return;
        }

        cartItemsContainer.innerHTML = cart.map((item, index) => `
            <div class="cart-item" style="display: flex; align-items: center; margin-bottom: 15px; border-bottom: 1px solid #f0f0f0; padding-bottom: 10px;">
                <img src="${item.image}" alt="${item.title}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px; margin-right: 15px;">
                <div style="flex: 1;">
                    <h4 style="margin: 0; font-size: 1rem;">${item.title}</h4>
                    <p style="margin: 5px 0 0; color: #666;">$${item.price} x ${item.quantity}</p>
                </div>
                <div style="font-weight: bold;">$${(item.price * item.quantity).toFixed(2)}</div>
                <button class="remove-item-btn" data-title="${item.title}" style="background: none; border: none; color: #ff4757; margin-left: 10px; cursor: pointer;"><i class="fas fa-trash"></i></button>
            </div>
        `).join('');

        const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        cartTotalPrice.textContent = '$' + total.toFixed(2);
        
        // Add listeners to remove buttons
        document.querySelectorAll('.remove-item-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const title = e.currentTarget.getAttribute('data-title');
                removeFromCart(title);
            });
        });
    }

    function removeFromCart(title) {
        const index = cart.findIndex(item => item.title === title);
        if (index > -1) {
            cart.splice(index, 1);
            updateCartCount();
            renderCartItems();
        }
    };

    // Open Cart Modal
    cartBtn.addEventListener('click', () => {
        renderCartItems();
        cartModal.style.display = 'block';
        setTimeout(() => {
            cartModal.classList.add('show');
        }, 10);
    });

    // Close Cart Modal (use variable name consistent with other close btn if needed, but here we select generic selector)
    // Re-selecting just in case
    const closeStartBtnActual = document.querySelector('.close-cart');
    const hideCartModal = () => {
        cartModal.classList.remove('show');
        setTimeout(() => {
            cartModal.style.display = 'none';
        }, 300);
    };

    if (closeStartBtnActual) {
        closeStartBtnActual.addEventListener('click', hideCartModal);
    }

    window.addEventListener('click', (e) => {
        if (e.target == cartModal) {
            hideCartModal();
        }
    });

    // Checkout
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        alert('Thank you for your order! Your delicious food is on the way.');
        cart = [];
        updateCartCount();
        hideCartModal();
    });

    // Simple Toast Notification
    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        toast.style.position = 'fixed';
        toast.style.bottom = '20px';
        toast.style.right = '20px';
        toast.style.background = '#2ecc71';
        toast.style.color = 'white';
        toast.style.padding = '10px 20px';
        toast.style.borderRadius = '5px';
        toast.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
        toast.style.zIndex = '10000';
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s';

        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '1';
        }, 10);

        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }

});
