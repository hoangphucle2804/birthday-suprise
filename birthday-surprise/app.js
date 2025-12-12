/* ==========================================
   Birthday Surprise App - JavaScript
   ========================================== */

// Flower image paths - realistic flower images
const flowerImages = [
    'images/flower_rose_pink.png',
    'images/flower_white_peony.png',
    'images/flower_white_daisy.png',
    'images/flower_purple_tulip.png',
    'images/flower_pink_tulip.png',
];

// Fallback emojis if images don't load
const flowerEmojis = ['🌹', '🌷', '🌸', '💐', '🌺', '🌻', '🏵️', '💮', '🪷', '🌼', '🪻'];

// App state
let flowerInterval;
let flowerCount = 0;
const maxFlowers = 300; // LOTS of flowers for very dense effect

// Password
const CORRECT_PASSWORD = '15122025';

// Password Screen Elements
const passwordScreen = document.getElementById('password-screen');
const passwordInput = document.getElementById('password-input');
const unlockBtn = document.getElementById('unlock-btn');
const togglePasswordBtn = document.getElementById('toggle-password');
const passwordError = document.getElementById('password-error');

// DOM Elements
const flowerContainer = document.getElementById('flower-container');
const flowersDiv = document.getElementById('flowers');
const transitionMessage = document.getElementById('transition-message');
const memorySlideshow = document.getElementById('memory-slideshow');
const startJourneyBtn = document.getElementById('start-journey-btn');
const floatingHeartsDiv = document.getElementById('floating-hearts');

// Love Modal Elements
const loveModal = document.getElementById('love-modal');
const loveModalTitle = document.getElementById('love-modal-title');
const loveModalMessage = document.getElementById('love-modal-message');
const loveModalClose = document.querySelector('.love-modal-close');
const loveModalOverlay = document.querySelector('.love-modal-overlay');

// Love Messages for each month - Poetic style
const loveMessages = {
    1: "Năm mới mở trang đầu, anh chỉ mong dòng chữ quen thuộc nhất vẫn là tên em. Có em, mọi khởi đầu đều dịu.",
    2: "Tháng của những trái tim, nhưng với anh, em là mùa yêu duy nhất. Anh thương em như thương một điều không thể thiếu.",
    3: "Em bước vào ngày anh như một vệt nắng nhẹ. Không ồn ào, nhưng đủ làm lòng anh sáng lên.",
    4: "Có những ngày anh mỏi, thế giới thì vội. Chỉ cần em gọi một câu, bình yên đã kịp ghé về.",
    5: "Anh thích nhìn em cố gắng, như cây vẫn lặng lẽ lớn trong gió. Thương em, và tự hào về em, nhiều hơn anh nói ra.",
    6: "Nửa năm trôi qua, mình vẫn chọn nắm tay nhau giữa ngổn ngang. Cảm ơn em vì đã ở lại, rất dịu dàng mà rất kiên.",
    7: "Tháng này có khi anh vụng về, có khi anh cộc cằn. Em vẫn mềm như nước, đủ ôm lấy những góc cạnh trong anh.",
    8: "Anh biết đôi khi em cũng mệt, cũng nặng lòng. Nhưng em vẫn dành cho anh một chỗ ấm, và anh mang ơn điều đó.",
    9: "Em là người anh muốn kể đầu tiên, dù chuyện nhỏ hay to. Vì ở em, anh luôn tìm được một \"đúng chỗ\" để trở về.",
    10: "Anh tin em, như tin trời sẽ sáng sau đêm dài. Tin sự tử tế trong em, và tin tụi mình sẽ đi qua mọi mùa.",
    11: "Cuối năm gần chạm tay, anh nhìn lại và thấy may mắn. May mắn vì giữa thế giới rộng, anh gặp được em.",
    12: "Khép lại một năm, anh chỉ muốn nói: anh vẫn chọn em, thêm một lần nữa, và nhiều lần nữa. Chúc em tuổi mới bình yên, và cho anh được đứng cạnh bình yên ấy."
};

// Track which months have been viewed
const viewedMonths = new Set();

