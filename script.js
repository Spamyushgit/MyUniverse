// ================= PERSONALISE YOUR WEBSITE HERE =================
// All photos, captions, names and music settings are changed in this file.
// Nothing on the live website lets visitors edit the content.

const CONFIG = {
  names: "Tanisha & Ayush",

  memories: [
    { image: "images/photo1.jpeg", title: "Our favourite day", caption: "A little moment I want to keep forever." },
    { image: "images/photo2.jpeg", title: "That smile", caption: "My favourite view, always." },
    { image: "images/photo3.jpeg", title: "Just us", caption: "The ordinary feels magical with you." }
  ],

  polaroids: [
    { image: "images/polaroid1.jpeg", caption: "My favourite smile ♡" },
    { image: "images/polaroid2.jpeg", caption: "A little moment with you." },
    { image: "images/polaroid3.jpeg", caption: "Our happiest day." },
    { image: "images/polaroid4.jpeg", caption: "You make everything beautiful." },
    { image: "images/polaroid5.jpeg", caption: "One for the memories." },
    { image: "images/polaroid6.jpeg", caption: "My favourite person." },
    { image: "images/polaroid7.jpeg", caption: "Just us, always." },
    { image: "images/polaroid8.jpeg", caption: "A day worth remembering." },
    { image: "images/polaroid9.jpeg", caption: "My little sunshine." },
    { image: "images/polaroid10.jpeg", caption: "And a thousand more moments ♡" }
  ],

  // Separate background music for the entire website.
  // Put your audio file inside the music folder.
  backgroundMusic: {
    file: "music/background-song.mp3",
    volume: 0.35,
    autoplay: true
  },

  // YouTube song played separately in the cassette player.
  music: {
    youtubeUrl: "https://www.youtube.com/watch?v=-YlmnPh-6rE",
    startSeconds: 68,
    endSeconds: 105,
    title: "Our favourite song"
  },

  letter: `If I could bottle up a feeling and keep it forever, it would be the happiness tucked inside our smallest moments.

You make ordinary days feel a little enchanted. Like finding a secret passage at Hogwarts, like the first bite of our favourite pizza, like seeing lilies bloom when I least expect them.

Thank you for being part of my story. If I could choose again, I'd still save a page for you.

With all my love,`,

  signOff: "Yours, always ♡"
};

// ==================================================================

// Website content
const $ = id => document.getElementById(id);

$("recordNames").textContent = CONFIG.names;
$("songTitle").textContent = CONFIG.music.title;
$("letterText").textContent = CONFIG.letter;
$("signature").textContent = CONFIG.signOff;

// ================= BACKGROUND MUSIC =================

const backgroundMusic = new Audio(CONFIG.backgroundMusic.file);

backgroundMusic.loop = true;
backgroundMusic.volume = Math.max(
  0,
  Math.min(1, Number(CONFIG.backgroundMusic.volume) || 0.35)
);

let backgroundMusicStarted = false;
let backgroundMusicMuted = false;
let backgroundMusicPausedByUser = false;

function startBackgroundMusic() {
  if (backgroundMusicPausedByUser || backgroundMusicMuted) return;

  backgroundMusic.play()
    .then(() => {
      backgroundMusicStarted = true;
      updateSoundButton();
    })
    .catch(() => {
      // Browsers may block autoplay until the visitor interacts.
      updateSoundButton();
    });
}

function pauseBackgroundMusic() {
  backgroundMusic.pause();
  updateSoundButton();
}

function updateSoundButton() {
  const soundButton = $("soundToggle");
  if (!soundButton) return;

  soundButton.textContent =
    backgroundMusicMuted || backgroundMusic.paused
      ? "♫"
      : "♪";
}

// Attempt autoplay when the website loads.
if (CONFIG.backgroundMusic.autoplay) {
  startBackgroundMusic();
}

// If autoplay is blocked, start music after the first visitor interaction.
function startMusicAfterInteraction() {
  if (
    !backgroundMusicStarted &&
    !backgroundMusicPausedByUser &&
    !backgroundMusicMuted
  ) {
    startBackgroundMusic();
  }
}

["click", "keydown", "touchstart"].forEach(eventName => {
  document.addEventListener(eventName, startMusicAfterInteraction, {
    once: true
  });
});

