/*! Birthday Website - Interactive Theme */
document.addEventListener('DOMContentLoaded', () => {
  // Initialize confetti
  initConfetti();

  // Initialize template grid
  initTemplates();

  // Add scroll reveal animations
  initScrollReveal();

  // Parallax effect for hero
  initParallax();
});

function initConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const width = canvas.width = window.innerWidth;
  const height = canvas.height = window.innerHeight;

  const confettiPieces = [];
  const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#ffe66d', '#ff8c42', '#6c5ce7', '#a855f7'];

  // Create confetti pieces
  for (let i = 0; i < 50; i++) {
    confettiPieces.push({
      width: Math.random() * 20 + 10,
      height: Math.random() * 20 + 10,
      color: colors[Math.floor(Math.random() * colors.length)],
      x: Math.random() * (width - 30),
      y: Math.random() * (-height) - height,
      speed: Math.random() * 3 + 2,
      rotation: Math.random() * 360,
      rotationSpeed: Math.random() * 5 - 2.5
    });
  }

  function drawConfetti() {
    ctx.clearRect(0, 0, width, height);

    confettiPieces.forEach(piece => {
      ctx.fillStyle = piece.color;
      ctx.save();
      ctx.translate(piece.x + piece.width / 2, piece.y + piece.height / 2);
      ctx.rotate(piece.rotation * Math.PI / 180);
      ctx.fillRect(-piece.width / 2, -piece.height / 2, piece.width, piece.height);
      ctx.restore();
    });

    // Move confetti
    confettiPieces.forEach(piece => {
      piece.y += piece.speed;
      piece.rotation += piece.rotationSpeed;

      // Reset when off screen
      if (piece.y > height) {
        piece.y = Math.random() * (-height) - height;
        piece.x = Math.random() * (width - 30);
        piece.rotation = Math.random() * 360;
      }
    });

    requestAnimationFrame(drawConfetti);
  }

  drawConfetti();

  // Reset confetti on window resize
  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    width = canvas.width;
    height = canvas.height;
  });
}

function initTemplates() {
  const templateGrid = document.getElementById('templateGrid');
  if (!templateGrid) return;

  const templates = [
    {
      id: 'template-1',
      title: 'Template 1',
      description: 'Klasik dan Elegan',
      background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
      overlay: 'rgba(255, 107, 107, 0.1)',
      textColor: '#ff6b6b'
    },
    {
      id: 'template-2',
      title: 'Template 2',
      description: 'Modern & Minimalis',
      background: 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)',
      overlay: 'rgba(78, 205, 196, 0.1)',
      textColor: '#4ecdc4'
    },
    {
      id: 'template-3',
      title: 'Template 3',
      description: 'Romantik & Manis',
      background: 'linear-gradient(135deg, #fff0f5 0%, #ffe6ec 100%)',
      overlay: 'rgba(255, 107, 107, 0.15)',
      textColor: '#ff6b6b'
    }
  ];

  templates.forEach((template, index) => {
    const card = document.createElement('div');
    card.className = 'template-card';
    card.style.cssText = `
      background: ${template.background};
      border: 2px solid ${template.textColor};
      border-radius: 16px;
      padding: 32px;
      text-align: center;
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
    `;

    // Add overlay effect
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: ${template.overlay};
      border-radius: 16px;
      opacity: 0;
      transition: opacity 0.3s ease;
    `;

    card.addEventListener('mouseenter', () => {
      overlay.style.opacity = '1';
    });

    card.addEventListener('mouseleave', () => {
      overlay.style.opacity = '0';
    });

    card.innerHTML = `
      <div class="template-overlay">${overlay.innerHTML}</div>
      <div class="template-content">
        <h3 class="template-title" style="color: ${template.textColor};">Template ${index + 1}</h3>
        <p class="template-desc" style="color: #666;">${template.description}</p>
      </div>
    `;

    card.querySelector('.template-content').style.marginTop = '20px';

    card.addEventListener('click', () => {
      window.location.href = `#${template.id}`;
    });

    templateGrid.appendChild(card);
  });
}

function initScrollReveal() {
  const elements = document.querySelectorAll('.hero, .message-card, .template-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 100);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  elements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
}

function initParallax() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  document.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const moveX = (x - centerX) / 50;
    const moveY = (y - centerY) / 50;

    hero.style.backgroundPosition = `${centerX + moveX}px ${centerY + moveY}px`;
  });
}