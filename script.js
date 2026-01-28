// ===== Initialize Website =====
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

function initializeWebsite() {
    // Set initial theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    // Initialize animations
    initAnimations();
    
    // Initialize event listeners
    initEventListeners();
    
    // Initialize counters
    initCounters();
    
    // Initialize scroll effects
    initScrollEffects();
    
    // Initialize book page features if on book page
    if (window.location.pathname.includes('books/')) {
        initBookPage();
    }
}

// ===== Theme Toggle =====
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update button icon
    const themeButton = document.querySelector('.btn-outline-neon i');
    themeButton.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    
    // Add transition effect
    document.body.classList.add('theme-transition');
    setTimeout(() => {
        document.body.classList.remove('theme-transition');
    }, 300);
}

// ===== Counter Animation =====
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current);
                setTimeout(updateCounter, 20);
            } else {
                counter.textContent = target;
            }
        };
        
        // Start counter when in viewport
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                updateCounter();
                observer.unobserve(counter);
            }
        });
        
        observer.observe(counter);
    });
}

// ===== Scroll Effects =====
function initScrollEffects() {
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== Animations =====
function initAnimations() {
    // Add CSS for theme transition
    const style = document.createElement('style');
    style.textContent = `
        .theme-transition {
            transition: background-color 0.3s ease, color 0.3s ease;
        }
        .fade-in {
            animation: fadeIn 0.8s ease-out forwards;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);
    
    // Animate book cards
    const cards = document.querySelectorAll('.book-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
}

// ===== Event Listeners =====
function initEventListeners() {
    // Book card hover effects
    document.addEventListener('mouseover', (e) => {
        if (e.target.closest('.book-card')) {
            const card = e.target.closest('.book-card');
            card.style.zIndex = '10';
        }
    });
    
    document.addEventListener('mouseout', (e) => {
        if (e.target.closest('.book-card')) {
            const card = e.target.closest('.book-card');
            card.style.zIndex = '1';
        }
    });
}

// ===== Book Page Features =====
function initBookPage() {
    // Initialize reading progress bar
    initReadingProgress();
    
    // Initialize table of contents
    initTableOfContents();
    
    // Initialize share functionality
    initShareButtons();
    
    // Initialize print functionality
    initPrintButton();
}

function initReadingProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'reading-progress';
    progressBar.innerHTML = '<div class="reading-progress-bar"></div>';
    document.body.prepend(progressBar);
    
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        document.querySelector('.reading-progress-bar').style.width = scrolled + '%';
    });
}

function initTableOfContents() {
    const sections = document.querySelectorAll('.book-section');
    const tocContainer = document.querySelector('.toc-container');
    
    if (!tocContainer || sections.length === 0) return;
    
    const tocList = tocContainer.querySelector('.toc-list');
    if (!tocList) return;
    
    sections.forEach((section, index) => {
        const title = section.querySelector('.section-title');
        if (!title) return;
        
        const li = document.createElement('li');
        li.className = 'toc-item';
        
        const a = document.createElement('a');
        a.href = `#section-${index}`;
        a.className = 'toc-link';
        a.textContent = title.textContent.replace(title.querySelector('i')?.textContent || '', '').trim();
        
        section.id = `section-${index}`;
        
        li.appendChild(a);
        tocList.appendChild(li);
    });
    
    // Highlight active section in TOC
    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY + 100;
        
        document.querySelectorAll('.toc-link').forEach(link => {
            const section = document.querySelector(link.hash);
            if (section) {
                const sectionTop = section.offsetTop;
                const sectionBottom = sectionTop + section.offsetHeight;
                
                if (scrollPos >= sectionTop && scrollPos <= sectionBottom) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            }
        });
    });
}

function initShareButtons() {
    const shareButtons = document.querySelectorAll('.share-btn');
    
    shareButtons.forEach(button => {
        button.addEventListener('click', () => {
            const title = document.querySelector('.book-title')?.textContent || 'KnowledgeHub Book Summary';
            const url = window.location.href;
            
            if (navigator.share) {
                navigator.share({
                    title: title,
                    text: `Check out this book summary on KnowledgeHub: ${title}`,
                    url: url
                });
            } else {
                // Fallback to copying URL
                navigator.clipboard.writeText(url).then(() => {
                    alert('Link copied to clipboard!');
                });
            }
        });
    });
}

function initPrintButton() {
    const printBtn = document.querySelector('.print-btn');
    if (printBtn) {
        printBtn.addEventListener('click', () => {
            window.print();
        });
    }
}

// ===== Utility Functions =====
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

function openCategory(category) {
    const categoryId = `category-${category}`;
    const element = document.getElementById(categoryId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        
        // Add highlight effect
        element.classList.add('highlight');
        setTimeout(() => {
            element.classList.remove('highlight');
        }, 2000);
    }
}

// ===== Export Functions for HTML onclick handlers =====
window.toggleTheme = toggleTheme;
window.scrollToSection = scrollToSection;
window.openCategory = openCategory;