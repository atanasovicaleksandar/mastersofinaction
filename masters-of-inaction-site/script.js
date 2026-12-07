const audioInput = document.querySelector("#audio-files");
const audioList = document.querySelector("#audio-list");
const videoInput = document.querySelector("#youtube-url");
const videoList = document.querySelector("#video-list");

document.querySelector("#year").textContent = new Date().getFullYear();

audioInput.addEventListener("change", () => {
  const files = [...audioInput.files].filter(file => file.type.startsWith("audio/"));
  if (!files.length) return;
  audioList.querySelector(".empty-state")?.remove();

  files.forEach(file => {
    const url = URL.createObjectURL(file);
    const row = document.createElement("div");
    row.className = "track";

    const name = document.createElement("span");
    name.className = "track-name";
    name.textContent = file.name;

    const player = document.createElement("audio");
    player.controls = true;
    player.preload = "metadata";
    player.src = url;

    row.append(name, player);
    audioList.append(row);
  });
  audioInput.value = "";
});

function getYouTubeId(value) {
  try {
    const url = new URL(value);
    if (url.hostname === "youtu.be") return url.pathname.slice(1).split("/")[0];
    if (["youtube.com", "www.youtube.com", "m.youtube.com"].includes(url.hostname)) {
      if (url.pathname === "/watch") return url.searchParams.get("v");
      if (url.pathname.startsWith("/embed/") || url.pathname.startsWith("/shorts/")) {
        return url.pathname.split("/")[2];
      }
    }
  } catch (_) {}
  return null;
}

document.querySelector("#add-video").addEventListener("click", () => {
  const id = getYouTubeId(videoInput.value.trim());
  if (!id || !/^[\w-]{11}$/.test(id)) {
    videoInput.setCustomValidity("Please enter a valid YouTube video URL.");
    videoInput.reportValidity();
    return;
  }
  videoInput.setCustomValidity("");

  const frame = document.createElement("iframe");
  frame.className = "video-frame";
  frame.src = `https://www.youtube-nocookie.com/embed/${id}`;
  frame.title = "YouTube video";
  frame.loading = "lazy";
  frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  frame.allowFullscreen = true;
  videoList.prepend(frame);
  videoInput.value = "";
});
