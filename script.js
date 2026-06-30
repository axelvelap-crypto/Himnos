document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.phone-tab');
  const contents = document.querySelectorAll('.phone-content');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      contents.forEach(c => c.classList.remove('active'));
      
      tab.classList.add('active');
      document.getElementById(tab.dataset.tab).classList.add('active');
    });
  });

  // Animación de entrada para estrofas
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateX(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.phone-estrofa, .phone-coro').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateX(-15px)';
    el.style.transition = `all 0.4s ease ${i * 0.08}s`;
    observer.observe(el);
  });
});