// Loading Screen
window.addEventListener('load', function() {
    setTimeout(function() {
        const loadingScreen = document.querySelector('.loading-screen');
        loadingScreen.style.opacity = '0';
        setTimeout(function() {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 2000);
});

// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', function() {
    const fadeElements = document.querySelectorAll('.character-card, .episode-card, .gallery-item, .game-card');
    fadeElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
});

// Interactive Character Cards
document.querySelectorAll('.character-card').forEach(card => {
    card.addEventListener('click', function() {
        // Add a fun animation when clicked
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = 'bounce 0.5s ease';
        }, 10);
        
        // Create sparkle effect
        createSparkles(this);
    });
});

// Play Episode 2 Video
function playEpisode2() {
    const modal = document.createElement('div');
    modal.className = 'video-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal">&times;</span>
            <h2>Episode 2: Magic Mystery</h2>
            <div class="video-player">
                <video width="100%" controls autoplay>
                    <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4">
                    <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.webm" type="video/webm">
                    Your browser does not support the video tag.
                </video>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal
    modal.querySelector('.close-modal').addEventListener('click', function() {
        const video = modal.querySelector('video');
        video.pause();
        modal.remove();
    });
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            const video = modal.querySelector('video');
            video.pause();
            modal.remove();
        }
    });
}

// Interactive Episode Cards (for other episodes)
document.querySelectorAll('.watch-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        
        // Check if this is Episode 2
        const episodeCard = this.closest('.episode-card');
        const episodeTitle = episodeCard.querySelector('h3').textContent;
        
        if (episodeTitle.includes('Episode 2')) {
            playEpisode2();
            return;
        }
        
        // Simulate video player popup for other episodes
        const modal = document.createElement('div');
        modal.className = 'video-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <h2>${episodeTitle}</h2>
                <div class="video-player">
                    <div class="play-icon">▶️</div>
                    <p>Video player would go here!</p>
                    <p>This is a demo - in a real website, this would play the actual episode.</p>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Close modal
        modal.querySelector('.close-modal').addEventListener('click', function() {
            modal.remove();
        });
        
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.remove();
            }
        });
    });
});

// Interactive Gallery
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        const title = this.querySelector('h3').textContent;
        const description = this.querySelector('p').textContent;
        
        // Create lightbox
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <span class="close-lightbox">&times;</span>
                <div class="lightbox-image">${this.querySelector('.gallery-image').innerHTML}</div>
                <h2>${title}</h2>
                <p>${description}</p>
            </div>
        `;
        
        document.body.appendChild(lightbox);
        
        // Close lightbox
        lightbox.querySelector('.close-lightbox').addEventListener('click', function() {
            lightbox.remove();
        });
        
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                lightbox.remove();
            }
        });
    });
});

// Interactive Game Cards
document.querySelectorAll('.play-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        
        const gameCard = this.closest('.game-card');
        const gameTitle = gameCard.querySelector('h3').textContent;
        
        // Create game modal
        const gameModal = document.createElement('div');
        gameModal.className = 'game-modal';
        gameModal.innerHTML = `
            <div class="game-modal-content">
                <span class="close-game-modal">&times;</span>
                <h2>${gameTitle}</h2>
                <div class="game-area">
                    <div class="game-demo">
                        <div class="game-character">🎮</div>
                        <p>Game demo would load here!</p>
                        <p>This is where the actual game would be played.</p>
                        <div class="game-controls">
                            <button class="game-control-btn">⬅️</button>
                            <button class="game-control-btn">⬆️</button>
                            <button class="game-control-btn">⬇️</button>
                            <button class="game-control-btn">➡️</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(gameModal);
        
        // Close game modal
        gameModal.querySelector('.close-game-modal').addEventListener('click', function() {
            gameModal.remove();
        });
        
        gameModal.addEventListener('click', function(e) {
            if (e.target === gameModal) {
                gameModal.remove();
            }
        });
        
        // Add game controls interaction
        gameModal.querySelectorAll('.game-control-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const character = gameModal.querySelector('.game-character');
                character.style.animation = 'bounce 0.3s ease';
                setTimeout(() => {
                    character.style.animation = '';
                }, 300);
            });
        });
    });
});

