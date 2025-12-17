// Birthday Website Script - Unique & Personalized Edition
// Handles dynamic content, countdown, animations, and interactive features

// ====== Personalization Variables ======
const FRIEND_NAME = 'Eistein';
const YOUR_NAME = 'Arjun';
const CELEBRATION_THEME = 'Epic Birthday Extravaganza'; // Customize this!

const photoSpotlightMemories = [
  {
    src: 'memories/m1.jpeg',
    title: 'Golden Hour Giggles',
  description: 'Eistein hyping up the squad moments before the surprise began.',
    mood: 'Sunlit Glow'
  },
  {
    src: 'memories/m2.jpeg',
    title: 'Street Chic',
    description: 'City lights, bold fits, and that unstoppable confidence.',
    mood: 'City Nights'
  },
  {
    src: 'memories/m3.jpeg',
    title: 'Dance Floor Royalty',
    description: 'Caught mid-twirl while convincing everyone to join the dance battle.',
    mood: 'Neon Pulse'
  },
  {
    src: 'memories/m4.jpeg',
    title: 'Calm & Cozy',
    description: 'Soft smiles, hot cocoa, and the calm before the party takes off.',
    mood: 'Dreamy Pastels'
  },
  {
    src: 'memories/m5.jpeg',
    title: 'Special Moment',
    description: 'Another beautiful memory captured in time, celebrating life and friendship.',
    mood: 'Pure Joy'
  }
];

// ====== Get Birthday Date ======
function getNextBirthdayDate() {
  return new Date(2025, 11, 17, 0, 0, 0); // December 17, 2025
}

// ====== Fill Dynamic Text ======
function fillDynamicText() {
  const title = document.getElementById('hero-title');
  const subtitle = document.getElementById('hero-subtitle');
  const msg = document.getElementById('hero-message');
  const countdownNote = document.getElementById('countdown-note');
  const specialMsg = document.getElementById('special-message');
  const footerText = document.getElementById('footer-text');

  if (title) title.textContent = `🎉 ${FRIEND_NAME}'s ${CELEBRATION_THEME}! 🎂`;
  if (subtitle) subtitle.textContent = `December 17th, 2025 - A day worth celebrating!`;
  if (msg) msg.textContent = `From ${YOUR_NAME} — This isn't just another birthday website. It's an interactive experience designed to celebrate YOU! Explore 43+ unique features, play games, discover surprises, and enjoy every moment. Let's make this birthday unforgettable! 🎊`;
  if (countdownNote) countdownNote.textContent = `Your special day is coming up, ${FRIEND_NAME}! The countdown is on! ⏰`;
  if (specialMsg) specialMsg.textContent = `Hey ${FRIEND_NAME}! 🎉 Another year, another adventure! You bring energy, laughter, and awesomeness everywhere you go. This year is YOUR year to shine even brighter. Keep being the incredible person you are, chase those dreams, and know that you've got friends who've got your back. Here's to new experiences, epic memories, and all the good things coming your way! Cheers to you! 🎂✨ — ${YOUR_NAME}`;
  if (footerText) {
    footerText.innerHTML = `Made with ❤️ for <strong>${FRIEND_NAME}</strong> • <span id="year"></span>`;
  }
  
  // Add portfolio link after footer text
  const footer = document.querySelector('.footer .container');
  if (footer && !footer.querySelector('.footer-portfolio-link')) {
    const portfolioLink = document.createElement('small');
  portfolioLink.innerHTML = `<br><a href="https://arju1234n.github.io/Arjun-portfollio/" target="_blank" rel="noopener noreferrer" class="footer-link">Arjun by Eistein</a>`;
    footer.appendChild(portfolioLink);
  }
}

// ====== Smooth Scroll for Navbar ======
document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ====== Countdown Timer ======
function startCountdown() {
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  const endText = document.getElementById('countdown-note');
  const target = getNextBirthdayDate();

  const interval = setInterval(() => {
    const now = new Date();
    const diff = target - now;

    if (diff <= 0) {
      clearInterval(interval);
      daysEl.textContent = '0';
      hoursEl.textContent = '0';
      minutesEl.textContent = '0';
      secondsEl.textContent = '0';
      endText.textContent = `🎊 It's YOUR day, ${FRIEND_NAME}! Time to CELEBRATE! 🎉✨`;
      return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(d);
    hoursEl.textContent = String(h).padStart(2, '0');
    minutesEl.textContent = String(m).padStart(2, '0');
    secondsEl.textContent = String(s).padStart(2, '0');
  }, 1000);
}

// ====== Confetti Animation ======
function launchConfetti() {
  let canvas = document.getElementById('confetti-canvas');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'confetti-canvas';
    canvas.style.position = 'fixed';
    canvas.style.left = '0';
    canvas.style.top = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '9999';
    document.body.appendChild(canvas);
  }

  const ctx = canvas.getContext('2d');
  const W = (canvas.width = window.innerWidth);
  const H = (canvas.height = window.innerHeight);

  const colors = ['#f093fb', '#667eea', '#ffd93d', '#6bcb77', '#f15bb5', '#4facfe'];
  const pieces = Array.from({ length: 220 }, () => ({
    x: Math.random() * W,
    y: Math.random() * -H,
    w: 6 + Math.random() * 6,
    h: 10 + Math.random() * 14,
    color: colors[Math.floor(Math.random() * colors.length)],
    speed: 2 + Math.random() * 3,
    rotate: Math.random() * 360,
    rotationSpeed: (Math.random() - 0.5) * 8,
  }));

  let start = null;
  const duration = 3500;

  function draw(ts) {
    if (!start) start = ts;
    const elapsed = ts - start;

    ctx.clearRect(0, 0, W, H);
    pieces.forEach((p) => {
      p.y += p.speed;
      p.rotate += p.rotationSpeed;
      if (p.y > H) p.y = -20;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotate * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    if (elapsed < duration) {
      requestAnimationFrame(draw);
    } else {
      if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
    }
  }

  requestAnimationFrame(draw);
}

// ====== Form Handling ======
function initForm() {
  const form = document.getElementById('wish-form');
  const thanks = document.getElementById('wish-thanks');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('wish-name').value.trim();
    const wish = document.getElementById('wish-text').value.trim();
    if (thanks) {
      thanks.hidden = false;
      thanks.textContent = `Thank you for your wishes${name ? ', ' + name : ''}! 💖`;
    }
    form.reset();
  });
}

// ====== Dynamic Year ======
function setYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

// ====== Birthday Quotes ======
const birthdayQuotes = [
  "Another trip around the sun - and you're doing it right! ☀️",
  "You're not getting older, you're leveling up! 🎮",
  "Birthdays: Your annual excuse to eat cake guilt-free! 🎂",
  "Age is just a stat, and you're maxing out all the good ones! 😄",
  "New year, new adventures, same awesome you! ✨",
  "Forget the number - celebrate the journey! 🌟",
  "You're not aging, you're upgrading! 🚀",
  "Your vibe attracts your tribe - keep shining! 💫",
  "More candles = bigger celebration energy! 🕯️",
  "Life's an adventure, and you're the main character! 🎬"
];

function getRandomQuote() {
  return birthdayQuotes[Math.floor(Math.random() * birthdayQuotes.length)];
}

// ====== Birthday Wishes Pool ======
const birthdayWishes = [
  "Chase those dreams - they're closer than you think! ✨",
  "You've got this - today and every day! 🌟",
  "Here's to good vibes and great times! 🎉",
  "Another year of being awesome! 🎊",
  "Keep crushing it like you do! 💫",
  "Shine on, you talented human! ⭐",
  "New adventures await - go get 'em! 🚀",
  "Stay true to you - it's working! 💪",
  "You're genuinely one of a kind! 🌈",
  "Your day to celebrate being YOU! 🎂",
  "Great things happen when you're around! ✨",
  "You bring the energy everywhere! 💡",
  "Wishing you all the good stuff! 💝",
  "You're living proof awesome exists! 🌠",
  "Here's to the real you! ❤️"
];

// ====== Fun Facts Functions ======
function generateLuckyNumber() {
  const num = Math.floor(Math.random() * 100) + 1;
  const luckyEl = document.getElementById('lucky-number');
  if (luckyEl) {
    luckyEl.style.animation = 'none';
    setTimeout(() => {
      luckyEl.textContent = num;
      luckyEl.style.animation = 'bounce 0.5s ease';
    }, 10);
  }
}

function updateBirthdayColor() {
  const colors = [
    { name: 'Purple Magic', value: 'linear-gradient(135deg, #667eea, #f093fb)' },
    { name: 'Ocean Blue', value: 'linear-gradient(135deg, #4facfe, #00f2fe)' },
    { name: 'Sunset Gold', value: 'linear-gradient(135deg, #ffd93d, #ff6b6b)' },
    { name: 'Mint Fresh', value: 'linear-gradient(135deg, #43e97b, #38f9d7)' },
    { name: 'Rose Pink', value: 'linear-gradient(135deg, #f093fb, #ff6b9d)' }
  ];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  const colorNameEl = document.getElementById('birthday-color');
  const colorPreview = document.getElementById('color-preview');
  
  if (colorNameEl) colorNameEl.textContent = randomColor.name;
  if (colorPreview) colorPreview.style.background = randomColor.value;
}

function updateDaysCount() {
  const target = getNextBirthdayDate();
  const now = new Date();
  const diff = target - now;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const daysEl = document.getElementById('days-count');
  if (daysEl) daysEl.textContent = days > 0 ? days : "TODAY! 🎉";
}

// ====== Wish Wall Functions ======
function createWishHeart(wish) {
  const heart = document.createElement('div');
  heart.className = 'wish-heart';
  heart.innerHTML = `
    <div class="heart-shape">❤️</div>
    <div class="wish-text">${wish}</div>
  `;
  
  heart.addEventListener('click', () => {
    heart.classList.toggle('revealed');
  });
  
  return heart;
}

function initWishWall() {
  const container = document.getElementById('wishes-container');
  if (!container) return;
  
  // Create initial wish hearts
  const shuffled = [...birthdayWishes].sort(() => Math.random() - 0.5);
  for (let i = 0; i < 8; i++) {
    container.appendChild(createWishHeart(shuffled[i]));
  }
  
  // Add wish heart button
  const addBtn = document.getElementById('add-wish-heart');
  addBtn?.addEventListener('click', () => {
    const randomWish = birthdayWishes[Math.floor(Math.random() * birthdayWishes.length)];
    const newHeart = createWishHeart(randomWish);
    container.appendChild(newHeart);
    
    // Animate in
    newHeart.style.opacity = '0';
    newHeart.style.transform = 'scale(0)';
    setTimeout(() => {
      newHeart.style.transition = 'all 0.5s ease';
      newHeart.style.opacity = '1';
      newHeart.style.transform = 'scale(1)';
    }, 10);
  });
}

// ====== Blow Candles ======
function initCakeCandles() {
  const blowBtn = document.getElementById('blow-candles');
  blowBtn?.addEventListener('click', () => {
    const flames = document.querySelectorAll('.flame');
    let delay = 0;
    
    flames.forEach((flame, index) => {
      setTimeout(() => {
        flame.classList.add('blown');
      }, delay);
      delay += 200;
    });
    
    setTimeout(() => {
      launchConfetti();
      alert('🎉 Happy Birthday! Make a wish! 🎂');
      
      // Re-light candles after 3 seconds
      setTimeout(() => {
        flames.forEach(flame => flame.classList.remove('blown'));
      }, 3000);
    }, 800);
  });
}

function initPhotoSpotlight() {
  const imageEl = document.getElementById('spotlight-image');
  const titleEl = document.getElementById('spotlight-title');
  const descEl = document.getElementById('spotlight-description');
  const moodEl = document.getElementById('spotlight-mood');
  const frameEl = document.querySelector('.spotlight-frame');
  const nextBtn = document.getElementById('spotlight-next');
  const randomBtn = document.getElementById('spotlight-random');
  if (!imageEl || !titleEl || !descEl || !moodEl) return;

  let currentIndex = 0;

  const render = () => {
    const memory = photoSpotlightMemories[currentIndex];
    imageEl.src = memory.src;
    imageEl.alt = memory.title;
    titleEl.textContent = memory.title;
    descEl.textContent = memory.description;
    moodEl.textContent = memory.mood;

    frameEl?.classList.remove('spotlight-animate');
    requestAnimationFrame(() => {
      frameEl?.classList.add('spotlight-animate');
    });
    setTimeout(() => frameEl?.classList.remove('spotlight-animate'), 600);
  };

  nextBtn?.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % photoSpotlightMemories.length;
    render();
  });

  randomBtn?.addEventListener('click', () => {
    let nextIndex = Math.floor(Math.random() * photoSpotlightMemories.length);
    if (nextIndex === currentIndex && photoSpotlightMemories.length > 1) {
      nextIndex = (nextIndex + 1) % photoSpotlightMemories.length;
    }
    currentIndex = nextIndex;
    render();
  });

  render();
}

function initAuroraMode() {
  const btnAurora = document.getElementById('btn-aurora-mode');
  if (!btnAurora) return;

  btnAurora.addEventListener('click', () => {
    const enabled = document.body.classList.toggle('aurora-mode');
    btnAurora.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    btnAurora.textContent = enabled ? '🌌 Aurora Mode On' : '🌌 Aurora Mode';
  });
}

function initSpotlightShortcut() {
  const btnSpotlight = document.getElementById('btn-spotlight');
  const spotlightSection = document.getElementById('spotlight');
  btnSpotlight?.addEventListener('click', () => {
    spotlightSection?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

// ====== Professional Unique Intro Screen ======
function initIntroScreen() {
  const introScreen = document.getElementById('intro-screen');
  const particleCanvas = document.getElementById('intro-particles');
  const matrixCanvas = document.getElementById('matrix-rain');
  const body = document.body;
  
  if (!introScreen) return;
  
  // Add active class to body
  body.classList.add('intro-active');
  
  // Countdown timer
  const timerEl = document.getElementById('intro-timer');
  if (timerEl) {
    let timeLeft = 5;
    const timerInterval = setInterval(() => {
      timeLeft--;
      timerEl.textContent = timeLeft;
      if (timeLeft <= 0) {
        clearInterval(timerInterval);
      }
    }, 1000);
  }
  
  // Animate percentage counter
  const percentageEl = document.querySelector('.loader-percentage');
  const statusEl = document.querySelector('.loader-status');
  const statusMessages = [
    'Initializing celebration...',
    'Loading confetti...',
    'Preparing balloons...',
    'Warming up fireworks...',
    'Almost ready...',
    'Let\'s celebrate! 🎉'
  ];
  
  if (percentageEl) {
    let percent = 0;
    let messageIndex = 0;
    const percentInterval = setInterval(() => {
      percent += 1;
      percentageEl.textContent = percent + '%';
      
      // Update status message every 20%
      if (percent % 20 === 0 && statusEl && messageIndex < statusMessages.length) {
        statusEl.textContent = statusMessages[messageIndex];
        messageIndex++;
      }
      
      if (percent >= 100) {
        clearInterval(percentInterval);
        if (statusEl) {
          statusEl.textContent = statusMessages[statusMessages.length - 1];
        }
      }
    }, 50); // 5 seconds total (50ms * 100 = 5000ms)
  }
  
  // Matrix Rain Effect
  if (matrixCanvas) {
    const mCtx = matrixCanvas.getContext('2d');
    matrixCanvas.width = window.innerWidth;
    matrixCanvas.height = window.innerHeight;
    
    const fontSize = 14;
    const columns = Math.floor(matrixCanvas.width / fontSize);
    const drops = Array(columns).fill(1);
    const chars = '🎉🎈🎁✨🌟🎊💖🎂';
    
    function drawMatrix() {
      mCtx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      mCtx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);
      
      mCtx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      mCtx.font = fontSize + 'px monospace';
      
      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        mCtx.fillText(char, i * fontSize, drops[i] * fontSize);
        
        if (drops[i] * fontSize > matrixCanvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }
    
    const matrixInterval = setInterval(drawMatrix, 50);
    
    // Stop matrix after 5 seconds
    setTimeout(() => clearInterval(matrixInterval), 5000);
  }
  
  // Create advanced particle animation on canvas
  if (particleCanvas) {
    const ctx = particleCanvas.getContext('2d');
    particleCanvas.width = window.innerWidth;
    particleCanvas.height = window.innerHeight;
    
    const particles = [];
    const particleCount = 100;
    
    // Create particles with connections
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * particleCanvas.width,
        y: Math.random() * particleCanvas.height,
        radius: Math.random() * 2.5 + 0.5,
        speedX: (Math.random() - 0.5) * 1.5,
        speedY: (Math.random() - 0.5) * 1.5,
        opacity: Math.random() * 0.6 + 0.2,
        hue: Math.random() * 60 + 200 // Blue-purple range
      });
    }
    
    function animateParticles() {
      ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
      
      // Draw connections
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach(p2 => {
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 150) {
            ctx.beginPath();
            ctx.strokeStyle = `hsla(${p1.hue}, 80%, 65%, ${0.3 * (1 - distance / 150)})`;
            ctx.lineWidth = 1;
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        });
      });
      
      // Draw and update particles
      particles.forEach(particle => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        
        // Bounce off edges with smooth transition
        if (particle.x < 0 || particle.x > particleCanvas.width) {
          particle.speedX *= -1;
          particle.x = Math.max(0, Math.min(particleCanvas.width, particle.x));
        }
        if (particle.y < 0 || particle.y > particleCanvas.height) {
          particle.speedY *= -1;
          particle.y = Math.max(0, Math.min(particleCanvas.height, particle.y));
        }
        
        // Draw particle with glow
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.radius * 4
        );
        gradient.addColorStop(0, `hsla(${particle.hue}, 80%, 75%, ${particle.opacity})`);
        gradient.addColorStop(0.5, `hsla(${particle.hue}, 80%, 65%, ${particle.opacity * 0.5})`);
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.fill();
        
        // Draw bright core
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius * 0.7, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${particle.hue}, 100%, 90%, ${particle.opacity})`;
        ctx.fill();
      });
      
      requestAnimationFrame(animateParticles);
    }
    
    animateParticles();
    
    // Resize handler
    window.addEventListener('resize', () => {
      particleCanvas.width = window.innerWidth;
      particleCanvas.height = window.innerHeight;
      if (matrixCanvas) {
        matrixCanvas.width = window.innerWidth;
        matrixCanvas.height = window.innerHeight;
      }
    });
  }
  
  // Remove intro screen after animation
  setTimeout(() => {
    introScreen.style.transition = 'opacity 1s ease-out';
    introScreen.style.opacity = '0';
    
    setTimeout(() => {
      introScreen.style.display = 'none';
      body.classList.remove('intro-active');
    }, 1000);
    
    // Fade in main content
    const main = document.querySelector('main');
    const navbar = document.querySelector('.navbar');
    if (main) {
      main.style.opacity = '0';
      main.style.transition = 'opacity 1.2s ease-in-out';
      setTimeout(() => {
        main.style.opacity = '1';
      }, 600);
    }
    if (navbar) {
      navbar.style.opacity = '0';
      navbar.style.transition = 'opacity 1.2s ease-in-out';
      setTimeout(() => {
        navbar.style.opacity = '1';
      }, 600);
    }
  }, 5000); // Show for 5 seconds
  
  // Skip button functionality (already in HTML)
}

// ====== Main Initialization ======
window.addEventListener('DOMContentLoaded', () => {
  // Initialize intro screen first
  initIntroScreen();
  
  // Initialize other features after a short delay
  setTimeout(() => {
    fillDynamicText();
    startCountdown();
    initForm();
    setYear();
  
    // Initialize new features
    updateBirthdayColor();
    updateDaysCount();
    initWishWall();
    initCakeCandles();
    initPhotoSpotlight();
    initAuroraMode();
    initSpotlightShortcut();
  
    // Update days count every second
    setInterval(updateDaysCount, 1000);
  }, 100);

  function ensureCanvas(id, zIndex = '9998') {
    let c = document.getElementById(id);
    if (!c) {
      c = document.createElement('canvas');
      c.id = id;
      c.style.position = 'fixed';
      c.style.inset = '0';
      c.style.width = '100vw';
      c.style.height = '100vh';
      c.style.pointerEvents = 'none';
      c.style.zIndex = zIndex;
      document.body.appendChild(c);
    }
    c.width = window.innerWidth;
    c.height = window.innerHeight;
    return c;
  }

  // Birthday Chimes Audio
  let audioCtx;
  function playChimes() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const now = audioCtx.currentTime;
    const notes = [261.63, 329.63, 392.00, 523.25];
    notes.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.2, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(now + i * 0.15);
      osc.stop(now + i * 0.7);
    });
  }

  // Snowfall Effect
  let snowActive = false;
  let snowRAF = null;
  function toggleSnow() {
    snowActive = !snowActive;
    const canvas = ensureCanvas('snow-canvas');
    const ctx = canvas.getContext('2d');
    const flakes = Array.from({ length: 140 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1 + Math.random() * 2.2,
      s: 0.5 + Math.random() * 1.5,
    }));
  
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      flakes.forEach((f) => {
        f.y += f.s;
        f.x += Math.sin(f.y * 0.01) * 0.4;
        if (f.y > canvas.height) { f.y = -10; f.x = Math.random() * canvas.width; }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.fill();
      });
      if (snowActive) snowRAF = requestAnimationFrame(draw);
    }
  
    if (snowActive) {
      draw();
    } else {
      if (snowRAF) cancelAnimationFrame(snowRAF);
      const c = document.getElementById('snow-canvas');
      if (c && c.parentNode) c.parentNode.removeChild(c);
    }
  }
  
  // Floating Balloons Effect
  let balloonsActive = false;
  let balloonsRAF = null;
  function toggleBalloons() {
    balloonsActive = !balloonsActive;
    const canvas = ensureCanvas('balloons-canvas');
    const ctx = canvas.getContext('2d');
    const colors = ['#ff6b6b', '#4facfe', '#ffd93d', '#43e97b', '#f093fb', '#667eea'];
    const balloons = Array.from({ length: 20 }, () => ({
      x: Math.random() * canvas.width,
      y: canvas.height + Math.random() * 200,
      r: 15 + Math.random() * 20,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: 0.5 + Math.random() * 1.5,
      sway: Math.random() * 2,
    }));
  
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      balloons.forEach((b) => {
        b.y -= b.speed;
        b.x += Math.sin(b.y * 0.01) * b.sway;
        if (b.y < -50) { b.y = canvas.height + 50; b.x = Math.random() * canvas.width; }
        
        // Draw balloon
        ctx.beginPath();
        ctx.ellipse(b.x, b.y, b.r, b.r * 1.2, 0, 0, Math.PI * 2);
        ctx.fillStyle = b.color;
        ctx.fill();
        
        // Draw string
        ctx.beginPath();
        ctx.moveTo(b.x, b.y + b.r);
        ctx.lineTo(b.x, b.y + b.r + 40);
        ctx.strokeStyle = 'rgba(0,0,0,0.3)';
        ctx.lineWidth = 2;
        ctx.stroke();
      });
      if (balloonsActive) balloonsRAF = requestAnimationFrame(draw);
    }
  
    if (balloonsActive) {
      draw();
    } else {
      if (balloonsRAF) cancelAnimationFrame(balloonsRAF);
      const c = document.getElementById('balloons-canvas');
      if (c && c.parentNode) c.parentNode.removeChild(c);
    }
  }

  // Sparkle Effect
  let sparklesActive = false;
  let sparklesRAF = null;
  function toggleSparkles() {
    sparklesActive = !sparklesActive;
    const canvas = ensureCanvas('sparkles-canvas');
    const ctx = canvas.getContext('2d');
    const sparkles = Array.from({ length: 50 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: 2 + Math.random() * 3,
      alpha: Math.random(),
      speed: 0.02 + Math.random() * 0.03,
    }));
  
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      sparkles.forEach((s) => {
        s.alpha += s.speed;
        if (s.alpha > 1) s.alpha = 0;
        
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
        ctx.fill();
        
        // Cross sparkle
        ctx.strokeStyle = `rgba(255, 255, 255, ${s.alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(s.x - s.size * 2, s.y);
        ctx.lineTo(s.x + s.size * 2, s.y);
        ctx.moveTo(s.x, s.y - s.size * 2);
        ctx.lineTo(s.x, s.y + s.size * 2);
        ctx.stroke();
      });
      if (sparklesActive) sparklesRAF = requestAnimationFrame(draw);
    }
  
    if (sparklesActive) {
      draw();
      document.body.classList.add('sparkle-mode');
    } else {
      if (sparklesRAF) cancelAnimationFrame(sparklesRAF);
      const c = document.getElementById('sparkles-canvas');
      if (c && c.parentNode) c.parentNode.removeChild(c);
      document.body.classList.remove('sparkle-mode');
    }
  }

  // Emoji Rain Effect
  let emojiRainActive = false;
  let emojiRainRAF = null;
  function toggleEmojiRain() {
    emojiRainActive = !emojiRainActive;
    const canvas = ensureCanvas('emoji-rain-canvas');
    const ctx = canvas.getContext('2d');
    const emojis = ['🎉', '🎊', '🎈', '🎁', '🎂', '🌟', '⭐', '✨', '💖', '🎵', '🎶', '🦄', '🌈'];
    const particles = Array.from({ length: 30 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      speed: 1 + Math.random() * 3,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 5,
    }));
  
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.y += p.speed;
        p.rotation += p.rotationSpeed;
        if (p.y > canvas.height) {
          p.y = -50;
          p.x = Math.random() * canvas.width;
        }
        
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.font = '30px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(p.emoji, 0, 0);
        ctx.restore();
      });
      if (emojiRainActive) emojiRainRAF = requestAnimationFrame(draw);
    }
  
    if (emojiRainActive) {
      draw();
    } else {
      if (emojiRainRAF) cancelAnimationFrame(emojiRainRAF);
      const c = document.getElementById('emoji-rain-canvas');
      if (c && c.parentNode) c.parentNode.removeChild(c);
    }
  }

  // Disco Mode
  let discoActive = false;
  let discoInterval = null;
  function toggleDisco() {
    discoActive = !discoActive;
    
    if (discoActive) {
      const colors = [
        'linear-gradient(135deg, #ff6b6b, #f093fb)',
        'linear-gradient(135deg, #4facfe, #00f2fe)',
        'linear-gradient(135deg, #43e97b, #38f9d7)',
        'linear-gradient(135deg, #ffd93d, #ff6b9d)',
        'linear-gradient(135deg, #667eea, #764ba2)',
        'linear-gradient(135deg, #f093fb, #4facfe)'
      ];
      
      let index = 0;
      discoInterval = setInterval(() => {
        document.body.style.background = colors[index];
        index = (index + 1) % colors.length;
      }, 500);
      
      document.body.classList.add('disco-mode');
    } else {
      if (discoInterval) clearInterval(discoInterval);
      document.body.classList.remove('disco-mode');
      // Restore original theme
      const themeSelect = document.getElementById('theme-select');
      if (themeSelect) {
        applyTheme(themeSelect.value);
      }
    }
  }

  // Fireworks Effect
  function launchFireworks() {
    const canvas = ensureCanvas('fireworks-canvas', '9999');
    const ctx = canvas.getContext('2d');
    const particles = [];
    
    function createFirework(x, y) {
      const color = `hsl(${Math.random() * 360}, 100%, 50%)`;
      for (let i = 0; i < 100; i++) {
        const angle = (Math.PI * 2 * i) / 100;
        const speed = 2 + Math.random() * 4;
        particles.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color,
          life: 1,
        });
      }
    }
    
    // Create multiple fireworks
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        const x = canvas.width * (0.2 + Math.random() * 0.6);
        const y = canvas.height * (0.2 + Math.random() * 0.4);
        createFirework(x, y);
      }, i * 300);
    }
    
    function animate() {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.1; // gravity
        p.life -= 0.01;
        
        if (p.life > 0) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.life;
          ctx.fill();
        } else {
          particles.splice(i, 1);
        }
      });
      
      ctx.globalAlpha = 1;
      
      if (particles.length > 0) {
        requestAnimationFrame(animate);
      } else {
        setTimeout(() => {
          if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
        }, 500);
      }
    }
    
    animate();
  }
  
  // Theme Switcher
  function applyTheme(value) {
    document.body.classList.remove('theme-classic', 'theme-ocean', 'theme-sunset', 'theme-galaxy', 'theme-rainbow');
    document.body.classList.add(`theme-${value}`);
  }
  
  // Add to Calendar
  function addToCalendar() {
    const dtStart = new Date(2025, 11, 14, 0, 0, 0);
    const dtEnd = new Date(2025, 11, 14, 23, 59, 59);
    function toICSDate(d) {
      const pad = (n) => String(n).padStart(2, '0');
      const YYYY = d.getFullYear();
      const MM = pad(d.getMonth() + 1);
      const DD = pad(d.getDate());
      const hh = pad(d.getHours());
      const mm = pad(d.getMinutes());
      const ss = pad(d.getSeconds());
      return `${YYYY}${MM}${DD}T${hh}${mm}${ss}`;
    }
    const ics = `BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Birthday Site//EN\nBEGIN:VEVENT\nUID:${Date.now()}@birthday\nDTSTAMP:${toICSDate(new Date())}Z\nDTSTART:${toICSDate(dtStart)}\nDTEND:${toICSDate(dtEnd)}\nSUMMARY:${FRIEND_NAME}'s Birthday Celebration! 🎉\nDESCRIPTION:Let's celebrate this amazing person!\nEND:VEVENT\nEND:VCALENDAR`;
    const blob = new Blob([ics], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'birthday.ics';
    a.click();
    URL.revokeObjectURL(url);
  }
  
  // Share Feature
  function sharePage() {
    const data = { 
      title: `${FRIEND_NAME}'s Birthday! 🎉`, 
      text: `Join me in celebrating ${FRIEND_NAME} on 14 Dec 2025! 🎊`, 
      url: location.href 
    };
    if (navigator.share) {
      navigator.share(data).catch(() => {});
    } else {
      navigator.clipboard.writeText(`${data.title}\n${data.text}\n${data.url}`);
      alert('Link copied to clipboard! 📋');
    }
  }
  
  // Control Buttons
  function initControls() {
    const btnMusic = document.getElementById('btn-music');
    const btnSnow = document.getElementById('btn-snow');
    const btnBalloons = document.getElementById('btn-balloons');
    const btnSparkles = document.getElementById('btn-sparkles');
    const btnEmojiRain = document.getElementById('btn-emoji-rain');
    const btnDisco = document.getElementById('btn-disco');
    const btnSurprise = document.getElementById('btn-surprise');
    const themeSelect = document.getElementById('theme-select');
    const btnCalendar = document.getElementById('btn-calendar');
    const btnShare = document.getElementById('btn-share');
    const newQuoteBtn = document.getElementById('new-quote-btn');
    const quoteText = document.getElementById('quote-text');
  
    btnMusic?.addEventListener('click', () => {
      playChimes();
      const pressed = btnMusic.getAttribute('aria-pressed') === 'true';
      btnMusic.setAttribute('aria-pressed', String(!pressed));
    });
  
    btnSnow?.addEventListener('click', () => {
      toggleSnow();
      const pressed = btnSnow.getAttribute('aria-pressed') === 'true';
      btnSnow.setAttribute('aria-pressed', String(!pressed));
    });

    btnBalloons?.addEventListener('click', () => {
      toggleBalloons();
      const pressed = btnBalloons.getAttribute('aria-pressed') === 'true';
      btnBalloons.setAttribute('aria-pressed', String(!pressed));
    });

    btnSparkles?.addEventListener('click', () => {
      toggleSparkles();
      const pressed = btnSparkles.getAttribute('aria-pressed') === 'true';
      btnSparkles.setAttribute('aria-pressed', String(!pressed));
    });

    btnEmojiRain?.addEventListener('click', () => {
      toggleEmojiRain();
      const pressed = btnEmojiRain.getAttribute('aria-pressed') === 'true';
      btnEmojiRain.setAttribute('aria-pressed', String(!pressed));
    });

    btnDisco?.addEventListener('click', () => {
      toggleDisco();
      const pressed = btnDisco.getAttribute('aria-pressed') === 'true';
      btnDisco.setAttribute('aria-pressed', String(!pressed));
    });

    btnSurprise?.addEventListener('click', () => {
      // Random surprise effect
      const surprises = [
        () => { launchConfetti(); playChimes(); },
        () => { launchFireworks(); },
        () => { toggleBalloons(); setTimeout(() => toggleBalloons(), 5000); },
        () => { toggleSparkles(); toggleSnow(); setTimeout(() => { toggleSparkles(); toggleSnow(); }, 5000); },
        () => { 
          launchConfetti(); 
          launchFireworks(); 
          playChimes(); 
          alert('🎉 SURPRISE! You are AMAZING! 🎉'); 
        }
      ];
      const randomSurprise = surprises[Math.floor(Math.random() * surprises.length)];
      randomSurprise();
    });

    newQuoteBtn?.addEventListener('click', () => {
      if (quoteText) {
        quoteText.style.animation = 'none';
        setTimeout(() => {
          quoteText.textContent = `"${getRandomQuote()}"`;
          quoteText.style.animation = 'fadeIn 0.5s ease';
        }, 10);
      }
    });
  
    themeSelect?.addEventListener('change', (e) => applyTheme(e.target.value));
    btnCalendar?.addEventListener('click', addToCalendar);
    btnShare?.addEventListener('click', sharePage);
  }
  
  // Celebrate Button
  const celebrateBtn = document.getElementById('celebrate-btn');
  if (celebrateBtn) {
    celebrateBtn.addEventListener('click', launchConfetti);
  }

  // Fireworks Button
  const fireworksBtn = document.getElementById('fireworks-btn');
  if (fireworksBtn) {
    fireworksBtn.addEventListener('click', launchFireworks);
  }

  // Scroll Reveal Animation
  function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  }

  // Initialize Everything (with delay to let intro play)
  setTimeout(() => {
    initControls();
    initScrollReveal();
    init3DGallery();
    initTrivia();
    initParticleText();
    initParallax();
    initSpinWheel();
    initPhotoBooth();
    initCakeCutting();
    initGiftUnwrapping();
    initBirthdaySong();
    initVoiceWishes();
    initWishWall();
    initPersonalityQuiz();
    initFortuneCookie();
    initTimeCapsule();
    initBalloonPop();
    initVirtualFireworks();
    initStoryBook();
    initMusicComposer();
    initMagic8Ball();
    initMoodMeter();
    initWordCloud();
    initAICompliment();
    initBirthdayBingo();
    initScratchCard();
    initMemoryLane();
    initWishesTree();
    initConfettiCannon();
    initHelpModal();
    initMemoryGame();
    initCursorTrail();
    initKonamiCode();
    initImageSlideshow();
    initPhotoPuzzle();
    initPhotoMemory();
    initImageCollage();
    initPhotoTimeline();
    initPhotoStory();
    initBirthdayVideo();
  }, 500);
});

