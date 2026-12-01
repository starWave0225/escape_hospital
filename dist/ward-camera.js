"use strict";

const wardCameraMedia = new URL("assets/evidence/", document.currentScript.src);
const wardCameraDialogue = [
  { start: 13, end: 17, text: "哥，你以前总说，我这辈子不愁吃穿。" },
  { start: 17, end: 22, text: "可是你有没有想过，这些是我想要的吗？" },
  { start: 22, end: 29, text: "我努力了一辈子，所有人都觉得，那是因为我有个好哥哥。" },
  { start: 29, end: 33, text: "只有你不在了，我才有机会展示我自己的能力，我才能从你的阴影里出来。" },
];
const wardCameraVisits = [[0, "05 月 28 日"], [5, "06 月 09 日"], [10, "06 月 18 日"]];

function renderWardCamera(container) {
  const frame = document.createElement("section");
  frame.className = "ward-camera";
  frame.setAttribute("aria-label", "303 观察室监控回放");
  frame.innerHTML = `
    <figure class="ward-camera-screen">
      <figcaption><span>通道 03 · 303 观察室</span><span>静音回放</span></figcaption>
      <video controls playsinline preload="metadata" aria-label="303 观察室黑白监控"></video>
      <div class="ward-camera-visits" role="group" aria-label="来访日期"></div>
    </figure>
    <section class="ward-camera-dialogue" aria-label="对白">
      <h3>对白 <span>林博览</span></h3>
      <ol></ol>
    </section>`;
  const video = frame.querySelector("video");
  video.src = new URL("ward-303-visits.mp4", wardCameraMedia).href;
  video.poster = new URL("ward-303-visits-poster.jpg", wardCameraMedia).href;
  const visits = frame.querySelector(".ward-camera-visits");
  for (const [start, date] of wardCameraVisits) {
    const seek = document.createElement("button");
    seek.type = "button";
    seek.textContent = date;
    seek.addEventListener("click", () => { video.currentTime = start; });
    visits.append(seek);
  }
  const list = frame.querySelector("ol");
  const entries = wardCameraDialogue.map(({ start, end, text }) => {
    const row = document.createElement("li");
    const seek = document.createElement("button");
    seek.type = "button";
    seek.textContent = "00:" + String(start).padStart(2, "0");
    seek.setAttribute("aria-label", "跳到 " + seek.textContent);
    seek.addEventListener("click", () => {
      video.currentTime = start;
      syncDialogue();
    });
    const line = document.createElement("p");
    line.textContent = text;
    row.append(seek, line);
    list.append(row);
    return { start, end, row, seek };
  });

  function syncDialogue() {
    for (const { start, end, row, seek } of entries) {
      const active = video.currentTime >= start && video.currentTime < end;
      row.toggleAttribute("data-current", active);
      if (active) seek.setAttribute("aria-current", "true");
      else seek.removeAttribute("aria-current");
    }
  }

  video.addEventListener("timeupdate", syncDialogue);
  video.addEventListener("seeked", syncDialogue);
  container.append(frame);
}

const wardCameraPreview = document.querySelector("[data-ward-camera-preview]");
if (wardCameraPreview) renderWardCamera(wardCameraPreview);
