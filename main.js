document.addEventListener('DOMContentLoaded', () => {
    // --- Cart State Management ---
    let cart = [];
    const cartCountElement = document.getElementById('cart-toggle');
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartTotalElement = document.querySelector('.cart-footer span:last-child');

    function updateCartUI() {
        // Update Nav Count
        if (cartCountElement) {
            cartCountElement.textContent = `Cart (${cart.reduce((acc, item) => acc + item.quantity, 0)})`;
        }

        // Update Sidebar List
        if (cartItemsContainer) {
            if (cart.length === 0) {
                cartItemsContainer.innerHTML = '<p style="color: var(--text-muted); text-align: center; margin-top: 50px;">Your cart is currently empty.</p>';
            } else {
                cartItemsContainer.innerHTML = cart.map((item, index) => `
                    <div class="cart-item" style="display: flex; gap: 20px; margin-bottom: 25px; align-items: center; border-bottom: 1px solid rgba(0,0,0,0.05); padding-bottom: 15px;">
                        <div style="width: 60px; height: 60px; background-image: ${item.img}; background-size: cover;"></div>
                        <div style="flex-grow: 1;">
                            <h4 style="font-size: 14px; color: var(--secondary);">${item.title}</h4>
                            <p style="font-size: 13px; color: var(--accent);">${item.price}</p>
                            <div style="display: flex; align-items: center; gap: 10px; margin-top: 5px;">
                                <button class="qty-btn" onclick="window.changeQty(${index}, -1)" style="font-size: 18px;">-</button>
                                <span style="font-size: 14px;">${item.quantity}</span>
                                <button class="qty-btn" onclick="window.changeQty(${index}, 1)" style="font-size: 18px;">+</button>
                            </div>
                        </div>
                        <span onclick="window.removeItem(${index})" style="cursor: pointer; font-size: 12px; color: var(--text-muted);">Remove</span>
                    </div>
                `).join('');
            }
        }

        // Update Total
        const total = cart.reduce((acc, item) => {
            const price = parseFloat(item.price.replace('$', ''));
            return acc + (price * item.quantity);
        }, 0);
        if (cartTotalElement) {
            cartTotalElement.textContent = `$${total.toFixed(2)}`;
        }
    }

    window.changeQty = (index, delta) => {
        cart[index].quantity += delta;
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
        updateCartUI();
    };

    window.removeItem = (index) => {
        cart.splice(index, 1);
        updateCartUI();
    };

    function addToCart(title, price, img) {
        const existingItem = cart.find(item => item.title === title);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ title, price, img, quantity: 1 });
        }
        updateCartUI();

        // Open cart sidebar automatically on add
        cartSidebar.classList.add('open');
        cartOverlay.style.display = 'block';
    }

    // Modal Add-to-Cart Button
    const modalAddBtn = document.querySelector('.modal-content .btn-primary');
    if (modalAddBtn) {
        modalAddBtn.addEventListener('click', () => {
            const title = document.getElementById('modal-title').textContent;
            const price = document.getElementById('modal-price').textContent;
            const img = document.querySelector('.modal-img').style.backgroundImage;
            addToCart(title, price, img);
            modalOverlay.style.display = 'none';
        });
    }

    // --- Page Controls & UI ---
    // Cart Logic
    const cartToggle = document.getElementById('cart-toggle');
    const cartClose = document.getElementById('cart-close');
    const cartSidebar = document.querySelector('.cart-sidebar');
    const cartOverlay = document.querySelector('.cart-overlay');

    if (cartToggle) {
        cartToggle.addEventListener('click', (e) => {
            e.preventDefault();
            cartSidebar.classList.add('open');
            cartOverlay.style.display = 'block';
        });
    }

    if (cartClose) {
        cartClose.addEventListener('click', () => {
            cartSidebar.classList.remove('open');
            cartOverlay.style.display = 'none';
        });
    }

    if (cartOverlay) {
        cartOverlay.addEventListener('click', () => {
            cartSidebar.classList.remove('open');
            cartOverlay.style.display = 'none';
        });
    }

    // Quick View Modal
    const modalOverlay = document.querySelector('.modal-overlay');
    const modalClose = document.querySelector('.modal-close');

    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', () => {
            const title = card.querySelector('h3').textContent;
            const price = card.querySelector('.price').textContent;
            const imgStyle = window.getComputedStyle(card.querySelector('.product-img')).backgroundImage;

            if (document.getElementById('modal-title')) {
                document.getElementById('modal-title').textContent = title;
                document.getElementById('modal-price').textContent = price;
                document.querySelector('.modal-img').style.backgroundImage = imgStyle;
                modalOverlay.style.display = 'flex';
            }
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', () => {
            modalOverlay.style.display = 'none';
        });
    }

    // Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            if (navLinks.style.display === 'flex') {
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'var(--bg-light)';
                navLinks.style.padding = '20px';
                navLinks.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
                navLinks.style.gap = '15px';
            }
        });
    }

    // --- Form Handling ---
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const originalContent = contactForm.innerHTML;
            contactForm.innerHTML = `
                <div style="text-align: center; padding: 40px;">
                    <h3 style="color: var(--secondary); margin-bottom: 20px;">Message Sent!</h3>
                    <p style="color: var(--text-muted);">Thank you for reaching out. We'll be in touch with you shortly.</p>
                    <button class="btn-primary" style="margin-top: 30px;" onclick="location.reload()">Send Another</button>
                </div>
            `;
        });
    }

    // Header Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Enhanced Animations ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add stagger delay based on appearance order if multiple in view
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

    // Dynamic Copyright Year
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});
