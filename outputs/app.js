const $ = (selector) => document.querySelector(selector);
const dino = $('#dino');
const speech = $('#speech');
const toast = $('#toast');
const themeBtn = $('#themeBtn');
const soundBtn = $('#soundBtn');
const meter = $('.meter');
let joy = 28;
let soundOn = true;
let toastTimer;

const messages = [
  '嘿嘿，你戳到我啦！',
  '今天也要开心呀！',
  '要不要分你一口蛋糕？',
  '奶龙正在努力长胖！',
  '抱一下，再抱一下。'
];

function chirp(frequency = 520) {
  if (!soundOn) return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const context = new AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(frequency, context.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(frequency * 1.35, context.currentTime + 0.12);
    gain.gain.setValueAtTime(0.055, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.18);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.2);
  } catch (_) {}
}

function showToast(text) {
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2100);
}

function celebrate() {
  const colors = ['#ffd93d', '#ff7d8f', '#7bc7e8', '#7ecb77', '#fff4a8'];
  for (let i = 0; i < 24; i += 1) {
    const piece = document.createElement('i');
    piece.className = 'confetti';
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * 0.25}s`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 1800);
  }
}

function pokeDino() {
  speech.textContent = messages[Math.floor(Math.random() * messages.length)];
  dino.classList.remove('happy');
  requestAnimationFrame(() => dino.classList.add('happy'));
  setTimeout(() => dino.classList.remove('happy'), 1050);
  chirp(540);
}

dino.addEventListener('click', pokeDino);
dino.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    pokeDino();
  }
});

$('#sayHiBtn').addEventListener('click', () => {
  pokeDino();
  showToast('奶龙向你挥了挥小短手');
});

$('#feedJumpBtn').addEventListener('click', () => $('#feed').scrollIntoView({ behavior: 'smooth' }));

document.querySelectorAll('.snack').forEach((button) => {
  button.addEventListener('click', () => {
    const snack = button.dataset.snack;
    joy = Math.min(100, joy + Number(button.dataset.points));
    $('#meterFill').style.width = `${joy}%`;
    $('#meterText').textContent = `${joy}%`;
    meter.setAttribute('aria-valuenow', joy);
    $('#miniFace').textContent = joy >= 80 ? '≧▽≦' : joy >= 50 ? '•̀ᴗ•́' : '•ᴗ•';
    $('#moodLabel').textContent = joy >= 100 ? '幸福到冒泡' : `吃到${snack}啦`;
    showToast(`啊呜！奶龙吃掉了${snack}`);
    chirp(snack === '小蛋糕' ? 680 : 580);
    if (joy === 100) celebrate();
  });
});

themeBtn.addEventListener('click', () => {
  const isNight = document.body.classList.toggle('night');
  themeBtn.textContent = isNight ? '☾' : '☀';
  themeBtn.setAttribute('aria-label', isNight ? '切换到白天' : '切换到夜晚');
  speech.textContent = isNight ? '月亮出来啦，晚安！' : '太阳出来啦，早上好！';
  chirp(isNight ? 380 : 560);
});

soundBtn.addEventListener('click', () => {
  soundOn = !soundOn;
  soundBtn.textContent = soundOn ? '♪' : '×';
  soundBtn.setAttribute('aria-label', soundOn ? '关闭音效' : '开启音效');
  showToast(soundOn ? '轻轻的音效已开启' : '音效已关闭');
  if (soundOn) chirp();
});