// ==================== ADVANCED FEATURES ====================

// 3D Flip Gallery
function init3DGallery() {
  const toggleBtn = document.getElementById('toggle-3d-gallery');
  const regularGallery = document.getElementById('regular-gallery');
  const flipGallery = document.getElementById('flip-gallery');
  const btn3DGallery = document.getElementById('btn-3d-gallery');
  let is3D = false;

  function toggle3DGallery() {
    is3D = !is3D;
    if (is3D) {
      regularGallery.style.display = 'none';
      flipGallery.style.display = 'grid';
      toggleBtn.textContent = '📋 Switch to Regular Gallery';
      btn3DGallery?.classList.add('active');
    } else {
      regularGallery.style.display = 'grid';
      flipGallery.style.display = 'none';
      toggleBtn.textContent = '🔄 Switch to 3D Gallery';
      btn3DGallery?.classList.remove('active');
    }
  }

  toggleBtn?.addEventListener('click', toggle3DGallery);
  btn3DGallery?.addEventListener('click', () => {
    document.getElementById('memories')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(toggle3DGallery, 500);
  });

  // Add click to flip individual cards
  document.querySelectorAll('.flip-card').forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('flipped');
    });
  });
}

// Birthday Trivia Game
function initTrivia() {
  const triviaSection = document.getElementById('trivia');
  const questionText = document.getElementById('question-text');
  const optionsContainer = document.getElementById('trivia-options');
  const nextBtn = document.getElementById('trivia-next');
  const scoreEl = document.getElementById('trivia-score');
  const totalEl = document.getElementById('trivia-total');
  const btnTrivia = document.getElementById('btn-trivia');

  const questions = [
    {
      question: "What's Eistein's favorite way to celebrate?",
      options: ["Dancing all night", "Cozy movie marathon", "Adventure outdoors", "Dinner with friends"],
      correct: 0
    },
    {
      question: "What makes Eistein laugh the most?",
      options: ["Puns and wordplay", "Funny videos", "Inside jokes", "All of the above"],
      correct: 3
    },
    {
      question: "Eistein's dream birthday gift would be:",
      options: ["A surprise party", "A heartfelt letter", "An adventure trip", "All of the above"],
      correct: 3
    },
    {
      question: "How many years have you been friends?",
      options: ["3 years", "5 years", "7 years", "10 years"],
      correct: 2
    },
    {
      question: "What's Eistein's superpower?",
      options: ["Making everyone smile", "Being incredibly kind", "Spreading positivity", "All of the above"],
      correct: 3
    }
  ];

  let currentQuestion = 0;
  let score = 0;
  let isStarted = false;

  function showTrivia() {
    triviaSection.style.display = 'block';
    triviaSection.scrollIntoView({ behavior: 'smooth' });
    btnTrivia?.classList.add('active');
  }

  function hideTrivia() {
    triviaSection.style.display = 'none';
    btnTrivia?.classList.remove('active');
  }

  function loadQuestion() {
    if (currentQuestion >= questions.length) {
      endQuiz();
      return;
    }

    const q = questions[currentQuestion];
    questionText.textContent = q.question;
    optionsContainer.innerHTML = '';
    
    q.options.forEach((option, index) => {
      const btn = document.createElement('button');
      btn.className = 'trivia-option';
      btn.textContent = option;
      btn.addEventListener('click', () => checkAnswer(index, btn));
      optionsContainer.appendChild(btn);
    });

    nextBtn.textContent = 'Submit Answer';
    nextBtn.disabled = false;
    nextBtn.style.display = 'none';
  }

  function checkAnswer(selected, btn) {
    const q = questions[currentQuestion];
    const allOptions = optionsContainer.querySelectorAll('.trivia-option');
    
    allOptions.forEach(opt => opt.style.pointerEvents = 'none');
    
    if (selected === q.correct) {
      btn.classList.add('correct');
      score++;
      scoreEl.textContent = score;
    } else {
      btn.classList.add('incorrect');
      allOptions[q.correct].classList.add('correct');
    }

    nextBtn.style.display = 'block';
    nextBtn.textContent = currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next Question';
  }

  function nextQuestion() {
    currentQuestion++;
    loadQuestion();
  }

  function endQuiz() {
    questionText.textContent = `🎉 Quiz Complete! You scored ${score} out of ${questions.length}!`;
    optionsContainer.innerHTML = '';
    
    const message = score === questions.length 
      ? "Perfect! You know Eistein so well! 💯" 
      : score >= questions.length / 2 
      ? "Great job! You're an awesome friend! 🌟"
      : "Not bad! There's always more to learn about each other! 💙";
    
    const resultMsg = document.createElement('p');
    resultMsg.className = 'question-text';
    resultMsg.style.fontSize = '1.2rem';
    resultMsg.textContent = message;
    optionsContainer.appendChild(resultMsg);
    
    nextBtn.textContent = 'Play Again';
    nextBtn.onclick = resetQuiz;
    
    launchConfetti();
  }

  function resetQuiz() {
    currentQuestion = 0;
    score = 0;
    scoreEl.textContent = '0';
    totalEl.textContent = questions.length;
    nextBtn.onclick = () => {
      if (!isStarted) {
        isStarted = true;
        loadQuestion();
      } else {
        nextQuestion();
      }
    };
    loadQuestion();
  }

  btnTrivia?.addEventListener('click', () => {
    if (triviaSection.style.display === 'block') {
      hideTrivia();
    } else {
      showTrivia();
      if (!isStarted) {
        totalEl.textContent = questions.length;
      }
    }
  });

  nextBtn?.addEventListener('click', () => {
    if (!isStarted) {
      isStarted = true;
      loadQuestion();
    } else {
      nextQuestion();
    }
  });
}

// Particle Text Animation
function initParticleText() {
  const canvas = document.getElementById('particle-canvas');
  const btnParticle = document.getElementById('btn-particle-text');
  let isActive = false;

  if (!canvas || !btnParticle) return;

  btnParticle.addEventListener('click', () => {
    isActive = !isActive;
    if (isActive) {
      canvas.style.display = 'block';
      canvas.style.position = 'fixed';
      canvas.style.top = '0';
      canvas.style.left = '0';
      canvas.style.width = '100vw';
      canvas.style.height = '100vh';
      canvas.style.zIndex = '9999';
      canvas.style.pointerEvents = 'none';
      canvas.classList.add('active');
      btnParticle.classList.add('active');
      animateParticleText(canvas);
    } else {
      canvas.style.display = 'none';
      canvas.classList.remove('active');
      btnParticle.classList.remove('active');
    }
  });
}

function animateParticleText(canvas) {
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const messages = [
    `HAPPY BIRTHDAY ${FRIEND_NAME}! 🎉`,
    "YOU'RE AMAZING! ✨",
    "BEST WISHES! 🎂",
    "CELEBRATE BIG! 🎊"
  ];
  
  let messageIndex = 0;
  let particles = [];

  class Particle {
    constructor(x, y, targetX, targetY, color) {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.targetX = targetX;
      this.targetY = targetY;
      this.color = color;
      this.size = 3;
      this.speedX = 0;
      this.speedY = 0;
      this.friction = 0.95;
    }

    update() {
      const dx = this.targetX - this.x;
      const dy = this.targetY - this.y;
      this.speedX += dx * 0.02;
      this.speedY += dy * 0.02;
      this.speedX *= this.friction;
      this.speedY *= this.friction;
      this.x += this.speedX;
      this.y += this.speedY;
    }

    draw() {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function createTextParticles(text) {
    particles = [];
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    ctx.font = 'bold 80px Poppins';
    ctx.fillStyle = 'white';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, canvas.width / 2, canvas.height / 2);

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    
    const colors = ['#f093fb', '#667eea', '#ffd93d', '#43e97b', '#4facfe'];
    
    for (let y = 0; y < canvas.height; y += 4) {
      for (let x = 0; x < canvas.width; x += 4) {
        const index = (y * canvas.width + x) * 4;
        const alpha = pixels[index + 3];
        
        if (alpha > 128) {
          const color = colors[Math.floor(Math.random() * colors.length)];
          particles.push(new Particle(x, y, x, y, color));
        }
      }
    }
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  function animate() {
    if (!canvas.classList.contains('active')) return;
    
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(particle => {
      particle.update();
      particle.draw();
    });
    
    requestAnimationFrame(animate);
  }

  createTextParticles(messages[0]);
  animate();

  setInterval(() => {
    if (!canvas.classList.contains('active')) return;
    messageIndex = (messageIndex + 1) % messages.length;
    createTextParticles(messages[messageIndex]);
  }, 4000);

  // Close on click
  canvas.addEventListener('click', () => {
    canvas.classList.remove('active');
    document.getElementById('btn-particle-text')?.classList.remove('active');
  });
}

// Parallax Scroll Effect
function initParallax() {
  const parallaxElements = document.querySelectorAll('.hero-inner, .balloon, .card');
  
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    parallaxElements.forEach((el, index) => {
      const speed = (index % 3 + 1) * 0.1;
      const yPos = -(scrolled * speed);
      el.style.transform = `translateY(${yPos}px)`;
    });
  });
}

// ==================== ADVANCED PHYSICS CONFETTI CANNON ====================
function launchConfettiCannon() {
  const canvas = document.getElementById('confetti-canvas') || (() => {
    const c = document.createElement('canvas');
    c.id = 'confetti-cannon-canvas';
    c.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9999';
    document.body.appendChild(c);
    return c;
  })();

  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const colors = ['#f093fb', '#667eea', '#ffd93d', '#43e97b', '#4facfe', '#f15bb5'];
  const gravity = 0.5;
  const friction = 0.99;

  class ConfettiParticle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.size = Math.random() * 8 + 4;
      this.speedX = (Math.random() - 0.5) * 20;
      this.speedY = Math.random() * -25 - 10;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.rotation = Math.random() * 360;
      this.rotationSpeed = (Math.random() - 0.5) * 15;
      this.shape = Math.random() > 0.5 ? 'rect' : 'circle';
      this.life = 1;
      this.decay = Math.random() * 0.015 + 0.005;
    }

    update() {
      this.speedY += gravity;
      this.speedX *= friction;
      this.speedY *= friction;
      this.x += this.speedX;
      this.y += this.speedY;
      this.rotation += this.rotationSpeed;
      this.life -= this.decay;
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.life;
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.fillStyle = this.color;
      
      if (this.shape === 'rect') {
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size * 1.5);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  // Create particles from multiple cannons
  const cannonPositions = [
    { x: canvas.width * 0.2, y: canvas.height },
    { x: canvas.width * 0.5, y: canvas.height },
    { x: canvas.width * 0.8, y: canvas.height }
  ];

  cannonPositions.forEach(pos => {
    for (let i = 0; i < 100; i++) {
      particles.push(new ConfettiParticle(pos.x, pos.y));
    }
  });

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach((particle, index) => {
      particle.update();
      particle.draw();
      
      if (particle.life <= 0 || particle.y > canvas.height) {
        particles.splice(index, 1);
      }
    });

    if (particles.length > 0) {
      requestAnimationFrame(animate);
    } else {
      canvas.remove();
    }
  }

  animate();
}

// Add confetti cannon to surprise button
const originalSurpriseHandler = document.getElementById('btn-surprise');
if (originalSurpriseHandler) {
  originalSurpriseHandler.addEventListener('click', () => {
    if (Math.random() > 0.5) {
      launchConfettiCannon();
    }
  });
}

// ==================== CURSOR TRAIL EFFECT ====================
function initCursorTrail() {
  let isTrailActive = false;
  const colors = ['#f093fb', '#667eea', '#4facfe', '#43e97b', '#ffd93d'];
  
  document.addEventListener('mousemove', (e) => {
    if (!isTrailActive) return;
    
    const trail = document.createElement('div');
    trail.className = 'cursor-trail';
    trail.style.left = e.pageX + 'px';
    trail.style.top = e.pageY + 'px';
    trail.style.background = colors[Math.floor(Math.random() * colors.length)];
    
    document.body.appendChild(trail);
    
    setTimeout(() => trail.remove(), 1000);
  });

  // Toggle trail on double click
  document.addEventListener('dblclick', () => {
    isTrailActive = !isTrailActive;
    if (isTrailActive) {
      showNotification('✨ Cursor trail activated! Move your mouse!');
    } else {
      showNotification('Cursor trail deactivated');
    }
  });
}

// ==================== NOTIFICATION SYSTEM ====================
function showNotification(message, duration = 3000) {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: linear-gradient(135deg, var(--accent-2), var(--accent));
    color: white;
    padding: 1rem 2rem;
    border-radius: 12px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    z-index: 10000;
    font-weight: 600;
    animation: slideIn 0.3s ease;
  `;
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, duration);
}

// Add slide animations for notifications
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// ==================== INTERACTIVE COUNTDOWN ENHANCEMENT ====================
function enhanceCountdown() {
  const countdownSection = document.querySelector('.countdown');
  if (!countdownSection) return;

  const segments = countdownSection.querySelectorAll('.segment');
  segments.forEach((segment, index) => {
    segment.addEventListener('mouseenter', () => {
      segment.style.transform = 'scale(1.1) rotate(5deg)';
      segment.style.transition = 'transform 0.3s ease';
    });
    
    segment.addEventListener('mouseleave', () => {
      segment.style.transform = 'scale(1) rotate(0deg)';
    });
  });
}

// ==================== KONAMI CODE EASTER EGG ====================
function initKonamiCode() {
  const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let konamiIndex = 0;

  document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
      konamiIndex++;
      if (konamiIndex === konamiCode.length) {
        activateSecretMode();
        konamiIndex = 0;
      }
    } else {
      konamiIndex = 0;
    }
  });
}

function activateSecretMode() {
  showNotification('🎉 SECRET MODE ACTIVATED! 🎉', 5000);
  launchConfettiCannon();
  
  // Rainbow everything
  document.body.style.animation = 'rainbow 2s linear infinite';
  
  const rainbowStyle = document.createElement('style');
  rainbowStyle.textContent = `
    @keyframes rainbow {
      0% { filter: hue-rotate(0deg); }
      100% { filter: hue-rotate(360deg); }
    }
  `;
  document.head.appendChild(rainbowStyle);
  
  setTimeout(() => {
    document.body.style.animation = '';
    showNotification('Secret mode deactivated');
  }, 10000);
}

// ==================== INITIALIZE ALL ADVANCED FEATURES ====================
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    initCursorTrail();
    enhanceCountdown();
    initKonamiCode();
    initHelpModal();
    
    // Initialize all advanced features
    initVirtualFireworks();
    initStoryBook();
    initMusicComposer();
    initMagic8Ball();
    initMoodMeter();
    initWordCloud();
    
    // Initialize newest advanced features
    initAICompliment();
    initBirthdayBingo();
    initScratchCard();
    initMemoryLane();
    initWishesTree();
    initConfettiCannon();
    initWishCardGift();
    
    // Initialize 5 more new features
    initBirthdayClock();
    initCakeBuilder();
    initFortuneTeller();
    initBirthdayQuiz();
    initWishesJar();
    
    // Initialize latest 5 features
    initSlotMachine();
    initPuzzle();
    initFireworks();
    initKaraoke();
    initPhotoBooth();
    
    // Initialize Party Magic
    initPartyMagic();
    
    // Add gradient text to section titles
    document.querySelectorAll('.section-title').forEach(title => {
      title.classList.add('gradient-text');
    });
    
    // Add float animation to balloons
    document.querySelectorAll('.balloon').forEach(balloon => {
      balloon.classList.add('float-animation');
    });
    
    showNotification(`🎉 Welcome! Explore 49+ interactive features for ${FRIEND_NAME}'s birthday! 🎂`, 4000);
  }, 1000);
});

// ==================== HELP MODAL ====================
function initHelpModal() {
  const modal = document.getElementById('help-modal');
  const btn = document.getElementById('btn-help');
  const closeBtn = document.querySelector('.help-modal-close');

  btn?.addEventListener('click', () => {
    modal.style.display = 'flex';
  });

  closeBtn?.addEventListener('click', () => {
    modal.style.display = 'none';
  });

  // Close when clicking outside the modal content
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });

  // Close with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'flex') {
      modal.style.display = 'none';
    }
  });
}

// ==================== MEMORY MATCH GAME ====================
function initMemoryGame() {
  const gameSection = document.getElementById('memory-game');
  const grid = document.getElementById('memory-grid');
  const btnMemoryGame = document.getElementById('btn-memory-game');
  const resetBtn = document.getElementById('reset-memory-game');
  const movesCount = document.getElementById('moves-count');
  const gameTime = document.getElementById('game-time');
  const gameMessage = document.getElementById('game-message');

  const emojis = ['🎂', '🎉', '🎈', '🎁', '🎊', '✨', '🌟', '💖'];
  let cards = [];
  let flippedCards = [];
  let matchedPairs = 0;
  let moves = 0;
  let timer = 0;
  let timerInterval;
  let isChecking = false;

  function createGame() {
    cards = [...emojis, ...emojis].sort(() => Math.random() - 0.5);
    grid.innerHTML = '';
    matchedPairs = 0;
    moves = 0;
    timer = 0;
    flippedCards = [];
    movesCount.textContent = '0';
    gameTime.textContent = '0';
    gameMessage.textContent = '';
    clearInterval(timerInterval);

    cards.forEach((emoji, index) => {
      const card = document.createElement('div');
      card.className = 'memory-card';
      card.dataset.emoji = emoji;
      card.dataset.index = index;
      
      const content = document.createElement('div');
      content.className = 'memory-card-content';
      content.textContent = emoji;
      card.appendChild(content);
      
      card.addEventListener('click', () => flipCard(card));
      grid.appendChild(card);
    });
  }

  function flipCard(card) {
    if (isChecking || card.classList.contains('flipped') || card.classList.contains('matched')) {
      return;
    }

    if (moves === 0) {
      startTimer();
    }

    card.classList.add('flipped');
    flippedCards.push(card);

    if (flippedCards.length === 2) {
      isChecking = true;
      moves++;
      movesCount.textContent = moves;
      checkMatch();
    }
  }

  function checkMatch() {
    const [card1, card2] = flippedCards;
    
    if (card1.dataset.emoji === card2.dataset.emoji) {
      card1.classList.add('matched');
      card2.classList.add('matched');
      matchedPairs++;
      flippedCards = [];
      isChecking = false;

      if (matchedPairs === emojis.length) {
        setTimeout(() => {
          clearInterval(timerInterval);
          gameMessage.textContent = `🎉 You won in ${moves} moves and ${timer} seconds!`;
          launchConfetti();
        }, 500);
      }
    } else {
      setTimeout(() => {
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
        flippedCards = [];
        isChecking = false;
      }, 1000);
    }
  }

  function startTimer() {
    timerInterval = setInterval(() => {
      timer++;
      gameTime.textContent = timer;
    }, 1000);
  }

  function showGame() {
    gameSection.style.display = 'block';
    gameSection.scrollIntoView({ behavior: 'smooth' });
    btnMemoryGame?.classList.add('active');
    createGame();
  }

  function hideGame() {
    gameSection.style.display = 'none';
    btnMemoryGame?.classList.remove('active');
    clearInterval(timerInterval);
  }

  btnMemoryGame?.addEventListener('click', () => {
    if (gameSection.style.display === 'block') {
      hideGame();
    } else {
      showGame();
    }
  });

  resetBtn?.addEventListener('click', createGame);
}

// ==================== SPIN THE WHEEL ====================
function initSpinWheel() {
  const wheelSection = document.getElementById('wheel-section');
  const canvas = document.getElementById('wheel-canvas');
  const btnWheel = document.getElementById('btn-wheel');
  const spinBtn = document.getElementById('spin-wheel-btn');
  const resultDiv = document.getElementById('wheel-result');

  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const prizes = [
    '🎂 Free Cake!',
    '🎉 Extra Confetti',
    '🎁 Mystery Gift',
    '✨ VIP Status',
    '🌟 Lucky Star',
    '💖 Best Friend',
    '🎊 Party Mode',
    '🚀 Adventure Time'
  ];

  const colors = ['#f093fb', '#667eea', '#4facfe', '#43e97b', '#ffd93d', '#f15bb5', '#ff6b6b', '#4ecdc4'];
  let currentAngle = 0;
  let isSpinning = false;

  function drawWheel() {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 180;
    const sliceAngle = (2 * Math.PI) / prizes.length;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    prizes.forEach((prize, i) => {
      const startAngle = currentAngle + i * sliceAngle;
      const endAngle = startAngle + sliceAngle;

      // Draw slice
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.lineTo(centerX, centerY);
      ctx.fillStyle = colors[i];
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Draw text
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(startAngle + sliceAngle / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 14px Poppins';
      ctx.fillText(prize, radius - 20, 5);
      ctx.restore();
    });

    // Draw center circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, 30, 0, 2 * Math.PI);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.strokeStyle = '#667eea';
    ctx.lineWidth = 5;
    ctx.stroke();

    // Draw pointer
    ctx.beginPath();
    ctx.moveTo(centerX + radius + 10, centerY);
    ctx.lineTo(centerX + radius - 20, centerY - 15);
    ctx.lineTo(centerX + radius - 20, centerY + 15);
    ctx.closePath();
    ctx.fillStyle = '#f15bb5';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  function spinWheel() {
    if (isSpinning) return;
    
    isSpinning = true;
    spinBtn.disabled = true;
    resultDiv.textContent = 'Spinning...';

    const spins = 5 + Math.random() * 3;
    const duration = 4000;
    const startTime = Date.now();
    const startAngle = currentAngle;
    const endAngle = startAngle + spins * 2 * Math.PI;

    function animate() {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4); // Ease out
      
      currentAngle = startAngle + (endAngle - startAngle) * eased;
      drawWheel();

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        const normalizedAngle = (currentAngle % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
        const sliceAngle = (2 * Math.PI) / prizes.length;
        const winningIndex = Math.floor((2 * Math.PI - normalizedAngle) / sliceAngle) % prizes.length;
        
        resultDiv.textContent = `🎊 You won: ${prizes[winningIndex]}! 🎊`;
        launchConfetti();
        
        isSpinning = false;
        spinBtn.disabled = false;
      }
    }

    animate();
  }

  function showWheel() {
    wheelSection.style.display = 'block';
    wheelSection.scrollIntoView({ behavior: 'smooth' });
    btnWheel?.classList.add('active');
    drawWheel();
  }

  function hideWheel() {
    wheelSection.style.display = 'none';
    btnWheel?.classList.remove('active');
  }

  btnWheel?.addEventListener('click', () => {
    if (wheelSection.style.display === 'block') {
      hideWheel();
    } else {
      showWheel();
    }
  });

  spinBtn?.addEventListener('click', spinWheel);
  drawWheel();
}

// ==================== PHOTO BOOTH ====================
function initPhotoBooth() {
  const boothSection = document.getElementById('photo-booth');
  const btnPhotoBooth = document.getElementById('btn-photo-booth');
  const choosePhotoBtn = document.getElementById('choose-photo-btn');
  const photoInput = document.getElementById('photo-input');
  const addTextBtn = document.getElementById('add-text-btn');
  const addStickerBtn = document.getElementById('add-sticker-btn');
  const addFilterBtn = document.getElementById('add-filter-btn');
  const downloadBtn = document.getElementById('download-photo-btn');
  const boothFrame = document.getElementById('booth-frame');
  const boothOverlay = document.getElementById('booth-overlay');
  const stickerPanel = document.getElementById('sticker-panel');

  let currentImage = null;
  let currentFilter = 0;
  const filters = ['', 'booth-filter-grayscale', 'booth-filter-sepia', 'booth-filter-brightness', 'booth-filter-vintage'];

  function showBooth() {
    boothSection.style.display = 'block';
    boothSection.scrollIntoView({ behavior: 'smooth' });
    btnPhotoBooth?.classList.add('active');
  }

  function hideBooth() {
    boothSection.style.display = 'none';
    btnPhotoBooth?.classList.remove('active');
  }

  btnPhotoBooth?.addEventListener('click', () => {
    if (boothSection.style.display === 'block') {
      hideBooth();
    } else {
      showBooth();
    }
  });

  choosePhotoBtn?.addEventListener('click', () => photoInput.click());

  photoInput?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const placeholder = boothFrame.querySelector('.booth-placeholder');
        if (placeholder) placeholder.remove();
        
        if (currentImage) currentImage.remove();
        
        currentImage = document.createElement('img');
        currentImage.src = event.target.result;
        currentImage.style.width = '100%';
        currentImage.style.height = '100%';
        currentImage.style.objectFit = 'cover';
        boothFrame.appendChild(currentImage);
      };
      reader.readAsDataURL(file);
    }
  });

  addTextBtn?.addEventListener('click', () => {
    const text = prompt('Enter your text:', 'Happy Birthday! 🎂');
    if (text) {
      const textEl = document.createElement('div');
      textEl.className = 'booth-text-element';
      textEl.textContent = text;
      textEl.style.top = '50%';
      textEl.style.left = '50%';
      textEl.style.transform = 'translate(-50%, -50%)';
      textEl.draggable = true;
      
      textEl.addEventListener('dragstart', dragStart);
      textEl.addEventListener('dragend', dragEnd);
      
      boothOverlay.appendChild(textEl);
    }
  });

  addStickerBtn?.addEventListener('click', () => {
    stickerPanel.style.display = stickerPanel.style.display === 'none' ? 'grid' : 'none';
  });

  document.querySelectorAll('.sticker-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const sticker = btn.dataset.sticker;
      const stickerEl = document.createElement('div');
      stickerEl.className = 'booth-sticker-element';
      stickerEl.textContent = sticker;
      stickerEl.style.top = Math.random() * 60 + 20 + '%';
      stickerEl.style.left = Math.random() * 60 + 20 + '%';
      stickerEl.draggable = true;
      
      stickerEl.addEventListener('dragstart', dragStart);
      stickerEl.addEventListener('dragend', dragEnd);
      
      boothOverlay.appendChild(stickerEl);
    });
  });

  addFilterBtn?.addEventListener('click', () => {
    if (currentImage) {
      currentFilter = (currentFilter + 1) % filters.length;
      currentImage.className = filters[currentFilter];
      showNotification(`Filter: ${filters[currentFilter] || 'Normal'}`, 2000);
    }
  });

  let draggedElement = null;
  let offsetX = 0;
  let offsetY = 0;

  function dragStart(e) {
    draggedElement = e.target;
    const rect = draggedElement.getBoundingClientRect();
    const parentRect = boothOverlay.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
  }

  function dragEnd(e) {
    if (!draggedElement) return;
    
    const parentRect = boothOverlay.getBoundingClientRect();
    const x = e.clientX - parentRect.left - offsetX;
    const y = e.clientY - parentRect.top - offsetY;
    
    draggedElement.style.left = x + 'px';
    draggedElement.style.top = y + 'px';
    draggedElement.style.transform = 'none';
    draggedElement = null;
  }

  boothOverlay?.addEventListener('dragover', (e) => e.preventDefault());

  downloadBtn?.addEventListener('click', async () => {
    try {
      const preview = document.getElementById('booth-preview');
      const html2canvas = await import('https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/+esm');
      
      html2canvas.default(preview).then(canvas => {
        const link = document.createElement('a');
        link.download = `birthday-photo-${Date.now()}.png`;
        link.href = canvas.toDataURL();
        link.click();
        showNotification('Photo downloaded! 📸', 3000);
      });
    } catch (error) {
      // Fallback without html2canvas
      alert('To download, please take a screenshot of the photo booth! 📸');
    }
  });
}

// ==================== CAKE CUTTING CEREMONY ====================
function initCakeCutting() {
  const cakeSection = document.getElementById('cake-cutting');
  const btnCakeCutting = document.getElementById('btn-cake-cutting');
  const lightCandlesBtn = document.getElementById('light-candles-btn');
  const makeWishBtn = document.getElementById('make-wish-btn');
  const blowCandlesBtn = document.getElementById('blow-candles-ceremony');
  const cutCakeBtn = document.getElementById('cut-cake-btn');
  const cakeMessage = document.getElementById('cake-message');
  const candlesContainer = document.getElementById('cake-candles-container');
  const bigCake = document.getElementById('big-cake');
  const cakeKnife = document.getElementById('cake-knife');
  const cakeSlicesContainer = document.getElementById('cake-slices');

  let candlesLit = false;
  let wishMade = false;
  let candlesBlown = false;
  let cakeCut = false;

  function showCakeSection() {
    cakeSection.style.display = 'block';
    cakeSection.scrollIntoView({ behavior: 'smooth' });
    btnCakeCutting?.classList.add('active');
  }

  function hideCakeSection() {
    cakeSection.style.display = 'none';
    btnCakeCutting?.classList.remove('active');
  }

  btnCakeCutting?.addEventListener('click', () => {
    if (cakeSection.style.display === 'block') {
      hideCakeSection();
    } else {
      showCakeSection();
    }
  });

  lightCandlesBtn?.addEventListener('click', () => {
    const candles = candlesContainer.querySelectorAll('.big-candle');
    let delay = 0;
    
    candles.forEach((candle, index) => {
      setTimeout(() => {
        candle.classList.add('lit');
        if (index === candles.length - 1) {
          candlesLit = true;
          makeWishBtn.disabled = false;
          cakeMessage.textContent = '✨ All candles are lit! Now make a wish! 💫';
        }
      }, delay);
      delay += 300;
    });
  });

  makeWishBtn?.addEventListener('click', () => {
    wishMade = true;
    cakeMessage.textContent = '💫 Wish made! Now blow the candles! 💨';
    makeWishBtn.disabled = true;
  });

  blowCandlesBtn?.addEventListener('click', () => {
    if (!candlesLit) {
      alert('Light the candles first! 🕯️');
      return;
    }

    const candles = candlesContainer.querySelectorAll('.big-candle');
    let delay = 0;
    
    candles.forEach((candle, index) => {
      setTimeout(() => {
        candle.classList.remove('lit');
        candle.classList.add('blown');
        
        if (index === candles.length - 1) {
          candlesBlown = true;
          cutCakeBtn.disabled = false;
          cakeMessage.textContent = '🎉 Perfect! Now cut the cake! 🔪';
          setTimeout(() => {
            launchConfetti();
            cakeKnife.classList.add('active');
          }, 500);
        }
      }, delay);
      delay += 200;
    });
  });

  cutCakeBtn?.addEventListener('click', () => {
    if (!candlesBlown) {
      alert('Blow the candles first! 💨');
      return;
    }

    cakeCut = true;
    bigCake.classList.add('cut');
    cakeKnife.classList.remove('active');
    cutCakeBtn.disabled = true;
    
    cakeMessage.textContent = '🎂 Cutting the cake... Serving slices!';
    
    // Create cake slices
    setTimeout(() => {
      for (let i = 0; i < 8; i++) {
        setTimeout(() => {
          const slice = document.createElement('div');
          slice.className = 'cake-slice';
          slice.textContent = '🍰';
          slice.title = 'Click to eat!';
          
          slice.addEventListener('click', function() {
            this.style.animation = 'none';
            this.style.transform = 'scale(0)';
            setTimeout(() => this.remove(), 300);
            showNotification('Yummy! 😋', 1500);
          });
          
          cakeSlicesContainer.appendChild(slice);
          
          if (i === 7) {
            cakeMessage.textContent = '🎊 Cake served! Click slices to enjoy! 🍰';
            launchConfettiCannon();
          }
        }, i * 200);
      }
    }, 1000);
  });

  // Knife click to cut
  cakeKnife?.addEventListener('click', () => {
    if (cutCakeBtn && !cutCakeBtn.disabled) {
      cutCakeBtn.click();
    }
  });
}

