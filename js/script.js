/**
 * MAIN JAVASCRIPT FILE
 * Handles interactions, animations, and functionality without external libraries.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================
       THEME MANAGEMENT (DARK / LIGHT MODE)
       ========================================== */
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    
    // Check for saved theme preference or use system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    } else if (systemPrefersDark) {
        htmlElement.setAttribute('data-theme', 'dark');
    }
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    /* ==========================================
       NAVIGATION & MOBILE MENU
       ========================================== */
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    
    // Sticky Navbar on Scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }, { passive: true });
    
    // Mobile Menu Toggle
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('open');
        mobileMenu.classList.toggle('open');
        
        // Prevent body scrolling when menu is open
        if (mobileMenu.classList.contains('open')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });
    
    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('open');
            mobileMenu.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    /* ==========================================
       SCROLL ANIMATIONS (INTERSECTION OBSERVER)
       ========================================== */
    // Respect user's reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (!prefersReducedMotion) {
        const revealElements = document.querySelectorAll('.reveal');
        
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target); // Only animate once
                }
            });
        }, {
            root: null,
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });
        
        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        // If reduced motion is enabled, make all reveal elements visible immediately
        document.querySelectorAll('.reveal').forEach(el => el.classList.add('active'));
    }

    /* ==========================================
       STATISTICS COUNTER
       ========================================== */
    const statsSection = document.getElementById('stats');
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasAnimatedStats = false;
    
    if (statsSection && !prefersReducedMotion) {
        const statsObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !hasAnimatedStats) {
                hasAnimatedStats = true;
                
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target'));
                    const suffix = stat.getAttribute('data-suffix') || '';
                    const duration = 2000; // 2 seconds
                    const increment = target / (duration / 16); // 60fps
                    let current = 0;
                    
                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            stat.innerText = Math.ceil(current) + suffix;
                            requestAnimationFrame(updateCounter);
                        } else {
                            stat.innerText = target + suffix;
                        }
                    };
                    
                    updateCounter();
                });
            }
        }, { threshold: 0.5 });
        
        statsObserver.observe(statsSection);
    } else if (statsSection) {
        // Fallback for reduced motion
        statNumbers.forEach(stat => {
            const target = stat.getAttribute('data-target');
            const suffix = stat.getAttribute('data-suffix') || '';
            stat.innerText = target + suffix;
        });
    }

    /* ==========================================
       TESTIMONIALS CAROUSEL
       ========================================== */
    const track = document.getElementById('testimonial-track');
    if (track) {
        const cards = Array.from(track.children);
        const nextBtn = document.querySelector('.next-btn');
        const prevBtn = document.querySelector('.prev-btn');
        const dots = document.querySelectorAll('.dot');
        let currentIndex = 0;
        
        const updateCarousel = (index) => {
            // Move track
            track.style.transform = `translateX(-${index * 100}%)`;
            
            // Update dots
            dots.forEach(dot => dot.classList.remove('active'));
            dots[index].classList.add('active');
            
            currentIndex = index;
        };
        
        nextBtn.addEventListener('click', () => {
            const nextIndex = (currentIndex + 1) % cards.length;
            updateCarousel(nextIndex);
        });
        
        prevBtn.addEventListener('click', () => {
            const nextIndex = (currentIndex - 1 + cards.length) % cards.length;
            updateCarousel(nextIndex);
        });
        
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                updateCarousel(index);
            });
        });
        
        // Auto advance every 6 seconds if not hovering
        let autoPlayInterval = setInterval(() => {
            const nextIndex = (currentIndex + 1) % cards.length;
            updateCarousel(nextIndex);
        }, 6000);
        
        const carouselContainer = document.querySelector('.carousel-container');
        carouselContainer.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
        carouselContainer.addEventListener('mouseleave', () => {
            autoPlayInterval = setInterval(() => {
                const nextIndex = (currentIndex + 1) % cards.length;
                updateCarousel(nextIndex);
            }, 6000);
        });
    }

    /* ==========================================
       FAQ ACCORDION
       ========================================== */
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const button = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        button.addEventListener('click', () => {
            const isOpen = item.classList.contains('active');
            
            // Close all items (optional, remove if you want multiple open)
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').style.maxHeight = null;
                otherItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            });
            
            // If it wasn't open, open it
            if (!isOpen) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + "px";
                button.setAttribute('aria-expanded', 'true');
            }
        });
    });

    /* ==========================================
       CASE STUDY MODAL
       ========================================== */
    const modal = document.getElementById('case-study-modal');
    if (modal) {
        const closeBtn = modal.querySelector('.modal-close');
        const triggers = document.querySelectorAll('.project-trigger');
        
        // Project Data Mockup (Normally fetched or embedded)
        const projectsData = {
            '1': {
                title: 'Nova Finance',
                category: 'Fintech',
                challenge: 'Nova Finance needed to simplify complex financial data for everyday users while maintaining enterprise-level security and trust signals.',
                solution: 'We redesigned the entire user journey, prioritizing clarity and removing friction from core tasks. A clean, component-based design system was implemented for consistency.',
                results: '+42% conversion rate, 85% increase in user retention over 3 months.',
                tags: ['UI/UX Design', 'Web Development', 'Design System', 'Fintech'],
                visualBg: 'linear-gradient(135deg, #101216 0%, #14171C 100%)'
            },
            '2': {
                title: 'Orbit Labs',
                category: 'Technology',
                challenge: 'Orbit Labs had powerful enterprise technology but their website failed to communicate value clearly to decision-makers, leading to poor lead generation.',
                solution: 'We crafted a narrative-driven website focused on business outcomes rather than technical specs. High-performance engineering ensured lightning-fast load times globally.',
                results: '+68% organic traffic, 2x increase in qualified enterprise leads.',
                tags: ['Web Design', 'SEO', 'Performance Optimization', 'B2B'],
                visualBg: 'linear-gradient(135deg, #4F46E5 0%, #101216 100%)'
            },
            '3': {
                title: 'Forma Studio',
                category: 'Agency',
                challenge: 'A premium creative agency needed a digital presence that matched the high quality of their physical design work without overshadowing the portfolio.',
                solution: 'We created an ultra-minimalist, structural interface that acts as a quiet, elegant frame for their vibrant work. Subtle micro-interactions provide a premium feel.',
                results: '3.2x increase in average session duration, featured on Awwwards.',
                tags: ['Branding', 'Creative Direction', 'Web Design', 'Interactions'],
                visualBg: 'linear-gradient(135deg, #22c55e 0%, #14171C 100%)'
            }
        };
        
        const openModal = (projectId) => {
            const data = projectsData[projectId];
            if (!data) return;
            
            // Populate modal data
            document.getElementById('modal-title').innerText = data.title;
            document.getElementById('modal-category').innerText = data.category;
            document.getElementById('modal-challenge').innerText = data.challenge;
            document.getElementById('modal-solution').innerText = data.solution;
            document.getElementById('modal-results').innerText = data.results;
            document.getElementById('modal-visual').style.background = data.visualBg;
            
            // Populate tags
            const tagsContainer = document.getElementById('modal-tags');
            tagsContainer.innerHTML = '';
            data.tags.forEach(tag => {
                const span = document.createElement('span');
                span.className = 'modal-tag';
                span.innerText = tag;
                tagsContainer.appendChild(span);
            });
            
            // Show modal
            modal.classList.add('open');
            document.body.style.overflow = 'hidden';
            
            // Accessibility focus trap setup could go here
            closeBtn.focus();
        };
        
        const closeModal = () => {
            modal.classList.remove('open');
            document.body.style.overflow = '';
        };
        
        triggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                // Ignore if clicked on the 'View Case Study' button specifically
                // (Let the whole card be clickable, but prevent default anchor behavior if needed)
                e.preventDefault(); 
                const projectId = trigger.getAttribute('data-project');
                openModal(projectId);
            });
            
            // Keyboard accessibility
            trigger.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const projectId = trigger.getAttribute('data-project');
                    openModal(projectId);
                }
            });
            // Make cards focusable
            trigger.setAttribute('tabindex', '0');
            trigger.setAttribute('role', 'button');
        });
        
        closeBtn.addEventListener('click', closeModal);
        
        // Close on overlay click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
        
        // Close on ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('open')) {
                closeModal();
            }
        });
    }

    /* ==========================================
       CONTACT FORM HANDLING
       ========================================== */
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            // For a real Formspree integration, you can let it submit naturally.
            // For this demo, we'll prevent default to show a success message if action is empty/placeholder.
            
            const action = contactForm.getAttribute('action');
            if (action === 'https://formspree.io/f/YOUR_FORM_ID_HERE' || !action) {
                e.preventDefault();
                
                // Show success message
                document.getElementById('form-success').style.display = 'block';
                contactForm.reset();
                
                // Hide after 5 seconds
                setTimeout(() => {
                    document.getElementById('form-success').style.display = 'none';
                }, 5000);
            }
        });
    }
});
