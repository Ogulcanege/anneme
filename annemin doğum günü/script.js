// ===== SABİT NOT (site üzerinden değiştirilemez) =====
const FIXED_MESSAGE = "Canım Anneme;\n\nAnneciğim seni çok seviyorum. Yine bir yaşına daha girdin. Bu yaşın sana; sağlık, para, şans, mutluluk, artık hangi olumlu şey varsa versin. İyi ki senin gibi bir anneye sahibim iyi ki senin gibi bir kadını yüce Rabbim en mükemmel şekilde yaratıp bizlere yollamış. Moralin asla bozulmasın o güzel gülüşün hep yüzünde olsun. Nice mutlu senelere\n\nİyi ki doğdun Annem 🤍";

// --- TYPING EFFECT ---
const playBtn = document.getElementById('playBtn');
const stopBtn = document.getElementById('stopBtn');
const display = document.getElementById('messageDisplay');

let typingTimer = null;
let currentIndex = 0;
let currentText = '';

// Ayarlar
const TYPING_DELAY_MS = 45; // harf başına gecikme (isteğe göre değiştir)

// Başlatma / Durdurma
function startTyping(text){
  stopTyping();
  display.textContent = '';
  currentText = text;
  currentIndex = 0;
  playBtn.disabled = true;
  typingTimer = setInterval(()=>{
    if(currentIndex >= currentText.length){
      stopTyping();
      playBtn.disabled = false;
      return;
    }
    display.textContent += currentText[currentIndex];
    currentIndex++;
    display.scrollTop = display.scrollHeight;
  }, TYPING_DELAY_MS);
}
function stopTyping(){
  if(typingTimer){ clearInterval(typingTimer); typingTimer = null; }
  playBtn.disabled = false;
}

playBtn.addEventListener('click', ()=>{
  startTyping(FIXED_MESSAGE);
  playAudio(); // eğer local mp3 kullanıyorsan playAudio fonksiyonunu aşağıya ekle veya mevcut fonksiyonu kullan
});
stopBtn.addEventListener('click', ()=>{
  stopTyping();
  display.textContent = '';
  stopAudio();
});

// ===== LOCAL MP3 PLAYBACK =====
// Eğer sarki.mp3 kullandıysan index.html içinde <audio id="bgAudio" src="sarki.mp3"></audio> olmalı
const audio = document.getElementById('bgAudio');

function playAudio(){
  if(!audio) return;
  try {
    audio.currentTime = 0;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(err => {
        console.warn('Audio play hatası:', err);
      });
    }
  } catch(e){
    console.warn('Audio oynatılamadı:', e);
  }
}

function stopAudio(){
  if(!audio) return;
  try {
    audio.pause();
    audio.currentTime = 0;
  } catch(e){ console.warn(e); }
}

// Mobil viewport düzeltmesi
window.addEventListener('resize', ()=>document.body.style.height = window.innerHeight + 'px');