// ==================== GIFT UNWRAPPING ====================
function initGiftUnwrapping() {
  const giftSection = document.getElementById('gift-unwrap');
  const btnGiftUnwrap = document.getElementById('btn-gift-unwrap');
  const giftsGrid = document.getElementById('gifts-grid');
  const unwrappedList = document.getElementById('unwrapped-list');
  const resetBtn = document.getElementById('reset-gifts-btn');

  const giftContents = [
    { emoji: '🎂', name: 'Birthday Cake' },
    { emoji: '🎈', name: 'Balloons' },
    { emoji: '🎉', name: 'Party Popper' },
    { emoji: '🎊', name: 'Confetti Ball' },
    { emoji: '🎁', name: 'Gift Box' },
    { emoji: '🌟', name: 'Shining Star' },
    { emoji: '💖', name: 'Love & Wishes' },
    { emoji: '🍰', name: 'Cake Slice' },
    { emoji: '🎵', name: 'Music Note' },
    { emoji: '✨', name: 'Sparkles' }
  ];

  const giftWraps = ['🎁', '🎀', '📦', '🎗️'];

  function createGifts() {
    giftsGrid.innerHTML = '';
    unwrappedList.innerHTML = '';
    
    const shuffledGifts = [...giftContents].sort(() => Math.random() - 0.5).slice(0, 6);
    
    shuffledGifts.forEach((gift, index) => {
      const giftBox = document.createElement('div');
      giftBox.className = 'gift-box';
      giftBox.style.animationDelay = `${index * 0.1}s`;
      
      const wrap = document.createElement('span');
      wrap.className = 'gift-wrap';
      wrap.textContent = giftWraps[Math.floor(Math.random() * giftWraps.length)];
      
      const content = document.createElement('span');
      content.className = 'gift-content';
      content.textContent = gift.emoji;
      
      giftBox.appendChild(wrap);
      giftBox.appendChild(content);
      
      giftBox.addEventListener('click', function() {
        if (!this.classList.contains('unwrapped')) {
          this.classList.add('unwrapped');
          
          setTimeout(() => {
            const item = document.createElement('div');
            item.className = 'unwrapped-item';
            item.textContent = gift.emoji;
            item.title = gift.name;
            unwrappedList.appendChild(item);
            
            showNotification(`You got: ${gift.name}! ${gift.emoji}`, 2000);
            
            // Check if all gifts unwrapped
            const allUnwrapped = giftsGrid.querySelectorAll('.gift-box.unwrapped').length === shuffledGifts.length;
            if (allUnwrapped) {
              setTimeout(() => {
                launchConfetti();
                showNotification('🎉 All gifts unwrapped! Happy Birthday! 🎂', 4000);
              }, 500);
            }
          }, 800);
        }
      });
      
      giftsGrid.appendChild(giftBox);
    });
  }

  function showGiftSection() {
    giftSection.style.display = 'block';
    giftSection.scrollIntoView({ behavior: 'smooth' });
    btnGiftUnwrap?.classList.add('active');
    createGifts();
  }

  function hideGiftSection() {
    giftSection.style.display = 'none';
    btnGiftUnwrap?.classList.remove('active');
  }

  btnGiftUnwrap?.addEventListener('click', () => {
    if (giftSection.style.display === 'block') {
      hideGiftSection();
    } else {
      showGiftSection();
    }
  });

  resetBtn?.addEventListener('click', createGifts);
}

// ==================== BIRTHDAY SONG PLAYER ====================
function initBirthdaySong() {
  const songPlayer = document.getElementById('song-player');
  const btnBirthdaySong = document.getElementById('btn-birthday-song');
  const songClose = document.getElementById('song-close');
  const playBtn = document.getElementById('play-song-btn');
  const pauseBtn = document.getElementById('pause-song-btn');
  const stopBtn = document.getElementById('stop-song-btn');
  const lyricsDiv = document.getElementById('song-lyrics');
  const visualizer = document.getElementById('music-visualizer');

  const lyrics = [
    `Happy Birthday to you! 🎂`,
    `Happy Birthday to you! 🎉`,
    `Happy Birthday dear ${FRIEND_NAME}! 🎊`,
    `Happy Birthday to you! 🎈`,
    ``,
    `May your day be filled with joy! ✨`,
    `Wishing you all the best! 🌟`,
    `Have an amazing year ahead! 🚀`,
    `You deserve all the happiness! 💖`
  ];

  let currentLine = 0;
  let songInterval;
  let audioContext;
  let isPlaying = false;

  const notes = [
    // Happy Birthday melody
    { freq: 261.63, duration: 500 }, // C
    { freq: 261.63, duration: 200 }, // C
    { freq: 293.66, duration: 700 }, // D
    { freq: 261.63, duration: 700 }, // C
    { freq: 349.23, duration: 700 }, // F
    { freq: 329.63, duration: 1400 }, // E
    
    { freq: 261.63, duration: 500 }, // C
    { freq: 261.63, duration: 200 }, // C
    { freq: 293.66, duration: 700 }, // D
    { freq: 261.63, duration: 700 }, // C
    { freq: 392.00, duration: 700 }, // G
    { freq: 349.23, duration: 1400 }, // F
  ];

  function showSongPlayer() {
    songPlayer.style.display = 'flex';
    btnBirthdaySong?.classList.add('active');
  }

  function hideSongPlayer() {
    songPlayer.style.display = 'none';
    btnBirthdaySong?.classList.remove('active');
    stopSong();
  }

  function playSong() {
    if (isPlaying) return;
    
    isPlaying = true;
    currentLine = 0;
    visualizer.classList.add('playing');
    playBtn.disabled = true;
    pauseBtn.disabled = false;
    
    lyricsDiv.textContent = lyrics[currentLine];
    
    songInterval = setInterval(() => {
      currentLine++;
      if (currentLine < lyrics.length) {
        lyricsDiv.textContent = lyrics[currentLine];
      } else {
        stopSong();
        launchConfetti();
        showNotification('🎉 Happy Birthday! 🎂', 3000);
      }
    }, 2500);

    // Play melody
    playMelody();
  }

  function pauseSong() {
    isPlaying = false;
    visualizer.classList.remove('playing');
    visualizer.classList.add('paused');
    clearInterval(songInterval);
    playBtn.disabled = false;
    pauseBtn.disabled = true;
  }

  function stopSong() {
    isPlaying = false;
    visualizer.classList.remove('playing', 'paused');
    clearInterval(songInterval);
    currentLine = 0;
    lyricsDiv.textContent = '';
    playBtn.disabled = false;
    pauseBtn.disabled = true;
  }

  function playMelody() {
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }

    let time = audioContext.currentTime;
    
    notes.forEach((note) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = note.freq;
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0.3, time);
      gainNode.gain.exponentialRampToValueAtTime(0.01, time + note.duration / 1000);
      
      oscillator.start(time);
      oscillator.stop(time + note.duration / 1000);
      
      time += note.duration / 1000;
    });
  }

  btnBirthdaySong?.addEventListener('click', showSongPlayer);
  songClose?.addEventListener('click', hideSongPlayer);
  playBtn?.addEventListener('click', playSong);
  pauseBtn?.addEventListener('click', pauseSong);
  stopBtn?.addEventListener('click', stopSong);

  // Close on background click
  songPlayer?.addEventListener('click', (e) => {
    if (e.target === songPlayer) {
      hideSongPlayer();
    }
  });
}
// ==================== VOICE WISHES RECORDER ====================
function initVoiceWishes() {
  const voiceSection = document.getElementById('voice-wishes');
  const btnVoiceWishes = document.getElementById('btn-voice-wishes');
  const startRecordingBtn = document.getElementById('start-recording-btn');
  const stopRecordingBtn = document.getElementById('stop-recording-btn');
  const playRecordingBtn = document.getElementById('play-recording-btn');
  const downloadRecordingBtn = document.getElementById('download-recording-btn');
  const recordingTime = document.getElementById('recording-time');
  const visualizer = document.getElementById('voice-visualizer');
  const recordingsList = document.getElementById('recordings-list');

  let mediaRecorder;
  let audioChunks = [];
  let recordingInterval;
  let seconds = 0;
  let currentRecording = null;

  function showVoiceSection() {
    voiceSection.style.display = 'block';
    voiceSection.scrollIntoView({ behavior: 'smooth' });
    btnVoiceWishes?.classList.add('active');
    createVisualizer();
  }

  function hideVoiceSection() {
    voiceSection.style.display = 'none';
    btnVoiceWishes?.classList.remove('active');
  }

  function createVisualizer() {
    visualizer.innerHTML = '';
    for (let i = 0; i < 20; i++) {
      const bar = document.createElement('div');
      bar.className = 'voice-bar';
      bar.style.animationDelay = `${i * 0.05}s`;
      bar.style.height = '20px';
      visualizer.appendChild(bar);
    }
  }

  function updateTimer() {
    seconds++;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    recordingTime.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  function animateVisualizer(active) {
    const bars = visualizer.querySelectorAll('.voice-bar');
    bars.forEach((bar) => {
      if (active) {
        bar.style.height = `${Math.random() * 80 + 20}px`;
        bar.style.opacity = '1';
      } else {
        bar.style.height = '20px';
        bar.style.opacity = '0.5';
      }
    });
  }

  startRecordingBtn?.addEventListener('click', async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder = new MediaRecorder(stream);
      audioChunks = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunks.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
        currentRecording = URL.createObjectURL(audioBlob);
        playRecordingBtn.disabled = false;
        downloadRecordingBtn.disabled = false;
        
        const recordingItem = document.createElement('div');
        recordingItem.className = 'recording-item';
        recordingItem.innerHTML = `
          <span>Recording ${new Date().toLocaleTimeString()}</span>
          <audio controls src="${currentRecording}"></audio>
        `;
        recordingsList.appendChild(recordingItem);
        
        animateVisualizer(false);
        showNotification('🎤 Recording saved!', 2000);
      };

      mediaRecorder.start();
      seconds = 0;
      startRecordingBtn.disabled = true;
      stopRecordingBtn.disabled = false;
      
      recordingInterval = setInterval(() => {
        updateTimer();
        animateVisualizer(true);
      }, 1000);

      showNotification('🎙️ Recording started!', 2000);
    } catch (error) {
      alert('Microphone access denied. Please allow microphone access to record.');
    }
  });

  stopRecordingBtn?.addEventListener('click', () => {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
      mediaRecorder.stream.getTracks().forEach(track => track.stop());
      clearInterval(recordingInterval);
      startRecordingBtn.disabled = false;
      stopRecordingBtn.disabled = true;
    }
  });

  playRecordingBtn?.addEventListener('click', () => {
    if (currentRecording) {
      const audio = new Audio(currentRecording);
      audio.play();
      showNotification('▶️ Playing recording...', 2000);
    }
  });

  downloadRecordingBtn?.addEventListener('click', () => {
    if (currentRecording) {
      const link = document.createElement('a');
      link.href = currentRecording;
      link.download = `birthday-wish-${Date.now()}.wav`;
      link.click();
      showNotification('💾 Recording downloaded!', 2000);
    }
  });

  btnVoiceWishes?.addEventListener('click', () => {
    if (voiceSection.style.display === 'block') {
      hideVoiceSection();
    } else {
      showVoiceSection();
    }
  });
}

// ==================== WISH WALL ====================
function initWishWall() {
  const wishWallSection = document.getElementById('wish-wall');
  const btnWishWall = document.getElementById('btn-wish-wall');
  const wallCanvas = document.getElementById('wall-canvas');
  const wishInput = document.getElementById('wall-wish-input');
  const postWishBtn = document.getElementById('post-wish-btn');

  const colors = [
    'linear-gradient(135deg, #667eea, #764ba2)',
    'linear-gradient(135deg, #f093fb, #f5576c)',
    'linear-gradient(135deg, #4facfe, #00f2fe)',
    'linear-gradient(135deg, #43e97b, #38f9d7)',
    'linear-gradient(135deg, #fa709a, #fee140)',
    'linear-gradient(135deg, #30cfd0, #330867)',
  ];

  function showWishWall() {
    wishWallSection.style.display = 'block';
    wishWallSection.scrollIntoView({ behavior: 'smooth' });
    btnWishWall?.classList.add('active');
  }

  function hideWishWall() {
    wishWallSection.style.display = 'none';
    btnWishWall?.classList.remove('active');
  }

  function createWish(text) {
    const wish = document.createElement('div');
    wish.className = 'wall-wish';
    wish.textContent = text;
    wish.style.background = colors[Math.floor(Math.random() * colors.length)];
    wish.style.left = `${Math.random() * 80}%`;
    wish.style.top = `${Math.random() * 80}%`;
    wish.style.animationDelay = `${Math.random() * 2}s`;

    wish.addEventListener('click', function() {
      this.style.animation = 'wishAppear 0.3s ease-out reverse';
      setTimeout(() => this.remove(), 300);
      launchConfetti();
    });

    wallCanvas.appendChild(wish);
  }

  postWishBtn?.addEventListener('click', () => {
    const text = wishInput.value.trim();
    if (text) {
      createWish(text);
      wishInput.value = '';
      showNotification('💬 Wish posted!', 2000);
    }
  });

  wishInput?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      postWishBtn.click();
    }
  });

  btnWishWall?.addEventListener('click', () => {
    if (wishWallSection.style.display === 'block') {
      hideWishWall();
    } else {
      showWishWall();
      if (wallCanvas.children.length === 0) {
        createWish(`Happy Birthday ${FRIEND_NAME}! 🎉`);
        createWish('Wishing you all the best! 🎂');
        createWish('Have an amazing year! ✨');
      }
    }
  });
}

// ==================== PERSONALITY QUIZ ====================
function initPersonalityQuiz() {
  const quizSection = document.getElementById('personality-quiz');
  const btnQuiz = document.getElementById('btn-personality-quiz');
  const questionsDiv = document.getElementById('quiz-questions');
  const resultDiv = document.getElementById('quiz-result');
  const resultTitle = document.getElementById('quiz-result-title');
  const resultIcon = document.getElementById('quiz-result-icon');
  const resultText = document.getElementById('quiz-result-text');
  const restartBtn = document.getElementById('quiz-restart-btn');

  const questions = [
    {
      question: 'How do you prefer to celebrate your birthday?',
      options: [
        { text: 'Big party with lots of friends! 🎊', type: 'party' },
        { text: 'Intimate gathering with close ones 🕯️', type: 'cozy' },
        { text: 'Adventure or new experience 🚀', type: 'adventure' },
        { text: 'Relaxing day doing what I love 🌟', type: 'chill' }
      ]
    },
    {
      question: 'What is your ideal birthday gift?',
      options: [
        { text: 'Something practical I can use 🎁', type: 'cozy' },
        { text: 'Experience or tickets to an event 🎟️', type: 'adventure' },
        { text: 'Surprise me with something fun! ��', type: 'party' },
        { text: 'Thoughtful handmade gift 💝', type: 'chill' }
      ]
    },
    {
      question: 'How do you make birthday wishes?',
      options: [
        { text: 'Wish for exciting adventures ahead! 🌍', type: 'adventure' },
        { text: 'Wish for happiness and good times 😊', type: 'party' },
        { text: 'Wish for peace and contentment 🧘', type: 'chill' },
        { text: 'Wish for loved ones well-being ❤️', type: 'cozy' }
      ]
    }
  ];

  const personalities = {
    party: {
      title: 'The Life of the Party! 🎉',
      icon: '🎊🥳🎈',
      description: 'You are the energetic soul who turns every birthday into an epic celebration! Your infectious enthusiasm brings joy to everyone around you. This year, embrace your vibrant spirit and create unforgettable memories!'
    },
    cozy: {
      title: 'The Heartfelt Connector 💝',
      icon: '🕯️💖🌸',
      description: 'You cherish meaningful moments with those closest to your heart. Your birthday celebrations are filled with warmth, love, and genuine connections. This year, nurture those special bonds and create beautiful memories!'
    },
    adventure: {
      title: 'The Bold Explorer 🚀',
      icon: '🌍⚡🎯',
      description: 'You see birthdays as opportunities for new experiences and exciting adventures! Your curiosity and courage inspire others. This year, embrace the unknown and make bold moves toward your dreams!'
    },
    chill: {
      title: 'The Peaceful Dreamer 🌟',
      icon: '✨🌙🦋',
      description: 'You find joy in life simple pleasures and know the value of self-care. Your calm presence brings balance to the world. This year, continue to honor your authentic self and follow your passions!'
    }
  };

  let currentQuestion = 0;
  let answers = { party: 0, cozy: 0, adventure: 0, chill: 0 };

  function showQuiz() {
    quizSection.style.display = 'block';
    quizSection.scrollIntoView({ behavior: 'smooth' });
    btnQuiz?.classList.add('active');
    startQuiz();
  }

  function hideQuiz() {
    quizSection.style.display = 'none';
    btnQuiz?.classList.remove('active');
  }

  function startQuiz() {
    currentQuestion = 0;
    answers = { party: 0, cozy: 0, adventure: 0, chill: 0 };
    resultDiv.style.display = 'none';
    questionsDiv.style.display = 'block';
    showQuestion();
  }

  function showQuestion() {
    if (currentQuestion >= questions.length) {
      showResult();
      return;
    }

    const q = questions[currentQuestion];
    questionsDiv.innerHTML = `
      <div class="quiz-question">
        <h3>Question ${currentQuestion + 1} of ${questions.length}</h3>
        <p>${q.question}</p>
        <div class="quiz-options">
          ${q.options.map((opt, index) => `
            <div class="quiz-option" data-type="${opt.type}" data-index="${index}">
              ${opt.text}
            </div>
          `).join('')}
        </div>
      </div>
    `;

    questionsDiv.querySelectorAll('.quiz-option').forEach(option => {
      option.addEventListener('click', function() {
        const type = this.dataset.type;
        answers[type]++;
        currentQuestion++;
        setTimeout(showQuestion, 300);
      });
    });
  }

  function showResult() {
    const maxType = Object.keys(answers).reduce((a, b) => answers[a] > answers[b] ? a : b);
    const personality = personalities[maxType];

    questionsDiv.style.display = 'none';
    resultDiv.style.display = 'block';
    resultTitle.textContent = personality.title;
    resultIcon.textContent = personality.icon;
    resultText.textContent = personality.description;

    launchConfetti();
    showNotification('🎭 Personality revealed!', 3000);
  }

  restartBtn?.addEventListener('click', startQuiz);

  btnQuiz?.addEventListener('click', () => {
    if (quizSection.style.display === 'block') {
      hideQuiz();
    } else {
      showQuiz();
    }
  });
}

// ==================== FORTUNE COOKIE ====================
function initFortuneCookie() {
  const fortuneSection = document.getElementById('fortune-cookie');
  const btnFortune = document.getElementById('btn-fortune-cookie');
  const crackBtn = document.getElementById('crack-cookie-btn');
  const cookieWhole = document.querySelector('.cookie-whole');
  const cookieBroken = document.querySelector('.cookie-broken');
  const fortuneMessage = document.getElementById('fortune-message');

  const fortunes = [
    '🌟 This year will bring unexpected joys and wonderful surprises! Your creativity will flourish!',
    '✨ Great adventures await you! Trust your instincts and embrace new opportunities!',
    '🎯 Your determination will lead to success! Keep pushing forward with confidence!',
    '💫 Love and friendship will bloom in unexpected places! Stay open to new connections!',
    '🚀 Your dreams are closer than you think! Take bold steps toward your goals!',
    '🌈 Happiness is a journey, not a destination! Enjoy every moment of this special year!',
    '⭐ Your positive energy will attract amazing people and experiences!',
    '�� This is your year to shine! Express yourself fearlessly and authentically!',
    '🌺 Inner peace and joy will guide your path! Trust the process!',
    '🎪 Life is your playground! Have fun, take risks, and create unforgettable memories!'
  ];

  let cracked = false;

  function showFortune() {
    fortuneSection.style.display = 'block';
    fortuneSection.scrollIntoView({ behavior: 'smooth' });
    btnFortune?.classList.add('active');
  }

  function hideFortune() {
    fortuneSection.style.display = 'none';
    btnFortune?.classList.remove('active');
  }

  function crackCookie() {
    if (cracked) {
      cookieWhole.style.display = 'block';
      cookieBroken.style.display = 'none';
      fortuneMessage.style.display = 'none';
      crackBtn.textContent = '✨ Crack Cookie';
      cracked = false;
      return;
    }

    cookieWhole.style.display = 'none';
    cookieBroken.style.display = 'flex';
    crackBtn.disabled = true;

    setTimeout(() => {
      const fortune = fortunes[Math.floor(Math.random() * fortunes.length)];
      fortuneMessage.textContent = fortune;
      fortuneMessage.style.display = 'block';
      crackBtn.disabled = false;
      crackBtn.textContent = '�� Try Another';
      cracked = true;
      launchConfetti();
      showNotification('🥠 Your fortune revealed!', 3000);
    }, 600);
  }

  crackBtn?.addEventListener('click', crackCookie);

  btnFortune?.addEventListener('click', () => {
    if (fortuneSection.style.display === 'block') {
      hideFortune();
    } else {
      showFortune();
    }
  });
}

// ==================== TIME CAPSULE ====================
function initTimeCapsule() {
  const capsuleSection = document.getElementById('time-capsule');
  const btnCapsule = document.getElementById('btn-time-capsule');
  const capsuleMessage = document.getElementById('capsule-message');
  const capsuleGoals = document.getElementById('capsule-goals');
  const capsuleMood = document.getElementById('capsule-mood');
  const sealBtn = document.getElementById('seal-capsule-btn');
  const capsuleForm = document.querySelector('.capsule-form');
  const capsuleSealed = document.getElementById('capsule-sealed');
  const downloadBtn = document.getElementById('download-capsule-btn');

  let capsuleData = null;

  function showCapsule() {
    capsuleSection.style.display = 'block';
    capsuleSection.scrollIntoView({ behavior: 'smooth' });
    btnCapsule?.classList.add('active');
  }

  function hideCapsule() {
    capsuleSection.style.display = 'none';
    btnCapsule?.classList.remove('active');
  }

  function sealCapsule() {
    const message = capsuleMessage.value.trim();
    if (!message) {
      alert('Please write a message for your future self!');
      return;
    }

    const date = new Date();
    const nextYear = new Date(date.getFullYear() + 1, date.getMonth(), date.getDate());

    capsuleData = {
      message: message,
      createdDate: date.toLocaleDateString(),
      openDate: nextYear.toLocaleDateString(),
      includeGoals: capsuleGoals.checked,
      includeMood: capsuleMood.checked,
      from: FRIEND_NAME,
      year: date.getFullYear()
    };

    capsuleForm.style.display = 'none';
    capsuleSealed.style.display = 'block';
    
    launchConfetti();
    showNotification('⏳ Time capsule sealed! Open it next year!', 4000);
  }

  function downloadCapsule() {
    if (!capsuleData) return;

    const content = `
🎂 BIRTHDAY TIME CAPSULE 🎂
═══════════════════════════════

Created: ${capsuleData.createdDate}
Open on: ${capsuleData.openDate}
From: ${capsuleData.from}

MESSAGE TO FUTURE SELF:
${capsuleData.message}

${capsuleData.includeGoals ? '\n✓ Goals snapshot included' : ''}
${capsuleData.includeMood ? '\n✓ Mood snapshot included' : ''}

════════════════════════════════
This capsule was created with love on your ${capsuleData.year} birthday!
Don't open until your next birthday! 🎉
    `;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `birthday-time-capsule-${capsuleData.year}.txt`;
    link.click();
    
    showNotification('💾 Time capsule downloaded!', 2000);
  }

  sealBtn?.addEventListener('click', sealCapsule);
  downloadBtn?.addEventListener('click', downloadCapsule);

  btnCapsule?.addEventListener('click', () => {
    if (capsuleSection.style.display === 'block') {
      hideCapsule();
    } else {
      showCapsule();
    }
  });
}

// ==================== BALLOON POP GAME ====================
function initBalloonPop() {
  const balloonSection = document.getElementById('balloon-pop');
  const btnBalloonPop = document.getElementById('btn-balloon-pop');
  const balloonCanvas = document.getElementById('balloon-canvas');
  const startBtn = document.getElementById('start-balloon-game-btn');
  const restartBtn = document.getElementById('restart-balloon-game-btn');
  const scoreEl = document.getElementById('balloon-score');
  const timerEl = document.getElementById('balloon-timer');
  const highScoreEl = document.getElementById('balloon-highscore');
  const gameOverDiv = document.getElementById('balloon-game-over');
  const finalScoreEl = document.getElementById('final-balloon-score');

  const balloonEmojis = ['🎈', '🎈', '🎈', '🎈', '💝', '⭐', '🎁', '🍰'];
  let score = 0;
  let timeLeft = 30;
  let gameActive = false;
  let gameInterval;
  let spawnInterval;
  let highScore = parseInt(localStorage.getItem('balloonHighScore') || '0');

  highScoreEl.textContent = highScore;

  function showBalloonGame() {
    balloonSection.style.display = 'block';
    balloonSection.scrollIntoView({ behavior: 'smooth' });
    btnBalloonPop?.classList.add('active');
  }

  function hideBalloonGame() {
    balloonSection.style.display = 'none';
    btnBalloonPop?.classList.remove('active');
  }

  function createBalloon() {
    if (!gameActive) return;

    const balloon = document.createElement('div');
    balloon.className = 'game-balloon';
    balloon.textContent = balloonEmojis[Math.floor(Math.random() * balloonEmojis.length)];
    balloon.style.left = `${Math.random() * 90}%`;
    balloon.style.animationDuration = `${Math.random() * 2 + 3}s`;

    balloon.addEventListener('click', function() {
      const points = this.textContent === '💝' ? 5 : this.textContent === '⭐' ? 3 : 1;
      score += points;
      scoreEl.textContent = score;

      const popEffect = document.createElement('div');
      popEffect.className = 'balloon-pop-effect';
      popEffect.textContent = `+${points} 💥`;
      popEffect.style.left = this.style.left;
      popEffect.style.top = `${this.offsetTop}px`;
      balloonCanvas.appendChild(popEffect);

      setTimeout(() => popEffect.remove(), 500);
      this.remove();

      if (points > 1) {
        showNotification(`Bonus! +${points} points! 🌟`, 1500);
      }
    });

    balloonCanvas.appendChild(balloon);

    setTimeout(() => {
      if (balloon.parentElement) balloon.remove();
    }, 5000);
  }

  function startGame() {
    score = 0;
    timeLeft = 30;
    gameActive = true;
    scoreEl.textContent = score;
    timerEl.textContent = timeLeft;
    balloonCanvas.innerHTML = '';
    gameOverDiv.style.display = 'none';
    startBtn.style.display = 'none';

    spawnInterval = setInterval(createBalloon, 600);

    gameInterval = setInterval(() => {
      timeLeft--;
      timerEl.textContent = timeLeft;

      if (timeLeft <= 0) {
        endGame();
      }
    }, 1000);
  }

  function endGame() {
    gameActive = false;
    clearInterval(gameInterval);
    clearInterval(spawnInterval);
    balloonCanvas.innerHTML = '';
    startBtn.style.display = 'block';

    if (score > highScore) {
      highScore = score;
      localStorage.setItem('balloonHighScore', highScore);
      highScoreEl.textContent = highScore;
      finalScoreEl.textContent = `🎉 NEW HIGH SCORE: ${score} points! 🎉`;
      launchConfetti();
    } else {
      finalScoreEl.textContent = `You scored ${score} points! ${score > 20 ? 'Amazing!' : score > 10 ? 'Great job!' : 'Keep trying!'}`;
    }

    gameOverDiv.style.display = 'block';
  }

  startBtn?.addEventListener('click', startGame);
  restartBtn?.addEventListener('click', startGame);

  btnBalloonPop?.addEventListener('click', () => {
    if (balloonSection.style.display === 'block') {
      hideBalloonGame();
    } else {
      showBalloonGame();
    }
  });
}

// ==================== VIRTUAL FIREWORKS SHOW ====================
function initVirtualFireworks() {
  const fireworksSection = document.getElementById('virtual-fireworks');
  const btnVirtualFireworks = document.getElementById('btn-virtual-fireworks');
  const canvas = document.getElementById('fireworks-canvas');
  const ctx = canvas?.getContext('2d');
  const launchSingleBtn = document.getElementById('launch-single-firework');
  const launchShowBtn = document.getElementById('launch-fireworks-show');
  const stopBtn = document.getElementById('stop-fireworks');
  const fireworksMessage = document.getElementById('fireworks-message');
  const colorBtns = document.querySelectorAll('.color-btn');

  let selectedColor = 'random';
  let fireworks = [];
  let particles = [];
  let animationId;
  let showInterval;

  function showFireworks() {
    fireworksSection.style.display = 'block';
    fireworksSection.scrollIntoView({ behavior: 'smooth' });
    btnVirtualFireworks?.classList.add('active');
    
    if (canvas) {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
  }

  function hideFireworks() {
    fireworksSection.style.display = 'none';
    btnVirtualFireworks?.classList.remove('active');
    stopFireworks();
  }

  class Firework {
    constructor(x, y, color) {
      this.x = x;
      this.y = canvas.height;
      this.targetY = y;
      this.color = color === 'random' ? `hsl(${Math.random() * 360}, 100%, 50%)` : color;
      this.velocity = 5;
      this.exploded = false;
    }

    update() {
      if (this.y > this.targetY) {
        this.y -= this.velocity;
      } else if (!this.exploded) {
        this.explode();
        this.exploded = true;
      }
    }

    draw() {
      if (!this.exploded) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }

    explode() {
      for (let i = 0; i < 100; i++) {
        particles.push(new Particle(this.x, this.y, this.color));
      }
    }
  }

  class Particle {
    constructor(x, y, color) {
      this.x = x;
      this.y = y;
      this.color = color;
      this.velocity = {
        x: (Math.random() - 0.5) * 8,
        y: (Math.random() - 0.5) * 8
      };
      this.alpha = 1;
      this.decay = Math.random() * 0.02 + 0.01;
    }

    update() {
      this.velocity.y += 0.1;
      this.x += this.velocity.x;
      this.y += this.velocity.y;
      this.alpha -= this.decay;
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.beginPath();
      ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
      ctx.restore();
    }
  }

  function animate() {
    if (!ctx) return;
    
    ctx.fillStyle = 'rgba(10, 14, 39, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    fireworks.forEach((firework, index) => {
      firework.update();
      firework.draw();
      if (firework.exploded) {
        fireworks.splice(index, 1);
      }
    });

    particles.forEach((particle, index) => {
      particle.update();
      particle.draw();
      if (particle.alpha <= 0) {
        particles.splice(index, 1);
      }
    });

    animationId = requestAnimationFrame(animate);
  }

  function launchFirework() {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height * 0.5;
    fireworks.push(new Firework(x, y, selectedColor));
  }

  function startShow() {
    fireworksMessage.textContent = '🎆 Fireworks Show in Progress! 🎆';
    showInterval = setInterval(() => {
      launchFirework();
      if (Math.random() > 0.5) launchFirework();
    }, 800);
    animate();
  }

  function stopFireworks() {
    clearInterval(showInterval);
    cancelAnimationFrame(animationId);
    fireworks = [];
    particles = [];
    fireworksMessage.textContent = 'Click Launch to start the show! 🎆';
  }

  colorBtns?.forEach(btn => {
    btn.addEventListener('click', function() {
      colorBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      selectedColor = this.dataset.color;
    });
  });

  launchSingleBtn?.addEventListener('click', () => {
    launchFirework();
    if (!animationId) animate();
    fireworksMessage.textContent = '🎆 Beautiful! Launch more! 🎆';
  });

  launchShowBtn?.addEventListener('click', startShow);
  stopBtn?.addEventListener('click', stopFireworks);

  btnVirtualFireworks?.addEventListener('click', () => {
    if (fireworksSection.style.display === 'block') {
      hideFireworks();
    } else {
      showFireworks();
    }
  });
}

// ==================== INTERACTIVE STORY BOOK ====================
function initStoryBook() {
  const storySection = document.getElementById('story-book');
  const btnStoryBook = document.getElementById('btn-story-book');
  const leftContent = document.getElementById('left-content');
  const rightContent = document.getElementById('right-content');
  const prevBtn = document.getElementById('prev-page-btn');
  const nextBtn = document.getElementById('next-page-btn');
  const pageNumber = document.getElementById('page-number');
  const progressBar = document.getElementById('story-progress-bar');

  const story = [
    {
      left: '<h3>Chapter 1: The Beginning</h3><p>Once upon a birthday, in a world filled with joy and laughter, there lived someone truly special - that someone is YOU, ' + FRIEND_NAME + '!</p><p>From the very first moment you entered this world, you brought light, love, and endless smiles to everyone around you.</p>',
      right: '<p>This is not just any ordinary story - this is YOUR story. A tale of adventures, dreams, friendships, and all the amazing moments that make you who you are.</p><p>Turn the page to continue this magical journey... 📖✨</p>'
    },
    {
      left: '<h3>Chapter 2: Growing Up</h3><p>With each passing year, you grew wiser, kinder, and more wonderful. You learned to laugh at life\'s surprises and dance through challenges.</p>',
      right: '<p>You discovered your passions, made unforgettable memories, and touched countless hearts along the way. Every year added a new chapter to your incredible story.</p><p>"The best is yet to come!" whispered the stars above. ⭐</p>'
    },
    {
      left: '<h3>Chapter 3: Friendships</h3><p>Along your journey, you met amazing people who became cherished friends. Together, you created memories that would last forever.</p>',
      right: '<p>From late-night conversations to spontaneous adventures, from shared laughter to comforting hugs - these connections made life magical.</p><p>And among these treasures, our friendship shines brightest! 💫</p>'
    },
    {
      left: '<h3>Chapter 4: Dreams & Achievements</h3><p>You dared to dream big and worked hard to make those dreams reality. Every obstacle you overcame made you stronger.</p>',
      right: '<p>Your determination inspired others, your kindness healed hearts, and your smile brightened the darkest days.</p><p>You proved that anything is possible when you believe! 🌟</p>'
    },
    {
      left: '<h3>Chapter 5: This Special Day</h3><p>And now, we celebrate YOU! Today marks another year of your incredible journey, another chapter in your amazing story.</p>',
      right: '<p>This birthday is a reminder of how far you\'ve come and how much further you\'ll go. The adventure continues, and the best chapters are still unwritten!</p><p>Happy Birthday, ' + FRIEND_NAME + '! 🎂🎉</p>'
    }
  ];

  let currentPage = 0;

  function showStoryBook() {
    storySection.style.display = 'block';
    storySection.scrollIntoView({ behavior: 'smooth' });
    btnStoryBook?.classList.add('active');
    updatePage();
  }

  function hideStoryBook() {
    storySection.style.display = 'none';
    btnStoryBook?.classList.remove('active');
  }

  function updatePage() {
    leftContent.innerHTML = story[currentPage].left;
    rightContent.innerHTML = story[currentPage].right;
    pageNumber.textContent = `Page ${currentPage + 1} of ${story.length}`;
    progressBar.style.width = `${((currentPage + 1) / story.length) * 100}%`;

    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = currentPage === story.length - 1;

    if (currentPage === story.length - 1) {
      setTimeout(() => launchConfetti(), 500);
    }
  }

  prevBtn?.addEventListener('click', () => {
    if (currentPage > 0) {
      currentPage--;
      updatePage();
    }
  });

  nextBtn?.addEventListener('click', () => {
    if (currentPage < story.length - 1) {
      currentPage++;
      updatePage();
    }
  });

  btnStoryBook?.addEventListener('click', () => {
    if (storySection.style.display === 'block') {
      hideStoryBook();
    } else {
      showStoryBook();
    }
  });
}

