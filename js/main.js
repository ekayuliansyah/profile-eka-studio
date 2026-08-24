import './modules/form-handler.js';

const root = document.documentElement;
const menuButton = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const cursorGlow = document.querySelector('.cursor-glow');
const themeButton = document.querySelector('[data-theme-toggle]');
const languageButton = document.querySelector('[data-language]');

const copy = {
    en: {
        'nav.profile': 'Profile', 'nav.work': 'Selected work', 'nav.credentials': 'Credentials', 'nav.journey': 'Journey', 'nav.contact': "Let's talk <span>↗</span>",
        'hero.kicker': 'Available for thoughtful QA conversations', 'hero.overline': 'QA Lead / Quality Advocate', 'hero.title': 'Make every release<br><em>feel intentional.</em>',
        'hero.intro': 'I lead quality across products where reliability matters: from payment flows and logistics platforms to partner-facing APIs.', 'hero.primary': 'Explore the work <span>↘</span>', 'hero.secondary': 'Start a conversation <span>↗</span>', 'hero.scroll': 'Scroll to inspect',
        'profile.label': '01 / Profile', 'profile.title': 'Quality is not a final check.<br><em>It is how the work moves.</em>', 'profile.lede': 'As a QA Lead at SAP Express, I coordinate people, process, and evidence so teams can ship with clarity. My work sits between product intent and production reality.',
        'profile.copy': 'With a background in Mathematics and 3+ years in QA, I bring a systematic eye to manual testing, API validation, automation, and high-stakes integrations.', 'profile.link': 'Read the full journey <span>↗</span>',
        'sandbox.label': 'QA Sandbox / Optional', 'sandbox.title': 'Find the flaw.<br><em>Think like QA.</em>', 'sandbox.intro': 'Unlock a tiny simulated release and inspect what feels wrong. Every finding opens the report I would send to the team.', 'sandbox.toggle': 'Simulate bug mode', 'sandbox.exit': 'Exit bug mode', 'sandbox.status': 'Sandbox idle / production view', 'sandbox.active': '4 injected issues / inspect the marked areas', 'contact.label': '05 / Contact', 'contact.title': 'Good work starts<br>with a <em>good question.</em>', 'contact.intro': 'Open to conversations about QA leadership, product quality, and the systems behind reliable delivery.', 'form.name': 'Name', 'form.email': 'Email', 'form.phone': 'Phone', 'form.message': 'Message', 'form.submit': 'Send inquiry'
    },
    id: {
        'nav.profile': 'Profil', 'nav.work': 'Karya pilihan', 'nav.credentials': 'Sertifikasi', 'nav.journey': 'Perjalanan', 'nav.contact': 'Mari bicara <span>↗</span>',
        'hero.kicker': 'Terbuka untuk percakapan QA yang bermakna', 'hero.overline': 'QA Lead / Quality Advocate', 'hero.title': 'Membuat setiap rilis<br><em>terasa penuh pertimbangan.</em>',
        'hero.intro': 'Saya memimpin kualitas pada produk yang membutuhkan keandalan: dari alur pembayaran dan platform logistik hingga API untuk partner.', 'hero.primary': 'Lihat karya <span>↘</span>', 'hero.secondary': 'Mulai percakapan <span>↗</span>', 'hero.scroll': 'Gulir untuk melihat',
        'profile.label': '01 / Profil', 'profile.title': 'Kualitas bukan pemeriksaan terakhir.<br><em>Kualitas adalah cara kerja bergerak.</em>', 'profile.lede': 'Sebagai QA Lead di SAP Express, saya menyelaraskan orang, proses, dan bukti agar tim dapat merilis dengan jelas. Pekerjaan saya berada di antara niat produk dan realitas produksi.',
        'profile.copy': 'Dengan latar belakang Matematika dan pengalaman 3+ tahun di QA, saya membawa cara berpikir sistematis ke pengujian manual, validasi API, otomasi, dan integrasi penting.', 'profile.link': 'Baca perjalanan lengkap <span>↗</span>',
        'sandbox.label': 'QA Sandbox / Opsional', 'sandbox.title': 'Temukan masalahnya.<br><em>Berpikir seperti QA.</em>', 'sandbox.intro': 'Buka simulasi rilis kecil dan periksa apa yang terasa salah. Setiap temuan akan membuka laporan yang akan saya kirim ke tim.', 'sandbox.toggle': 'Simulasikan bug', 'sandbox.exit': 'Keluar dari mode bug', 'sandbox.status': 'Sandbox diam / tampilan produksi', 'sandbox.active': '4 bug disuntikkan / periksa area bertanda', 'contact.label': '05 / Kontak', 'contact.title': 'Pekerjaan yang baik dimulai<br>dari <em>pertanyaan yang baik.</em>', 'contact.intro': 'Terbuka untuk percakapan tentang kepemimpinan QA, kualitas produk, dan sistem di balik delivery yang andal.', 'form.name': 'Nama', 'form.email': 'Email', 'form.phone': 'Telepon', 'form.message': 'Pesan', 'form.submit': 'Kirim inquiry'
    }
};

