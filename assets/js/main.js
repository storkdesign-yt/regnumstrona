// ========================================
// REGNUM - FiveM RolePlay Panel
// Main JavaScript File
// ========================================

// Configuration
const CONFIG = {
    serverIP: 'connect regnum-rp.pl', // Server IP
    discordLink: 'https://discord.gg/regnum',
    maxPlayers: 200,
    // Simulate server status (in production, this would come from an API)
    serverOnline: false,
    currentPlayers: 0
};

// ========================================
// NAVIGATION
// ========================================

class Navigation {
    constructor() {
        this.navbar = document.getElementById('navbar');
        this.navToggle = document.getElementById('navToggle');
        this.navMenu = document.getElementById('navMenu');
        this.navLinks = document.querySelectorAll('.nav-link');
        
        this.init();
    }
    
    init() {
        // Scroll effect
        window.addEventListener('scroll', () => this.handleScroll());
        
        // Mobile menu toggle
        if (this.navToggle) {
            this.navToggle.addEventListener('click', () => this.toggleMobileMenu());
        }
        
        // Active link on scroll
        window.addEventListener('scroll', () => this.updateActiveLink());
        
        // Smooth scroll for nav links
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => this.handleLinkClick(e));
        });
    }
    
    handleScroll() {
        if (window.scrollY > 100) {
            this.navbar.classList.add('scrolled');
        } else {
            this.navbar.classList.remove('scrolled');
        }
    }
    
    toggleMobileMenu() {
        this.navMenu.classList.toggle('active');
        const icon = this.navToggle.querySelector('i');
        
        if (this.navMenu.classList.contains('active')) {
            icon.classList.remove('ri-menu-line');
            icon.classList.add('ri-close-line');
        } else {
            icon.classList.remove('ri-close-line');
            icon.classList.add('ri-menu-line');
        }
    }
    
    handleLinkClick(e) {
        const href = e.currentTarget.getAttribute('href');
        
        if (href.startsWith('#')) {
            e.preventDefault();
            const targetId = href.substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu
                this.navMenu.classList.remove('active');
                const icon = this.navToggle?.querySelector('i');
                if (icon) {
                    icon.classList.remove('ri-close-line');
                    icon.classList.add('ri-menu-line');
                }
            }
        }
    }
    
    updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                this.navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
}

// ========================================
// SERVER STATUS
// ========================================

class ServerStatus {
    constructor() {
        this.statusDot = document.getElementById('serverStatus');
        this.statusText = document.getElementById('serverStatusText');
        this.onlinePlayersEl = document.getElementById('onlinePlayers');
        
        this.init();
    }
    
    init() {
        this.updateStatus();
        // Update status every 30 seconds
        setInterval(() => this.updateStatus(), 30000);
    }
    
    async updateStatus() {
        try {
            // In production, this would fetch from your server API
            // For demo purposes, we'll simulate it
            const status = await this.fetchServerStatus();
            this.updateUI(status);
        } catch (error) {
            console.error('Error fetching server status:', error);
            this.updateUI({ online: false, players: 0 });
        }
    }
    
    async fetchServerStatus() {
        // Simulate API call
        return new Promise((resolve) => {
            setTimeout(() => {
                // Simulate random player count
                const online = CONFIG.serverOnline;
                const players = online ? Math.floor(Math.random() * 150) + 50 : 0;
                resolve({ online, players });
            }, 100);
        });
    }
    
    updateUI(status) {
        if (this.statusDot) {
            if (status.online) {
                this.statusDot.classList.add('online');
                this.statusDot.classList.remove('offline');
            } else {
                this.statusDot.classList.add('offline');
                this.statusDot.classList.remove('online');
            }
        }
        
        if (this.statusText) {
            const statusLabel = status.online ? 'ONLINE' : 'OFFLINE';
            this.statusText.textContent = `${statusLabel} ${status.players}/${CONFIG.maxPlayers}`;
        }
        
        if (this.onlinePlayersEl) {
            this.onlinePlayersEl.textContent = `${status.players}/${CONFIG.maxPlayers}`;
        }
    }
}

// ========================================
// CONNECT TO SERVER
// ========================================

class ServerConnect {
    constructor() {
        this.connectButtons = document.querySelectorAll('#connectBtn, #connectBtn2, #connectBtn3, .btn-play');
        this.init();
    }
    
