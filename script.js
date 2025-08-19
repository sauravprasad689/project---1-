const playlist = document.getElementById("playlist");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progressBar = document.getElementById("progress");
const volumeSlider = document.getElementById("volume");

const songs = Array.from(playlist.getElementsByTagName("li"));
let currentIndex = 0;
let isPlaying = false;

const audio = new Audio(songs[currentIndex].dataset.src);
audio.volume = volumeSlider.value;

// Play / Pause
playBtn.addEventListener("click", () => {
  if (isPlaying) {
    audio.pause();
    playBtn.textContent = "▶️";
  } else {
    audio.play();
    playBtn.textContent = "⏸️";
  }
  isPlaying = !isPlaying;
});

// Next song
nextBtn.addEventListener("click", () => {
  changeSong(1);
});

// Previous song
prevBtn.addEventListener("click", () => {
  changeSong(-1);
});

// Click on playlist
songs.forEach((song, index) => {
  song.addEventListener("click", () => {
    setSong(index);
  });
});

// Progress update
audio.addEventListener("timeupdate", () => {
  const progressPercent = (audio.currentTime / audio.duration) * 100;
  progressBar.style.width = progressPercent + "%";
});

// Change volume
volumeSlider.addEventListener("input", () => {
  audio.volume = volumeSlider.value;
});

// Functions
function changeSong(direction) {
  currentIndex += direction;
  if (currentIndex < 0) currentIndex = songs.length - 1;
  if (currentIndex >= songs.length) currentIndex = 0;
  setSong(currentIndex);
}

function setSong(index) {
  songs.forEach((s) => s.classList.remove("active"));
  songs[index].classList.add("active");
  currentIndex = index;
  audio.src = songs[currentIndex].dataset.src;
  audio.play();
  playBtn.textContent = "⏸️";
  isPlaying = true;
}
