document.addEventListener('DOMContentLoaded', () => {

    // --- Login Logic ---
    const loginBtn = document.getElementById('login-btn');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const loginError = document.getElementById('login-error');
    const loginCard = document.getElementById('login-card');
    const loginSection = document.getElementById('login-section');
    const loadingSection = document.getElementById('loading-section');
    const mainContent = document.getElementById('main-content');

    loginBtn.addEventListener('click', () => {
        const user = usernameInput.value.trim().toLowerCase();
        const pass = passwordInput.value.trim().toLowerCase();

        if (user === 'shivani' && pass === 'pthm') {
            // Success
            loginCard.style.transform = 'scale(0.9)';
        loginCard.style.opacity = '0';
        setTimeout(() => {
            loginSection.classList.remove('active');
            loadingSection.classList.remove('hidden');
            loadingSection.classList.add('active');
            startLoadingSequence();
        }, 500);
    } else {
        // Error
        loginError.classList.remove('hidden');
        loginCard.classList.remove('shake');
        void loginCard.offsetWidth; // Trigger reflow
        loginCard.classList.add('shake');
    }
    });

// --- Loading Sequence ---
const quotes = [
    "Loading memories...",
    "Collecting smiles...",
    "Preparing something special...",
    "Almost there..."
];
const loadingText = document.getElementById('loading-text');
const progressBar = document.getElementById('progress-bar');

function startLoadingSequence() {
    let progress = 0;
    let quoteIndex = 0;

    const quoteInterval = setInterval(() => {
        quoteIndex = (quoteIndex + 1) % quotes.length;
        loadingText.style.opacity = 0;
        setTimeout(() => {
            loadingText.innerText = quotes[quoteIndex];
            loadingText.style.opacity = 1;
        }, 300);
    }, 1200);

    const progressInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 100) progress = 100;
        progressBar.style.width = `${progress}%`;

        if (progress === 100) {
            clearInterval(progressInterval);
            clearInterval(quoteInterval);
            setTimeout(() => {
                loadingSection.classList.remove('active');
                setTimeout(() => {
                    loadingSection.classList.add('hidden');
                    mainContent.classList.remove('hidden');
                    // Fade in main content
                    mainContent.style.opacity = 0;
                    setTimeout(() => {
                        mainContent.style.transition = 'opacity 1s ease';
                        mainContent.style.opacity = 1;
                        initMainFeatures();
                    }, 50);
                }, 1000);
            }, 500);
        }
    }, 300);
}

