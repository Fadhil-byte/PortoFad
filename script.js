// ===================================
// FADHIL'S PORTFOLIO — Interactive JS
// ===================================

document.addEventListener('DOMContentLoaded', () => {

    // --- Typing Animation ---
    const typingTexts = [
        'Full-Stack Web Developer 🌐',
        'Mobile App Developer 📱',
        'Desktop App Developer 🖥️',
        'Laravel & Next.js Enthusiast ⚡',
        'Python & Kotlin Developer 🚀'
    ];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingEl = document.getElementById('typingText');

    function typeWriter() {
        const currentText = typingTexts[textIndex];

        if (isDeleting) {
            typingEl.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingEl.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = isDeleting ? 40 : 80;

        if (!isDeleting && charIndex === currentText.length) {
            speed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % typingTexts.length;
            speed = 500;
        }

        setTimeout(typeWriter, speed);
    }

    typeWriter();


    // --- Cursor Glow Effect ---
    const cursorGlow = document.getElementById('cursorGlow');
    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateGlow() {
        glowX += (mouseX - glowX) * 0.08;
        glowY += (mouseY - glowY) * 0.08;
        cursorGlow.style.left = glowX + 'px';
        cursorGlow.style.top = glowY + 'px';
        requestAnimationFrame(animateGlow);
    }
    animateGlow();


    // --- Particle System ---
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];

    const colors = [
        '#FF6B6B', '#FFE66D', '#06D6A0', '#4ECDC4',
        '#667EEA', '#A78BFA', '#F472B6', '#FFA94D',
        '#45B7D1', '#E040FB'
    ];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.opacity = Math.random() * 0.5 + 0.1;
            this.pulse = Math.random() * Math.PI * 2;
            this.pulseSpeed = Math.random() * 0.02 + 0.005;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.pulse += this.pulseSpeed;

            // Mouse interaction
            const dx = this.x - mouseX;
            const dy = this.y - (mouseY + window.scrollY);
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < 150) {
                const force = (150 - distance) / 150;
                this.x += dx * force * 0.01;
                this.y += dy * force * 0.01;
            }

            // Wrap around
            if (this.x < -10) this.x = canvas.width + 10;
            if (this.x > canvas.width + 10) this.x = -10;
            if (this.y < -10) this.y = canvas.height + 10;
            if (this.y > canvas.height + 10) this.y = -10;
        }

        draw() {
            const pulsedOpacity = this.opacity * (0.5 + Math.sin(this.pulse) * 0.5);
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.globalAlpha = pulsedOpacity;
            ctx.fill();
            ctx.globalAlpha = 1;
        }
    }

    // Initialize particles
    const particleCount = Math.min(80, Math.floor((window.innerWidth * window.innerHeight) / 15000));
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw connections
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = particles[i].color;
                    ctx.globalAlpha = (1 - dist / 120) * 0.1;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                    ctx.globalAlpha = 1;
                }
            }
        }

        particles.forEach(p => {
            p.update();
            p.draw();
        });

        requestAnimationFrame(animateParticles);
    }
    animateParticles();


    // --- Navbar Scroll ---
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = scrollY;
    });


    // --- Mobile Menu ---
    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });


    // --- Active Navigation Link ---
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveLink() {
        const scrollY = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);


    // --- Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // Animate skill bars when revealed
                const skillBars = entry.target.querySelectorAll('.skill-progress');
                skillBars.forEach(bar => {
                    const progress = bar.dataset.progress;
                    setTimeout(() => {
                        bar.style.width = progress + '%';
                    }, 200);
                });
                
                // Animate stat counters when revealed
                const statNumbers = entry.target.querySelectorAll('.stat-number');
                statNumbers.forEach(stat => {
                    animateCounter(stat);
                });
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Also observe individual skill cards for their bars
    document.querySelectorAll('.skill-card').forEach(card => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target.querySelector('.skill-progress');
                    if (bar) {
                        setTimeout(() => {
                            bar.style.width = bar.dataset.progress + '%';
                        }, 300);
                    }
                }
            });
        }, { threshold: 0.3 });
        observer.observe(card);
    });


    // --- Counter Animation ---
    function animateCounter(el) {
        const target = parseInt(el.dataset.count);
        if (!target || el.dataset.animated) return;
        el.dataset.animated = 'true';

        let current = 0;
        const duration = 2000;
        const step = target / (duration / 16);

        function count() {
            current += step;
            if (current >= target) {
                el.textContent = target;
                return;
            }
            el.textContent = Math.floor(current);
            requestAnimationFrame(count);
        }
        count();
    }


    // --- Smooth scroll for nav links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });


    // --- Project Card Tilt Effect ---
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });


    // --- Skill Card Hover Sound Effect (Visual) ---
    document.querySelectorAll('.skill-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px) scale(1.02)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });


    // --- Letter Hover Color Effect ---
    document.querySelectorAll('.letter').forEach(letter => {
        const letterColors = ['#FF6B6B', '#FFA94D', '#FFE66D', '#06D6A0', '#4ECDC4', '#667EEA', '#A78BFA', '#F472B6'];

        letter.addEventListener('mouseenter', () => {
            const randomColor = letterColors[Math.floor(Math.random() * letterColors.length)];
            letter.style.webkitTextFillColor = randomColor;
            letter.style.textShadow = `0 0 30px ${randomColor}50`;
        });

        letter.addEventListener('mouseleave', () => {
            letter.style.webkitTextFillColor = '';
            letter.style.textShadow = '';
        });
    });


    // --- Rainbow text shimmer on section tags ---
    document.querySelectorAll('.section-tag').forEach(tag => {
        tag.addEventListener('mouseenter', () => {
            tag.style.backgroundImage = 'linear-gradient(135deg, #FF6B6B, #FFE66D, #06D6A0, #4ECDC4, #667EEA, #A78BFA, #F472B6)';
            tag.style.backgroundSize = '300% 300%';
            tag.style.webkitBackgroundClip = 'text';
            tag.style.webkitTextFillColor = 'transparent';
            tag.style.animation = 'gradientShift 3s ease infinite';
        });
        tag.addEventListener('mouseleave', () => {
            tag.style.backgroundImage = '';
            tag.style.backgroundSize = '';
            tag.style.webkitBackgroundClip = '';
            tag.style.webkitTextFillColor = '';
            tag.style.animation = '';
        });
    });


    // --- Contact card sparkle effect ---
    document.querySelectorAll('.contact-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            card.style.setProperty('--sparkle-x', `${x}%`);
            card.style.setProperty('--sparkle-y', `${y}%`);
        });
    });


    // --- Page Load Animation ---
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.6s ease';
    
    requestAnimationFrame(() => {
        document.body.style.opacity = '1';
    });

    // Trigger initial reveals for hero elements
    setTimeout(() => {
        document.querySelectorAll('.hero .scroll-reveal').forEach((el, i) => {
            setTimeout(() => {
                el.classList.add('revealed');
                // Animate stat counters in hero
                el.querySelectorAll('.stat-number').forEach(stat => {
                    animateCounter(stat);
                });
            }, i * 150);
        });
    }, 300);

});
