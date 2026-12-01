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

const caseCodeAliases = {
  "林一": ["lin yi"],
  "青山康宁": ["青山疗养院", "青山康宁疗养院"],
  "往生纪念馆": ["网络纪念馆", "网上纪念馆"],
};

function caseSearchText(value) {
  return normalizeSearch(value).replace(/^[“”‘’「」『』《》"']+|[“”‘’「」『』《》"']+$/gu, "")
    .trim().replace(/[‐‑‒–—−]/gu, "-").replace(/\s+/gu, " ");
}

function casePublicPages() {
  const entries = [
    ["career/lin-yi", "林一 · Lin Yi", ["林一 京海", "lin yi", "2026 海外硕士 北桥大学 海岬大学"], "公开履历与毕业动态。"],
    ["career/bai-xiaohe", openingNurseProfile.title, openingNurseProfile.aliases, "京海医疗系统精神科护理 · 惠民医院实习经历。"],
    ["profile", "白茶bxh · 公开动态", [nurseProfileKeywords()], "京海街坊用户的公开发帖记录。"],
    ...forumThreads.filter(isPublished).map(thread => ["thread/" + thread.id, thread.title,
      [forumThreadKeywords(thread)], thread.author + " · " + thread.category]),
  ];
  for (const [section, site] of Object.entries(webSites)) {
    if (site.searchable === false || ["transfer", "contacts"].includes(section)) continue;
    for (const [id, page] of Object.entries(site.pages)) {
      if (!id || page.access || page.indexed === false) continue;
      const text = (page.blocks ?? []).filter(([type]) => ["p", "h", "fields", "quote"].includes(type))
        .map(([, value]) => Array.isArray(value) ? value.flat().join(" ") : value).join(" ").replaceAll("**", "");
      const summary = page.description ?? page.byline ?? (page.blocks ?? []).find(([type]) => type === "p")?.[1]?.replaceAll("**", "")
        ?? site.description;
      entries.push([section + "/" + id, page.title, [...(page.aliases ?? []), site.title, text], summary]);
    }
  }
  return entries;
}

function rankCaseSearch(query, sites) {
  const original = caseSearchText(query);
  const matchedAlias = Object.entries(caseCodeAliases).find(([, values]) => values.includes(original));
  const needle = matchedAlias?.[0] ?? original;
  const terms = needle.split(" ");
  const candidates = [...sites.map(([destination, title, description, keywords]) =>
    [destination, title, keywords, description]), ...casePublicPages()];
  if (normalizeProjectCode(query) === normalizeProjectCode(ruchuProjectCode)) {
    candidates.unshift(["feng/projects?code=" + ruchuProjectCode, "如初教育 · 旧项目查询", [query], "如初教育历史项目摘要。"]);
  }
  return candidates.map(([destination, title, words, description]) => {
    const domain = domainFor(destination.split(/[/?]/u)[0]);
    const heading = caseSearchText(title);
    const aliases = words.map(caseSearchText);
    const text = [heading, domain, ...aliases].join(" ");
    const compact = value => value.replace(/\s/gu, "");
    const matches = terms.every(term => text.includes(term)) || compact(text).includes(compact(needle));
    const scope = destination.includes("/") ? 0 : 2;
    const score = matches ? 1 + scope + (heading === needle ? 19 : 0) +
      (heading.includes(needle) ? 7 : 0) + (aliases.includes(needle) ? 14 : 0) +
      terms.filter(term => heading.includes(term)).length * 2 : 0;
    return { destination, title, description: description?.slice(0, 125) ?? "", domain, score };
  }).filter(item => item.score).sort((left, right) => right.score - left.score).slice(0, 22);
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

function stopCaseMusic() {
  if (!caseSceneAudio) return;
  caseSceneAudio.pause();
  caseSceneAudio = undefined;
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
