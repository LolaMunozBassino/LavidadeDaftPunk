/* ----------------- Animación progresiva de secciones ----------------- */
const events = document.querySelectorAll('.event');

function checkEvents() {
  const triggerPoint = window.innerHeight * 0.8;
  events.forEach(event => {
    const rect = event.getBoundingClientRect();
    let progress = 1 - rect.top / triggerPoint;
    progress = Math.min(Math.max(progress, 0), 1);

    event.style.opacity = progress;
    event.style.transform = `scale(${0.8 + 0.2 * progress}) translateY(${100 * (1 - progress)}px)`;
  });
}

window.addEventListener('scroll', checkEvents);
window.addEventListener('load', checkEvents);


/* ----------------- Audio Buttons ----------------- */
const audioPlayer = document.getElementById('audioPlayer');

document.querySelectorAll('.play-btn').forEach(btn => {
  const audioSrc = btn.getAttribute('data-audio');
  const soundwave = btn.nextElementSibling;
  let isPlaying = false;

  btn.addEventListener('click', () => {
    if (audioPlayer.src !== audioSrc) audioPlayer.src = audioSrc;

    if (!isPlaying) {
      audioPlayer.play();
      btn.textContent = "⏸ Pausar";
      soundwave.style.display = "flex";
      isPlaying = true;
    } else {
      audioPlayer.pause();
      btn.textContent = "▶ Reproducir";
      soundwave.style.display = "none";
      isPlaying = false;
    }
  });

  audioPlayer.addEventListener('ended', () => {
    btn.textContent = "▶ Reproducir";
    soundwave.style.display = "none";
    isPlaying = false;
  });
});


/* ----------------- Flecha Scroll ----------------- */
const arrowScroll = document.getElementById('arrowScroll');
const timeline = document.getElementById('timeline');

arrowScroll.addEventListener('click', () => {
  const atBottom = (window.innerHeight + window.scrollY) >= document.body.scrollHeight - 5;
  if (!atBottom) timeline.scrollIntoView({ behavior: 'smooth' });
  else window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', () => {
  const atBottom = (window.innerHeight + window.scrollY) >= document.body.scrollHeight - 5;
  arrowScroll.innerHTML = atBottom ? '&#x25B2;' : '&#x25BC;';
  arrowScroll.style.color = atBottom ? '#ff8e77' : '#ff0000';
});


/* ----------------- Carruseles ----------------- */
document.querySelectorAll('.carousel-container').forEach(container => {
  const carousel = container.querySelector('.carousel');
  const leftBtn = container.querySelector('.left-btn');
  const rightBtn = container.querySelector('.right-btn');
  const textBox = container.querySelector('.carousel-text');

  const firstItem = carousel.querySelector('.carousel-item');
  if (firstItem) textBox.innerHTML = firstItem.getAttribute('data-text');

  leftBtn.addEventListener('click', () => carousel.scrollBy({ left: -250, behavior: 'smooth' }));
  rightBtn.addEventListener('click', () => carousel.scrollBy({ left: 250, behavior: 'smooth' }));

  carousel.querySelectorAll('.carousel-item').forEach(item => {
    item.addEventListener('click', () => textBox.innerHTML = item.getAttribute('data-text'));
  });
});


/* ----------------- Discovery: texto + imágenes en cascada ----------------- */
// Video Discovery
const discoveryVideo = document.getElementById('discoveryVideo');
const discoveryPlayBtn = document.getElementById('discoveryPlayBtn');
const discoverySoundwave = discoveryPlayBtn.nextElementSibling;

discoveryVideo.muted = true;
discoveryVideo.pause();

let discoveryPlaying = false;

discoveryPlayBtn.addEventListener('click', () => {
  if (!discoveryPlaying) {
    discoveryVideo.play().then(() => {
      discoveryVideo.muted = false;
      discoveryPlayBtn.textContent = "⏸ Pausar";
      discoverySoundwave.style.display = "flex";
      discoveryPlaying = true;
    });
  } else {
    discoveryVideo.pause();
    discoveryPlayBtn.textContent = "▶ Reproducir";
    discoverySoundwave.style.display = "none";
    discoveryPlaying = false;
  }
});

discoveryVideo.addEventListener('ended', () => {
  discoveryPlayBtn.textContent = "▶ Reproducir";
  discoverySoundwave.style.display = "none";
  discoveryPlaying = false;
});

// Imágenes Discovery que cambian cada 5 segundos
const discoveryImg = document.getElementById('discoveryImg');
const discoveryImages = ['img/001.jpg', 'img/002.jpg'];
let currentIndex = 0;

setInterval(() => {
  currentIndex = (currentIndex + 1) % discoveryImages.length;
  discoveryImg.style.opacity = 0;
  setTimeout(() => {
    discoveryImg.src = discoveryImages[currentIndex];
    discoveryImg.style.opacity = 1;
  }, 300); // fade de 0.3s
}, 5000);

/* ----------------- Alive: video con botón ----------------- */
const aliveVideo = document.getElementById('aliveVideo');
const alivePlayBtn = document.getElementById('alivePlayBtn');

aliveVideo.muted = true;
aliveVideo.pause();

alivePlayBtn.addEventListener('click', () => {
  if (aliveVideo.paused) {
    aliveVideo.play().then(() => {
      aliveVideo.muted = false;
      alivePlayBtn.textContent = "⏸ Pausar";
    }).catch(err => console.log("Error reproduciendo video:", err));
  } else {
    aliveVideo.pause();
    alivePlayBtn.textContent = "▶ Reproducir";
  }
});


/* ----------------- Despedida final ----------------- */
const despedidaSection = document.querySelector('.event:last-of-type');
let despedidaAnimated = false;

function showDespedida() {
  if (despedidaAnimated) return;

  const rect = despedidaSection.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.8) {
    despedidaSection.style.opacity = 1;
    despedidaSection.style.transform = 'scale(1) translateY(0)';
    despedidaAnimated = true;
  }
}

window.addEventListener('scroll', showDespedida);
window.addEventListener('load', showDespedida);