// Final Screen Elements
const nextToFinalBtn = document.getElementById('next-to-final-btn');
const finalScreen = document.getElementById('final-message-screen');
const typewriterText = document.getElementById('typewriter-text');
const finalHearts = document.getElementById('final-hearts');
const nextToCandleBtn = document.getElementById('next-to-candle-btn');

// Candle Screen Elements
const candleScreen = document.getElementById('candle-screen');
const flame = document.getElementById('flame');
const candleGlow = document.getElementById('candle-glow');
const afterBlowMessage = document.getElementById('after-blow-message');

// Final Birthday Message - Typewriter text
const finalBirthdayMessage = `Chúc mừng sinh nhật em, tuổi 23.

Anh không chỉ chúc em thêm một tuổi mới, mà chúc em có thêm nhiều ngày bình yên, nhiều đêm ngủ ngon, nhiều nụ cười "thật lòng" và ít đi những mệt mỏi mà em hay giấu.

Anh mong em luôn giữ được sự dịu dàng và mạnh mẽ của riêng em, vẫn rực rỡ theo cách rất em, không cần cố gắng giống bất kỳ ai.

Tuổi 23 của em, hãy được sống đúng với điều em muốn, được yêu thương đủ đầy, và được tin tưởng vào chính mình nhiều hơn.

Cảm ơn em vì đã bước vào cuộc đời anh, làm những ngày bình thường cũng trở nên đáng nhớ.

Nếu có một điều anh chắc chắn, thì đó là: anh sẽ luôn ở đây, thương em tử tế, lắng nghe em nghiêm túc, và nắm tay em đi qua từng giai đoạn.

Sinh nhật vui vẻ, cô gái của anh.

Anh yêu em. 💕`;

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Hide flower container initially (password screen is showing)
    flowerContainer.classList.remove('active');

    // Setup password event listeners
    setupPasswordListeners();

    // Create floating hearts background
    createFloatingHearts();

    // Setup event listeners
    setupEventListeners();
}

/* ==========================================
   Password Lock Functions
   ========================================== */

function setupPasswordListeners() {
    // Unlock button click
    if (unlockBtn) {
        unlockBtn.addEventListener('click', attemptUnlock);
    }

    // Enter key to unlock
    if (passwordInput) {
        passwordInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                attemptUnlock();
            }
        });

        // Focus the input
        passwordInput.focus();
    }

    // Toggle password visibility
    if (togglePasswordBtn) {
        togglePasswordBtn.addEventListener('click', togglePasswordVisibility);
    }
}

function attemptUnlock() {
    const enteredPassword = passwordInput.value.trim();

    if (enteredPassword === CORRECT_PASSWORD) {
        // Correct password - unlock!
        unlockApp();
    } else {
        // Wrong password - show error
        showPasswordError();
    }
}

function unlockApp() {
    // Hide password screen
    passwordScreen.classList.remove('active');

    // Show flower container
    setTimeout(() => {
        flowerContainer.classList.add('active');

        // Auto transition after delay
        setTimeout(() => {
            transitionToMessage();
        }, 10000); // Show flowers for 10 seconds
    }, 800);
}

// Encouraging error messages
const errorMessages = [
    "Cố gắng lên emiu của anh! 💪",
    "Em đã sắp được rồi nè! 🌟",
    "Wow, đã rất gần rồi! ✨",
    "Chỉ còn kém một chút thôi! 💕",
    "Thử lại nhé, anh tin em! 💖",
    "Emiu nghĩ lại xem nào! 🤔",
    "Sắp đúng rồi đó! 🎯",
    "Đừng bỏ cuộc, gần lắm rồi! 🌈"
];
let errorIndex = 0;

function showPasswordError() {
    // Show random encouraging message
    passwordError.textContent = errorMessages[errorIndex % errorMessages.length];
    errorIndex++;

    passwordError.classList.remove('hidden');

    // Shake the input
    passwordInput.style.animation = 'shake 0.5s ease';

    // Clear after animation
    setTimeout(() => {
        passwordInput.style.animation = '';
    }, 500);

    // Clear input
    passwordInput.value = '';
    passwordInput.focus();
}

function togglePasswordVisibility() {
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        togglePasswordBtn.textContent = '🙈';
    } else {
        passwordInput.type = 'password';
        togglePasswordBtn.textContent = '👁️';
    }
}

