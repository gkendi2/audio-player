const audio = document.getElementById("audio");
const volume = document.getElementById("volume");
const timeDisplay = document.getElementById("time");
const progress = document.getElementById("progress");

function playAudio() {
    audio.play();
}

function pauseAudio() {
    audio.pause();
}

function muteAudio() {
    audio.muted = !audio.muted;
}

volume.addEventListener("input", function () {
    audio.volume = this.value;
});

audio.addEventListener("loadedmetadata", function () {
    progress.max = audio.duration;
});

audio.addEventListener("timeupdate", function () {
    progress.value = audio.currentTime;

    let minutes = Math.floor(audio.currentTime / 60);
    let seconds = Math.floor(audio.currentTime % 60);

    timeDisplay.textContent =
        `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
});

progress.addEventListener("input", function () {
    audio.currentTime = this.value;
});

function skipForward() {
    audio.currentTime += 5;
}

function skipBackward() {
    audio.currentTime -= 5;
}

function toggleLoop() {
    audio.loop = !audio.loop;
}

function changeSpeed(value) {
    audio.playbackRate = value;
}