let currentPhase = 1;
let totalCards = 4;
let score = 0;

// Banco de palavras + fonemas
let words = [
  {img: "./assets/peixe.png", word: "Peixe", fonema: "P", audio: "assets/peixe.mpeg"},
  {img: "./assets/vaca.png", word: "Vaca", fonema: "V", audio: "assets/vaca.mpeg"},
  {img: "./assets/passaro.png", word: "Pássaro", fonema: "P", audio: "assets/passaro.mpeg"},
  {img: "./assets/pato.png", word: "Pato", fonema: "P", audio: "assets/pato.mpeg"},
  {img: "./assets/cenoura.png", word: "Cenoura", fonema: "C", audio: "assets/cenoura.mpeg"},
  {img: "./assets/tomate.png", word: "Tomate", fonema: "T", audio: "assets/tomate.mpeg"},
  {img: "./assets/abobora.png", word: "Abóbora", fonema: "A", audio: "assets/abobora.mpeg"},
  {img: "./assets/repolho.png", word: "Repolho", fonema: "R", audio: "assets/repolho.mpeg"},
  {img: "./assets/maca.png", word: "Maçã", fonema: "M", audio: "assets/maca.mpeg"},
  {img: "./assets/banana.png", word: "Banana", fonema: "B", audio: "assets/banana.mpeg"},
  {img: "./assets/manga.png", word: "Manga", fonema: "M", audio: "assets/manga.mpeg"},
  {img: "./assets/uva.png", word: "Uva", fonema: "U", audio: "assets/uva.mpeg"},
];

// Sons
const bgMusic = document.getElementById("bg-music");
const soundCorrect = document.getElementById("sound-correct");
const soundError = document.getElementById("sound-error");

function startGame(cards) {
  totalCards = cards;
  currentPhase = 1;
  score = 0;
  document.getElementById("score").textContent = score;
  document.getElementById("start-screen").classList.remove("active");
  document.getElementById("game-screen").classList.add("active");
  bgMusic.volume = 0.2;
  bgMusic.play();
  loadCards();
}

function loadCards() {
  const container = document.getElementById("cards-container");
  container.innerHTML = "";
  let shuffled = words.sort(() => 0.5 - Math.random()).slice(0, totalCards);

  shuffled.forEach(item => {
    let card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${item.img}" alt="${item.word}">
      <span class="fonema">${item.fonema}</span>
    `;
    card.onclick = () => selectCard(card, item);
    container.appendChild(card);
  });

  document.getElementById("phase-number").textContent = currentPhase;
}

function selectCard(card, item) {
  card.classList.toggle("show-fonema");

  // Tocar áudio do fonema
  let audio = new Audio(item.audio);
  audio.play();

  document.getElementById("feedback").textContent = `Você escolheu: ${item.word} (Fonema: ${item.fonema})`;


}

function checkAnswer() {
  // Simulação: acerto 70% das vezes
  let success = Math.random() > 0.3;
  
  if(success){
    score += 10;
    soundCorrect.play();
    showMedalScreen(true);
  } else {
    score = Math.max(0, score - 2);
    soundError.play();
    document.getElementById("feedback").textContent = "Tente novamente!";
    document.getElementById("feedback").style.color = "red";
    document.getElementById("score").textContent = score;
  }
}

function showMedalScreen(success) {
  document.getElementById("game-screen").classList.remove("active");
  document.getElementById("medal-screen").classList.add("active");

  document.getElementById("final-score").textContent = score;

  // Definir estrelas
  const starsContainer = document.getElementById("stars");
  starsContainer.innerHTML = "";
  let starsEarned = 1;
  if(score >= currentPhase * 20) starsEarned = 3;
  else if(score >= currentPhase * 10) starsEarned = 2;

  for(let i=1; i<=3; i++) {
    let star = document.createElement("span");
    star.textContent = "⭐";
    star.classList.add("star");
    if(i <= starsEarned) star.classList.add("active");
    starsContainer.appendChild(star);
  }

  document.getElementById("phase-result").textContent = `Você concluiu a fase ${currentPhase}!`;
  document.getElementById("score").textContent = score;
}

function nextPhase() {
  currentPhase++;
  totalCards += 4;
  if (totalCards > words.length) totalCards = words.length;

  document.getElementById("medal-screen").classList.remove("active");
  document.getElementById("game-screen").classList.add("active");
  loadCards();
}

function restartGame() {
  document.getElementById("game-screen").classList.remove("active");
  document.getElementById("start-screen").classList.add("active");
  bgMusic.pause();
  bgMusic.currentTime = 0;
}