// Newsletter Form
document.querySelector('.newsletter-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = this.querySelector('input[type="email"]').value;
    const btn = this.querySelector('.subscribe-btn');
    const originalText = btn.textContent;
    
    // Show loading state
    btn.textContent = 'Subscribing...';
    btn.disabled = true;
    
    // Simulate API call
    setTimeout(function() {
        btn.textContent = '✅ Subscribed!';
        btn.style.background = 'linear-gradient(45deg, #4ecdc4, #44a08d)';
        
        // Reset form
        document.querySelector('.newsletter-form input').value = '';
        
        // Show success message
        const successMsg = document.createElement('div');
        successMsg.className = 'success-message';
        successMsg.textContent = `Welcome to Cartoon Universe! Check ${email} for confirmation.`;
        successMsg.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(45deg, #4ecdc4, #44a08d);
            color: white;
            padding: 15px 25px;
            border-radius: 25px;
            box-shadow: 0 10px 30px rgba(78, 205, 196, 0.3);
            z-index: 10000;
            animation: slideInRight 0.5s ease;
        `;
        
        document.body.appendChild(successMsg);
        
        // Remove success message after 5 seconds
        setTimeout(function() {
            successMsg.style.animation = 'slideOutRight 0.5s ease';
            setTimeout(function() {
                successMsg.remove();
            }, 500);
        }, 5000);
        
        // Reset button
        setTimeout(function() {
            btn.textContent = originalText;
            btn.style.background = '';
            btn.disabled = false;
        }, 2000);
    }, 1500);
});

// Social Links Animation
document.querySelectorAll('.social-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Create ripple effect
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Floating Characters Animation
function animateFloatingCharacters() {
    const characters = document.querySelectorAll('.floating-character');
    
    characters.forEach((character, index) => {
        setInterval(() => {
            const randomX = Math.random() * 20 - 10;
            const randomY = Math.random() * 20 - 10;
            const randomRotate = Math.random() * 20 - 10;
            
            character.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${randomRotate}deg)`;
        }, 3000 + (index * 1000));
    });
}

