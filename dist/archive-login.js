"use strict";

let archiveSessionOpen = false;
let archiveAltarDialog;
let archiveAltarSeen = false;

const archiveSymbolRows = [
  "◈ ⊘ ◴ ☍ ⊚ ⊕ ⧉ ⌗ ⌕ ✉",
  "▣ ⌂ ▷ Ⅱ ◫ ↗ ⌕ ⊖ ◇ ⛨",
  "♥ ♡ ◆ ⊙ ⇄ ↝ ▣ ⌨ ◁ ⋈",
  "› ⎋ ⊠ ✿ ⊞ ⊟ ☼ ♔ ◉ ⊗",
  "▧ ◐ ⊞ ▤ ◆ ✥ ◍ ↺ ☑ ↗",
  "⌗ ⊹ ☉ ◔ ✣ ☷ ♙ ⛆ △ ✓",
  "◖ ϟ ∨ ∩ ◈ ⋈ ✳ × ◆ ▾",
  "↗ ⚒ ⛭ ⛶ ⌬ ♪ ♫ ☆ ★ ▥",
  "▦ ▦ ▩ ▤ ⊕ ⊖ ⏻ ◢ △ ⊙",
  "▣ ⊡ ⌐ ▮ ∩ ◀ ◀ ▷ ▷ ▧",
  "▥ ▱ ⌖ ⌑ ▰ ▣ ◨ ▣ ◇ Ⅰ",
  "Ⅲ ═ ☰ ≡ ≣ ▤ ☷ ▥ ⊞ ∎",
  "▣ ◒ ⎔ ◍ ♦ ✥ ◀ ◀ ⊣ ⊢",
  "▷ ▵ ▱ ⊕ ⊖ ▣ ⊗ ◇ ◎ ↺",
  "◀ ◉ ℹ ⊕ ◈ ⊙ ⬅ ⬆ ⬇ ➔",
  "↷ ↶ ◒ ◉ ⊘ ◇ ⊙ ◌ ◆ ⊗",
  "✈ ▦ ⤢ ⤡ ⌕ ▾ ▴ ▱ ↕ ↔",
  "▣ ▰ ⊞ ◆ ◉ ◔ ⎚ ▢ ═ ⌄",
  "◙ ⊞ ⊗ ↺ ↻ ◈ ☰ ➜ ⌾ ▤",
  "▴ ▾ ◀ ▸ ▴ ▾ ◁ ▷ ⓪ ①",
  "② ③ ④ ⑤ ⑥ ⑦ ⑧ ⑨ ⊠ ⊙",
  "✧ ✦ ✥ ☼ ◈ ⊗ ⎊ ♜ ◉ ✧",
  "☉ ◉ ✵ 〼 ◇ ※ ◇ ◒ ♢ ☉",
  "◈ ▤ 祭 ⊞ ▣ ⇢ ⇠ ◨ ◈ ⌗",
  "† ▧ ◇ ✥ ◉ ◍ ⊕ ∴ ⧉ ◉",
  "⊞ ◈ ☷ ※ 〼 ✥ ◍ ◎ ⌑ ▣",
];

function setArchiveSession(open) {
  archiveSessionOpen = open && openingProgress.companySignedIn === true && allFamilyPhotosMarked();
  if (!archiveSessionOpen) archiveAltarSeen = false;
}

function createArchiveAltarHall() {
  const hall = node("div", "", "web-altar-hall");
  const photo = node("img");
  photo.src = "assets/evidence/lin-hai-funeral-hall-v2.webp";
  photo.alt = "半开的老木门里，烛火照着白幡下的林海遗像，两旁有花圈和站在阴影里的纸人。";
  photo.width = 1672;
  photo.height = 941;
  photo.decoding = "async";
  hall.append(photo);
  return hall;
}

function closeArchiveAltar() {
  if (!archiveAltarDialog?.open) return;
  archiveAltarDialog.querySelector("audio").pause();
  archiveAltarDialog.close();
}

