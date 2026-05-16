
// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
    if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        // Stop observing after animation is triggered
        observer.unobserve(entry.target);
    }
    });
}, observerOptions);

// Observe all elements with animation classes
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll(
    '.animate-on-scroll, .animate-left, .animate-right, .animate-scale, .animate-fade-in, .animate-stagger'
    );
    
    animatedElements.forEach(el => {
    observer.observe(el);
    });

    // Mobile menu toggle functionality
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');
    
    menuToggle.addEventListener('click', function() {
    nav.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
    if (!event.target.closest('nav') && !event.target.closest('.menu-toggle')) {
        nav.classList.remove('active');
    }
    });

    // Back to top functionality
    const backToTopButton = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        backToTopButton.style.display = 'flex';
    } else {
        backToTopButton.style.display = 'none';
    }
    });
    
    backToTopButton.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
    });

    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const emailInput = this.querySelector('.newsletter-input');
        alert(`Thank you for subscribing with ${emailInput.value}! You'll receive our newsletter soon.`);
        emailInput.value = '';
    });
    }

    // Simple category filtering functionality
    const categoryButtons = document.querySelectorAll('.category-btn');
    
    categoryButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Remove active class from all buttons
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        this.classList.add('active');
        
        // In a real implementation, you would filter the menu items here
        // based on the selected category
    });
    });
    
    // Set minimum date for reservation form to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date').min = today;
    
    // Handle reservation form submission
    const reservationForm = document.getElementById('reservation-form');
    reservationForm.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your reservation! We will contact you shortly to confirm your booking.');
    reservationForm.reset();
    });
    
    // Order section functionality
    const deliveryOptions = document.querySelectorAll('.delivery-option');
    const paymentMethods = document.querySelectorAll('.payment-method');
    const quantityBtns = document.querySelectorAll('.quantity-btn');
    const removeBtns = document.querySelectorAll('.remove-btn');
    const checkoutBtn = document.querySelector('.checkout-btn');
    
    // Delivery option selection
    deliveryOptions.forEach(option => {
    option.addEventListener('click', function() {
        deliveryOptions.forEach(opt => opt.classList.remove('selected'));
        this.classList.add('selected');
    });
    });
    
    // Payment method selection
    paymentMethods.forEach(method => {
    method.addEventListener('click', function() {
        paymentMethods.forEach(m => m.classList.remove('selected'));
        this.classList.add('selected');
    });
    });
    
    // Quantity adjustment
    quantityBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const display = this.parentElement.querySelector('.quantity-display');
        let quantity = parseInt(display.textContent);
        
        if (this.textContent === '+') {
        quantity++;
        } else if (this.textContent === '-' && quantity > 1) {
        quantity--;
        }
        
        display.textContent = quantity;
        updateCartTotal();
    });
    });
    
    // Remove item from cart
    removeBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const cartItem = this.closest('.cart-item');
        cartItem.remove();
        updateCartTotal();
    });
    });
    
    // Checkout button
    checkoutBtn.addEventListener('click', function() {
    alert('Thank you for your order! Your food will be prepared and delivered soon.');
    });
    
    // Contact form submission
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    contactForm.reset();
    });
    
    // Update cart total (simplified version)
    function updateCartTotal() {
    // In a real implementation, this would calculate based on actual prices and quantities
    console.log('Cart updated');
    }
});

//step 1: get DOM
let nextDom = document.getElementById('next');
let prevDom = document.getElementById('prev');

let carouselDom = document.querySelector('.carousel');
let SliderDom = carouselDom.querySelector('.carousel .list');
let thumbnailBorderDom = document.querySelector('.carousel .thumbnail');
let thumbnailItemsDom = thumbnailBorderDom.querySelectorAll('.item');
let timeDom = document.querySelector('.carousel .time');

thumbnailBorderDom.appendChild(thumbnailItemsDom[0]);
let timeRunning = 3000;
let timeAutoNext = 7000;

nextDom.onclick = function(){
    showSlider('next');    
}