// ==================== MUSIC COMPOSER ====================
function initMusicComposer() {
  const composerSection = document.getElementById('music-composer');
  const btnMusicComposer = document.getElementById('btn-music-composer');
  const pianoKeyboard = document.getElementById('piano-keyboard');
  const recordBtn = document.getElementById('record-music-btn');
  const stopRecordBtn = document.getElementById('stop-recording-music-btn');
  const playBtn = document.getElementById('play-recording-music-btn');
  const clearBtn = document.getElementById('clear-recording-music-btn');
  const recordingIndicator = document.getElementById('recording-indicator');
  const notesDisplay = document.getElementById('notes-display');
  const melodyBtns = document.querySelectorAll('.melody-btn');

  let audioContext;
  let isRecording = false;
  let recordedNotes = [];

  const notes = {
    'C': 261.63, 'C#': 277.18, 'D': 293.66, 'D#': 311.13,
    'E': 329.63, 'F': 349.23, 'F#': 369.99, 'G': 392.00,
    'G#': 415.30, 'A': 440.00, 'A#': 466.16, 'B': 493.88,
    'C2': 523.25
  };

  const presetMelodies = {
    happy: [
      { note: 'C', duration: 500 }, { note: 'C', duration: 200 },
      { note: 'D', duration: 700 }, { note: 'C', duration: 700 },
      { note: 'F', duration: 700 }, { note: 'E', duration: 1400 }
    ],
    twinkle: [
      { note: 'C', duration: 500 }, { note: 'C', duration: 500 },
      { note: 'G', duration: 500 }, { note: 'G', duration: 500 },
      { note: 'A', duration: 500 }, { note: 'A', duration: 500 },
      { note: 'G', duration: 1000 }
    ],
    jingle: [
      { note: 'E', duration: 500 }, { note: 'E', duration: 500 },
      { note: 'E', duration: 1000 }, { note: 'E', duration: 500 },
      { note: 'E', duration: 500 }, { note: 'E', duration: 1000 }
    ]
  };

  function showComposer() {
    composerSection.style.display = 'block';
    composerSection.scrollIntoView({ behavior: 'smooth' });
    btnMusicComposer?.classList.add('active');
    createPiano();
  }

  function hideComposer() {
    composerSection.style.display = 'none';
    btnMusicComposer?.classList.remove('active');
  }

  function createPiano() {
    if (pianoKeyboard.children.length > 0) return;

    Object.keys(notes).forEach(note => {
      const key = document.createElement('div');
      key.className = note.includes('#') ? 'piano-key black' : 'piano-key';
      key.dataset.note = note;
      
      const label = document.createElement('span');
      label.className = 'key-label';
      label.textContent = note;
      key.appendChild(label);

      key.addEventListener('click', () => playNote(note, key));
      pianoKeyboard.appendChild(key);
    });
  }

  function playNote(note, keyElement) {
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = notes[note];
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);

    keyElement.classList.add('active');
    setTimeout(() => keyElement.classList.remove('active'), 200);

    if (isRecording) {
      recordedNotes.push({ note, time: Date.now() });
      updateNotesDisplay();
    }
  }

  function updateNotesDisplay() {
    notesDisplay.textContent = recordedNotes.map(n => n.note).join(' - ') || 'Your melody will appear here... 🎵';
  }

  function startRecording() {
    isRecording = true;
    recordedNotes = [];
    recordingIndicator.classList.add('active');
    recordBtn.disabled = true;
    stopRecordBtn.disabled = false;
    notesDisplay.textContent = 'Recording... Play the keys! 🎹';
  }

  function stopRecording() {
    isRecording = false;
    recordingIndicator.classList.remove('active');
    recordBtn.disabled = false;
    stopRecordBtn.disabled = true;
    playBtn.disabled = recordedNotes.length === 0;
    clearBtn.disabled = recordedNotes.length === 0;
    updateNotesDisplay();
    showNotification('🎵 Recording saved!', 2000);
  }

  function playRecording() {
    if (recordedNotes.length === 0) return;

    const startTime = recordedNotes[0].time;
    recordedNotes.forEach((item, index) => {
      const delay = item.time - startTime;
      setTimeout(() => {
        const key = pianoKeyboard.querySelector(`[data-note="${item.note}"]`);
        playNote(item.note, key);
      }, delay);
    });
  }

  function playPresetMelody(melodyName) {
    const melody = presetMelodies[melodyName];
    let delay = 0;

    melody.forEach(item => {
      setTimeout(() => {
        const key = pianoKeyboard.querySelector(`[data-note="${item.note}"]`);
        playNote(item.note, key);
      }, delay);
      delay += item.duration;
    });
  }

  recordBtn?.addEventListener('click', startRecording);
  stopRecordBtn?.addEventListener('click', stopRecording);
  playBtn?.addEventListener('click', playRecording);
  clearBtn?.addEventListener('click', () => {
    recordedNotes = [];
    updateNotesDisplay();
    playBtn.disabled = true;
    clearBtn.disabled = true;
  });

  melodyBtns?.forEach(btn => {
    btn.addEventListener('click', function() {
      playPresetMelody(this.dataset.melody);
    });
  });

  btnMusicComposer?.addEventListener('click', () => {
    if (composerSection.style.display === 'block') {
      hideComposer();
    } else {
      showComposer();
    }
  });
}

// ==================== MAGIC 8-BALL ====================
function initMagic8Ball() {
  const ballSection = document.getElementById('magic-8ball');
  const btnMagic8Ball = document.getElementById('btn-magic-8ball');
  const eightBall = document.getElementById('eight-ball');
  const ballAnswer = document.getElementById('ball-answer');
  const questionInput = document.getElementById('ball-question');
  const shakeBtn = document.getElementById('shake-ball-btn');
  const historyList = document.getElementById('ball-history-list');

  const answers = [
    'It is certain! 🎯',
    'Without a doubt! ✨',
    'Yes definitely! 🌟',
    'You may rely on it! 💫',
    'As I see it, yes! 👍',
    'Most likely! ��',
    'Outlook good! 🌈',
    'Yes! 🎉',
    'Signs point to yes! ✅',
    'Reply hazy, try again ��️',
    'Ask again later ⏰',
    'Better not tell you now 🤐',
    'Cannot predict now 🔮',
    'Concentrate and ask again 🧘',
    'Don\'t count on it 🚫',
    'My reply is no ❌',
    'My sources say no 📛',
    'Outlook not so good 😕',
    'Very doubtful 🤔',
    'Absolutely! This year is yours! 🎂'
  ];

  function showMagic8Ball() {
    ballSection.style.display = 'block';
    ballSection.scrollIntoView({ behavior: 'smooth' });
    btnMagic8Ball?.classList.add('active');
  }

  function hideMagic8Ball() {
    ballSection.style.display = 'none';
    btnMagic8Ball?.classList.remove('active');
  }

  function shakeBall() {
    const question = questionInput.value.trim();
    if (!question) {
      alert('Please ask a question first! 💭');
      return;
    }

    ballAnswer.classList.remove('show');
    eightBall.classList.add('shaking');

    setTimeout(() => {
      eightBall.classList.remove('shaking');
      const answer = answers[Math.floor(Math.random() * answers.length)];
      ballAnswer.textContent = answer;
      ballAnswer.classList.add('show');

      addToHistory(question, answer);
      showNotification('🔮 The magic 8-ball has spoken!', 2000);
    }, 500);
  }

  function addToHistory(question, answer) {
    const historyItem = document.createElement('div');
    historyItem.className = 'history-item';
    historyItem.innerHTML = `
      <div class="history-question">Q: ${question}</div>
      <div class="history-answer">A: ${answer}</div>
    `;
    historyList.insertBefore(historyItem, historyList.firstChild);

    if (historyList.children.length > 5) {
      historyList.removeChild(historyList.lastChild);
    }
  }

  shakeBtn?.addEventListener('click', shakeBall);
  questionInput?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') shakeBall();
  });

  btnMagic8Ball?.addEventListener('click', () => {
    if (ballSection.style.display === 'block') {
      hideMagic8Ball();
    } else {
      showMagic8Ball();
    }
  });
}

// ==================== MOOD METER ====================
function initMoodMeter() {
  const moodSection = document.getElementById('mood-meter');
  const btnMoodMeter = document.getElementById('btn-mood-meter');
  const moodBtns = document.querySelectorAll('.mood-btn');
  const moodSelector = document.querySelector('.mood-selector');
  const moodResult = document.getElementById('mood-result');
  const moodEmoji = document.getElementById('mood-emoji');
  const moodTitle = document.getElementById('mood-title');
  const moodMessage = document.getElementById('mood-message');
  const moodSuggestions = document.getElementById('mood-suggestions');
  const changeMoodBtn = document.getElementById('change-mood-btn');
  const moodChart = document.getElementById('mood-chart');

  const moodData = {
    ecstatic: {
      title: "You're Ecstatic! 🤩",
      message: "What an amazing feeling! You're on top of the world today! Let's keep this incredible energy going!",
      suggestions: ['🎉 Celebrate with your favorite activity!', '📸 Capture this moment in a photo!', '🎵 Dance to your favorite song!', '💌 Share your joy with a friend!']
    },
    happy: {
      title: "You're Happy! 😄",
      message: "That's wonderful! Happiness looks good on you! Keep spreading those positive vibes!",
      suggestions: ['🌟 Do something you love!', '🎨 Express yourself creatively!', '🌸 Enjoy nature!', '😊 Smile at someone!']
    },
    good: {
      title: "You're Feeling Good! 😊",
      message: "Life is treating you well! Enjoy this peaceful, content feeling!",
      suggestions: ['📚 Read your favorite book!', '☕ Have a relaxing drink!', '🎮 Play a game!', '🎧 Listen to chill music!']
    },
    okay: {
      title: "You're Okay 😐",
      message: "It's alright to feel just okay sometimes. Every day doesn't have to be perfect!",
      suggestions: ['🚶 Take a walk!', '🧘 Try meditation!', '🎬 Watch something fun!', '💭 Journal your thoughts!']
    },
    sad: {
      title: "Feeling Down? 😢",
      message: "It's okay to feel sad. Remember, this too shall pass. You're stronger than you know!",
      suggestions: ['💖 Reach out to a friend!', '🎵 Listen to uplifting music!', '🌈 Do something that makes you smile!', '🤗 Practice self-care!']
    }
  };

  let moodHistory = JSON.parse(localStorage.getItem('moodHistory') || '[]');

  function showMoodMeter() {
    moodSection.style.display = 'block';
    moodSection.scrollIntoView({ behavior: 'smooth' });
    btnMoodMeter?.classList.add('active');
    drawMoodChart();
  }

  function hideMoodMeter() {
    moodSection.style.display = 'none';
    btnMoodMeter?.classList.remove('active');
  }

  function selectMood(mood, emoji) {
    const data = moodData[mood];
    
    moodSelector.style.display = 'none';
    moodResult.style.display = 'block';
    
    moodEmoji.textContent = emoji;
    moodTitle.textContent = data.title;
    moodMessage.textContent = data.message;
    
    moodSuggestions.innerHTML = '<ul>' + data.suggestions.map(s => `<li>${s}</li>`).join('') + '</ul>';
    
    saveMoodToHistory(mood);
    drawMoodChart();
    launchConfetti();
  }

  function saveMoodToHistory(mood) {
    moodHistory.push({ mood, date: new Date().toLocaleDateString(), time: new Date().toLocaleTimeString() });
    if (moodHistory.length > 10) moodHistory.shift();
    localStorage.setItem('moodHistory', JSON.stringify(moodHistory));
  }

  function drawMoodChart() {
    if (!moodChart) return;
    
    const ctx = moodChart.getContext('2d');
    const width = moodChart.width = moodChart.offsetWidth;
    const height = moodChart.height = 200;
    
    ctx.clearRect(0, 0, width, height);
    
    if (moodHistory.length === 0) {
      ctx.fillStyle = '#999';
      ctx.font = '16px Poppins';
      ctx.textAlign = 'center';
      ctx.fillText('No mood history yet!', width / 2, height / 2);
      return;
    }
    
    const moodColors = { ecstatic: '#FFD700', happy: '#4CAF50', good: '#2196F3', okay: '#FF9800', sad: '#9C27B0' };
    const barWidth = width / moodHistory.length;
    
    moodHistory.forEach((entry, index) => {
      const color = moodColors[entry.mood] || '#999';
      const barHeight = 150;
      
      ctx.fillStyle = color;
      ctx.fillRect(index * barWidth, height - barHeight, barWidth - 5, barHeight);
    });
  }

  moodBtns?.forEach(btn => {
    btn.addEventListener('click', function() {
      const mood = this.dataset.mood;
      const emoji = this.dataset.emoji;
      selectMood(mood, emoji);
    });
  });

  changeMoodBtn?.addEventListener('click', () => {
    moodSelector.style.display = 'block';
    moodResult.style.display = 'none';
  });

  btnMoodMeter?.addEventListener('click', () => {
    if (moodSection.style.display === 'block') {
      hideMoodMeter();
    } else {
      showMoodMeter();
    }
  });
}

// ==================== WORD CLOUD ====================
function initWordCloud() {
  const cloudSection = document.getElementById('word-cloud');
  const btnWordCloud = document.getElementById('btn-word-cloud');
  const cloudInput = document.getElementById('word-cloud-input');
  const generateBtn = document.getElementById('generate-cloud-btn');
  const randomizeBtn = document.getElementById('randomize-cloud-btn');
  const cloudCanvas = document.getElementById('word-cloud-canvas');
  const presetBtns = document.querySelectorAll('.preset-btn');

  const presets = {
    birthday: 'celebration joy happiness party cake balloons wishes dreams fun laughter friends family love memories special amazing wonderful fantastic incredible blessed grateful lucky excited cheerful delightful magical',
    dreams: 'success achievement goals ambition growth wisdom courage strength determination passion purpose vision adventure journey progress excellence innovation creativity inspiration transformation',
    positivity: 'love peace harmony kindness compassion gratitude hope faith trust believe smile laugh shine bright beautiful amazing wonderful blessed thankful happy joyful blessed radiant vibrant energetic'
  };

  const colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#00f2fe', '#43e97b', '#38f9d7', '#fa709a', '#fee140'];

  function showWordCloud() {
    cloudSection.style.display = 'block';
    cloudSection.scrollIntoView({ behavior: 'smooth' });
    btnWordCloud?.classList.add('active');
  }

  function hideWordCloud() {
    cloudSection.style.display = 'none';
    btnWordCloud?.classList.remove('active');
  }

  function generateCloud(text) {
    const words = text.split(/[\s,]+/).filter(w => w.length > 2);
    if (words.length === 0) {
      alert('Please enter some words!');
      return;
    }

    cloudCanvas.innerHTML = '';

    words.forEach(word => {
      const wordEl = document.createElement('span');
      wordEl.className = 'cloud-word';
      wordEl.textContent = word;
      
      const size = Math.random() * 2 + 1;
      wordEl.style.fontSize = `${size}rem`;
      wordEl.style.color = colors[Math.floor(Math.random() * colors.length)];
      wordEl.style.animationDelay = `${Math.random() * 2}s`;
      wordEl.style.transform = `rotate(${Math.random() * 20 - 10}deg)`;
      
      wordEl.addEventListener('click', function() {
        this.style.animation = 'none';
        setTimeout(() => this.remove(), 300);
        launchConfetti();
      });
      
      cloudCanvas.appendChild(wordEl);
    });

    showNotification('☁️ Word cloud generated!', 2000);
  }

  generateBtn?.addEventListener('click', () => {
    const text = cloudInput.value.trim();
    generateCloud(text);
  });

  randomizeBtn?.addEventListener('click', () => {
    const words = cloudCanvas.querySelectorAll('.cloud-word');
    words.forEach(word => {
      word.style.color = colors[Math.floor(Math.random() * colors.length)];
      word.style.fontSize = `${Math.random() * 2 + 1}rem`;
      word.style.transform = `rotate(${Math.random() * 20 - 10}deg)`;
    });
  });

  presetBtns?.forEach(btn => {
    btn.addEventListener('click', function() {
      const preset = presets[this.dataset.preset];
      cloudInput.value = preset;
      generateCloud(preset);
    });
  });

  btnWordCloud?.addEventListener('click', () => {
    if (cloudSection.style.display === 'block') {
      hideWordCloud();
    } else {
      showWordCloud();
    }
  });
}

// ==================== AI COMPLIMENT GENERATOR ====================
function initAICompliment() {
  const btnCompliment = document.getElementById('btn-ai-compliment');
  const complimentSection = document.getElementById('ai-compliment');
  const complimentText = document.getElementById('compliment-text');
  const categoryBtns = document.querySelectorAll('.category-btn');
  const historyList = document.getElementById('compliment-history-list');
  
  let currentCategory = 'all';
  let complimentHistory = [];
  
  const compliments = {
    personality: [
      "Your laugh is absolutely contagious! 😊",
      "You have the most incredible positive energy!",
      "Your kindness makes the world a better place",
      "You're such an authentic and genuine person",
      "Your confidence is truly inspiring!"
    ],
    talents: [
      "You're amazingly talented at everything you do!",
      "Your creativity knows no bounds",
      "You have such impressive skills!",
      "Your dedication to excellence is remarkable",
      "You make difficult things look effortless"
    ],
    friendship: [
      "You're the best friend anyone could ask for!",
      "Your friendship is one of life's greatest gifts",
      "You always know how to make people smile",
      "You're such a caring and loyal friend",
      "Your presence makes everything more fun!"
    ],
    humor: [
      "Your sense of humor is absolutely brilliant!",
      "You always know how to lighten the mood",
      "Your jokes never fail to make everyone laugh",
      "You have the most perfect comic timing",
      "You're the funniest person I know!"
    ]
  };
  
  const allCompliments = Object.values(compliments).flat();
  
  function showCompliment() {
    complimentSection.style.display = 'block';
    complimentSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    generateCompliment();
  }
  
  function hideCompliment() {
    complimentSection.style.display = 'none';
  }
  
  function generateCompliment() {
    let pool = currentCategory === 'all' ? allCompliments : compliments[currentCategory];
    const randomCompliment = pool[Math.floor(Math.random() * pool.length)];
    
    complimentText.textContent = randomCompliment;
    complimentText.style.animation = 'none';
    setTimeout(() => {
      complimentText.style.animation = 'fadeInScale 0.5s ease-out';
    }, 10);
    
    // Add to history
    complimentHistory.unshift(randomCompliment);
    if (complimentHistory.length > 10) complimentHistory.pop();
    
    updateHistory();
  }
  
  function updateHistory() {
    historyList.innerHTML = complimentHistory
      .map(c => `<div class="compliment-item">${c}</div>`)
      .join('');
  }
  
  categoryBtns?.forEach(btn => {
    btn.addEventListener('click', function() {
      categoryBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      currentCategory = this.dataset.category;
      generateCompliment();
    });
  });
  
  btnCompliment?.addEventListener('click', () => {
    if (complimentSection.style.display === 'block') {
      hideCompliment();
    } else {
      showCompliment();
    }
  });
}

// ==================== BIRTHDAY BINGO ====================
function initBirthdayBingo() {
  const btnBingo = document.getElementById('btn-birthday-bingo');
  const bingoSection = document.getElementById('birthday-bingo');
  const bingoBoard = document.getElementById('bingo-board');
  const btnNewGame = document.getElementById('btn-new-game');
  const btnAutoMark = document.getElementById('btn-auto-mark');
  const markedCount = document.getElementById('marked-count');
  const linesCount = document.getElementById('lines-count');
  const bingoWinner = document.getElementById('bingo-winner');
  
  const bingoWords = [
    'Cake', 'Candles', 'Balloons', 'Gifts', 'Party Hat',
    'Confetti', 'Music', 'Dancing', 'Friends', 'Family',
    'Wishes', 'Surprise', 'Celebrate', 'Fun', 'Joy',
    'Laughter', 'Memories', 'Sparkle', 'Cheer', 'Smile',
    'Happy', 'Special', 'Blessed', 'Amazing', 'Wonderful'
  ];
  
  let board = [];
  
  function showBingo() {
    bingoSection.style.display = 'block';
    bingoSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (board.length === 0) createNewGame();
  }
  
  function hideBingo() {
    bingoSection.style.display = 'none';
  }
  
  function createNewGame() {
    bingoWinner.style.display = 'none';
    board = [];
    const shuffled = [...bingoWords].sort(() => Math.random() - 0.5);
    
    for (let i = 0; i < 25; i++) {
      if (i === 12) {
        board.push({ text: 'FREE', marked: true, isFree: true });
      } else {
        board.push({ text: shuffled[i >= 12 ? i - 1 : i], marked: false, isFree: false });
      }
    }
    
    renderBoard();
    updateStats();
  }
  
  function renderBoard() {
    bingoBoard.innerHTML = board.map((cell, index) => `
      <div class="bingo-cell ${cell.marked ? 'marked' : ''} ${cell.isFree ? 'free' : ''}"
           data-index="${index}">
        ${cell.text}
      </div>
    `).join('');
    
    document.querySelectorAll('.bingo-cell').forEach(cell => {
      cell.addEventListener('click', function() {
        const index = parseInt(this.dataset.index);
        if (!board[index].isFree) {
          board[index].marked = !board[index].marked;
          this.classList.toggle('marked');
          updateStats();
          checkBingo();
        }
      });
    });
  }
  
  function updateStats() {
    const marked = board.filter(c => c.marked).length;
    markedCount.textContent = marked;
    
    const lines = checkLines();
    linesCount.textContent = lines;
  }
  
  function checkLines() {
    let count = 0;
    
    // Check rows
    for (let i = 0; i < 5; i++) {
      if (board.slice(i * 5, i * 5 + 5).every(c => c.marked)) count++;
    }
    
    // Check columns
    for (let i = 0; i < 5; i++) {
      if ([0, 1, 2, 3, 4].every(row => board[row * 5 + i].marked)) count++;
    }
    
    // Check diagonals
    if ([0, 6, 12, 18, 24].every(i => board[i].marked)) count++;
    if ([4, 8, 12, 16, 20].every(i => board[i].marked)) count++;
    
    return count;
  }
  
  function checkBingo() {
    if (checkLines() >= 5) {
      bingoWinner.style.display = 'block';
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  }
  
  function autoMark() {
    const unmarked = board.filter(c => !c.marked && !c.isFree);
    if (unmarked.length > 0) {
      const random = unmarked[Math.floor(Math.random() * unmarked.length)];
      const index = board.indexOf(random);
      board[index].marked = true;
      renderBoard();
      updateStats();
      checkBingo();
    }
  }
  
  btnNewGame?.addEventListener('click', createNewGame);
  btnAutoMark?.addEventListener('click', autoMark);
  
  btnBingo?.addEventListener('click', () => {
    if (bingoSection.style.display === 'block') {
      hideBingo();
    } else {
      showBingo();
    }
  });
}

// ==================== SCRATCH CARD ====================
function initScratchCard() {
  const btnScratch = document.getElementById('btn-scratch-card');
  const scratchSection = document.getElementById('scratch-card');
  const canvas = document.getElementById('scratch-canvas');
  const ctx = canvas.getContext('2d');
  const scratchPercentage = document.getElementById('scratch-percentage');
  const btnNewCard = document.getElementById('btn-new-card');
  const prizeEmoji = document.querySelector('.prize-emoji');
  const prizeText = document.querySelector('.prize-text');
  const prizeMessage = document.querySelector('.prize-message');
  
  const prizes = [
    { emoji: '🎂', text: 'Birthday Cake', message: 'Sweet celebration awaits!' },
    { emoji: '🎁', text: 'Special Gift', message: 'A surprise is coming your way!' },
    { emoji: '🎉', text: 'Party Time', message: 'Get ready to celebrate!' },
    { emoji: '🌟', text: 'Star Prize', message: 'You shine so bright!' },
    { emoji: '💝', text: 'Love & Joy', message: 'Filled with happiness!' },
    { emoji: '🎈', text: 'Balloon Bunch', message: 'Float on happiness!' },
    { emoji: '✨', text: 'Magic Wish', message: 'Your wish is granted!' },
    { emoji: '🏆', text: 'Champion', message: 'You are a winner!' }
  ];
  
  let isScratching = false;
  let scratchedPixels = 0;
  
  function showScratch() {
    scratchSection.style.display = 'block';
    scratchSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    createNewCard();
  }
  
  function hideScratch() {
    scratchSection.style.display = 'none';
  }
  
  function createNewCard() {
    canvas.width = 400;
    canvas.height = 300;
    scratchedPixels = 0;
    
    // Random prize
    const prize = prizes[Math.floor(Math.random() * prizes.length)];
    prizeEmoji.textContent = prize.emoji;
    prizeText.textContent = prize.text;
    prizeMessage.textContent = prize.message;
    
    // Draw scratch surface
    ctx.fillStyle = '#silver';
    ctx.fillRect(0, 0, 400, 300);
    
    ctx.fillStyle = '#999';
    ctx.font = 'bold 30px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('SCRATCH HERE', 200, 150);
    ctx.fillText('🎂 WIN A PRIZE 🎂', 200, 200);
    
    updatePercentage();
  }
  
  function scratch(x, y) {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 25, 0, Math.PI * 2);
    ctx.fill();
    
    calculateScratched();
  }
  
  function calculateScratched() {
    const imageData = ctx.getImageData(0, 0, 400, 300);
    let transparent = 0;
    
    for (let i = 3; i < imageData.data.length; i += 4) {
      if (imageData.data[i] === 0) transparent++;
    }
    
    scratchedPixels = Math.floor((transparent / (400 * 300)) * 100);
    updatePercentage();
    
    if (scratchedPixels > 50) {
      ctx.clearRect(0, 0, 400, 300);
    }
  }
  
  function updatePercentage() {
    scratchPercentage.textContent = `${scratchedPixels}%`;
  }
  
  canvas.addEventListener('mousedown', (e) => {
    isScratching = true;
    const rect = canvas.getBoundingClientRect();
    scratch(e.clientX - rect.left, e.clientY - rect.top);
  });
  
  canvas.addEventListener('mousemove', (e) => {
    if (isScratching) {
      const rect = canvas.getBoundingClientRect();
      scratch(e.clientX - rect.left, e.clientY - rect.top);
    }
  });
  
  canvas.addEventListener('mouseup', () => {
    isScratching = false;
  });
  
  canvas.addEventListener('touchstart', (e) => {
    e.preventDefault();
    isScratching = true;
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches[0];
    scratch(touch.clientX - rect.left, touch.clientY - rect.top);
  });
  
  canvas.addEventListener('touchmove', (e) => {
    e.preventDefault();
    if (isScratching) {
      const rect = canvas.getBoundingClientRect();
      const touch = e.touches[0];
      scratch(touch.clientX - rect.left, touch.clientY - rect.top);
    }
  });
  
  canvas.addEventListener('touchend', () => {
    isScratching = false;
  });
  
  btnNewCard?.addEventListener('click', createNewCard);
  
  btnScratch?.addEventListener('click', () => {
    if (scratchSection.style.display === 'block') {
      hideScratch();
    } else {
      showScratch();
    }
  });
}

