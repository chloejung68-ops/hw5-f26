const video = document.querySelector("#player1");
const slider = document.querySelector("#slider");
const volume = document.querySelector("#volume");
const muteButton = document.querySelector("#mute");
const slowDownFactor = 0.9;

video.autoplay = false;
video.loop = false;
video.preload = "metadata";

function updateVolume() {
    volume.textContent = Math.round(video.volume * 100) + "%";
}

function setVolume() {
    video.volume = slider.valueAsNumber / 100;
    updateVolume();
}

function changeSpeed(rate) {
    try {
        video.playbackRate = rate;
    } catch (error) {
        if (error.name !== "NotSupportedError") {
            throw error;
        }
    }

    console.log(video.playbackRate);
}

function skipAhead() {
    if (Number.isNaN(video.duration)) {
        video.addEventListener("loadedmetadata", () => skipAhead(), { once: true });
        return;
    }

    const nextTime = video.currentTime + 10;
    video.currentTime = nextTime > video.duration ? 0 : nextTime;
    console.log(video.currentTime);
}

document.querySelector("#play").addEventListener("click", function () {
    updateVolume();
    video.play().catch(function (error) {
        if (error.name !== "AbortError") {
            console.error("Unable to play video.", error);
        }
    });
});

document.querySelector("#pause").addEventListener("click", function () {
    video.pause();
});

document.querySelector("#slower").addEventListener("click", function () {
    changeSpeed(video.playbackRate * slowDownFactor);
});

document.querySelector("#faster").addEventListener("click", function () {
    changeSpeed(video.playbackRate / slowDownFactor);
});

document.querySelector("#skip").addEventListener("click", skipAhead);

muteButton.addEventListener("click", function () {
    video.muted = !video.muted;
    muteButton.textContent = video.muted ? "Unmute" : "Mute";
});

slider.addEventListener("input", setVolume);
slider.addEventListener("change", setVolume);

document.querySelector("#vintage").addEventListener("click", function () {
    video.classList.add("oldSchool");
});

document.querySelector("#orig").addEventListener("click", function () {
    video.classList.remove("oldSchool");
});

setVolume();