prevDom.onclick = function(){
    showSlider('prev');    
}
let runTimeOut;
let runNextAuto = setTimeout(() => {
    next.click();
}, timeAutoNext)
function showSlider(type){
    let  SliderItemsDom = SliderDom.querySelectorAll('.carousel .list .item');
    let thumbnailItemsDom = document.querySelectorAll('.carousel .thumbnail .item');
    
    if(type === 'next'){
        SliderDom.appendChild(SliderItemsDom[0]);
        thumbnailBorderDom.appendChild(thumbnailItemsDom[0]);
        carouselDom.classList.add('next');
    }else{
        SliderDom.prepend(SliderItemsDom[SliderItemsDom.length - 1]);
        thumbnailBorderDom.prepend(thumbnailItemsDom[thumbnailItemsDom.length - 1]);
        carouselDom.classList.add('prev');
    }
    clearTimeout(runTimeOut);
    runTimeOut = setTimeout(() => {
        carouselDom.classList.remove('next');
        carouselDom.classList.remove('prev');
    }, timeRunning);

    clearTimeout(runNextAuto);
    runNextAuto = setTimeout(() => {
        next.click();
    }, timeAutoNext)
}

 // ── SLIDER LOGIC ──────────────────────────────────────────
    const CARD_W = 260 + 18; // card width + gap
    const positions = {};

    function slide(trackId, dir) {
      const track = document.getElementById(trackId);
      if (!track) return;
      const cards = track.querySelectorAll('.p-card').length;
      const visible = Math.floor(track.parentElement.offsetWidth / CARD_W);
      const max = Math.max(0, cards - visible);
      positions[trackId] = Math.min(max, Math.max(0, (positions[trackId] || 0) + dir));
      track.style.transform = `translateX(-${positions[trackId] * CARD_W}px)`;
    }

    // touch / drag swipe on sliders
    document.querySelectorAll('.slider-viewport').forEach(vp => {
      let startX = 0, isDragging = false;
      const track = vp.querySelector('.slider-track');

      vp.addEventListener('mousedown', e => { startX = e.clientX; isDragging = true; });
      vp.addEventListener('mousemove', e => { if (isDragging) e.preventDefault(); });
      vp.addEventListener('mouseup', e => {
        if (!isDragging) return;
        isDragging = false;
        const diff = startX - e.clientX;
        if (Math.abs(diff) > 40) slide(track.id, diff > 0 ? 1 : -1);
      });
      vp.addEventListener('mouseleave', () => { isDragging = false; });

      vp.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
      vp.addEventListener('touchend', e => {
        const diff = startX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) slide(track.id, diff > 0 ? 1 : -1);
      });
    });

    // ── CATEGORY TAB SCROLL ───────────────────────────────────
    const sections = ['breads','pastries','cakes','drinks','specials'];
    const tabs = document.querySelectorAll('.cat-btn');
    const NAV_OFFSET = 68 + 50;

    tabs.forEach(btn => {
      btn.addEventListener('click', () => {
        tabs.forEach(b => b.classList.remove('on'));
        btn.classList.add('on');
        const el = document.getElementById(btn.dataset.id);
        if (el) window.scrollTo({ top: el.offsetTop - NAV_OFFSET, behavior: 'smooth' });
      });
    });

    window.addEventListener('scroll', () => {
      let cur = sections[0];
      sections.forEach(id => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - NAV_OFFSET - 60) cur = id;
      });
      tabs.forEach(t => t.classList.toggle('on', t.dataset.id === cur));
    });

    // ── IMAGE SHIMMER REMOVE ON LOAD ─────────────────────────
    document.querySelectorAll('.p-card-img img').forEach(img => {
      const wrap = img.parentElement;
      const done = () => wrap.classList.add('loaded');
      if (img.complete) done();
      else img.addEventListener('load', done);
    });

    // ── SCROLL-IN ANIMATION for cards ────────────────────────
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          e.target.style.animationDelay = (i % 5) * 0.07 + 's';
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.p-card').forEach(c => {
      c.style.opacity = '0';
      c.style.transform = 'translateY(24px)';
      c.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.3s';
      obs.observe(c);
    });

    // add "visible" class trigger
    const styleTag = document.createElement('style');
    styleTag.textContent = '.p-card.visible { opacity: 1 !important; transform: translateY(0) !important; }';
    document.head.appendChild(styleTag);