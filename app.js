/* =============================================================
   SHUDDH FOOD — SHARED JS
   All shared data, utilities, and init functions
   ============================================================= */

// ── Mark JS as active (enables CSS animations safely) ─────────
document.documentElement.classList.add('sf-js');

// ── PRODUCTS DATA ──────────────────────────────────────────────
const PRODUCTS = [
  {id:'riwaayat-medjool',name:'Riwaayat Medjool Dates',sub:'Premium Dates',emoji:'🌙',bg:'linear-gradient(135deg,#1a237e,#283593)',badge:'✦ Luxury',tagBg:'#3949ab',weight:'500g / 1kg',status:'In Stock',cat:'dates',desc:'Authentic soft Medjool dates from the finest Arabian farms. Rich in natural energy and iron.',benefits:['Natural Energy Boost','High in Iron & Fibre','No Preservatives','Sourced Directly']},
  {id:'riwaayat-sukkari',name:'Riwaayat Sukkari Dates',sub:'Premium Dates',emoji:'✨',bg:'linear-gradient(135deg,#4e342e,#6d4c41)',badge:'Best Seller',tagBg:'#795548',weight:'400g / 800g',status:'In Stock',cat:'dates',desc:'Buttery-soft Sukkari dates with honeyed sweetness. Beloved for daily use and gifting.',benefits:['Low Glycemic Index','High Potassium','Antioxidant Rich','Halal Certified']},
  {id:'riwaayat-gift',name:'Riwaayat Gift Box',sub:'Corporate Gifting',emoji:'🎁',bg:'linear-gradient(135deg,#0f1f3d,#1e3a6b)',badge:'Corporate',tagBg:'#1e3a8a',weight:'Custom',status:'In Stock',cat:'dates',desc:'Luxury navy-gold gift box with premium Arabian dates. Perfect festive or corporate gift.',benefits:['Custom Branding','Bulk Discounts','Diwali & Eid Ready','Pan India Delivery']},
  {id:'makhana',name:'Roasted Makhana',sub:'Healthy Snack',emoji:'🌊',bg:'linear-gradient(135deg,#e0f7f4,#80cbc4)',badge:'Zero Fat',tagBg:'#00796b',weight:'100g / 200g',status:'In Stock',cat:'snacks',desc:'Light crunchy fox nuts — the ultimate guilt-free snack packed with protein and zero fat.',benefits:['Zero Fat','Protein Rich','Gluten Free','Low Calorie']},
  {id:'soya',name:'Soya Chunks',sub:'Protein Source',emoji:'💪',bg:'linear-gradient(135deg,#fff8e1,#ffe082)',badge:'52% Protein',tagBg:'#e53935',weight:'200g / 500g',status:'In Stock',cat:'grains',desc:'High-protein soya chunks with 52g protein per 100g — the complete vegetarian protein source.',benefits:['52% Protein','Zero Fat','Vegetarian','Muscle Building']},
  {id:'pink-salt',name:'Himalayan Pink Salt',sub:'Himalayan Salt',emoji:'🧂',bg:'linear-gradient(135deg,#fce4ec,#f48fb1)',badge:'80+ Minerals',tagBg:'#c2185b',weight:'500g / 1kg',status:'In Stock',cat:'salts',desc:'Authentic pink rock salt from the Himalayan mountains with 80+ trace minerals.',benefits:['80+ Minerals','No Additives','Natural Detox','Himalayan Sourced']},
  {id:'black-salt',name:'Himalayan Black Salt',sub:'Kala Namak',emoji:'🖤',bg:'linear-gradient(135deg,#212121,#424242)',badge:'Digestive',tagBg:'#424242',weight:'500g / 1kg',status:'In Stock',cat:'salts',desc:'Kala Namak — the classic digestive salt used across Indian cuisine and ayurveda.',benefits:['Digestive Aid','Rich Sulphur','Authentic Taste','Ayurvedic']},
  {id:'jaggery',name:'Pure Jaggery Powder',sub:'Natural Sweetener',emoji:'🍯',bg:'linear-gradient(135deg,#e65100,#ff8f00)',badge:'No Chemicals',tagBg:'#e65100',weight:'500g / 1kg',status:'In Stock',cat:'grains',desc:'Unrefined jaggery from sugarcane — the smarter, healthier alternative to refined sugar.',benefits:['Iron Rich','No Refining','Natural Taste','Anti-Inflammatory']},
  {id:'chikki',name:'Peanut Chikki',sub:'Traditional Snack',emoji:'🥜',bg:'linear-gradient(135deg,#f3e5f5,#ce93d8)',badge:'Traditional',tagBg:'#8e24aa',weight:'200g / 500g',status:'In Stock',cat:'snacks',desc:'Handcrafted peanut chikki using jaggery — classic Indian brittle with a modern touch.',benefits:['Energy Dense','No Refined Sugar','High Protein','Traditional Recipe']},
  {id:'sesame-chikki',name:'Sesame Chikki',sub:'Traditional Snack',emoji:'🌰',bg:'linear-gradient(135deg,#fff9c4,#f9a825)',badge:'Calcium Rich',tagBg:'#f9a825',weight:'200g',status:'In Stock',cat:'snacks',desc:'Til chikki made with pure jaggery and sesame seeds — loaded with calcium and iron.',benefits:['High Calcium','Iron Rich','Jaggery Based','Traditional']},
  {id:'daliya',name:'Broken Wheat Daliya',sub:'Whole Grain',emoji:'🌾',bg:'linear-gradient(135deg,#dcedc8,#8bc34a)',badge:'High Fibre',tagBg:'#558b2f',weight:'500g / 1kg',status:'In Stock',cat:'grains',desc:'Stone-milled broken wheat — fibre-rich staple for healthy breakfast and weight management.',benefits:['High Fibre','Low GI','Protein Rich','Stone Milled']},
  {id:'sendha-salt',name:'Sendha Namak',sub:'Rock Salt',emoji:'💎',bg:'linear-gradient(135deg,#e8f5e9,#a5d6a7)',badge:'Vrat Special',tagBg:'#388e3c',weight:'500g',status:'In Stock',cat:'salts',desc:'Pure white rock salt — the preferred salt for Hindu fasts and auspicious days.',benefits:['Vrat Approved','Pure White','Digestive','No Iodine']},
];

