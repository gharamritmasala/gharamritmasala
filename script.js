/* ==========================================================================
   Ghar Amrit Premium Spices - Interactive Logic Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. Sticky Header & Back to Top Toggle
       ========================================== */
    const header = document.querySelector('.main-header');
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY;
        
        // Sticky Header scroll trigger
        if (scrollPos > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
        
        // Back to Top button scroll trigger
        if (scrollPos > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    // Back to top click event
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });


    /* ==========================================
       2. Mobile Responsive Hamburguer Menu
       ========================================== */
    const hamburgerToggle = document.getElementById('hamburger-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeMobileMenu = document.getElementById('close-mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const body = document.body;

    function openMobileMenu() {
        mobileMenu.classList.add('open');
        hamburgerToggle.setAttribute('aria-expanded', 'true');
        body.style.overflow = 'hidden'; // Block background scroll
    }

    function closeMenu() {
        mobileMenu.classList.remove('open');
        hamburgerToggle.setAttribute('aria-expanded', 'false');
        body.style.overflow = 'auto'; // Restore scroll
    }

    hamburgerToggle.addEventListener('click', openMobileMenu);
    closeMobileMenu.addEventListener('click', closeMenu);
    
    // Close mobile menu when links are clicked (for smooth page anchor scrolling)
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close mobile menu if clicked outside content drawer
    mobileMenu.addEventListener('click', (e) => {
        if (e.target === mobileMenu) {
            closeMenu();
        }
    });


    /* ==========================================
       3. Scroll-Reveal Animation Triggers
       ========================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });


    /* ==========================================
       4. Product Filter Tab controls
       ========================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active state from current filters
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add active state to clicked button
            btn.classList.add('active');
            
            const category = btn.getAttribute('data-filter');
            
            productCards.forEach(card => {
                // Apply a smooth fade out transition
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95)';
                
                setTimeout(() => {
                    if (category === 'all' || card.getAttribute('data-category') === category) {
                        card.classList.remove('hidden');
                        // Small timeout to allow transition to render
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        card.classList.add('hidden');
                    }
                }, 300);
            });
        });
    });


    /* ==========================================
       5. Stats Counters Animation
       ========================================== */
    const counters = document.querySelectorAll('.counter');
    const counterSection = document.getElementById('stats-counter-section');
    let countersStarted = false;

    function startCounters() {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'), 10);
            const duration = 2000; // 2 seconds total animation time
            const stepTime = 15; // frequency of updates in milliseconds
            const steps = duration / stepTime;
            const increment = target / steps;
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = target;
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current);
                }
            }, stepTime);
        });
    }

    // Observer to start counters when they appear in viewport
    const countersObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersStarted) {
                countersStarted = true;
                startCounters();
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.3
    });

    if (counterSection) {
        countersObserver.observe(counterSection);
    }





    /* ==========================================
       7. Accordion FAQs Controls
       ========================================== */
    const faqQuestions = document.querySelectorAll('.faq-question-btn');
    
    faqQuestions.forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            const panel = btn.nextElementSibling;
            const isOpen = item.classList.contains('active');
            
            // Accordion feature: Close all other active panels
            document.querySelectorAll('.faq-item').forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-question-btn').setAttribute('aria-expanded', 'false');
                    otherItem.querySelector('.faq-answer-panel').style.maxHeight = '0px';
                }
            });
            
            // Toggle current panel
            if (isOpen) {
                item.classList.remove('active');
                btn.setAttribute('aria-expanded', 'false');
                panel.style.maxHeight = '0px';
            } else {
                item.classList.add('active');
                btn.setAttribute('aria-expanded', 'true');
                panel.style.maxHeight = panel.scrollHeight + 'px';
            }
        });
    });


    /* ==========================================
       8. Product Card Contact Action Handler
       ========================================== */
    const cardInquireBtns = document.querySelectorAll('.card-inquire-btn');

    cardInquireBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Scroll to contact section smoothly
            const contactSection = document.getElementById('contact');
            const offsetTop = contactSection.getBoundingClientRect().top + window.scrollY - 100;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        });
    });



});
