// Personalize a mensagem abaixo antes de compartilhar o site.
const message = `Queria tirar um minutinho para te dizer algo:

Sua presença tem um jeito especial de deixar as coisas mais leves. Às vezes, uma conversa, um sorriso ou um simples momento já fazem o dia ficar melhor.

Talvez eu não diga isso sempre, mas gosto de conhecer você e de descobrir, aos poucos, tudo aquilo que faz de você alguém tão especial.

Não preparei esta surpresa esperando nada em troca. Só queria encontrar uma maneira diferente de arrancar um sorriso seu e lembrar que existem pessoas que tornam os nossos dias mais bonitos simplesmente por serem quem são.

Espero que você goste. ❤️`;

const screens = document.querySelectorAll('.screen');
const startBtn = document.getElementById('startBtn');
const openLetter = document.getElementById('openLetter');
const revealBtn = document.getElementById('revealBtn');
const againBtn = document.getElementById('againBtn');
const typedMessage = document.getElementById('typedMessage');
const music = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
let typingTimer;
let musicOn = false;

function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle('active', screen.id === id));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

startBtn.addEventListener('click', () => showScreen('letterScreen'));

openLetter.addEventListener('click', () => {
  if (openLetter.classList.contains('opened')) return;
  openLetter.classList.add('opened');
  // A música só começa após uma ação da pessoa, conforme as regras dos navegadores.
  if (!musicOn && music.querySelector('source').getAttribute('src')) {
    music.play().then(() => {
      musicOn = true;
      musicToggle.innerHTML = '<i class="bi bi-volume-up-fill"></i>';
    }).catch(() => {});
  }
  window.setTimeout(() => {
    showScreen('messageScreen');
    typeMessage();
  }, 1100);
});

function typeMessage() {
  window.clearInterval(typingTimer);
  typedMessage.textContent = '';
  let index = 0;
  typingTimer = window.setInterval(() => {
    typedMessage.textContent += message.charAt(index);
    index++;
    if (index >= message.length) window.clearInterval(typingTimer);
  }, 24);
}

revealBtn.addEventListener('click', () => showScreen('finalScreen'));

againBtn.addEventListener('click', () => {
  window.clearInterval(typingTimer);
  typedMessage.textContent = '';
  openLetter.classList.remove('opened');
  showScreen('welcome');
});

musicToggle.addEventListener('click', async () => {
  if (musicOn) {
    music.pause();
    musicOn = false;
    musicToggle.innerHTML = '<i class="bi bi-volume-mute-fill"></i>';
  } else {
    try {
      await music.play();
      musicOn = true;
      musicToggle.innerHTML = '<i class="bi bi-volume-up-fill"></i>';
    } catch {
      alert('Adicione um arquivo de música em assets/musica.mp3 para ativar o som.');
    }
  }
});

// Corações discretos flutuando ao fundo.
const heartsContainer = document.getElementById('hearts');
function createHeart() {
  const heart = document.createElement('i');
  heart.className = 'bi bi-heart-fill floating-heart';
  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.fontSize = `${10 + Math.random() * 15}px`;
  heart.style.animationDuration = `${8 + Math.random() * 8}s`;
  heartsContainer.appendChild(heart);
  window.setTimeout(() => heart.remove(), 17000);
}
window.setInterval(createHeart, 950);
