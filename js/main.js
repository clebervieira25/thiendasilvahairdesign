/**
 * THIENDA SILVA STUDIO - MAIN JAVASCRIPT
 * Funcionalidades: Partículas, Abas, Scroll Suave, Menu Mobile
 */

// ============================================
// 1. INICIALIZAÇÃO DO AOS
// ============================================
AOS.init({
    once: true,
    duration: 800,
    offset: 100
});

// ============================================
// 2. PARTÍCULAS DOURADAS
// ============================================
function createParticles() {
    const particlesDiv = document.getElementById('particles');
    if (!particlesDiv) return;
    
    particlesDiv.innerHTML = '';
    const particleCount = 80;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 4 + 1;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        
        const duration = Math.random() * 17 + 8;
        particle.style.animationDuration = duration + 's';
        particle.style.animationDelay = Math.random() * 10 + 's';
        
        const colors = ['#ffd700', '#ffaa00', '#ff8c00', '#ff6b6b'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        particle.style.background = `radial-gradient(circle, ${color}, transparent)`;
        particle.style.opacity = Math.random() * 0.5 + 0.3;
        
        particlesDiv.appendChild(particle);
    }
}

// ============================================
// 3. SISTEMA DE ABAS
// ============================================
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-glam-btn');
    const tabContents = document.querySelectorAll('.tab-glam-content');

    if (!tabBtns.length) return;

    function switchGlamTab(tabId) {
        tabContents.forEach(content => {
            content.classList.remove('active-tab');
        });
        
        const activeContent = document.getElementById(tabId);
        if (activeContent) {
            activeContent.classList.add('active-tab');
        }
        
        tabBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-glamtab') === tabId) {
                btn.classList.add('active');
            }
        });
    }

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-glamtab');
            switchGlamTab(tabId);
            localStorage.setItem('activeTab', tabId);
        });
    });
    
    const savedTab = localStorage.getItem('activeTab');
    if (savedTab && document.getElementById(savedTab)) {
        switchGlamTab(savedTab);
    }
}

// ============================================
// 4. SCROLL SUAVE
// ============================================
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    const navLinksContainer = document.querySelector('.nav-links');
                    if (navLinksContainer && navLinksContainer.classList.contains('active')) {
                        navLinksContainer.classList.remove('active');
                    }
                }
            }
        });
    });
}

// ============================================
// 5. MENU MOBILE
// ============================================
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
        
        document.addEventListener('click', (e) => {
            if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
                navLinks.classList.remove('active');
            }
        });
    }
}

// ============================================
// 6. NAVBAR SCROLL EFFECT
// ============================================
function initNavbarScroll() {
    const nav = document.querySelector('nav');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            nav.style.background = 'rgba(0, 0, 0, 0.95)';
            nav.style.backdropFilter = 'blur(25px)';
        } else {
            nav.style.background = 'rgba(0, 0, 0, 0.85)';
            nav.style.backdropFilter = 'blur(20px)';
        }
        
        if (currentScroll > lastScroll && currentScroll > 500) {
            nav.style.transform = 'translateY(-100%)';
        } else {
            nav.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
    });
}

// ============================================
// 7. ANIMAÇÃO DE ENTRADA DOS CARDS
// ============================================
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.card-lux, .cta-luxury');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ============================================
// 8. RASTREAMIENTO DE CLIQUE NOS BOTÕES
// ============================================
function initSocialTracking() {
    const socialBtns = document.querySelectorAll('[data-social]');
    
    socialBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const social = btn.getAttribute('data-social');
            console.log(`📱 Clique no botão: ${social}`);
            
            btn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                btn.style.transform = '';
            }, 200);
        });
    });
}

// ============================================
// 9. ATUALIZAR ANO NO COPYRIGHT
// ============================================
function updateCopyrightYear() {
    const yearElement = document.querySelector('.footer-bottom p');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.innerHTML = yearElement.innerHTML.replace(/\d{4}/, currentYear);
    }
}

// ============================================
// 10. AJUSTE DO HERO (RESPONSIVO)
// ============================================
function initHeroHeight() {
    const heroPhoto = document.querySelector('.hero-photo');
    const heroBio = document.querySelector('.hero-bio');
    
    function adjustHeroHeight() {
        if (window.innerWidth > 968) {
            const viewportHeight = window.innerHeight;
            if (heroPhoto) heroPhoto.style.minHeight = `${viewportHeight}px`;
            if (heroBio) heroBio.style.minHeight = `${viewportHeight}px`;
        } else {
            if (heroPhoto) heroPhoto.style.minHeight = '';
            if (heroBio) heroBio.style.minHeight = '';
        }
    }
    
    window.addEventListener('resize', adjustHeroHeight);
    adjustHeroHeight();
}

// ============================================
// 11. INICIALIZAR TUDO
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('✨ Thienda Silva Studio - Site Carregado! ✨');
    
    createParticles();
    initTabs();
    initSmoothScroll();
    initMobileMenu();
    initNavbarScroll();
    initScrollReveal();
    initSocialTracking();
    updateCopyrightYear();
    initHeroHeight();
});

// ============================================
// 12. RECRIAR PARTÍCULAS AO REDIMENSIONAR
// ============================================
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        createParticles();
    }, 500);
});

// ============================================
// 13. LOAD COMPLETO
// ============================================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    setTimeout(() => {
        const particles = document.querySelectorAll('.particle');
        particles.forEach(p => {
            p.style.opacity = '0.7';
        });
    }, 100);
});

console.log('✅ JavaScript carregado completamente!');