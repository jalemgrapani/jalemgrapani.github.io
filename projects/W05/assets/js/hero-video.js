// Functions
function onPlayerReady(event) {
  event.target.mute();
  event.target.playVideo();
}

function onPlayerStateChange(event) {
  const frame = event.target.getIframe();
  const state = event.data;

  frame.classList.toggle("is-ready", state === YT.PlayerState.PLAYING);

  if (state === YT.PlayerState.ENDED) {
    event.target.seekTo(0);
  }

  if (
    state === YT.PlayerState.ENDED ||
    state === YT.PlayerState.PAUSED ||
    state === YT.PlayerState.CUED
  ) {
    event.target.playVideo();
  }
}

// API
function onYouTubeIframeAPIReady() {
  new YT.Player(document.querySelector(".hero-video"), {
    events: {
      onReady: onPlayerReady,
      onStateChange: onPlayerStateChange,
    },
  });
}