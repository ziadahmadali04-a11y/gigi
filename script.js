// ==================== PASSWORD LOCK ====================

const correctPassword = 'gigi';
const passwordInput = document.getElementById('passwordInput');
const unlockBtn = document.getElementById('unlockBtn');
const lockScreen = document.getElementById('lockScreen');
const mainContent = document.getElementById('mainContent');
const errorMessage = document.getElementById('errorMessage');

unlockBtn.addEventListener('click', checkPassword);
passwordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        checkPassword();
    }
});

function checkPassword() {
    const enteredPassword = passwordInput.value.toLowerCase().trim();
    
    if (enteredPassword === correctPassword) {
        unlockWebsite();
    } else {
        showError();
    }
}

function unlockWebsite() {
    lockScreen.classList.add('hidden');
    mainContent.classList.add('visible');
    startTypingEffect();
    initializeMusic();
}

function showError() {
    errorMessage.textContent = "Wrong password, try again my love 💔";
    errorMessage.classList.add('show');
    passwordInput.value = '';
    passwordInput.focus();
    
    setTimeout(() => {
        errorMessage.classList.remove('show');
    }, 3000);
}

// ==================== TYPING EFFECT ====================

const typingText = document.getElementById('typingText');
const fullMessage = `Areej, my love, every moment with you feels like a dream I never want to wake up from. 
You are my sunshine on the darkest days, my peace in the chaos, and my greatest treasure. 
Your love has transformed my life in ways I could never have imagined. 
Thank you for being my everything. I love you eternally. 💕`;

let typingIndex = 0;
let isTyping = false;

function startTypingEffect() {
    if (isTyping) return;
    isTyping = true;
    typingIndex = 0;
    typingText.textContent = '';
    
    const typingAnimation = setInterval(() => {
        if (typingIndex < fullMessage.length) {
            typingText.textContent += fullMessage[typingIndex];
            typingIndex++;
        } else {
            clearInterval(typingAnimation);
            isTyping = false;
        }
    }, 30);
}

// Restart typing when scroll to section
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && entry.target.id === 'message' && !isTyping && typingIndex === 0) {
            startTypingEffect();
        }
    });
});

const messageSection = document.getElementById('message');
if (messageSection) {
    observer.observe(messageSection);
}

// ==================== MUSIC CONTROL ====================

const backgroundMusic = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
let isMusicPlaying = false;

function initializeMusic() {
    backgroundMusic.volume = 0.3;
    
    musicToggle.addEventListener('click', toggleMusic);
}

function toggleMusic() {
    if (isMusicPlaying) {
        backgroundMusic.pause();
        musicToggle.textContent = '🎵';
        isMusicPlaying = false;
    } else {
        backgroundMusic.play().catch(err => {
            console.log('Music autoplay blocked:', err);
        });
        musicToggle.textContent = '⏸️';
        isMusicPlaying = true;
    }
}

// Attempt to auto-play on first interaction
document.addEventListener('click', () => {
    if (!isMusicPlaying && backgroundMusic.paused) {
        backgroundMusic.play().then(() => {
            musicToggle.textContent = '⏸️';
            isMusicPlaying = true;
        }).catch(err => {
            console.log('Autoplay blocked');
        });
    }
}, { once: true });

// ==================== SURPRISE REVEAL ====================

function revealSurprise() {
    const surpriseContent = document.getElementById('surpriseContent');
    
    if (surpriseContent.classList.contains('hidden')) {
        surpriseContent.classList.remove('hidden');
        surpriseContent.classList.add('show');
        createConfetti();
    } else {
        surpriseContent.classList.remove('show');
        surpriseContent.classList.add('hidden');
    }
}

// ==================== CONFETTI EFFECT ====================

function createConfetti() {
    const colors = ['❤️', '💕', '💖', '💗', '💝', '✨', '🌹'];
    
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.textContent = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.fontSize = Math.random() * 20 + 20 + 'px';
        confetti.style.zIndex = '1000';
        confetti.style.pointerEvents = 'none';
        confetti.style.animation = `confetti-fall ${2 + Math.random() * 1}s ease-in forwards`;
        confetti.style.opacity = '1';
        
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 3000);
    }
}