const extraCopy = {
    en: {
        '.work-heading .overline': '02 / Selected work', '.work-heading h2': 'Systems worth<br><em>getting right.</em>', '.work-heading>p:last-child': 'Selected environments where quality, coordination, and careful thinking meet.',
        '.credentials .overline': '03 / Credentials', '.credentials h2': 'Proof of practice,<br><em>kept verifiable.</em>', '.credentials .section-heading>p:last-child': 'Selected learning milestones supporting the way I work across quality, automation, and delivery.',
        '.journey .overline': '04 / Journey', '.journey h2': 'A career built through<br><em>curiosity and ownership.</em>', '.contact-panel .overline': '05 / Contact', '.contact-panel h2': 'Good work starts<br>with a <em>good question.</em>', '.contact-panel>p:not(.overline)': 'Open to conversations about QA leadership, product quality, and the systems behind reliable delivery.', '.site-footer span:nth-child(2)': 'Built around quality / Jakarta, Indonesia', '.site-footer a': 'Back to top ↑',
        '.case-card:nth-child(1) h3': 'COD payment integration', '.case-card:nth-child(2) h3': 'WMS × TMS platform', '.case-card:nth-child(3) h3': 'Tokopedia × Adidas', '.case-card:nth-child(4) h3': 'Vehicle management', '.case-card:nth-child(5) h3': 'Adactin Hotel Automation', '.case-card:nth-child(6) h3': 'Sauce Demo CI Journey',
        '.credential-card:nth-child(1) h3': 'The Complete Software Testing Bootcamp', '.credential-card:nth-child(2) h3': 'Project Management', '.credential-card:nth-child(1) .credential-link': 'View credential ↗', '.credential-card:nth-child(2) .credential-link': 'View credential ↗',
        '.timeline-row:nth-child(1) h3': 'QA Lead', '.timeline-row:nth-child(2) h3': 'Quality Assurance Engineer', '.timeline-row:nth-child(3) h3': 'Helpdesk & Implementation Support', '.timeline-row:nth-child(4) h3': 'Administrative Staff',
            '.timeline-row:nth-child(1) p': 'Leading QA coordination, planning, reporting, risk visibility, UAT, release validation, and team practices at SAP Express.', '.timeline-row:nth-child(2) p': 'Built automation and led end-to-end testing across web, mobile, APIs, WMS/TMS, DOKU, Tokopedia, and Adidas.', '.timeline-row:nth-child(3) p': 'Diagnosed system issues, supported rollouts, and gained the production context that shaped a stronger QA practice.', '.timeline-row:nth-child(4) p': 'Managed and validated land registration data with accuracy, completeness, and regulatory care.',
            '.case-card:nth-child(1) .case-main>p:not(.case-type)': 'End-to-end validation for a courier app and DOKU payment flow, covering transaction states, authentication, reconciliation, and cross-system data consistency.', '.case-card:nth-child(2) .case-main>p:not(.case-type)': 'Integration testing across inventory movement, fulfillment, shipment scheduling, dispatching, and delivery tracking to keep operations synchronized.', '.case-card:nth-child(3) .case-main>p:not(.case-type)': 'Contract-aware API testing for real-time data exchange, response mapping, error handling, and stability across partner-facing systems.', '.case-card:nth-child(4) .case-main>p:not(.case-type)': 'Regression coverage for tracking and route workflows, with RBAC and reporting checks that scale as the operational system grows.', '.case-card:nth-child(5) .case-main>p:not(.case-type)': 'Enterprise-style E2E automation framework for booking workflows, negative boundary scenarios, parallel execution, dynamic test data, and Allure reporting.', '.case-card:nth-child(6) .case-main>p:not(.case-type)': 'End-to-end UI automation for SauceDemo using Playwright and Python, integrated with a GitHub Actions CI pipeline.'
    },
    id: {
        '.work-heading .overline': '02 / Karya pilihan', '.work-heading h2': 'Sistem yang layak<br><em>dikerjakan dengan benar.</em>', '.work-heading>p:last-child': 'Lingkungan terpilih tempat kualitas, koordinasi, dan ketelitian bertemu.',
        '.credentials .overline': '03 / Sertifikasi', '.credentials h2': 'Bukti praktik,<br><em>tetap dapat diverifikasi.</em>', '.credentials .section-heading>p:last-child': 'Milestone pembelajaran yang mendukung cara saya bekerja di area kualitas, otomasi, dan delivery.',
        '.journey .overline': '04 / Perjalanan', '.journey h2': 'Karier yang dibangun lewat<br><em>rasa ingin tahu dan kepemilikan.</em>', '.contact-panel .overline': '05 / Kontak', '.contact-panel h2': 'Pekerjaan yang baik dimulai<br>dari <em>pertanyaan yang baik.</em>', '.contact-panel>p:not(.overline)': 'Terbuka untuk percakapan tentang kepemimpinan QA, kualitas produk, dan sistem di balik delivery yang andal.', '.site-footer span:nth-child(2)': 'Berpusat pada kualitas / Jakarta, Indonesia', '.site-footer a': 'Kembali ke atas ↑',
        '.case-card:nth-child(1) h3': 'Integrasi pembayaran COD', '.case-card:nth-child(2) h3': 'Platform WMS × TMS', '.case-card:nth-child(3) h3': 'Tokopedia × Adidas', '.case-card:nth-child(4) h3': 'Manajemen kendaraan', '.case-card:nth-child(5) h3': 'Otomasi Adactin Hotel', '.case-card:nth-child(6) h3': 'Perjalanan CI Sauce Demo',
        '.credential-card:nth-child(1) h3': 'Bootcamp Software Testing Lengkap', '.credential-card:nth-child(2) h3': 'Manajemen Proyek', '.credential-card:nth-child(1) .credential-link': 'Lihat sertifikasi ↗', '.credential-card:nth-child(2) .credential-link': 'Lihat sertifikasi ↗',
        '.timeline-row:nth-child(1) h3': 'QA Lead', '.timeline-row:nth-child(2) h3': 'Quality Assurance Engineer', '.timeline-row:nth-child(3) h3': 'Helpdesk & Dukungan Implementasi', '.timeline-row:nth-child(4) h3': 'Staf Administrasi',
            '.timeline-row:nth-child(1) p': 'Memimpin koordinasi QA, perencanaan, pelaporan, visibilitas risiko, UAT, validasi rilis, dan praktik tim di SAP Express.', '.timeline-row:nth-child(2) p': 'Membangun otomasi dan memimpin pengujian end-to-end pada web, mobile, API, WMS/TMS, DOKU, Tokopedia, dan Adidas.', '.timeline-row:nth-child(3) p': 'Mendiagnosis masalah sistem, mendukung rollout, dan memahami konteks produksi untuk membentuk praktik QA yang lebih kuat.', '.timeline-row:nth-child(4) p': 'Mengelola dan memvalidasi data pendaftaran tanah dengan akurasi, kelengkapan, dan kepatuhan regulasi.',
            '.case-card:nth-child(1) .case-main>p:not(.case-type)': 'Validasi end-to-end untuk aplikasi kurir dan alur pembayaran DOKU, mencakup status transaksi, autentikasi, rekonsiliasi, dan konsistensi data lintas sistem.', '.case-card:nth-child(2) .case-main>p:not(.case-type)': 'Pengujian integrasi pergerakan inventori, fulfillment, penjadwalan, dispatch, dan pelacakan pengiriman agar operasional tetap sinkron.', '.case-card:nth-child(3) .case-main>p:not(.case-type)': 'Pengujian API berbasis kontrak untuk pertukaran data real-time, pemetaan respons, penanganan error, dan stabilitas sistem partner.', '.case-card:nth-child(4) .case-main>p:not(.case-type)': 'Cakupan regresi untuk alur pelacakan dan rute, dengan pemeriksaan RBAC serta laporan yang dapat berkembang mengikuti sistem operasional.', '.case-card:nth-child(5) .case-main>p:not(.case-type)': 'Framework otomasi E2E bergaya enterprise untuk alur booking, skenario batas negatif, eksekusi paralel, data dinamis, dan laporan Allure.', '.case-card:nth-child(6) .case-main>p:not(.case-type)': 'Otomasi UI end-to-end untuk SauceDemo dengan Playwright dan Python, terintegrasi ke pipeline CI GitHub Actions.'
    }
};

