/**
 * PREMUM DYNAMIC WEB EXPERIENCE - SCRIPT FILE
 * DESIGNED FOR: PRAPTH P. PORTFOLIO
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. DETECT DEVICE TOUCH CAPABILITIES ---
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    // --- 2. CUSTOM CURSOR SYSTEM ---
    const cursorFollower = document.getElementById('custom-cursor');
    const cursorDot = document.getElementById('custom-dot');

    if (cursorFollower && cursorDot && !isTouchDevice) {
        let mouseX = 0, mouseY = 0;
        let followerX = 0, followerY = 0;
        const damping = 0.12; // Smoothness speed factor

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Instantly place center dot
            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;
        });

        // Damped interpolation loop for trailing follower orb
        const updateCursor = () => {
            const dx = mouseX - followerX;
            const dy = mouseY - followerY;
            followerX += dx * damping;
            followerY += dy * damping;

            cursorFollower.style.left = `${followerX}px`;
            cursorFollower.style.top = `${followerY}px`;

            requestAnimationFrame(updateCursor);
        };
        updateCursor();

        // Hover expansions
        const hoverables = document.querySelectorAll('a, button, .project-card, .filter-btn, .social-circle, .timeline-icon, input, textarea');
        hoverables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-hover');
            });
            el.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-hover');
            });
        });
    }

    // --- 3. RESPONSIVE HEADER SCROLL STATE ---
    const header = document.getElementById('main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 4. MOBILE HAMBURGER MENU TOGGLE ---
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
        });

        // Close menu when clicking link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('open');
                navMenu.classList.remove('open');
            });
        });
    }

    // --- 5. TYPEWRITER EFFECT ENGINE ---
    const typewriter = document.getElementById('typewriter');
    if (typewriter) {
        const words = JSON.parse(typewriter.getAttribute('data-words'));
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;

        const type = () => {
            const currentWord = words[wordIndex];
            
            if (isDeleting) {
                typewriter.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50; // Deletes faster
            } else {
                typewriter.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 120; // Natural typing speed
            }

            // Word completed
            if (!isDeleting && charIndex === currentWord.length) {
                isDeleting = true;
                typingSpeed = 2000; // Pause at end of word
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typingSpeed = 400; // Pause before typing next word
            }

            setTimeout(type, typingSpeed);
        };

        // Start typing loop
        setTimeout(type, 1000);
    }

    // --- 6. SCROLL ENTRANCE ANIMATIONS (REVEALS) ---
    const reveals = document.querySelectorAll('.reveal');
    
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    
                    // Trigger skill bar animations if within revealed section
                    if (entry.target.id === 'skills') {
                        animateSkillBars();
                    }
                    
                    // Stop observing once revealed to maintain rendering resources
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        reveals.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback for older browsers
        reveals.forEach(el => el.classList.add('revealed'));
        animateSkillBars();
    }

    // Skill Bar filling logic
    function animateSkillBars() {
        const skillFills = document.querySelectorAll('.skill-bar-fill');
        skillFills.forEach(fill => {
            const progress = fill.getAttribute('data-progress');
            fill.style.width = progress;
        });
    }

    // --- 7. DYNAMIC NAVIGATION HIGHLIGHT TRACKING ---
    const navSections = document.querySelectorAll('section');
    
    if ('IntersectionObserver' in window) {
        const navObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, {
            threshold: 0.45,
            rootMargin: '-80px 0px -40% 0px'
        });

        navSections.forEach(section => navObserver.observe(section));
    }

    // --- 8. PROJECT FILTER ENGINE ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                card.style.transform = 'scale(0.8)';
                card.style.opacity = '0';
                
                setTimeout(() => {
                    if (filterValue === 'all' || card.classList.contains(filterValue)) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.transform = 'scale(1)';
                            card.style.opacity = '1';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 300);
            });
        });
    });

    // --- 9. DYNAMIC MODAL DETAIL SYSTEM ---
    const projectsData = {
        1: {
            title: "React Analytics Dashboard",
            category: "React Application",
            img: "assets/proj_react_dash.jpg",
            tags: ["React.js", "CSS Grid", "Recharts", "Context API"],
            desc: "A stunning premium software-as-a-service (SaaS) operational dashboard showcasing advanced data analytics. The layout utilizes dynamic CSS Grid layouts that fluidly snap into place across any display size. Includes mock live state tickers, charts plotting server status, and real-time custom table filterings built in pure React states.",
            features: [
                "Custom visual graphs rendering high-performance charting panels",
                "Fully animated state changes utilizing custom React hook sets",
                "Complete responsive custom grid configurations with micro-glows",
                "Built-in theme engine context swapping themes on-the-fly"
            ],
            codeLink: "https://github.com",
            liveLink: "#"
        },
        2: {
            title: "Glassmorphic Shop Portal",
            category: "HTML5 & CSS3 Interface",
            img: "assets/proj_commerce.jpg",
            tags: ["HTML5", "CSS3 Transitions", "Glassmorphism", "JS Animation"],
            desc: "A jaw-dropping e-commerce interface dedicated to premium designer footwear. The entire structure explores the visual peak of modern CSS, using extreme backdrop-filters, custom glowing borders, soft radial shadow gradients, and beautiful entrance keyframes. Designed from a mobile-first paradigm to deliver premium transitions.",
            features: [
                "Glassmorphism aesthetic cards with precise 1px highlighted border gradients",
                "Stunning hover-driven image shifts and custom product selection grids",
                "Raw CSS keyframes powering responsive sliding cart components",
                "Smooth scroll layouts with completely custom-designed scrollbars"
            ],
            codeLink: "https://github.com",
            liveLink: "#"
        },
        3: {
            title: "Component UI Studio",
            category: "Interactive React Studio",
            img: "assets/proj_interactive.jpg",
            tags: ["React Hooks", "CSS Custom Properties", "Dynamic Themes", "DOM Events"],
            desc: "An elite sandbox environment where developers can preview custom React controls. Allows toggling custom switches, scaling glowing slider tracks, adjusting visual borders using CSS custom properties in real-time, and reviewing resulting raw component code blocks. Deeply showcases state controls and clean styles.",
            features: [
                "Live reactive component dashboard rendering UI components instantly",
                "Dynamic theme custom property editor updating styles without repaints",
                "Fully interactive progress meters and toggle grids with click feedback",
                "Perfect semantic compliance with W3C web accessibility (Aria) standards"
            ],
            codeLink: "https://github.com",
            liveLink: "#"
        }
    };

    const modal = document.getElementById('project-modal');
    const modalClose = document.getElementById('modal-close-btn');

    if (modal && modalClose) {
        // Open modal
        projectCards.forEach(card => {
            card.addEventListener('click', () => {
                const id = card.getAttribute('data-id');
                const data = projectsData[id];
                
                if (data) {
                    populateModal(data);
                    modal.classList.add('open');
                    modal.setAttribute('aria-hidden', 'false');
                    document.body.style.overflow = 'hidden'; // Stop background scroll
                }
            });
        });

        // Close modal
        const closeModal = () => {
            modal.classList.remove('open');
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = 'auto'; // Resume scroll
        };

        modalClose.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        
        // Escape key close listener
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('open')) {
                closeModal();
            }
        });
    }

    function populateModal(data) {
        document.getElementById('modal-project-img').src = data.img;
        document.getElementById('modal-project-img').alt = data.title;
        document.getElementById('modal-project-category').textContent = data.category;
        document.getElementById('modal-project-title').textContent = data.title;
        document.getElementById('modal-project-desc').textContent = data.desc;
        
        // Populate Tags
        const tagsContainer = document.getElementById('modal-project-tags');
        tagsContainer.innerHTML = '';
        data.tags.forEach(tag => {
            const badge = document.createElement('span');
            badge.className = 'project-tag-badge';
            badge.textContent = tag;
            tagsContainer.appendChild(badge);
        });

        // Populate Features
        const featuresContainer = document.getElementById('modal-project-features');
        featuresContainer.innerHTML = '';
        data.features.forEach(feat => {
            const li = document.createElement('li');
            li.textContent = feat;
            featuresContainer.appendChild(li);
        });

        // Set Links
        document.getElementById('modal-code-link').href = data.codeLink;
        document.getElementById('modal-live-link').href = data.liveLink;
    }

    // --- 10. CONTACT FORM VALIDATOR & ANIMATOR ---
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('btn-submit-form');
    const formAlert = document.getElementById('form-status-alert');

    if (contactForm && submitBtn) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Validate all inputs
            const inputs = contactForm.querySelectorAll('input, textarea');
            let isFormValid = true;

            inputs.forEach(input => {
                if (!validateInput(input)) {
                    isFormValid = false;
                }
            });

            if (isFormValid) {
                // Show loading spinner
                submitBtn.disabled = true;
                const spinner = submitBtn.querySelector('.spinner-loader');
                const icon = submitBtn.querySelector('.submit-icon');
                const btnText = submitBtn.querySelector('span');

                spinner.classList.remove('hide');
                icon.classList.add('hide');
                btnText.textContent = 'Transmitting...';

                // Simulate secure server dispatch
                setTimeout(() => {
                    spinner.classList.add('hide');
                    icon.classList.remove('hide');
                    btnText.textContent = 'Send Message';
                    submitBtn.disabled = false;

                    // Clear inputs and show success notice
                    contactForm.reset();
                    formAlert.classList.remove('hide');
                    
                    // Clear floating label states
                    inputs.forEach(input => {
                        input.parentElement.classList.remove('invalid');
                    });

                    // Hide success notice after 5 seconds
                    setTimeout(() => {
                        formAlert.classList.add('hide');
                    }, 5000);

                }, 2000);
            }
        });

        // Real-time validation listeners
        const formFields = contactForm.querySelectorAll('input, textarea');
        formFields.forEach(field => {
            field.addEventListener('blur', () => {
                validateInput(field);
            });
            field.addEventListener('input', () => {
                if (field.parentElement.classList.contains('invalid')) {
                    validateInput(field);
                }
            });
        });
    }

    function validateInput(input) {
        const group = input.parentElement;
        let isValid = true;

        if (input.required && input.value.trim() === '') {
            isValid = false;
        } else if (input.type === 'email' && input.value.trim() !== '') {
            // RFC 5322 Standard Email Regex
            const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
            isValid = emailRegex.test(input.value.trim());
        }

        if (isValid) {
            group.classList.remove('invalid');
        } else {
            group.classList.add('invalid');
        }

        return isValid;
    }

    // --- 11. HIGH-PERFORMANCE CANVAS PARTICLE SYSTEM ---
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let mouse = { x: null, y: null, radius: 100 }; // Interaction radius
        
        // Track mouse inside canvas context
        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        window.addEventListener('mouseout', () => {
            mouse.x = null;
            mouse.y = null;
        });

        // Dynamic resize handler
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        };

        class Particle {
            constructor(x, y, dx, dy, size, color) {
                this.x = x;
                this.y = y;
                this.dx = dx;
                this.dy = dy;
                this.size = size;
                this.color = color;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
                ctx.fillStyle = this.color;
                ctx.fill();
            }

            update() {
                // Boundary bounces
                if (this.x + this.size > canvas.width || this.x - this.size < 0) {
                    this.dx = -this.dx;
                }
                if (this.y + this.size > canvas.height || this.y - this.size < 0) {
                    this.dy = -this.dy;
                }

                this.x += this.dx;
                this.y += this.dy;

                // Mouse interaction physics
                if (mouse.x !== null && mouse.y !== null) {
                    let dx = mouse.x - this.x;
                    let dy = mouse.y - this.y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < mouse.radius) {
                        const forceDirectionX = dx / distance;
                        const forceDirectionY = dy / distance;
                        const force = (mouse.radius - distance) / mouse.radius;
                        
                        // Push particles away smoothly
                        this.x -= forceDirectionX * force * 1.5;
                        this.y -= forceDirectionY * force * 1.5;
                    }
                }

                this.draw();
            }
        }

        function initParticles() {
            particles = [];
            
            // Scaled particle density based on screen space
            const numberOfParticles = Math.min(Math.floor((canvas.width * canvas.height) / 13000), 100);
            
            for (let i = 0; i < numberOfParticles; i++) {
                const size = Math.random() * 1.5 + 1; // Extremely tiny sleek nodes
                const x = Math.random() * (canvas.width - size * 2) + size;
                const y = Math.random() * (canvas.height - size * 2) + size;
                
                // Super slow floating speeds
                const dx = (Math.random() - 0.5) * 0.4;
                const dy = (Math.random() - 0.5) * 0.4;
                
                // Semi-translucent purple/cyan blend colors
                const color = i % 2 === 0 ? 'rgba(6, 182, 212, 0.25)' : 'rgba(139, 92, 246, 0.25)';
                
                particles.push(new Particle(x, y, dx, dy, size, color));
            }
        }

        function connectParticles() {
            let opacity = 1;
            const maxDistance = 140;

            for (let a = 0; a < particles.length; a++) {
                for (let b = a; b < particles.length; b++) {
                    const dx = particles[a].x - particles[b].x;
                    const dy = particles[a].y - particles[b].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < maxDistance) {
                        // Fade lines based on node separation distance
                        opacity = 1 - (distance / maxDistance);
                        ctx.strokeStyle = `rgba(139, 92, 246, ${opacity * 0.12})`;
                        ctx.lineWidth = 0.8;
                        ctx.beginPath();
                        ctx.moveTo(particles[a].x, particles[a].y);
                        ctx.lineTo(particles[b].x, particles[b].y);
                        ctx.stroke();
                    }
                }
            }
        }

        // Animation Loop
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach(p => p.update());
            connectParticles();
            
            requestAnimationFrame(animate);
        };

        // Initialize and trigger loop
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();
        animate();
    }
});
