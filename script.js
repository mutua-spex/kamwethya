// === Selectors ===
const pages = document.querySelectorAll('.page');
const nextBtns = document.querySelectorAll('.next-btn');
const bgAudio = document.getElementById('bgMusic'); // <audio> tag
const video = document.querySelector('#page6 video'); // video on page6
const countdownEl = document.getElementById('countdown');

let audioStarted = false; // flag to start audio only once

// === Show a page by number ===
function showPage(n) {
  pages.forEach(p => p.classList.remove('active'));
  pages[n - 1].classList.add('active');

  // When reaching page 6: stop audio + play video
  if (n === 6) {
    if (bgAudio) bgAudio.pause();
    if (video) {
      video.currentTime = 0;
      video.play().catch(err => console.log(err));
    }
  }
}

// === Next button logic ===
nextBtns.forEach((btn, index) => {
  btn.addEventListener('click', () => {
    showPage(index + 2);

    // Start audio only once after first user click
    if (!audioStarted && bgAudio) {
      bgAudio.play().catch(err => console.log(err));
      audioStarted = true;
    }
  });
});

// === Countdown on cover page ===
if (countdownEl) {
  let count = 3;
  countdownEl.textContent = count;
  let interval = setInterval(() => {
    count--;
    if (count >= 0) {
      countdownEl.textContent = count;
    } else {
      clearInterval(interval);
      countdownEl.textContent = "Tap Next 🎈🎂";
    }
  }, 1000);
}