const BLOG_POSTS = [
  {title:'5 Reasons to Replace Sugar with Jaggery',tag:'Health Tips',emoji:'🍫',bg:'linear-gradient(135deg,#4e342e,#795548)',desc:'Why jaggery is the smarter sweetener — iron, minerals, and zero refining.',read:'5 min'},
  {title:'Makhana Masala Chaat in 10 Minutes',tag:'Recipes',emoji:'🍿',bg:'linear-gradient(135deg,#006978,#00acc1)',desc:'Turn Roasted Makhana into an addictive evening snack in under 10 minutes.',read:'3 min'},
  {title:'Soya Chunks vs Chicken: Protein Showdown',tag:'Nutrition',emoji:'💪',bg:'linear-gradient(135deg,#a04000,#e67e22)',desc:'52% protein, zero fat, fully vegetarian. Here is why soya wins.',read:'4 min'},
  {title:'Complete Guide to Himalayan Salts',tag:'Education',emoji:'🧂',bg:'linear-gradient(135deg,#ad1457,#f06292)',desc:'Pink, black, or sendha — learn the differences and when to use each.',read:'6 min'},
  {title:'Arabian Dates: Medjool vs Sukkari vs Ajwa',tag:'Product Guide',emoji:'🌙',bg:'linear-gradient(135deg,#1a237e,#3949ab)',desc:'A deep dive into premium Arabian dates and how to pick the right one.',read:'7 min'},
  {title:'3 Peanut Chikki Recipes You Will Love',tag:'Recipes',emoji:'🥜',bg:'linear-gradient(135deg,#1b5e20,#388e3c)',desc:'Classic, chocolate-dipped, and spicy masala — three amazing ways to enjoy chikki.',read:'4 min'},
];

// ── CART ───────────────────────────────────────────────────────
let cartCount = parseInt(localStorage.getItem('sf_cart') || '0');