/* ==========================================
   Flower Animation Functions
   ========================================== */

function startFlowerAnimation() {
    // Initial burst of flowers - LOTS of flowers immediately to fill screen
    for (let i = 0; i < 100; i++) {
        setTimeout(() => createFlower(), i * 30); // Very fast initial generation
    }

    // Continue generating until screen is full
    flowerInterval = setInterval(() => {
        if (flowerCount < maxFlowers) {
            createFlower();
            createFlower();
            createFlower(); // Create 3 at a time
        } else {
            // Screen is full, slow down generation
            clearInterval(flowerInterval);
            // Occasional new flowers for variety
            flowerInterval = setInterval(() => {
                if (flowerCount < maxFlowers + 20) {
                    createFlower();
                }
            }, 500);
        }
    }, 80);
}



function createFlower() {
    const flower = document.createElement('div');
    flower.className = 'flower';

    // Use emoji directly - no background needed!
    const emoji = flowerEmojis[Math.floor(Math.random() * flowerEmojis.length)];
    flower.textContent = emoji;

    // Random position anywhere on screen
    flower.style.left = Math.random() * 95 + '%';
    flower.style.top = Math.random() * 95 + '%';

    // Random size class
    const sizeClasses = ['tiny', 'small', 'medium', 'large', 'extra-large', 'huge'];
    const sizeClass = sizeClasses[Math.floor(Math.random() * sizeClasses.length)];
    flower.classList.add(sizeClass);

    // Random bloom speed
    const bloomSpeeds = ['bloom-fast', 'bloom-medium', 'bloom-slow'];
    const bloomSpeed = bloomSpeeds[Math.floor(Math.random() * bloomSpeeds.length)];
    flower.classList.add(bloomSpeed);

    // Random animation delay for staggered blooming effect
    flower.style.animationDelay = Math.random() * 2 + 's';

    // Random slight rotation for variety
    flower.style.transform = `rotate(${Math.random() * 30 - 15}deg)`;

    flowersDiv.appendChild(flower);
    flowerCount++;

    // After bloom animation, add gentle pulse class
    const bloomDuration = bloomSpeed === 'bloom-fast' ? 1500 : bloomSpeed === 'bloom-medium' ? 2500 : 4000;
    setTimeout(() => {
        flower.classList.add('bloomed');
    }, bloomDuration + (parseFloat(flower.style.animationDelay) * 1000));

    // DON'T remove flowers - let them fill the screen!
    // Only remove if we reach max and need space for new ones
    if (flowerCount > maxFlowers) {
        const oldFlowers = flowersDiv.querySelectorAll('.flower.bloomed');
        if (oldFlowers.length > 10) {
            oldFlowers[0].remove();
            flowerCount--;
        }
    }
}




function stopFlowerAnimation() {
    clearInterval(flowerInterval);
}

/* ==========================================
   Transition Functions
   ========================================== */

function transitionToMessage() {
    stopFlowerAnimation();

    // Fade out flower container
    flowerContainer.classList.remove('active');

    // Show transition message
    setTimeout(() => {
        transitionMessage.classList.add('active');
        transitionMessage.classList.remove('hidden');
    }, 1000);
}

function transitionToSlideshow() {
    // Fade out transition message
    transitionMessage.classList.remove('active');

    // Show memory slideshow
    setTimeout(() => {
        memorySlideshow.classList.add('active');
        memorySlideshow.classList.remove('hidden');
        initializeSlideshow();
    }, 1500);
}

/* ==========================================
   Slideshow Functions
   ========================================== */

function initializeSlideshow() {
    const container = document.querySelector('.slideshow-container');
    const track = document.getElementById('memory-track');

    if (!container || !track) return;

    // Setup drag scrolling
    setupDragScroll(container);

    // Setup navigation arrows
    setupCarouselArrows(container);

    // Add click listeners to memory cards
    setupMemoryCardListeners();
}

// Setup carousel arrow navigation
function setupCarouselArrows(container) {
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');

    // Scroll amount = card width + gap
    const scrollAmount = 350; // 320px card + 30px gap approximately

    if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            container.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            container.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });
    }
}

