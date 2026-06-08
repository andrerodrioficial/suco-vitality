document.addEventListener('DOMContentLoaded', () => {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  let mm = gsap.matchMedia();

  // Desktop (> 1024px) - Animação de "Baralho"
  mm.add("(min-width: 1025px)", () => {
    const cards = gsap.utils.toArray('.benefit-card');
    const texts = gsap.utils.toArray('.benefit-card-content');
    
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".benefits-grid",
        start: "top 60%", // Dispara quando a grade está mais no meio da tela
        toggleActions: "play reverse play reverse" // Ida e volta
      }
    });

    // Anima as imagens abrindo como um leque do centro para fora (SEM apagar a imagem)
    tl.from(cards, {
      x: (index) => (1.5 - index) * 200, // Sobrepõe as cartas no centro
      rotation: (index) => (index - 1.5) * 8, // Gira levemente
      duration: 1.2, // Mais lento para poder ser apreciado
      ease: "power3.out",
    })
    // Os textos começam apagados e aparecem suavemente
    .from(texts, {
      opacity: 0,
      y: 20,
      duration: 0.8,
      stagger: 0.1
    }, "-=1.0"); // Inicia o fade do texto quase junto com a abertura do leque
  });

  // Mobile & Tablet (<= 1024px) - Fade up simples e rápido
  mm.add("(max-width: 1024px)", () => {
    gsap.from('.benefit-card', {
      scrollTrigger: {
        trigger: ".benefits-grid",
        start: "top 85%",
      },
      opacity: 0,
      y: 30,
      duration: 0.4,
      stagger: 0.1,
      ease: "power2.out"
    });
  });

  // Animação do Banner Final
  gsap.from('.benefits-banner', {
    scrollTrigger: {
      trigger: '.benefits-banner',
      start: 'top 90%'
    },
    scale: 0.95,
    opacity: 0,
    duration: 0.5,
    ease: "back.out(1.2)"
  });
});
