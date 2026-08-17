let player;

let isPlaying = false;

let duration = 0;


/*
    Rema - Calm Down
    Official YouTube video
*/
const VIDEO_ID = "CQLsdm1ZYAw";


/* ==========================================
   YOUTUBE API
========================================== */

function onYouTubeIframeAPIReady() {

    player = new YT.Player("youtube-player", {

        height: "1",

        width: "1",

        videoId: VIDEO_ID,

        playerVars: {

            autoplay: 0,

            controls: 0,

            disablekb: 1,

            rel: 0,

            modestbranding: 1

        },

        events: {

            onReady: onPlayerReady,

            onStateChange: onPlayerStateChange

        }

    });

}


/* ==========================================
   PLAYER READY
========================================== */

function onPlayerReady(event) {

    duration = player.getDuration();

    document.getElementById("duration").textContent =
        formatTime(duration);

    player.setVolume(80);

}


/* ==========================================
   STATE CHANGE
========================================== */

function onPlayerStateChange(event) {

    const status =
        document.getElementById("status");

    const playButton =
        document.getElementById("play");

    const musicPlayer =
        document.querySelector(".player");


    if (event.data === YT.PlayerState.PLAYING) {

        isPlaying = true;

        playButton.textContent = "⏸";

        status.textContent = "Playing";

        musicPlayer.classList.add("playing");

        updateProgress();

    }


    else if (
        event.data === YT.PlayerState.PAUSED
    ) {

        isPlaying = false;

        playButton.textContent = "▶";

        status.textContent = "Paused";

        musicPlayer.classList.remove("playing");

    }


    else if (
        event.data === YT.PlayerState.ENDED
    ) {

        isPlaying = false;

        playButton.textContent = "▶";

        status.textContent = "Song ended";

        musicPlayer.classList.remove("playing");

        document.getElementById("progress").style.width =
            "0%";

    }

}


/* ==========================================
   PLAY / PAUSE
========================================== */

document
    .getElementById("play")
    .addEventListener("click", () => {

        if (!player) return;


        if (isPlaying) {

            player.pauseVideo();

        } else {

            player.playVideo();

        }

    });


/* ==========================================
   PROGRESS
========================================== */

function updateProgress() {

    if (!player || !isPlaying) return;


    const current =
        player.getCurrentTime();

    duration =
        player.getDuration();


    if (duration > 0) {

        const percentage =
            (current / duration) * 100;

        document.getElementById("progress")
            .style.width = percentage + "%";

    }


    document.getElementById("currentTime")
        .textContent = formatTime(current);


    document.getElementById("duration")
        .textContent = formatTime(duration);


    requestAnimationFrame(updateProgress);

}


/* ==========================================
   SEEK
========================================== */

document
    .getElementById("progressBar")
    .addEventListener("click", (event) => {

        if (!player) return;


        const bar =
            document.getElementById("progressBar");


        const width =
            bar.clientWidth;


        const clickPosition =
            event.offsetX;


        const percentage =
            clickPosition / width;


        const newTime =
            percentage * player.getDuration();


        player.seekTo(newTime, true);

    });


/* ==========================================
   VOLUME
========================================== */

document
    .getElementById("volume")
    .addEventListener("input", (event) => {

        if (!player) return;

        player.setVolume(event.target.value);

    });


/* ==========================================
   BACKWARD 10 SECONDS
========================================== */

document
    .getElementById("backward")
    .addEventListener("click", () => {

        if (!player) return;

        const current =
            player.getCurrentTime();

        player.seekTo(
            Math.max(0, current - 10),
            true
        );

    });


/* ==========================================
   FORWARD 10 SECONDS
========================================== */

document
    .getElementById("forward")
    .addEventListener("click", () => {

        if (!player) return;

        const current =
            player.getCurrentTime();

        player.seekTo(
            current + 10,
            true
        );

    });


/* ==========================================
   FORMAT TIME
========================================== */

function formatTime(seconds) {

    if (!seconds || isNaN(seconds)) {

        return "0:00";

    }


    const minutes =
        Math.floor(seconds / 60);


    const remainingSeconds =
        Math.floor(seconds % 60);


    return (
        minutes +
        ":" +
        remainingSeconds
            .toString()
            .padStart(2, "0")
    );

}