function setLanguage(language) {
    const selected = copy[language] ? language : 'en';
    const wasBugModeActive = bugModeActive;
    const wasBugReportOpen = activeBugReport;
    if (wasBugModeActive) setBugMode(false);
    document.querySelectorAll('[data-i18n]').forEach((element) => {
        const value = copy[selected][element.dataset.i18n];
        if (value) element.innerHTML = value;
    });
    Object.entries(extraCopy[selected]).forEach(([selector, value]) => {
        const element = document.querySelector(selector);
        if (element) element.innerHTML = value;
    });
    root.lang = selected;
    if (bugModeActive && bugToggle && bugStatus) {
        bugToggleLabel.textContent = copy[selected]['sandbox.exit'];
        bugStatus.textContent = copy[selected]['sandbox.active'];
    }
    if (wasBugModeActive) setBugMode(true);
    else if (typeof refreshBugReport === 'function') refreshBugReport();
    if (wasBugReportOpen && wasBugModeActive) showBugReport(bugTargets.find((bug) => bug === wasBugReportOpen) || bugTargets[0]);
    languageButton.textContent = selected === 'en' ? 'ID' : 'EN';
    languageButton.setAttribute('aria-label', selected === 'en' ? 'Switch to Indonesian' : 'Ganti ke Bahasa Inggris');
    localStorage.setItem('eka-language', selected);
    document.dispatchEvent(new CustomEvent('languagechange', { detail: { language: selected } }));
}