    init() {
        this.connectButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                this.connect();
            });
        });
    }
    
    connect() {
        // Show notification
        this.showNotification('Łączenie z serwerem...', 'info');
        
        // Attempt to connect via FiveM protocol
        window.location.href = `fivem://connect/${CONFIG.serverIP}`;
        
        // Fallback: Copy to clipboard
        setTimeout(() => {
            this.copyToClipboard(CONFIG.serverIP);
            this.showNotification(
                'IP skopiowane do schowka! Wklej w FiveM aby połączyć się z serwerem.',
                'success'
            );
        }, 1000);
    }
    
    copyToClipboard(text) {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
    }
    
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="ri-${type === 'success' ? 'check' : 'information'}-line"></i>
            <span>${message}</span>
        `;
        
        // Add styles
        Object.assign(notification.style, {
            position: 'fixed',
            top: '100px',
            right: '20px',
            zIndex: '10001',
            padding: '1rem 1.5rem',
            background: type === 'success' ? 'rgba(16, 185, 129, 0.9)' : 'rgba(220, 38, 38, 0.9)',
            color: 'white',
            borderRadius: '0.75rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.875rem',
            fontWeight: '600',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.8)',
            backdropFilter: 'blur(10px)',
            animation: 'slideInRight 0.3s ease-out'
        });
        
        document.body.appendChild(notification);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }
}

// ========================================
// FAQ ACCORDION
// ========================================

class FAQ {
    constructor() {
        this.faqItems = document.querySelectorAll('.faq-item');
        this.init();
    }
    
    init() {
        this.faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            question.addEventListener('click', () => this.toggleItem(item));
        });
    }
    
    toggleItem(item) {
        const isActive = item.classList.contains('active');
        
        // Close all items
        this.faqItems.forEach(faqItem => {
            faqItem.classList.remove('active');
        });
        
        // Open clicked item if it wasn't active
        if (!isActive) {
            item.classList.add('active');
        }
    }
}

// ========================================
// APPLICATION MODAL
// ========================================

class ApplicationModal {
    constructor() {
        this.modal = document.getElementById('applicationModal');
        this.overlay = this.modal?.querySelector('.modal-overlay');
        this.closeBtn = this.modal?.querySelector('.modal-close');
        this.applyButtons = document.querySelectorAll('.btn-apply');
        this.cancelBtn = document.getElementById('cancelForm');
        this.applicationForm = document.getElementById('applicationForm');
        
        // Modal views
        this.authRequired = document.getElementById('authRequired');
        this.loggedInView = document.getElementById('loggedInView');
        
        // Modal content
        this.modalTitle = document.getElementById('modalTitle');
        this.modalIcon = document.getElementById('modalIcon');
        
        // User state (simulated)
        this.isLoggedIn = false;
        
        this.init();
    }
    
    init() {
        if (!this.modal) return;
        
        // Apply buttons
        this.applyButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const faction = e.currentTarget.dataset.faction;
                if (!button.disabled) {
                    this.openModal(faction);
                }
            });
        });
        
        // Close modal
        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', () => this.closeModal());
        }
        
        if (this.overlay) {
            this.overlay.addEventListener('click', () => this.closeModal());
        }
        
        if (this.cancelBtn) {
            this.cancelBtn.addEventListener('click', () => this.closeModal());
        }
        
        // Form submission
        if (this.applicationForm) {
            this.applicationForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.submitApplication();
            });
        }
        
        // ESC key to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.classList.contains('active')) {
                this.closeModal();
            }
        });
    }
    
    openModal(faction) {
        if (!this.modal) return;
        
        // Set faction info
        const factionData = this.getFactionData(faction);
        if (this.modalTitle) {
            this.modalTitle.textContent = factionData.name;
        }
        
        if (this.modalIcon) {
            this.modalIcon.innerHTML = `<i class="${factionData.icon}"></i>`;
            this.modalIcon.className = `modal-icon faction-icon ${faction}`;
        }
        
        // Show appropriate view
        if (this.isLoggedIn) {
            this.showLoggedInView();
        } else {
            this.showAuthRequired();
        }
        
        // Open modal
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    closeModal() {
        if (!this.modal) return;
        
        this.modal.classList.remove('active');
        document.body.style.overflow = '';
        
        // Reset form
        if (this.applicationForm) {
            this.applicationForm.reset();
        }
    }
    
    showAuthRequired() {
        if (this.authRequired) this.authRequired.style.display = 'block';
        if (this.loggedInView) this.loggedInView.style.display = 'none';
        if (this.applicationForm) this.applicationForm.style.display = 'none';
    }
    
    showLoggedInView() {
        if (this.authRequired) this.authRequired.style.display = 'none';
        if (this.loggedInView) this.loggedInView.style.display = 'block';
        if (this.applicationForm) this.applicationForm.style.display = 'none';
        
        // Setup apply buttons in logged in view
        const applyBtns = this.loggedInView?.querySelectorAll('.btn-apply-small');
        applyBtns?.forEach(btn => {
            btn.addEventListener('click', () => this.showApplicationForm());
        });
    }
    
    showApplicationForm() {
        if (this.loggedInView) this.loggedInView.style.display = 'none';
        if (this.applicationForm) this.applicationForm.style.display = 'block';
    }
    
    getFactionData(faction) {
        const factions = {
            lspd: {
                name: 'POLICJA LSPD',
                icon: 'ri-shield-line'
            },
            ems: {
                name: 'POGOTOWIE EMS',
                icon: 'ri-heart-pulse-line'
            },
            mechanic: {
                name: 'MECHANIK LSC',
                icon: 'ri-tools-line'
            },
            admin: {
                name: 'ADMINISTRACJA',
                icon: 'ri-user-settings-line'
            }
        };
        
        return factions[faction] || factions.lspd;
    }
    
    submitApplication() {
        // Show success notification
        this.showNotification('Podanie zostało wysłane! Sprawdź swoje DM na Discordzie.', 'success');
        this.closeModal();
    }
    
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="ri-${type === 'success' ? 'check' : 'information'}-line"></i>
            <span>${message}</span>
        `;
        
        Object.assign(notification.style, {
            position: 'fixed',
            top: '100px',
            right: '20px',
            zIndex: '10001',
            padding: '1rem 1.5rem',
            background: type === 'success' ? 'rgba(16, 185, 129, 0.9)' : 'rgba(220, 38, 38, 0.9)',
            color: 'white',
            borderRadius: '0.75rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.875rem',
            fontWeight: '600',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.8)',
            backdropFilter: 'blur(10px)',
            animation: 'slideInRight 0.3s ease-out'
        });
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }
}

