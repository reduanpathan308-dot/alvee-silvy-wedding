function openInvitation() {

  document.querySelector('.opening').style.display = 'none';

  document.getElementById('main').style.display = 'block';

  const music = document.getElementById('music');

  music.play().catch(() => {
    console.log("Autoplay blocked by browser.");
  });

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}


/* ===========================
   Countdown Timer
=========================== */

const countDate = new Date("August 07, 2026 20:00:00").getTime();

const countdown = setInterval(function () {

  const now = new Date().getTime();

  const gap = countDate - now;

  if (gap < 0) {
    clearInterval(countdown);

    document.getElementById("countdown").innerHTML =
      "🎉 The Wedding Day Has Arrived!";
    return;
  }

  const d = Math.floor(gap / (1000 * 60 * 60 * 24));
  const h = Math.floor((gap % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const m = Math.floor((gap % (1000 * 60 * 60)) / (1000 * 60));
  const s = Math.floor((gap % (1000 * 60)) / 1000);

  document.getElementById("countdown").innerHTML =
    d + " Days " +
    h + " Hours " +
    m + " Minutes " +
    s + " Seconds";

}, 1000);


/* ===========================
   Fade Animation
=========================== */

const faders = document.querySelectorAll('.fade');

function showFadeItems() {

  faders.forEach(item => {

    const top = item.getBoundingClientRect().top;

    if (top < window.innerHeight - 100) {
      item.classList.add('show');
    }

  });

}

window.addEventListener('scroll', showFadeItems);


/* ===========================
   Music Button
=========================== */

const musicBtn = document.getElementById('musicBtn');

if (musicBtn) {

  musicBtn.onclick = function () {

    const music = document.getElementById('music');

    if (music.paused) {
      music.play();
      musicBtn.innerHTML = "🎵";
    }
    else {
      music.pause();
      musicBtn.innerHTML = "🔇";
    }
  };

}


/* ===========================
   Loader
=========================== */

window.addEventListener('load', function () {

  setTimeout(function () {

    const loader = document.getElementById('loader');

    if (loader) {
      loader.style.display = 'none';
    }

    showFadeItems();

  }, 2000);

});