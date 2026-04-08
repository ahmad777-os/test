const PRODUCTS = [
  { id: 1, name: 'Sony WH-1000XM5', category: 'headphones', price: 45000, rating: 5, reviews: 128, badge: 'new', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80' },
  { id: 2, name: 'JBL Tune 760NC', category: 'headphones', price: 18500, rating: 4, reviews: 87, badge: 'sale', image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&q=80' },
  { id: 3, name: 'AirPods Pro Clone', category: 'earbuds', price: 3500, rating: 4, reviews: 203, badge: 'sale', image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=500&q=80' },
  { id: 4, name: 'Samsung Galaxy Buds2', category: 'earbuds', price: 22000, rating: 5, reviews: 64, badge: 'new', image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80' },
  { id: 5, name: '65W GaN Fast Charger', category: 'chargers', price: 2800, rating: 5, reviews: 312, badge: 'new', image: 'https://images.unsplash.com/photo-1585338447937-7082f8fc763d?w=500&q=80' },
  { id: 6, name: '25W USB-C Adapter', category: 'chargers', price: 1200, rating: 4, reviews: 156, badge: null, image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&q=80' },
  { id: 7, name: 'Braided Nylon Cable 3m', category: 'accessories', price: 650, rating: 4, reviews: 89, badge: null, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80' },
  { id: 8, name: 'Wireless Charging Pad', category: 'accessories', price: 3200, rating: 5, reviews: 47, badge: 'new', image: 'https://images.unsplash.com/photo-1583394293214-0e9ab0c60a18?w=500&q=80' },
  { id: 9, name: 'Jabra Elite 4 Active', category: 'earbuds', price: 28000, rating: 5, reviews: 34, badge: null, image: 'https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?w=500&q=80' },
  { id: 10, name: 'Bose 700 NC Headset', category: 'headphones', price: 62000, rating: 5, reviews: 91, badge: 'sale', image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&q=80' },
  { id: 11, name: 'Phone Stand Holder', category: 'accessories', price: 850, rating: 4, reviews: 213, badge: null, image: 'https://images.unsplash.com/photo-1587203870285-1892bc5ed975?w=500&q=80' },
  { id: 12, name: '10000mAh Power Bank', category: 'chargers', price: 4500, rating: 5, reviews: 178, badge: 'sale', image: 'https://images.unsplash.com/photo-1617886322207-1d4b8e65e6ef?w=500&q=80' },
];

let cart = JSON.parse(localStorage.getItem('mirzas_cart') || '[]');
let currentCategory = 'all';
let currentSlide = 0;
let sliderInterval;

function saveCart() {
  localStorage.setItem('mirzas_cart', JSON.stringify(cart));
}

function getStars(rating) {
  return '★'.repeat(rating) + '☆'.repeat(5 - rating);
}

function formatPrice(p) {
  return 'PKR ' + p.toLocaleString('en-PK');
}

function showToast(msg) {
  const tc = document.getElementById('toast-container');
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  tc.appendChild(t);
  setTimeout(() => {
    t.classList.add('removing');
    setTimeout(() => t.remove(), 300);
  }, 3000);
}

function renderProducts(list) {
  const grid = document.getElementById('products-grid');
  grid.innerHTML = '';
  if (!list.length) {
    grid.innerHTML = '<p style="color:var(--text2);text-align:center;grid-column:1/-1;padding:40px">No products found.</p>';
    return;
  }
  list.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'product-card reveal-up';
    card.style.transitionDelay = (i % 4) * 80 + 'ms';
    card.innerHTML = `
      <div class="product-img-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        ${p.badge ? `<span class="product-badge badge-${p.badge}">${p.badge === 'new' ? 'New' : 'Sale'}</span>` : ''}
        <div class="product-overlay">
          <button class="preview-btn" data-id="${p.id}">Quick View</button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-meta">
          <span class="product-price">${formatPrice(p.price)}</span>
          <div class="product-rating">
            <span class="stars-display">${getStars(p.rating)}</span>
            <span class="rating-count">(${p.reviews})</span>
          </div>
        </div>
        <div class="product-actions">
          <button class="add-to-cart" data-id="${p.id}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            Add to Cart
          </button>
          <a href="https://wa.me/923713200258?text=${encodeURIComponent('Hi, I want to order ' + p.name)}" target="_blank" class="order-now" title="Order on WhatsApp">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          </a>
        </div>
      </div>
    `;
    grid.appendChild(card);
    requestAnimationFrame(() => setTimeout(() => card.classList.add('revealed'), 50));
  });
}

function showSkeletons() {
  const grid = document.getElementById('products-grid');
  grid.innerHTML = '';
  for (let i = 0; i < 8; i++) {
    const sk = document.createElement('div');
    sk.className = 'skeleton-card';
    sk.innerHTML = `<div class="skeleton skeleton-img"></div><div class="skeleton skeleton-line"></div><div class="skeleton skeleton-line short"></div><div class="skeleton skeleton-line shorter"></div>`;
    grid.appendChild(sk);
  }
}

function filterProducts() {
  const list = currentCategory === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === currentCategory);
  renderProducts(list);
}

function updateCartUI() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const countEl = document.getElementById('cart-count');
  countEl.textContent = count;
  countEl.classList.toggle('show', count > 0);
  document.getElementById('cart-total').textContent = formatPrice(total);
  renderCartItems();
  updateCheckoutLink();
}

function updateCheckoutLink() {
  const btn = document.getElementById('checkout-btn');
  if (!cart.length) { btn.href = 'https://wa.me/923713200258'; return; }
  const msg = 'Hi! I want to order:\n' + cart.map(i => `• ${i.name} x${i.qty} - ${formatPrice(i.price * i.qty)}`).join('\n') + `\n\nTotal: ${formatPrice(cart.reduce((s,i)=>s+i.price*i.qty,0))}`;
  btn.href = 'https://wa.me/923713200258?text=' + encodeURIComponent(msg);
}

function renderCartItems() {
  const container = document.getElementById('cart-items');
  if (!cart.length) {
    container.innerHTML = `<div class="cart-empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg><p>Your cart is empty</p></div>`;
    return;
  }
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <span>${formatPrice(item.price)}</span>
        <div class="cart-item-controls">
          <button class="qty-btn" data-id="${item.id}" data-action="dec">−</button>
          <span class="qty-display">${item.qty}</span>
          <button class="qty-btn" data-id="${item.id}" data-action="inc">+</button>
        </div>
      </div>
      <button class="cart-item-remove" data-id="${item.id}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
  `).join('');
}

function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast('🛒 ' + product.name + ' added to cart!');
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartUI();
}

function changeQty(id, action) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  if (action === 'inc') item.qty++;
  else if (action === 'dec') {
    item.qty--;
    if (item.qty <= 0) { removeFromCart(id); return; }
  }
  saveCart();
  updateCartUI();
}

function openCart() {
  document.getElementById('cart-sidebar').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cart-sidebar').classList.remove('open');
  document.body.style.overflow = '';
}

function openModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  document.getElementById('modal-img').src = p.image;
  document.getElementById('modal-name').textContent = p.name;
  document.getElementById('modal-price').textContent = formatPrice(p.price);
  document.getElementById('image-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('image-modal').classList.remove('open');
  document.body.style.overflow = '';
}

function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let w, h;
  function resize() { w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight; }
  resize();
  window.addEventListener('resize', resize);
  for (let i = 0; i < 80; i++) {
    particles.push({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 2 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.5 + 0.1
    });
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    particles.forEach(p => {
      p.x += p.dx; p.y += p.dy;
      if (p.x < 0 || p.x > w) p.dx *= -1;
      if (p.y < 0 || p.y > h) p.dy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = isDark ? `rgba(0,229,255,${p.alpha})` : `rgba(0,100,180,${p.alpha * 0.5})`;
      ctx.fill();
    });
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = isDark ? `rgba(0,229,255,${(1-dist/100)*0.08})` : `rgba(0,100,180,${(1-dist/100)*0.05})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        const target = parseInt(el.dataset.target);
        let current = 0;
        const step = target / 60;
        const timer = setInterval(() => {
          current += step;
          if (current >= target) { el.textContent = target; clearInterval(timer); }
          else el.textContent = Math.floor(current);
        }, 16);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
}

function initScrollReveal() {
  const els = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

function initSlider() {
  const slider = document.getElementById('testimonials-slider');
  const cards = slider.querySelectorAll('.testimonial-card');
  const dotsContainer = document.getElementById('testimonial-dots');
  const total = Math.ceil(cards.length / 1);
  let cardW = 0;
  function getCardW() {
    if (cards.length) cardW = cards[0].offsetWidth + 20;
  }
  getCardW();
  window.addEventListener('resize', getCardW);
  dotsContainer.innerHTML = '';
  for (let i = 0; i < cards.length; i++) {
    const dot = document.createElement('div');
    dot.className = 't-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  }
  function goTo(n) {
    getCardW();
    currentSlide = Math.max(0, Math.min(n, cards.length - 1));
    slider.style.transform = `translateX(-${currentSlide * cardW}px)`;
    document.querySelectorAll('.t-dot').forEach((d, i) => d.classList.toggle('active', i === currentSlide));
  }
  function next() { goTo(currentSlide >= cards.length - 1 ? 0 : currentSlide + 1); }
  sliderInterval = setInterval(next, 3500);
  document.getElementById('testimonials-track').addEventListener('mouseenter', () => clearInterval(sliderInterval));
  document.getElementById('testimonials-track').addEventListener('mouseleave', () => { sliderInterval = setInterval(next, 3500); });
}

function initSearch() {
  const toggle = document.getElementById('search-toggle');
  const dropdown = document.getElementById('search-dropdown');
  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  toggle.addEventListener('click', e => {
    e.stopPropagation();
    dropdown.classList.toggle('open');
    if (dropdown.classList.contains('open')) input.focus();
  });
  document.addEventListener('click', e => {
    if (!dropdown.contains(e.target) && e.target !== toggle) dropdown.classList.remove('open');
  });
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { results.innerHTML = ''; return; }
    const matches = PRODUCTS.filter(p => p.name.toLowerCase().includes(q)).slice(0, 5);
    results.innerHTML = matches.map(p => `
      <div class="search-result-item" data-id="${p.id}">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <div class="sri-info"><strong>${p.name}</strong><span>${formatPrice(p.price)}</span></div>
      </div>
    `).join('') || '<p style="padding:8px;color:var(--text2);font-size:0.85rem">No results found</p>';
  });
  results.addEventListener('click', e => {
    const item = e.target.closest('.search-result-item');
    if (!item) return;
    const id = parseInt(item.dataset.id);
    openModal(id);
    dropdown.classList.remove('open');
    input.value = '';
    results.innerHTML = '';
  });
}

function initNavbar() {
  const navbar = document.getElementById('navbar');
  const links = document.querySelectorAll('.nav-link');
  const sections = ['home','products','about','contact'];
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    document.getElementById('scroll-top').classList.toggle('show', window.scrollY > 400);
    let current = '';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 100) current = id;
    });
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
  });
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('.nav-link').forEach(l => {
    l.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
}

function initTheme() {
  const btn = document.getElementById('theme-toggle');
  const saved = localStorage.getItem('mirzas_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('mirzas_theme', next);
  });
}

