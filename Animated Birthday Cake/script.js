$(document).ready(function() {
    const welcomeScreen = document.getElementById('welcomeScreen');
    const celebration = document.getElementById('celebration');
    const musicToggle = document.getElementById('musicToggle');
    const musicStatus = document.getElementById('musicStatus');
    const birthdayMusic = document.getElementById('birthdayMusic');
    let isMusicPlaying = false;

    async function startMusic() {
        try {
            await birthdayMusic.play();
            isMusicPlaying = true;
            musicToggle.textContent = '♫ Music on';
            musicToggle.setAttribute('aria-pressed', 'true');
            musicStatus.hidden = true;
            musicStatus.textContent = '';
        } catch (error) {
            isMusicPlaying = false;
            musicToggle.textContent = '♫ Try music again';
            musicToggle.setAttribute('aria-pressed', 'false');
            musicStatus.textContent = 'Audio could not load. Open this page with VS Code Live Server and try again.';
            musicStatus.hidden = false;
            console.error('Unable to play the provided birthday audio:', error);
        }
    }

    function stopMusic() {
        isMusicPlaying = false;
        birthdayMusic.pause();
        musicToggle.textContent = '♫ Music off';
        musicToggle.setAttribute('aria-pressed', 'false');
        musicStatus.hidden = true;
        musicStatus.textContent = '';
    }

    birthdayMusic.addEventListener('ended', function() {
        isMusicPlaying = false;
        musicToggle.textContent = '♫ Music off';
        musicToggle.setAttribute('aria-pressed', 'false');
    });

    const openSurpriseBtn = document.getElementById('openSurpriseBtn');

    function openCelebration() {
        if (openSurpriseBtn) openSurpriseBtn.disabled = true;
        welcomeScreen.classList.add('is-leaving');
        startMusic();

        confetti({
            particleCount: 80,
            spread: 80,
            origin: { y: 0.6 },
            colors: ['#D4AF37', '#ffffff', '#FFB6C1', '#87CEEB', '#f5f5dc']
        });

        window.setTimeout(function() {
            celebration.hidden = false;
            welcomeScreen.hidden = true;
        }, 600);
    }

    $('#openSurpriseBtn').on('click', function(e) {
        e.stopPropagation();
        openCelebration();
    });

    $('#musicToggle').on('click', function() {
        if (isMusicPlaying) {
            stopMusic();
        } else {
            startMusic();
        }
    });

    $('.candle').on('keydown', function(event) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            $(this).trigger('click');
        }
    });

    $('.candle').on('click', function() {
        $('.fire').fadeOut(500);
        
        var duration = 3000;
        var end = Date.now() + duration;
        var colors = ['#D4AF37', '#C0C0C0', '#ffffff', '#F5F5DC'];

        (function frame() {
            confetti({
                particleCount: 7,
                angle: 60,
                spread: 55,
                origin: { x: 0, y: 0.8 },
                colors: colors
            });
            confetti({
                particleCount: 7,
                angle: 120,
                spread: 55,
                origin: { x: 1, y: 0.8 },
                colors: colors
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    });

    $('.balloon').on('click', function(e) {
        var rect = e.target.getBoundingClientRect();
        var x = (rect.left + (rect.width / 2)) / window.innerWidth;
        var y = (rect.top + (rect.height / 2)) / window.innerHeight;

        confetti({
            particleCount: 40,
            spread: 60,
            origin: { x: x, y: y },
            colors: [$(this).css('background-color'), '#ffffff', '#C0C0C0']
        });

        $(this).remove();
    });

    // --- MAGICAL BACKGROUND EFFECT ---
    const bgCanvas = document.getElementById('magicBackground');
    const bgCtx = bgCanvas ? bgCanvas.getContext('2d') : null;
    let bgStars = [];
    let bgDust = [];
    let shootingStar = null;

    const cursorCanvas = document.getElementById('magicCursor');
    const cursorCtx = cursorCanvas.getContext('2d');
    let particlesArray = [];

    function resizeCanvases() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        cursorCanvas.width = w;
        cursorCanvas.height = h;

        if (bgCanvas) {
            bgCanvas.width = w;
            bgCanvas.height = h;
            initBackgroundMagic();
        }
    }

    function initBackgroundMagic() {
        if (!bgCanvas) return;
        const w = bgCanvas.width;
        const h = bgCanvas.height;

        // 70 Twinkling stars of varying depths and hues
        bgStars = [];
        for (let i = 0; i < 70; i++) {
            bgStars.push({
                x: Math.random() * w,
                y: Math.random() * h,
                radius: Math.random() * 1.6 + 0.5,
                alpha: Math.random() * 0.8 + 0.2,
                twinkleSpeed: Math.random() * 0.025 + 0.008,
                twinklePhase: Math.random() * Math.PI * 2,
                color: Math.random() > 0.4 ? '#ffffff' : (Math.random() > 0.5 ? '#f3d982' : '#e0c3fc')
            });
        }

        // 35 Floating glowing fairy dust particles drifting upward
        bgDust = [];
        for (let i = 0; i < 35; i++) {
            bgDust.push({
                x: Math.random() * w,
                y: Math.random() * h,
                size: Math.random() * 2.4 + 1.2,
                speedY: Math.random() * 0.45 + 0.2,
                swaySpeed: Math.random() * 0.02 + 0.01,
                swayAngle: Math.random() * Math.PI * 2,
                swayRange: Math.random() * 0.6 + 0.3,
                alpha: Math.random() * 0.65 + 0.35,
                color: ['rgba(255, 225, 153, ', 'rgba(255, 255, 255, ', 'rgba(255, 182, 193, ', 'rgba(212, 175, 55, '][Math.floor(Math.random() * 4)]
            });
        }
    }

    function maybeSpawnShootingStar() {
        if (shootingStar || !bgCanvas) return;
        if (Math.random() < 0.004) {
            const w = bgCanvas.width;
            shootingStar = {
                x: Math.random() * w * 0.85,
                y: Math.random() * 120,
                length: Math.random() * 100 + 70,
                speed: Math.random() * 6 + 6,
                angle: (Math.PI / 4) + (Math.random() * 0.2 - 0.1),
                life: 1,
                decay: 0.016
            };
        }
    }

    function renderBackgroundMagic() {
        if (!bgCtx || !bgCanvas) return;
        bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);

        // 1. Render and twinkle stars
        for (let i = 0; i < bgStars.length; i++) {
            const s = bgStars[i];
            s.twinklePhase += s.twinkleSpeed;
            const currentAlpha = s.alpha * (0.5 + 0.5 * Math.sin(s.twinklePhase));

            bgCtx.save();
            bgCtx.globalAlpha = currentAlpha;
            bgCtx.fillStyle = s.color;
            bgCtx.shadowBlur = s.radius * 4;
            bgCtx.shadowColor = s.color;

            bgCtx.beginPath();
            bgCtx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
            bgCtx.fill();

            // 4-pointed cross sparkle on larger glowing stars
            if (s.radius > 1.3 && currentAlpha > 0.55) {
                const spSize = s.radius * 2.8;
                bgCtx.beginPath();
                bgCtx.moveTo(s.x - spSize, s.y);
                bgCtx.lineTo(s.x + spSize, s.y);
                bgCtx.moveTo(s.x, s.y - spSize);
                bgCtx.lineTo(s.x, s.y + spSize);
                bgCtx.strokeStyle = s.color;
                bgCtx.lineWidth = 0.55;
                bgCtx.stroke();
            }
            bgCtx.restore();
        }

        // 2. Render and drift fairy dust
        for (let i = 0; i < bgDust.length; i++) {
            const d = bgDust[i];
            d.y -= d.speedY;
            d.swayAngle += d.swaySpeed;
            d.x += Math.sin(d.swayAngle) * d.swayRange;

            if (d.y < -10) {
                d.y = bgCanvas.height + 10;
                d.x = Math.random() * bgCanvas.width;
            }

            bgCtx.save();
            bgCtx.fillStyle = d.color + d.alpha + ')';
            bgCtx.shadowBlur = 8;
            bgCtx.shadowColor = '#ffe8a3';
            bgCtx.beginPath();
            bgCtx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
            bgCtx.fill();
            bgCtx.restore();
        }

        // 3. Render occasional shooting star
        maybeSpawnShootingStar();
        if (shootingStar) {
            bgCtx.save();
            const grad = bgCtx.createLinearGradient(
                shootingStar.x,
                shootingStar.y,
                shootingStar.x - Math.cos(shootingStar.angle) * shootingStar.length,
                shootingStar.y - Math.sin(shootingStar.angle) * shootingStar.length
            );
            grad.addColorStop(0, `rgba(255, 255, 255, ${shootingStar.life})`);
            grad.addColorStop(0.4, `rgba(255, 225, 153, ${shootingStar.life * 0.7})`);
            grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

            bgCtx.strokeStyle = grad;
            bgCtx.lineWidth = 2;
            bgCtx.beginPath();
            bgCtx.moveTo(shootingStar.x, shootingStar.y);
            bgCtx.lineTo(
                shootingStar.x - Math.cos(shootingStar.angle) * shootingStar.length,
                shootingStar.y - Math.sin(shootingStar.angle) * shootingStar.length
            );
            bgCtx.stroke();

            shootingStar.x += Math.cos(shootingStar.angle) * shootingStar.speed;
            shootingStar.y += Math.sin(shootingStar.angle) * shootingStar.speed;
            shootingStar.life -= shootingStar.decay;
            if (shootingStar.life <= 0) {
                shootingStar = null;
            }
            bgCtx.restore();
        }
    }

    // --- CURSOR SPARKLE TRAIL ---
    window.addEventListener('resize', resizeCanvases);
    resizeCanvases();

    const mouse = { x: null, y: null };

    window.addEventListener('mousemove', function(event){
        mouse.x = event.x;
        mouse.y = event.y;
        
        if (Math.random() > 0.25) {
            particlesArray.push(new Particle());
        }
    });

    class Particle {
        constructor() {
            this.x = mouse.x;
            this.y = mouse.y;
            this.size = Math.random() * 2.2 + 1.5;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * 1 - 0.5;
            
            const colors = ['rgba(255, 255, 255, 0.9)', 'rgba(255, 223, 0, 0.8)', 'rgba(255, 250, 205, 0.85)', 'rgba(255, 182, 193, 0.75)'];
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.life = 100;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.life -= 3.2;
            if (this.size > 0.05) this.size -= 0.05;
        }
        draw() {
            cursorCtx.fillStyle = this.color;
            cursorCtx.shadowBlur = 6;
            cursorCtx.shadowColor = '#fff';
            cursorCtx.beginPath();
            cursorCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            cursorCtx.fill();
        }
    }

    function handleParticles() {
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
            if (particlesArray[i].life <= 0 || particlesArray[i].size <= 0.1) {
                particlesArray.splice(i, 1);
                i--;
            }
        }
    }

    function animate() {
        renderBackgroundMagic();
        cursorCtx.clearRect(0, 0, cursorCanvas.width, cursorCanvas.height);
        handleParticles();
        requestAnimationFrame(animate);
    }
    animate();
});
