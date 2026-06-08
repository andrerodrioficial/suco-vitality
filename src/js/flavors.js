document.addEventListener('DOMContentLoaded', () => {
  if (window.flavorsLoopRunning) return; // Evita duplicação do loop no Dev Mode HMR
  window.flavorsLoopRunning = true;

  const carousel = document.querySelector('.flavors-carousel');
  const firstSet = document.querySelector('.flavor-set');
  if (!carousel || !firstSet) return;

  let isDown = false;
  let isTouching = false;
  let startX;
  let currentTranslate = 0;
  let prevTranslate = 0;
  let autoScrollSpeed = 1; // Velocidade suave

  const getSetWidth = () => firstSet.offsetWidth;

  function loop() {
    if (!isDown && !isTouching) {
      currentTranslate -= autoScrollSpeed; // Move para a esquerda
    }

    const setWidth = getSetWidth();

    // Lógica mágica com GPU Transform 3D
    // Vai até -setWidth, e pula pra 0
    if (currentTranslate <= -setWidth) {
      currentTranslate += setWidth;
    } 
    else if (currentTranslate > 0 && (isDown || isTouching)) {
      currentTranslate -= setWidth;
    }

    // Aplica o movimento usando placa de vídeo (Aceleração de Hardware)
    carousel.style.transform = `translate3d(${currentTranslate}px, 0, 0)`;
    
    requestAnimationFrame(loop);
  }

  // ---- Lógica de Mouse Drag ----
  carousel.addEventListener('mousedown', (e) => {
    isDown = true;
    carousel.classList.add('is-dragging');
    startX = e.pageX;
    prevTranslate = currentTranslate;
  });

  carousel.addEventListener('mouseleave', () => {
    isDown = false;
    carousel.classList.remove('is-dragging');
  });

  window.addEventListener('mouseup', () => {
    if (isDown) {
      isDown = false;
      carousel.classList.remove('is-dragging');
    }
  });

  carousel.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault(); 
    const walk = (e.pageX - startX) * 1.5; 
    currentTranslate = prevTranslate + walk;
  });

  // ---- Lógica de Touch (Mobile) ----
  carousel.addEventListener('touchstart', (e) => {
    isTouching = true;
    startX = e.touches[0].pageX;
    prevTranslate = currentTranslate;
  }, { passive: true });

  window.addEventListener('touchend', () => {
    isTouching = false;
  });

  carousel.addEventListener('touchmove', (e) => {
    if (!isTouching) return;
    const walk = (e.touches[0].pageX - startX) * 1.5;
    currentTranslate = prevTranslate + walk;
  }, { passive: true });

  // Inicia o motor do loop
  requestAnimationFrame(loop);

  // ---- Otimização de Performance Extrema (Vídeos) ----
  const videos = document.querySelectorAll('.flavor-video');
  const mask = document.querySelector('.flavors-carousel-mask');
  
  if ('IntersectionObserver' in window) {
    const videoObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const video = entry.target;
        if (entry.isIntersecting) {
          video.play().catch(e => console.log('Autoplay block:', e));
        } else {
          video.pause();
        }
      });
    }, {
      root: mask, // O elemento fixo da máscara é a janela de observação
      rootMargin: '150px 0px', 
      threshold: 0
    });

    videos.forEach(video => videoObserver.observe(video));
  }
});