function initEvents() {
  document.getElementById('products-grid').addEventListener('click', e => {
    const addBtn = e.target.closest('.add-to-cart');
    if (addBtn) { addToCart(parseInt(addBtn.dataset.id)); return; }
    const previewBtn = e.target.closest('.preview-btn');
    if (previewBtn) { openModal(parseInt(previewBtn.dataset.id)); return; }
  });
  document.getElementById('cart-items').addEventListener('click', e => {
    const removeBtn = e.target.closest('.cart-item-remove');
    if (removeBtn) { removeFromCart(parseInt(removeBtn.dataset.id)); return; }
    const qtyBtn = e.target.closest('.qty-btn');
    if (qtyBtn) { changeQty(parseInt(qtyBtn.dataset.id), qtyBtn.dataset.action); return; }
  });
  document.getElementById('cart-btn').addEventListener('click', openCart);
  document.getElementById('close-cart').addEventListener('click', closeCart);
  document.getElementById('cart-overlay').addEventListener('click', closeCart);
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('image-modal').addEventListener('click', e => { if (e.target === e.currentTarget) closeModal(); });
  document.getElementById('scroll-top').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.querySelectorAll('.cat-card').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-card').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.dataset.cat;
      showSkeletons();
      setTimeout(filterProducts, 500);
    });
  });
  document.getElementById('send-btn').addEventListener('click', () => {
    const name = document.getElementById('c-name').value.trim();
    const email = document.getElementById('c-email').value.trim();
    const msg = document.getElementById('c-msg').value.trim();
    if (!name || !email || !msg) { showToast('⚠️ Please fill all fields'); return; }
    showToast('✅ Message sent! We\'ll reach out soon.');
    document.getElementById('c-name').value = '';
    document.getElementById('c-email').value = '';
    document.getElementById('c-msg').value = '';
  });
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
  });
}

window.addEventListener('DOMContentLoaded', () => {
  initTheme();
  showSkeletons();
  setTimeout(() => {
    filterProducts();
    initScrollReveal();
    initCounters();
    initSlider();
    initSearch();
    initNavbar();
    initEvents();
    initParticles();
    updateCartUI();
    const loader = document.getElementById('loader');
    setTimeout(() => loader.classList.add('hide'), 300);
  }, 1600);
});