function addCart(name) {
  cartCount++;
  localStorage.setItem('sf_cart', cartCount);
  const b = document.getElementById('cart-badge');
  if (b) { b.textContent = cartCount; b.classList.add('on'); }
  showToast('✓ ' + name + ' added to cart!');
}

function initCart() {
  const b = document.getElementById('cart-badge');
  if (b && cartCount > 0) { b.textContent = cartCount; b.classList.add('on'); }
}

// ── TOAST ──────────────────────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

// ── CURSOR ─────────────────────────────────────────────────────
function initCursor() {
  const c = document.getElementById('cursor');
  const r = document.getElementById('cursor-ring');
  if (!c || !r) return;
  let mx = -100, my = -100;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    c.style.left = mx + 'px'; c.style.top = my + 'px';
    r.style.left = mx + 'px'; r.style.top = my + 'px';
  });
}

// ── REVEAL ─────────────────────────────────────────────────────
// Content is always visible. Animations only play if IntersectionObserver works.
function initReveal() {
  const els = document.querySelectorAll('.anim-up, .anim-left, .anim-right');
  if (!els.length) return;

  // Immediately make above-fold elements visible
  els.forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight + 10) el.classList.add('in');
  });

  if (!('IntersectionObserver' in window)) {
    // Fallback: make everything visible immediately
    els.forEach(el => el.classList.add('in'));
    return;
  }

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -30px 0px', threshold: 0.01 });

  els.forEach(el => { if (!el.classList.contains('in')) obs.observe(el); });
}

// ── BACK TO TOP ────────────────────────────────────────────────
function initBackTop() {
  const btn = document.getElementById('back-top');
  if (!btn) return;
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  window.addEventListener('scroll', () => btn.classList.toggle('show', window.scrollY > 400), { passive: true });
}

// ── MOBILE MENU ────────────────────────────────────────────────
let mobileOpen = false;
function toggleMobile() {
  mobileOpen = !mobileOpen;
  const menu = document.getElementById('mobile-menu');
  if (menu) menu.classList.toggle('open', mobileOpen);
  const h1 = document.getElementById('h1'), h2 = document.getElementById('h2'), h3 = document.getElementById('h3');
  if (!h1) return;
  if (mobileOpen) {
    h1.style.transform = 'rotate(45deg) translateY(7px)';
    h2.style.opacity = '0';
    h3.style.transform = 'rotate(-45deg) translateY(-7px)';
  } else {
    h1.style.transform = ''; h2.style.opacity = ''; h3.style.transform = '';
  }
}

// ── SEARCH ─────────────────────────────────────────────────────
let searchOpen = false;
function toggleSearch() {
  searchOpen = !searchOpen;
  const ov = document.getElementById('search-overlay');
  if (!ov) return;
  if (searchOpen) {
    ov.style.display = 'flex';
    setTimeout(() => { ov.style.opacity = '1'; document.getElementById('search-input')?.focus(); }, 10);
  } else {
    ov.style.opacity = '0';
    setTimeout(() => { ov.style.display = 'none'; }, 250);
  }
}

function doSearch(val) {
  const res = document.getElementById('search-results');
  if (!val.trim() || !res) { if (res) res.innerHTML = ''; return; }
  const matches = PRODUCTS.filter(p => p.name.toLowerCase().includes(val.toLowerCase()) || p.sub.toLowerCase().includes(val.toLowerCase()));
  res.innerHTML = matches.slice(0, 4).map(p => `
    <a href="/products" onclick="sessionStorage.setItem('sf_open','${p.id}')" class="flex items-center gap-4 p-4 rounded-2xl cursor-pointer hover:bg-white/10 transition-colors no-underline">
      <div class="w-14 h-14 rounded-xl flex items-center justify-center text-3xl flex-shrink-0" style="background:${p.bg}">${p.emoji}</div>
      <div><div class="text-white font-semibold">${p.name}</div><div class="text-white/50 text-sm">${p.sub}</div></div>
    </a>
  `).join('') || '<div class="text-white/40 text-center py-6 col-span-2">No results found</div>';
}