// Top-right sound button controls background music.
$("soundToggle").addEventListener("click", event => {
  event.stopPropagation();

  if (backgroundMusic.paused || backgroundMusicMuted) {
    backgroundMusicPausedByUser = false;
    backgroundMusicMuted = false;
    startBackgroundMusic();
  } else {
    backgroundMusicPausedByUser = true;
    pauseBackgroundMusic();
  }

  updateSoundButton();
});

// ================= SCREEN NAVIGATION =================

const screens = [...document.querySelectorAll(".screen")];
const opened = new Set();

let player = null;
let playerReady = false;
let loopTimer = null;
let pendingPlay = false;
let currentPhoto = 0;

function showScreen(id) {
  screens.forEach(screen => {
    screen.classList.toggle("active", screen.id === id);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });

  if (["memories", "song", "letter"].includes(id)) {
    opened.add(id);
  }

  updateProgress();
}

function updateProgress() {
  const count = ["memories", "song", "letter"]
    .filter(item => opened.has(item)).length;

  $("openedCount").textContent = `${count} of 3 opened`;
  $("finalUnlock").classList.toggle("visible", count === 3);
}

$("startBtn").addEventListener("click", () => {
  showScreen("surprises");
});

$("homeBtn").addEventListener("click", () => {
  showScreen("welcome");
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    if (button.dataset.go === "final" && opened.size < 3) return;
    showScreen(button.dataset.go);
  });
});

document.querySelectorAll("[data-back]").forEach(button => {
  button.addEventListener("click", () => showScreen("surprises"));
});

updateProgress();

// ================= MEMORY GALLERY =================

function renderMemories() {
  const grid = $("memoryGrid");
  grid.innerHTML = "";

  CONFIG.memories.forEach((memory, index) => {
    const card = document.createElement("button");

    card.className = "memory-card";
    card.type = "button";

    card.style.setProperty(
      "--tilt",
      `${(index % 2 ? 1 : -1) * (1 + (index % 3))}deg`
    );

    const img = document.createElement("img");
    img.src = memory.image;
    img.alt = memory.title || "Our memory";

    const placeholder = document.createElement("div");
    placeholder.className = "empty-photo";
    placeholder.textContent = "✿ ♡";
    placeholder.style.display = "none";

    img.onerror = () => {
      img.style.display = "none";
      placeholder.style.display = "grid";
    };

    const title = document.createElement("h3");
    title.textContent = memory.title || "A little memory";

    const caption = document.createElement("p");
    caption.textContent = memory.caption || "";

    card.append(img, placeholder, title, caption);

    card.addEventListener("click", () => {
      $("modalPhoto").src = memory.image;
      $("modalTitle").textContent = memory.title || "";
      $("modalCaption").textContent = memory.caption || "";
      $("photoModal").classList.add("open");
    });

    grid.appendChild(card);
  });
}

renderMemories();

// Photo modal
function closePhotoModal() {
  $("photoModal").classList.remove("open");
}

$("closePhoto").addEventListener("click", closePhotoModal);

$("photoModal").addEventListener("click", event => {
  if (event.target === $("photoModal")) {
    closePhotoModal();
  }
});

// ================= YOUTUBE CASSETTE PLAYER =================

function getVideoId(link) {
  try {
    const url = new URL(link);

    if (url.hostname.includes("youtu.be")) {
      return url.pathname.slice(1).split("/")[0];
    }

    if (url.searchParams.get("v")) {
      return url.searchParams.get("v");
    }

    const match = url.pathname.match(/\/(?:embed|shorts)\/([^/?]+)/);

    return match ? match[1] : "";
  } catch {
    return "";
  }
}

function loadYouTubeAPI() {
  if (window.YT && window.YT.Player) {
    createPlayer();
    return;
  }

  if (!document.getElementById("youtube-api")) {
    const script = document.createElement("script");

    script.id = "youtube-api";
    script.src = "https://www.youtube.com/iframe_api";

    document.head.appendChild(script);
  }
}

window.onYouTubeIframeAPIReady = createPlayer;