// Setup drag scroll for the slideshow container
function setupDragScroll(container) {
    let isDown = false;
    let startX;
    let scrollLeft;

    container.addEventListener('mousedown', (e) => {
        isDown = true;
        container.classList.add('active');
        startX = e.pageX - container.offsetLeft;
        scrollLeft = container.scrollLeft;
    });

    container.addEventListener('mouseleave', () => {
        isDown = false;
        container.classList.remove('active');
    });

    container.addEventListener('mouseup', () => {
        isDown = false;
        container.classList.remove('active');
    });

    container.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - container.offsetLeft;
        const walk = (x - startX) * 2; // Scroll speed multiplier
        container.scrollLeft = scrollLeft - walk;
    });

    // Touch support for mobile
    container.addEventListener('touchstart', (e) => {
        isDown = true;
        startX = e.touches[0].pageX - container.offsetLeft;
        scrollLeft = container.scrollLeft;
    }, { passive: true });

    container.addEventListener('touchend', () => {
        isDown = false;
    });

    container.addEventListener('touchmove', (e) => {
        if (!isDown) return;
        const x = e.touches[0].pageX - container.offsetLeft;
        const walk = (x - startX) * 2;
        container.scrollLeft = scrollLeft - walk;
    }, { passive: true });
}

// Setup click listeners for memory cards
function setupMemoryCardListeners() {
    const allCards = document.querySelectorAll('.memory-card');

    allCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Don't trigger click if user was dragging
            if (e.target.closest('.slideshow-container')?.classList.contains('active')) {
                return;
            }

            e.stopPropagation();
            const month = card.getAttribute('data-month');
            if (month) {
                showLoveModal(parseInt(month));
            }
        });
    });
}

// Show love message modal
function showLoveModal(month) {
    if (!loveModal || !loveModalTitle || !loveModalMessage) return;

    loveModalTitle.textContent = `Tháng ${month}`;
    loveModalMessage.textContent = loveMessages[month] || '';

    loveModal.classList.add('active');
    loveModal.classList.remove('hidden');

    // Track that this month has been viewed
    viewedMonths.add(month);

    // Check if all 12 months have been viewed
    if (viewedMonths.size >= 12 && nextToFinalBtn) {
        // Show the "Tiếp tục" button
        nextToFinalBtn.classList.add('visible');
        nextToFinalBtn.classList.remove('hidden');
    }

    // Add closing event listeners
    if (loveModalClose) {
        loveModalClose.onclick = closeLoveModal;
    }
    if (loveModalOverlay) {
        loveModalOverlay.onclick = closeLoveModal;
    }

    // Close on Escape key
    document.addEventListener('keydown', handleEscapeKey);
}

// Close love message modal
function closeLoveModal() {
    if (!loveModal) return;

    loveModal.classList.remove('active');
    loveModal.classList.add('hidden');

    // Remove escape key listener
    document.removeEventListener('keydown', handleEscapeKey);
}

// Handle Escape key press
function handleEscapeKey(e) {
    if (e.key === 'Escape') {
        closeLoveModal();
    }
}

// Function to add custom images (can be called externally)
function addMemoryImage(imageUrl, caption = '') {
    const track = document.getElementById('memory-track');

    const card = document.createElement('div');
    card.className = 'memory-card';

    const img = document.createElement('img');
    img.src = imageUrl;
    img.alt = caption;
    img.onerror = () => {
        // If image fails to load, show placeholder
        card.innerHTML = `
            <div class="placeholder-content">
                <span class="placeholder-icon">🖼️</span>
                <p>${caption || 'Ảnh không tải được'}</p>
            </div>
        `;
        card.classList.add('placeholder');
    };

    card.appendChild(img);

    // Insert before placeholder cards
    const firstPlaceholder = track.querySelector('.placeholder');
    if (firstPlaceholder) {
        track.insertBefore(card, firstPlaceholder);
    } else {
        track.appendChild(card);
    }
}

// Function to remove all placeholder cards
function removePlaceholders() {
    const placeholders = document.querySelectorAll('.memory-card.placeholder');
    placeholders.forEach(placeholder => placeholder.remove());
}

/* ==========================================
   Floating Hearts Background
   ========================================== */