// ── PRODUCT MODAL ──────────────────────────────────────────────
function openProduct(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const modal = document.getElementById('product-modal');
  const content = document.getElementById('modal-content');
  if (!modal || !content) return;
  content.innerHTML = `
    <div class="p-7">
      <div class="flex justify-between items-start mb-5">
        <span class="text-xs font-bold tracking-widest uppercase" style="color:#1d6b45">${p.sub}</span>
        <button onclick="closeModal()" style="font-size:28px;line-height:1;background:none;border:none;cursor:pointer;color:#9ca3af;padding:0">×</button>
      </div>
      <div class="h-52 rounded-3xl flex items-center justify-center text-8xl mb-7 relative overflow-hidden" style="background:${p.bg}">
        <span>${p.emoji}</span>
        <span class="absolute top-3 left-3 text-white text-xs font-bold px-3 py-1.5 rounded-full" style="background:${p.tagBg}">${p.badge}</span>
      </div>
      <h2 class="font-display font-black text-2xl mb-2">${p.name}</h2>
      <p class="text-gray-600 text-sm leading-relaxed mb-5">${p.desc}</p>
      <div class="grid grid-cols-2 gap-2 mb-5">
        ${p.benefits.map(b => `<div class="flex items-center gap-2 rounded-xl px-3 py-2" style="background:#f0f9f4"><span style="color:#1d6b45;font-weight:700">✓</span><span class="text-sm font-medium" style="color:#1a3c34">${b}</span></div>`).join('')}
      </div>
      <div class="flex items-center gap-2 text-xs text-gray-500 mb-6 flex-wrap">
        <span class="px-3 py-1.5 bg-gray-100 rounded-full">📦 ${p.weight}</span>
        <span class="px-3 py-1.5 rounded-full" style="background:#f0f9f4;color:#1d6b45">${p.status}</span>
        <span class="px-3 py-1.5 rounded-full" style="background:#eff6ff;color:#1d4ed8">✅ FSSAI Certified</span>
      </div>
      <div class="flex gap-3">
        <button onclick="addCart('${p.name}');closeModal()" class="flex-1 py-3.5 rounded-2xl font-bold text-white text-sm transition-all hover:opacity-90" style="background:#1d6b45">Add to Cart</button>
        <a href="https://wa.me/919999999999?text=Interested in ${encodeURIComponent(p.name)}" target="_blank" class="flex items-center gap-2 px-5 py-3.5 rounded-2xl font-bold text-sm text-white no-underline" style="background:#25d366">💬 WhatsApp</a>
      </div>
    </div>
  `;
  modal.style.display = 'flex';
  setTimeout(() => modal.style.opacity = '1', 10);
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('product-modal');
  if (!modal) return;
  modal.style.opacity = '0';
  setTimeout(() => { modal.style.display = 'none'; }, 250);
  document.body.style.overflow = '';
}

// ── COUNTERS ───────────────────────────────────────────────────
function initCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    let cur = 0;
    const step = Math.max(1, Math.ceil(target / 50));
    const timer = setInterval(() => {
      cur = Math.min(cur + step, target);
      el.textContent = (cur >= 1000 ? (cur / 1000).toFixed(0) + 'K' : cur) + suffix;
      if (cur >= target) clearInterval(timer);
    }, 28);
  });
}

// ── FORMS ──────────────────────────────────────────────────────
function subscribeNewsletter(e) { e.preventDefault(); showToast('🎁 Recipe book sent to your inbox!'); e.target.reset(); }
function submitGiftingForm(e) { e.preventDefault(); showToast('✅ Enquiry submitted! We will contact you within 24hrs.'); e.target.reset(); }
function submitContact(e) { e.preventDefault(); showToast('✅ Message sent! We will reply shortly.'); e.target.reset(); }

// ── KEYBOARD ───────────────────────────────────────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (searchOpen) toggleSearch(); closeModal(); }
});

// ── SHARED INIT (call on every page) ──────────────────────────
function sharedInit() {
  initCursor();
  initBackTop();
  initCart();
  // Small delay so DOM is fully painted before reveal starts
  requestAnimationFrame(() => requestAnimationFrame(initReveal));
}
