/* ==========================================================================
   MAYANK SINGH // SIGNAL-ZERO INTERACTIONS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initCursorGlow();
    initMobileNav();
    initScrollReveal();
    initScrollSpy();
    initTerminal();
    initProjectFilters();
    initCommandPalette();
    initCopyButtons();
});

/* ---------- Toast Helper ---------- */
function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

/* ---------- Ambient Cursor Glow ---------- */
function initCursorGlow() {
    const glow = document.getElementById('cursorGlow');
    if (!glow || window.matchMedia('(pointer: coarse)').matches) return;

    document.addEventListener('mousemove', (e) => {
        glow.style.opacity = '1';
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
    });

    document.addEventListener('mouseleave', () => {
        glow.style.opacity = '0';
    });
}

/* ---------- Mobile Navigation ---------- */
function initMobileNav() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    if (!hamburger || !navMenu) return;

    hamburger.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('.nav-link').forEach((link) => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });
}

/* ---------- Scroll Reveal ---------- */
function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
        items.forEach((el) => el.classList.add('visible'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    items.forEach((el) => observer.observe(el));
}

/* ---------- Scroll Spy ---------- */
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY + 120;
        let currentId = '';

        sections.forEach((sec) => {
            if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
                currentId = sec.getAttribute('id');
            }
        });

        navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
        });
    });
}

/* ---------- Interactive Mini-Terminal ---------- */
function initTerminal() {
    const output = document.getElementById('terminalOutput');
    const form = document.getElementById('terminalForm');
    const input = document.getElementById('terminalInput');
    const tabs = document.querySelectorAll('.term-tab');
    if (!output || !form || !input) return;

    const responses = {
        whoami: `<span class="t-key">> whoami</span>
Mayank Singh — AI/ML Engineer &amp; IoT Builder.
B.Tech CSE (IoT) '26 | PGCP-AI @ C-DAC Bengaluru.
<span class="t-dim">Off-clock: dogs, nature walks, singing, dry sarcasm.</span>`,

        mindset: `<span class="t-key">> mindset --founder</span>
1. Ship working systems, not slide decks.
2. Measure impact in ms, %, and ₹.
3. Stay unbothered. Noise fades; execution compounds.`,

        latest: `<span class="t-key">> latest-build</span>
<span class="t-amber">[rag_engine_with_hybrid_search]</span>
BM25 + ChromaDB + RRF + FlashRank + LangGraph loop.
Ragas: 1.00 Context Precision | 0.90 Faithfulness | 1.00 Abstention.`,

        stack: `<span class="t-key">> stack --core</span>
AI/ML: PyTorch, TensorFlow, LangGraph, OpenCV, YOLO
Data : PySpark, Kafka, Pandas, ChromaDB, SQL
Ops  : FastAPI, Docker, Kubernetes, Raspberry Pi, ESP32`,

        ventures: `<span class="t-key">> ventures --impact</span>
• PANTECH: +60% tender speed (70+ docs), +15% margin lift
• Smart Glasses: Real-time assistive edge CV on Raspberry Pi
• Quant: Bollinger Bands 1h/1y mean-reversion backtester`,

        contact: `<span class="t-key">> contact</span>
Email : mst29310@gmail.com
Phone : +91-6388482337
GitHub: github.com/thakurmayanksingh`,

        help: `<span class="t-key">> help</span>
Available commands: <span class="t-amber">whoami</span>, <span class="t-amber">mindset</span>, <span class="t-amber">latest</span>, <span class="t-amber">stack</span>, <span class="t-amber">ventures</span>, <span class="t-amber">contact</span>, <span class="t-amber">clear</span>`
    };

    function runCommand(cmdRaw) {
        const cmd = cmdRaw.trim().toLowerCase();
        if (!cmd) return;

        if (cmd === 'clear') {
            output.innerHTML = `<span class="t-dim">Terminal cleared. Type 'help' to see commands.</span>`;
            return;
        }

        const key = cmd === 'latest-build' ? 'latest' : cmd;
        if (responses[key]) {
            output.innerHTML = responses[key];
        } else {
            output.innerHTML = `<span class="t-amber">command not found:</span> ${escapeHtml(cmd)}\n<span class="t-dim">Try: whoami, mindset, latest, stack, ventures, contact, help</span>`;
        }
    }

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            tabs.forEach((t) => t.classList.remove('active'));
            tab.classList.add('active');
            runCommand(tab.dataset.cmd);
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        tabs.forEach((t) => t.classList.remove('active'));
        runCommand(input.value);
        input.value = '';
    });

    // Initial output
    runCommand('whoami');
}

function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (m) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
}

/* ---------- Project Category Filters ---------- */
function initProjectFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.project-card');
    if (!buttons.length || !cards.length) return;

    buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
            buttons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            cards.forEach((card) => {
                const cats = (card.dataset.category || '').split(' ');
                const show = filter === 'all' || cats.includes(filter);
                card.classList.toggle('hidden-card', !show);
            });
        });
    });
}

/* ---------- Command Palette (Ctrl+K / Cmd+K) ---------- */
function initCommandPalette() {
    const modal = document.getElementById('cmdModal');
    const trigger = document.getElementById('cmdTrigger');
    const backdrop = document.getElementById('cmdBackdrop');
    const search = document.getElementById('cmdSearch');
    const items = document.querySelectorAll('#cmdList li');
    if (!modal || !search) return;

    function openModal() {
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        search.value = '';
        items.forEach((li) => (li.style.display = 'flex'));
        setTimeout(() => search.focus(), 40);
    }

    function closeModal() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
    }

    if (trigger) trigger.addEventListener('click', openModal);
    if (backdrop) backdrop.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            modal.classList.contains('open') ? closeModal() : openModal();
        } else if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeModal();
        }
    });

    search.addEventListener('input', () => {
        const q = search.value.trim().toLowerCase();
        items.forEach((li) => {
            const text = li.textContent.toLowerCase();
            li.style.display = text.includes(q) ? 'flex' : 'none';
        });
    });

    items.forEach((li) => {
        li.addEventListener('click', () => {
            const action = li.dataset.action;
            if (action === 'scroll') {
                const target = document.querySelector(li.dataset.target);
                if (target) target.scrollIntoView({ behavior: 'smooth' });
            } else if (action === 'copy') {
                copyText(li.dataset.copy);
            } else if (action === 'link') {
                window.open(li.dataset.url, '_blank', 'noopener');
            }
            closeModal();
        });
    });
}

/* ---------- Copy to Clipboard ---------- */
function initCopyButtons() {
    document.querySelectorAll('.copy-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            copyText(btn.dataset.copy);
        });
    });
}

function copyText(text) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showToast(`Copied to clipboard: ${text}`);
        });
    } else {
        showToast(text);
    }
}

/* ---------- EmailJS Contact Form (Preserved) ---------- */
function sendEmail(event) {
    event.preventDefault();
    const btn = document.getElementById('submitBtn');
    const originalHtml = btn ? btn.innerHTML : '';
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
    }

    emailjs.sendForm('service_jt5bm3g', 'template_l0ixdt7', '#contactForm')
        .then(() => {
            showToast('Message sent! Mayank will get back to you soon.');
            document.getElementById('contactForm').reset();
        })
        .catch((error) => {
            console.error('EmailJS Error:', error);
            showToast('Failed to send message. Please email mst29310@gmail.com directly.');
        })
        .finally(() => {
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = originalHtml;
            }
        });
}