function setTheme(theme) {
    root.dataset.theme = theme;
    themeButton.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    themeButton.innerHTML = `<span aria-hidden="true">${theme === 'dark' ? '◐' : '◑'}</span>`;
    localStorage.setItem('eka-theme', theme);
}

if (menuButton && siteNav) {
    const closeMenu = () => {
        siteNav.classList.remove('is-open'); menuButton.classList.remove('is-open'); menuButton.setAttribute('aria-expanded', 'false');
    };
    menuButton.addEventListener('click', () => {
        const open = siteNav.classList.toggle('is-open'); menuButton.classList.toggle('is-open', open); menuButton.setAttribute('aria-expanded', String(open));
    });
    siteNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });
}

if (themeButton) themeButton.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
if (languageButton) languageButton.addEventListener('click', () => setLanguage(root.lang === 'en' ? 'id' : 'en'));

if (cursorGlow && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('pointermove', (event) => { cursorGlow.style.left = `${event.clientX}px`; cursorGlow.style.top = `${event.clientY}px`; }, { passive: true });
}

const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    revealElements.forEach((element) => observer.observe(element));
} else revealElements.forEach((element) => element.classList.add('is-visible'));

const navSections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.site-nav a[href^="#"]');
if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) navLinks.forEach((link) => link.classList.toggle('is-active', link.hash === `#${entry.target.id}`));
    }), { rootMargin: '-35% 0px -55% 0px' });
    navSections.forEach((section) => sectionObserver.observe(section));
}