// ==================== MEMORY LANE ====================
function initMemoryLane() {
  const btnMemoryLane = document.getElementById('btn-memory-lane');
  const memorySection = document.getElementById('memory-lane');
  const timeline = document.getElementById('memory-timeline');
  const btnAddMemory = document.getElementById('btn-add-memory');
  const btnPlayMemories = document.getElementById('btn-play-memories');
  
  const defaultMemories = [
    { date: '2010', text: 'The day we first met - an unforgettable beginning!' },
    { date: '2015', text: 'That amazing adventure we had together!' },
    { date: '2018', text: 'Remember when we laughed until we cried?' },
    { date: '2020', text: 'Through thick and thin, always together' },
    { date: '2023', text: 'Creating beautiful memories every day' },
    { date: 'Today', text: 'Celebrating another amazing year of your life!' }
  ];
  
  let memories = [...defaultMemories];
  let playInterval = null;
  
  function showMemoryLane() {
    memorySection.style.display = 'block';
    memorySection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    renderTimeline();
  }
  
  function hideMemoryLane() {
    memorySection.style.display = 'none';
    if (playInterval) clearInterval(playInterval);
  }
  
  function renderTimeline() {
    timeline.innerHTML = memories.map(memory => `
      <div class="memory-item">
        <div class="memory-content">
          <div class="memory-date">${memory.date}</div>
          <div class="memory-text">${memory.text}</div>
        </div>
      </div>
    `).join('');
  }
  
  function addMemory() {
    const date = prompt('Enter a date or year:');
    const text = prompt('Enter your memory:');
    
    if (date && text) {
      memories.push({ date, text });
      renderTimeline();
      
      // Scroll to new memory
      setTimeout(() => {
        const items = timeline.querySelectorAll('.memory-item');
        items[items.length - 1].scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
  }
  
  function playMemories() {
    const items = timeline.querySelectorAll('.memory-item');
    let index = 0;
    
    if (playInterval) {
      clearInterval(playInterval);
      playInterval = null;
      btnPlayMemories.textContent = '▶ Play Memories';
      return;
    }
    
    btnPlayMemories.textContent = '⏸ Pause';
    
    playInterval = setInterval(() => {
      items[index].scrollIntoView({ behavior: 'smooth', block: 'center' });
      items[index].style.transform = 'scale(1.05)';
      
      setTimeout(() => {
        items[index].style.transform = 'scale(1)';
      }, 1000);
      
      index++;
      if (index >= items.length) {
        clearInterval(playInterval);
        playInterval = null;
        btnPlayMemories.textContent = '▶ Play Memories';
      }
    }, 3000);
  }
  
  btnAddMemory?.addEventListener('click', addMemory);
  btnPlayMemories?.addEventListener('click', playMemories);
  
  btnMemoryLane?.addEventListener('click', () => {
    if (memorySection.style.display === 'block') {
      hideMemoryLane();
    } else {
      showMemoryLane();
    }
  });
}

// ==================== WISHES TREE ====================
function initWishesTree() {
  const btnTree = document.getElementById('btn-birthday-wishes-tree');
  const treeSection = document.getElementById('birthday-wishes-tree');
  const wishInput = document.getElementById('wish-input');
  const btnAddWish = document.getElementById('btn-add-wish');
  const wishesCountSpan = document.getElementById('wishes-count');
  const treeSvg = document.getElementById('wishes-tree');
  const treeCrown = treeSvg.querySelector('.tree-crown');
  
  let wishes = [];
  
  const wishColors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2'];
  
  function showTree() {
    treeSection.style.display = 'block';
    treeSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  
  function hideTree() {
    treeSection.style.display = 'none';
  }
  
  function addWish() {
    const wishText = wishInput.value.trim();
    if (!wishText) return;
    
    wishes.push(wishText);
    
    // Random position on tree
    const x = 150 + Math.random() * 500;
    const y = 50 + Math.random() * 350;
    const color = wishColors[Math.floor(Math.random() * wishColors.length)];
    
    // Create wish ornament
    const wishGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    wishGroup.classList.add('tree-wish');
    wishGroup.innerHTML = `
      <circle cx="${x}" cy="${y}" r="15" fill="${color}" opacity="0.9"/>
      <text x="${x}" y="${y + 5}" text-anchor="middle" fill="white" font-size="20">🎁</text>
    `;
    
    wishGroup.addEventListener('click', function() {
      alert(`Wish: ${wishText}`);
    });
    
    treeCrown.appendChild(wishGroup);
    
    // Update count
    wishesCountSpan.textContent = wishes.length;
    
    // Clear input
    wishInput.value = '';
    
    // Animation
    wishGroup.style.opacity = '0';
    setTimeout(() => {
      wishGroup.style.opacity = '1';
      wishGroup.style.transition = 'opacity 0.5s ease-in';
    }, 10);
  }
  
  btnAddWish?.addEventListener('click', addWish);
  
  wishInput?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addWish();
  });
  
  btnTree?.addEventListener('click', () => {
    if (treeSection.style.display === 'block') {
      hideTree();
    } else {
      showTree();
    }
  });
}

// ==================== CONFETTI CANNON ====================
function initConfettiCannon() {
  const btnCannon = document.getElementById('btn-confetti-cannon');
  const cannonSection = document.getElementById('confetti-cannon');
  const canvas = document.getElementById('cannon-canvas');
  const ctx = canvas.getContext('2d');
  const cannonGun = document.querySelector('.cannon-gun');
  const btnFire = document.getElementById('btn-fire');
  const btnRapidFire = document.getElementById('btn-rapid-fire');
  const btnMegaBlast = document.getElementById('btn-mega-blast');
  const shotsCount = document.getElementById('shots-count');
  const powerSlider = document.getElementById('cannon-power');
  const powerValue = document.getElementById('power-value');
  
  let particles = [];
  let shots = 0;
  let animationId = null;
  let rapidInterval = null;
  
  canvas.width = canvas.offsetWidth;
  canvas.height = 400;
  
  class Particle {
    constructor(x, y, power) {
      this.x = x;
      this.y = y;
      this.vx = (Math.random() - 0.5) * power * 0.3;
      this.vy = -Math.random() * power * 0.2 - 5;
      this.gravity = 0.15;
      this.size = Math.random() * 8 + 4;
      this.color = `hsl(${Math.random() * 360}, 100%, 50%)`;
      this.rotation = Math.random() * 360;
      this.rotationSpeed = (Math.random() - 0.5) * 10;
      this.life = 1;
      this.decay = 0.01;
    }
    
    update() {
      this.vy += this.gravity;
      this.x += this.vx;
      this.y += this.vy;
      this.rotation += this.rotationSpeed;
      this.life -= this.decay;
    }
    
    draw() {
      ctx.save();
      ctx.globalAlpha = this.life;
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation * Math.PI / 180);
      ctx.fillStyle = this.color;
      ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
      ctx.restore();
    }
  }
  
  function showCannon() {
    cannonSection.style.display = 'block';
    cannonSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    startAnimation();
  }
  
  function hideCannon() {
    cannonSection.style.display = 'none';
    stopAnimation();
  }
  
  function fire(count = 50) {
    const power = parseInt(powerSlider.value);
    const startX = canvas.width / 2;
    const startY = canvas.height - 60;
    
    for (let i = 0; i < count; i++) {
      particles.push(new Particle(startX, startY, power));
    }
    
    shots++;
    shotsCount.textContent = shots;
    
    // Recoil animation
    cannonGun.classList.add('firing');
    setTimeout(() => {
      cannonGun.classList.remove('firing');
    }, 300);
  }
  
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles = particles.filter(p => {
      p.update();
      p.draw();
      return p.life > 0 && p.y < canvas.height;
    });
    
    animationId = requestAnimationFrame(animate);
  }
  
  function startAnimation() {
    if (!animationId) animate();
  }
  
  function stopAnimation() {
    if (animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
    if (rapidInterval) {
      clearInterval(rapidInterval);
      rapidInterval = null;
    }
  }
  
  function rapidFire() {
    if (rapidInterval) {
      clearInterval(rapidInterval);
      rapidInterval = null;
      btnRapidFire.textContent = '🔥 Rapid Fire';
    } else {
      rapidInterval = setInterval(() => fire(30), 200);
      btnRapidFire.textContent = '⏸ Stop';
    }
  }
  
  function megaBlast() {
    fire(200);
    setTimeout(() => fire(200), 100);
    setTimeout(() => fire(200), 200);
  }
  
  powerSlider?.addEventListener('input', function() {
    powerValue.textContent = this.value;
  });
  
  btnFire?.addEventListener('click', () => fire(50));
  btnRapidFire?.addEventListener('click', rapidFire);
  btnMegaBlast?.addEventListener('click', megaBlast);
  
  btnCannon?.addEventListener('click', () => {
    if (cannonSection.style.display === 'block') {
      hideCannon();
    } else {
      showCannon();
    }
  });
}


// ==================== WISH CARD & GIFT INTERACTIONS ====================
function initWishCardGift() {
  const btnOpenCard = document.querySelector('.btn-open-card');
  const btnCloseCard = document.querySelector('.btn-close-card');
  const cardFront = document.querySelector('.card-front');
  const cardInside = document.querySelector('.card-inside');
  const giftBox = document.getElementById('gift-box');
  const giftContent = document.getElementById('gift-content');
  const btnRewrap = document.querySelector('.btn-rewrap-gift');
  
  // Open Birthday Card
  btnOpenCard?.addEventListener('click', () => {
    cardFront.style.display = 'none';
    cardInside.style.display = 'block';
    
    // Play confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  });
  
  // Close Birthday Card
  btnCloseCard?.addEventListener('click', () => {
    cardInside.style.display = 'none';
    cardFront.style.display = 'block';
  });
  
  // Unwrap Gift Box
  giftBox?.addEventListener('click', function() {
    if (!this.classList.contains('unwrapping')) {
      this.classList.add('unwrapping');
      
      setTimeout(() => {
        this.style.display = 'none';
        giftContent.style.display = 'block';
        
        // Play confetti
        confetti({
          particleCount: 150,
          spread: 90,
          origin: { y: 0.7 }
        });
      }, 600);
    }
  });
  
  // Rewrap Gift
  btnRewrap?.addEventListener('click', () => {
    giftContent.style.display = 'none';
    giftBox.style.display = 'block';
    giftBox.classList.remove('unwrapping');
  });
}


// ==================== BIRTHDAY COUNTDOWN CLOCK ====================
function initBirthdayClock() {
  const targetDate = new Date('2025-12-14T00:00:00');
  const clockSegments = {
    months: document.getElementById('months'),
    days: document.getElementById('days'),
    hours: document.getElementById('hours'),
    minutes: document.getElementById('minutes'),
    seconds: document.getElementById('seconds')
  };
  const clockMessage = document.getElementById('clock-message');

  function updateClock() {
    const now = new Date();
    const diff = targetDate - now;

    if (diff <= 0) {
      clockMessage.textContent = '🎉 IT\'S YOUR BIRTHDAY! 🎉';
      clockMessage.style.fontSize = '2rem';
      Object.values(clockSegments).forEach(el => el.textContent = '00');
      return;
    }

    const months = Math.floor(diff / (1000 * 60 * 60 * 24 * 30));
    const days = Math.floor((diff % (1000 * 60 * 60 * 24 * 30)) / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    clockSegments.months.textContent = months.toString().padStart(2, '0');
    clockSegments.days.textContent = days.toString().padStart(2, '0');
    clockSegments.hours.textContent = hours.toString().padStart(2, '0');
    clockSegments.minutes.textContent = minutes.toString().padStart(2, '0');
    clockSegments.seconds.textContent = seconds.toString().padStart(2, '0');

    if (months === 0 && days < 7) {
      clockMessage.textContent = 'Almost there! 🎂';
    } else if (months === 0 && days < 30) {
      clockMessage.textContent = 'Less than a month to go! 🎈';
    } else {
      clockMessage.textContent = 'Counting down to your special day! ✨';
    }
  }

  updateClock();
  setInterval(updateClock, 1000);
}

// ==================== VIRTUAL CAKE BUILDER ====================
function initCakeBuilder() {
  const cakeLayers = document.querySelector('.cake-layers');
  const cakeCandles = document.querySelector('.cake-candles');
  const cakeToppings = document.querySelector('.cake-toppings');
  
  let currentFlavor = 'chocolate';
  let candleCount = 5;
  let layerCount = 3;
  let toppings = [];
  let candlesLit = false;

  // Flavor buttons
  document.querySelectorAll('.flavor-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentFlavor = btn.dataset.flavor;
      updateCakeLayers();
    });
  });

  // Candle controls
  document.getElementById('add-candle').addEventListener('click', () => {
    if (candleCount < 25) {
      candleCount++;
      updateCandles();
    }
  });

  document.getElementById('remove-candle').addEventListener('click', () => {
    if (candleCount > 0) {
      candleCount--;
      updateCandles();
    }
  });

  document.getElementById('light-candles').addEventListener('click', () => {
    candlesLit = !candlesLit;
    updateCandles();
    document.getElementById('light-candles').textContent = candlesLit ? '💨 Blow Out' : '🔥 Light Candles';
  });

  // Layer controls
  document.getElementById('add-layer').addEventListener('click', () => {
    if (layerCount < 5) {
      layerCount++;
      updateCakeLayers();
    }
  });

  document.getElementById('remove-layer').addEventListener('click', () => {
    if (layerCount > 1) {
      layerCount--;
      updateCakeLayers();
    }
  });

  // Topping buttons
  document.querySelectorAll('.topping-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const topping = btn.dataset.topping;
      if (toppings.includes(topping)) {
        toppings = toppings.filter(t => t !== topping);
      } else {
        toppings.push(topping);
      }
      updateToppings();
    });
  });

  // Finish cake
  document.getElementById('finish-cake').addEventListener('click', () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 }
    });
    showNotification('🎂 Your beautiful cake is ready!', 'success');
  });

  function updateCakeLayers() {
    cakeLayers.innerHTML = '';
    for (let i = 0; i < layerCount; i++) {
      const layer = document.createElement('div');
      layer.className = `cake-layer layer-${currentFlavor}`;
      layer.style.width = `${220 - i * 30}px`;
      cakeLayers.appendChild(layer);
    }
  }

  function updateCandles() {
    cakeCandles.innerHTML = '';
    for (let i = 0; i < candleCount; i++) {
      const candle = document.createElement('div');
      candle.className = 'candle';
      if (candlesLit) {
        const flame = document.createElement('div');
        flame.className = 'candle-flame';
        flame.textContent = '🔥';
        candle.appendChild(flame);
      }
      cakeCandles.appendChild(candle);
    }
  }

  function updateToppings() {
    cakeToppings.innerHTML = '';
    toppings.forEach(topping => {
      const toppingEl = document.createElement('span');
      toppingEl.className = 'topping';
      toppingEl.textContent = topping;
      cakeToppings.appendChild(toppingEl);
    });
  }

  // Initialize
  updateCakeLayers();
  updateCandles();
}

// ==================== BIRTHDAY FORTUNE TELLER ====================
function initFortuneTeller() {
  const crystalBall = document.querySelector('.crystal-ball');
  const fortuneText = document.getElementById('fortune-text');
  const fortuneHistory = document.getElementById('fortune-history-list');

  const fortunes = [
    "This year will bring you unexpected joy and laughter! 🌟",
    "A wonderful surprise awaits you in the coming months! 🎁",
    "You'll make memories that last a lifetime this year! 📸",
    "An amazing adventure is heading your way! 🗺️",
    "Your creativity will flourish like never before! 🎨",
    "New friendships will brighten your days ahead! 👫",
    "Success and happiness are written in your stars! ⭐",
    "You'll discover a hidden talent this year! 🎭",
    "Love and laughter will fill your year! 💕",
    "A dream you've had will finally come true! ✨",
    "Your kindness will return to you tenfold! 🌈",
    "An exciting opportunity will knock on your door! 🚪",
    "You'll inspire others with your amazing spirit! 🌟",
    "Travel and new experiences await you! ✈️",
    "Your hard work will pay off beautifully! 🏆",
    "You'll overcome challenges with grace! 💪",
    "Magic and wonder will follow you this year! 🔮",
    "Your smile will light up countless days! 😊",
    "You'll create something truly special! 🎪",
    "Happiness will find you in unexpected places! 🎊"
  ];

  let fortuneHistoryArray = [];

  crystalBall.addEventListener('click', () => {
    const randomFortune = fortunes[Math.floor(Math.random() * fortunes.length)];
    
    // Animate crystal ball
    crystalBall.style.transform = 'scale(0.95) rotate(5deg)';
    setTimeout(() => {
      crystalBall.style.transform = 'scale(1) rotate(0deg)';
    }, 200);

    // Update fortune text
    fortuneText.style.opacity = '0';
    setTimeout(() => {
      fortuneText.textContent = randomFortune;
      fortuneText.style.opacity = '1';
    }, 300);

    // Add to history
    fortuneHistoryArray.unshift(randomFortune);
    if (fortuneHistoryArray.length > 5) fortuneHistoryArray.pop();
    
    updateFortuneHistory();
  });

  function updateFortuneHistory() {
    fortuneHistory.innerHTML = '';
    fortuneHistoryArray.forEach(fortune => {
      const item = document.createElement('div');
      item.className = 'fortune-item';
      item.textContent = fortune;
      fortuneHistory.appendChild(item);
    });
  }
}

// ==================== BIRTHDAY PERSONALITY QUIZ ====================
function initBirthdayQuiz() {
  const quizData = [
    {
      question: "How do you prefer to celebrate your birthday?",
      options: [
        { text: "Big party with lots of people! 🎉", type: "party" },
        { text: "Quiet dinner with close friends 🍽️", type: "thoughtful" },
        { text: "Adventure or trying something new 🎢", type: "adventure" },
        { text: "Creative activity or workshop 🎨", type: "creative" }
      ]
    },
    {
      question: "What's your ideal birthday gift?",
      options: [
        { text: "Concert or event tickets 🎫", type: "party" },
        { text: "Handwritten letter or memory book 💌", type: "thoughtful" },
        { text: "Experience or adventure package 🏔️", type: "adventure" },
        { text: "Art supplies or DIY kit 🎭", type: "creative" }
      ]
    },
    {
      question: "What's your birthday wish?",
      options: [
        { text: "Make this year the most fun ever! 🎊", type: "party" },
        { text: "Deepen connections with loved ones 💕", type: "thoughtful" },
        { text: "Travel to new places 🌍", type: "adventure" },
        { text: "Learn a new skill or hobby 📚", type: "creative" }
      ]
    },
    {
      question: "How do you want to feel on your birthday?",
      options: [
        { text: "Energized and excited! ⚡", type: "party" },
        { text: "Loved and appreciated 🥰", type: "thoughtful" },
        { text: "Thrilled and alive! 🌟", type: "adventure" },
        { text: "Inspired and creative 💡", type: "creative" }
      ]
    },
    {
      question: "What's your birthday morning routine?",
      options: [
        { text: "Wake up ready to party! 🎺", type: "party" },
        { text: "Enjoy a peaceful moment of gratitude 🙏", type: "thoughtful" },
        { text: "Start with an adventure 🚴", type: "adventure" },
        { text: "Create or journal my thoughts ✍️", type: "creative" }
      ]
    }
  ];

  const personalities = {
    party: {
      emoji: "🎉",
      title: "The Party Animal",
      description: "You're the life of the party! You love celebrating with energy, music, and surrounded by friends. Your birthday is the perfect excuse to bring everyone together for an unforgettable time!"
    },
    thoughtful: {
      emoji: "💝",
      title: "The Thoughtful Soul",
      description: "You cherish meaningful connections and heartfelt moments. Your ideal birthday is filled with love, appreciation, and quality time with the people who matter most to you."
    },
    adventure: {
      emoji: "🌟",
      title: "The Adventure Seeker",
      description: "You crave excitement and new experiences! Your birthday is an opportunity to try something you've never done before and create thrilling memories."
    },
    creative: {
      emoji: "🎨",
      title: "The Creative Spirit",
      description: "You see your birthday as a chance for inspiration and self-expression. You love celebrating through art, creativity, and bringing your imagination to life!"
    }
  };

  let currentQuestion = 0;
  let answers = { party: 0, thoughtful: 0, adventure: 0, creative: 0 };

  const questionEl = document.querySelector('.quiz-question');
  const optionsEl = document.querySelector('.quiz-options');
  const progressFill = document.querySelector('.progress-fill');
  const progressText = document.querySelector('.progress-text');
  const resultEl = document.querySelector('.quiz-result');
  const resultEmoji = document.querySelector('.result-emoji');
  const resultTitle = document.getElementById('result-title');
  const resultDescription = document.getElementById('result-description');
  const retakeBtn = document.getElementById('retake-quiz');

  function showQuestion() {
    const question = quizData[currentQuestion];
    questionEl.querySelector('h3').textContent = question.question;
    
    optionsEl.innerHTML = '';
    question.options.forEach((option, index) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-option';
      btn.textContent = option.text;
      btn.addEventListener('click', () => selectAnswer(option.type));
      optionsEl.appendChild(btn);
    });

    updateProgress();
  }

  function selectAnswer(type) {
    answers[type]++;
    currentQuestion++;

    if (currentQuestion < quizData.length) {
      showQuestion();
    } else {
      showResult();
    }
  }

  function updateProgress() {
    const progress = ((currentQuestion) / quizData.length) * 100;
    progressFill.style.width = `${progress}%`;
    progressText.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
  }

  function showResult() {
    // Find dominant personality type
    const dominantType = Object.keys(answers).reduce((a, b) => 
      answers[a] > answers[b] ? a : b
    );
    
    const personality = personalities[dominantType];

    // Hide question, show result
    questionEl.style.display = 'none';
    resultEl.style.display = 'block';

    resultEmoji.textContent = personality.emoji;
    resultTitle.textContent = personality.title;
    resultDescription.textContent = personality.description;

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  }

  retakeBtn.addEventListener('click', () => {
    currentQuestion = 0;
    answers = { party: 0, thoughtful: 0, adventure: 0, creative: 0 };
    questionEl.style.display = 'block';
    resultEl.style.display = 'none';
    showQuestion();
  });

  // Initialize
  showQuestion();
}

// ==================== BIRTHDAY WISHES JAR ====================
function initWishesJar() {
  const jarWishes = document.querySelector('.jar-wishes');
  const wishInput = document.getElementById('wish-jar-input');
  const addWishBtn = document.getElementById('add-wish-jar');
  const wishCount = document.getElementById('wish-jar-count');

  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#A29BFE', '#FD79A8'];
  let wishes = [];

  addWishBtn.addEventListener('click', addWish);
  wishInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addWish();
  });

  function addWish() {
    const wishText = wishInput.value.trim();
    if (!wishText) return;

    wishes.push(wishText);
    
    const wishPaper = document.createElement('div');
    wishPaper.className = 'wish-paper';
    wishPaper.textContent = wishText;
    wishPaper.style.borderLeftColor = colors[Math.floor(Math.random() * colors.length)];
    
    jarWishes.appendChild(wishPaper);
    
    wishInput.value = '';
    wishCount.textContent = wishes.length;

    // Small confetti burst
    confetti({
      particleCount: 20,
      spread: 40,
      origin: { y: 0.4 }
    });
  }
}

// ==================== BIRTHDAY SLOT MACHINE ====================
function initSlotMachine() {
  const spinBtn = document.getElementById('spin-btn');
  const reels = [
    document.getElementById('reel1'),
    document.getElementById('reel2'),
    document.getElementById('reel3')
  ];
  const resultEl = document.getElementById('slot-result');

  const symbols = ['🎂', '🎁', '🎉', '🎈', '⭐', '🎊', '🍰', '��'];
  let isSpinning = false;

  spinBtn.addEventListener('click', spin);

  function spin() {
    if (isSpinning) return;
    isSpinning = true;
    spinBtn.disabled = true;
    resultEl.textContent = '';

    // Start spinning animation
    reels.forEach(reel => reel.classList.add('spinning'));

    // Spin each reel for different durations
    const spinDurations = [2000, 2500, 3000];
    const results = [];

    reels.forEach((reel, index) => {
      let spins = 0;
      const spinInterval = setInterval(() => {
        const randomSymbol = symbols[Math.floor(Math.random() * symbols.length)];
        reel.querySelector('.slot-symbol').textContent = randomSymbol;
        spins++;
      }, 100);

      setTimeout(() => {
        clearInterval(spinInterval);
        reel.classList.remove('spinning');
        const finalSymbol = symbols[Math.floor(Math.random() * symbols.length)];
        reel.querySelector('.slot-symbol').textContent = finalSymbol;
        results.push(finalSymbol);

        // Check if all reels stopped
        if (results.length === 3) {
          checkWin(results);
          isSpinning = false;
          spinBtn.disabled = false;
        }
      }, spinDurations[index]);
    });
  }

  function checkWin(results) {
    if (results[0] === results[1] && results[1] === results[2]) {
      const prizes = {
        '🎂': 'Big Birthday Surprise! 🎂✨',
        '🎁': 'Mystery Gift Unlocked! 🎁💫',
        '🎉': 'Party Mode Activated! 🎉🎊',
        '🎈': 'Balloon Shower! 🎈🎈🎈',
        '⭐': 'Lucky Star! ⭐✨'
      };
      resultEl.textContent = prizes[results[0]] || '🎊 JACKPOT! 🎊';
      confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.6 }
      });
    } else if (results[0] === results[1] || results[1] === results[2] || results[0] === results[2]) {
      resultEl.textContent = 'Almost! Try again! 😊';
    } else {
      resultEl.textContent = 'Spin again for a chance to win! 🎰';
    }
  }
}

// ==================== BIRTHDAY PUZZLE ====================
function initPuzzle() {
  const puzzleBoard = document.getElementById('puzzle-board');
  const shuffleBtn = document.getElementById('shuffle-puzzle');
  const solveBtn = document.getElementById('solve-puzzle');
  const moveCountEl = document.getElementById('move-count');

  const messages = ['H', 'A', 'P', 'P', 'Y', 'B', 'D', 'A', 'Y'];
  let tiles = [...messages, ''];
  let moves = 0;

  function createBoard() {
    puzzleBoard.innerHTML = '';
    tiles.forEach((tile, index) => {
      const tileEl = document.createElement('div');
      tileEl.className = tile === '' ? 'puzzle-tile empty' : 'puzzle-tile';
      tileEl.textContent = tile;
      tileEl.dataset.index = index;
      if (tile !== '') {
        tileEl.addEventListener('click', () => moveTile(index));
      }
      puzzleBoard.appendChild(tileEl);
    });
  }

  function moveTile(index) {
    const emptyIndex = tiles.indexOf('');
    const validMoves = [
      emptyIndex - 1, // left
      emptyIndex + 1, // right
      emptyIndex - 3, // up
      emptyIndex + 3  // down
    ];

    // Check for edge cases
    if (emptyIndex % 3 === 0) validMoves.splice(validMoves.indexOf(emptyIndex - 1), 1);
    if (emptyIndex % 3 === 2) validMoves.splice(validMoves.indexOf(emptyIndex + 1), 1);

    if (validMoves.includes(index)) {
      [tiles[index], tiles[emptyIndex]] = [tiles[emptyIndex], tiles[index]];
      moves++;
      moveCountEl.textContent = moves;
      createBoard();
      checkWin();
    }
  }

  function shuffle() {
    for (let i = 0; i < 100; i++) {
      const emptyIndex = tiles.indexOf('');
      const validMoves = [];
      
      if (emptyIndex % 3 !== 0) validMoves.push(emptyIndex - 1);
      if (emptyIndex % 3 !== 2) validMoves.push(emptyIndex + 1);
      if (emptyIndex >= 3) validMoves.push(emptyIndex - 3);
      if (emptyIndex < 6) validMoves.push(emptyIndex + 3);

      const randomMove = validMoves[Math.floor(Math.random() * validMoves.length)];
      [tiles[emptyIndex], tiles[randomMove]] = [tiles[randomMove], tiles[emptyIndex]];
    }
    moves = 0;
    moveCountEl.textContent = moves;
    createBoard();
  }

  function solve() {
    tiles = [...messages, ''];
    createBoard();
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
    showNotification('🎉 Puzzle Solved!', 'success');
  }

  function checkWin() {
    if (tiles.slice(0, 9).join('') === messages.join('')) {
      setTimeout(() => {
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 }
        });
        showNotification(`🎉 Solved in ${moves} moves!`, 'success');
      }, 300);
    }
  }

  shuffleBtn.addEventListener('click', shuffle);
  solveBtn.addEventListener('click', solve);

  createBoard();
  shuffle();
}

// ==================== MODERN FIREWORKS DISPLAY ====================
function initFireworks() {
  const canvas = document.getElementById('fireworks-canvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const autoBtn = document.getElementById('auto-fireworks');
  const stopBtn = document.getElementById('stop-fireworks');
  const finaleBtn = document.getElementById('grand-finale');

  // Resize canvas to full section
  function resizeCanvas() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  let rockets = [];
  let particles = [];
  let autoMode = false;
  let animationId;
  let lastAutoLaunch = 0;

  // Modern color palettes
  const colorPalettes = {
    rainbow: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FECA57', '#FF9FF3', '#54A0FF', '#48DBFB', '#00D2D3'],
    fire: ['#FF6B35', '#F7931E', '#FDC830', '#F37335', '#E94B3C'],
    ocean: ['#00B4DB', '#0083B0', '#4FACFE', '#00F2FE', '#43E97B'],
    purple: ['#A8EDEA', '#667EEA', '#764BA2', '#F093FB', '#C471F5'],
    gold: ['#FFD700', '#FFA500', '#FF8C00', '#FFB347', '#FFDF00']
  };
  
  const currentPalette = colorPalettes.rainbow;

  // Advanced Rocket class with trail
  class Rocket {
    constructor(x) {
      this.x = x;
      this.y = canvas.height;
      this.targetY = Math.random() * canvas.height * 0.4 + 50;
      this.velocity = -8 - Math.random() * 4;
      this.exploded = false;
      this.trail = [];
      this.color = currentPalette[Math.floor(Math.random() * currentPalette.length)];
      this.pattern = Math.random() < 0.5 ? 'burst' : 'ring';
    }

    update() {
      if (!this.exploded) {
        this.y += this.velocity;
        this.velocity += 0.15; // gravity
        
        // Add trail effect
        this.trail.push({ x: this.x, y: this.y, alpha: 1 });
        if (this.trail.length > 10) this.trail.shift();
        
        // Update trail alpha
        this.trail.forEach((t, i) => {
          t.alpha = i / this.trail.length;
        });

        // Explode when reaching target or velocity reverses
        if (this.y <= this.targetY || this.velocity > 0) {
          this.explode();
          this.exploded = true;
        }
      }
    }

    draw() {
      if (!this.exploded) {
        // Draw trail
        this.trail.forEach((t) => {
          ctx.save();
          ctx.globalAlpha = t.alpha * 0.8;
          ctx.fillStyle = this.color;
          ctx.beginPath();
          ctx.arc(t.x, t.y, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
        
        // Draw rocket
        ctx.save();
        ctx.fillStyle = '#FFFFFF';
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    explode() {
      const particleCount = 80 + Math.floor(Math.random() * 40);
      
      if (this.pattern === 'burst') {
        // Standard burst pattern
        for (let i = 0; i < particleCount; i++) {
          const angle = (Math.PI * 2 * i) / particleCount;
          const speed = 2 + Math.random() * 6;
          particles.push(new Particle(this.x, this.y, this.color, angle, speed));
        }
      } else if (this.pattern === 'ring') {
        // Ring pattern with inner sparks
        for (let i = 0; i < particleCount; i++) {
          const angle = (Math.PI * 2 * i) / particleCount;
          const speed = 4 + Math.random() * 2;
          particles.push(new Particle(this.x, this.y, this.color, angle, speed));
        }
        // Inner sparks
        for (let i = 0; i < 20; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = Math.random() * 2;
          particles.push(new Particle(this.x, this.y, '#FFFFFF', angle, speed));
        }
      }
      
      // Add secondary explosion particles
      setTimeout(() => {
        for (let i = 0; i < 30; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 1 + Math.random() * 3;
          const secondColor = currentPalette[Math.floor(Math.random() * currentPalette.length)];
          particles.push(new Particle(this.x, this.y, secondColor, angle, speed));
        }
      }, 150);
    }
  }

  // Advanced Particle class with physics
  class Particle {
    constructor(x, y, color, angle, speed) {
      this.x = x;
      this.y = y;
      this.color = color;
      this.velocity = {
        x: Math.cos(angle) * speed,
        y: Math.sin(angle) * speed
      };
      this.alpha = 1;
      this.decay = 0.008 + Math.random() * 0.012;
      this.gravity = 0.08;
      this.friction = 0.98;
      this.size = 2 + Math.random() * 2;
      this.twinkle = Math.random() < 0.3;
      this.twinkleSpeed = 0.05 + Math.random() * 0.1;
      this.twinklePhase = 0;
    }

    update() {
      this.velocity.x *= this.friction;
      this.velocity.y *= this.friction;
      this.velocity.y += this.gravity;
      
      this.x += this.velocity.x;
      this.y += this.velocity.y;
      this.alpha -= this.decay;
      
      if (this.twinkle) {
        this.twinklePhase += this.twinkleSpeed;
      }
    }

    draw() {
      ctx.save();
      
      // Twinkle effect
      let currentAlpha = this.alpha;
      if (this.twinkle) {
        currentAlpha *= 0.7 + Math.sin(this.twinklePhase) * 0.3;
      }
      
      ctx.globalAlpha = currentAlpha;
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = this.color;
      
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      
      // Add glow
      ctx.globalAlpha = currentAlpha * 0.5;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.restore();
    }
  }

  // Launch a rocket
  function launchRocket(x) {
    rockets.push(new Rocket(x || Math.random() * canvas.width));
  }

  // Main animation loop
  function animate(timestamp) {
    // Fade effect for trails
    ctx.fillStyle = 'rgba(10, 14, 39, 0.15)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Update and draw rockets
    rockets.forEach((rocket, index) => {
      rocket.update();
      rocket.draw();
      
      if (rocket.exploded) {
        rockets.splice(index, 1);
      }
    });

    // Update and draw particles
    particles.forEach((particle, index) => {
      particle.update();
      particle.draw();

      if (particle.alpha <= 0) {
        particles.splice(index, 1);
      }
    });

    // Auto mode - launch rockets periodically
    if (autoMode && timestamp - lastAutoLaunch > 800) {
      launchRocket();
      lastAutoLaunch = timestamp;
    }

    animationId = requestAnimationFrame(animate);
  }

  // Click to launch
  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    launchRocket(x);
    
    // Visual feedback
    confetti({
      particleCount: 10,
      spread: 30,
      origin: { 
        x: (e.clientX - rect.left) / canvas.width,
        y: (e.clientY - rect.top) / canvas.height
      }
    });
  });

  // Auto mode
  if (autoBtn) {
    autoBtn.addEventListener('click', () => {
      autoMode = !autoMode;
      if (autoMode) {
        autoBtn.textContent = '🎆 Auto: ON';
        autoBtn.classList.add('active');
        showNotification('🎆 Auto fireworks started! Watch the sky!', 'success');
      } else {
        autoBtn.textContent = '🎆 Auto Show';
        autoBtn.classList.remove('active');
        showNotification('⏸️ Auto mode paused', 'info');
      }
    });
  }

  // Stop button
  if (stopBtn) {
    stopBtn.addEventListener('click', () => {
      autoMode = false;
      rockets = [];
      particles = [];
      if (autoBtn) {
        autoBtn.textContent = '🎆 Auto Show';
        autoBtn.classList.remove('active');
      }
      ctx.fillStyle = 'rgba(10, 14, 39, 1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      showNotification('⏹️ Fireworks stopped', 'info');
    });
  }

  // Grand Finale
  if (finaleBtn) {
    finaleBtn.addEventListener('click', () => {
      // Massive finale sequence
      for (let i = 0; i < 30; i++) {
        setTimeout(() => {
          launchRocket(Math.random() * canvas.width);
        }, i * 100);
      }
      
      // Confetti explosion
      setTimeout(() => {
        for (let i = 0; i < 5; i++) {
          setTimeout(() => {
            confetti({
              particleCount: 100,
              spread: 100,
              origin: { x: Math.random(), y: 0.6 },
              colors: currentPalette
            });
          }, i * 200);
        }
      }, 1500);
      
      showNotification('🎆 GRAND FINALE! Happy Birthday! 🎉', 'success');
    });
  }

  // Start animation loop
  animate(0);
  
  console.log('🎆 Modern fireworks display initialized!');
}

// ==================== KARAOKE ====================
function initKaraoke() {
  const lyrics = document.querySelectorAll('.lyric-line');
  const startBtn = document.getElementById('start-karaoke');
  const pauseBtn = document.getElementById('pause-karaoke');
  const restartBtn = document.getElementById('restart-karaoke');
  const progressBar = document.getElementById('karaoke-progress');

  let currentLine = 0;
  let isPlaying = false;
  let interval;

  function highlightLine(index) {
    lyrics.forEach((line, i) => {
      line.classList.toggle('active', i === index);
    });
  }

  function start() {
    if (isPlaying) return;
    isPlaying = true;
    
    interval = setInterval(() => {
      highlightLine(currentLine);
      currentLine++;

      const progress = (currentLine / lyrics.length) * 100;
      progressBar.style.width = `${progress}%`;

      if (currentLine >= lyrics.length) {
        currentLine = 0;
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    }, 3000);
  }

  function pause() {
    isPlaying = false;
    clearInterval(interval);
  }

  function restart() {
    pause();
    currentLine = 0;
    progressBar.style.width = '0%';
    lyrics.forEach(line => line.classList.remove('active'));
  }

  startBtn.addEventListener('click', start);
  pauseBtn.addEventListener('click', pause);
  restartBtn.addEventListener('click', restart);
}

// ==================== PHOTO BOOTH ====================
function initPhotoBooth() {
  const photoInput = document.getElementById('photo-input');
  const choosePhotoBtn = document.getElementById('choose-photo');
  const canvas = document.getElementById('photo-canvas');
  const ctx = canvas.getContext('2d');
  const photoPreview = document.getElementById('photo-preview');
  const downloadBtn = document.getElementById('download-photo');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const frameBtns = document.querySelectorAll('.frame-btn');

  let currentImage = null;
  let currentFilter = 'none';
  let currentFrame = 'none';

  choosePhotoBtn.addEventListener('click', () => photoInput.click());

  photoInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        currentImage = img;
        canvas.width = img.width;
        canvas.height = img.height;
        photoPreview.querySelector('.photo-placeholder').style.display = 'none';
        canvas.style.display = 'block';
        applyEffects();
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  });

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      if (currentImage) applyEffects();
    });
  });

  frameBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      frameBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFrame = btn.dataset.frame;
      if (currentImage) applyEffects();
    });
  });

  function applyEffects() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(currentImage, 0, 0);

    // Apply filters
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;

    switch(currentFilter) {
      case 'party':
        for (let i = 0; i < data.length; i += 4) {
          data[i] = Math.min(255, data[i] * 1.2);
          data[i+2] = Math.min(255, data[i+2] * 1.3);
        }
        break;
      case 'vintage':
        for (let i = 0; i < data.length; i += 4) {
          const avg = (data[i] + data[i+1] + data[i+2]) / 3;
          data[i] = avg + 40;
          data[i+1] = avg + 20;
          data[i+2] = avg;
        }
        break;
      case 'rainbow':
        for (let i = 0; i < data.length; i += 4) {
          data[i] = Math.min(255, data[i] * 1.3);
          data[i+1] = Math.min(255, data[i+1] * 1.1);
          data[i+2] = Math.min(255, data[i+2] * 1.2);
        }
        break;
      case 'sparkle':
        for (let i = 0; i < data.length; i += 4) {
          const brightness = (data[i] + data[i+1] + data[i+2]) / 3;
          if (brightness > 180) {
            data[i] = 255;
            data[i+1] = 255;
            data[i+2] = 255;
          }
        }
        break;
    }

    ctx.putImageData(imageData, 0, 0);

    // Apply frames
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 30;
    
    if (currentFrame !== 'none') {
      ctx.strokeRect(15, 15, canvas.width - 30, canvas.height - 30);
      ctx.font = 'bold 40px Arial';
      ctx.fillStyle = '#fff';
      ctx.textAlign = 'center';
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 3;
      
      let text = '';
      if (currentFrame === 'birthday') text = '🎂 Happy Birthday! 🎂';
      if (currentFrame === 'balloons') text = '🎈 Birthday Fun! 🎈';
      if (currentFrame === 'confetti') text = '🎊 Celebrate! 🎊';
      
      ctx.strokeText(text, canvas.width / 2, 60);
      ctx.fillText(text, canvas.width / 2, 60);
    }
  }

  downloadBtn.addEventListener('click', () => {
    if (!currentImage) {
      showNotification('⚠️ Please choose a photo first!', 'warning');
      return;
    }
    
    const link = document.createElement('a');
    link.download = 'birthday-photo.png';
    link.href = canvas.toDataURL();
    link.click();
    
    showNotification('📸 Photo downloaded!', 'success');
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 }
    });
  });
}

