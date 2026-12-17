"use strict";

(() => {
  const stage = new URLSearchParams(location.search).get("stage");
  const ending = ["group", "silent","ru", "rescued", "truth"].includes(stage) ? stage : undefined;
  const opened = stage !== "fresh" && stage !== "inbox";
  const previewArchive = opened && location.hash.startsWith("#archive");
  const phoneContacts = opened ? ["group", "qufamily", "police", "liyi", "linchen", "xinyu", "linhua"] : [];
  const state = {
    privateArchiveOpen: previewArchive,
    openingProgress: opened ? {companySignedIn:true, clinicalOpen:true, operationMatched:true,records:{operation:true,hai:true,chen:true,xinyu:true,hua:true,ru:true}, pingMelodyPlayed:true,"ping-diary":true,"ping-hidden":true,package:true} : {},
    forumStep: stage === "fresh" ? 0 : 1,
    albumAccountOpen: opened,
    albumArchiveOpened: opened,
    albumMessageForwarded: opened,
    correspondenceAuthorized: opened,
    memorialOpened: opened,
    pingClues: stage === "receipt" ? ["diary", "receipt"] : opened ? ["diary", "receipt", "room", "transfer-verified"] : [],
    knownContacts: phoneContacts.map(id => "contacts/" + id),
    savedPhoneContacts: phoneContacts,
    ending,
    endingContact: {group: "group", mother: "mother", rescued: "police", truth: "report"}[ending],
    reportComplete: ending === "truth",
  };
  if (previewArchive) state.openingProgress.photoMarks = Object.fromEntries(familyPhotos.map(photo => [photo.id, true]));
  if (ending === "rescued") {
    state.openingProgress.fengRuCandleGrid = Array(16).fill(false);
    state.openingProgress.rescued = true;
  }
  if (stage === "fresh" && location.hash === "#desktop") state.openingProgress.desktopGuideStep = "boot";
  const local = new Map([["escape-hospital-web-case-v2", JSON.stringify(state)]]);
  const showBookmarks = stage === "bookmarks" || stage === "notes";
  if (showBookmarks) local.set("escape-hospital-browser-bookmarks", JSON.stringify([
    ["thread/early-buns", "松桥路的包子店真的顶级"],
    ["huimin/honours-2023", "惠民医院 · 2023 年实习公示"],
  ]));
  const session = new Map();
  for (const [property, values] of [["localStorage", local], ["sessionStorage", session]]) {
    Object.defineProperty(window, property, {
      configurable: true,
      value: {
        getItem: key => values.get(key) ?? null,
        setItem: (key, value) => values.set(key, String(value)),
        removeItem: key => values.delete(key),
      },
    });
  }

  // Styles and assets resolve against dist, while in-game fragment links must stay in this preview tab.
  document.addEventListener("click", event => {
    const link = event.target.closest?.('a[href^="#"]');
    if (link) link.href = new URL(link.getAttribute("href"), location.href).href;
  }, true);
  if (showBookmarks) document.addEventListener("DOMContentLoaded", () => {
    document.querySelector("#browser-bookmarks-toggle").click();
  });
})();