const bugToggle = document.querySelector('[data-bug-toggle], .simulate-bug-btn');
const bugToggleLabel = document.querySelector('[data-bug-toggle-label]');
const bugStatus = document.querySelector('[data-bug-status]');
const bugTargets = [
    { selector: '.hero-copy h1', className: 'bug-target', title: { en: 'Release headline contains a typo', id: 'Headline rilis mengandung typo' }, actual: { en: '“intentional” renders as “intentionall”', id: '“pertimbangan” tampil sebagai “pertimbangann”' }, expected: { en: 'Copy matches the approved release headline.', id: 'Teks harus sesuai dengan headline rilis yang disetujui.' }, severity: 'P2 / Minor' },
    { selector: '.portrait-frame', className: 'bug-target bug-target-tilt', title: { en: 'Portrait frame is rotated', id: 'Frame portrait miring' }, actual: { en: 'Image container is visibly tilted by 2 degrees.', id: 'Container gambar terlihat miring 2 derajat.' }, expected: { en: 'Portrait stays aligned with the orbit system.', id: 'Portrait tetap sejajar dengan sistem orbit.' }, severity: 'P2 / Visual' },
    { selector: '.hero-actions .text-link', className: 'bug-target bug-target-stuck', title: { en: 'Conversation link does not respond', id: 'Link percakapan tidak merespons' }, actual: { en: 'Click does not navigate to the contact section.', id: 'Klik tidak berpindah ke section kontak.' }, expected: { en: 'Link navigates to #contact on click.', id: 'Link berpindah ke #contact saat diklik.' }, severity: 'P1 / Major' },
    { selector: '[data-bug-external]', className: 'bug-target bug-target-stuck', title: { en: 'GitHub link resolves to an empty page', id: 'Link GitHub mengarah ke halaman kosong' }, actual: { en: 'External link points to # instead of the repository profile.', id: 'Link eksternal mengarah ke # bukan ke profil repository.' }, expected: { en: 'Link opens the intended GitHub profile.', id: 'Link membuka profil GitHub yang benar.' }, severity: 'P1 / Major' }
];
const bugOriginals = new Map();
const bugOriginalHrefs = new Map();
const bugHandlers = new Map();
let bugModeActive = false;
let activeBugReport = null;

function closeBugReport() {
    document.querySelector('.bug-report')?.remove();
    activeBugReport = null;
}

function showBugReport(bug) {
    closeBugReport();
    activeBugReport = bug;
    const reportCopy = root.lang === 'id' ? {
        label: 'Laporan bug / QA Sandbox', actual: 'Aktual', expected: 'Ekspektasi', open: 'Terbuka', repro: 'Repro: klik elemen bertanda'
    } : {
        label: 'Bug report / QA Sandbox', actual: 'Actual', expected: 'Expected', open: 'Open', repro: 'Repro: click the marked element'
    };
    const report = document.createElement('aside');
    report.className = 'bug-report';
    report.setAttribute('role', 'dialog');
    report.setAttribute('aria-label', root.lang === 'id' ? 'Laporan bug simulasi' : 'Simulated bug report');
    report.innerHTML = `<div class="bug-report-header"><span class="bug-report-label">${reportCopy.label}</span><button class="bug-report-close" type="button" aria-label="${root.lang === 'id' ? 'Tutup laporan bug' : 'Close bug report'}">×</button></div><h3>${bug.title[root.lang]}</h3><p><strong>${reportCopy.actual}:</strong> ${bug.actual[root.lang]}<br><strong>${reportCopy.expected}:</strong> ${bug.expected[root.lang]}</p><div class="bug-report-meta"><span>${bug.severity}</span><span>${reportCopy.open}</span></div><div class="bug-report-footer">${reportCopy.repro}</div>`;
    report.querySelector('.bug-report-close').addEventListener('click', closeBugReport);
    document.body.append(report);
}

