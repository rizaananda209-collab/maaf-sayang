const music = document.getElementById('backgroundMusic');
const toggle = document.getElementById('musicToggle');
const label = document.getElementById('musicLabel');

toggle.addEventListener('click', async () => {
  if (music.paused) {
    try {
      await music.play();
      label.textContent = 'PAUSE MUSIC';
      toggle.classList.add('playing');
    } catch (error) {
      label.textContent = 'ADD lagu.mp3';
    }
  } else {
    music.pause();
    label.textContent = 'PLAY MUSIC';
    toggle.classList.remove('playing');
  }
});

// Ganti tahun di bagian footer otomatis mengikuti tahun saat ini.
const credit = document.querySelector('.end-credit');
if (credit) credit.textContent = `MADE WITH CARE · OUR CHAPTER · ${new Date().getFullYear()}`;