function createPlayer() {
  if (player) return;

  const videoId = getVideoId(CONFIG.music.youtubeUrl);

  if (!videoId) {
    $("musicStatus").textContent = "Our song will appear here soon. ♡";
    return;
  }

  player = new YT.Player("youtubePlayer", {
    height: "100%",
    width: "100%",
    videoId,

    playerVars: {
      playsinline: 1,
      rel: 0,
      controls: 1,
      start: Math.floor(CONFIG.music.startSeconds)
    },

    events: {
      onReady: () => {
        playerReady = true;

        if (pendingPlay) {
          beginPlayback();
        }
      },

      onStateChange: event => {
        if (event.data === YT.PlayerState.PLAYING) {
          $("playerPlaceholder").style.display = "none";

          // Stop background music while the cassette song plays.
          pauseBackgroundMusic();
        }

        if (event.data === YT.PlayerState.PAUSED ||
            event.data === YT.PlayerState.ENDED) {
          // Resume background music when the cassette song stops.
          startBackgroundMusic();
        }
      },

      onError: () => {
        $("musicStatus").textContent =
          "This YouTube video does not allow embedding. Try another video.";
      }
    }
  });
}

function beginPlayback() {
  if (!player || !playerReady) return;

  pendingPlay = false;

  const start = Number(CONFIG.music.startSeconds);
  const end = Number(CONFIG.music.endSeconds);

  if (
    !Number.isFinite(start) ||
    !Number.isFinite(end) ||
    start < 0 ||
    end <= start
  ) {
    $("musicStatus").textContent =
      "Please check the music timestamps in script.js.";
    return;
  }

  pauseBackgroundMusic();

  player.seekTo(start, true);
  player.playVideo();

  clearInterval(loopTimer);

  loopTimer = setInterval(() => {
    if (
      player &&
      player.getPlayerState() === YT.PlayerState.PLAYING &&
      player.getCurrentTime() >= end - 0.25
    ) {
      player.seekTo(start, true);
    }
  }, 250);

  $("musicStatus").textContent =
    "Playing our favourite part on repeat. ♡";
}

$("playSong").addEventListener("click", () => {
  if (!getVideoId(CONFIG.music.youtubeUrl)) {
    $("musicStatus").textContent =
      "Add your YouTube link in the music section at the top of script.js.";
    return;
  }

  pendingPlay = true;
  $("musicStatus").textContent = "Getting our song ready…";

  loadYouTubeAPI();

  if (playerReady) {
    beginPlayback();
  }
});

$("pauseSong").addEventListener("click", () => {
  if (player) {
    player.pauseVideo();
  }

  clearInterval(loopTimer);

  $("musicStatus").textContent = "Paused for a little moment. ♡";

  startBackgroundMusic();
});

// ================= LETTER REVEAL =================

$("openLetter").addEventListener("click", () => {
  $("openLetter").classList.add("opened");
  $("letterPaper").classList.add("show");

  $("letterPaper").scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
});

// ================= FINAL POLAROID CAMERA =================

function showPolaroid(index) {
  const photos = CONFIG.polaroids.filter(
    photo => photo.image && photo.image.trim()
  );

  if (!photos.length) {
    $("polaroidImage").style.display = "none";

    $("polaroidCaption").textContent =
      "Add your polaroid photos in CONFIG.polaroids in script.js. ♡";

    $("polaroidCount").textContent = "♡";
    return;
  }

  currentPhoto = (index + photos.length) % photos.length;

  const photo = photos[currentPhoto];

  $("polaroidImage").src = photo.image;
  $("polaroidImage").style.display = "block";

  $("polaroidCaption").textContent =
    photo.caption || "A moment with you ♡";

  $("polaroidCount").textContent =
    `${String(currentPhoto + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`;

  $("polaroidImage").onerror = () => {
    $("polaroidCaption").textContent =
      `Couldn't find ${photo.image} — check the filename in script.js.`;
  };
}

$("nextPolaroid").addEventListener("click", () => {
  showPolaroid(currentPhoto + 1);

  $("polaroid").classList.remove("snap");

  void $("polaroid").offsetWidth;

  $("polaroid").classList.add("snap");
});

showPolaroid(0);

// ================= TOAST MESSAGE =================

let toastTimer;

function toast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    $("toast").classList.remove("show");
  }, 2300);
}