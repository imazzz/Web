
const frames = document.getElementById("frames");
const address = document.getElementById("address");
const status = document.getElementById("status");

let historyList = [];
let historyIndex = -1;

function resolveAddress(value) {
  const text = value.trim();

  if (!text) return null;

  if (/^https?:\/\//i.test(text)) {
    return text;
  }

  if (/^[\w-]+\.[a-z]{2,}/i.test(text) &&
      !text.includes(" ")) {
    return "https://" + text;
  }

  return "https://www.google.com/search?q=" +
    encodeURIComponent(text);
}

function openSite(value, saveHistory = true) {
  const url = resolveAddress(value);
  if (!url) return;

  if (!["https:", "http:"].includes(new URL(url).protocol)) {
    return;
  }

  const frame = document.createElement("iframe");
  frame.className = "frame";
  frame.title = "ETA Browser";
  frame.referrerPolicy = "no-referrer";
  frame.src = url;

  frames.replaceChildren(frame);
  address.value = url;
  status.textContent = "● Cargando página...";

  frame.addEventListener("load", () => {
    status.textContent = "● Página cargada (si permite mostrarse)";
  });

  if (saveHistory) {
    historyList = historyList.slice(0, historyIndex + 1);
    historyList.push(url);
    historyIndex++;
  }
}

document.getElementById("omnibox")
  .addEventListener("submit", event => {
    event.preventDefault();
    openSite(address.value);
  });

document.querySelectorAll(".shortcuts button")
  .forEach(button => {
    button.addEventListener("click", () => {
      openSite(button.dataset.url);
    });
  });

document.getElementById("home").addEventListener("click", () => {
  location.reload();
});

document.getElementById("reload").addEventListener("click", () => {
  const frame = frames.querySelector("iframe");
  if (frame) frame.src = frame.src;
});

document.getElementById("back").addEventListener("click", () => {
  if (historyIndex > 0) {
    historyIndex--;
    openSite(historyList[historyIndex], false);
  }
});

document.getElementById("forward").addEventListener("click", () => {
  if (historyIndex < historyList.length - 1) {
    historyIndex++;
    openSite(historyList[historyIndex], false);
  }
});
