document.addEventListener('DOMContentLoaded', () => {
    /* --- Intelligent Theme Orchestration --- */
    const toggleSwitch = document.querySelector('.theme-switch input[type="checkbox"]');
    const currentTheme = localStorage.getItem('theme');

    // Initial theme setup
    if (currentTheme) {
        document.body.classList.add(currentTheme + '-mode');
        if (currentTheme === 'dark') {
            toggleSwitch.checked = true;
        }
    } else {
        // Default to Light Mode if no preference saved
        document.body.classList.add('light-mode');
    }

    function switchTheme(e) {
        // Add transition class for a smooth animated switch
        document.body.classList.add('theme-switching');
        
        if (e.target.checked) {
            document.body.classList.remove('light-mode');
            document.body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.remove('dark-mode');
            document.body.classList.add('light-mode');
            localStorage.setItem('theme', 'light');
        }

        // Remove the transition class after the animation completes
        setTimeout(() => {
            document.body.classList.remove('theme-switching');
        }, 800);
    }

    if (toggleSwitch) {
        toggleSwitch.addEventListener('change', switchTheme, false);
    }

    /* --- Cinematic Typing Engine --- */
    const typingText = document.getElementById('typing-text');
    const phrases = [
        "Innovative Health Solutions",
        "Strategic Educational Growth",
        "Advanced Medical Intelligence",
        "Empowering Nutritional Awareness",
        "Transformative Learning Ecosystems",
        "Global Wellness Initiatives"
    ];
    
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let delay = 100;

    function type() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typingText.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            delay = 50;
        } else {
            typingText.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            delay = 150;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            delay = 2000; // Pause at the end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            delay = 500;
        }

        setTimeout(type, delay);
    }
    
    if (typingText) type();

    /* --- Immersive Ambient Background Elements --- */
    const bgAnimation = document.getElementById('bg-animation');
    const themeIcons = [
        'fa-heartbeat', 'fa-stethoscope', 'fa-dna', 'fa-microscope', 'fa-brain',
        'fa-graduation-cap', 'fa-book-open', 'fa-chalkboard-teacher', 'fa-user-graduate',
        'fa-apple-alt', 'fa-carrot', 'fa-seedling', 'fa-leaf'
    ];
    
    const iconDensity = 25;

    if (bgAnimation) {
        for (let i = 0; i < iconDensity; i++) {
            const icon = document.createElement('i');
            const randomIcon = themeIcons[Math.floor(Math.random() * themeIcons.length)];
            icon.classList.add('fas', randomIcon, 'bg-icon');
            
            icon.style.left = Math.random() * 100 + 'vw';
            icon.style.top = Math.random() * 100 + 'vh';
            icon.style.fontSize = (Math.random() * 2 + 1) + 'rem';
            
            const floatDuration = Math.random() * 20 + 20;
            const floatDelay = Math.random() * -20;
            
            icon.style.animation = `floatAround ${floatDuration}s linear infinite`;
            icon.style.animationDelay = `${floatDelay}s`;
            
            bgAnimation.appendChild(icon);
        }
    }

    // Dynamic Keyframes for Background Floating
    const styleSheet = document.createElement('style');
    styleSheet.innerHTML = `
        @keyframes floatAround {
            0% { transform: translate(0, 0) rotate(0deg); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translate(10vw, -100vh) rotate(360deg); opacity: 0; }
        }
    `;
    document.head.appendChild(styleSheet);

    /* --- Advanced Scroll & Header Intelligence --- */
    const header = document.getElementById('header');
    const scrollTopBtn = document.getElementById('scroll-top');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        // Sticky Header & Scroll-Top Visibility
        if (window.scrollY > 100) {
            header.classList.add('sticky');
            scrollTopBtn.classList.add('show');
        } else {
            header.classList.remove('sticky');
            scrollTopBtn.classList.remove('show');
        }

        // Section Active State Detection
        let currentSection = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 4)) {
                currentSection = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${currentSection}`) {
                item.classList.add('active');
            }
        });
    });

    // Responsive Navigation Orchestration
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const toggleIcon = navToggle.querySelector('i');
            if (toggleIcon) {
                toggleIcon.classList.toggle('fa-bars');
                toggleIcon.classList.toggle('fa-times');
            }
        });

        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const toggleIcon = navToggle.querySelector('i');
                if (toggleIcon) {
                    toggleIcon.classList.add('fa-bars');
                    toggleIcon.classList.remove('fa-times');
                }
            });
        });
    }

    /* --- High-Performance Reveal Animations --- */
    const revealElements = document.querySelectorAll('.reveal');
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -60px 0px"
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    /* --- Scroll-to-Top Interaction --- */
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* --- Professional Inquiry Handling --- */
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            if (submitBtn) {
                const originalBtnContent = submitBtn.innerHTML;
                submitBtn.disabled = true;
                submitBtn.innerHTML = 'Transmitting Inquiry... <i class="fas fa-circle-notch fa-spin"></i>';
                
                setTimeout(() => {
                    alert('Success: Strategic inquiry transmitted successfully. Our team will review your brief shortly.');
                    contactForm.reset();
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnContent;
                }, 1800);
            }
        });
    }
});