// ==================== PARTY MAGIC ====================
function initPartyMagic() {
  const magicButton = document.getElementById('magic-button');
  const floatingElements = document.getElementById('floating-elements');
  const magicStage = document.getElementById('magic-stage');
  const effectBtns = document.querySelectorAll('.effect-btn');
  const ultimateSurprise = document.getElementById('ultimate-surprise');
  
  // Music controls
  const playMusicBtn = document.getElementById('play-music');
  const pauseMusicBtn = document.getElementById('pause-music');
  const stopMusicBtn = document.getElementById('stop-music');
  const volumeSlider = document.getElementById('volume-slider');
  
  // Create Audio Context for birthday song
  let audioContext;
  let oscillator;
  let gainNode;
  let isPlaying = false;
  
  // Happy Birthday melody (frequencies in Hz)
  const happyBirthdayNotes = [
    { freq: 262, duration: 0.5 },  // C - Hap-
    { freq: 262, duration: 0.5 },  // C - py
    { freq: 294, duration: 1 },    // D - birth-
    { freq: 262, duration: 1 },    // C - day
    { freq: 349, duration: 1 },    // F - to
    { freq: 330, duration: 2 },    // E - you
    
    { freq: 262, duration: 0.5 },  // C - Hap-
    { freq: 262, duration: 0.5 },  // C - py
    { freq: 294, duration: 1 },    // D - birth-
    { freq: 262, duration: 1 },    // C - day
    { freq: 392, duration: 1 },    // G - to
    { freq: 349, duration: 2 },    // F - you
    
    { freq: 262, duration: 0.5 },  // C - Hap-
    { freq: 262, duration: 0.5 },  // C - py
    { freq: 523, duration: 1 },    // C - birth-
    { freq: 440, duration: 1 },    // A - day
    { freq: 349, duration: 1 },    // F - dear
    { freq: 330, duration: 1 },    // E - Sa-
    { freq: 294, duration: 2 },    // D - rah
    
    { freq: 466, duration: 0.5 },  // Bb - Hap-
    { freq: 466, duration: 0.5 },  // Bb - py
    { freq: 440, duration: 1 },    // A - birth-
    { freq: 349, duration: 1 },    // F - day
    { freq: 392, duration: 1 },    // G - to
    { freq: 349, duration: 2 }     // F - you
  ];
  
  let currentNoteIndex = 0;
  let noteTimeout;

  function playNote(frequency, duration) {
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
      gainNode = audioContext.createGain();
      gainNode.connect(audioContext.destination);
    }

    const osc = audioContext.createOscillator();
    const localGain = audioContext.createGain();
    
    osc.connect(localGain);
    localGain.connect(gainNode);
    
    osc.frequency.value = frequency;
    osc.type = 'sine';
    
    localGain.gain.setValueAtTime(0, audioContext.currentTime);
    localGain.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + 0.01);
    localGain.gain.linearRampToValueAtTime(0, audioContext.currentTime + duration);
    
    osc.start(audioContext.currentTime);
    osc.stop(audioContext.currentTime + duration);
  }

  function playMusic() {
    if (isPlaying) return;
    isPlaying = true;
    currentNoteIndex = 0;
    playNextNote();
    showNotification('🎵 Playing Happy Birthday Song!', 'success');
  }

  function playNextNote() {
    if (!isPlaying || currentNoteIndex >= happyBirthdayNotes.length) {
      if (currentNoteIndex >= happyBirthdayNotes.length) {
        currentNoteIndex = 0;
        if (isPlaying) {
          noteTimeout = setTimeout(playNextNote, 2000);
        }
      }
      return;
    }

    const note = happyBirthdayNotes[currentNoteIndex];
    playNote(note.freq, note.duration);
    
    currentNoteIndex++;
    noteTimeout = setTimeout(playNextNote, note.duration * 1000);
  }

  function pauseMusic() {
    isPlaying = false;
    if (noteTimeout) clearTimeout(noteTimeout);
    showNotification('⏸️ Music paused', 'info');
  }

  function stopMusic() {
    isPlaying = false;
    currentNoteIndex = 0;
    if (noteTimeout) clearTimeout(noteTimeout);
    if (audioContext) {
      audioContext.close();
      audioContext = null;
    }
    showNotification('⏹️ Music stopped', 'info');
  }

  playMusicBtn.addEventListener('click', playMusic);
  pauseMusicBtn.addEventListener('click', pauseMusic);
  stopMusicBtn.addEventListener('click', stopMusic);
  
  volumeSlider.addEventListener('input', (e) => {
    const volume = e.target.value / 100;
    if (gainNode) {
      gainNode.gain.value = volume;
    }
  });

  // Magic button activation
  magicButton.addEventListener('click', () => {
    magicButton.classList.add('activated');
    setTimeout(() => magicButton.classList.remove('activated'), 500);
    
    createFloatingElements(10);
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 }
    });
    
    showNotification('✨ Magic Activated! ✨', 'success');
  });

  // Effect buttons
  effectBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const effect = btn.dataset.effect;
      activateEffect(effect);
    });
  });

  function createFloatingElements(count) {
    const emojis = ['🎈', '🎉', '🎊', '⭐', '💫', '✨', '🎁', '🎂', '��', '💝'];
    
    for (let i = 0; i < count; i++) {
      const element = document.createElement('div');
      element.className = 'floating-element';
      element.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      element.style.left = Math.random() * 100 + '%';
      element.style.bottom = '0';
      element.style.animationDelay = Math.random() * 2 + 's';
      
      floatingElements.appendChild(element);
      
      setTimeout(() => element.remove(), 4000);
    }
  }

  function activateEffect(effect) {
    switch(effect) {
      case 'balloons':
        createFloatingElements(20);
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 },
          colors: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#feca57']
        });
        showNotification('🎈 Balloon Rain Activated!', 'success');
        break;
        
      case 'confetti':
        for (let i = 0; i < 5; i++) {
          setTimeout(() => {
            confetti({
              particleCount: 100,
              spread: 100,
              origin: { x: Math.random(), y: Math.random() * 0.5 }
            });
          }, i * 300);
        }
        showNotification('🎊 Confetti Blast!', 'success');
        break;
        
      case 'stars':
        createStarfall();
        showNotification('⭐ Starfall Magic!', 'success');
        break;
        
      case 'hearts':
        createHeartShower();
        showNotification('💖 Heart Shower!', 'success');
        break;
        
      case 'fireworks':
        createMegaFireworks();
        showNotification('🎆 Mega Fireworks!', 'success');
        break;
        
      case 'disco':
        toggleDiscoMode();
        showNotification('🪩 Disco Mode!', 'success');
        break;
    }
  }

  function createStarfall() {
    for (let i = 0; i < 30; i++) {
      setTimeout(() => {
        const star = document.createElement('div');
        star.textContent = '⭐';
        star.className = 'floating-element';
        star.style.left = Math.random() * 100 + '%';
        star.style.bottom = '0';
        star.style.fontSize = (Math.random() * 2 + 1) + 'rem';
        floatingElements.appendChild(star);
        setTimeout(() => star.remove(), 4000);
      }, i * 100);
    }
  }

  function createHeartShower() {
    for (let i = 0; i < 25; i++) {
      setTimeout(() => {
        const heart = document.createElement('div');
        heart.textContent = ['💖', '💕', '💗', '💝'][Math.floor(Math.random() * 4)];
        heart.className = 'floating-element';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.bottom = '0';
        floatingElements.appendChild(heart);
        setTimeout(() => heart.remove(), 4000);
      }, i * 150);
    }
  }

  function createMegaFireworks() {
    for (let i = 0; i < 15; i++) {
      setTimeout(() => {
        confetti({
          particleCount: 150,
          spread: 120,
          origin: { x: Math.random(), y: Math.random() * 0.6 },
          colors: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#feca57', '#ff9ff3']
        });
      }, i * 400);
    }
  }

  let discoMode = false;
  function toggleDiscoMode() {
    discoMode = !discoMode;
    if (discoMode) {
      document.body.classList.add('disco-mode');
      createFloatingElements(5);
      const discoInterval = setInterval(() => {
        if (!discoMode) {
          clearInterval(discoInterval);
          return;
        }
        createFloatingElements(3);
      }, 1000);
    } else {
      document.body.classList.remove('disco-mode');
    }
  }

  // Ultimate Surprise
  ultimateSurprise.addEventListener('click', () => {
    // Play music
    playMusic();
    
    // All effects at once!
    setTimeout(() => createFloatingElements(30), 0);
    setTimeout(() => createStarfall(), 500);
    setTimeout(() => createHeartShower(), 1000);
    setTimeout(() => createMegaFireworks(), 1500);
    
    // Disco mode
    discoMode = true;
    document.body.classList.add('disco-mode');
    setTimeout(() => {
      discoMode = false;
      document.body.classList.remove('disco-mode');
    }, 10000);
    
    showNotification('🎉🎊 ULTIMATE BIRTHDAY SURPRISE! 🎊🎉', 'success');
  });

  // Auto-create some floating elements periodically
  setInterval(() => {
    if (Math.random() < 0.3) {
      createFloatingElements(1);
    }
  }, 3000);
}

// ==================== ENHANCED PARTY MAGIC WITH IMAGES & SONGS ====================
function enhancePartyMagic() {
  const magicStage = document.querySelector('.magic-stage');
  const visualizer = document.querySelector('.music-visualizer');
  const musicInfo = document.querySelector('.music-info');
  
  if (!magicStage) return;
  
  // Add animated party images to magic stage
  const partyImages = [
    { emoji: '🎂', animation: 'floating', left: '15%', top: '20%', size: '80px' },
    { emoji: '🎈', animation: 'bouncing', right: '15%', top: '30%', size: '100px' },
    { emoji: '🎁', animation: 'rotating', left: '20%', bottom: '25%', size: '90px' },
    { emoji: '🎊', animation: 'pulsing', right: '20%', bottom: '30%', size: '80px' },
    { emoji: '🪩', animation: 'rotating', left: '50%', top: '10%', size: '100px', transform: 'translateX(-50%)' },
    { emoji: '🎵', animation: 'bouncing', right: '25%', top: '15%', size: '70px' },
    { emoji: '🎉', animation: 'pulsing', left: '10%', bottom: '15%', size: '75px' },
    { emoji: '💫', animation: 'floating', right: '10%', top: '25%', size: '65px' }
  ];

  // Create party images container
  const partyImagesContainer = document.createElement('div');
  partyImagesContainer.className = 'party-images';
  partyImagesContainer.style.cssText = 'position: absolute; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1;';
  
  partyImages.forEach((img, i) => {
    const imgElement = document.createElement('div');
    imgElement.className = `party-image-item ${img.animation}`;
    imgElement.innerHTML = `<div class="magic-img">${img.emoji}</div>`;
    imgElement.style.width = img.size;
    imgElement.style.height = img.size;
    imgElement.style.fontSize = img.size;
    imgElement.style.animationDelay = `${i * 0.5}s`;
    
    if (img.left) imgElement.style.left = img.left;
    if (img.right) imgElement.style.right = img.right;
    if (img.top) imgElement.style.top = img.top;
    if (img.bottom) imgElement.style.bottom = img.bottom;
    if (img.transform) imgElement.style.transform = img.transform;
    
    partyImagesContainer.appendChild(imgElement);
  });
  
  magicStage.insertBefore(partyImagesContainer, magicStage.firstChild);

  // Song selection functionality
  const songData = {
    'happy-birthday': {
      title: '🎂 Happy Birthday Song',
      notes: [
        { freq: 262, duration: 0.5 }, { freq: 262, duration: 0.5 },
        { freq: 294, duration: 1 }, { freq: 262, duration: 1 },
        { freq: 349, duration: 1 }, { freq: 330, duration: 2 },
        { freq: 262, duration: 0.5 }, { freq: 262, duration: 0.5 },
        { freq: 294, duration: 1 }, { freq: 262, duration: 1 },
        { freq: 392, duration: 1 }, { freq: 349, duration: 2 },
        { freq: 262, duration: 0.5 }, { freq: 262, duration: 0.5 },
        { freq: 523, duration: 1 }, { freq: 440, duration: 1 },
        { freq: 349, duration: 1 }, { freq: 330, duration: 1 },
        { freq: 294, duration: 2 }
      ]
    },
    'party-jam': {
      title: '🎉 Party Jam',
      notes: [
        { freq: 330, duration: 0.4 }, { freq: 392, duration: 0.4 },
        { freq: 440, duration: 0.4 }, { freq: 494, duration: 0.8 },
        { freq: 440, duration: 0.4 }, { freq: 392, duration: 0.4 },
        { freq: 330, duration: 0.8 }, { freq: 294, duration: 0.8 },
        { freq: 330, duration: 0.4 }, { freq: 392, duration: 0.4 },
        { freq: 440, duration: 1.2 }, { freq: 523, duration: 0.6 },
        { freq: 494, duration: 0.6 }, { freq: 440, duration: 1.2 }
      ]
    },
    'celebration': {
      title: '🎊 Celebration Time',
      notes: [
        { freq: 523, duration: 0.5 }, { freq: 494, duration: 0.5 },
        { freq: 466, duration: 0.5 }, { freq: 440, duration: 0.5 },
        { freq: 494, duration: 0.5 }, { freq: 523, duration: 1 },
        { freq: 587, duration: 0.5 }, { freq: 523, duration: 0.5 },
        { freq: 494, duration: 1.5 }, { freq: 440, duration: 0.5 },
        { freq: 523, duration: 1 }, { freq: 587, duration: 1 },
        { freq: 659, duration: 2 }
      ]
    }
  };

  // Create song selector with album art
  const musicAlbum = document.createElement('div');
  musicAlbum.className = 'music-album';
  musicAlbum.innerHTML = `
    <div class="album-art">
      <div class="album-image" id="album-image">🎵</div>
      <div class="album-overlay" id="album-overlay">▶️</div>
    </div>
    <div class="music-details" style="flex: 1;">
      <h4 id="current-song-title" style="margin: 0 0 10px 0; color: #fff; font-size: 1.2rem;">
        🎂 Happy Birthday Song
      </h4>
      <div class="song-selector">
        <button class="song-btn active" data-song="happy-birthday">🎂 Birthday</button>
        <button class="song-btn" data-song="party-jam">🎉 Party</button>
        <button class="song-btn" data-song="celebration">🎊 Celebrate</button>
      </div>
    </div>
  `;

  // Insert album section before music controls
  const musicPlayer = document.querySelector('.music-player');
  if (musicPlayer && musicInfo) {
    musicInfo.insertBefore(musicAlbum, musicInfo.firstChild);
  }

  // Song selection functionality
  let currentSongKey = 'happy-birthday';
  const songBtns = document.querySelectorAll('.song-btn');
  const albumImage = document.getElementById('album-image');
  const albumOverlay = document.getElementById('album-overlay');
  const songTitle = document.getElementById('current-song-title');

  songBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      currentSongKey = btn.dataset.song;
      songBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      if (songTitle) {
        songTitle.textContent = songData[currentSongKey].title;
      }
      
      // Update album emoji based on song
      if (albumImage) {
        const emojis = { 'happy-birthday': '��', 'party-jam': '🎉', 'celebration': '🎊' };
        albumImage.textContent = emojis[currentSongKey] || '🎵';
      }
      
      showNotification(`Now Playing: ${songData[currentSongKey].title}`, 'success');
    });
  });

  // Enhanced music controls with visualizer
  const playMusicBtn = document.getElementById('play-music');
  const pauseMusicBtn = document.getElementById('pause-music');
  const stopMusicBtn = document.getElementById('stop-music');

  if (playMusicBtn) {
    playMusicBtn.addEventListener('click', () => {
      if (albumImage) albumImage.classList.add('spinning');
      if (albumOverlay) albumOverlay.textContent = '⏸️';
      if (visualizer) visualizer.classList.add('playing');
    });
  }

  if (pauseMusicBtn) {
    pauseMusicBtn.addEventListener('click', () => {
      if (albumImage) albumImage.classList.remove('spinning');
      if (albumOverlay) albumOverlay.textContent = '▶️';
      if (visualizer) visualizer.classList.add('paused');
    });
  }

  if (stopMusicBtn) {
    stopMusicBtn.addEventListener('click', () => {
      if (albumImage) {
        albumImage.classList.remove('spinning');
        albumImage.textContent = '🎵';
      }
      if (albumOverlay) albumOverlay.textContent = '▶️';
      if (visualizer) {
        visualizer.classList.remove('playing', 'paused');
      }
    });
  }

  // Magic effect on images when effects are activated
  const effectBtns = document.querySelectorAll('.effect-btn');
  effectBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const partyItems = document.querySelectorAll('.party-image-item');
      partyItems.forEach((item, i) => {
        setTimeout(() => {
          item.style.transform = `scale(1.3) rotate(${Math.random() * 360}deg)`;
          setTimeout(() => {
            item.style.transform = '';
          }, 500);
        }, i * 100);
      });
    });
  });

  // Ultimate surprise effect on images
  const ultimateBtn = document.getElementById('ultimate-surprise');
  if (ultimateBtn) {
    ultimateBtn.addEventListener('click', () => {
      const partyItems = document.querySelectorAll('.party-image-item');
      partyItems.forEach((item, i) => {
        setTimeout(() => {
          item.style.animation = 'none';
          setTimeout(() => {
            item.style.animation = '';
            item.classList.add('pulsing');
          }, 50);
        }, i * 150);
      });

      if (albumImage) {
        albumImage.classList.add('spinning');
        albumImage.style.animation = 'spinAlbum 1s linear infinite';
      }
    });
  }
}

// Initialize enhanced party magic when DOM is loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', enhancePartyMagic);
} else {
  enhancePartyMagic();
}

// ==================== ENHANCED PARTY IMAGE INTERACTIONS ====================
function initPartyImageInteractions() {
  const partyImages = document.querySelectorAll('.party-image-item');
  const magicButton = document.getElementById('magic-button');
  
  if (!partyImages.length) return;
  
  // Click effect on individual images
  partyImages.forEach((image, index) => {
    image.addEventListener('click', function(e) {
      e.stopPropagation();
      
      // Add magic burst effect
      this.classList.add('magic-active');
      
      // Create particle explosion
      createImageParticles(this, 15);
      
      // Confetti from image position
      const rect = this.getBoundingClientRect();
      const x = (rect.left + rect.width / 2) / window.innerWidth;
      const y = (rect.top + rect.height / 2) / window.innerHeight;
      
      confetti({
        particleCount: 30,
        spread: 60,
        origin: { x, y },
        colors: getGlowColor(this)
      });
      
      // Remove magic class after animation
      setTimeout(() => {
        this.classList.remove('magic-active');
      }, 1000);
      
      showNotification('✨ Magic Image Activated!', 'success');
    });
    
    // Hover effect - enhance glow
    image.addEventListener('mouseenter', function() {
      const glow = this.querySelector('.image-glow');
      if (glow) {
        glow.style.transform = 'translate(-50%, -50%) scale(1.5)';
        glow.style.opacity = '1';
      }
    });
    
    image.addEventListener('mouseleave', function() {
      const glow = this.querySelector('.image-glow');
      if (glow) {
        glow.style.transform = 'translate(-50%, -50%) scale(1)';
        glow.style.opacity = '0.6';
      }
    });
  });
  
  // Enhanced magic button effect
  if (magicButton) {
    magicButton.addEventListener('click', function() {
      // Activate all images with staggered effect
      partyImages.forEach((image, index) => {
        setTimeout(() => {
          image.classList.add('magic-active');
          createImageParticles(image, 10);
          
          setTimeout(() => {
            image.classList.remove('magic-active');
          }, 1000);
        }, index * 150);
      });
      
      // Multiple confetti bursts
      for (let i = 0; i < 5; i++) {
        setTimeout(() => {
          confetti({
            particleCount: 50,
            spread: 80,
            origin: { x: Math.random(), y: Math.random() * 0.6 }
          });
        }, i * 300);
      }
    });
  }
  
  // Helper function to create particles from image
  function createImageParticles(imageElement, count) {
    const rect = imageElement.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'image-particle';
      particle.textContent = ['✨', '⭐', '💫', '🌟'][Math.floor(Math.random() * 4)];
      
      particle.style.cssText = `
        position: fixed;
        left: ${centerX}px;
        top: ${centerY}px;
        font-size: 1.5rem;
        pointer-events: none;
        z-index: 9999;
        animation: particleExplosion 1.5s ease-out forwards;
      `;
      
      const angle = (Math.PI * 2 * i) / count;
      const distance = 50 + Math.random() * 50;
      particle.style.setProperty('--x', `${Math.cos(angle) * distance}px`);
      particle.style.setProperty('--y', `${Math.sin(angle) * distance}px`);
      
      document.body.appendChild(particle);
      
      setTimeout(() => particle.remove(), 1500);
    }
  }
  
  // Helper function to get glow color
  function getGlowColor(element) {
    if (element.classList.contains('glow-purple')) return ['#8A2BE2', '#4B0082'];
    if (element.classList.contains('glow-pink')) return ['#FF69B4', '#FF1493'];
    if (element.classList.contains('glow-blue')) return ['#00BFFF', '#1E90FF'];
    if (element.classList.contains('glow-gold')) return ['#FFD700', '#FFA500'];
    if (element.classList.contains('glow-green')) return ['#32CD32', '#228B22'];
    return ['#FF6B6B', '#4ECDC4', '#45B7D1'];
  }
  
  // Auto-rotate images animation on scroll
  let lastScrollY = window.scrollY;
  window.addEventListener('scroll', () => {
    const partySection = document.getElementById('party-magic');
    if (!partySection) return;
    
    const rect = partySection.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom > 0;
    
    if (inView) {
      const scrollDelta = window.scrollY - lastScrollY;
      partyImages.forEach((image, index) => {
        const currentRotation = parseFloat(image.dataset.rotation || 0);
        const newRotation = currentRotation + (scrollDelta * 0.5);
        image.dataset.rotation = newRotation;
      });
    }
    
    lastScrollY = window.scrollY;
  });
  
  // Pulse effect on music play
  const playMusicBtn = document.getElementById('play-music');
  if (playMusicBtn) {
    playMusicBtn.addEventListener('click', () => {
      partyImages.forEach((image, index) => {
        setTimeout(() => {
          image.style.animation = 'pulseGlow 1s ease-in-out';
          setTimeout(() => {
            image.style.animation = '';
          }, 1000);
        }, index * 100);
      });
    });
  }
}

// Add particle explosion animation
const particleStyle = document.createElement('style');
particleStyle.textContent = `
  @keyframes particleExplosion {
    0% {
      transform: translate(0, 0) scale(1) rotate(0deg);
      opacity: 1;
    }
    100% {
      transform: translate(var(--x), var(--y)) scale(0) rotate(720deg);
      opacity: 0;
    }
  }
`;
document.head.appendChild(particleStyle);

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPartyImageInteractions);
} else {
  initPartyImageInteractions();
}

// ==================== REAL MUSIC PLAYER WITH ALL YOUR MP3s ====================
function initRealMusicPlayer() {
  // All your music files
  const playlist = [
    { file: 'happy-birthday-357371.mp3', title: 'Happy Birthday Song', icon: '🎵' },
    { file: 'Happy-Birthday-English-2.mp3', title: 'Happy Birthday (English)', icon: '🎂' },
    { file: 'music1.mp3', title: 'Celebration Music 1', icon: '🎉' },
    { file: 'music-3.mp3', title: 'Celebration Music 2', icon: '🎊' },
    { file: 'music-4.mp3', title: 'Celebration Music 3', icon: '🎈' }
  ];
  
  let currentSongIndex = 0;
  let isShuffled = false;
  let shuffledPlaylist = [...playlist];
  let isPlaying = false;
  
  // Create and inject audio element
  const audio = document.createElement('audio');
  audio.id = 'birthday-audio';
  audio.preload = 'auto';
  document.body.appendChild(audio);
  
  const playBtn = document.getElementById('play-music');
  const pauseBtn = document.getElementById('pause-music');
  const stopBtn = document.getElementById('stop-music');
  const volumeSlider = document.getElementById('volume-slider');
  const prevBtn = document.getElementById('prev-song');
  const nextBtn = document.getElementById('next-song');
  const shuffleBtn = document.getElementById('shuffle-playlist');
  const albumImage = document.querySelector('.album-image');
  const albumOverlay = document.querySelector('.album-overlay');
  const visualizer = document.querySelector('.music-visualizer');
  const songTitle = document.getElementById('current-song-title');
  const songButtons = document.querySelectorAll('.song-btn');
  const playlistItems = document.querySelectorAll('.playlist-item');
  
  // Set initial volume
  audio.volume = volumeSlider ? volumeSlider.value / 100 : 0.7;
  
  // Load first song
  loadSong(0);
  
  // Create progress display if not exists
  let progressContainer = document.querySelector('.song-progress');
  if (!progressContainer) {
    progressContainer = document.createElement('div');
    progressContainer.className = 'song-progress';
    progressContainer.innerHTML = `
      <div class="progress-bar-container">
        <div class="progress-bar" id="progress-bar"></div>
      </div>
      <div class="time-display">
        <span id="current-time">0:00</span> / <span id="total-time">0:00</span>
      </div>
    `;
    const musicInfo = document.querySelector('.music-info');
    if (musicInfo) {
      musicInfo.appendChild(progressContainer);
    }
  }
  
  const progressBar = document.getElementById('progress-bar');
  const currentTimeDisplay = document.getElementById('current-time');
  const totalTimeDisplay = document.getElementById('total-time');
  
  // Update album image to use your photo
  if (albumImage && !albumImage.src.includes('m1')) {
    albumImage.src = 'memories/m1.jpeg';
    albumImage.alt = 'Birthday Album Cover';
  }
  
  // Load a song
  function loadSong(index) {
    const activePlaylist = isShuffled ? shuffledPlaylist : playlist;
    currentSongIndex = index;
    const song = activePlaylist[index];
    
    audio.src = `music/${song.file}`;
    audio.load();
    
    // Update UI
    if (songTitle) songTitle.textContent = song.title;
    
    // Update song buttons
    songButtons.forEach((btn, i) => {
      const btnSong = btn.dataset.song;
      btn.classList.toggle('active', btnSong === song.file);
    });
    
    // Update playlist items
    playlistItems.forEach((item, i) => {
      const itemSong = item.dataset.song;
      item.classList.toggle('active', itemSong === song.file);
    });
    
    // Auto-play if was playing
    if (isPlaying) {
      audio.play().catch(e => console.log('Auto-play prevented:', e));
    }
  }
  
  // Format time helper
  function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }
  
  // Update progress bar
  function updateProgress() {
    if (audio.duration) {
      const progress = (audio.currentTime / audio.duration) * 100;
      if (progressBar) progressBar.style.width = progress + '%';
      if (currentTimeDisplay) currentTimeDisplay.textContent = formatTime(audio.currentTime);
      if (totalTimeDisplay) totalTimeDisplay.textContent = formatTime(audio.duration);
    }
  }
  
  // Play next song
  function playNext() {
    const activePlaylist = isShuffled ? shuffledPlaylist : playlist;
    const nextIndex = (currentSongIndex + 1) % activePlaylist.length;
    loadSong(nextIndex);
  }
  
  // Play previous song
  function playPrev() {
    const activePlaylist = isShuffled ? shuffledPlaylist : playlist;
    const prevIndex = (currentSongIndex - 1 + activePlaylist.length) % activePlaylist.length;
    loadSong(prevIndex);
  }
  
  // Shuffle playlist
  function shufflePlaylist() {
    isShuffled = !isShuffled;
    if (isShuffled) {
      shuffledPlaylist = [...playlist].sort(() => Math.random() - 0.5);
      // Find current song in shuffled list
      const currentSong = playlist[currentSongIndex];
      const newIndex = shuffledPlaylist.findIndex(s => s.file === currentSong.file);
      currentSongIndex = newIndex >= 0 ? newIndex : 0;
    }
    if (shuffleBtn) {
      shuffleBtn.classList.toggle('active', isShuffled);
      shuffleBtn.textContent = isShuffled ? '🔀 Shuffled' : '🔀 Shuffle';
    }
    showNotification(isShuffled ? '🔀 Playlist Shuffled!' : '🔀 Shuffle Off', 'info');
  }
  
  // Play button
  if (playBtn) {
    playBtn.addEventListener('click', () => {
      audio.play().then(() => {
        isPlaying = true;
        if (albumImage) albumImage.classList.add('spinning');
        if (albumOverlay) albumOverlay.textContent = '⏸️';
        if (visualizer) visualizer.classList.add('playing');
        showNotification(`🎵 Playing ${playlist[currentSongIndex].title}!`, 'success');
      }).catch(e => {
        console.log('Play error:', e);
        showNotification('⚠️ Please interact with the page first to play music', 'info');
      });
    });
  }
  
  // Pause button
  if (pauseBtn) {
    pauseBtn.addEventListener('click', () => {
      audio.pause();
      isPlaying = false;
      if (albumImage) albumImage.classList.remove('spinning');
      if (albumOverlay) albumOverlay.textContent = '▶️';
      if (visualizer) visualizer.classList.remove('playing');
      showNotification('⏸️ Music Paused', 'info');
    });
  }
  
  // Stop button
  if (stopBtn) {
    stopBtn.addEventListener('click', () => {
      audio.pause();
      audio.currentTime = 0;
      isPlaying = false;
      if (albumImage) albumImage.classList.remove('spinning');
      if (albumOverlay) albumOverlay.textContent = '▶️';
      if (visualizer) visualizer.classList.remove('playing');
      if (progressBar) progressBar.style.width = '0%';
      if (currentTimeDisplay) currentTimeDisplay.textContent = '0:00';
      showNotification('⏹️ Music Stopped', 'info');
    });
  }
  
  // Previous button
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      playPrev();
      if (isPlaying) {
        audio.play().catch(e => console.log('Play error:', e));
      }
    });
  }
  
  // Next button
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      playNext();
      if (isPlaying) {
        audio.play().catch(e => console.log('Play error:', e));
      }
    });
  }
  
  // Shuffle button
  if (shuffleBtn) {
    shuffleBtn.addEventListener('click', shufflePlaylist);
  }
  
  // Song selector buttons
  songButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const songFile = btn.dataset.song;
      const index = playlist.findIndex(s => s.file === songFile);
      if (index >= 0) {
        loadSong(index);
        if (isPlaying) {
          audio.play().catch(e => console.log('Play error:', e));
        }
      }
    });
  });
  
  // Playlist items
  playlistItems.forEach((item) => {
    item.addEventListener('click', () => {
      const songFile = item.dataset.song;
      const index = playlist.findIndex(s => s.file === songFile);
      if (index >= 0) {
        loadSong(index);
        if (isPlaying) {
          audio.play().catch(e => console.log('Play error:', e));
        }
      }
    });
  });
  
  // Volume control
  if (volumeSlider) {
    volumeSlider.addEventListener('input', (e) => {
      const volume = e.target.value / 100;
      audio.volume = volume;
      
      // Update volume percentage display
      let volPercentage = document.getElementById('volume-percentage');
      if (!volPercentage) {
        volPercentage = document.createElement('span');
        volPercentage.id = 'volume-percentage';
        volumeSlider.parentNode.appendChild(volPercentage);
      }
      volPercentage.textContent = Math.round(volume * 100) + '%';
    });
  }
  
  // Update progress bar
  audio.addEventListener('timeupdate', updateProgress);
  
  // When audio loads, display duration
  audio.addEventListener('loadedmetadata', () => {
    if (totalTimeDisplay) {
      totalTimeDisplay.textContent = formatTime(audio.duration);
    }
    // Update playlist duration
    playlistItems.forEach((item) => {
      if (item.dataset.song === playlist[currentSongIndex].file) {
        const durationSpan = item.querySelector('.playlist-duration');
        if (durationSpan) {
          durationSpan.textContent = formatTime(audio.duration);
        }
      }
    });
  });
  
  // When song ends, play next
  audio.addEventListener('ended', () => {
    if (albumImage) albumImage.classList.remove('spinning');
    if (albumOverlay) albumOverlay.textContent = '▶️';
    if (visualizer) visualizer.classList.remove('playing');
    if (progressBar) progressBar.style.width = '0%';
    showNotification('🎉 Song Finished! Playing next...', 'success');
    setTimeout(() => {
      playNext();
      if (isPlaying) {
        audio.play().catch(e => console.log('Play error:', e));
      }
    }, 1000);
  });
  
  // Click on progress bar to seek
  const progressContainer2 = document.querySelector('.progress-bar-container');
  if (progressContainer2) {
    progressContainer2.addEventListener('click', (e) => {
      const bounds = progressContainer2.getBoundingClientRect();
      const clickX = e.clientX - bounds.left;
      const width = bounds.width;
      const percentage = clickX / width;
      audio.currentTime = audio.duration * percentage;
    });
  }
  
  console.log('✅ Music player initialized with all 5 songs!');
}