function createFloatingHearts() {
    const hearts = ['❤️', '💕', '💖', '💗', '💝', '💓', '💞'];

    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            createHeart(hearts);
        }, i * 500);
    }

    // Continuous heart generation
    setInterval(() => {
        createHeart(hearts);
    }, 2000);
}

function createHeart(hearts) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (0.8 + Math.random() * 1) + 'rem';
    heart.style.animationDuration = (15 + Math.random() * 10) + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';

    floatingHeartsDiv.appendChild(heart);

    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, 25000);
}

/* ==========================================
   Event Listeners
   ========================================== */

function setupEventListeners() {
    // Start journey button
    startJourneyBtn.addEventListener('click', () => {
        transitionToSlideshow();
    });

    // Next to final button
    if (nextToFinalBtn) {
        nextToFinalBtn.addEventListener('click', () => {
            transitionToFinalScreen();
        });
    }

    // Click on flower container to skip to message
    flowerContainer.addEventListener('click', () => {
        transitionToMessage();
    });

    // Next to candle button
    if (nextToCandleBtn) {
        nextToCandleBtn.addEventListener('click', () => {
            transitionToCandleScreen();
        });
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            if (flowerContainer.classList.contains('active')) {
                transitionToMessage();
            } else if (transitionMessage.classList.contains('active')) {
                transitionToSlideshow();
            }
        }
    });
}

/* ==========================================
   Final Screen & Typewriter Functions
   ========================================== */

function transitionToFinalScreen() {
    // Hide slideshow
    memorySlideshow.classList.remove('active');
    memorySlideshow.classList.add('hidden');

    // Hide next button
    if (nextToFinalBtn) {
        nextToFinalBtn.classList.remove('visible');
        nextToFinalBtn.classList.add('hidden');
    }

    // Show final screen
    setTimeout(() => {
        finalScreen.classList.add('active');
        finalScreen.classList.remove('hidden');

        // Start typewriter effect
        setTimeout(() => {
            startTypewriter();
        }, 1000);
    }, 500);
}

// Typewriter effect
let typewriterIndex = 0;
let typewriterTimer = null;

function startTypewriter() {
    if (!typewriterText) return;

    typewriterText.textContent = '';
    typewriterIndex = 0;

    typewriterTimer = setInterval(() => {
        if (typewriterIndex < finalBirthdayMessage.length) {
            typewriterText.textContent += finalBirthdayMessage.charAt(typewriterIndex);
            typewriterIndex++;

            // Scroll to keep cursor visible
            typewriterText.scrollIntoView({ behavior: 'smooth', block: 'end' });
        } else {
            // Typewriter finished
            clearInterval(typewriterTimer);

            // Hide cursor
            const cursor = document.querySelector('.cursor');
            if (cursor) {
                cursor.style.display = 'none';
            }

            // Show final hearts
            setTimeout(() => {
                if (finalHearts) {
                    finalHearts.classList.add('visible');
                    finalHearts.classList.remove('hidden');
                }

                // Show next to candle button after hearts
                setTimeout(() => {
                    if (nextToCandleBtn) {
                        nextToCandleBtn.classList.add('visible');
                        nextToCandleBtn.classList.remove('hidden');
                    }
                }, 1000);
            }, 500);
        }
    }, 50); // Speed: 50ms per character
}

/* ==========================================
   Candle Blowing Screen Functions
   ========================================== */

function transitionToCandleScreen() {
    // Hide final screen
    if (finalScreen) {
        finalScreen.classList.remove('active');
        finalScreen.classList.add('hidden');
    }

    // Hide next to candle button
    if (nextToCandleBtn) {
        nextToCandleBtn.classList.remove('visible');
        nextToCandleBtn.classList.add('hidden');
    }

    // Show candle screen
    setTimeout(() => {
        if (candleScreen) {
            candleScreen.classList.add('active');
            candleScreen.classList.remove('hidden');

            // Setup candle blow interaction
            setupCandleBlowInteraction();
        }
    }, 500);
}

// Candle blow interaction - hold mouse and drag over flame
let isBlowing = false;
let blowProgress = 0;
const blowThreshold = 30; // How many times needs to move over flame