// Create Sparkles Effect
function createSparkles(element) {
    const rect = element.getBoundingClientRect();
    const sparkles = 8;
    
    for (let i = 0; i < sparkles; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.innerHTML = '✨';
        sparkle.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            font-size: 1.5rem;
            pointer-events: none;
            z-index: 10000;
            animation: sparkleFloat 1s ease-out forwards;
            animation-delay: ${i * 0.1}s;
        `;
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    }
}

// Parallax Effect for Hero Section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero-section');
    const floatingCharacters = document.querySelectorAll('.floating-character');
    
    if (heroSection) {
        heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
    
    floatingCharacters.forEach((character, index) => {
        const speed = 0.2 + (index * 0.1);
        character.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Dynamic Background Animation
function createBackgroundAnimation() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'];
    let colorIndex = 0;
    
    setInterval(() => {
        colorIndex = (colorIndex + 1) % colors.length;
        document.body.style.background = `linear-gradient(135deg, ${colors[colorIndex]} 0%, ${colors[(colorIndex + 1) % colors.length]} 100%)`;
    }, 5000);
}

// Add CSS for new animations
const additionalCSS = `
    @keyframes sparkleFloat {
        0% {
            transform: translate(-50%, -50%) scale(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translate(calc(-50% + ${Math.random() * 100 - 50}px), calc(-50% - 100px)) scale(1) rotate(360deg);
            opacity: 0;
        }
    }
    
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
    
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .video-modal,
    .lightbox,
    .game-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    }
    
    .modal-content,
    .lightbox-content,
    .game-modal-content {
        background: white;
        border-radius: 20px;
        padding: 2rem;
        max-width: 600px;
        width: 90%;
        position: relative;
        animation: slideIn 0.3s ease;
    }
    
    .close-modal,
    .close-lightbox,
    .close-game-modal {
        position: absolute;
        top: 1rem;
        right: 1rem;
        font-size: 2rem;
        cursor: pointer;
        color: #666;
        transition: color 0.3s ease;
    }
    
    .close-modal:hover,
    .close-lightbox:hover,
    .close-game-modal:hover {
        color: #ff6b6b;
    }
    
    .video-player {
        background: #000;
        border-radius: 15px;
        overflow: hidden;
        margin: 1rem 0;
    }
    
    .video-player video {
        width: 100%;
        height: auto;
        max-height: 400px;
        border-radius: 15px;
    }
    
    .lightbox-image,
    .game-demo {
        background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
        border-radius: 15px;
        padding: 3rem;
        text-align: center;
        color: white;
        margin: 1rem 0;
    }
    
    .play-icon {
        font-size: 4rem;
        margin-bottom: 1rem;
        animation: pulse 2s infinite;
    }
    
    .game-controls {
        display: flex;
        justify-content: center;
        gap: 1rem;
        margin-top: 2rem;
    }
    
    .game-control-btn {
        background: white;
        color: #ff6b6b;
        border: none;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        font-size: 1.5rem;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .game-control-btn:hover {
        transform: scale(1.1);
        background: #ff6b6b;
        color: white;
    }
    
    .game-character {
        font-size: 4rem;
        margin-bottom: 1rem;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;

// Add additional CSS to the page
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalCSS;
document.head.appendChild(styleSheet);

// Interactive Background Effects
document.addEventListener('mousemove', function(e) {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    // Move background elements based on mouse position
    const bgElements = document.querySelectorAll('.floating-bg-element');
    bgElements.forEach((element, index) => {
        const speed = 0.5 + (index * 0.1);
        const xOffset = (x - 0.5) * speed * 50;
        const yOffset = (y - 0.5) * speed * 50;
        
        element.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
    });
    
    // Update gradient based on mouse position
    document.body.style.background = `
        radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255, 107, 107, 0.4) 0%, transparent 50%),
        radial-gradient(circle at ${(1-x) * 100}% ${(1-y) * 100}%, rgba(78, 205, 196, 0.4) 0%, transparent 50%),
        radial-gradient(circle at ${x * 100}% ${(1-y) * 100}%, rgba(255, 193, 7, 0.3) 0%, transparent 50%),
        linear-gradient(135deg, #667eea 0%, #764ba2 100%)
    `;
});

// Create particle effects on click
document.addEventListener('click', function(e) {
    if (e.target.closest('.loading-screen') || e.target.closest('.modal-content') || e.target.closest('.lightbox-content') || e.target.closest('.game-modal-content')) {
        return;
    }
    
    createClickParticles(e.clientX, e.clientY);
});

function createClickParticles(x, y) {
    const particles = 8;
    const colors = ['#ff6b6b', '#4ecdc4', '#feca57', '#ff9ff3', '#48dbfb'];
    
    for (let i = 0; i < particles; i++) {
        const particle = document.createElement('div');
        particle.className = 'click-particle';
        particle.innerHTML = ['⭐', '✨', '🌟', '💫', '🎨'][Math.floor(Math.random() * 5)];
        particle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            font-size: ${Math.random() * 1.5 + 0.5}rem;
            color: ${colors[Math.floor(Math.random() * colors.length)]};
            pointer-events: none;
            z-index: 9999;
            animation: particleBurst 1s ease-out forwards;
        `;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
}

// Add particle animation CSS
const particleCSS = `
    @keyframes particleBurst {
        0% {
            transform: translate(-50%, -50%) scale(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translate(calc(-50% + ${Math.random() * 200 - 100}px), calc(-50% - ${Math.random() * 100 + 50}px)) scale(1) rotate(${Math.random() * 360}deg);
            opacity: 0;
        }
    }
`;

const particleStyleSheet = document.createElement('style');
particleStyleSheet.textContent = particleCSS;
document.head.appendChild(particleStyleSheet);

// Initialize animations
document.addEventListener('DOMContentLoaded', function() {
    animateFloatingCharacters();
    createBackgroundAnimation();
    
    // Add random twinkling to stars
    setInterval(() => {
        const stars = document.querySelectorAll('.bg-star');
        const randomStar = stars[Math.floor(Math.random() * stars.length)];
        randomStar.style.animation = 'none';
        setTimeout(() => {
            randomStar.style.animation = 'twinkle 0.5s ease';
        }, 10);
    }, 2000);
});

// Add twinkle animation
const twinkleCSS = `
    @keyframes twinkle {
        0%, 100% { 
            transform: scale(1);
            opacity: 0.3;
        }
        50% { 
            transform: scale(1.5);
            opacity: 1;
        }
    }
`;

const twinkleStyleSheet = document.createElement('style');
twinkleStyleSheet.textContent = twinkleCSS;
document.head.appendChild(twinkleStyleSheet);

// Easter Egg: Konami Code
let konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', function(e) {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            activateEasterEgg();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

function activateEasterEgg() {
    const easterEgg = document.createElement('div');
    easterEgg.innerHTML = `
        <div style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: 4rem; z-index: 10000; animation: bounce 1s infinite;">
            🎉 KONAMI CODE ACTIVATED! 🎉
            <div style="font-size: 2rem; margin-top: 1rem;">You found the secret!</div>
        </div>
    `;
    document.body.appendChild(easterEgg);
    
    setTimeout(() => {
        easterEgg.remove();
    }, 3000);
}

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll events
window.addEventListener('scroll', debounce(function() {
    // Scroll-based animations here
}, 10));