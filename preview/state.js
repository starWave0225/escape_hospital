"use strict";

(() => {
  const stage = new URLSearchParams(location.search).get("stage");
  const ending = ["group", "silent","ru", "rescued", "truth"].includes(stage) ? stage : undefined;
  const opened = stage !== "fresh" && stage !== "inbox";
  const phoneContacts = opened ? ["group", "qufamily", "police", "nurse", "liyi", "linchen", "xinyu", "linhua"] : [];
  const state = {
    openingProgress: opened ? {companySignedIn:true, clinicalOpen:true, operationMatched:true,records:{operation:true,hai:true,chen:true,xinyu:true,hua:true,ru:true}, "ping-diary":true,"ping-hidden":true,package:true} : {},
    forumStep: stage === "fresh" ? 0 : 1,
    albumAccountOpen: opened,
    albumArchiveOpened: opened,
    albumMessageForwarded: opened,
    correspondenceAuthorized: opened,
    memorialOpened: opened,
    pingClues: stage === "receipt" ? ["diary", "receipt"] : opened ? ["diary", "receipt", "room", "transfer-verified"] : [],
    knownContacts: opened ? ["inbox", ...phoneContacts.map(id => "contacts/" + id), "contacts/report"] : [],
    savedPhoneContacts: phoneContacts,
    ending,
    endingContact: {group: "group", mother: "mother", rescued: "police", truth: "report"}[ending],
    reportComplete: ending === "truth",
  };
  const local = new Map([["escape-hospital-web-case-v2", JSON.stringify(state)]]);
  const showBookmarks = stage === "bookmarks" || stage === "notes";
  if (showBookmarks) local.set("escape-hospital-browser-bookmarks", JSON.stringify([
    ["health-register/doctor-qu", "医师执业公开登记｜曲医生"],
    ["health-register/home-team", "林海家庭照护联络说明 · 四月版"],
  ]));
  const session = new Map(opened ? [["escape-hospital-archive-session-v2", "open"]] : []);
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
