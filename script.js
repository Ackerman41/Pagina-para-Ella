// --- 1. FONDO ESTRELLADO INTERACTIVO (CANVAS) ---
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');
let stars = [];
let mouse = { x: null, y: null };

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
});

window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
});

class Star {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.2;
        this.speedY = (Math.random() - 0.5) * 0.2;
        this.alpha = Math.random();
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
        if (this.y < 0) this.y = canvas.height;
        if (this.y > canvas.height) this.y = 0;

        // Interacción sutil con el cursor (constelación)
        if (mouse.x !== null && mouse.y !== null) {
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(245, 208, 118, ${0.25 - dist / 480})`;
                ctx.lineWidth = 0.6;
                ctx.moveTo(this.x, this.y);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.stroke();
            }
        }
    }

    draw() {
        ctx.fillStyle = `rgba(255, 250, 235, ${this.alpha})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

for (let i = 0; i < 130; i++) {
    stars.push(new Star());
}

function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(star => {
        star.update();
        star.draw();
    });
    requestAnimationFrame(animateStars);
}
animateStars();


// --- 2. CONTROL DE BIENVENIDA Y BIBLIOTECA DE MÚSICA ---
const startBtn = document.getElementById('start-btn');
const welcomeScreen = document.getElementById('welcome-screen');
const mainContent = document.getElementById('main-content');
const bgMusic = document.getElementById('bg-music');

const musicWidget = document.getElementById('music-widget');
const musicToggle = document.getElementById('music-toggle');
const playlistDropdown = document.getElementById('playlist-dropdown');
const chevron = document.getElementById('chevron');
const playPauseBtn = document.getElementById('play-pause-btn');
const equalizer = document.getElementById('equalizer');
const currentSongLabel = document.getElementById('current-song-label');
const songItems = document.querySelectorAll('.song-item');

let currentIndex = 0;

function loadAndPlaySong(index) {
    currentIndex = index;
    const selected = songItems[index];
    if (!selected) return;

    const src = selected.getAttribute('data-src');
    const songName =
        selected.getAttribute('data-song') ||
        selected.querySelector('strong')?.textContent.trim() ||
        `Canción ${index + 1}`;

    songItems.forEach(item => item.classList.remove('active'));
    selected.classList.add('active');

    bgMusic.src = src;
    currentSongLabel.textContent = songName;

    bgMusic.play().then(() => {
        equalizer.classList.remove('paused');
        playPauseBtn.textContent = 'Pausar';
    }).catch(err => {
        console.log("Reproducción bloqueada por el navegador:", err);
        equalizer.classList.add('paused');
        playPauseBtn.textContent = 'Reproducir';
    });
}

// Botón inicial para abrir la página y arrancar la canción 1
startBtn.addEventListener('click', () => {
    bgMusic.volume = 0.55;
    loadAndPlaySong(0);

    welcomeScreen.style.opacity = '0';
    setTimeout(() => {
        welcomeScreen.classList.add('hidden');
        mainContent.classList.remove('hidden');
        musicWidget.classList.remove('hidden');
        checkReveal();
    }, 1000);
});

// Abrir / cerrar la lista desplegable en la esquina superior derecha
musicToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    playlistDropdown.classList.toggle('hidden');
    chevron.classList.toggle('open');
});

// Cerrar el menú desplegable si hace clic fuera de él
document.addEventListener('click', (e) => {
    if (!musicWidget.contains(e.target)) {
        playlistDropdown.classList.add('hidden');
        chevron.classList.remove('open');
    }
});

// Botón Pausar / Reanudar dentro del menú
playPauseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (bgMusic.paused) {
        bgMusic.play();
        equalizer.classList.remove('paused');
        playPauseBtn.textContent = 'Pausar';
    } else {
        bgMusic.pause();
        equalizer.classList.add('paused');
        playPauseBtn.textContent = 'Reanudar';
    }
});

// Cambiar de canción al hacer clic en cualquiera de las 4 opciones
songItems.forEach((item, index) => {
    item.addEventListener('click', (e) => {
        e.stopPropagation();
        loadAndPlaySong(index);
    });
});

// Pasar automáticamente a la siguiente canción cuando termina la actual
bgMusic.addEventListener('ended', () => {
    const nextIndex = (currentIndex + 1) % songItems.length;
    loadAndPlaySong(nextIndex);
});


// --- 3. ANIMACIÓN SUAVE AL HACER SCROLL ---
const reveals = document.querySelectorAll('.reveal');

function checkReveal() {
    const triggerBottom = window.innerHeight * 0.85;
    reveals.forEach(section => {
        const boxTop = section.getBoundingClientRect().top;
        if (boxTop < triggerBottom) {
            section.classList.add('active');
        }
    });
}
window.addEventListener('scroll', checkReveal);


// --- 4. DESEO DE AÑO NUEVO Y CONFETI DORADO ---
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/TU_CODIGO_AQUI';
const celebrateBtn = document.getElementById('celebrate-btn');
const wishInput = document.getElementById('wish-input');
const wishConfirmation = document.getElementById('wish-confirmation');

if (celebrateBtn && wishInput && wishConfirmation) {
    celebrateBtn.addEventListener('click', async () => {
        const wish = wishInput.value.trim();

        if (typeof confetti === 'function') {
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#f5d076', '#ffffff', '#ffd700']
            });
        }

        wishConfirmation.classList.remove('hidden');

        if (!wish) {
            wishConfirmation.textContent = '✨ ¡Feliz Año Nuevo! Por muchos más momentos juntos en 2027.';
            return;
        }

        wishConfirmation.textContent = 'Enviando deseo a las estrellas...';
        celebrateBtn.disabled = true;

        try {
            const formData = new FormData();
            formData.append('deseo_2027', wish);
            formData.append('fecha', new Date().toISOString());

            const res = await fetch(FORMSPREE_ENDPOINT, {
                method: 'POST',
                headers: { 'Accept': 'application/json' },
                body: formData
            });

            const data = await res.json().catch(() => ({}));
            if (!res.ok) {
                throw new Error(data.error || `HTTP ${res.status}`);
            }

            wishConfirmation.textContent = `✨ Guardado en las estrellas: "${wish}". Ya me llegó tu deseo para 2027.`;
            wishInput.value = '';
        } catch (err) {
            console.error('Error Formspree:', err);
            wishConfirmation.textContent = `✨ Guardado aquí: "${wish}". (Revisa la consola o tómale captura y mándamelo).`;
        } finally {
            celebrateBtn.disabled = false;
        }
    });
}