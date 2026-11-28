const musicPrompt = document.getElementById("musicPrompt");
let birthdaySong = null;

if (window.parent !== window) {
  birthdaySong = window.parent.document.getElementById("birthdaySong");
}

if (!birthdaySong) {
  birthdaySong = document.getElementById("birthdaySong");
}

if (!birthdaySong) {
  birthdaySong = document.createElement("audio");
  birthdaySong.id = "birthdaySong";
  birthdaySong.src = "images/38-Michael-Riepen-Happy-Birthday(chosic.com).mp3";
  birthdaySong.hidden = true;
  document.body.appendChild(birthdaySong);
}

birthdaySong.loop = true;
birthdaySong.preload = "auto";

let playbackAttempt = null;
let gestureAttempt = null;

function playBirthdaySong(fromUserGesture = false) {
  if (!birthdaySong.paused) {
    if (musicPrompt) musicPrompt.hidden = true;
    return Promise.resolve(true);
  }
  if (playbackAttempt && !fromUserGesture) return playbackAttempt;

  const attempt = birthdaySong.play().then(() => {
    if (musicPrompt) musicPrompt.hidden = true;
    return true;
  }).catch(error => {
    if (error.name !== "NotAllowedError") {
      console.error("Could not play the birthday song.", error);
    }
    if (birthdaySong.paused && musicPrompt) musicPrompt.hidden = false;
    return false;
  });

  playbackAttempt = attempt;
  attempt.then(() => {
    if (playbackAttempt === attempt) playbackAttempt = null;
  });
  return attempt;
}

function startSongFromGesture() {
  if (gestureAttempt) return;

  gestureAttempt = playBirthdaySong(true).then(playing => {
    if (!playing) return;
    document.removeEventListener("pointerdown", startSongFromGesture, true);
    document.removeEventListener("keydown", startSongFromGesture, true);
    document.removeEventListener("click", startSongFromGesture, true);
  }).finally(() => {
    gestureAttempt = null;
  });
}

birthdaySong.addEventListener("playing", () => {
  if (musicPrompt) musicPrompt.hidden = true;
});

document.addEventListener("pointerdown", startSongFromGesture, true);
document.addEventListener("keydown", startSongFromGesture, true);
document.addEventListener("click", startSongFromGesture, true);

window.birthdayMusic = {
  audio: birthdaySong,
  play: () => playBirthdaySong(),
  isPlaying: () => !birthdaySong.paused
};

playBirthdaySong();
