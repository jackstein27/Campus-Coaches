// Custom cursor
const cursor = document.querySelector('body::before');
document.addEventListener('mousemove', (e) => {
  document.body.style.setProperty('--cx', e.clientX + 'px');
  document.body.style.setProperty('--cy', e.clientY + 'px');
});

// Cursor tracking (real element approach for CodePen)
const cursorDot = document.createElement('div');
cursorDot.style.cssText = `
  width: 10px; height: 10px;
  background: #C8102E;
  border-radius: 50%;
  position: fixed;
  pointer-events: none;
  z-index: 9999;
  transform: translate(-50%, -50%);
  transition: transform 0.08s ease;
`;
document.body.appendChild(cursorDot);

const cursorRing = document.createElement('div');
cursorRing.style.cssText = `
  width: 32px; height: 32px;
  border: 1px solid rgba(200,16,46,0.5);
  border-radius: 50%;
  position: fixed;
  pointer-events: none;
  z-index: 9998;
  transform: translate(-50%, -50%);
  transition: all 0.18s ease;
`;
document.body.appendChild(cursorRing);

let mouseX = 0, mouseY = 0;
document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top = mouseY + 'px';
  cursorRing.style.left = mouseX + 'px';
  cursorRing.style.top = mouseY + 'px';
});

document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorRing.style.transform = 'translate(-50%, -50%) scale(1.8)';
    cursorRing.style.borderColor = 'rgba(200,16,46,0.8)';
    cursorDot.style.transform = 'translate(-50%, -50%) scale(0.5)';
  });
  el.addEventListener('mouseleave', () => {
    cursorRing.style.transform = 'translate(-50%, -50%) scale(1)';
    cursorRing.style.borderColor = 'rgba(200,16,46,0.5)';
    cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
  });
});

// Scroll-triggered fade-in
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.timeline-item, .achievement-card, .about-left p').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  observer.observe(el);
});

// Stagger timeline items
document.querySelectorAll('.timeline-item').forEach((el, i) => {
  el.style.transitionDelay = (i * 0.1) + 's';
});

document.querySelectorAll('.achievement-card').forEach((el, i) => {
  el.style.transitionDelay = (i * 0.08) + 's';
});

// Active nav link highlighting
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 200) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? '#f5f2ed' : '';
  });
});

// Smooth hover tilt on hero image
const imgWrap = document.querySelector('.hero-img-wrap');
if (imgWrap) {
  imgWrap.addEventListener('mousemove', (e) => {
    const rect = imgWrap.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    imgWrap.style.transform = `perspective(600px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  });
  imgWrap.addEventListener('mouseleave', () => {
    imgWrap.style.transform = 'perspective(600px) rotateY(0) rotateX(0)';
    imgWrap.style.transition = 'transform 0.5s ease';
  });
}

// Parallax on hero background text
const bgText = document.querySelector('.hero-bg-text');
window.addEventListener('scroll', () => {
  if (bgText) {
    bgText.style.transform = `translateY(calc(-50% + ${window.scrollY * 0.15}px))`;
  }
});