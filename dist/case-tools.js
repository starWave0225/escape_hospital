"use strict";

function loginCredential(id, label, type = "text") {
  const field = node("label", label);
  const input = node("input");
  input.id = id;
  field.htmlFor = id;
  input.type = type;
  input.required = true;
  input.autocomplete = "off";
  input.spellcheck = false;
  input.maxLength = 40;
  field.append(input);
  return {field, input};
}

function credentialValue(input) {
  return input.value.normalize("NFKC").trim().toLowerCase();
}

function caseSearchText(value) {
  return normalizeSearch(value).replace(/^[“”‘’「」『』《》"']+|[“”‘’「」『』《》"']+$/gu, "")
    .trim().replace(/[‐‑‒–—−]/gu, "-").replace(/\s+/gu, " ");
}

function renderCaseMessages(body, messages) {
  const thread = node("ol", "", "case-chat-log");
  for (const [when, sender, message] of messages) {
    const row = node("li", "", "case-chat-line");
    row.append(node("p", when + " · " + sender, "record-origin"), node("p", message));
    thread.append(row);
  }
  body.append(thread);
}

function renderMemorialSearch(body) {
  body.append(node("p", "凭家属随卡提供的档案编号及分享口令，查阅旧版纪念页。档案建立人可以请校务处转交旧卡。"));
  const form = node("form", "", "case-message-form");
  const entry = node("input");
  entry.id = "memorial-entry";
  entry.required = true;
  entry.maxLength = 35;
  const phrase = node("input");
  phrase.id = "memorial-phrase";
  phrase.required = true;
  phrase.maxLength = 35;
  phrase.autocomplete = "off";
  const entryLabel = node("label", "纪念档案编号");
  entryLabel.htmlFor = entry.id;
  const phraseLabel = node("label", "家属分享口令");
  phraseLabel.htmlFor = phrase.id;
  const feedback = node("p", "", "feedback");
  feedback.setAttribute("role", "status");
  form.append(entryLabel, entry, phraseLabel, phrase, button("查阅纪念页", "submit"), feedback);
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (normalizeProjectCode(entry.value) !== caseMemorial.entry || phrase.value.normalize("NFKC").trim() !== caseMemorial.phrase) {
      feedback.textContent = "没有通过核验。请对照家属转发的分享卡。";
      return;
    }
    memorialOpened = true;
    save();
    goBrowser("#memorial/remembrance");
  });
  body.append(form);
}

function renderCaseRecordsSearch(body, query) {
  const form = node("form", "", "lookup-form web-site-search");
  const input = node("input");
  input.id = "case-file-query";
  input.type = "search";
  input.value = query;
  input.placeholder = "件号、批次、人物或日期";
  const label = node("label", "查询案件资料");
  label.htmlFor = input.id;
  form.append(label, input, button("查询", "submit"));
  form.addEventListener("submit", event => {
    event.preventDefault();
    const terms = input.value.trim();
    goBrowser("#evidence" + (terms ? "?" + new URLSearchParams({q: terms}) : ""));
  });
  body.append(form);
  if (!query) return;
  const terms = caseSearchText(query).split(" ");
  const entries = Object.entries(webSites.evidence.pages).filter(([id, page]) =>
    id && canReadV3Page(page.access) && textMatches(page.title + " " + (page.blocks ?? []).flat(3).join(" "), terms));
  if (!entries.length) body.append(node("p", "本次已开放的材料中没有找到对应条目。"));
  for (const [id, {title}] of entries) body.append(link(title, "evidence/" + id));
}

let caseSceneAudio;
let caseMusicRetry;

function stopCaseMusic() {
  caseMusicRetry?.abort();
  caseMusicRetry = undefined;
  if (!caseSceneAudio) return;
  caseSceneAudio.pause();
  caseSceneAudio = undefined;
}

function playCaseBackgroundMusic(file) {
  const src = "assets/evidence/" + file;
  if (caseSceneAudio?.getAttribute("src") === src) return;
  stopCaseMusic();
  const track = new Audio(src);
  caseSceneAudio = track;
  track.loop = true;
  track.play().catch(error => {
    // 直接载入已解谜的存档时，浏览器可能要等玩家第一次操作才允许出声。
    if (error.name !== "NotAllowedError" || caseSceneAudio !== track) return;
    caseMusicRetry = new AbortController();
    const {signal} = caseMusicRetry;
    const retry = () => {
      caseMusicRetry.abort();
      track.play().catch(() => {});
    };
    document.addEventListener("click", retry, {signal});
    document.addEventListener("keydown", retry, {signal});
  });
}

function renderCaseMusic(body, label, file, autoplay = false) {
  stopCaseMusic();
  const track = node("audio");
  track.src = "assets/evidence/" + file;
  track.preload = autoplay ? "auto" : "none";
  track.loop = !autoplay;
  const control = button("播放《" + label + "》");
  control.className = "web-note-action case-score-control";
  const play = () => track.play().catch(() => {});
  control.addEventListener("click", () => {
    if (track.paused) play();
    else track.pause();
  });
  track.addEventListener("playing", () => { control.textContent = "暂停《" + label + "》"; });
  track.addEventListener("pause", () => { control.textContent = "播放《" + label + "》"; });
  track.addEventListener("ended", () => { control.textContent = "重听《" + label + "》"; });
  caseSceneAudio = track;
  body.append(track, control);
  if (autoplay) play();
}
