// Shared logic for both presenter.html and projector.html
// Sync via BroadcastChannel — works across tabs/windows on the same browser, same origin.

const CHANNEL_NAME = "atlas-presentation-sync";
const channel = new BroadcastChannel(CHANNEL_NAME);

let currentIndex = 0;
const total = SLIDES.length;

function clampIndex(i){
  return Math.max(0, Math.min(total - 1, i));
}

// timer del carosello attivo, per poterlo fermare quando si cambia slide
let carouselTimer = null;

function stopCarousel(){
  if(carouselTimer){
    clearInterval(carouselTimer);
    carouselTimer = null;
  }
}

function renderSlideInto(container, slide, opts = {}){
  stopCarousel();
  container.innerHTML = "";
  container.classList.remove("kind-title", "kind-content", "kind-image", "kind-quote", "kind-carousel", "kind-video");
  container.classList.add("kind-" + (slide.kind || "content"));

  if(slide.title){
    const t = document.createElement("div");
    t.className = "s-title";
    t.innerHTML = slide.title + (slide.kind === "title" && slide.body ? "" : "");
    if(slide.kind === "title" && slide.body){
      // body used as subtitle line for title slides
      t.innerHTML = slide.title;
      container.appendChild(t);
      const sub = document.createElement("div");
      sub.className = "s-body";
      sub.innerHTML = slide.body;
      container.appendChild(sub);
      return;
    }
    container.appendChild(t);
  }

  if(slide.kind === "carousel" && Array.isArray(slide.images) && slide.images.length){
    const wrap = document.createElement("div");
    wrap.className = "carousel-wrap";
    const imgEl = document.createElement("img");
    imgEl.className = "s-image carousel-image";
    let idx = 0;
    imgEl.src = slide.images[0];
    wrap.appendChild(imgEl);
    container.appendChild(wrap);

    const intervalMs = (slide.carouselInterval || 4) * 1000;
    if(slide.images.length > 1){
      carouselTimer = setInterval(() => {
        idx = (idx + 1) % slide.images.length;
        imgEl.style.opacity = "0";
        setTimeout(() => {
          imgEl.src = slide.images[idx];
          imgEl.style.opacity = "1";
        }, 250);
      }, intervalMs);
    }
  } else if(slide.kind === "video" && slide.video){
    const video = document.createElement("video");
    video.className = "s-video";
    video.src = slide.video;
    video.controls = true;
    video.autoplay = !!slide.autoplay;
    container.appendChild(video);
  } else if(slide.image){
    const img = document.createElement("img");
    img.className = "s-image";
    img.src = slide.image;
    img.alt = slide.title || "";
    container.appendChild(img);
  }

  if(slide.body && slide.kind !== "title"){
    const b = document.createElement("div");
    b.className = "s-body";
    b.innerHTML = slide.body;
    container.appendChild(b);
  }
}

function broadcastGoto(index){
  channel.postMessage({ type: "GOTO", index });
}

function requestSync(){
  channel.postMessage({ type: "SYNC_REQUEST" });
}

function goto(index, { broadcast = true } = {}){
  currentIndex = clampIndex(index);
  if(broadcast) broadcastGoto(currentIndex);
  if(typeof onSlideChange === "function") onSlideChange(currentIndex);
}

function next(){ goto(currentIndex + 1); }
function prev(){ goto(currentIndex - 1); }
