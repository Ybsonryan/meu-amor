// Texto animado - máquina de escrever
const mensagem = `Hoje é o dia da minha mulher, mas quem ganha o presente sou eu. Feliz dia para a pessoa mais incrível que existe na minha vida! Cada segundo ao seu lado é um presente, cada olhar seu é luz que aquece minha alma. Você é a mulher que faz meu coração bater mais forte, que me dá forças quando eu penso em desistir, que me ensina que tudo é possível quando se tem amor. Você é a mãe do nosso filho, que ainda cresce dentro de você, e já me faz sentir um amor sem limites. Eu te amo de um jeito que palavras não conseguem alcançar, mas quero que saiba que todo meu coração é seu, que cada parte de mim te pertence. Eu te amo profundamente, infinitamente, para sempre.❤️`;

let i = 0;
function escrever() {
  if (i < mensagem.length) {
    document.getElementById("mensagem").textContent += mensagem.charAt(i);
    i++;
    setTimeout(escrever, 50);
  }
}
window.onload = escrever;

// Carrossel
const carouselInner = document.querySelector('.carousel-inner');
const images = document.querySelectorAll('.carousel-inner .polaroid');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
let index = 0;

// Adiciona rotação aleatória para cada foto
images.forEach(imgDiv => {
  const rot = (Math.random() * 16 - 8).toFixed(2); // -8 a +8 graus
  imgDiv.style.setProperty('--rot', `${rot}deg`);
});

function showImage(i) {
  if (i >= images.length) index = 0;
  else if (i < 0) index = images.length -1;
  else index = i;

  carouselInner.style.transform = `translateX(${-index * 100}%)`;
}

prev.addEventListener('click', () => showImage(index-1));
next.addEventListener('click', () => showImage(index+1));

// Auto-play
setInterval(() => { showImage(index+1); }, 4000);

// Modal fotos
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const fechar = document.getElementById("fechar");

images.forEach(imgDiv => {
  imgDiv.addEventListener("click", () => {
    modal.style.display = "block";
    modalImg.src = imgDiv.querySelector("img").src;
  });
});

fechar.onclick = () => { modal.style.display = "none"; };
window.onclick = (e) => { if(e.target === modal) modal.style.display = "none"; };

// Corações flutuando
function criarCoracao() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.style.left = Math.random()*window.innerWidth + "px";
  heart.style.fontSize = 15 + Math.random()*25 + "px";
  heart.style.animationDuration = 3 + Math.random()*4 + "s";
  heart.innerHTML = "❤️";
  document.body.appendChild(heart);
  setTimeout(()=> heart.remove(),7000);
}
setInterval(criarCoracao, 800);