// Initialize real music player
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initRealMusicPlayer);
} else {
  initRealMusicPlayer();
}

// ==================== ADVANCED FEATURE 1: 3D CAKE ANIMATOR ====================
function init3DCakeAnimator() {
  const section = document.getElementById('3d-cake-animator');
  if (!section) return;
  
  const canvas = document.getElementById('cake-3d-canvas');
  const ctx = canvas?.getContext('2d');
  const rotateBtn = document.getElementById('rotate-cake');
  const lightBtn = document.getElementById('light-candles');
  const blowBtn = document.getElementById('blow-candles');
  
  if (!canvas || !ctx) return;
  
  canvas.width = 400;
  canvas.height = 400;
  
  let rotation = 0;
  let candlesLit = false;
  let blowing = false;
  let particles = [];
  
  class SmokeParticle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.vx = (Math.random() - 0.5) * 2;
      this.vy = -1 - Math.random() * 2;
      this.size = 2 + Math.random() * 4;
      this.alpha = 1;
      this.decay = 0.02;
    }
    
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.alpha -= this.decay;
      this.size += 0.1;
    }
    
    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.fillStyle = '#cccccc';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
  
  function draw3DCake() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(rotation);
    
    // Draw cake layers (3D effect)
    const layers = 3;
    for (let i = layers - 1; i >= 0; i--) {
      const width = 120 - i * 20;
      const height = 40;
      const y = -60 + i * 50;
      
      // Layer shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
      ctx.fillRect(-width/2 + 3, y + 3, width, height);
      
      // Layer
      const gradient = ctx.createLinearGradient(-width/2, y, width/2, y);
      gradient.addColorStop(0, '#f093fb');
      gradient.addColorStop(0.5, '#f5576c');
      gradient.addColorStop(1, '#f093fb');
      ctx.fillStyle = gradient;
      ctx.fillRect(-width/2, y, width, height);
      
      // Frosting
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-width/2, y, width, 5);
    }
    
    ctx.restore();
    
    // Draw candles
    if (candlesLit) {
      const candlePositions = [-40, -20, 0, 20, 40];
      candlePositions.forEach((x, i) => {
        const candleX = centerX + x;
        const candleY = centerY - 100;
        
        // Candle
        ctx.fillStyle = '#fff8dc';
        ctx.fillRect(candleX - 3, candleY, 6, 30);
        
        // Flame (animated)
        if (!blowing) {
          const flicker = Math.sin(Date.now() / 100 + i) * 2;
          ctx.save();
          ctx.translate(candleX, candleY - 5 + flicker);
          
          // Glow
          const glowGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 15);
          glowGradient.addColorStop(0, 'rgba(255, 200, 0, 0.8)');
          glowGradient.addColorStop(1, 'rgba(255, 100, 0, 0)');
          ctx.fillStyle = glowGradient;
          ctx.beginPath();
          ctx.arc(0, 0, 15, 0, Math.PI * 2);
          ctx.fill();
          
          // Flame
          ctx.fillStyle = '#ffd700';
          ctx.beginPath();
          ctx.moveTo(0, -8);
          ctx.quadraticCurveTo(-4, -4, -2, 0);
          ctx.quadraticCurveTo(0, 4, 0, 8);
          ctx.quadraticCurveTo(0, 4, 2, 0);
          ctx.quadraticCurveTo(4, -4, 0, -8);
          ctx.fill();
          
          ctx.fillStyle = '#ff6b35';
          ctx.beginPath();
          ctx.moveTo(0, -5);
          ctx.quadraticCurveTo(-2, -2, -1, 0);
          ctx.quadraticCurveTo(0, 2, 0, 4);
          ctx.quadraticCurveTo(0, 2, 1, 0);
          ctx.quadraticCurveTo(2, -2, 0, -5);
          ctx.fill();
          
          ctx.restore();
        }
      });
    }
    
    // Draw smoke particles
    particles.forEach((p, i) => {
      p.update();
      p.draw();
      if (p.alpha <= 0) particles.splice(i, 1);
    });
    
    requestAnimationFrame(draw3DCake);
  }
  
  if (rotateBtn) {
    rotateBtn.addEventListener('click', () => {
      let targetRotation = rotation + Math.PI * 2;
      const duration = 2000;
      const startTime = Date.now();
      const startRotation = rotation;
      
      function animate() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        rotation = startRotation + (targetRotation - startRotation) * easeInOutQuad(progress);
        
        if (progress < 1) requestAnimationFrame(animate);
      }
      animate();
      
      showNotification('🎂 Cake rotating!', 'success');
    });
  }
  
  if (lightBtn) {
    lightBtn.addEventListener('click', () => {
      candlesLit = true;
      blowing = false;
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 }
      });
      showNotification('🕯️ Candles lit! Make a wish!', 'success');
    });
  }
  
  if (blowBtn) {
    blowBtn.addEventListener('click', () => {
      if (!candlesLit) {
        showNotification('⚠️ Light the candles first!', 'info');
        return;
      }
      
      blowing = true;
      
      // Create smoke
      const candlePositions = [-40, -20, 0, 20, 40];
      candlePositions.forEach(x => {
        for (let i = 0; i < 10; i++) {
          setTimeout(() => {
            particles.push(new SmokeParticle(
              canvas.width / 2 + x,
              canvas.height / 2 - 105
            ));
          }, i * 50);
        }
      });
      
      // Big celebration
      setTimeout(() => {
        candlesLit = false;
        confetti({
          particleCount: 200,
          spread: 120,
          origin: { y: 0.6 },
          colors: ['#f093fb', '#f5576c', '#ffd700', '#4facfe']
        });
        showNotification('🎉 Happy Birthday! Wish granted! 🌟', 'success');
      }, 1000);
    });
  }
  
  function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  }
  
  draw3DCake();
  console.log('✅ 3D Cake Animator initialized!');
}

// ==================== ADVANCED FEATURE 2: BIRTHDAY FORTUNE WHEEL ====================
function initFortuneWheel() {
  const section = document.getElementById('fortune-wheel');
  if (!section) return;
  
  const canvas = document.getElementById('wheel-canvas');
  const ctx = canvas?.getContext('2d');
  const spinBtn = document.getElementById('spin-wheel');
  const resultDisplay = document.getElementById('wheel-result');
  
  if (!canvas || !ctx) return;
  
  canvas.width = 400;
  canvas.height = 400;
  
  const segments = [
    { text: 'Extra Wishes! 🌟', color: '#ff6b6b' },
    { text: 'Dance Time! 💃', color: '#4ecdc4' },
    { text: 'Free Hug! 🤗', color: '#45b7d1' },
    { text: 'Make a Wish! ✨', color: '#feca57' },
    { text: 'Surprise Gift! 🎁', color: '#ff9ff3' },
    { text: 'Lucky Day! 🍀', color: '#54a0ff' },
    { text: 'Party Time! 🎉', color: '#48dbfb' },
    { text: 'Super Powers! ⚡', color: '#00d2d3' }
  ];
  
  let currentRotation = 0;
  let spinning = false;
  
  function drawWheel() {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 180;
    const segmentAngle = (Math.PI * 2) / segments.length;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(currentRotation);
    
    // Draw segments
    segments.forEach((segment, i) => {
      const startAngle = i * segmentAngle;
      const endAngle = startAngle + segmentAngle;
      
      // Segment
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, radius, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = segment.color;
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 3;
      ctx.stroke();
      
      // Text
      ctx.save();
      ctx.rotate(startAngle + segmentAngle / 2);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 14px Arial';
      ctx.fillText(segment.text, radius * 0.65, 5);
      ctx.restore();
    });
    
    ctx.restore();
    
    // Center circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, 30, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 3;
    ctx.stroke();
    
    // Center text
    ctx.fillStyle = '#333';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('SPIN', centerX, centerY + 7);
    
    // Pointer (arrow at top)
    ctx.beginPath();
    ctx.moveTo(centerX, 20);
    ctx.lineTo(centerX - 15, 60);
    ctx.lineTo(centerX + 15, 60);
    ctx.closePath();
    ctx.fillStyle = '#f5576c';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    requestAnimationFrame(drawWheel);
  }
  
  if (spinBtn) {
    spinBtn.addEventListener('click', () => {
      if (spinning) return;
      
      spinning = true;
      spinBtn.disabled = true;
      
      const spins = 5 + Math.random() * 3;
      const targetRotation = currentRotation + (Math.PI * 2 * spins) + Math.random() * Math.PI * 2;
      const duration = 4000;
      const startTime = Date.now();
      const startRotation = currentRotation;
      
      function animate() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const eased = 1 - Math.pow(1 - progress, 3);
        currentRotation = startRotation + (targetRotation - startRotation) * eased;
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          spinning = false;
          spinBtn.disabled = false;
          
          const normalizedRotation = currentRotation % (Math.PI * 2);
          const segmentAngle = (Math.PI * 2) / segments.length;
          const selectedIndex = Math.floor((Math.PI * 2 - normalizedRotation + Math.PI / 2) / segmentAngle) % segments.length;
          const winner = segments[selectedIndex];
          
          resultDisplay.textContent = `You won: ${winner.text}`;
          resultDisplay.style.color = winner.color;
          
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: [winner.color]
          });
          
          showNotification(`🎊 ${winner.text}`, 'success');
        }
      }
      animate();
    });
  }
  
  drawWheel();
  console.log('✅ Fortune Wheel initialized!');
}

// ==================== ADVANCED FEATURE 3: FLOATING MESSAGES ====================
function initFloatingMessages() {
  const btn = document.getElementById('send-floating-message');
  const input = document.getElementById('floating-message-input');
  
  if (!btn || !input) return;
  
  class FloatingMessage {
    constructor(text) {
      this.element = document.createElement('div');
      this.element.className = 'floating-message';
      this.element.textContent = text;
      this.element.style.cssText = `
        position: fixed;
        left: ${Math.random() * 80 + 10}%;
        top: 100vh;
        padding: 15px 25px;
        background: linear-gradient(135deg, ${this.randomColor()}, ${this.randomColor()});
        color: white;
        border-radius: 50px;
        font-size: 18px;
        font-weight: 600;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 9999;
        pointer-events: none;
        animation: floatUp 8s ease-out forwards;
        opacity: 0;
      `;
      
      document.body.appendChild(this.element);
      
      setTimeout(() => this.element.remove(), 8000);
    }
    
    randomColor() {
      const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#feca57', '#ff9ff3', '#667eea', '#764ba2', '#f093fb'];
      return colors[Math.floor(Math.random() * colors.length)];
    }
  }
  
  btn.addEventListener('click', () => {
    const text = input.value.trim();
    if (!text) {
      showNotification('⚠️ Please enter a message!', 'info');
      return;
    }
    
    new FloatingMessage(text);
    input.value = '';
    
    confetti({
      particleCount: 30,
      spread: 50,
      origin: { y: 0.8 }
    });
    
    showNotification('�� Message sent to the sky!', 'success');
  });
  
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') btn.click();
  });
  
  console.log('✅ Floating Messages initialized!');
}

// ==================== ADVANCED FEATURE 4: BIRTHDAY COUNTDOWN PARTY ====================
function initCountdownParty() {
  const section = document.getElementById('countdown-party');
  if (!section) return;
  
  const canvas = document.getElementById('countdown-canvas');
  const ctx = canvas?.getContext('2d');
  const startBtn = document.getElementById('start-countdown-party');
  
  if (!canvas || !ctx) return;
  
  canvas.width = canvas.offsetWidth;
  canvas.height = 300;
  
  let countdown = 10;
  let running = false;
  let particles = [];
  
  class PartyParticle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 4;
      this.vy = (Math.random() - 0.5) * 4;
      this.size = 3 + Math.random() * 5;
      this.color = `hsl(${Math.random() * 360}, 100%, 50%)`;
      this.alpha = 1;
    }
    
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.alpha -= 0.01;
      
      if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
      if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }
    
    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
  
  function drawCountdown() {
    ctx.fillStyle = 'rgba(10, 14, 39, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach((p, i) => {
      p.update();
      p.draw();
      if (p.alpha <= 0) particles.splice(i, 1);
    });
    
    if (running) {
      // Draw countdown number
      const fontSize = 150 - (10 - countdown) * 10;
      ctx.font = `bold ${fontSize}px Arial`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      // Glow effect
      ctx.shadowBlur = 30;
      ctx.shadowColor = countdown <= 3 ? '#ff6b6b' : '#4facfe';
      
      // Gradient text
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#f093fb');
      gradient.addColorStop(0.5, countdown <= 3 ? '#f5576c' : '#4facfe');
      gradient.addColorStop(1, '#f093fb');
      ctx.fillStyle = gradient;
      
      ctx.fillText(countdown, canvas.width / 2, canvas.height / 2);
      
      // Add particles
      for (let i = 0; i < 3; i++) {
        particles.push(new PartyParticle());
      }
    }
    
    requestAnimationFrame(drawCountdown);
  }
  
  if (startBtn) {
    startBtn.addEventListener('click', () => {
      if (running) return;
      
      running = true;
      countdown = 10;
      startBtn.disabled = true;
      
      const interval = setInterval(() => {
        countdown--;
        
        if (countdown <= 3) {
          // Add more particles for final countdown
          for (let i = 0; i < 10; i++) {
            particles.push(new PartyParticle());
          }
        }
        
        if (countdown === 0) {
          clearInterval(interval);
          running = false;
          startBtn.disabled = false;
          
          // CELEBRATION!
          for (let i = 0; i < 100; i++) {
            particles.push(new PartyParticle());
          }
          
          for (let i = 0; i < 5; i++) {
            setTimeout(() => {
              confetti({
                particleCount: 150,
                spread: 120,
                origin: { x: Math.random(), y: 0.6 },
                colors: ['#f093fb', '#f5576c', '#ffd700', '#4facfe', '#00d2d3']
              });
            }, i * 200);
          }
          
          showNotification('🎉 HAPPY BIRTHDAY! 🎂 Time to celebrate!', 'success');
          
          // Reset countdown
          setTimeout(() => {
            countdown = 10;
          }, 3000);
        }
      }, 1000);
    });
  }
  
  drawCountdown();
  console.log('✅ Countdown Party initialized!');
}

// ==================== ADVANCED FEATURE 5: WISH CONSTELLATION ====================
function initWishConstellation() {
  const section = document.getElementById('wish-constellation');
  if (!section) return;
  
  const canvas = document.getElementById('constellation-canvas');
  const ctx = canvas?.getContext('2d');
  const addWishBtn = document.getElementById('add-wish-star');
  const wishInput = document.getElementById('wish-input');
  
  if (!canvas || !ctx) return;
  
  canvas.width = canvas.offsetWidth;
  canvas.height = 500;
  
  let stars = [];
  
  class WishStar {
    constructor(x, y, wish) {
      this.x = x;
      this.y = y;
      this.wish = wish;
      this.size = 0;
      this.targetSize = 5 + Math.random() * 8;
      this.twinkle = Math.random() * Math.PI * 2;
      this.color = `hsl(${Math.random() * 60 + 200}, 100%, 70%)`;
      this.growing = true;
    }
    
    update() {
      if (this.growing && this.size < this.targetSize) {
        this.size += 0.5;
      }
      this.twinkle += 0.05;
    }
    
    draw() {
      const brightness = 0.7 + Math.sin(this.twinkle) * 0.3;
      
      ctx.save();
      ctx.globalAlpha = brightness;
      
      // Glow
      const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 3);
      gradient.addColorStop(0, this.color);
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
      ctx.fill();
      
      // Star
      ctx.fillStyle = '#ffffff';
      ctx.shadowBlur = 15;
      ctx.shadowColor = this.color;
      this.drawStar(this.x, this.y, 5, this.size * 2, this.size);
      
      ctx.restore();
    }
    
    drawStar(cx, cy, spikes, outerRadius, innerRadius) {
      let rot = Math.PI / 2 * 3;
      let x = cx;
      let y = cy;
      const step = Math.PI / spikes;
      
      ctx.beginPath();
      ctx.moveTo(cx, cy - outerRadius);
      
      for (let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outerRadius;
        y = cy + Math.sin(rot) * outerRadius;
        ctx.lineTo(x, y);
        rot += step;
        
        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        ctx.lineTo(x, y);
        rot += step;
      }
      
      ctx.lineTo(cx, cy - outerRadius);
      ctx.closePath();
      ctx.fill();
    }
  }
  
  function drawConstellation() {
    // Background
    ctx.fillStyle = '#0a0e1f';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw connections between nearby stars
    ctx.strokeStyle = 'rgba(100, 150, 255, 0.2)';
    ctx.lineWidth = 1;
    
    for (let i = 0; i < stars.length; i++) {
      for (let j = i + 1; j < stars.length; j++) {
        const dx = stars[i].x - stars[j].x;
        const dy = stars[i].y - stars[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 150) {
          ctx.beginPath();
          ctx.moveTo(stars[i].x, stars[i].y);
          ctx.lineTo(stars[j].x, stars[j].y);
          ctx.stroke();
        }
      }
    }
    
    // Update and draw stars
    stars.forEach(star => {
      star.update();
      star.draw();
    });
    
    requestAnimationFrame(drawConstellation);
  }
  
  if (addWishBtn && wishInput) {
    addWishBtn.addEventListener('click', () => {
      const wish = wishInput.value.trim();
      if (!wish) {
        showNotification('⚠️ Please enter a wish!', 'info');
        return;
      }
      
      const x = Math.random() * (canvas.width - 100) + 50;
      const y = Math.random() * (canvas.height - 100) + 50;
      
      const star = new WishStar(x, y, wish);
      stars.push(star);
      
      wishInput.value = '';
      
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { x: x / canvas.width, y: y / canvas.height },
        colors: [star.color]
      });
      
      showNotification(`⭐ Wish added to your constellation!`, 'success');
    });
    
    wishInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') addWishBtn.click();
    });
  }
  
  // Add some initial stars
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      const x = Math.random() * (canvas.width - 100) + 50;
      const y = Math.random() * (canvas.height - 100) + 50;
      stars.push(new WishStar(x, y, 'Birthday wish ✨'));
    }, i * 500);
  }
  
  drawConstellation();
  console.log('✅ Wish Constellation initialized!');
}

// Initialize all new advanced features
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    init3DCakeAnimator();
    initFortuneWheel();
    initFloatingMessages();
    initCountdownParty();
    initWishConstellation();
    
    console.log('🎉 All advanced features initialized!');
  }, 1500);
});


// ==================== ADVANCED MODERN ANIMATION FEATURES ====================

// 1. Particle Wave Animation
function initParticleWave() {
  const canvas = document.getElementById('particle-wave-canvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  canvas.width = canvas.offsetWidth;
  canvas.height = 400;
  
  class WaveParticle {
    constructor(x, y, index) {
      this.baseX = x;
      this.baseY = y;
      this.x = x;
      this.y = y;
      this.index = index;
      this.size = Math.random() * 3 + 2;
      this.speedX = Math.random() * 0.5 - 0.25;
      this.speedY = Math.random() * 0.5 - 0.25;
      this.color = `hsl(${Math.random() * 60 + 200}, 100%, 60%)`;
      this.angle = Math.random() * Math.PI * 2;
      this.waveAmplitude = 50;
      this.waveSpeed = 0.02;
    }
    
    update(time) {
      // Create wave motion
      this.y = this.baseY + Math.sin(time * this.waveSpeed + this.index * 0.1) * this.waveAmplitude;
      this.x = this.baseX + Math.cos(time * this.waveSpeed * 0.5 + this.index * 0.1) * 20;
      
      // Add slight random movement
      this.angle += 0.02;
      this.x += Math.cos(this.angle) * 0.5;
      this.y += Math.sin(this.angle) * 0.5;
    }
    
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = this.color;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }
  
  const particles = [];
  const particleCount = 100;
  
  // Create particles in a grid
  for (let i = 0; i < particleCount; i++) {
    const x = (i % 10) * (canvas.width / 10) + canvas.width / 20;
    const y = Math.floor(i / 10) * 40 + 50;
    particles.push(new WaveParticle(x, y, i));
  }
  
  let time = 0;
  function animate() {
    ctx.fillStyle = 'rgba(10, 14, 39, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    time++;
    
    // Draw connections between nearby particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 100) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(79, 172, 254, ${1 - distance / 100})`;
          ctx.lineWidth = 1;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    
    // Update and draw particles
    particles.forEach(particle => {
      particle.update(time);
      particle.draw();
    });
    
    requestAnimationFrame(animate);
  }
  
  animate();
  console.log('✅ Particle Wave Animation initialized successfully');
}

// 2. Morphing Shapes Animation
function initMorphingShapes() {
  const canvas = document.getElementById('morphing-shapes-canvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  canvas.width = canvas.offsetWidth;
  canvas.height = 400;
  
  class MorphingShape {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.size = 60;
      this.sides = 3;
      this.targetSides = 3;
      this.rotation = 0;
      this.rotationSpeed = 0.02;
      this.morphProgress = 0;
      this.morphSpeed = 0.02;
      this.color = this.randomColor();
      this.nextColor = this.randomColor();
      this.colorProgress = 0;
    }
    
    randomColor() {
      const hue = Math.random() * 360;
      return `hsl(${hue}, 70%, 60%)`;
    }
    
    update() {
      this.rotation += this.rotationSpeed;
      
      // Morph shape
      if (this.morphProgress < 1) {
        this.morphProgress += this.morphSpeed;
      } else {
        this.sides = this.targetSides;
        this.targetSides = Math.floor(Math.random() * 5) + 3; // 3-7 sides
        this.morphProgress = 0;
      }
      
      // Morph color
      if (this.colorProgress < 1) {
        this.colorProgress += 0.01;
      } else {
        this.color = this.nextColor;
        this.nextColor = this.randomColor();
        this.colorProgress = 0;
      }
    }
    
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      
      const currentSides = this.sides + (this.targetSides - this.sides) * this.easeInOutCubic(this.morphProgress);
      
      ctx.beginPath();
      for (let i = 0; i <= Math.ceil(currentSides); i++) {
        const angle = (Math.PI * 2 * i) / currentSides;
        const x = Math.cos(angle) * this.size;
        const y = Math.sin(angle) * this.size;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      
      // Interpolate colors
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 20;
      ctx.shadowColor = this.color;
      ctx.fill();
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.shadowBlur = 0;
      
      ctx.restore();
    }
    
    easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }
  }
  
  const shapes = [
    new MorphingShape(canvas.width / 4, canvas.height / 2),
    new MorphingShape(canvas.width / 2, canvas.height / 2),
    new MorphingShape(3 * canvas.width / 4, canvas.height / 2)
  ];
  
  function animate() {
    ctx.fillStyle = '#0a0e27';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    shapes.forEach(shape => {
      shape.update();
      shape.draw();
    });
    
    requestAnimationFrame(animate);
  }
  
  animate();
  console.log('✅ Morphing Shapes Animation initialized successfully');
}

// 3. Text Explosion Effect
function initTextExplosion() {
  const button = document.getElementById('explode-text-btn');
  const canvas = document.getElementById('text-explosion-canvas');
  if (!button || !canvas) return;
  
  const ctx = canvas.getContext('2d');
  canvas.width = canvas.offsetWidth;
  canvas.height = 300;
  
  class TextParticle {
    constructor(x, y, char) {
      this.x = x;
      this.y = y;
      this.char = char;
      this.vx = (Math.random() - 0.5) * 15;
      this.vy = (Math.random() - 0.5) * 15;
      this.rotation = Math.random() * Math.PI * 2;
      this.rotationSpeed = (Math.random() - 0.5) * 0.3;
      this.alpha = 1;
      this.gravity = 0.3;
      this.friction = 0.98;
      this.color = `hsl(${Math.random() * 60 + 300}, 100%, 60%)`;
      this.size = 30;
    }
    
    update() {
      this.vy += this.gravity;
      this.vx *= this.friction;
      this.vy *= this.friction;
      this.x += this.vx;
      this.y += this.vy;
      this.rotation += this.rotationSpeed;
      this.alpha -= 0.01;
    }
    
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      ctx.globalAlpha = this.alpha;
      ctx.font = `bold ${this.size}px Arial`;
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = this.color;
      ctx.fillText(this.char, 0, 0);
      ctx.shadowBlur = 0;
      ctx.restore();
    }
  }
  
  let particles = [];
  let animationId;
  
  function explodeText(text) {
    particles = [];
    ctx.font = 'bold 60px Arial';
    const textWidth = ctx.measureText(text).width;
    const startX = (canvas.width - textWidth) / 2;
    const startY = canvas.height / 2;
    
    let currentX = startX;
    for (let char of text) {
      if (char !== ' ') {
        particles.push(new TextParticle(currentX, startY, char));
      }
      currentX += ctx.measureText(char).width;
    }
    
    // Launch confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  }
  
  function animate() {
    ctx.fillStyle = 'rgba(10, 14, 39, 0.2)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    particles = particles.filter(p => p.alpha > 0);
    
    particles.forEach(particle => {
      particle.update();
      particle.draw();
    });
    
    if (particles.length > 0) {
      animationId = requestAnimationFrame(animate);
    }
  }
  
  button.addEventListener('click', () => {
    const text = 'HAPPY BIRTHDAY!';
    explodeText(text);
    if (animationId) cancelAnimationFrame(animationId);
    animate();
  });
  
  // Initial text display
  ctx.fillStyle = '#0a0e27';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.font = 'bold 60px Arial';
  ctx.fillStyle = '#f093fb';
  ctx.textAlign = 'center';
  ctx.fillText('HAPPY BIRTHDAY!', canvas.width / 2, canvas.height / 2);
  
  console.log('✅ Text Explosion Effect initialized successfully');
}