function openArchiveAltar(fromClick = false) {
  if (archiveAltarDialog?.open) return;
  const dialog = node("dialog", "", "archive-altar-dialog");
  dialog.setAttribute("aria-label", "林海的灵堂");
  const stage = node("div", "", "archive-altar-stage");
  stage.append(createArchiveAltarHall());

  const audio = node("audio");
  audio.src = "assets/evidence/funeral-music-v2.mp3";
  audio.autoplay = true;
  audio.loop = true;
  audio.preload = "auto";
  const controls = node("div", "", "archive-altar-controls");
  const music = button("播放丧乐");
  const fullscreen = button("全屏");
  const proceed = button("继续查看档案");
  proceed.autofocus = true;
  controls.append(music, fullscreen, proceed);
  stage.append(audio, controls);
  dialog.append(stage);

  let waitForGesture = false;
  const play = () => audio.play().catch(error => {
    if (!dialog.open || error.name === "AbortError") return;
    waitForGesture = error.name === "NotAllowedError";
    music.textContent = audio.error ? "丧乐无法播放" : "播放丧乐";
    music.disabled = Boolean(audio.error);
  });
  music.addEventListener("click", () => {
    if (audio.paused) play();
    else audio.pause();
  });
  stage.addEventListener("click", event => {
    if (waitForGesture && event.isTrusted && !event.target.closest("button")) play();
  });
  audio.addEventListener("playing", () => {
    waitForGesture = false;
    music.textContent = "暂停丧乐";
  });
  audio.addEventListener("pause", () => { music.textContent = "播放丧乐"; });

  fullscreen.hidden = !document.fullscreenEnabled || !stage.requestFullscreen;
  let enteredFullscreen = false;
  const requestFullscreen = () => {
    if (fullscreen.hidden) return;
    stage.requestFullscreen().then(() => {
      enteredFullscreen = true;
      fullscreen.hidden = true;
      if (document.fullscreenElement !== stage && archiveAltarDialog === dialog) closeArchiveAltar();
      else if (!dialog.open && document.fullscreenElement === stage) document.exitFullscreen().catch(() => {});
    }, () => { fullscreen.hidden = true; });
  };
  fullscreen.addEventListener("click", () => {
    if (waitForGesture) play();
    requestFullscreen();
  });
  const updateFullscreen = () => {
    if (enteredFullscreen && document.fullscreenElement !== stage && archiveAltarDialog === dialog) {
      closeArchiveAltar();
    }
  };
  document.addEventListener("fullscreenchange", updateFullscreen);
  proceed.addEventListener("click", closeArchiveAltar);
  dialog.addEventListener("cancel", event => {
    event.preventDefault();
    closeArchiveAltar();
  });
  dialog.addEventListener("close", () => {
    audio.pause();
    document.removeEventListener("fullscreenchange", updateFullscreen);
    if (document.fullscreenElement === stage) document.exitFullscreen().catch(() => {});
    dialog.remove();
    if (archiveAltarDialog === dialog) {
      archiveAltarDialog = undefined;
      document.querySelector(".web-altar-open")?.focus({ preventScroll: true });
    }
  });

  document.body.append(dialog);
  dialog.showModal();
  archiveAltarDialog = dialog;
  archiveAltarSeen = true;
  play();
  if (fromClick) requestFullscreen();
}

function renderArchiveLogin(container) {
  const page = node("div", "", "archive-login");
  const form = node("div", "", "archive-login-form");
  const heading = node("h1", "个人档案");
  heading.tabIndex = -1;
  const entry = archiveSessionOpen ? link("查看私人留存", "archive", "archive-login-enter")
    : openingProgress.companySignedIn ? link("返回国内业务办公室", "company/workspace", "archive-login-enter")
    : link("管理员登录", "company/admin", "archive-login-enter");
  form.append(heading, node("p", archiveSessionOpen ? "只读副本" : "暂无访问权限", "archive-login-status"), entry);

  const symbols = node("div", "", "archive-login-symbols");
  symbols.setAttribute("aria-hidden", "true");
  for (const row of archiveSymbolRows) {
    for (const glyph of row.split(" ")) {
      symbols.append(node("span", glyph));
    }
  }
  page.append(form, symbols);
  container.replaceChildren(page);
  return heading;
}