// Add confetti animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes confetti-fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ==================== SMOOTH SCROLLING ====================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== BUTTON ANIMATIONS ====================

const buttons = document.querySelectorAll('.cta-button, .surprise-btn, .unlock-btn');

buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
    });
});

// ==================== PARALLAX EFFECT ====================

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heartsBackground = document.querySelectorAll('.heart-bg');
    
    heartsBackground.forEach((heart, index) => {
        const speed = 0.5 + (index * 0.1);
        heart.style.transform = `translateY(${scrollY * speed}px)`;
    });
});

// ==================== SCROLL ANIMATIONS ====================

const scrollElements = document.querySelectorAll('.reason-card, .gallery-item');

const elementInView = (el, dividend = 1.25) => {
    const elementTop = el.getBoundingClientRect().top;
    return (
        elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
    );
};

const elementOutofView = (el) => {
    const elementTop = el.getBoundingClientRect().top;
    return elementTop > (window.innerHeight || document.documentElement.clientHeight);
};

const displayScrollElement = (element) => {
    element.classList.add('in-view');
};

const hideScrollElement = (element) => {
    element.classList.remove('in-view');
};

const handleScrollAnimation = () => {
    scrollElements.forEach((element) => {
        if (elementInView(element, 1.25)) {
            displayScrollElement(element);
        } else if (elementOutofView(element)) {
            hideScrollElement(element);
        }
    });
};

window.addEventListener('scroll', () => {
    handleScrollAnimation();
});

// ==================== HEART CLICK ANIMATION ====================

document.addEventListener('click', (e) => {
    // Only create hearts on non-input clicks
    if (e.target.tagName !== 'INPUT' && e.target.className !== 'unlock-btn') {
        createFloatingHeart(e.clientX, e.clientY);
    }
});

function createFloatingHeart(x, y) {
    const hearts = ['❤️', '💕', '💖', '💗', '💝'];
    const heart = document.createElement('div');
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.position = 'fixed';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = Math.random() * 20 + 20 + 'px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '999';
    heart.style.animation = 'float-away 1.5s ease-out forwards';
    heart.style.opacity = '1';
    
    document.body.appendChild(heart);
    
    setTimeout(() => heart.remove(), 1500);
}

// ==================== PAGE LOAD ====================

window.addEventListener('load', () => {
    // Initialize AOS-like scroll reveals
    handleScrollAnimation();
});

// ==================== RESPONSIVE ADJUSTMENTS ====================

function handleResize() {
    // Adjust animations based on screen size if needed
    if (window.innerWidth < 768) {
        document.body.style.fontSize = '14px';
    }
}

window.addEventListener('resize', handleResize);
handleResize();

// ==================== ADD FLOATING HEART ANIMATION ====================

const floatAwayStyle = document.createElement('style');
floatAwayStyle.textContent = `
    @keyframes float-away {
        0% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-100px) scale(0.5);
        }
    }
    
    .reason-card.in-view,
    .gallery-item.in-view {
        animation: slide-in 0.6s ease-out forwards;
    }
    
    @keyframes slide-in {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(floatAwayStyle);

// ==================== PREVENT DOUBLE UNLOCK ====================

let isUnlocked = false;

const originalUnlock = unlockWebsite;
unlockWebsite = function() {
    if (!isUnlocked) {
        isUnlocked = true;
        originalUnlock();
    }
};

// ==================== DISABLE RIGHT CLICK ON LOCK SCREEN ====================

document.addEventListener('contextmenu', (e) => {
    if (!lockScreen.classList.contains('hidden')) {
        e.preventDefault();
    }
});

console.log('%c❤️ Welcome to Areej\'s Love Story ❤️', 'color: #DC143C; font-size: 18px; font-weight: bold;');
console.log('%cPassword: gigi', 'color: #FF1493; font-size: 14px;');