// 4. Liquid Bubble Animation
function initLiquidBubbles() {
  const canvas = document.getElementById('liquid-bubbles-canvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  canvas.width = canvas.offsetWidth;
  canvas.height = 400;
  
  class Bubble {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = canvas.height + 100;
      this.radius = Math.random() * 40 + 20;
      this.speedY = Math.random() * 2 + 1;
      this.speedX = (Math.random() - 0.5) * 2;
      this.color = `hsla(${Math.random() * 60 + 280}, 80%, 60%, 0.6)`;
      this.wobble = Math.random() * Math.PI * 2;
      this.wobbleSpeed = Math.random() * 0.05 + 0.02;
    }
    
    update() {
      this.y -= this.speedY;
      this.wobble += this.wobbleSpeed;
      this.x += Math.sin(this.wobble) * 2 + this.speedX;
      
      // Bounce off edges
      if (this.x < this.radius || this.x > canvas.width - this.radius) {
        this.speedX *= -1;
      }
    }
    
    draw() {
      // Draw bubble with gradient
      const gradient = ctx.createRadialGradient(
        this.x - this.radius / 3,
        this.y - this.radius / 3,
        0,
        this.x,
        this.y,
        this.radius
      );
      gradient.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
      gradient.addColorStop(0.5, this.color);
      gradient.addColorStop(1, 'rgba(100, 100, 255, 0.3)');
      
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();
      
      // Highlight
      ctx.beginPath();
      ctx.arc(
        this.x - this.radius / 3,
        this.y - this.radius / 3,
        this.radius / 4,
        0,
        Math.PI * 2
      );
      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.fill();
      
      // Shimmer
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  
  const bubbles = [];
  const maxBubbles = 15;
  
  function animate() {
    // Create gradient background
    const bgGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    bgGradient.addColorStop(0, '#1a1f3a');
    bgGradient.addColorStop(1, '#0a0e27');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add new bubbles
    if (bubbles.length < maxBubbles && Math.random() < 0.05) {
      bubbles.push(new Bubble());
    }
    
    // Update and draw bubbles
    for (let i = bubbles.length - 1; i >= 0; i--) {
      bubbles[i].update();
      bubbles[i].draw();
      
      // Remove bubbles that float off screen
      if (bubbles[i].y < -100) {
        bubbles.splice(i, 1);
      }
    }
    
    requestAnimationFrame(animate);
  }
  
  animate();
  console.log('✅ Liquid Bubbles Animation initialized successfully');
}

// 5. Glowing Path Tracer
function initGlowingPathTracer() {
  const canvas = document.getElementById('path-tracer-canvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  canvas.width = canvas.offsetWidth;
  canvas.height = 400;
  
  class PathPoint {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.life = 1;
      this.size = Math.random() * 4 + 2;
    }
  }
  
  const paths = [];
  const maxPathLength = 50;
  let mouseX = canvas.width / 2;
  let mouseY = canvas.height / 2;
  let hue = 0;
  
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
  });
  
  canvas.addEventListener('touchmove', (e) => {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches[0];
    mouseX = touch.clientX - rect.left;
    mouseY = touch.clientY - rect.top;
  });
  
  function animate() {
    ctx.fillStyle = 'rgba(10, 14, 39, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add new point to path
    paths.push(new PathPoint(mouseX, mouseY));
    if (paths.length > maxPathLength) {
      paths.shift();
    }
    
    hue = (hue + 1) % 360;
    
    // Draw paths with glow
    for (let i = 0; i < paths.length; i++) {
      const point = paths[i];
      const nextPoint = paths[i + 1];
      
      if (nextPoint) {
        const alpha = i / paths.length;
        const color = `hsla(${hue}, 100%, 60%, ${alpha})`;
        
        ctx.beginPath();
        ctx.moveTo(point.x, point.y);
        ctx.lineTo(nextPoint.x, nextPoint.y);
        ctx.strokeStyle = color;
        ctx.lineWidth = point.size * alpha;
        ctx.shadowBlur = 20;
        ctx.shadowColor = color;
        ctx.stroke();
        ctx.shadowBlur = 0;
      }
      
      // Draw point
      ctx.beginPath();
      ctx.arc(point.x, point.y, point.size, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${hue}, 100%, 60%, ${i / paths.length})`;
      ctx.fill();
    }
    
    requestAnimationFrame(animate);
  }
  
  animate();
  console.log('✅ Glowing Path Tracer initialized successfully');
}

// ==================== NEW IMAGE FEATURES ====================

// All available images
const allImages = [
  'memories/m1.jpeg',
  'memories/m2.jpeg',
  'memories/m3.jpeg',
  'memories/m4.jpeg',
  'memories/m5.jpeg'
];

// Image Slideshow Carousel
function initImageSlideshow() {
  const section = document.getElementById('image-slideshow');
  const btn = document.getElementById('btn-image-slideshow');
  const track = document.getElementById('slideshow-track');
  const thumbnails = document.getElementById('slideshow-thumbnails');
  const prevBtn = document.getElementById('slideshow-prev');
  const nextBtn = document.getElementById('slideshow-next');
  const playPauseBtn = document.getElementById('slideshow-play-pause');
  const shuffleBtn = document.getElementById('slideshow-shuffle');
  const currentSpan = document.getElementById('slideshow-current');
  const totalSpan = document.getElementById('slideshow-total');
  
  if (!section || !btn) return;
  
  let currentIndex = 0;
  let isPlaying = false;
  let autoPlayInterval = null;
  
  // Create slideshow items
  function createSlideshow() {
    track.innerHTML = '';
    thumbnails.innerHTML = '';
    totalSpan.textContent = allImages.length;
    
    allImages.forEach((src, index) => {
      // Main slide
      const slide = document.createElement('div');
      slide.className = 'slideshow-slide';
      slide.dataset.index = index;
      const img = document.createElement('img');
      img.src = src;
      img.alt = `Memory ${index + 1}`;
      slide.appendChild(img);
      track.appendChild(slide);
      
      // Thumbnail
      const thumb = document.createElement('div');
      thumb.className = 'slideshow-thumbnail';
      thumb.dataset.index = index;
      const thumbImg = document.createElement('img');
      thumbImg.src = src;
      thumbImg.alt = `Thumbnail ${index + 1}`;
      thumb.appendChild(thumbImg);
      thumb.addEventListener('click', () => goToSlide(index));
      thumbnails.appendChild(thumb);
    });
    
    updateSlideshow();
  }
  
  function goToSlide(index) {
    currentIndex = index;
    updateSlideshow();
  }
  
  function updateSlideshow() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    currentSpan.textContent = currentIndex + 1;
    
    // Update active thumbnail
    thumbnails.querySelectorAll('.slideshow-thumbnail').forEach((thumb, i) => {
      thumb.classList.toggle('active', i === currentIndex);
    });
  }
  
  function nextSlide() {
    currentIndex = (currentIndex + 1) % allImages.length;
    updateSlideshow();
  }
  
  function prevSlide() {
    currentIndex = (currentIndex - 1 + allImages.length) % allImages.length;
    updateSlideshow();
  }
  
  function toggleAutoPlay() {
    isPlaying = !isPlaying;
    playPauseBtn.textContent = isPlaying ? '⏸️ Pause' : '▶️ Play';
    
    if (isPlaying) {
      autoPlayInterval = setInterval(nextSlide, 3000);
    } else {
      clearInterval(autoPlayInterval);
    }
  }
  
  btn.addEventListener('click', () => {
    section.style.display = section.style.display === 'none' ? 'block' : 'none';
    if (section.style.display === 'block') {
      section.scrollIntoView({ behavior: 'smooth' });
      createSlideshow();
    }
  });
  
  prevBtn?.addEventListener('click', prevSlide);
  nextBtn?.addEventListener('click', nextSlide);
  playPauseBtn?.addEventListener('click', toggleAutoPlay);
  shuffleBtn?.addEventListener('click', () => {
    allImages.sort(() => Math.random() - 0.5);
    createSlideshow();
  });
  
  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (section.style.display === 'block') {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    }
  });
}

// Photo Puzzle Game
function initPhotoPuzzle() {
  const section = document.getElementById('photo-puzzle');
  const btn = document.getElementById('btn-photo-puzzle');
  const board = document.getElementById('photo-puzzle-board');
  const startBtn = document.getElementById('puzzle-start-btn');
  const hintBtn = document.getElementById('puzzle-hint-btn');
  const solveBtn = document.getElementById('puzzle-solve-btn');
  const difficultySelect = document.getElementById('puzzle-difficulty');
  const imageSelect = document.getElementById('puzzle-image-select');
  const movesSpan = document.getElementById('puzzle-moves');
  const timeSpan = document.getElementById('puzzle-time');
  const completeDiv = document.getElementById('puzzle-complete');
  
  if (!section || !btn) return;
  
  let gridSize = 4;
  let puzzle = [];
  let emptyPos = null;
  let moves = 0;
  let startTime = null;
  let timerInterval = null;
  let currentImage = 'p1.jpeg';
  
  function createPuzzle() {
    board.innerHTML = '';
    moves = 0;
    movesSpan.textContent = '0';
    startTime = Date.now();
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(updateTimer, 1000);
    
    const size = gridSize * gridSize;
    puzzle = Array.from({ length: size - 1 }, (_, i) => i + 1);
    puzzle.push(null);
    emptyPos = size - 1;
    
    shufflePuzzle();
    renderPuzzle();
    
    startBtn.disabled = true;
    hintBtn.disabled = false;
    solveBtn.disabled = false;
  }
  
  function shufflePuzzle() {
    for (let i = 0; i < 1000; i++) {
      const directions = [];
      const row = Math.floor(emptyPos / gridSize);
      const col = emptyPos % gridSize;
      
      if (row > 0) directions.push(emptyPos - gridSize);
      if (row < gridSize - 1) directions.push(emptyPos + gridSize);
      if (col > 0) directions.push(emptyPos - 1);
      if (col < gridSize - 1) directions.push(emptyPos + 1);
      
      const randomDir = directions[Math.floor(Math.random() * directions.length)];
      [puzzle[emptyPos], puzzle[randomDir]] = [puzzle[randomDir], puzzle[emptyPos]];
      emptyPos = randomDir;
    }
  }
  
  function renderPuzzle() {
    board.style.gridTemplateColumns = `repeat(${gridSize}, 1fr)`;
    board.innerHTML = '';
    
    puzzle.forEach((value, index) => {
      const piece = document.createElement('div');
      piece.className = 'puzzle-piece';
      
      if (value !== null) {
        const img = document.createElement('img');
        const row = Math.floor((value - 1) / gridSize);
        const col = (value - 1) % gridSize;
        img.src = `image/${currentImage}`;
        img.style.objectPosition = `${-col * (100 / gridSize)}% ${-row * (100 / gridSize)}%`;
        img.style.width = `${gridSize * 100}%`;
        img.style.height = `${gridSize * 100}%`;
        piece.appendChild(img);
        piece.dataset.value = value;
        piece.addEventListener('click', () => movePiece(index));
      } else {
        piece.className = 'puzzle-piece empty';
      }
      
      board.appendChild(piece);
    });
  }
  
  function movePiece(index) {
    const row = Math.floor(index / gridSize);
    const col = index % gridSize;
    const emptyRow = Math.floor(emptyPos / gridSize);
    const emptyCol = emptyPos % gridSize;
    
    if ((row === emptyRow && Math.abs(col - emptyCol) === 1) ||
        (col === emptyCol && Math.abs(row - emptyRow) === 1)) {
      [puzzle[index], puzzle[emptyPos]] = [puzzle[emptyPos], puzzle[index]];
      emptyPos = index;
      moves++;
      movesSpan.textContent = moves;
      renderPuzzle();
      checkComplete();
    }
  }
  
  function checkComplete() {
    const isComplete = puzzle.every((value, index) => 
      value === null || value === index + 1
    );
    
    if (isComplete) {
      clearInterval(timerInterval);
      completeDiv.style.display = 'block';
      document.getElementById('puzzle-complete-message').textContent = 
        `🎉 Solved in ${moves} moves! Time: ${timeSpan.textContent}`;
    }
  }
  
  function updateTimer() {
    if (!startTime) return;
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;
    timeSpan.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }
  
  btn.addEventListener('click', () => {
    section.style.display = section.style.display === 'none' ? 'block' : 'none';
    if (section.style.display === 'block') {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  });
  
  startBtn?.addEventListener('click', createPuzzle);
  difficultySelect?.addEventListener('change', (e) => {
    gridSize = e.target.value === 'easy' ? 3 : e.target.value === 'medium' ? 4 : 5;
  });
  imageSelect?.addEventListener('change', (e) => {
    currentImage = e.target.value;
  });
  solveBtn?.addEventListener('click', () => {
    puzzle = Array.from({ length: gridSize * gridSize - 1 }, (_, i) => i + 1);
    puzzle.push(null);
    emptyPos = puzzle.length - 1;
    renderPuzzle();
    checkComplete();
  });
}

// Photo Memory Game
function initPhotoMemory() {
  const section = document.getElementById('photo-memory');
  const btn = document.getElementById('btn-photo-memory');
  const grid = document.getElementById('photo-memory-grid');
  const startBtn = document.getElementById('memory-start-btn');
  const resetBtn = document.getElementById('memory-reset-btn');
  const pairsFoundSpan = document.getElementById('memory-pairs-found');
  const totalPairsSpan = document.getElementById('memory-total-pairs');
  const movesSpan = document.getElementById('memory-moves-count');
  const timeSpan = document.getElementById('memory-time-count');
  const completeDiv = document.getElementById('memory-complete');
  
  if (!section || !btn) return;
  
  let cards = [];
  let flippedCards = [];
  let matchedPairs = 0;
  let moves = 0;
  let startTime = null;
  let timerInterval = null;
  let isGameActive = false;
  
  function createGame() {
    grid.innerHTML = '';
    cards = [];
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    isGameActive = true;
    startTime = Date.now();
    
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(updateTimer, 1000);
    
    // Create pairs from images
    const imagePairs = [...allImages, ...allImages];
    imagePairs.sort(() => Math.random() - 0.5);
    
    totalPairsSpan.textContent = allImages.length;
    pairsFoundSpan.textContent = '0';
    movesSpan.textContent = '0';
    
    imagePairs.forEach((src, index) => {
      const card = document.createElement('div');
      card.className = 'memory-card';
      card.dataset.index = index;
      card.dataset.src = src;
      
      const front = document.createElement('div');
      front.className = 'memory-card-front';
      front.innerHTML = '🎴';
      
      const back = document.createElement('div');
      back.className = 'memory-card-back';
      const img = document.createElement('img');
      img.src = src;
      img.alt = 'Memory card';
      back.appendChild(img);
      
      card.appendChild(front);
      card.appendChild(back);
      
      card.addEventListener('click', () => flipCard(card));
      grid.appendChild(card);
      cards.push(card);
    });
    
    completeDiv.style.display = 'none';
  }
  
  function flipCard(card) {
    if (!isGameActive || card.classList.contains('flipped') || card.classList.contains('matched') || flippedCards.length >= 2) return;
    
    card.classList.add('flipped');
    flippedCards.push(card);
    
    if (flippedCards.length === 2) {
      moves++;
      movesSpan.textContent = moves;
      
      const [card1, card2] = flippedCards;
      if (card1.dataset.src === card2.dataset.src) {
        setTimeout(() => {
          card1.classList.add('matched');
          card2.classList.add('matched');
          matchedPairs++;
          pairsFoundSpan.textContent = matchedPairs;
          flippedCards = [];
          
          if (matchedPairs === allImages.length) {
            isGameActive = false;
            clearInterval(timerInterval);
            completeDiv.style.display = 'block';
            document.getElementById('memory-complete-message').textContent = 
              `🎉 Amazing! You found all pairs in ${moves} moves! Time: ${timeSpan.textContent}`;
          }
        }, 500);
      } else {
        setTimeout(() => {
          card1.classList.remove('flipped');
          card2.classList.remove('flipped');
          flippedCards = [];
        }, 1000);
      }
    }
  }
  
  function updateTimer() {
    if (!startTime) return;
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;
    timeSpan.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }
  
  btn.addEventListener('click', () => {
    section.style.display = section.style.display === 'none' ? 'block' : 'none';
    if (section.style.display === 'block') {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  });
  
  startBtn?.addEventListener('click', createGame);
  resetBtn?.addEventListener('click', createGame);
  document.getElementById('memory-play-again-btn')?.addEventListener('click', createGame);
}

// Image Collage Generator
function initImageCollage() {
  const section = document.getElementById('image-collage');
  const btn = document.getElementById('btn-image-collage');
  const canvas = document.getElementById('collage-canvas');
  const generateBtn = document.getElementById('collage-generate-btn');
  const downloadBtn = document.getElementById('collage-download-btn');
  const shuffleBtn = document.getElementById('collage-shuffle-btn');
  const layoutSelect = document.getElementById('collage-layout');
  
  if (!section || !btn || !canvas) return;
  
  const ctx = canvas.getContext('2d');
  canvas.width = 800;
  canvas.height = 800;
  
  function generateCollage() {
    const layout = layoutSelect.value;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Add background
    ctx.fillStyle = '#f0f0f0';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    if (layout === 'grid') {
      // 2x3 grid
      const cols = 2;
      const rows = 3;
      const cellWidth = canvas.width / cols;
      const cellHeight = canvas.height / rows;
      
      allImages.forEach((src, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        if (row < rows) {
          drawImageInCell(src, col * cellWidth, row * cellHeight, cellWidth, cellHeight);
        }
      });
    } else if (layout === 'mosaic') {
      // Random sizes
      allImages.forEach((src, i) => {
        const x = Math.random() * (canvas.width - 150);
        const y = Math.random() * (canvas.height - 150);
        const size = 100 + Math.random() * 100;
        drawImageInCell(src, x, y, size, size);
      });
    } else if (layout === 'polaroid') {
      // Polaroid style
      allImages.forEach((src, i) => {
        const x = 50 + (i % 2) * 400;
        const y = 50 + Math.floor(i / 2) * 250;
        drawPolaroid(src, x, y);
      });
    }
    
    // Add text if enabled
    if (document.getElementById('collage-add-text')?.checked) {
      ctx.fillStyle = '#333';
      ctx.font = 'bold 40px Poppins';
      ctx.textAlign = 'center';
      ctx.fillText(`Happy Birthday ${FRIEND_NAME}!`, canvas.width / 2, 50);
    }
    
    downloadBtn.disabled = false;
  }
  
  function drawImageInCell(src, x, y, width, height) {
    const img = new Image();
    img.onload = () => {
      ctx.save();
      if (document.getElementById('collage-add-frames')?.checked) {
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 5;
        ctx.strokeRect(x, y, width, height);
      }
      ctx.drawImage(img, x + 5, y + 5, width - 10, height - 10);
      ctx.restore();
    };
    img.src = src;
  }
  
  function drawPolaroid(src, x, y) {
    const img = new Image();
    img.onload = () => {
      ctx.fillStyle = '#fff';
      ctx.fillRect(x, y, 300, 350);
      ctx.drawImage(img, x + 20, y + 20, 260, 260);
      ctx.fillStyle = '#333';
      ctx.font = '20px Poppins';
      ctx.fillText('Memory', x + 150, y + 320);
    };
    img.src = src;
  }
  
  btn.addEventListener('click', () => {
    section.style.display = section.style.display === 'none' ? 'block' : 'none';
    if (section.style.display === 'block') {
      section.scrollIntoView({ behavior: 'smooth' });
      generateCollage();
    }
  });
  
  generateBtn?.addEventListener('click', generateCollage);
  shuffleBtn?.addEventListener('click', () => {
    allImages.sort(() => Math.random() - 0.5);
    generateCollage();
  });
  downloadBtn?.addEventListener('click', () => {
    const link = document.createElement('a');
    link.download = `birthday-collage-${FRIEND_NAME}.png`;
    link.href = canvas.toDataURL();
    link.click();
  });
}

// Photo Timeline
function initPhotoTimeline() {
  const section = document.getElementById('photo-timeline');
  const btn = document.getElementById('btn-photo-timeline');
  const eventsContainer = document.getElementById('timeline-events');
  const autoPlayBtn = document.getElementById('timeline-auto-play');
  const pauseBtn = document.getElementById('timeline-pause');
  const resetBtn = document.getElementById('timeline-reset');
  
  if (!section || !btn) return;
  
  let currentEvent = 0;
  let autoPlayInterval = null;
  
  const timelineEvents = allImages.map((src, i) => ({
    image: src,
    title: `Memory ${i + 1}`,
    description: `A special moment captured in time - ${FRIEND_NAME}'s birthday celebration!`,
    date: `2025-${String(i + 1).padStart(2, '0')}-14`
  }));
  
  function createTimeline() {
    eventsContainer.innerHTML = '';
    
    timelineEvents.forEach((event, index) => {
      const eventDiv = document.createElement('div');
      eventDiv.className = 'timeline-event';
      eventDiv.dataset.index = index;
      
      const isLeft = index % 2 === 0;
      eventDiv.classList.add(isLeft ? 'left' : 'right');
      
      eventDiv.innerHTML = `
        <div class="timeline-content">
          <div class="timeline-date">${event.date}</div>
          <h3>${event.title}</h3>
          <p>${event.description}</p>
          <img src="${event.image}" alt="${event.title}">
        </div>
      `;
      
      eventDiv.addEventListener('click', () => showEvent(index));
      eventsContainer.appendChild(eventDiv);
    });
    
    showEvent(0);
  }
  
  function showEvent(index) {
    currentEvent = index;
    eventsContainer.querySelectorAll('.timeline-event').forEach((ev, i) => {
      ev.classList.toggle('active', i === index);
    });
    eventsContainer.scrollTo({
      left: 0,
      top: eventsContainer.querySelectorAll('.timeline-event')[index].offsetTop - 100,
      behavior: 'smooth'
    });
  }
  
  function startAutoPlay() {
    if (autoPlayInterval) clearInterval(autoPlayInterval);
    autoPlayInterval = setInterval(() => {
      currentEvent = (currentEvent + 1) % timelineEvents.length;
      showEvent(currentEvent);
    }, 3000);
  }
  
  function stopAutoPlay() {
    if (autoPlayInterval) clearInterval(autoPlayInterval);
  }
  
  btn.addEventListener('click', () => {
    section.style.display = section.style.display === 'none' ? 'block' : 'none';
    if (section.style.display === 'block') {
      section.scrollIntoView({ behavior: 'smooth' });
      createTimeline();
    }
  });
  
  autoPlayBtn?.addEventListener('click', startAutoPlay);
  pauseBtn?.addEventListener('click', stopAutoPlay);
  resetBtn?.addEventListener('click', () => {
    stopAutoPlay();
    showEvent(0);
  });
}

// Photo Story Creator
function initPhotoStory() {
  const section = document.getElementById('photo-story');
  const btn = document.getElementById('btn-photo-story');
  const pagesContainer = document.getElementById('story-pages');
  const addPageBtn = document.getElementById('story-add-page');
  const removePageBtn = document.getElementById('story-remove-page');
  const previewBtn = document.getElementById('story-preview');
  const saveBtn = document.getElementById('story-save');
  const previewModal = document.getElementById('story-preview-modal');
  const closePreview = document.getElementById('story-close-preview');
  const templateBtns = document.querySelectorAll('.template-btn');
  
  if (!section || !btn) return;
  
  let storyPages = [];
  
  function createPage(imageIndex = 0) {
    return {
      image: allImages[imageIndex] || allImages[0],
      caption: `Page ${storyPages.length + 1} - Write your story here!`,
      title: `Chapter ${storyPages.length + 1}`
    };
  }
  
  function renderPages() {
    pagesContainer.innerHTML = '';
    storyPages.forEach((page, index) => {
      const pageDiv = document.createElement('div');
      pageDiv.className = 'story-page';
      pageDiv.innerHTML = `
        <div class="story-page-number">Page ${index + 1}</div>
        <select class="story-image-select" data-index="${index}">
          ${allImages.map((img, i) => `<option value="${i}" ${page.image === img ? 'selected' : ''}>Photo ${i + 1}</option>`).join('')}
        </select>
        <input type="text" class="story-title-input" placeholder="Page Title" value="${page.title}" data-index="${index}">
        <textarea class="story-caption-input" placeholder="Write your story..." data-index="${index}">${page.caption}</textarea>
        <img src="${page.image}" alt="Story image" class="story-page-image">
      `;
      pagesContainer.appendChild(pageDiv);
    });
    
    // Add event listeners
    pagesContainer.querySelectorAll('.story-image-select').forEach(select => {
      select.addEventListener('change', (e) => {
        const index = parseInt(e.target.dataset.index);
        storyPages[index].image = allImages[parseInt(e.target.value)];
        renderPages();
      });
    });
    
    pagesContainer.querySelectorAll('.story-title-input').forEach(input => {
      input.addEventListener('input', (e) => {
        const index = parseInt(e.target.dataset.index);
        storyPages[index].title = e.target.value;
      });
    });
    
    pagesContainer.querySelectorAll('.story-caption-input').forEach(textarea => {
      textarea.addEventListener('input', (e) => {
        const index = parseInt(e.target.dataset.index);
        storyPages[index].caption = e.target.value;
      });
    });
  }
  
  function loadTemplate(template) {
    storyPages = [];
    allImages.forEach((img, i) => {
      storyPages.push({
        image: img,
        title: template === 'birthday' ? `Birthday Memory ${i + 1}` :
               template === 'friendship' ? `Friendship Moment ${i + 1}` :
               template === 'adventure' ? `Adventure ${i + 1}` :
               `Celebration ${i + 1}`,
        caption: `This is a beautiful memory from ${FRIEND_NAME}'s special day!`
      });
    });
    renderPages();
  }
  
  btn.addEventListener('click', () => {
    section.style.display = section.style.display === 'none' ? 'block' : 'none';
    if (section.style.display === 'block') {
      section.scrollIntoView({ behavior: 'smooth' });
      if (storyPages.length === 0) {
        allImages.forEach((_, i) => storyPages.push(createPage(i)));
        renderPages();
      }
    }
  });
  
  addPageBtn?.addEventListener('click', () => {
    storyPages.push(createPage());
    renderPages();
  });
  
  removePageBtn?.addEventListener('click', () => {
    if (storyPages.length > 1) {
      storyPages.pop();
      renderPages();
    }
  });
  
  previewBtn?.addEventListener('click', () => {
    const previewPages = document.getElementById('story-preview-pages');
    previewPages.innerHTML = '';
    storyPages.forEach((page, index) => {
      const pageDiv = document.createElement('div');
      pageDiv.className = 'story-preview-page';
      pageDiv.innerHTML = `
        <h3>${page.title}</h3>
        <img src="${page.image}" alt="${page.title}">
        <p>${page.caption}</p>
      `;
      previewPages.appendChild(pageDiv);
    });
    previewModal.style.display = 'flex';
  });
  
  closePreview?.addEventListener('click', () => {
    previewModal.style.display = 'none';
  });
  
  templateBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      loadTemplate(btn.dataset.template);
    });
  });
  
  saveBtn?.addEventListener('click', () => {
    const storyText = storyPages.map((page, i) => 
      `Page ${i + 1}: ${page.title}\n${page.caption}\n\n`
    ).join('');
    const blob = new Blob([storyText], { type: 'text/plain' });
    const link = document.createElement('a');
    link.download = `${FRIEND_NAME}-birthday-story.txt`;
    link.href = URL.createObjectURL(blob);
    link.click();
  });
}

// ==================== BIRTHDAY VIDEO PLAYER ====================
function initBirthdayVideo() {
  const section = document.getElementById('birthday-video');
  const btn = document.getElementById('btn-birthday-video');
  const video = document.getElementById('birthday-video-player');
  const overlay = document.getElementById('video-overlay');
  const playOverlay = document.getElementById('video-play-overlay');
  const playPauseBtn = document.getElementById('video-play-pause');
  const prevBtn = document.getElementById('video-prev');
  const nextBtn = document.getElementById('video-next');
  const volumeSlider = document.getElementById('video-volume');
  const volumeValue = document.getElementById('video-volume-value');
  const fullscreenBtn = document.getElementById('video-fullscreen');
  const progressBar = document.getElementById('video-progress-bar');
  const progressFill = document.getElementById('video-progress-fill');
  const progressHandle = document.getElementById('video-progress-handle');
  const currentTimeSpan = document.getElementById('video-current-time');
  const totalTimeSpan = document.getElementById('video-duration');
  const videoTitle = document.getElementById('video-title');
  const videoDescription = document.getElementById('video-description');
  const playlistItems = document.querySelectorAll('.playlist-item');
  
  if (!section || !btn || !video) return;
  
  let currentVideoIndex = 0;
  const videos = Array.from(playlistItems).map(item => ({
    src: item.dataset.video,
    title: item.dataset.title,
    description: item.dataset.description
  }));
  
  function loadVideo(index) {
    if (index < 0 || index >= videos.length) return;
    currentVideoIndex = index;
    const currentVideo = videos[index];
    
    video.src = currentVideo.src;
    videoTitle.textContent = currentVideo.title;
    videoDescription.textContent = currentVideo.description;
    
    // Update active playlist item
    playlistItems.forEach((item, i) => {
      item.classList.toggle('active', i === index);
    });
    
    // Load video metadata
    video.load();
    overlay.style.display = 'flex';
  }
  
  function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${String(secs).padStart(2, '0')}`;
  }
  
  function updateProgress() {
    if (video.duration) {
      const progress = (video.currentTime / video.duration) * 100;
      progressFill.style.width = progress + '%';
      progressHandle.style.left = progress + '%';
      currentTimeSpan.textContent = formatTime(video.currentTime);
    }
  }
  
  function togglePlayPause() {
    if (video.paused) {
      video.play();
      playPauseBtn.textContent = '⏸️ Pause';
      overlay.style.display = 'none';
    } else {
      video.pause();
      playPauseBtn.textContent = '▶️ Play';
    }
  }
  
  // Button click handlers
  function showVideoSection() {
    section.style.display = 'block';
    section.scrollIntoView({ behavior: 'smooth' });
    if (video.src) {
      loadVideo(currentVideoIndex);
    } else {
      loadVideo(0);
    }
  }
  
  btn.addEventListener('click', () => {
    if (section.style.display === 'none' || !section.style.display) {
      showVideoSection();
    } else {
      section.style.display = 'none';
    }
  });
  
  // Hero button for easy access
  const heroVideoBtn = document.getElementById('btn-birthday-video-hero');
  if (heroVideoBtn) {
    heroVideoBtn.addEventListener('click', showVideoSection);
  }
  
  // Video controls
  playPauseBtn?.addEventListener('click', togglePlayPause);
  playOverlay?.addEventListener('click', () => {
    video.play();
    overlay.style.display = 'none';
    playPauseBtn.textContent = '⏸️ Pause';
  });
  
  video.addEventListener('click', () => {
    if (video.paused) {
      togglePlayPause();
    }
  });
  
  prevBtn?.addEventListener('click', () => {
    const prevIndex = (currentVideoIndex - 1 + videos.length) % videos.length;
    loadVideo(prevIndex);
  });
  
  nextBtn?.addEventListener('click', () => {
    const nextIndex = (currentVideoIndex + 1) % videos.length;
    loadVideo(nextIndex);
  });
  
  // Volume control
  volumeSlider?.addEventListener('input', (e) => {
    const volume = e.target.value / 100;
    video.volume = volume;
    volumeValue.textContent = Math.round(volume * 100) + '%';
  });
  
  // Fullscreen
  fullscreenBtn?.addEventListener('click', () => {
    if (video.requestFullscreen) {
      video.requestFullscreen();
    } else if (video.webkitRequestFullscreen) {
      video.webkitRequestFullscreen();
    } else if (video.mozRequestFullScreen) {
      video.mozRequestFullScreen();
    }
  });
  
  // Progress bar
  progressBar?.addEventListener('click', (e) => {
    const rect = progressBar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = clickX / rect.width;
    video.currentTime = video.duration * percentage;
  });
  
  // Video events
  video.addEventListener('loadedmetadata', () => {
    if (totalTimeSpan) {
      totalTimeSpan.textContent = formatTime(video.duration);
    }
  });
  
  video.addEventListener('timeupdate', updateProgress);
  
  video.addEventListener('ended', () => {
    playPauseBtn.textContent = '▶️ Play';
    overlay.style.display = 'flex';
    // Auto-play next video
    const nextIndex = (currentVideoIndex + 1) % videos.length;
    if (nextIndex !== 0) {
      setTimeout(() => loadVideo(nextIndex), 1000);
    }
  });
  
  // Playlist items
  playlistItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      loadVideo(index);
      video.play();
      playPauseBtn.textContent = '⏸️ Pause';
    });
  });
  
  // Initialize first video
  if (videos.length > 0) {
    loadVideo(0);
  }
}

// Initialize all advanced animations
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    initParticleWave();
    initMorphingShapes();
    initTextExplosion();
    initLiquidBubbles();
    initGlowingPathTracer();
  }, 2000);
});

// ========================================
// MODERN PARTY ANIMATION FEATURES
// ========================================

// Confetti Explosion Burst
function createConfettiExplosion(x, y) {
  const colors = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4facfe', '#667eea', '#f093fb'];
  const confettiCount = 50;
  
  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti-piece';
    confetti.style.left = x + 'px';
    confetti.style.top = y + 'px';
    confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.width = (Math.random() * 10 + 5) + 'px';
    confetti.style.height = (Math.random() * 10 + 5) + 'px';
    confetti.style.animationDelay = (Math.random() * 0.5) + 's';
    confetti.style.animationDuration = (Math.random() * 2 + 1) + 's';
    
    document.body.appendChild(confetti);
    
    setTimeout(() => confetti.remove(), 3000);
  }
}

// Trigger confetti on clicks
document.addEventListener('click', (e) => {
  if (Math.random() > 0.7) { // 30% chance
    createConfettiExplosion(e.clientX, e.clientY);
  }
});

// Auto-animate elements on scroll
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);
  
  // Add animation classes to cards and sections
  document.querySelectorAll('.card, section').forEach((el, index) => {
    el.classList.add('animate-on-scroll');
    if (index % 3 === 0) el.classList.add('slide-in-left');
    else if (index % 3 === 1) el.classList.add('slide-in-right');
    else el.classList.add('bounce-in');
    
    observer.observe(el);
  });
}

// Enhanced Party Mode Toggle
let partyModeActive = false;
function toggleSuperPartyMode() {
  partyModeActive = !partyModeActive;
  
  if (partyModeActive) {
    // Add party classes to elements
    document.querySelectorAll('.card').forEach(card => {
      card.classList.add('party-mode');
    });
    
    document.querySelectorAll('h1, h2').forEach(heading => {
      heading.classList.add('shimmer-text');
    });
    
    // Start continuous confetti
    const confettiInterval = setInterval(() => {
      if (!partyModeActive) {
        clearInterval(confettiInterval);
        return;
      }
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight * 0.3;
      createConfettiExplosion(x, y);
    }, 1000);
    
    // Celebrate button
    const btn = document.querySelector('[onclick*="toggleDiscoMode"]');
    if (btn) btn.textContent = '🎊 Party Mode ON! 🎊';
  } else {
    // Remove party classes
    document.querySelectorAll('.card').forEach(card => {
      card.classList.remove('party-mode');
    });
    
    document.querySelectorAll('h1, h2').forEach(heading => {
      heading.classList.remove('shimmer-text');
    });
    
    const btn = document.querySelector('[onclick*="toggleDiscoMode"]');
    if (btn) btn.textContent = '🪩 Disco Mode';
  }
}

// Firework burst particles
function createFireworkBurst(x, y) {
  const colors = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4facfe', '#667eea', '#f093fb'];
  const particleCount = 30;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'firework-particle';
    
    const angle = (Math.PI * 2 * i) / particleCount;
    const velocity = Math.random() * 100 + 50;
    const xMove = Math.cos(angle) * velocity;
    const yMove = Math.sin(angle) * velocity;
    
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.setProperty('--x', xMove + 'px');
    particle.style.setProperty('--y', yMove + 'px');
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
    
    document.body.appendChild(particle);
    
    setTimeout(() => particle.remove(), 1000);
  }
}

// Add celebration effects to specific elements
function celebrateElement(element) {
  element.classList.add('celebrate');
  
  setTimeout(() => {
    element.classList.remove('celebrate');
  }, 3000);
}

// Floating hearts animation
function createFloatingHeart(x, y) {
  const heart = document.createElement('div');
  heart.textContent = '💖';
  heart.style.position = 'fixed';
  heart.style.left = x + 'px';
  heart.style.top = y + 'px';
  heart.style.fontSize = '24px';
  heart.style.pointerEvents = 'none';
  heart.style.zIndex = '9999';
  heart.classList.add('float-up', 'heartbeat');
  
  document.body.appendChild(heart);
  
  setTimeout(() => heart.remove(), 2000);
}

// Sparkle trail on mouse move
let sparkleTimeout;
document.addEventListener('mousemove', (e) => {
  clearTimeout(sparkleTimeout);
  sparkleTimeout = setTimeout(() => {
    if (Math.random() > 0.9) { // 10% chance
      const sparkle = document.createElement('div');
      sparkle.textContent = '✨';
      sparkle.style.position = 'fixed';
      sparkle.style.left = e.clientX + 'px';
      sparkle.style.top = e.clientY + 'px';
      sparkle.style.pointerEvents = 'none';
      sparkle.style.zIndex = '9999';
      sparkle.classList.add('spin-fade');
      
      document.body.appendChild(sparkle);
      
      setTimeout(() => sparkle.remove(), 1000);
    }
  }, 50);
});

// Rainbow text effect
function makeRainbowText(element) {
  const text = element.textContent;
  const colors = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4facfe', '#667eea', '#f093fb'];
  
  element.innerHTML = '';
  
  [...text].forEach((char, index) => {
    const span = document.createElement('span');
    span.textContent = char;
    span.style.color = colors[index % colors.length];
    span.style.display = 'inline-block';
    span.classList.add('rotating-star');
    span.style.animationDelay = (index * 0.1) + 's';
    element.appendChild(span);
  });
}

// Birthday balloon release
function releaseBalloons() {
  const balloonEmojis = ['🎈', '🎈', '🎈', '🎈', '🎈'];
  const count = 15;
  
  for (let i = 0; i < count; i++) {
    const balloon = document.createElement('div');
    balloon.textContent = balloonEmojis[Math.floor(Math.random() * balloonEmojis.length)];
    balloon.style.position = 'fixed';
    balloon.style.left = (Math.random() * window.innerWidth) + 'px';
    balloon.style.bottom = '-50px';
    balloon.style.fontSize = '32px';
    balloon.style.pointerEvents = 'none';
    balloon.style.zIndex = '9998';
    balloon.classList.add('balloon-float');
    balloon.style.animationDelay = (Math.random() * 2) + 's';
    
    // Animate upwards
    balloon.animate([
      { transform: 'translateY(0)', opacity: 1 },
      { transform: `translateY(-${window.innerHeight + 100}px)`, opacity: 0 }
    ], {
      duration: 5000 + Math.random() * 3000,
      easing: 'ease-out'
    }).onfinish = () => balloon.remove();
    
    document.body.appendChild(balloon);
  }
}

// Cake animation with candles
function lightBirthdayCake() {
  const cakeSection = document.querySelector('.hero-inner');
  if (!cakeSection) return;
  
  const cake = document.createElement('div');
  cake.innerHTML = '🎂';
  cake.style.fontSize = '100px';
  cake.style.position = 'fixed';
  cake.style.left = '50%';
  cake.style.top = '50%';
  cake.style.transform = 'translate(-50%, -50%)';
  cake.style.zIndex = '10000';
  cake.classList.add('bounce-in', 'zoom-pulse');
  
  document.body.appendChild(cake);
  
  // Add candles effect
  setTimeout(() => {
    createFireworkBurst(window.innerWidth / 2, window.innerHeight / 2);
    createConfettiExplosion(window.innerWidth / 2, window.innerHeight / 2);
  }, 1000);
  
  setTimeout(() => {
    cake.classList.add('spin-fade');
    setTimeout(() => cake.remove(), 1000);
  }, 3000);
}

// Auto-celebrate when countdown reaches zero
const originalCountdownUpdate = window.updateCountdown;
if (originalCountdownUpdate) {
  window.updateCountdown = function() {
    originalCountdownUpdate();
    
    // Check if birthday arrived
    const days = document.querySelector('.countdown-number');
    if (days && days.textContent === '0') {
      releaseBalloons();
      lightBirthdayCake();
      toggleSuperPartyMode();
    }
  };
}

// Initialize party features
setTimeout(() => {
  initScrollAnimations();
  
  // Add shimmer to headings
  document.querySelectorAll('h1').forEach(h1 => {
    if (!h1.classList.contains('shimmer-text')) {
      h1.classList.add('shimmer-text');
    }
  });
  
  // Add neon glow to buttons
  document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.classList.add('neon-glow');
  });
  
  // Celebrate cards on hover
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      if (Math.random() > 0.7) {
        celebrateElement(card);
      }
    });
  });
  
}, 1000);

// Keyboard shortcuts for party effects
document.addEventListener('keydown', (e) => {
  if (e.key === 'b' || e.key === 'B') {
    releaseBalloons();
  }
  if (e.key === 'c' || e.key === 'C') {
    lightBirthdayCake();
  }
  if (e.key === 'p' || e.key === 'P') {
    toggleSuperPartyMode();
  }
  if (e.key === 'f' || e.key === 'F') {
    createFireworkBurst(window.innerWidth / 2, window.innerHeight / 2);
  }
});

