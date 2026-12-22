(() => {
const videoPlayer = document.querySelector("#video-player");
const videoPlay = document.querySelector("#video-play");
const videoPlayNote = document.querySelector("#video-play-note");
const youtubeWatchUrl = "https://youtu.be/B_fIuysQRdc?si=4al3YbaCWoCVnl79";
const youtubeEmbedUrl = "https://www.youtube.com/embed/B_fIuysQRdc?autoplay=1&rel=0";

if (location.protocol === "file:") {
  videoPlayNote.textContent = "Opens YouTube in local preview";
}

videoPlay.addEventListener("click", () => {
  if (location.protocol === "file:") {
    window.open(youtubeWatchUrl, "_blank", "noopener,noreferrer");
    return;
  }

  const iframe = document.createElement("iframe");
  iframe.src = youtubeEmbedUrl;
  iframe.title = "SuperInk gameplay demo";
  iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  iframe.allowFullscreen = true;
  videoPlayer.replaceChildren(iframe);
});

})();
