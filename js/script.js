// ===== 1. EFEITO ANIMADO DE CACHOS (ESPIRAIS ORGÂNICAS) NO CANVAS =====
(function () {
  const canvas = document.getElementById('curls-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width, height, curls;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  class CurlStrand {
    constructor() {
      this.reset(true);
    }
    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : -120;
      this.size = 18 + Math.random() * 28;
      this.speedY = 0.25 + Math.random() * 0.45;
      this.driftX = (Math.random() - 0.5) * 0.4;
      this.angle = Math.random() * Math.PI * 2;
      this.spin = (Math.random() - 0.5) * 0.015;
      this.turns = 2 + Math.random() * 1.2;
      this.opacity = 0.12 + Math.random() * 0.2;
      const colors = ['#B85C38', '#D98A3C', '#964526', '#5C4338'];
      this.color = colors[Math.floor(Math.random() * colors.length)];
    }
    update() {
      this.y += this.speedY;
      this.x += this.driftX + Math.sin(this.y * 0.01) * 0.3;
      this.angle += this.spin;
      if (this.y > height + 100) this.reset(false);
    }
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.angle);
      ctx.beginPath();
      ctx.strokeStyle = this.color;
      ctx.globalAlpha = this.opacity;
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';

      const steps = 38;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const theta = t * Math.PI * 2 * this.turns;
        const r = t * this.size;
        const px = Math.cos(theta) * r;
        const py = Math.sin(theta) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    }
  }

  function init() {
    resize();
    curls = Array.from({ length: 18 }, () => new CurlStrand());
    animate();
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    curls.forEach(c => {
      c.update();
      c.draw();
    });
    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize);
  init();
})();

// ===== 2. MENU MOBILE =====
const menuToggle = document.querySelector('.menu-toggle');
const navList = document.querySelector('nav ul');
if (menuToggle && navList) {
  menuToggle.addEventListener('click', () => {
    navList.classList.toggle('open');
  });
}

// ===== 3. REVELAÇÃO NO SCROLL =====
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

reveals.forEach(el => observer.observe(el));

// ===== 4. FILTROS DA GALERIA =====
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    galleryItems.forEach(item => {
      if (filter === 'todos' || item.dataset.category === filter) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// ===== 5. LIGHTBOX =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');

if (lightbox && lightboxImg) {
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      lightboxImg.src = img.src;
      lightbox.classList.add('open');
    });
  });
  lightboxClose.addEventListener('click', () => lightbox.classList.remove('open'));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('open');
  });
}

// ===== 6. FORMULÁRIO DE AGENDAMENTO PARA WHATSAPP =====
const bookingForm = document.getElementById('booking-form');
if (bookingForm) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = document.getElementById('nome').value;
    const servico = document.getElementById('servico').value;
    const curvatura = document.getElementById('curvatura').value;
    const msg = document.getElementById('mensagem').value;
    const texto = `Olá, AkDias Cachos! Me chamo *${nome}*.
Gostaria de agendar: *${servico}*
Minha curvatura: *${curvatura}*
Observações: ${msg || 'Nenhuma'}`;
    const url = `https://wa.me/5598981946463?text=${encodeURIComponent(texto)}`;
    window.open(url, '_blank');
  });
}
