  const darkenEl = document.querySelector('.hero-darken');
  window.addEventListener('scroll', () => {
    const max = 300; 
    const y = window.scrollY;
    let v = Math.min(y / max, 1) * 0.35; 
    document.documentElement.style.setProperty('--hero-darken', v.toFixed(3));
  });

  // Scroll-reveal: fade + slide osioille
  const revealTargets = document.querySelectorAll(
    [
      '.about-inner',
      '.service-detail-inner',
      '.big-six-box',
      '.why-item',
      '.signature-block',
      '.service-card',
      '.pricing-card',
      '.project-card',
      // Palvelut-sivu
      '.services-hero-inner',
      '.services-main-inner',
      '.process-step',
      '.faq-item',
      '.services-cta',
      // Hinnat-sivu
      '.pricing-hero-inner',
      '.pricing-main-inner',
      '.pricing-factors',
      '.pricing-travel',
      '.pricing-cta',
      // Portfolio/Galleria-sivu
      '.gallery-hero-inner',
      '.gallery-inner',
      // Tietoa-sivu
      '.about-hero-inner',
      '.values-inner',
      '.about-personal-inner',
      '.about-cta-inner',
      // Yhteys-sivut
      '.contact-hero-inner',
      '.contact-inner'
    ].join(', ')
  );

  if (revealTargets.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -10% 0px'
      }
    );

    revealTargets.forEach(el => {
      el.classList.add('reveal-init');
      observer.observe(el);
    });
  }












  // --- LOMAKE → /api/contact ---
function initContactForms() {
  const forms = document.querySelectorAll('.contact-form');
  if (!forms.length) return;

  forms.forEach(form => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitBtn = form.querySelector('.contact-submit');
      const original = submitBtn.textContent;

      submitBtn.disabled = true;
      submitBtn.textContent = 'Lähetetään...';

      const data = Object.fromEntries(new FormData(form).entries());

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        const result = await res.json();
        if (result.ok) {
          alert('Kiitos viestistä! Markus palaa yleensä 1–2 arkipäivän sisällä.');
          form.reset();
        } else {
          alert('Viestin lähetys epäonnistui. Yritä hetken päästä uudelleen.');
        }
      } catch (err) {
        alert('Tekninen virhe viestin lähetyksessä.');
      }

      submitBtn.disabled = false;
      submitBtn.textContent = original;
    });
  });
}

document.addEventListener('DOMContentLoaded', initContactForms);