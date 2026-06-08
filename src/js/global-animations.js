document.addEventListener('DOMContentLoaded', () => {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  // Selecionar todos os títulos e tags de introdução das seções
  const selectors = [
    '.benefits-tag', '.benefits-title',
    '.flavors-title',
    '.social-proof-tag', '.social-proof-title',
    '.who-title',
    '.combo-main-title',
    '.faq-title'
  ];

  // Junta todos os elementos encontrados em uma única lista
  const elements = gsap.utils.toArray(selectors.join(', '));

  // Aplica o ScrollTrigger individualmente para cada um
  elements.forEach(el => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 85%", // Dispara quando o elemento atinge 85% da viewport
      },
      y: 30, // Começa levemente abaixo
      opacity: 0, // Começa invisível
      duration: 0.8, // Tempo suave
      ease: "power3.out"
    });
  });

  // Animação em cascata para os cards de Prova Social
  const testimonialCards = gsap.utils.toArray('.testimonial-card');
  if (testimonialCards.length > 0) {
    gsap.from(testimonialCards, {
      scrollTrigger: {
        trigger: ".social-proof-list",
        start: "top 80%",
        toggleActions: "play reverse play reverse"
      },
      opacity: 0,
      y: 40,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out"
    });
  }
});
