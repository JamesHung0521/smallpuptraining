/* ========================================
   smallpuptraining.com - JavaScript 主文件
   处理导航、搜索、移动端菜单等交互
   ======================================== */

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initSearch();
    initSmoothScroll();
    initScrollEffects();
});

/* ========================================
   移动端汉堡菜单
   ======================================== */
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (!hamburger || !navLinks) return;
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    
    // 点击导航链接后关闭菜单
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
    
    // 点击页面其他地方关闭菜单
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
}

/* ========================================
   搜索功能
   ======================================== */
function initSearch() {
    const searchInput = document.querySelector('.search-box input');
    if (!searchInput) return;
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const query = this.value.trim();
            if (query) {
                // 跳转到指南列表页并传递搜索参数
                window.location.href = `guides.html?search=${encodeURIComponent(query)}`;
            }
        }
    });
}

/* ========================================
   平滑滚动
   ======================================== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/* ========================================
   滚动效果
   ======================================== */
function initScrollEffects() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    // 导航栏滚动效果
    let lastScroll = 0;
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // 添加阴影效果
        if (currentScroll > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(61, 44, 44, 0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });
    
    // 元素进入视口动画
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    });
    
    // 为卡片添加动画
    document.querySelectorAll('.guide-card, .article-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
}

// 添加淡入动画样式
const style = document.createElement('style');
style.textContent = `
    .fade-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

/* ========================================
   指南数据（用于动态渲染）
   ======================================== */
const trainingGuides = [
    {
        id: 'potty-train-small-dog-7-days',
        title: 'How to Potty Train a Small Dog in 7 Days',
        icon: '🏠',
        iconColor: '#D4763C',
        category: 'Basic Training',
        description: 'A comprehensive 7-day potty training program specifically designed for small breed dogs living in apartments.',
        readTime: '12 min',
        difficulty: 2
    },
    {
        id: 'crate-training-small-breed',
        title: 'Crate Training Your Small Breed: Complete Guide',
        icon: '📦',
        iconColor: '#6BA3BE',
        category: 'Basic Training',
        description: 'Everything you need to know about crate training your small dog safely and effectively.',
        readTime: '10 min',
        difficulty: 2
    },
    {
        id: 'leash-training-small-dog',
        title: 'Leash Training a Small Dog That Pulls',
        icon: '🦮',
        iconColor: '#E8836B',
        category: 'Basic Training',
        description: 'Stop the pulling and enjoy calm walks with these proven leash training techniques.',
        readTime: '9 min',
        difficulty: 2
    },
    {
        id: 'basic-commands-small-dog',
        title: 'Basic Commands Every Small Dog Should Know',
        icon: '🎓',
        iconColor: '#D4763C',
        category: 'Basic Training',
        description: 'Essential commands from sit to stay, adapted specifically for small breed dogs.',
        readTime: '8 min',
        difficulty: 1
    },
    {
        id: 'train-chihuahua',
        title: 'How to Train a Chihuahua: Tips and Tricks',
        icon: '🐕',
        iconColor: '#6BA3BE',
        category: 'Breed-Specific',
        description: 'Specialized training approach for the feisty and intelligent Chihuahua.',
        readTime: '11 min',
        difficulty: 2
    },
    {
        id: 'yorkshire-terrier-training',
        title: 'Yorkshire Terrier Training Guide for Beginners',
        icon: '🐕‍🦺',
        iconColor: '#E8836B',
        category: 'Breed-Specific',
        description: 'Expert guidance on training your Yorkie, from housebreaking to obedience.',
        readTime: '10 min',
        difficulty: 2
    },
    {
        id: 'pomeranian-training',
        title: 'Pomeranian Training: What You Need to Know',
        icon: '🦊',
        iconColor: '#D4763C',
        category: 'Breed-Specific',
        description: 'Training tips tailored for the spirited and fluffy Pomeranian.',
        readTime: '9 min',
        difficulty: 2
    },
    {
        id: 'french-bulldog-training',
        title: 'French Bulldog Training Challenges and Solutions',
        icon: '🐶',
        iconColor: '#6BA3BE',
        category: 'Breed-Specific',
        description: 'Navigate the unique training challenges of French Bulldogs with expert solutions.',
        readTime: '11 min',
        difficulty: 2
    },
    {
        id: 'stop-small-dog-syndrome',
        title: 'How to Stop Small Dog Syndrome',
        icon: '⚡',
        iconColor: '#E8836B',
        category: 'Behavior',
        description: 'Address common behavioral issues caused by treating small dogs differently.',
        readTime: '10 min',
        difficulty: 3
    },
    {
        id: 'separation-anxiety-small-dogs',
        title: 'Dealing with Small Dog Separation Anxiety',
        icon: '💔',
        iconColor: '#D4763C',
        category: 'Behavior',
        description: 'Help your small dog overcome separation anxiety with proven techniques.',
        readTime: '12 min',
        difficulty: 3
    },
    {
        id: 'stop-excessive-barking',
        title: 'How to Stop Excessive Barking in Small Dogs',
        icon: '🔊',
        iconColor: '#6BA3BE',
        category: 'Behavior',
        description: 'Understand why small dogs bark and how to reduce unwanted barking.',
        readTime: '9 min',
        difficulty: 2
    },
    {
        id: 'small-dog-aggression',
        title: 'Aggression in Small Dogs: Causes and Solutions',
        icon: '⚠️',
        iconColor: '#E8836B',
        category: 'Behavior',
        description: 'Identify and address aggressive behavior in small breed dogs safely.',
        readTime: '11 min',
        difficulty: 3
    },
    {
        id: 'socializing-shy-small-dog',
        title: 'Socializing a Shy Small Dog Step by Step',
        icon: '🤝',
        iconColor: '#D4763C',
        category: 'Behavior',
        description: 'Build your timid small dog\'s confidence through careful socialization.',
        readTime: '10 min',
        difficulty: 2
    },
    {
        id: 'puppy-training-schedule-16-weeks',
        title: 'Puppy Training Schedule: First 16 Weeks',
        icon: '📅',
        iconColor: '#6BA3BE',
        category: 'Puppy Training',
        description: 'A week-by-week training schedule for your small breed puppy\'s critical development period.',
        readTime: '14 min',
        difficulty: 2
    },
    {
        id: 'housebreak-puppy-apartment',
        title: 'How to Housebreak a Puppy in an Apartment',
        icon: '🏢',
        iconColor: '#E8836B',
        category: 'Puppy Training',
        description: 'Specialized housebreaking strategies for small breed puppies without backyard access.',
        readTime: '11 min',
        difficulty: 2
    },
    {
        id: 'best-training-treats-small-dogs',
        title: 'Best Training Treats for Small Dogs',
        icon: '🦴',
        iconColor: '#D4763C',
        category: 'Training Gear',
        description: 'Top-rated training treats perfectly sized for small mouths and sensitive stomachs.',
        readTime: '7 min',
        difficulty: 1
    },
    {
        id: 'training-tools-gear-small-breeds',
        title: 'Top Training Tools and Gear for Small Breeds',
        icon: '🛠️',
        iconColor: '#6BA3BE',
        category: 'Training Gear',
        description: 'Essential and optional training equipment for small breed dogs.',
        readTime: '8 min',
        difficulty: 1
    },
    {
        id: 'best-dog-training-clickers',
        title: 'Best Dog Training Clickers for Small Dogs',
        icon: '🔔',
        iconColor: '#E8836B',
        category: 'Training Gear',
        description: 'Clicker training made easy with our top picks for small hands and small dogs.',
        readTime: '6 min',
        difficulty: 1
    },
    {
        id: 'indoor-agility-small-dogs',
        title: 'Indoor Agility Training for Small Dogs',
        icon: '🏃',
        iconColor: '#D4763C',
        category: 'Agility',
        description: 'Fun indoor agility exercises to keep your small dog mentally and physically stimulated.',
        readTime: '9 min',
        difficulty: 2
    },
    {
        id: 'fun-trick-training-tiny-dogs',
        title: 'Fun Trick Training Ideas for Tiny Dogs',
        icon: '✨',
        iconColor: '#6BA3BE',
        category: 'Agility',
        description: 'Impressive tricks perfect for small dogs that will delight your friends and family.',
        readTime: '8 min',
        difficulty: 1
    },
    {
        id: 'training-older-small-dog',
        title: 'Training an Older Small Dog: Is It Too Late?',
        icon: '👴',
        iconColor: '#E8836B',
        category: 'Health & Wellness',
        description: 'It\'s never too late! Learn how to train and rehabilitate adult small breed dogs.',
        readTime: '10 min',
        difficulty: 2
    },
    {
        id: 'keep-small-dog-calm-vet',
        title: 'How to Keep Your Small Dog Calm at the Vet',
        icon: '🏥',
        iconColor: '#D4763C',
        category: 'Health & Wellness',
        description: 'Reduce vet visit stress for your small dog with desensitization and calming techniques.',
        readTime: '9 min',
        difficulty: 2
    }
];

/* ========================================
   渲染函数
   ======================================== */
function renderPopularGuides(containerId, count = 6) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const guides = trainingGuides.slice(0, count);
    container.innerHTML = guides.map(guide => `
        <a href="guides/${guide.id}.html" class="guide-card">
            <div class="guide-card-icon" style="background: ${guide.iconColor}15;">
                ${guide.icon}
            </div>
            <h3>${guide.title}</h3>
            <p class="guide-card-description">${guide.description}</p>
            <div class="guide-card-meta">
                <span>⏱️ ${guide.readTime}</span>
                <span class="tag">${guide.category}</span>
            </div>
        </a>
    `).join('');
}

function renderLatestGuides(containerId, count = 4) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const guides = trainingGuides.slice(0, count);
    container.innerHTML = guides.map(guide => `
        <a href="guides/${guide.id}.html" class="article-card">
            <div class="article-card-icon" style="background: ${guide.iconColor}15;">
                ${guide.icon}
            </div>
            <div class="article-card-content">
                <h3>${guide.title}</h3>
                <p>${guide.description}</p>
                <div class="article-card-meta">
                    <span>⏱️ ${guide.readTime}</span>
                    <span>📁 ${guide.category}</span>
                </div>
            </div>
        </a>
    `).join('');
}

function renderAllGuides(containerId, category = null) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    let guides = trainingGuides;
    if (category && category !== 'All') {
        guides = trainingGuides.filter(g => g.category === category);
    }
    
    container.innerHTML = guides.map(guide => `
        <a href="guides/${guide.id}.html" class="article-card">
            <div class="article-card-icon" style="background: ${guide.iconColor}15;">
                ${guide.icon}
            </div>
            <div class="article-card-content">
                <h3>${guide.title}</h3>
                <p>${guide.description}</p>
                <div class="article-card-meta">
                    <span>⏱️ ${guide.readTime}</span>
                    <span>📁 ${guide.category}</span>
                </div>
            </div>
        </a>
    `).join('');
}

// 页面加载时自动渲染
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('popularGuides')) {
        renderPopularGuides('popularGuides');
    }
    if (document.getElementById('latestGuides')) {
        renderLatestGuides('latestGuides');
    }
    if (document.getElementById('allGuides')) {
        renderAllGuides('allGuides');
    }
});
