// Aquí luego conectamos el micrófono y la lógica de soplar
const bgMusic = document.getElementById("bgMusic");
console.log("Escena de cumpleaños lista 🎂");
const micBtn = document.getElementById("micBtn");
let audioContext;
let analyser;
let microphone;
let dataArray;
let isListening = false;

micBtn.addEventListener("click", async () => {
  if (isListening) return;
    bgMusic.volume = 0.4;
  bgMusic.play().catch(() => {}); // por políticas del navegador
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  audioContext = new (window.AudioContext || window.webkitAudioContext)();
  if (audioContext.state === "suspended") {
  await audioContext.resume();
}
  analyser = audioContext.createAnalyser();
  microphone = audioContext.createMediaStreamSource(stream);

  microphone.connect(analyser);
  analyser.fftSize = 256;

  const bufferLength = analyser.frequencyBinCount;
  dataArray = new Uint8Array(bufferLength);

  isListening = true;
  listenBlow();
});

function listenBlow() {
  if (!isListening) return;

  analyser.getByteFrequencyData(dataArray);

  let volume = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;

  if (volume > 48) {  // 🔥 sensibilidad del soplido (ajustable)
    blowCandles();
    isListening = false;
  }

  requestAnimationFrame(listenBlow);
}

function blowCandles() {
  const flames = document.querySelectorAll(".flame");
  const glow = document.querySelector(".glow");
  const finalMessage = document.getElementById("finalMessage");

  flames.forEach((flame, index) => {
    setTimeout(() => {
      flame.classList.add("off");
    }, index * 200); // se apagan una por una, se ve más cute
  });
bgMusic.volume = 0.2;
  glow.classList.add("dim");

  setTimeout(() => {
    finalMessage.classList.add("show");
  }, 800);
}

const particlesContainer = document.getElementById("particles");

function createParticle() {
  const particle = document.createElement("img");
  particle.classList.add("particle");
  particle.src = "img/particle.png"; // tu imagen realista

  const size = Math.random() * 14 + 10;
  particle.style.width = size + "px";
  particle.style.height = size + "px";

  particle.style.left = Math.random() * 100 + "vw";
  particle.style.animationDuration = Math.random() * 3 + 5 + "s";

  particlesContainer.appendChild(particle);

  setTimeout(() => {
    particle.remove();
  }, 8000);
}


setInterval(createParticle, 500);

