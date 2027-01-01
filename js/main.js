/* ============================================================
   ROYAL INDIAN HERITAGE WEDDING INVITATION — 2026
   Aditi & Rahul | 11 October 2026
   Physics Engine, Particle Canvas, Scroll Triggers & Audio
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ============================================================
    // 1. WEB AUDIO SYNTHESIZER FALLBACK & BACKGROUND MUSIC
    // ============================================================
    const bgMusic     = document.getElementById('bg-music');
    const musicToggle = document.getElementById('musicToggle');
    let isPlaying     = false;
    let audioCtx      = null;
    let synthInterval = null;

    // Traditional Indian pentatonic scale frequencies (Raag Yaman / Bilawal notes in Hz)
    const yamanScale = [220.00, 247.50, 277.18, 329.63, 370.00, 440.00, 495.00, 554.37, 659.25];

    function playIndianSitarNote(freq, dur = 1.2) {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        const osc  = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

        // Rich sympathetic harmonics
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start();
        osc.stop(audioCtx.currentTime + dur);
    }

    function startAmbientIndianChimes() {
        if (synthInterval) return;
        let step = 0;
        synthInterval = setInterval(() => {
            if (!isPlaying) return;
            const note = yamanScale[step % yamanScale.length];
            playIndianSitarNote(note, 2.0);
            step = (step + Math.floor(Math.random() * 3 + 1)) % yamanScale.length;
        }, 1200);
    }

    function stopAmbientIndianChimes() {
        if (synthInterval) {
            clearInterval(synthInterval);
            synthInterval = null;
        }
    }

    function toggleAudio() {
        if (isPlaying) {
            if (bgMusic) bgMusic.pause();
            stopAmbientIndianChimes();
            musicToggle.classList.remove('playing');
            isPlaying = false;
        } else {
            let played = false;
            if (bgMusic && bgMusic.currentSrc) {
                bgMusic.play().then(() => {
                    played = true;
                }).catch(() => {
                    // Autoplay restriction or source blocked -> use web audio synth
                    startAmbientIndianChimes();
                });
            } else {
                startAmbientIndianChimes();
            }
            musicToggle.classList.add('playing');
            isPlaying = true;
        }
    }

    if (musicToggle) {
        musicToggle.addEventListener('click', toggleAudio);
    }


    // ============================================================
    // 2. BLUSH-ROSE DOORS -> ROYAL CRIMSON GANESHA HERO & SCROLL
    // ============================================================
    const gateOverlay         = document.getElementById('gateOverlay');
    const gateOpenBtn         = document.getElementById('gateOpenBtn');
    const ivoryDoorsStage     = document.getElementById('ivoryDoorsStage');
    const heroSection         = document.getElementById('hero');
    const gateParticlesCanvas = document.getElementById('gateParticlesCanvas');

    let gateTimers = [];
    let isDoorRevealing = false;
    let isDoorOpened    = false;

    function clearGateTimers() {
        gateTimers.forEach(t => clearTimeout(t));
        gateTimers = [];
    }

    function playTempleBellChime() {
        try {
            if (!audioCtx) {
                audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            }
            if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }
            const now = audioCtx.currentTime;
            [528, 792, 1056].forEach((freq, idx) => {
                const osc  = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = idx === 0 ? 'sine' : 'triangle';
                osc.frequency.setValueAtTime(freq, now);
                gain.gain.setValueAtTime(0.09 / (idx + 1), now);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.start(now);
                osc.stop(now + 2.2);
            });
        } catch (err) {
            // Audio context blocked or unavailable
        }
    }

    // Soft Blush Petals & Gold Dust Particle Engine for Screen 1 (Theme-Aware)
    const THEME_META = {
        original: {
            query: 'original',
            metaColor: '#5C1216',
            petals: ['#F2B8B5', '#F3A84E', '#E88C54', '#F7D8B0'],
            sparks: ['#E5BA68', '#D4A346', '#F4D58D'],
            burst: ['#F4D58D', '#E59A40', '#C49654', '#F2B8B5']
        },
        minimal: {
            query: '1',
            metaColor: '#7A3528',
            petals: ['#D8C2A8', '#C69582', '#E8D9C5', '#B89566'],
            sparks: ['#B89566', '#9C794E', '#D9C39E'],
            burst: ['#C8A575', '#B89566', '#9A4A3A', '#E9DBC6']
        },
        royal: {
            query: '2',
            metaColor: '#052B21',
            petals: ['#F6E5B2', '#D4AF37', '#4D9B82', '#F3D578'],
            sparks: ['#F8E196', '#D4AF37', '#FCEAA7'],
            burst: ['#F8E196', '#D4AF37', '#4D9B82', '#FFFDF6']
        },
        lotus: {
            query: '3',
            metaColor: '#7D344A',
            petals: ['#F5CAD3', '#EAC1B3', '#DF9CAB', '#FBEAEF'],
            sparks: ['#DEAA99', '#F3D1C6', '#C98C7A'],
            burst: ['#F5CAD3', '#DEAA99', '#F9E5DE', '#C98C7A']
        },
        midnight: {
            query: '4',
            metaColor: '#0B142C',
            petals: ['#F7D588', '#8AA6E8', '#E2B459', '#F6E4B7'],
            sparks: ['#FCE29C', '#F7D588', '#E2B459'],
            burst: ['#FCE29C', '#E2B459', '#A8C0F0', '#FAF6EC']
        },
        bandhani: {
            query: '5',
            metaColor: '#8E1212',
            petals: ['#F5B82E', '#F97316', '#DC2626', '#FDE9A8'],
            sparks: ['#FDE9A8', '#F5B82E', '#F4B841'],
            burst: ['#FDE9A8', '#F5B82E', '#EA580C', '#FFFDF5']
        },
        'vow-envelope': {
            query: '6',
            metaColor: '#5B0E1D',
            petals: ['#E2C2A8', '#B89054', '#8E1E32', '#F5E7D6'],
            sparks: ['#D2A96B', '#B89054', '#EFE1CA'],
            burst: ['#D2A96B', '#7A182B', '#EFE1CA', '#FFFDF9']
        },
        'bento-modern': {
            query: '7',
            metaColor: '#1A2E26',
            petals: ['#C8D8C6', '#D2AC72', '#4E7A68', '#E9E4D8'],
            sparks: ['#D2AC72', '#B8935A', '#E9E4D8'],
            burst: ['#D2AC72', '#2B4C3F', '#E9E4D8', '#FFFFFF']
        },
        'mandap-palace': {
            query: '8',
            metaColor: '#4E140B',
            petals: ['#F0C66B', '#D97A3E', '#F7E2B4', '#B8391E'],
            sparks: ['#F5D284', '#CFA048', '#F7E2B4'],
            burst: ['#F0C66B', '#CFA048', '#8C2F1D', '#FFFBF2']
        },
        'editorial-mag': {
            query: '9',
            metaColor: '#1F1917',
            petals: ['#D2AC72', '#9C8362', '#EAD8B8', '#4A3B34'],
            sparks: ['#B89258', '#D2AC72', '#EAD8B8'],
            burst: ['#B89258', '#1F1917', '#EAD8B8', '#FFFDF9']
        },
        'kankotri-card': {
            query: '10',
            metaColor: '#284635',
            petals: ['#DFA96B', '#B6CDBF', '#9E4234', '#F6E2C4'],
            sparks: ['#DFA96B', '#C69156', '#F6E2C4'],
            burst: ['#DFA96B', '#284635', '#9E4234', '#FFFDF7']
        },
        'pure-minimal': {
            query: '11',
            metaColor: '#FAF8F4',
            petals: ['#D8CEBE', '#B59461', '#E5DDD0', '#9E8B70'],
            sparks: ['#B59461', '#C8A876', '#E5DDD0'],
            burst: ['#B59461', '#221E1B', '#E5DDD0', '#FFFFFF']
        }
    };

    let activeThemeKey = 'original';
    let gateParticlesAnimId = null;
    const gatePetals = [];
    const gateSparks = [];

    function updateParticlePaletteForTheme(themeKey) {
        const cfg = THEME_META[themeKey] || THEME_META.original;
        gatePetals.forEach((p, idx) => {
            p.color = cfg.petals[idx % cfg.petals.length];
        });
        gateSparks.forEach((s, idx) => {
            if (!s.burst) {
                s.color = cfg.sparks[idx % cfg.sparks.length];
            }
        });
    }

    function initGateParticles() {
        if (!gateParticlesCanvas || !heroSection) return;
        const ctx = gateParticlesCanvas.getContext('2d');

        function resizeCanvas() {
            if (!gateParticlesCanvas || !heroSection) return;
            gateParticlesCanvas.width  = heroSection.clientWidth || window.innerWidth;
            gateParticlesCanvas.height = heroSection.clientHeight || window.innerHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        const initCfg = THEME_META[activeThemeKey] || THEME_META.original;
        const petalColors = initCfg.petals;
        const sparkColors = initCfg.sparks;

        for (let i = 0; i < 18; i++) {
            gatePetals.push({
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                size: Math.random() * 5 + 4,
                vx: (Math.random() - 0.5) * 0.5,
                vy: Math.random() * 0.6 + 0.3,
                rot: Math.random() * Math.PI * 2,
                rotSpeed: (Math.random() - 0.5) * 0.022,
                color: petalColors[i % petalColors.length],
                alpha: Math.random() * 0.35 + 0.28
            });
        }

        for (let i = 0; i < 24; i++) {
            gateSparks.push({
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                r: Math.random() * 2 + 0.8,
                vx: (Math.random() - 0.5) * 0.22,
                vy: -(Math.random() * 0.35 + 0.12),
                phase: Math.random() * Math.PI * 2,
                color: sparkColors[i % sparkColors.length],
                burst: false,
                alpha: 1,
                decay: 0
            });
        }

        function tickGateParticles() {
            const rect = heroSection.getBoundingClientRect();
            const isHeroVisible = rect.bottom > -40 && rect.top < window.innerHeight + 40;

            if (isHeroVisible) {
                const w = gateParticlesCanvas.width;
                const h = gateParticlesCanvas.height;
                ctx.clearRect(0, 0, w, h);

                gatePetals.forEach(p => {
                    p.x += p.vx + Math.sin(p.y * 0.01) * 0.22;
                    p.y += p.vy;
                    p.rot += p.rotSpeed;
                    if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
                    if (p.x > w + 20) p.x = -20;
                    if (p.x < -20) p.x = w + 20;

                    ctx.save();
                    ctx.globalAlpha = p.alpha;
                    ctx.translate(p.x, p.y);
                    ctx.rotate(p.rot);
                    ctx.fillStyle = p.color;
                    ctx.beginPath();
                    ctx.ellipse(0, 0, p.size, p.size * 0.58, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                });

                for (let i = gateSparks.length - 1; i >= 0; i--) {
                    const s = gateSparks[i];
                    s.x += s.vx;
                    s.y += s.vy;
                    s.phase += 0.06;

                    if (s.burst) {
                        s.vy += 0.08;
                        s.alpha -= s.decay;
                        if (s.alpha <= 0) {
                            gateSparks.splice(i, 1);
                            continue;
                        }
                    } else {
                        if (s.y < -10) { s.y = h + 10; s.x = Math.random() * w; }
                        s.alpha = 0.25 + Math.abs(Math.sin(s.phase)) * 0.55;
                    }

                    ctx.save();
                    ctx.globalAlpha = Math.max(0, s.alpha);
                    ctx.fillStyle = s.color;
                    ctx.beginPath();
                    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                }
            }

            gateParticlesAnimId = requestAnimationFrame(tickGateParticles);
        }

        if (!gateParticlesAnimId) {
            gateParticlesAnimId = requestAnimationFrame(tickGateParticles);
        }
    }

    function burstGateGoldSparkles(count = 45, yRatio = 0.5) {
        if (!gateParticlesCanvas) return;
        const cx = gateParticlesCanvas.width / 2;
        const cy = gateParticlesCanvas.height * yRatio;
        const palette = (THEME_META[activeThemeKey] || THEME_META.original).burst;

        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 6 + 1.8;
            gateSparks.push({
                x: cx,
                y: cy,
                r: Math.random() * 2.8 + 1.4,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 1.5,
                phase: 0,
                color: palette[i % palette.length],
                burst: true,
                alpha: 1,
                decay: Math.random() * 0.015 + 0.012
            });
        }
    }

    initGateParticles();

    function startDoorRevealSequence() {
        if (!gateOverlay || isDoorRevealing || isDoorOpened) return;
        isDoorRevealing = true;
        clearGateTimers();

        // Step 1: Chime + start music + swing blush-rose doors open over Crimson Ganesha Hero
        playTempleBellChime();
        burstGateGoldSparkles(40, 0.54);
        gateOverlay.classList.add('doors-opening');
        if (heroSection) heroSection.classList.add('ganesha-active');

        if (!isPlaying) {
            toggleAudio();
        }
        if (musicToggle) musicToggle.classList.add('visible');

        // Step 2: Doors clear & page scrolling unlocks immediately
        gateTimers.push(setTimeout(() => {
            gateOverlay.classList.add('doors-opened');
            document.body.classList.remove('gate-locked');
        }, 550));

        gateTimers.push(setTimeout(() => {
            gateOverlay.classList.add('cleared');
        }, 1100));

        // Step 3: Couple names, ૨૬/૦૧/૨૦૨૭ • મંગળવાર & scroll cue reveal
        gateTimers.push(setTimeout(() => {
            if (heroSection) heroSection.classList.add('date-revealed');
            burstGateGoldSparkles(55, 0.56);
            isDoorRevealing = false;
            isDoorOpened = true;
        }, 1550));
    }

    if (gateOpenBtn) {
        gateOpenBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            startDoorRevealSequence();
        });
    }

    if (ivoryDoorsStage) {
        ivoryDoorsStage.addEventListener('click', () => {
            startDoorRevealSequence();
        });
    }

    const scrollCue = document.getElementById('scrollCue');
    if (scrollCue) {
        const scrollToFamily = () => {
            const familySection = document.getElementById('familyScroll');
            if (familySection) {
                familySection.scrollIntoView({ behavior: 'smooth' });
            }
        };
        scrollCue.addEventListener('click', scrollToFamily);
        scrollCue.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                scrollToFamily();
            }
        });
    }


    // ============================================================
    // 3. SCROLL-LINKED UNFURLING SCROLLS ENGINE
    // ============================================================
    const scrollContainer       = document.getElementById('scrollContainer');
    const scrollParchmentBody   = document.getElementById('scrollParchmentBody');
    const scrollRollerBottom    = document.getElementById('scrollRollerBottom');

    function updateMainFamilyScroll() {
        if (!scrollContainer || !scrollParchmentBody) return;

        const rect    = scrollContainer.getBoundingClientRect();
        const vh      = window.innerHeight;
        const startY  = vh * 0.85; // trigger start
        const endY    = vh * 0.15; // fully unfurled

        if (rect.top <= startY && rect.top >= endY) {
            const progress = (startY - rect.top) / (startY - endY);
            const clamped  = Math.max(0, Math.min(1, progress));
            // Clip path inset from bottom: 100% (closed) down to 0% (open)
            const insetBottom = (1 - clamped) * 100;
            scrollParchmentBody.style.clipPath = `inset(0 0 ${insetBottom}% 0)`;
        } else if (rect.top > startY) {
            scrollParchmentBody.style.clipPath = 'inset(0 0 100% 0)';
        } else {
            scrollParchmentBody.style.clipPath = 'inset(0 0 0% 0)';
        }
    }

    function updateMiniScroll(unitId, bodyId) {
        const unit = document.getElementById(unitId);
        const body = document.getElementById(bodyId);
        if (!unit || !body) return;

        const rect   = unit.getBoundingClientRect();
        const vh     = window.innerHeight;
        const startY = vh * 0.85;
        const endY   = vh * 0.15;

        if (rect.top <= startY && rect.top >= endY) {
            const progress = (startY - rect.top) / (startY - endY);
            const clamped  = Math.max(0, Math.min(1, progress));
            body.style.clipPath = `inset(0 0 ${(1 - clamped) * 100}% 0)`;
        } else if (rect.top > startY) {
            body.style.clipPath = 'inset(0 0 100% 0)';
        } else {
            body.style.clipPath = 'inset(0 0 0% 0)';
        }
    }


    // ============================================================
    // 4. QUICK ACTIONS & MODAL SYSTEM WITH DYNAMIC .ICS CALENDAR
    // ============================================================
    const VENUE_MAP_URL       = 'https://maps.app.goo.gl/7t3FdpNeR38pcw5z8';
    const modalBackdrop       = document.getElementById('modalBackdrop');
    const modalCloseX          = document.getElementById('modalCloseX');
    const modalSecondaryCancel = document.getElementById('modalSecondaryCancel');
    const modalTitle           = document.getElementById('modalTitle');
    const modalDesc            = document.getElementById('modalDesc');
    const modalPrimaryCta      = document.getElementById('modalPrimaryCta');

    function closeModal() {
        if (modalBackdrop) modalBackdrop.classList.remove('active');
    }

    if (modalCloseX) modalCloseX.addEventListener('click', closeModal);
    if (modalSecondaryCancel) modalSecondaryCancel.addEventListener('click', closeModal);
    if (modalBackdrop) {
        modalBackdrop.addEventListener('click', (e) => {
            if (e.target === modalBackdrop) closeModal();
        });
    }

    // Dynamic .ICS Calendar File Creator for Guests
    function downloadWeddingCalendarFile() {
        const icsContent = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//Trivedi Family Wedding//GU',
            'CALSCALE:GREGORIAN',
            'METHOD:PUBLISH',
            'BEGIN:VEVENT',
            'SUMMARY:ધાર્મિક અને અંકિતા — શુભ વિવાહ (હસ્તમેળાપ) 💍',
            'DESCRIPTION:ત્રિવેદી પરિવાર તરફથી ચિ. ધાર્મિક અને ચિ. અંકિતાના શુભ લગ્નનું હાર્દિક નિમંત્રણ. મુહૂર્ત: સવારે ૧૧:૧૫ કલાકે.',
            'LOCATION:Saptpadi Hall near Sardar Patel Institute, Kaliyabid, Bhavnagar, Gujarat 364002',
            'DTSTART:20270126T054500Z',
            'DTEND:20270126T163000Z',
            'STATUS:CONFIRMED',
            'SEQUENCE:0',
            'BEGIN:VALARM',
            'TRIGGER:-P1D',
            'DESCRIPTION:આવતીકાલે ધાર્મિક અને અંકિતાના શુભ વિવાહ છે!',
            'ACTION:DISPLAY',
            'END:VALARM',
            'END:VEVENT',
            'END:VCALENDAR'
        ].join('\r\n');

        const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
        const link = document.createElement('a');
        link.href = window.URL.createObjectURL(blob);
        link.setAttribute('download', 'Dharmik-Ankita-Wedding.ics');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    document.querySelectorAll('.action-disc-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.dataset.action;

            if (action === 'location') {
                modalTitle.textContent = 'શુભ લગ્ન સ્થળ';
                modalDesc.textContent  = 'સપ્તપદી હૉલ, સરદાર પટેલ ઇન્સ્ટિટ્યૂટ પાસે, કાળિયાબીડ, ભાવનગર, ગુજરાત – ૩૬૪૦૦૨';
                modalPrimaryCta.textContent = 'ગૂગલ મેપમાં ખોલો';
                modalPrimaryCta.href = VENUE_MAP_URL;
                modalPrimaryCta.onclick = null;
                modalBackdrop.classList.add('active');
            } else if (action === 'calendar') {
                modalTitle.textContent = 'કેલેન્ડરમાં તારીખ સાચવો';
                modalDesc.textContent  = 'મંગળવાર, ૨૬ જાન્યુઆરી ૨૦૨૭ (સવારે ૧૧:૧૫ કલાકે હસ્તમેળાપ) ની રીમાઇન્ડર ફાઇલ તમારા ફોનના કેલેન્ડરમાં ઉમેરવા નીચે ક્લિક કરો.';
                modalPrimaryCta.textContent = '.ICS કેલેન્ડર ડાઉનલોડ કરો';
                modalPrimaryCta.href = '#';
                modalPrimaryCta.onclick = (e) => {
                    e.preventDefault();
                    downloadWeddingCalendarFile();
                    closeModal();
                };
                modalBackdrop.classList.add('active');
            }
        });
    });

    // Map Triggers on Ceremonies Cards
    document.querySelectorAll('.venue-map-trigger').forEach(trigger => {
        trigger.addEventListener('click', () => {
            const mapUrl = trigger.dataset.mapUrl || VENUE_MAP_URL;
            window.open(mapUrl, '_blank', 'noopener');
        });
    });


    // ============================================================
    // 6. HIGH-PERFORMANCE MASTER SCROLL DISPATCHER (rAF Throttled)
    // ============================================================
    let isScrollTicking = false;

    function onScrollFrame() {
        updateMainFamilyScroll();
        updateMiniScroll('scrollComplimentsUnit', 'scrollComplimentsBody');
        isScrollTicking = false;
    }

    window.addEventListener('scroll', () => {
        if (!isScrollTicking) {
            requestAnimationFrame(onScrollFrame);
            isScrollTicking = true;
        }
    }, { passive: true });

    // Initial check on load
    requestAnimationFrame(onScrollFrame);


    // ============================================================
    // 7. LIVE REAL-TIME WEDDING COUNTDOWN (૨૬/૦૧/૨૦૨૭ • ૧૧:૧૫ IST)
    // ============================================================
    function startWeddingCountdown() {
        const cdDays = document.getElementById('cdDays');
        const cdHours = document.getElementById('cdHours');
        const cdMinutes = document.getElementById('cdMinutes');
        const cdSeconds = document.getElementById('cdSeconds');
        const statusLine = document.getElementById('countdownStatusLine');

        if (!cdDays || !cdHours || !cdMinutes || !cdSeconds) return;

        const GUJARATI_DIGITS = ['૦', '૧', '૨', '૩', '૪', '૫', '૬', '૭', '૮', '૯'];
        const toGujaratiNumber = (num) =>
            String(num)
                .padStart(2, '0')
                .replace(/\d/g, (digit) => GUJARATI_DIGITS[Number(digit)]);

        const weddingTimestamp = new Date('2027-01-26T11:15:00+05:30').getTime();
        let countdownTimerId = null;

        function updateCountdown() {
            const now = Date.now();
            const diff = weddingTimestamp - now;

            if (diff <= 0) {
                cdDays.textContent = '૦૦';
                cdHours.textContent = '૦૦';
                cdMinutes.textContent = '૦૦';
                cdSeconds.textContent = '૦૦';
                if (statusLine) {
                    statusLine.textContent = 'શુભ વિવાહનો મંગલ દિવસ આવી ગયો છે! 🪷';
                }
                if (countdownTimerId) {
                    clearInterval(countdownTimerId);
                    countdownTimerId = null;
                }
                return;
            }

            const totalSeconds = Math.floor(diff / 1000);
            const days = Math.floor(totalSeconds / 86400);
            const hours = Math.floor((totalSeconds % 86400) / 3600);
            const minutes = Math.floor((totalSeconds % 3600) / 60);
            const seconds = totalSeconds % 60;

            cdDays.textContent = toGujaratiNumber(days);
            cdHours.textContent = toGujaratiNumber(hours);
            cdMinutes.textContent = toGujaratiNumber(minutes);
            cdSeconds.textContent = toGujaratiNumber(seconds);
        }

        updateCountdown();
        countdownTimerId = setInterval(updateCountdown, 1000);
    }

    startWeddingCountdown();


    // ============================================================
    // 8. GUJARATI RSVP FORM SUBMISSION (FLASK /api/rsvp)
    // ============================================================
    function initRsvpForm() {
        const form = document.getElementById('rsvpForm');
        if (!form) return;

        const nameInput = document.getElementById('rsvpName');
        const guestsInput = document.getElementById('rsvpGuests');
        const messageInput = document.getElementById('rsvpMessage');
        const errorBox = document.getElementById('rsvpErrorMsg');
        const submitBtn = document.getElementById('rsvpSubmitBtn');
        const successBox = document.getElementById('rsvpSuccessBox');
        const successText = document.getElementById('rsvpSuccessText');
        const resetBtn = document.getElementById('rsvpResetBtn');

        const showError = (msg) => {
            if (!errorBox) return;
            errorBox.textContent = msg;
            errorBox.hidden = false;
        };

        const clearError = () => {
            if (!errorBox) return;
            errorBox.textContent = '';
            errorBox.hidden = true;
        };

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            clearError();

            const name = nameInput?.value.trim() || '';
            if (!name) {
                showError('કૃપા કરીને આપનું શુભ નામ દાખલ કરો.');
                nameInput?.focus();
                return;
            }

            const guestsRaw = Number(guestsInput?.value);
            if (!Number.isInteger(guestsRaw) || guestsRaw < 1) {
                showError('કૃપા કરીને કુલ મહેમાનોની યોગ્ય સંખ્યા દાખલ કરો.');
                guestsInput?.focus();
                return;
            }

            const payload = {
                name,
                phone: '',
                attendance: 'attending',
                guests: guestsRaw,
                events: [],
                message: messageInput?.value.trim() || '',
            };

            const GOOGLE_SHEET_WEBHOOK_URL =
                'https://script.google.com/macros/s/AKfycbzbny06XEnbHRfhk2zIGTaNezQjLeQr6kXjUQKRncvs-wv6obYDpTo1PMuv0FfC0ZLgvg/exec';

            const formatIstNow = () => {
                try {
                    return `${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST`;
                } catch {
                    return new Date().toISOString();
                }
            };

            const originalLabel = submitBtn ? submitBtn.textContent : '';
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'નોંધ થઈ રહી છે...';
            }

            try {
                let saved = false;
                const isStaticHost =
                    window.location.protocol === 'file:' ||
                    window.location.hostname.endsWith('github.io');

                if (!isStaticHost) {
                    const response = await fetch('/api/rsvp', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload),
                    }).catch(() => null);

                    if (response && response.ok) {
                        const data = await response.json().catch(() => ({}));
                        if (data && data.ok) {
                            if (data.sheet_configured && !data.synced_to_sheet) {
                                throw new Error(
                                    data.sheet_sync_error === 'http_401'
                                        ? 'Google Sheet માં નોંધ થઈ નથી (401): કૃપા કરીને Google Apps Script ને "Who has access: Anyone" પર Deploy કરો.'
                                        : `Google Sheet સિંક નિષ્ફળ (${data.sheet_sync_error || 'error'}) — લોકલ બેકઅપ સાચવેલ છે.`
                                );
                            }
                            saved = true;
                        }
                    } else if (response && response.status >= 400 && response.status !== 404 && response.status !== 405) {
                        const data = await response.json().catch(() => ({}));
                        throw new Error(data.error || 'નોંધ સાચવવામાં તકલીફ પડી છે, કૃપા કરીને ફરી પ્રયત્ન કરો.');
                    }
                }

                // Direct submission to Google Apps Script (used on GitHub Pages or static hosting)
                if (!saved && GOOGLE_SHEET_WEBHOOK_URL) {
                    const sheetResp = await fetch(GOOGLE_SHEET_WEBHOOK_URL, {
                        method: 'POST',
                        mode: 'cors',
                        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                        body: JSON.stringify({
                            submitted_at: formatIstNow(),
                            name: payload.name,
                            guests: payload.guests,
                            message: payload.message,
                        }),
                    });
                    if (!sheetResp.ok) {
                        throw new Error(`Google Sheet HTTP ${sheetResp.status} — Apps Script "Anyone" એક્સેસ તપાસો.`);
                    }
                    const sheetData = await sheetResp.json().catch(() => ({}));
                    if (sheetData && sheetData.ok === false) {
                        throw new Error(sheetData.error || 'Google Sheet માં ડેટા સાચવવામાં તકલીફ પડી.');
                    }
                    saved = true;
                }

                if (!saved) {
                    throw new Error('નોંધ સાચવવામાં તકલીફ પડી છે, કૃપા કરીને ફરી પ્રયત્ન કરો.');
                }

                form.hidden = true;
                if (successBox) {
                    successBox.hidden = false;
                }
                if (successText) {
                    successText.textContent = `${name} જી, આપના આગમનની શુભ નોંધ થઈ ગઈ છે. આપની સ્નેહભરી પધરામણીની અમે આતુરતાથી રાહ જોઈશું!`;
                }
            } catch (err) {
                showError(err.message || 'કૃપા કરીને ફરી પ્રયત્ન કરો.');
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalLabel;
                }
            }
        });

        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                form.reset();
                clearError();
                if (successBox) successBox.hidden = true;
                form.hidden = false;
                nameInput?.focus();
            });
        }
    }

    initRsvpForm();


    function replayEntranceGate() {
        clearGateTimers();
        isDoorRevealing = false;
        isDoorOpened = false;
        if (gateOverlay) {
            gateOverlay.classList.remove('doors-opening', 'doors-opened', 'cleared', 'exiting-open');
        }
        if (heroSection) {
            heroSection.classList.remove('ganesha-active', 'date-revealed');
        }
        document.body.classList.add('gate-locked');
        window.scrollTo({ top: 0, behavior: 'auto' });
    }


    // ============================================================
    // 9. THEME PREVIEW STUDIO (ORIGINAL + 10 REFERENCE THEMES)
    // ============================================================
    function initThemeSwitcher() {
        const bar = document.getElementById('themeSwitcherBar');
        const entranceBtn = document.getElementById('themeBarEntranceBtn');
        const minimizeBtn = document.getElementById('themeBarMinimizeBtn');
        const restoreBtn = document.getElementById('themeBarRestoreBtn');
        const tabButtons = Array.from(document.querySelectorAll('.theme-tab-btn'));
        const themeColorMeta = document.querySelector('meta[name="theme-color"]');

        if (!tabButtons.length) return;

        const THEME_ALIASES = {
            original: 'original',
            '0': 'original',
            '1': 'minimal',
            minimal: 'minimal',
            '2': 'royal',
            royal: 'royal',
            '3': 'lotus',
            lotus: 'lotus',
            '4': 'midnight',
            midnight: 'midnight',
            '5': 'bandhani',
            bandhani: 'bandhani',
            '6': 'vow-envelope',
            'vow-envelope': 'vow-envelope',
            envelope: 'vow-envelope',
            '7': 'bento-modern',
            'bento-modern': 'bento-modern',
            bento: 'bento-modern',
            '8': 'mandap-palace',
            'mandap-palace': 'mandap-palace',
            palace: 'mandap-palace',
            '9': 'editorial-mag',
            'editorial-mag': 'editorial-mag',
            magazine: 'editorial-mag',
            '10': 'kankotri-card',
            'kankotri-card': 'kankotri-card',
            ticket: 'kankotri-card',
            '11': 'pure-minimal',
            'pure-minimal': 'pure-minimal',
            zen: 'pure-minimal',
            clean: 'pure-minimal'
        };

        function applyTheme(rawKey, updateUrl = true) {
            const key = THEME_ALIASES[String(rawKey || '').toLowerCase()] || 'original';
            activeThemeKey = key;

            if (key === 'original') {
                document.body.removeAttribute('data-theme');
            } else {
                document.body.setAttribute('data-theme', key);
            }

            tabButtons.forEach((btn) => {
                const isActive = btn.dataset.themeTarget === key;
                btn.classList.toggle('active', isActive);
                btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
                if (isActive && btn.scrollIntoView) {
                    btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                }
            });

            const metaCfg = THEME_META[key] || THEME_META.original;
            if (themeColorMeta && metaCfg.metaColor) {
                themeColorMeta.setAttribute('content', metaCfg.metaColor);
            }
            updateParticlePaletteForTheme(key);

            if (updateUrl && window.history && window.history.replaceState) {
                const url = new URL(window.location.href);
                if (key === 'original') {
                    url.searchParams.delete('theme');
                } else {
                    url.searchParams.set('theme', metaCfg.query);
                }
                window.history.replaceState(null, '', url.toString());
            }
        }

        tabButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                applyTheme(btn.dataset.themeTarget, true);
            });
        });

        if (entranceBtn) {
            entranceBtn.addEventListener('click', () => {
                replayEntranceGate();
            });
        }

        if (minimizeBtn && bar && restoreBtn) {
            minimizeBtn.addEventListener('click', () => {
                bar.hidden = true;
                restoreBtn.hidden = false;
                document.body.classList.add('theme-bar-minimized');
            });
            restoreBtn.addEventListener('click', () => {
                bar.hidden = false;
                restoreBtn.hidden = true;
                document.body.classList.remove('theme-bar-minimized');
            });
        }

        const initialParam = new URLSearchParams(window.location.search).get('theme');
        applyTheme(initialParam || 'original', false);
    }

    initThemeSwitcher();

    console.log('👑 ધાર્મિક સંગ અંકિતા — ત્રિવેદી પરિવાર શુભ વિવાહ ૨૦૨૭ તૈયાર છે');
});