function refreshBugReport() {
    if (activeBugReport) showBugReport(activeBugReport);
}

function setBugMode(active) {
    bugModeActive = active;
    document.body.dataset.bugMode = String(active);
    bugTargets.forEach((bug) => {
        const target = document.querySelector(bug.selector);
        if (!target) return;
        if (active) {
            bugOriginals.set(target, target.innerHTML);
            if (target.hasAttribute('href')) bugOriginalHrefs.set(target, target.getAttribute('href'));
            target.classList.add(...bug.className.split(' '));
            target.dataset.bugSelector = bug.selector;
            target.dataset.bugLabel = root.lang === 'id' ? 'BUG' : 'BUG';
            if (bug.selector === '.hero-copy h1') target.innerHTML = root.lang === 'id' ? target.innerHTML.replace('pertimbangan', 'pertimbangann') : target.innerHTML.replace('intentional', 'intentionall');
            if (bug.selector === '[data-bug-external]') target.setAttribute('href', '#');
            const handler = (event) => {
                if (bug.selector === '.hero-actions .text-link' || bug.selector === '[data-bug-external]') event.preventDefault();
                if (bug.selector === '[data-bug-external]') window.alert(root.lang === 'id' ? 'QA Sandbox: link ini mengarah ke halaman kosong.' : 'QA Sandbox: this link is pointing to an empty page.');
                showBugReport(bug);
            };
            bugHandlers.set(target, handler);
            target.addEventListener('click', handler);
        } else {
            target.innerHTML = bugOriginals.get(target) || target.innerHTML;
            target.classList.remove(...bug.className.split(' '));
            delete target.dataset.bugSelector;
            delete target.dataset.bugLabel;
            if (bugOriginalHrefs.has(target)) target.setAttribute('href', bugOriginalHrefs.get(target));
            const handler = bugHandlers.get(target);
            if (handler) target.removeEventListener('click', handler);
            bugHandlers.delete(target);
        }
    });
    const stuckLink = document.querySelector('.hero-actions .text-link');
    if (stuckLink) stuckLink.classList.toggle('bug-target-stuck', active);
    bugToggle.classList.toggle('is-active', active);
    bugToggle.setAttribute('aria-pressed', String(active));
    bugToggleLabel.textContent = active ? copy[root.lang]['sandbox.exit'] : copy[root.lang]['sandbox.toggle'];
    bugStatus.textContent = active ? copy[root.lang]['sandbox.active'] : copy[root.lang]['sandbox.status'];
    if (!active) closeBugReport();
}

if (bugToggle) bugToggle.addEventListener('click', () => setBugMode(!bugModeActive));

setTheme(localStorage.getItem('eka-theme') || 'dark');
setLanguage(localStorage.getItem('eka-language') || 'en');

async function loadExternalDictionaries() {
    try {
        const [englishResponse, indonesianResponse] = await Promise.all([
            fetch('./js/i18n/en.json'),
            fetch('./js/i18n/id.json')
        ]);
        if (!englishResponse.ok || !indonesianResponse.ok) throw new Error('Translation dictionary request failed.');
        Object.assign(copy.en, await englishResponse.json());
        Object.assign(copy.id, await indonesianResponse.json());
        setLanguage(root.lang || 'en');
    } catch (error) {
        console.warn('[i18n] External dictionaries unavailable; using embedded fallback.', error);
    }
}

loadExternalDictionaries();
