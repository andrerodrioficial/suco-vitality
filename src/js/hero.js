// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';

// gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
  if (typeof gsap === 'undefined') return;
  
  // Animação de entrada dos elementos da Hero
  gsap.from('.gsap-reveal', { 
    y: 30, // Começa levemente abaixo para dar sensação de flutuação
    opacity: 0, 
    duration: 1, // Tempo perfeito para suavidade sem demora
    stagger: 0.15, // Efeito cascata: tag, depois título, depois subtítulo, depois botão
    ease: 'power3.out', // Fica mais lento no final (super elegante)
    delay: 0.1 // Pequeno respiro após o carregamento da página
  });
});
