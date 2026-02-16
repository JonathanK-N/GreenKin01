// ============================================
// GreenKin — PWA Application JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', () => {

    // -------------------------------------------
    // 1. Loading Screen
    // -------------------------------------------
    // Displays a branded loading animation, then fades it out
    // and removes it from the DOM once the page is ready.
    const loadingScreen = document.getElementById('loadingScreen');

    if (loadingScreen) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                loadingScreen.classList.add('loaded');

                // Remove element from the DOM after the CSS transition completes
                setTimeout(() => {
                    loadingScreen.remove();
                }, 600);
            }, 800);
        });
    }

    // -------------------------------------------
    // 2. PWA Service Worker Registration
    // -------------------------------------------
    // Registers the service worker for offline support and caching.
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker
            .register('/static/sw.js', { scope: '/' })
            .then((registration) => {
                console.log('[SW] Service Worker registered with scope:', registration.scope);
            })
            .catch((error) => {
                console.warn('[SW] Service Worker registration failed:', error);
            });
    }

    // -------------------------------------------
    // 3. PWA Install Prompt
    // -------------------------------------------
    // Captures the browser's install prompt event and exposes it
    // through a custom banner so users can install the PWA.
    let deferredPrompt = null;
    const pwaInstallBanner = document.getElementById('pwaInstallBanner');
    const pwaInstallBtn = document.getElementById('pwaInstallBtn');
    const pwaDismissBtn = document.getElementById('pwaDismissBtn');

    window.addEventListener('beforeinstallprompt', (e) => {
        // Prevent the default mini-infobar from appearing
        e.preventDefault();
        deferredPrompt = e;

        // Show the custom install banner
        if (pwaInstallBanner) {
            pwaInstallBanner.classList.remove('hidden');
        }
    });

    if (pwaInstallBtn) {
        pwaInstallBtn.addEventListener('click', async () => {
            if (!deferredPrompt) return;

            // Trigger the native install prompt
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            console.log('[PWA] Install prompt outcome:', outcome);
            deferredPrompt = null;

            // Hide the banner regardless of choice
            if (pwaInstallBanner) {
                pwaInstallBanner.classList.add('hidden');
            }
        });
    }

    if (pwaDismissBtn) {
        pwaDismissBtn.addEventListener('click', () => {
            if (pwaInstallBanner) {
                pwaInstallBanner.classList.add('hidden');
            }
        });
    }

    // -------------------------------------------
    // 4. Navbar Scroll Effect
    // -------------------------------------------
    // Toggles a 'scrolled' class on the navbar when the user
    // scrolls past 50px, enabling a visual style change.
    const navbar = document.getElementById('navbar');

    const handleNavbarScroll = () => {
        if (navbar) {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        }
    };

    window.addEventListener('scroll', handleNavbarScroll);
    // Set the initial state immediately in case the page loads mid-scroll
    handleNavbarScroll();

    // -------------------------------------------
    // 5. Mobile Navigation Toggle
    // -------------------------------------------
    // Hamburger menu for mobile: toggles the nav links panel and
    // the animated toggle icon. Closes the menu when a link is tapped.
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            navToggle.classList.toggle('active');
        });

        // Close the mobile nav when any link inside it is clicked
        navLinks.querySelectorAll('.nav-link').forEach((link) => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }

    // -------------------------------------------
    // 6. Hero Particles
    // -------------------------------------------
    // Generates 30 small floating particle elements inside the hero
    // section with randomized size, position, and animation timing.
    const heroParticles = document.getElementById('heroParticles');

    if (heroParticles) {
        const PARTICLE_COUNT = 30;

        for (let i = 0; i < PARTICLE_COUNT; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');

            // Random position within the container
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';

            // Random size between 2px and 8px
            const size = (Math.random() * 6 + 2) + 'px';
            particle.style.width = size;
            particle.style.height = size;

            // Random animation duration (10s to 25s) and delay (0s to 10s)
            particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
            particle.style.animationDelay = (Math.random() * 10) + 's';

            heroParticles.appendChild(particle);
        }
    }

    // -------------------------------------------
    // 7. Animate-in System (Hero elements)
    // -------------------------------------------
    // Sequentially reveals hero elements that carry the 'animate-in'
    // class, using their data-delay attributes for staggered timing.
    const animateInElements = document.querySelectorAll('.animate-in');

    window.addEventListener('load', () => {
        animateInElements.forEach((el) => {
            const delay = parseInt(el.dataset.delay, 10) || 0;
            setTimeout(() => {
                el.classList.add('visible');
            }, delay);
        });
    });

    // -------------------------------------------
    // 8. Scroll Reveal (Intersection Observer)
    // -------------------------------------------
    // Reveals elements as they scroll into view. Elements inside
    // grid containers receive a staggered transition-delay based
    // on their position among siblings.
    const scrollRevealElements = document.querySelectorAll('.scroll-reveal');

    const scrollRevealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    scrollRevealObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        }
    );

    // Grid container selectors that should receive staggered delays
    const staggerParentSelectors = [
        '.advantages-grid',
        '.actions-grid',
        '.process-steps',
        '.problem-cards'
    ];

    scrollRevealElements.forEach((el) => {
        // Determine if this element is a direct child of a stagger container
        const parent = el.parentElement;
        if (parent) {
            const isInsideGrid = staggerParentSelectors.some(
                (selector) => parent.matches(selector)
            );

            if (isInsideGrid) {
                // Find the index of this element among its revealed siblings
                const siblings = Array.from(
                    parent.querySelectorAll(':scope > .scroll-reveal')
                );
                const index = siblings.indexOf(el);
                if (index > 0) {
                    el.style.transitionDelay = (index * 100) + 'ms';
                }
            }
        }

        scrollRevealObserver.observe(el);
    });

    // -------------------------------------------
    // 9. Counter Animation
    // -------------------------------------------
    // Animates numeric counters from 0 to their data-target value
    // using requestAnimationFrame with an ease-out cubic curve.
    // Numbers are formatted with K/M suffixes for readability.

    /**
     * Formats a large number for display.
     * >= 1 000 000 => "3M"
     * >= 1 000     => "8K"
     * else         => raw number as string
     */
    const formatNumber = (num) => {
        if (num >= 1000000) return Math.round(num / 1000000) + 'M';
        if (num >= 1000) return Math.round(num / 1000) + 'K';
        return num.toString();
    };

    /**
     * Animates a single counter element from 0 to the target value.
     * @param {HTMLElement} element - The DOM element whose textContent to update
     * @param {number} target - The final numeric value to count towards
     */
    const animateCounter = (element, target) => {
        const duration = 2000;
        const startTime = performance.now();

        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic: decelerates as it approaches the target
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);

            element.textContent = formatNumber(current);

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                // Ensure the final displayed value is exact
                element.textContent = formatNumber(target);
            }
        };

        requestAnimationFrame(update);
    };

    // Select both .stat-number and .counter elements with data-target
    const counterElements = document.querySelectorAll(
        '.stat-number[data-target], .counter[data-target]'
    );

    // Track which elements have already been animated to prevent repeats
    const animatedCounters = new Set();

    const counterObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && !animatedCounters.has(entry.target)) {
                    animatedCounters.add(entry.target);
                    const target = parseInt(entry.target.dataset.target, 10);
                    if (!isNaN(target)) {
                        animateCounter(entry.target, target);
                    }
                }
            });
        },
        { threshold: 0.5 }
    );

    counterElements.forEach((el) => counterObserver.observe(el));

    // -------------------------------------------
    // 10. Smooth Scroll for Anchor Links
    // -------------------------------------------
    // Intercepts clicks on in-page anchor links and scrolls
    // smoothly to the target section, accounting for the fixed navbar height.
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const href = this.getAttribute('href');

            // Handle bare "#" links (scroll to top)
            if (href === '#') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }

            const targetSection = document.querySelector(href);
            if (targetSection) {
                const navbarHeight = navbar ? navbar.offsetHeight : 0;
                const targetPosition =
                    targetSection.getBoundingClientRect().top +
                    window.scrollY -
                    navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // -------------------------------------------
    // 11. Active Nav Link Highlight
    // -------------------------------------------
    // Updates the 'active' class on navigation links to reflect
    // which section is currently in the viewport as the user scrolls.
    const sections = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('.nav-links .nav-link');

    const highlightActiveNav = () => {
        const scrollPosition = window.scrollY + 120;

        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navAnchors.forEach((link) => link.classList.remove('active'));

                const activeLink = document.querySelector(
                    `.nav-links .nav-link[href="#${sectionId}"]`
                );
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    };

    window.addEventListener('scroll', highlightActiveNav);
    // Set initial state
    highlightActiveNav();

    // -------------------------------------------
    // 12. Contact Form Handler
    // -------------------------------------------
    // Submits the contact form data to the /api/contact endpoint
    // via fetch (POST, JSON). Shows success/error states on the
    // submit button and resets the form after a brief delay.
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const btn = contactForm.querySelector('button[type="submit"]');
            const originalHTML = btn.innerHTML;

            // Gather form field values
            const formData = {
                name: contactForm.querySelector('[name="name"]').value.trim(),
                email: contactForm.querySelector('[name="email"]').value.trim(),
                subject: contactForm.querySelector('[name="subject"]').value.trim(),
                message: contactForm.querySelector('[name="message"]').value.trim()
            };

            try {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });

                if (!response.ok) {
                    throw new Error(`Server responded with status ${response.status}`);
                }

                // Success state: green button with checkmark
                btn.innerHTML = '<i class="fas fa-check"></i> Message envoy\u00e9 !';
                btn.style.background = '#27ae60';

                // Reset the form and button after 3 seconds
                setTimeout(() => {
                    btn.innerHTML = originalHTML;
                    btn.style.background = '';
                    contactForm.reset();
                }, 3000);

            } catch (error) {
                console.error('[Contact] Submission error:', error);

                // Error state: red button with warning icon
                btn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Erreur, r\u00e9essayez';
                btn.style.background = '#e74c3c';

                // Reset the button after 3 seconds
                setTimeout(() => {
                    btn.innerHTML = originalHTML;
                    btn.style.background = '';
                }, 3000);
            }
        });
    }

    // -------------------------------------------
    // 13. Back to Top Button
    // -------------------------------------------
    // Shows a floating button when the user scrolls past 500px.
    // Clicking it smoothly scrolls back to the top of the page.
    const backToTopBtn = document.getElementById('backToTop');

    if (backToTopBtn) {
        const handleBackToTopVisibility = () => {
            backToTopBtn.classList.toggle('visible', window.scrollY > 500);
        };

        window.addEventListener('scroll', handleBackToTopVisibility);
        // Set initial state
        handleBackToTopVisibility();

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // -------------------------------------------
    // 14. Image Lazy Load Enhancement
    // -------------------------------------------
    // Adds a fade-in effect to images with loading="lazy".
    // Each image gets a 'loaded' class once it finishes loading,
    // which can be used by CSS to trigger a smooth opacity transition.
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');

    if (lazyImages.length > 0) {
        const imageObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const img = entry.target;

                        // Apply fade-in styling
                        img.style.opacity = '0';
                        img.style.transition = 'opacity 0.6s ease';

                        // Handle the image load event
                        const onLoad = () => {
                            img.style.opacity = '1';
                            img.classList.add('loaded');
                        };

                        // If the image is already loaded (cached), trigger immediately
                        if (img.complete && img.naturalHeight > 0) {
                            onLoad();
                        } else {
                            img.addEventListener('load', onLoad, { once: true });
                        }

                        imageObserver.unobserve(img);
                    }
                });
            },
            { rootMargin: '50px' }
        );

        lazyImages.forEach((img) => imageObserver.observe(img));
    }

    // -------------------------------------------
    // 15. Parallax Effect (subtle)
    // -------------------------------------------
    // Applies a subtle vertical parallax shift to the hero
    // background image and the floating Figma shapes as the
    // user scrolls. Uses requestAnimationFrame for performance.
    const heroBgImg = document.querySelector('.hero-bg-img');
    const figmaShapes = document.querySelector('.figma-shapes');

    let ticking = false;

    const applyParallax = () => {
        const scrollY = window.scrollY;

        // Only apply the parallax while the hero section is visible
        if (scrollY < window.innerHeight) {
            if (heroBgImg) {
                heroBgImg.style.transform = `translateY(${scrollY * 0.3}px)`;
            }
            if (figmaShapes) {
                figmaShapes.style.transform = `translateY(${scrollY * 0.15}px)`;
            }
        }

        ticking = false;
    };

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(applyParallax);
            ticking = true;
        }
    });

});