function initMainFeatures() {
    // --- Scroll Animations ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-scroll');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.hidden-scroll').forEach(el => observer.observe(el));

    // --- Interactive Letter ---
    const envelopeContainer = document.getElementById('envelope-container');
    const envelope = document.querySelector('.envelope');
    let letterOpened = false;

    envelopeContainer.addEventListener('click', () => {
        if (!letterOpened) {
            letterOpened = true;
            envelope.classList.add('open');
            document.querySelector('.click-instruction').style.display = 'none';

            setTimeout(() => {
                new Typed('#typed-letter', {
                    strings: [
                        "I'm not perfect.<br><br>I make mistakes.<br><br>Sometimes I hurt the person I love the most.<br><br>I'm truly sorry.<br><br>Thank you for loving me despite my flaws.<br><br>I promise to keep trying.<br><br>Because you're worth it. ❤️"
                    ],
                    typeSpeed: 40,
                    showCursor: false
                });
            }, 1000);
        }
    });

    // --- Mini Game ---
    const startBtn = document.getElementById('start-game-btn');
    const gameArea = document.getElementById('game-area');
    const scoreDisplay = document.getElementById('score');
    const surpriseSection = document.getElementById('surprise');
    let score = 0;
    let gameActive = false;
    let gameInterval;

    startBtn.addEventListener('click', () => {
        startBtn.style.display = 'none';
        score = 0;
        scoreDisplay.innerText = score;
        gameActive = true;

        gameInterval = setInterval(() => {
            if (!gameActive) return;
            createFallingHeart();
        }, 600);
    });

    function createFallingHeart() {
        const heart = document.createElement('div');
        heart.classList.add('falling-heart');
        heart.innerHTML = '<i class="fa-solid fa-heart"></i>';
        heart.style.left = Math.random() * 90 + '%';

        // Random fall duration between 2s and 4s
        const duration = Math.random() * 2 + 2;
        heart.style.animationDuration = duration + 's';

        heart.addEventListener('click', () => {
            if (!gameActive) return;
            score++;
            scoreDisplay.innerText = score;
            createFloatingText('+1 Love ❤️', heart.getBoundingClientRect().left, heart.getBoundingClientRect().top);
            heart.remove();

            if (score >= 20) {
                endGame();
            }
        });

        gameArea.appendChild(heart);

        setTimeout(() => {
            if (heart.parentElement) heart.remove();
        }, duration * 1000);
    }

    function createFloatingText(text, x, y) {
        const el = document.createElement('div');
        el.innerText = text;
        el.style.position = 'fixed';
        el.style.left = x + 'px';
        el.style.top = y + 'px';
        el.style.color = '#e63946';
        el.style.fontWeight = 'bold';
        el.style.zIndex = '1000';
        el.style.pointerEvents = 'none';
        el.style.transition = 'all 1s ease-out';
        document.body.appendChild(el);

        setTimeout(() => {
            el.style.transform = 'translateY(-50px)';
            el.style.opacity = '0';
        }, 50);

        setTimeout(() => el.remove(), 1050);
    }

    function endGame() {
        gameActive = false;
        clearInterval(gameInterval);
        gameArea.innerHTML = '';
        document.getElementById('game').style.display = 'none';
        surpriseSection.classList.remove('hidden');

        // Scroll to surprise
        surpriseSection.scrollIntoView({ behavior: 'smooth' });
    }

    // --- Surprise Gift ---
    const giftContainer = document.getElementById('gift-container');
    const giftBox = document.querySelector('.gift-box');
    const surpriseContent = document.getElementById('surprise-content');
    let giftOpened = false;

    giftContainer.addEventListener('click', () => {
        if (!giftOpened) {
            giftOpened = true;
            giftBox.classList.add('opened');
            giftContainer.querySelector('.click-instruction').style.display = 'none';

            setTimeout(() => {
                surpriseContent.classList.remove('hidden');
                surpriseContent.classList.add('fade-in-up');
            }, 600);
        }
    });

    document.getElementById('continue-to-end').addEventListener('click', () => {
        document.getElementById('final').scrollIntoView({ behavior: 'smooth' });
    });

    // --- Dodging Button Logic ---
    const btnNo = document.getElementById('btn-no');
    const btnYes = document.getElementById('btn-yes');
    const funnyMessage = document.getElementById('funny-message');
    const finalCard = document.getElementById('final-card');
    const happyEndingCard = document.getElementById('happy-ending-card');
    let dodgeCount = 0;

    function dodge() {
        if (dodgeCount >= 5) {
            funnyMessage.classList.remove('hidden');
            btnNo.style.transform = 'translate(0, 0)';
            return; // Let them click it eventually
        }

        const x = (Math.random() - 0.5) * 200;
        const y = (Math.random() - 0.5) * 100;
        btnNo.style.transform = `translate(${x}px, ${y}px)`;
        dodgeCount++;
    }

    btnNo.addEventListener('mouseover', dodge);
    btnNo.addEventListener('touchstart', dodge);

    btnNo.addEventListener('click', () => {
        if (dodgeCount >= 5) {
            alert("I appreciate your persistence, but I really am sorry! ❤️");
        }
    });

    // --- Yes Button Logic (Confetti) ---
    btnYes.addEventListener('click', () => {
        // Trigger Canvas Confetti
        var duration = 3000;
        var end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#ff8fab', '#fb6f92', '#ffe5ec', '#ffffff']
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#ff8fab', '#fb6f92', '#ffe5ec', '#ffffff']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());

        // Hide final card, show happy ending
        finalCard.style.opacity = '0';
        setTimeout(() => {
            finalCard.classList.add('hidden');
            happyEndingCard.classList.remove('hidden');
            happyEndingCard.classList.add('fade-in-up');
            document.body.style.background = 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)';
        }, 500);
    });

    // --- Music Player ---
    const bgMusic = document.getElementById('bg-music');
    const playBtn = document.getElementById('play-pause-btn');
    const volumeSlider = document.getElementById('volume-slider');
    let isPlaying = false;

    playBtn.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        } else {
            bgMusic.play().catch(e => console.log("Audio play prevented:", e));
            playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        }
        isPlaying = !isPlaying;
    });

    volumeSlider.addEventListener('input', (e) => {
        bgMusic.volume = e.target.value;
    });

    // --- Navigation ---
    document.getElementById('scroll-to-timeline').addEventListener('click', () => {
        document.getElementById('timeline').scrollIntoView({ behavior: 'smooth' });
    });
}

// --- Background Particles ---
function initBackground() {
    const container = document.getElementById('particles-container');
    const icons = ['fa-heart', 'fa-star', 'fa-sparkles'];

    setInterval(() => {
        const particle = document.createElement('i');
        const icon = icons[Math.floor(Math.random() * icons.length)];
        particle.classList.add('fa-solid', icon, 'particle');

        // Random properties
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.fontSize = (Math.random() * 15 + 10) + 'px';
        particle.style.color = Math.random() > 0.5 ? '#ff8fab' : '#ffffff';

        // Random animation duration
        const duration = Math.random() * 10 + 10;
        particle.style.animationDuration = duration + 's';

        container.appendChild(particle);

        setTimeout(() => {
            if (particle.parentElement) particle.remove();
        }, duration * 1000);
    }, 1500);
}

// --- Mouse Trail ---
function initMouseTrail() {
    let lastMove = 0;
    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastMove < 30) return; // Throttle
        lastMove = now;

        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';

        document.body.appendChild(sparkle);
        setTimeout(() => {
            if (sparkle.parentElement) sparkle.remove();
        }, 800);
    });
}

initBackground();
initMouseTrail();
});
