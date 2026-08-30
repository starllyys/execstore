// Import and initialize Vercel Speed Insights
import { injectSpeedInsights } from '@vercel/speed-insights';

// Initialize Speed Insights
injectSpeedInsights({
  debug: process.env.NODE_ENV === 'development'
});

(() => {
  const burger = document.querySelector('.burger');
  const navLinks = document.querySelector('.nav-links');
  if (burger && navLinks) {
    burger.addEventListener('click', () => { navLinks.classList.toggle('open'); burger.classList.toggle('active'); });
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { navLinks.classList.remove('open'); burger.classList.remove('active'); }));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const products = {
    real: {
      inStock: false,
      name: 'Real Executor',
      desc: 'Real, a Lua executor for Roblox. Fast, stable, built to last. Has quick updates, almost zero problems and has 24/7 support to fix any problems you have.',
      img: 'img/real.png',
      variants: [
        { name: 'Real Weekly Key', price: '$2.99', productId: '746fd0b6-8585-4ef6-8939-d67a69d1cbf3' },
        { name: 'Real Monthly Key', price: '$9.99', productId: '0779c490-fab2-4813-9f7d-a029cc5d8b92' }
      ]
    },
    nexus: {
      inStock: true,
      name: 'Nexus Executor',
      desc: 'Nexus, a Lua executor for Roblox. Fast, stable, built to last. Has quick updates, almost zero problems and has 24/7 support to fix any problems you have.',
      img: 'img/nexus.png',
      variants: [
        { name: 'Nexus Weekly Key', price: '$2.99', productId: '83779f52-3cf6-4ad7-a620-1d1f5d05368b' },
        { name: 'Nexus Monthly Key', price: '$9.99', productId: 'c18af0f9-0381-4603-abe4-2a7327dd48e2' }
      ]
    },
    lumin: {
      inStock: true,
      name: 'Lumin Executor',
      desc: 'Lumin, a Lua executor for Roblox. Lightweight, fast and reliable. Quick updates, almost zero problems, and 24/7 support to fix anything you run into.',
      img: 'img/lumin.png',
      variants: [
        { name: 'Lumin Monthly Key', price: '$2.99', productId: 'fc9623c8-2446-4d5f-9cf2-12ef661d4708' },
        { name: 'Lumin Lifetime Key', price: '$4.99', productId: '92d6873e-0b32-498d-8c25-f8477e247d37' }
      ]
    },
    seliware: {
      inStock: false,
      name: 'Seliware',
      desc: 'The stable environment for your scripts. Two years online, 47+ updates.',
      img: 'img/seliware.png',
      variants: [
        { name: 'Seliware Weekly Key', price: '$3.95', productId: '3e49aed6-4317-4bda-bca9-ba8f75dcb699' },
        { name: 'Seliware Monthly Key', price: '$9.99', productId: 'a5155f81-2804-4c75-bbfa-71abf1a88e82' }
      ]
    },
    wave: {
      inStock: false,
      name: 'Wave',
      desc: 'Fast execution, broad executor APIs, Wave AI, decompilation, Drawing, runtime services, and multi-client control in one Windows client.',
      img: 'img/wave.png',
      variants: [
        { name: 'Wave Weekly Key', price: '$4.99', productId: '821a97c3-d99b-471b-9efd-aca4e14570b1' },
        { name: 'Wave Monthly Key', price: '$15.99', productId: 'c03ceb05-7661-4529-9e19-f5ddc0ee5df3' }
      ]
    },
    volt: {
      inStock: false,
      name: 'Volt',
      desc: 'Volt is a modern security research platform for game penetration testing, exploit detection, and strengthening anti-cheats.',
      img: 'img/volt.png',
      variants: [
        { name: 'Volt Weekly Key', price: '$5.99', productId: '1f9a0fa2-97b0-48a9-9564-e34af04e513c' },
        { name: 'Volt Monthly Key', price: '$18.99', productId: '9b52ec6d-ced4-4485-8450-0d4eaf87de45' }
      ]
    }
  };

  const grid = document.querySelector('.grid');
  const emptyMsg = document.getElementById('emptyStock');
  let visibleCount = 0;

  grid.querySelectorAll('.card').forEach(card => {
    const key = card.querySelector('.buy-btn').dataset.product;
    const p = products[key];
    if (p && !p.inStock) {
      card.style.display = 'none';
    } else {
      visibleCount++;
    }
  });

  if (visibleCount === 0) {
    emptyMsg.style.display = 'block';
  }

  const overlay = document.getElementById('productModal');
  const modalImg = document.getElementById('modalImg');
  const modalImgPh = document.getElementById('modalImgPh');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalPrice = document.getElementById('modalPrice');
  const modalVariants = document.getElementById('modalVariants');
  const modalBuyBtn = document.getElementById('modalBuyBtn');
  const modalClose = document.getElementById('modalClose');

  let selectedVariant = null;

  function openModal(key) {
    const p = products[key]; if (!p) return;
    modalTitle.textContent = p.name;
    modalDesc.textContent = p.desc;
    modalImg.src = p.img; modalImg.alt = p.name;
    modalImgPh.classList.remove('show');
    modalImg.onerror = () => { modalImgPh.textContent = p.name.toUpperCase(); modalImgPh.classList.add('show'); };
    if (!modalImg.complete || modalImg.naturalWidth === 0) { modalImgPh.textContent = p.name.toUpperCase(); modalImgPh.classList.add('show'); }

    selectedVariant = p.variants[0];

    modalVariants.innerHTML = '';
    p.variants.forEach((v, i) => {
      const el = document.createElement('div');
      el.className = 'modal-variant' + (i === 0 ? ' selected' : '');
      el.innerHTML = `<span class="modal-variant-name">${v.name}</span><div class="modal-variant-info"><div class="modal-variant-price">${v.price}</div></div>`;
      el.addEventListener('click', () => {
        modalVariants.querySelectorAll('.modal-variant').forEach(x => x.classList.remove('selected'));
        el.classList.add('selected');
        modalPrice.textContent = v.price;
        selectedVariant = v;
      });
      modalVariants.appendChild(el);
    });

    modalPrice.textContent = p.variants[0].price;
    modalBuyBtn.onclick = () => {
      Komerza.open({
        items: [{ productId: selectedVariant.productId, quantity: 1 }],
        theme: 'dark'
      });
    };
    overlay.classList.add('open'); document.body.style.overflow = 'hidden';
  }

  function closeModal() { overlay.classList.remove('open'); document.body.style.overflow = ''; }

  document.querySelectorAll('.buy-btn').forEach(btn => btn.addEventListener('click', () => openModal(btn.dataset.product)));
  modalClose.addEventListener('click', closeModal);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  function openLightbox(src) { lightboxImg.src = src; lightbox.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function closeLightbox() { lightbox.classList.remove('open'); lightboxImg.src = ''; document.body.style.overflow = ''; }

  document.querySelectorAll('.card .media img').forEach(img => img.addEventListener('click', () => openLightbox(img.src)));
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
})();