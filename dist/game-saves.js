"use strict";

const GameSaves = (() => {
  const baseKey = "escape-hospital-web-case-v2";
  const validId = /^[a-f0-9]{24}$/;
  const requested = new URLSearchParams(location.search).get("slot");
  const currentId = validId.test(requested || "") ? requested : "";
  const key = (name, id = currentId) => id ? name + ":" + id : name;
  const stateKey = key(baseKey);
  const resetKey = "escape-hospital-save-reset";
  const saveKeys = new Set([baseKey, "escape-hospital-browser-bookmarks", "case-map-places"]);
  let initialReset;
  try { initialReset = localStorage.getItem(resetKey); } catch {}

  function isCurrent() {
    try {
      return localStorage.getItem(resetKey) === initialReset &&
        (!currentId || localStorage.getItem(stateKey) !== null);
    } catch { return true; }
  }

  function slotKeyIn(name, names) {
    const [base, id, extra] = name.split(":");
    return names.has(base) && extra === undefined && (id === undefined || validId.test(id));
  }

  function clearSession() {
    const archiveKeys = new Set(["escape-hospital-archive-session-v2"]);
    for (const name of Object.keys(sessionStorage)) {
      if (name.startsWith("escape-browser:") || slotKeyIn(name, archiveKeys)) sessionStorage.removeItem(name);
    }
  }

  function clearAll() {
    for (const name of Object.keys(localStorage)) {
      if (name === "escape-hospital-gallery" || slotKeyIn(name, saveKeys)) localStorage.removeItem(name);
    }
    localStorage.setItem(resetKey, Array.from(crypto.getRandomValues(new Uint32Array(2))).join("-"));
  }
  const chapters = [
    "第一章　夜半来贴", "第二章　溯源", "第三章　血浓于水",
    "第四章　恶意", "第五章　遗传厄运", "第六章　救赎", "第七章　尾声",
  ];

  function chapterTitle(data = {}) {
    const progress = data.openingProgress || {};
    const pages = progress.pages || {};
    const sites = new Set(Object.keys(pages).map(path => path.split("/")[0]));
    if (data.ending) return chapters[6];
    const journal = progress.journal || {};
    if (journal.visits || Object.keys(patientFiles).some(id => journal["clinical/" + id])) return chapters[5];
    if (progress.clinicalOpen || progress.package || pages["weekend/missing"]) return chapters[4];
    if (progress.companySignedIn || data.archiveCredentialsVerified || pages["company/workspace"] || progress.kattyVerified) return chapters[3];
    if (pages["people/feng-ru"] || pages["press/feng-ru"] ||
        ["feng", "parenting", "school", "blog", "alumni", "radio"].some(site => sites.has(site))) return chapters[2];
    if (data.forumStep || progress.kattyAsked || Object.keys(careerProfiles).some(id => pages["career/" + id]) ||
        pages["weekend/curse"] || pages["press/wang-duoli"] || pages["press/lin-hai"] || pages["press/lin-family"] ||
        ["places", "huimin", "people", "clinical", "company", "directory", "campus"].some(site => sites.has(site))) return chapters[1];
    return chapters[0];
  }

  function list() {
    const saves = [];
    for (let index = 0; index < localStorage.length; index++) {
      const name = localStorage.key(index);
      if (name !== baseKey && !name?.startsWith(baseKey + ":")) continue;
      const id = name === baseKey ? "" : name.slice(baseKey.length + 1);
      if (id && !validId.test(id)) continue;
      let data;
      try { data = JSON.parse(localStorage.getItem(name)); } catch { continue; }
      if (!data || typeof data !== "object" || Array.isArray(data)) continue;
      saves.push({id, data});
    }
    return saves.sort((a, b) => (b.data.savedAt || 0) - (a.data.savedAt || 0));
  }

  function enter(id, data) {
    const storageKey = key(baseKey, id);
    const stored = localStorage.getItem(storageKey);
    const current = stored ? JSON.parse(stored) : data;
    const url = new URL(location.href);
    if (id) url.searchParams.set("slot", id);
    else url.searchParams.delete("slot");
    url.hash = isBrowserPage(current.resumeRoute) ? current.resumeRoute : "#desktop";
    localStorage.setItem(storageKey, JSON.stringify({...current, savedAt: Date.now()}));
    location.assign(url.href);
  }

  function create(name) {
    const bits = crypto.getRandomValues(new Uint8Array(12));
    const id = Array.from(bits, byte => byte.toString(16).padStart(2, "0")).join("");
    enter(id, {saveName: name, resumeRoute: "", openingProgress: {desktopGuideStep: "boot"}});
  }
  return {stateKey, key, list, enter, create, chapterTitle, clearAll, clearSession, isCurrent};
})();
