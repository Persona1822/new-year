
/* ===================================
   1. AUTOMATIC SCREEN NAVIGATION
=================================== */

function goTo(sectionId) {

    const screens = document.querySelectorAll('.screen');

    screens.forEach(screen => {
        screen.classList.remove('active');
    });

    const target = document.getElementById(sectionId);

    if (!target) return;

    target.classList.add('active');

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

    const reveal = target.querySelector('.reveal');

    if (reveal) {

        reveal.style.animation = 'none';

        requestAnimationFrame(() => {
            reveal.style.animation = '';
        });

    }

}


/* ===================================
   2. FLOATING HEARTS
=================================== */

const heartsContainer = document.getElementById('hearts');

const heartSymbols = ['♥', '♡', '❤', '💕'];

function createHeart() {

    const heart = document.createElement('div');

    heart.className = 'floating-heart';

    heart.textContent =
        heartSymbols[
            Math.floor(Math.random() * heartSymbols.length)
        ];

    heart.style.left = Math.random() * 100 + 'vw';

    heart.style.fontSize =
        (12 + Math.random() * 22) + 'px';

    const duration = 6 + Math.random() * 8;

    heart.style.animationDuration = duration + 's';

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duration * 1000);

}

const heartTimer = setInterval(createHeart, 550);


/* ===================================
   3. INTERACTIVE LOVE LETTER
=================================== */

let letterOpened = false;

function openLetter() {

    if (letterOpened) return;

    letterOpened = true;

    document.getElementById('envelope')
        .classList.add('open');

    document.getElementById('tapNote').innerText =
        'A little something from my heart...';

    setTimeout(() => {

        const message =
            document.getElementById('letterMessage');

        const nextButton =
            document.getElementById('letterNext');

        message.classList.add('show');

        nextButton.classList.add('show');

        message.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });

    }, 1300);

}


/* ===================================
   4. LIVE NEW YEAR COUNTDOWN
=================================== */

// January 1, 2027, at midnight IST

const newYearDate =
    new Date('2027-01-01T00:00:00+05:30');

function updateCountdown() {

    const now = new Date();

    const difference = newYearDate - now;

    const box = document.getElementById('countdownBox');

    const caption =
        document.getElementById('countdownCaption');

    if (difference <= 0) {

        box.style.display = 'none';

        caption.innerText =
            'The new year is finally here! ❤️';

        return;

    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById('days').innerText =
        String(days).padStart(2, '0');

    document.getElementById('hours').innerText =
        String(hours).padStart(2, '0');

    document.getElementById('minutes').innerText =
        String(minutes).padStart(2, '0');

    document.getElementById('seconds').innerText =
        String(seconds).padStart(2, '0');

}

updateCountdown();

const countdownTimer = setInterval(updateCountdown, 1000);


/* ===================================
   5. FIREWORKS ENGINE
=================================== */

const canvas = document.getElementById('fireworks');

const ctx = canvas.getContext('2d');

let particles = [];

function resizeCanvas() {

    const ratio = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    canvas.width = window.innerWidth * ratio;

    canvas.height = window.innerHeight * ratio;

    canvas.style.width = window.innerWidth + 'px';

    canvas.style.height = window.innerHeight + 'px';

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

}

resizeCanvas();

window.addEventListener('resize', resizeCanvas);


function createFirework(x, y) {

    const colors = [
        '#ff1744',
        '#ff526d',
        '#ff9aab',
        '#ffffff',
        '#ffb3c1'
    ];

    const color =
        colors[Math.floor(Math.random() * colors.length)];

    for (let i = 0; i < 65; i++) {

        const angle = Math.random() * Math.PI * 2;

        const speed = Math.random() * 5 + 1;

        particles.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * speed,

            vy: Math.sin(angle) * speed,

            alpha: 1,

            size: Math.random() * 3 + 1,

            color: color

        });

    }

}


function animateFireworks() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    for (let i = particles.length - 1; i >= 0; i--) {

        const p = particles[i];

        p.x += p.vx;

        p.y += p.vy;

        p.vy += 0.035;

        p.vx *= 0.985;

        p.vy *= 0.985;

        p.alpha -= 0.012;

        ctx.globalAlpha = Math.max(0, p.alpha);

        ctx.fillStyle = p.color;

        ctx.shadowBlur = 12;

        ctx.shadowColor = p.color;

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

        if (p.alpha <= 0) {
            particles.splice(i, 1);
        }

    }

    ctx.globalAlpha = 1;

    ctx.shadowBlur = 0;

    requestAnimationFrame(animateFireworks);

}

animateFireworks();


/* ===================================
   6. FINAL NEW YEAR CELEBRATION
=================================== */

let celebrated = false;

function celebrate() {

    if (celebrated) return;

    celebrated = true;

    document.getElementById('countdownBox')
        .style.display = 'none';

    document.getElementById('countdownCaption')
        .style.display = 'none';

    const finalMessage =
        document.getElementById('finalMessage');

    finalMessage.classList.add('show');


    // FIREWORKS SHOW

    let bursts = 0;

    const fireworkInterval = setInterval(() => {

        const x =
            Math.random() * window.innerWidth;

        const y =
            Math.random() * window.innerHeight * 0.65;

        createFirework(x, y);

        bursts++;

        if (bursts >= 35) {
            clearInterval(fireworkInterval);
        }

    }, 220);


    // HEART EXPLOSION

    for (let i = 0; i < 40; i++) {

        setTimeout(() => {

            createHeart();

        }, i * 100);

    }


    // AUTOMATIC SCROLL TO FINAL MESSAGE

    setTimeout(() => {

        finalMessage.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });

    }, 400);

}


/* ===================================
   7. RESTART THE EXPERIENCE
=================================== */

function restartWebsite() {

    letterOpened = false;

    celebrated = false;

    document.getElementById('envelope')
        .classList.remove('open');

    document.getElementById('letterMessage')
        .classList.remove('show');

    document.getElementById('letterNext')
        .classList.remove('show');

    document.getElementById('tapNote').innerText =
        'Tap the envelope to open your letter';

    document.getElementById('finalMessage')
        .classList.remove('show');

    document.getElementById('countdownBox')
        .style.display = 'flex';

    document.getElementById('countdownCaption')
        .style.display = 'block';

    updateCountdown();

    goTo('home');

}
