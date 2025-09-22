// Enhanced JavaScript for GenSpark AI Powered Landing Page

class YukaIshiharaWebsite {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupScrollEffects();
        this.setupNavigation();
        this.setupAnimations();
        this.setupContactForm();
        this.setupParticleEffects();
        this.setupGenSparkFeatures();
    }

    setupEventListeners() {
        // DOM Content Loaded
        document.addEventListener('DOMContentLoaded', () => {
            this.startInitialAnimations();
        });

        // Window Events
        window.addEventListener('scroll', this.throttle(this.handleScroll.bind(this), 10));
        window.addEventListener('resize', this.debounce(this.handleResize.bind(this), 250));
        
        // Navigation Toggle
        const navToggle = document.getElementById('nav-toggle');
        const navLinks = document.getElementById('nav-links');
        
        if (navToggle && navLinks) {
            navToggle.addEventListener('click', () => {
                navLinks.classList.toggle('active');
                navToggle.classList.toggle('active');
            });
        }
    }

    setupScrollEffects() {
        // Navbar background change on scroll
        const navbar = document.getElementById('navbar');
        
        // Intersection Observer for section animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '-50px 0px'
        };

        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    this.animateCounters(entry.target);
                }
            });
        }, observerOptions);

        // Observe sections
        document.querySelectorAll('section').forEach(section => {
            sectionObserver.observe(section);
        });
    }

    setupNavigation() {
        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    const offsetTop = target.offsetTop - 70; // Account for fixed navbar
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Active navigation link highlighting
        this.updateActiveNavLink();
    }

    setupAnimations() {
        // Set up CSS custom properties for animations
        this.setupCSSAnimations();
        
        // Initialize particle animations
        this.initParticleSystem();
        
        // Setup typing animation for AI chat
        this.setupTypingAnimation();
    }

    setupContactForm() {
        const form = document.getElementById('contact-form');
        if (!form) return;

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.handleFormSubmission(form);
        });

        // Real-time validation
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearFieldError(input));
        });
    }

    setupParticleEffects() {
        // Create floating particles for hero section
        const heroParticles = document.querySelector('.hero-particles');
        if (heroParticles) {
            this.createFloatingParticles(heroParticles, 15);
        }

        // GenSpark section effects
        const gensparkSection = document.getElementById('genspark');
        if (gensparkSection) {
            this.createGenSparkEffects(gensparkSection);
        }
    }

    setupGenSparkFeatures() {
        // AI Assistant chat simulation
        this.simulateAIChat();
        
        // Feature hover effects
        this.setupFeatureInteractions();
        
        // GenSpark badge animations
        this.animateGenSparkBadges();
    }

    // Event Handlers
    handleScroll() {
        const scrollY = window.scrollY;
        const navbar = document.getElementById('navbar');
        
        // Navbar background opacity
        if (navbar) {
            if (scrollY > 50) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.boxShadow = 'none';
            }
        }

        // Parallax effects
        this.updateParallaxEffects(scrollY);
        
        // Update active navigation
        this.updateActiveNavLink();
    }

    handleResize() {
        // Recalculate animations and layouts
        this.updateResponsiveAnimations();
    }

    // Animation Functions
    startInitialAnimations() {
        // Hero content fade-in
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.opacity = '0';
            heroContent.style.transform = 'translateY(50px)';
            
            setTimeout(() => {
                heroContent.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
                heroContent.style.opacity = '1';
                heroContent.style.transform = 'translateY(0)';
            }, 300);
        }

        // Hero visual animations
        const heroVisual = document.querySelector('.hero-visual');
        if (heroVisual) {
            heroVisual.style.opacity = '0';
            heroVisual.style.transform = 'scale(0.9)';
            
            setTimeout(() => {
                heroVisual.style.transition = 'all 1s cubic-bezier(0.4, 0, 0.2, 1)';
                heroVisual.style.opacity = '1';
                heroVisual.style.transform = 'scale(1)';
            }, 600);
        }

        // Stagger section animations
        this.staggerSectionAnimations();
    }

    animateCounters(section) {
        const counters = section.querySelectorAll('.stat-number');
        counters.forEach(counter => {
            if (counter.dataset.animated) return;
            
            const target = parseInt(counter.textContent);
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.floor(current) + '+';
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target + '+';
                }
            };

            counter.dataset.animated = 'true';
            updateCounter();
        });
    }

    setupCSSAnimations() {
        // Add CSS animation classes
        const style = document.createElement('style');
        style.textContent = `
            .animate-in {
                animation: slideInUp 0.8s ease-out forwards;
            }
            
            @keyframes slideInUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .glow-pulse {
                animation: glowPulse 3s ease-in-out infinite;
            }
            
            @keyframes glowPulse {
                0%, 100% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.3); }
                50% { box-shadow: 0 0 40px rgba(99, 102, 241, 0.6); }
            }
        `;
        document.head.appendChild(style);
    }

    initParticleSystem() {
        // Advanced particle system for background effects
        const canvas = document.createElement('canvas');
        canvas.id = 'particle-canvas';
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '-1';
        canvas.style.opacity = '0.3';
        
        document.body.appendChild(canvas);
        
        this.particleCanvas = canvas;
        this.particleCtx = canvas.getContext('2d');
        this.particles = [];
        
        this.initParticles();
        this.animateParticles();
    }

    initParticles() {
        const canvas = this.particleCanvas;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        const particleCount = Math.floor((canvas.width * canvas.height) / 15000);
        
        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 1,
                color: `hsla(${240 + Math.random() * 60}, 70%, 60%, 0.6)`
            });
        }
    }

    animateParticles() {
        const ctx = this.particleCtx;
        const canvas = this.particleCanvas;
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        this.particles.forEach(particle => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Wrap around edges
            if (particle.x < 0) particle.x = canvas.width;
            if (particle.x > canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = canvas.height;
            if (particle.y > canvas.height) particle.y = 0;
            
            // Draw particle
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = particle.color;
            ctx.fill();
        });
        
        requestAnimationFrame(() => this.animateParticles());
    }

    setupTypingAnimation() {
        const typingIndicators = document.querySelectorAll('.typing-indicator span');
        typingIndicators.forEach((span, index) => {
            span.style.animationDelay = `${index * 0.16}s`;
        });
    }

    // GenSpark Specific Features
    simulateAIChat() {
        const chatInterface = document.querySelector('.chat-interface');
        if (!chatInterface) return;

        const messages = [
            {
                type: 'ai',
                content: 'こんにちは！私は石原先生の研究をサポートするGenSpark AIです。'
            },
            {
                type: 'user',
                content: 'アントレプレナーシップ教育について教えてください'
            },
            {
                type: 'ai',
                content: '石原先生のスキャフォールディング理論に基づく教育は、学生の自信向上に85%の成功率を誇ります。'
            }
        ];

        // Simulate real-time conversation
        setTimeout(() => {
            this.addTypingEffect();
        }, 3000);
    }

    addTypingEffect() {
        const typingIndicator = document.querySelector('.typing-indicator');
        if (typingIndicator) {
            typingIndicator.style.display = 'flex';
            
            setTimeout(() => {
                typingIndicator.style.display = 'none';
                // Add new message animation here if needed
            }, 2000);
        }
    }

    setupFeatureInteractions() {
        const features = document.querySelectorAll('.feature');
        features.forEach(feature => {
            feature.addEventListener('mouseenter', () => {
                feature.style.transform = 'translateY(-5px) scale(1.02)';
                feature.querySelector('.feature-icon').classList.add('glow-pulse');
            });
            
            feature.addEventListener('mouseleave', () => {
                feature.style.transform = 'translateY(0) scale(1)';
                feature.querySelector('.feature-icon').classList.remove('glow-pulse');
            });
        });
    }

    animateGenSparkBadges() {
        const badges = document.querySelectorAll('.hero-badge, .footer-badges .badge');
        badges.forEach((badge, index) => {
            setTimeout(() => {
                badge.style.animation = 'slideInUp 0.6s ease-out forwards';
            }, index * 200);
        });
    }

    // Form Handling
    async handleFormSubmission(form) {
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Show loading state
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 送信中...';
        submitBtn.disabled = true;
        
        try {
            // Simulate form submission (replace with actual endpoint)
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Show success message
            this.showNotification('メッセージが送信されました！', 'success');
            form.reset();
            
        } catch (error) {
            this.showNotification('送信に失敗しました。もう一度お試しください。', 'error');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }

    validateField(field) {
        const value = field.value.trim();
        const fieldContainer = field.closest('.form-group');
        
        // Remove existing error
        this.clearFieldError(field);
        
        // Validation rules
        let isValid = true;
        let errorMessage = '';
        
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'この項目は必須です';
        } else if (field.type === 'email' && value && !this.isValidEmail(value)) {
            isValid = false;
            errorMessage = '有効なメールアドレスを入力してください';
        }
        
        if (!isValid) {
            this.showFieldError(fieldContainer, errorMessage);
        }
        
        return isValid;
    }

    clearFieldError(field) {
        const fieldContainer = field.closest('.form-group');
        const existingError = fieldContainer.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
        fieldContainer.classList.remove('error');
    }

    showFieldError(fieldContainer, message) {
        fieldContainer.classList.add('error');
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.style.color = '#e74c3c';
        errorDiv.style.fontSize = '0.8rem';
        errorDiv.style.marginTop = '0.25rem';
        errorDiv.textContent = message;
        
        fieldContainer.appendChild(errorDiv);
    }

    // Utility Functions
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#e74c3c' : '#2196F3'};
            color: white;
            padding: 1rem 2rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 10000;
            transform: translateX(400px);
            transition: transform 0.3s ease-out;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }

    updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    updateParallaxEffects(scrollY) {
        // Hero section parallax
        const heroBackground = document.querySelector('.hero-background');
        if (heroBackground) {
            const speed = scrollY * 0.5;
            heroBackground.style.transform = `translateY(${speed}px)`;
        }
        
        // Floating elements
        const floatingElements = document.querySelectorAll('.float-element');
        floatingElements.forEach((element, index) => {
            const speed = 0.2 + (index * 0.1);
            const yPos = scrollY * speed;
            element.style.transform = `translateY(${yPos}px)`;
        });
    }

    createFloatingParticles(container, count) {
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = 'floating-particle';
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 4 + 2}px;
                height: ${Math.random() * 4 + 2}px;
                background: radial-gradient(circle, rgba(99, 102, 241, 0.6), transparent);
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: float ${Math.random() * 10 + 15}s linear infinite;
                animation-delay: ${Math.random() * 10}s;
            `;
            container.appendChild(particle);
        }
    }

    createGenSparkEffects(section) {
        // Add subtle AI-themed background effects
        const effectsContainer = document.createElement('div');
        effectsContainer.className = 'genspark-effects';
        effectsContainer.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 0;
        `;
        
        section.style.position = 'relative';
        section.appendChild(effectsContainer);
        
        // Create neural network-like connections
        this.createNeuralNetwork(effectsContainer);
    }

    createNeuralNetwork(container) {
        const canvas = document.createElement('canvas');
        canvas.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            opacity: 0.1;
        `;
        
        container.appendChild(canvas);
        
        const ctx = canvas.getContext('2d');
        canvas.width = container.offsetWidth;
        canvas.height = container.offsetHeight;
        
        // Draw neural network pattern
        const drawNetwork = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.strokeStyle = '#6366F1';
            ctx.lineWidth = 1;
            
            const nodes = 8;
            const nodePositions = [];
            
            // Generate node positions
            for (let i = 0; i < nodes; i++) {
                nodePositions.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height
                });
            }
            
            // Draw connections
            for (let i = 0; i < nodePositions.length; i++) {
                for (let j = i + 1; j < nodePositions.length; j++) {
                    const distance = Math.hypot(
                        nodePositions[i].x - nodePositions[j].x,
                        nodePositions[i].y - nodePositions[j].y
                    );
                    
                    if (distance < 200) {
                        ctx.beginPath();
                        ctx.moveTo(nodePositions[i].x, nodePositions[i].y);
                        ctx.lineTo(nodePositions[j].x, nodePositions[j].y);
                        ctx.stroke();
                    }
                }
            }
            
            // Draw nodes
            nodePositions.forEach(node => {
                ctx.beginPath();
                ctx.arc(node.x, node.y, 3, 0, Math.PI * 2);
                ctx.fillStyle = '#6366F1';
                ctx.fill();
            });
        };
        
        drawNetwork();
    }

    staggerSectionAnimations() {
        const sections = document.querySelectorAll('section');
        sections.forEach((section, index) => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(50px)';
            
            setTimeout(() => {
                section.style.transition = 'all 0.8s ease-out';
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }, index * 200);
        });
    }

    updateResponsiveAnimations() {
        // Recalculate particle canvas
        if (this.particleCanvas) {
            this.particleCanvas.width = window.innerWidth;
            this.particleCanvas.height = window.innerHeight;
            this.initParticles();
        }
    }

    // Utility helper functions
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }

    debounce(func, delay) {
        let debounceTimer;
        return function() {
            const context = this;
            const args = arguments;
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => func.apply(context, args), delay);
        }
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
}

// Initialize the website when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new YukaIshiharaWebsite();
});

// Additional GenSpark AI Features
class GenSparkAIFeatures {
    constructor() {
        this.setupAIAssistant();
        this.setupSmartAnalytics();
    }

    setupAIAssistant() {
        // Simulate AI-powered content recommendations
        const features = document.querySelectorAll('.feature, .research-card');
        features.forEach(feature => {
            feature.addEventListener('click', () => {
                this.showAIInsight(feature);
            });
        });
    }

    showAIInsight(element) {
        const insights = [
            "GenSpark AIが分析: この研究領域は今後5年で最も成長が期待されます",
            "AI推奨: 類似の研究プロジェクトとの連携可能性があります",
            "データ分析: この手法は85%の成功率を示しています",
            "予測分析: この分野への投資は増加傾向にあります"
        ];
        
        const randomInsight = insights[Math.floor(Math.random() * insights.length)];
        
        // Create AI insight popup
        const popup = document.createElement('div');
        popup.className = 'ai-insight-popup';
        popup.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, #6366F1, #8B5CF6);
            color: white;
            padding: 2rem;
            border-radius: 16px;
            max-width: 400px;
            text-align: center;
            z-index: 10000;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
            animation: aiInsightAppear 0.5s ease-out;
        `;
        
        popup.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: center; margin-bottom: 1rem;">
                <i class="fas fa-brain" style="font-size: 2rem; margin-right: 0.5rem;"></i>
                <span style="font-weight: 600;">GenSpark AI</span>
            </div>
            <p style="line-height: 1.6; margin-bottom: 1.5rem;">${randomInsight}</p>
            <button onclick="this.parentElement.remove()" style="background: rgba(255,255,255,0.2); border: none; color: white; padding: 0.5rem 1rem; border-radius: 8px; cursor: pointer;">閉じる</button>
        `;
        
        // Add animation styles
        const style = document.createElement('style');
        style.textContent = `
            @keyframes aiInsightAppear {
                from {
                    opacity: 0;
                    transform: translate(-50%, -50%) scale(0.8);
                }
                to {
                    opacity: 1;
                    transform: translate(-50%, -50%) scale(1);
                }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(popup);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (popup.parentNode) {
                popup.remove();
            }
        }, 5000);
    }

    setupSmartAnalytics() {
        // Track user engagement with GenSpark features
        const gensparkElements = document.querySelectorAll('[class*="genspark"], [class*="ai-"], .hero-badge');
        
        gensparkElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                console.log('GenSpark engagement:', element.className);
            });
        });
    }
}

// Initialize GenSpark AI features
document.addEventListener('DOMContentLoaded', () => {
    new GenSparkAIFeatures();
});