// ========================================
// ANIMATIONS
// ========================================

class Animations {
    constructor() {
        this.init();
    }
    
    init() {
        // Intersection Observer for fade-in animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        // Observe elements
        const animatedElements = document.querySelectorAll(`
            .feature-card,
            .stat-card,
            .system-card,
            .step-card,
            .team-member,
            .faction-card,
            .faq-item
        `);
        
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            observer.observe(el);
        });
    }
}

// ========================================
// PARTICLE BACKGROUND (Optional)
// ========================================

class ParticleBackground {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        
        this.particles = [];
        this.particleCount = 50;
        
        this.init();
    }
    
    init() {
        // Create canvas
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.container.appendChild(this.canvas);
        
        // Style canvas
        this.canvas.style.position = 'absolute';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.opacity = '0.3';
        
        // Set canvas size
        this.resize();
        
        // Create particles
        this.createParticles();
        
        // Start animation
        this.animate();
        
        // Handle resize
        window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
        this.canvas.width = this.container.offsetWidth;
        this.canvas.height = this.container.offsetHeight;
    }
    
    createParticles() {
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1
            });
        }
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Update and draw particles
        this.particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Wrap around edges
            if (particle.x < 0) particle.x = this.canvas.width;
            if (particle.x > this.canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = this.canvas.height;
            if (particle.y > this.canvas.height) particle.y = 0;
            
            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = '#dc2626';
            this.ctx.fill();
        });
        
        // Draw connections
        this.particles.forEach((p1, i) => {
            this.particles.slice(i + 1).forEach(p2 => {
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 150) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(p1.x, p1.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.strokeStyle = `rgba(220, 38, 38, ${0.2 * (1 - distance / 150)})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.stroke();
                }
            });
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// ========================================
// INITIALIZE
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    new Navigation();
    new ServerStatus();
    new ServerConnect();
    new FAQ();
    new ApplicationModal();
    new Animations();
    
    // Optional: Add particle background to hero
    // new ParticleBackground('start');
    
    console.log('%c🚀 REGNUM Panel załadowany!', 'color: #dc2626; font-size: 20px; font-weight: bold;');
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
