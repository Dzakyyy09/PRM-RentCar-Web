// app.js — global interactions for PRM RentCar site
(function(){
  'use strict';

  // Highlight active nav link
  function highlightNav(){
    const links = document.querySelectorAll('header nav a');
    const path = location.pathname.split('/').pop() || 'index.html';
    links.forEach(a => {
      // get href file name
      const href = a.getAttribute('href');
      if(!href) return;
      const file = href.split('/').pop();
      if(file === path) a.classList.add('active'); else a.classList.remove('active');
    });
  }

  // Smooth scroll for internal anchors
  function enableSmoothScroll(){
    document.addEventListener('click', function(e){
      const a = e.target.closest('a');
      if(!a) return;
      const href = a.getAttribute('href')||'';
      if(href.startsWith('#')){
        e.preventDefault();
        const target = document.querySelector(href);
        if(target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  // Reveal sections on scroll using IntersectionObserver
  function setupReveal(){
    const sections = document.querySelectorAll('.section');
    if('IntersectionObserver' in window){
      const io = new IntersectionObserver((entries)=>{
        entries.forEach(entry => {
          if(entry.isIntersecting) entry.target.classList.add('in-view');
        });
      },{ root:null, threshold: 0.12 });
      sections.forEach(s => io.observe(s));
    } else {
      // fallback: add class immediately
      sections.forEach(s => s.classList.add('in-view'));
    }
  }

  // Back to top button
  function setupBackToTop(){
    const btn = document.createElement('div');
    btn.className = 'back-to-top';
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 15l-6-6-6 6"/></svg>';
    document.body.appendChild(btn);
    btn.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));
    window.addEventListener('scroll', ()=>{
      if(window.scrollY > 320) btn.classList.add('show'); else btn.classList.remove('show');
    });
  }

  // Small hero entrance animation (if present)
  function heroEntrance(){
    const hero = document.querySelector('.hero');
    if(!hero) return;
    hero.style.opacity = 0;
    hero.style.transform = 'translateY(6px)';
    hero.style.transition = 'opacity 700ms ease, transform 700ms ease';
    requestAnimationFrame(()=>{
      hero.style.opacity = 1;
      hero.style.transform = 'translateY(0)';
    });
  }

  // Hamburger menu toggle
  function setupHamburgerMenu(){
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    if(!hamburger || !navMenu) return;
    
    // Toggle menu saat hamburger diklik
    hamburger.addEventListener('click', function(e) {
      e.stopPropagation();
      navMenu.classList.toggle('show');
      hamburger.classList.toggle('active');
    });

    // Tutup menu saat link diklik
    document.querySelectorAll('#nav-menu a').forEach(link => {
      link.addEventListener('click', function() {
        navMenu.classList.remove('show');
        hamburger.classList.remove('active');
      });
    });

    // Tutup menu saat klik di luar menu
    document.addEventListener('click', function(e) {
      if (!e.target.closest('header') && navMenu.classList.contains('show')) {
        navMenu.classList.remove('show');
        hamburger.classList.remove('active');
      }
    });

    // Tutup menu saat keyboard Escape ditekan
    document.addEventListener('keydown', function(e) {
      if(e.key === 'Escape' && navMenu.classList.contains('show')) {
        navMenu.classList.remove('show');
        hamburger.classList.remove('active');
      }
    });
  }

  // Initialize
  document.addEventListener('DOMContentLoaded', ()=>{
    highlightNav();
    enableSmoothScroll();
    setupReveal();
    setupBackToTop();
    heroEntrance();
    setupHamburgerMenu(); // Add hamburger menu toggle
  });

})();

// Site-wide helpers: WhatsApp quick button and simple cart/order storage
(function(){
  const WA_NUMBER = '6289505028909'; // nomor WhatsApp (089505028909)
  function createWhatsAppButton(){
    const a = document.createElement('a');
    a.href = `https://wa.me/${WA_NUMBER}`;
    a.className = 'whatsapp-fab';
    a.title = 'Hubungi via WhatsApp';
    a.target = '_blank';
    a.rel = 'noopener';
    // prefer `logo wa.png` if present, otherwise keep existing filename
    const waImg = 'assets/logo wa.png';
    a.innerHTML = `<img src="${waImg}" alt="WhatsApp">`;
    document.body.appendChild(a);
    // minimal inline style to position the button; detailed styling is in style css.css
    const style = document.createElement('style');
    style.textContent = `.whatsapp-fab{position:fixed;right:18px;bottom:86px;z-index:9999;background:transparent;border:none;padding:0}`;
    document.head.appendChild(style);
    // adjust FAB size to match the image's natural size (gives consistent appearance)
    const img = a.querySelector('img');
    function fitFabToImage(){
      if(!img || !img.naturalWidth) return;
      // take the larger dimension of the image and clamp to sensible range
      const intrinsic = Math.max(img.naturalWidth, img.naturalHeight);
      const size = Math.min(Math.max(intrinsic, 28), 64); // clamp between 28 and 64
      // add padding so the icon sits comfortably inside the circle
      const padding = 12; // px total (left+right approx), container will use this
      a.style.width = (size + padding) + 'px';
      a.style.height = (size + padding) + 'px';
      img.style.width = size + 'px';
      img.style.height = 'auto';
    }
    if(img){ if(img.complete) fitFabToImage(); else img.addEventListener('load', fitFabToImage); }
  }

  // create floating cart button (left-bottom) which other scripts can wire
  function createCartButton(){
    const btn = document.createElement('button');
    btn.id = 'prm-cart-fab';
    btn.title = 'Lihat Keranjang';
    btn.className = 'cart-fab';
    btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 6h15l-1.5 9h-12z" stroke="#000" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="20" r="1" fill="#000"/><circle cx="18" cy="20" r="1" fill="#000"/></svg><span id="prm-cart-count" style="margin-left:8px;font-weight:600">0</span>';
    Object.assign(btn.style,{position:'fixed',left:'18px',bottom:'18px',zIndex:9999,padding:'10px 14px',borderRadius:'30px',boxShadow:'0 6px 18px rgba(0,0,0,0.12)',background:'#fff',border:'none',cursor:'pointer'});
    btn.addEventListener('click', ()=>{ window.dispatchEvent(new Event('prm-open-cart')); });
    document.body.appendChild(btn);
    // initialize count from storage if available
    try{ const count = (window.prmCart && window.prmCart.load && window.prmCart.load().length) || 0; const countEl = document.getElementById('prm-cart-count'); if(countEl) countEl.textContent = count; }catch(e){}
  }

  // simple cart + orders util
  const CART_KEY = 'prm_cart_v1';
  const ORDERS_KEY = 'prm_orders_v1';
  window.prmCart = {
    load(){ try{ return JSON.parse(localStorage.getItem(CART_KEY)||'[]'); }catch(e){ return []; } },
    save(items){ localStorage.setItem(CART_KEY, JSON.stringify(items)); },
    add(item){ const items = this.load(); items.push(item); this.save(items); },
    remove(index){ try{ const items = this.load(); if(typeof index === 'number' && index>=0 && index < items.length){ items.splice(index,1); this.save(items); } }catch(e){} },
    clear(){ localStorage.removeItem(CART_KEY); }
  };
  window.prmOrders = {
    load(){ try{ return JSON.parse(localStorage.getItem(ORDERS_KEY)||'[]'); }catch(e){ return []; } },
    save(list){ localStorage.setItem(ORDERS_KEY, JSON.stringify(list)); },
    create(order){ const list = this.load(); list.push(order); this.save(list); }
  };

  document.addEventListener('DOMContentLoaded', ()=>{
    // do not show WhatsApp FAB on admin page
    try{
      const page = location.pathname.split('/').pop();
      // do not show WhatsApp FAB on admin or receipt pages
      // if(page !== 'admin.html' && page !== 'receipt.html') createWhatsAppButton();
    }catch(e){ /* createWhatsAppButton(); */ }
    createCartButton();
  });

})();
