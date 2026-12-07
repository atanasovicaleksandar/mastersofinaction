

document.querySelector("#year").textContent = new Date().getFullYear();

// LOAD DEMOS
async function loadDemos() {
  const audioList = document.querySelector("#audio-list");

  try {
    const response = await fetch("content/demos.json");

    if (!response.ok) {
      throw new Error("Could not load demos.json");
    }

    const demos = await response.json();

    audioList.innerHTML = "";

    if (demos.length === 0) {
      audioList.innerHTML = '<p class="empty-state">No demos available.</p>';
      return;
    }

    demos.forEach(demo => {
      const track = document.createElement("div");
      track.className = "track";

      const title = document.createElement("span");
      title.className = "track-name";
      title.textContent = demo.title;

      const player = document.createElement("audio");
      player.controls = true;
      player.preload = "none";
      player.src = demo.file;

      track.append(title, player);
      audioList.appendChild(track);
    });

  } catch (error) {
    console.error(error);
    audioList.innerHTML =
      '<p class="empty-state">Could not load demos.</p>';
  }
}


// LOAD YOUTUBE VIDEOS
async function loadVideos() {
  const videoList = document.querySelector("#video-list");

  try {
    const response = await fetch("content/videos.json");

    if (!response.ok) {
      throw new Error("Could not load videos.json");
    }

    const videos = await response.json();

    videoList.innerHTML = "";

    if (videos.length === 0) {
      videoList.innerHTML =
        '<p class="empty-state">No archive entries yet.</p>';
      return;
    }

    videos.forEach(video => {
      const container = document.createElement("div");
      container.className = "video-entry";

      const title = document.createElement("h3");
      title.textContent = video.title;

      const frame = document.createElement("iframe");
      frame.className = "video-frame";
      frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.youtubeId)}`;
      frame.title = video.title;
      frame.loading = "lazy";
      frame.allowFullscreen = true;
      frame.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

      container.append(title, frame);
      videoList.appendChild(container);
    });

  } catch (error) {
    console.error(error);
    videoList.innerHTML =
      '<p class="empty-state">Could not load archive.</p>';
  }
}


// INITIALISE
loadDemos();
loadVideos();