function setupCandleBlowInteraction() {
    const flameContainer = document.getElementById('flame-container');

    if (!flameContainer) return;

    // Mouse down - start blowing
    document.addEventListener('mousedown', (e) => {
        isBlowing = true;
    });

    // Mouse up - stop blowing
    document.addEventListener('mouseup', () => {
        isBlowing = false;
    });

    // Mouse move while holding - check if over flame
    document.addEventListener('mousemove', (e) => {
        if (!isBlowing || !flame) return;

        const flameRect = flameContainer.getBoundingClientRect();
        const mouseX = e.clientX;
        const mouseY = e.clientY;

        // Check if mouse is over flame area (with some padding)
        const padding = 30;
        if (mouseX >= flameRect.left - padding &&
            mouseX <= flameRect.right + padding &&
            mouseY >= flameRect.top - padding &&
            mouseY <= flameRect.bottom + padding) {

            blowProgress++;

            // Flame flickers more as blowing progresses
            if (blowProgress > blowThreshold * 0.5) {
                flame.style.opacity = 0.5 + Math.random() * 0.5;
            }

            // Blow out when threshold reached
            if (blowProgress >= blowThreshold) {
                blowOutCandle();
            }
        }
    });

    // Touch support
    document.addEventListener('touchstart', () => {
        isBlowing = true;
    }, { passive: true });

    document.addEventListener('touchend', () => {
        isBlowing = false;
    });

    document.addEventListener('touchmove', (e) => {
        if (!isBlowing || !flame) return;

        const touch = e.touches[0];
        const flameRect = flameContainer.getBoundingClientRect();

        const padding = 30;
        if (touch.clientX >= flameRect.left - padding &&
            touch.clientX <= flameRect.right + padding &&
            touch.clientY >= flameRect.top - padding &&
            touch.clientY <= flameRect.bottom + padding) {

            blowProgress++;

            if (blowProgress > blowThreshold * 0.5) {
                flame.style.opacity = 0.5 + Math.random() * 0.5;
            }

            if (blowProgress >= blowThreshold) {
                blowOutCandle();
            }
        }
    }, { passive: true });
}

function blowOutCandle() {
    if (!flame || !candleGlow) return;

    // Add blown out animation
    flame.classList.add('blown-out');
    candleGlow.classList.add('blown-out');

    // Darken the cake
    const cakeImage = document.querySelector('.cake-image');
    if (cakeImage) {
        cakeImage.style.filter = 'brightness(0.4)';
    }

    // Show celebration message after a delay
    setTimeout(() => {
        if (afterBlowMessage) {
            afterBlowMessage.classList.add('visible');
            afterBlowMessage.classList.remove('hidden');
        }

        // Brighten up slightly
        if (cakeImage) {
            cakeImage.style.filter = 'brightness(0.7)';
        }
    }, 1000);
}

/* ==========================================
   Configuration Functions (for customization)
   ========================================== */

// Function to update the birthday message
function updateBirthdayMessage(name, date) {
    const titleEl = document.querySelector('.birthday-title');
    const dateEl = document.querySelector('.birthday-date');

    if (name) {
        titleEl.textContent = `🎂 Happy Birthday ${name}! 🎂`;
    }
    if (date) {
        dateEl.textContent = date;
    }
}

// Function to update the love message
function updateLoveMessage(message) {
    const loveEl = document.querySelector('.love-message');
    if (message) {
        loveEl.textContent = message;
    }
}

// Function to set custom images
function setMemoryImages(imageUrls) {
    removePlaceholders();
    imageUrls.forEach(url => {
        if (typeof url === 'string') {
            addMemoryImage(url);
        } else if (url.src && url.caption) {
            addMemoryImage(url.src, url.caption);
        }
    });
}

// Export functions for external use
window.BirthdaySurprise = {
    addMemoryImage,
    removePlaceholders,
    setMemoryImages,
    updateBirthdayMessage,
    updateLoveMessage,
    transitionToMessage,
    transitionToSlideshow
};

console.log('🎂 Birthday Surprise App Loaded! 🎂');
console.log('Tip: Use window.BirthdaySurprise.setMemoryImages([...urls]) to add your photos!');
