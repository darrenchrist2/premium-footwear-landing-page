// Cursor
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
function animCursor() {
    cursor.style.transform = `translate(${mx - 6}px, ${my - 6}px)`;
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.transform = `translate(${rx - 20}px, ${ry - 20}px)`;
    requestAnimationFrame(animCursor);
}
animCursor();

// Nav scroll
window.addEventListener('scroll', () => {
    document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 60);
});

// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.1 });
reveals.forEach(el => io.observe(el));

// Size buttons
document.querySelectorAll('.size-row').forEach(row => {
    row.querySelectorAll('.size-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            row.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
});

// Color dots
document.querySelectorAll('.product-colors').forEach(wrap => {
    wrap.querySelectorAll('.color-dot').forEach(dot => {
        dot.addEventListener('click', () => {
            wrap.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
            dot.classList.add('active');
        });
    });
});

// Toast
let toastTimer;
function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = '✓ ' + msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

function addToCart() {
    showToast('Added to cart!');
    const btn = document.querySelector('.nav-cart');
    const count = parseInt(btn.textContent.match(/\d+/)[0]) + 1;
    btn.textContent = `Bag (${count})`;
}

function subscribe() {
    const v = document.getElementById('nlInput').value;
    if (v && v.includes('@')) {
        showToast('You\'re on the list!');
        document.getElementById('nlInput').value = '';
    } else {
        showToast('Enter a valid email first.');
    }
}