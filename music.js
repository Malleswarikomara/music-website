// Telugu Movie Songs Array
// const songs = [
//     {
//         title: "Srivalli",
//         artist: "Pushpa",
//         src: "songs/srivalli.mp3"
//     },
//     {
//         title: "Butta Bomma",
//         artist: "Ala Vaikunthapurramuloo",
//         src: "songs/butta_bomma.mp3"
//     },
//     {
//         title: "Samajavaragamana",
//         artist: "Ala Vaikunthapurramuloo",
//         src: "songs/samajavaragamana.mp3"
//     }
// ];
// Telugu Movie Songs (online URLs)
const songs = [
    {
        title: "Srivalli",
        artist: "Pushpa",
        src: "https://www.example.com/srivalli.mp3"
    },
    {
        title: "Butta Bomma",
        artist: "Ala Vaikunthapurramuloo",
        src: "https://www.example.com/butta_bomma.mp3"
    },
    {
        title: "Samajavaragamana",
        artist: "Ala Vaikunthapurramuloo",
        src: "https://www.example.com/samajavaragamana.mp3"
    }
];


let currentSongIndex = 0;
const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const volume = document.getElementById("volume");
const playlistEl = document.getElementById("playlist");

let isPlaying = false;
let autoplay = true;

// Load playlist
function loadPlaylist() {
    playlistEl.innerHTML = "";
    songs.forEach((song, index) => {
        const li = document.createElement("li");
        li.textContent = song.title + " - " + song.artist;
        li.addEventListener("click", () => {
            currentSongIndex = index;
            loadSong();
            playSong();
        });
        playlistEl.appendChild(li);
    });
}

// Load song
function loadSong() {
    const song = songs[currentSongIndex];
    audio.src = song.src;
    title.textContent = song.title;
    artist.textContent = song.artist;

    document.querySelectorAll("#playlist li").forEach((li, idx) => {
        li.classList.toggle("active", idx === currentSongIndex);
    });
}

// Play & Pause
function playSong() {
    audio.play();
    isPlaying = true;
    playBtn.textContent = "⏸️";
}

function pauseSong() {
    audio.pause();
    isPlaying = false;
    playBtn.textContent = "▶️";
}

playBtn.addEventListener("click", () => {
    isPlaying ? pauseSong() : playSong();
});

// Next & Previous
function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    loadSong();
    playSong();
}

function prevSong() {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    loadSong();
    playSong();
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

// Progress Bar
audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
        const progressPercent = (audio.currentTime / audio.duration) * 100;
        progress.value = progressPercent;

        let minutes = Math.floor(audio.currentTime / 60);
        let seconds = Math.floor(audio.currentTime % 60);
        if (seconds < 10) seconds = "0" + seconds;
        currentTimeEl.textContent = `${minutes}:${seconds}`;

        let durMinutes = Math.floor(audio.duration / 60);
        let durSeconds = Math.floor(audio.duration % 60);
        if (durSeconds < 10) durSeconds = "0" + durSeconds;
        durationEl.textContent = `${durMinutes}:${durSeconds}`;
    }
});

progress.addEventListener("input", () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});

// Volume
volume.addEventListener("input", () => {
    audio.volume = volume.value;
});

// Autoplay next song
audio.addEventListener("ended", () => {
    if (autoplay) nextSong();
});

// Initialize
loadPlaylist();
loadSong();
