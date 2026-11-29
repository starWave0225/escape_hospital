"use strict";

const archiveSessionKey = "escape-hospital-archive-session-v2";
let archiveSessionOpen = false;
let archiveAltarDialog;
let archiveAltarSeen = false;
try { archiveSessionOpen = sessionStorage.getItem(archiveSessionKey) === "open"; } catch {}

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
  archiveSessionOpen = open;
  if (!open) archiveAltarSeen = false;
  try {
    if (open) sessionStorage.setItem(archiveSessionKey, "open");
    else sessionStorage.removeItem(archiveSessionKey);
  } catch {}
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

function renderArchiveLogin(container, destination) {
  const page = node("div", "", "archive-login");
  const form = node("form", "", "archive-login-form");
  form.autocomplete = "off";
  const heading = node("h1", "个人档案登录");
  heading.tabIndex = -1;
  const username = loginCredential("archive-login-user", "用户名");
  const password = loginCredential("archive-login-password", "密码", "password");
  const credentials = node("div", "", "archive-login-credentials");
  credentials.append(username.field, password.field);
  form.append(heading, node("p", "旧档案系统 · 只读副本", "archive-login-status"), credentials);

  const consent = node("div", "", "archive-login-consent");
  const readOnly = node("input");
  readOnly.type = "checkbox";
  readOnly.id = "archive-accept-readonly";
  readOnly.required = true;
  const label = node("label", "我已阅读");
  label.htmlFor = readOnly.id;
  const explain = button("只读访问说明");
  explain.className = "archive-login-help";
  explain.setAttribute("aria-controls", "archive-login-notice");
  explain.setAttribute("aria-expanded", "false");
  const notice = node("div", "", "archive-login-notice");
  notice.append(node("p", "用户名仍使用集团旧通讯录的归档短号。密码规则请查随副本留下的抄录。"),
    tabLink("回看日记末页", "diary/bolan", "archive-login-help"));
  notice.id = "archive-login-notice";
  notice.hidden = true;
  explain.addEventListener("click", () => {
    notice.hidden = !notice.hidden;
    explain.setAttribute("aria-expanded", String(!notice.hidden));
  });
  consent.append(readOnly, label, explain);

  const enter = button("登录档案", "submit");
  enter.className = "archive-login-enter";
  const feedback = node("p", "", "archive-login-feedback");
  feedback.setAttribute("role", "status");
  form.append(consent, notice, enter, feedback);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const archivePassword = ruchuProjectCode.replaceAll("-", "").toLowerCase() + "-0513";
    if (credentialValue(username.input) !== "lb017" || credentialValue(password.input) !== archivePassword) {
      feedback.textContent = "用户名或密码不正确。请核对旧档案的登录凭据。";
      password.input.focus();
      password.input.select();
      return;
    }
    setArchiveSession(true);
    archiveAccessed = true;
    save();
    if (destination.split("?")[0] === "archive") openArchiveAltar(true);
    goBrowser("#" + destination);
  });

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
