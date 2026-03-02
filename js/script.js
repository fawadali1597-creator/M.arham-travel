document.addEventListener('DOMContentLoaded', () => {
    // 1. Preloader
    const preloader = document.querySelector('.preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.transform = 'translateY(-100%)';
        }, 1000);
    });

    // 2. Sticky Navbar & Scroll Events
    const navbar = document.querySelector('.navbar');
    const backToTop = document.querySelector('#backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('sticky');
            backToTop.style.display = 'block';
        } else {
            navbar.classList.remove('sticky');
            backToTop.style.display = 'none';
        }

        // Trigger Animations on Scroll
        animateOnScroll();
        startCounters();
    });

    // 3. Smooth Fade-in Animations
    const observerOptions = {
        threshold: 0.1
    };

    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.fade-in');
        elements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.85) {
                el.classList.add('appear');
            }
        });
    };
    
    // Initial call for mobile/near top elements
    animateOnScroll();

    // 4. Counter Animation
    let counterStarted = false;
    const startCounters = () => {
        const counterSection = document.querySelector('.counters');
        if (!counterSection) return;

        const rect = counterSection.getBoundingClientRect();
        if (rect.top <= window.innerHeight && !counterStarted) {
            counterStarted = true;
            const counters = document.querySelectorAll('.count');
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const increment = target / 50;
                
                const updateCounter = () => {
                    const value = +counter.innerText;
                    if (value < target) {
                        counter.innerText = Math.ceil(value + increment);
                        setTimeout(updateCounter, 20);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCounter();
            });
        }
    };

    // 5. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-question');
    faqItems.forEach(item => {
        item.addEventListener('click', () => {
            const parent = item.parentElement;
            parent.classList.toggle('active');
            
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.parentElement.classList.remove('active');
                }
            });
        });
    });

    // 6. Mobile Side Menu (Simple Toggle)
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    mobileToggle.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        if (navLinks.style.display === 'flex') {
            navLinks.style.position = 'fixed';
            navLinks.style.top = '70px';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.backgroundColor = 'var(--navy)';
            navLinks.style.flexDirection = 'column';
            navLinks.style.padding = '20px';
            navLinks.style.textAlign = 'center';
            navLinks.style.zIndex = '999';
        }
    });

    // 7. Back to Top Click
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 8. Contact Form Success Simulation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = 'Sending...';
            btn.disabled = true;

            setTimeout(() => {
                btn.innerText = 'Message Sent Successfully!';
                btn.classList.add('btn-gold');
                contactForm.reset();
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.disabled = false;
                    btn.classList.remove('btn-gold');
                }, 3000);
            }, 1500);
        });
    }

    // 9. Floating WhatsApp Interaction (Minor visual delay)
    setTimeout(() => {
        document.querySelector('.whatsapp-float').classList.add('pulse');
    }, 2000);
});
