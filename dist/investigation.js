"use strict";

const page = document.querySelector("#case-page");
const bookmarksList = document.querySelector("#browser-bookmarks-list");
const bookmarksToggle = document.querySelector("#browser-bookmarks-toggle");
const bookmarksPanel = document.querySelector("#browser-bookmarks");
const bookmarkFilter = document.getElementById("bookmark-filter");
const bookmarkBar = document.getElementById("bookmark-bar-links");
const contactsList = document.querySelector("#browser-contacts-list");
const contactsPanel = document.querySelector("#browser-contacts");
const desktopPhone = document.querySelector("#desktop-phone");
const mapWindow = document.getElementById("map-app");
const mapContent = document.getElementById("map-app-content");
const mapShortcuts = document.querySelectorAll("[data-open-map]");
let mapOpener;
const phoneSaveNotice = document.querySelector("#phone-save-notice");
const dialer = document.querySelector("#browser-dialer");
const phoneKeypad = document.querySelector("#browser-keypad");
const phoneNumber = document.querySelector("#phone-number");
const phoneFeedback = document.querySelector("#phone-feedback");
const panels = new Map([
  [contactsPanel, [...document.querySelectorAll('button[aria-controls="browser-contacts"]')]],
  [bookmarksPanel, [bookmarksToggle]],
]);
let phoneOpener = desktopPhone;
const stateKey = GameSaves.stateKey;
const bookmarksKey = GameSaves.key("escape-hospital-browser-bookmarks");
const helpThread = {
  id: "help", author: HospitalForum.author, title: HospitalForum.title,
  activity: "刚刚", boardPosition: 1,
  category: "求证", posts: [[HospitalForum.author, HospitalForum.post]],
};
const threadById = new Map([helpThread, ...nurseThreads, ...ForumLegends].map(thread => [thread.id, thread]));
const desktop = document.querySelector("#desktop-view");
const desktopNotice = document.getElementById("case-notification");
const desktopNoticeClose = desktopNotice.querySelector(".desktop-alert-close");
const browser = document.querySelector("#browser-view");
const startMenu = document.querySelector("#desktop-start");
const startMenuButton = document.querySelector("#start-menu-button");
const fontSizePanel = document.getElementById("font-size-panel");
initFontSize();
const desktopGuide = createDesktopGuide();
const taskbarEdge = document.querySelector("#taskbar-edge");
const backButton = document.querySelector("#browser-back");
const forwardButton = document.querySelector("#browser-forward");
const omnibox = document.querySelector("#browser-omnibox");
const browserAddress = document.querySelector("#browser-address");
const bookmarkButton = document.querySelector("#browser-bookmark");
const tabStrip = document.querySelector("#browser-tab-strip");
const followButton = document.querySelector("#forum-follow");
const forumSearch = document.getElementById("forum-search");
let currentAddressText = "";
let lastRenderedHash;
// Each native history entry remembers the game tab and reading position it belongs to.
const browserSessionKey = "escape-browser:" + location.pathname + location.search;
function restoreBrowserSession() {
  if (!history.state?.visitKey) return;
  try {
    const snapshot = JSON.parse(sessionStorage.getItem(browserSessionKey));
    if (!snapshot) return;
    const index = snapshot.visits.findIndex(entry => entry.key === history.state.visitKey);
    if (index < 0) return;
    for (const entry of snapshot.visits) {
      entry.tab = entry.tab === -1 ? {} : snapshot.tabs[entry.tab];
    }
    snapshot.active = snapshot.tabs[snapshot.active];
    snapshot.tabs = snapshot.tabs.filter(tab => isBrowserPage(tab.route));
    if (!snapshot.tabs.includes(snapshot.active)) {
      const lastVisit = snapshot.visits.slice(0, index + 1).findLast(entry =>
        isBrowserPage(entry.route) && snapshot.tabs.includes(entry.tab));
      snapshot.active = lastVisit?.tab ?? snapshot.tabs.at(-1);
    }
    return snapshot;
  } catch {
    return undefined;
  }
}
const restoredBrowser = restoreBrowserSession();
const browserTabs = restoredBrowser?.tabs ?? [];
const visits = restoredBrowser?.visits ?? [];
let visitIndex = -1;
let activeTab = restoredBrowser?.active;
history.scrollRestoration = "manual";
let activeBookmark;
const sections = {
  start: "Microsoft Edge",
  search: "京海搜索",
  map: PostcodeMap.region + "地图",
  forum: HospitalForum.name,
  thread: HospitalForum.name,
  profile: HospitalForum.name + " · 账号发帖记录",
  inbox: HospitalForum.name + " · 站内私信",
  career: "LinkedIn · 公开档案",
  directory: "青山康宁疗养中心 · 院区信息",
  ...Object.fromEntries(Object.entries(webSites).map(([route, site]) => [route, site.title])),
};
const virtualSites = {
  "jinghai-bbs.local": ["forum", "thread", "profile", "inbox"],
  "jinghai-hospital.local": ["directory"],
  "jinghai-search.local": ["search"],
  "maps.local": ["map"],
  "linkedin.local": ["career"],
  ...Object.fromEntries(Object.entries(webSites).map(([route, site]) => [site.domain, [route]])),
};
const legacyRoutes = {
  relay: "contacts/katty", report: "contacts/report",
  airport: "evidence/pickup", hospital: "directory", messages: "evidence", group: "company",
};
const forumPages = new Set(["forum", "thread", "profile", "inbox"]);
const bookmarks = new Map();
const knownContacts = new Set();
const savedPhoneContacts = new Set();
const phoneContactRoutes = new Set(contactIds
  .filter(id => WebContacts[id].phone && (WebContacts[id].inPhoneByDefault || Object.hasOwn(phoneSourcePages, id)))
  .map(id => "contacts/" + id));
const pingClues = new Set();
const contactMessages = Object.create(null);
const contactDrafts = Object.create(null);
const readSources = new Set();
let openingProgress = {};
let saveName = "调查存档";
let resumeRoute = "";
let forumStep = 0;
let forumFollowed = false;
let albumAccountOpen = false;
let albumArchiveOpened = false;
let albumMessageForwarded = false;
let correspondenceAuthorized = false;
let memorialOpened = false;
let recentSearches = [];
let ending;
let endingContact;
let reportComplete = false;
let archiveAccessed = false;
let activeCall;
let phoneNoticeTimer;
let desktopNoticeTimer;
let desktopNoticeAudio;

function resetContacts() {
  knownContacts.clear();
  savedPhoneContacts.clear();
  for (const id of contactIds) {
    if (WebContacts[id].inPhoneByDefault) {
      knownContacts.add("contacts/" + id);
      savedPhoneContacts.add(id);
    }
  }
}

resetContacts();

try {
  const storedBookmarks = localStorage.getItem(bookmarksKey);
  const entries = storedBookmarks === null
    ? JSON.parse(localStorage.getItem(stateKey))?.savedPages
    : JSON.parse(storedBookmarks);
  for (const entry of Array.isArray(entries) ? entries : []) {
    if (!Array.isArray(entry)) continue;
    const [route, title] = entry;
    if (typeof route !== "string" || typeof title !== "string") continue;
    if (storedBookmarks === null && route === "thread/help" && title === HospitalForum.title + " · 私信原文") continue;
    bookmarks.set(route, title);
  }
  if (storedBookmarks === null && Array.isArray(entries)) saveBookmarks();
} catch {}

try {
  const saved = JSON.parse(localStorage.getItem(stateKey));
  if (!saved?.openingProgress && !saved?.resumeRoute && (!location.hash || location.hash === "#desktop")) {
    openingProgress.desktopGuideStep = "boot";
  }
  if (saved) {
    if (typeof saved.saveName === "string" && saved.saveName) saveName = saved.saveName;
    if (saved.openingProgress && typeof saved.openingProgress === "object" && !Array.isArray(saved.openingProgress)) openingProgress = saved.openingProgress;
    setArchiveSession(saved.privateArchiveOpen === true);
    if (openingProgress.pages?.["thread/help"]?.title === helpThread.title) openingProgress.helpPostRead = true;
    if (saved.resumeRoute) resumeRoute = isBrowserPage(saved.resumeRoute) ? saved.resumeRoute : "#start";
    for (const route of saved.readSources ?? []) if (readingSources.has(route)) readSources.add(route);
    forumStep = saved.forumStep > 0 ? 1 : 0;
    forumFollowed = saved.forumFollowed === true;
    albumAccountOpen = saved.albumAccountOpen === true;
    albumArchiveOpened = saved.albumArchiveOpened === true;
    albumMessageForwarded = albumArchiveOpened && saved.albumMessageForwarded === true;
    for (const clue of saved.pingClues ?? []) {
      if (["diary", "receipt", "room", "shared-album", "transfer-verified", "timing", ...Object.keys(sourceNotes)].includes(clue)) pingClues.add(clue);
    }
    if (pingClues.has("room")) pingClues.add("transfer-verified");
    if (!Object.hasOwn(saved, "albumArchiveOpened") && pingClues.has("diary")) pingClues.add("shared-album");
    correspondenceAuthorized = saved.correspondenceAuthorized ?? (albumMessageForwarded && (pingClues.has("shared-album") || pingClues.has("diary")));
    memorialOpened = saved.memorialOpened === true;
    recentSearches = (saved.recentSearches ?? []).filter(query => typeof query === "string").slice(0, 5);
    for (const route of Array.isArray(saved.knownContacts) ? saved.knownContacts : []) {
      if (phoneContactRoutes.has(route)) knownContacts.add(route);
    }
    for (const id of saved.savedPhoneContacts ?? []) {
      if (WebContacts[id]?.phone && knownContacts.has("contacts/" + id)) savedPhoneContacts.add(id);
    }
    for (const id of contactIds) {
      const previous = saved.contactMessages?.[id];
      const messages = (Array.isArray(previous) ? previous : [previous])
        .filter(entry => typeof entry?.message === "string" && typeof entry.reply === "string");
      if (messages.length) contactMessages[id] = messages.slice(-20).map(entry => {
        let { reply } = entry;
        if (id === "katty" && reply.includes("她帮我们接到了他")) reply = WebContacts.katty.success;
        if (id === "report" && reply.startsWith("还要补交这几项的原件或录音")) {
          reply = reply.replace("王多丽的手术与冯如签字", "王多丽的手术与知情记录").replace("接班安排", "审计与动机");
        }
        return { ...entry, reply };
      });
      const draft = saved.contactDrafts?.[id];
      if (typeof draft === "string") contactDrafts[id] = draft.slice(0, 8000);
      else if (id === "report" && !saved.reportComplete && messages.length) {
        contactDrafts[id] = messages.at(-1).message;
      }
      const route = "contacts/" + id;
      if (phoneContactRoutes.has(route) && (messages.length || typeof draft === "string" || saved.endingContact === id)) knownContacts.add(route);
    }
    if (Object.hasOwn(WebContacts.endings, saved.ending)) ending = saved.ending;
    if (contactIds.includes(saved.endingContact)) endingContact = saved.endingContact;
    reportComplete = saved.reportComplete === true;
    archiveAccessed = archiveSessionOpen || (allFamilyPhotosMarked() && saved.archiveAccessed === true);
  }
} catch {}

function save() {
  if (!GameSaves.isCurrent()) return;
  CaseDesk.sync();
  try {
    localStorage.setItem(stateKey, JSON.stringify({
      saveName, savedAt: Date.now(), privateArchiveOpen: archiveSessionOpen,
      resumeRoute, openingProgress, readSources: [...readSources], forumStep, forumFollowed, pingClues: [...pingClues], archiveAccessed,
      albumAccountOpen, albumArchiveOpened, albumMessageForwarded, contactMessages, contactDrafts, ending, endingContact, reportComplete,
      correspondenceAuthorized, memorialOpened, recentSearches, knownContacts: [...knownContacts],
      savedPhoneContacts: [...savedPhoneContacts],
    }));
  } catch {}
}

function node(tag, value, className) {
  const element = document.createElement(tag);
  if (value) element.textContent = value;
  if (className) element.className = className;
  return element;
}

function link(label, destination, className = "lead-card") {
  const element = node("a", label, className);
  element.href = "#" + destination;
  return element;
}

function tabLink(label, destination, className) {
  const element = link(label, destination, className);
  element.dataset.newTab = "";
  return element;
}

function button(label, type = "button") {
  const element = node("button", label);
  element.type = type;
  return element;
}

function getRoute() {
  const [path, query] = location.hash.slice(1).split("?");
  const [section, id] = (Object.hasOwn(legacyRoutes, path) ? legacyRoutes[path] : path).split("/");
  if (!section || section === "desktop") return { section: "desktop" };
  if (section === "people" && linChildren.includes(id)) {
    const route = "career/" + id + (query ? "?" + query : "");
    history.replaceState(history.state, "", new URL("#" + route, location.href));
    return getRoute();
  }
  const entryPage = webSites[section]?.entryPage;
  if (entryPage && (path === section || path === section + "/")) {
    history.replaceState(history.state, "", new URL("#" + section + "/" + entryPage, location.href));
    return getRoute();
  }
  if (section === "contacts") {
    const source = Object.hasOwn(phoneSourcePages, id) ? phoneSourcePages[id] : "start";
    history.replaceState(history.state, "", new URL("#" + source, location.href));
    return getRoute();
  }
  const params = new URLSearchParams(query);
  if (!mainRoute(path)) return {section:"start", params:new URLSearchParams()};
  return {
    section: Object.hasOwn(sections, section) ? section : "start",
    id: section === "blog" ? blogTabId(id, params) : id,
    params,
  };
}

function domainFor(section) {
  return Object.keys(virtualSites).find(site => virtualSites[site].includes(section));
}

function addressFor(section, id, params) {
  const domain = domainFor(section);
  if (!domain) return "";
  if (section === "blog" && (id === "fengping" || id?.startsWith("ping-"))) return domain + "/blog/fengping";
  if (section === "blog" && id === "fengru") return domain + "/blog/fengru";
  const query = params.toString();
  return domain + "/" + section + (id ? "/" + id : "") + (query ? "?" + query : "");
}

function addressRoute(value) {
  const match = /^(?:https?:\/\/)?([a-z.-]+)(?:\/([a-z0-9/-]+))?\/?(\?[^#]*)?$/i.exec(value);
  if (!match) return undefined;
  const domain = match[1].toLowerCase();
  if (!Object.hasOwn(virtualSites, domain)) return undefined;
  const routes = virtualSites[domain];
  const [section, id, extra] = (match[2] ?? routes[0]).replace(/\/$/, "").toLowerCase().split("/");
  if (!routes.includes(section) || extra) return undefined;
  const query = match[3] ?? "";
  if (!id) {
    const entryPage = webSites[section]?.entryPage;
    if (!entryPage && !mainRoute(section)) return undefined;
    return section + (entryPage ? "/" + entryPage : "") + query;
  }
  if (section === "thread" && threadById.has(id)) return section + "/" + id + query;
  if (section === "people" && linChildren.includes(id)) return "career/" + id + query;
  if (section === "career" && Object.hasOwn(careerProfiles, id)) return "career/" + id + query;
  if (webSites[section] && Object.hasOwn(webSites[section].pages, id)) return section + "/" + id + query;
  return undefined;
}

function normalizeSearch(text) {
  return text.normalize("NFKC").trim().toLowerCase();
}

function textMatches(text, terms) {
  const normalized = normalizeSearch(text);
  return terms.every(term => normalized.includes(term));
}

function forumThreadKeywords(thread) {
  return [thread.title, thread.author, thread.category, ...thread.posts.map(([, text]) => text)].join(" ");
}

function publishedNurseThreads() {
  return forumStep === 0 ? [helpThread, ...nurseThreads] : nurseThreads;
}

function publishedForumThreads() {
  const threads = [...ForumLegends];
  // 求救帖删除后，白茶的两篇旧帖仍在各自约定的位置。
  for (const thread of publishedNurseThreads()) threads.splice(thread.boardPosition - 1, 0, thread);
  return threads;
}

function searchKey(value) {
  return normalizeSearch(value).replace(/[\s《》]/gu, "");
}

function searchResults(query) {
  const needle = searchKey(query);
  const match = openingSearch.find(([aliases]) => aliases.some(alias => searchKey(alias) === needle));
  if (!match) return [];
  const titles = {
    forum: HospitalForum.name, profile: HospitalForum.author + " · 公开动态",
    career: "LinkedIn 领英",
    "company/announcements": "林氏集团｜集团公告",
    directory: "青山康宁疗养中心", map: needle + " · 地图",
  };
  return match[1].filter(mainRoute).map(route => {
    const [section, id = ""] = route.split("/");
    const title = section === "career" && id ? careerProfiles[id].name + " · 领英公开履历"
      : titles[route] ?? webSites[section].pages[id].title;
    const destination = route === "map" ? "map?" + new URLSearchParams({q: needle}) : route;
    return {destination, domain: domainFor(section), title};
  });
}

function showSearch(body, query) {
  const heading = node("h2", "京海搜索", "edge-search-title");
  heading.tabIndex = -1;
  body.append(heading);
  const results = query ? searchResults(query) : [];
  body.append(node("p", query ? `「${query}」 · ${results.length} 条结果` : "在地址栏输入要搜索的内容。", "search-count"));
  renderCaseSearchHistory(body);
  if (!query) return;
  if (!results.length) {
    body.append(node("p", "没有找到相关页面。"));
    return;
  }
  const list = node("ol", "", "search-results");
  for (const { destination, title, domain } of results) {
    const row = node("li");
    row.append(node("p", domain, "record-origin"),
      tabLink(title, destination, "search-result-link"));
    list.append(row);
  }
  body.append(list);
}

function searchRoute(query) {
  return "search?" + new URLSearchParams({ q: query });
}

function rememberSearch(query) {
  recentSearches = [query, ...recentSearches.filter(value => value !== query)].slice(0, 5);
  save();
}

function renderCaseSearchHistory(body) {
  if (!recentSearches.length) return;
  const history = node("section", "", "case-search-history");
  history.setAttribute("aria-label", "最近搜索");
  const manage = button("管理");
  manage.className = "history-manage";
  manage.setAttribute("aria-pressed", "false");
  const items = node("div", "", "history-terms");
  history.append(node("p", "最近搜索", "record-origin"), manage, items);
  body.append(history);

  function draw(editing) {
    items.replaceChildren();
    for (const query of recentSearches) {
      if (!editing) {
        items.append(link(query, searchRoute(query), "record-link"));
        continue;
      }
      const remove = button(query);
      remove.className = "history-remove";
      remove.setAttribute("aria-label", "删除搜索记录「" + query + "」");
      const cross = node("span", "×");
      cross.setAttribute("aria-hidden", "true");
      remove.append(cross);
      remove.onclick = () => {
        recentSearches = recentSearches.filter(value => value !== query);
        save();
        const next = remove.nextElementSibling || remove.previousElementSibling;
        remove.remove();
        if (next) next.focus();
        else {
          history.remove();
          (body.querySelector("#start-search") || browserAddress).focus({preventScroll: true});
        }
      };
      items.append(remove);
    }
  }
  manage.onclick = () => {
    const editing = manage.getAttribute("aria-pressed") !== "true";
    manage.setAttribute("aria-pressed", String(editing));
    manage.textContent = editing ? "完成" : "管理";
    draw(editing);
  };
  draw(false);
}

function showStart(body) {
  const heading = node("h2", "京海搜索", "edge-start-title");
  heading.tabIndex = -1;
  const form = node("form", "", "start-search lookup-form");
  const label = node("label", "在京海搜索");
  const input = node("input");
  input.id = "start-search";
  label.htmlFor = input.id;
  input.type = "search";
  input.maxLength = 160;
  input.required = true;
  input.placeholder = "搜索关键词";
  form.append(label, input, button("搜索", "submit"));
  form.addEventListener("submit", event => {
    event.preventDefault();
    const query = input.value.trim();
    if (query) location.hash = searchRoute(query);
  });
  const shortcuts = node("nav", "", "edge-shortcuts");
  shortcuts.setAttribute("aria-label", "常用网站");
  for (const [label, route, mark] of [
    ["京海街坊", "forum", "街"],
    ["LinkedIn", "career", "in"],
  ]) {
    const shortcut = tabLink(label, route, "edge-shortcut");
    shortcut.dataset.shortcut = route;
    const icon = node("span", mark, "edge-shortcut-icon");
    icon.setAttribute("aria-hidden", "true");
    shortcut.prepend(icon);
    shortcuts.append(shortcut);
  }
  body.append(heading, form);
  renderCaseSearchHistory(body);
  body.append(shortcuts);
}

function saveBookmarks() {
  try { localStorage.setItem(bookmarksKey, JSON.stringify([...bookmarks])); } catch {}
}

function renderContactDirectory() {
  const links = [];
  for (const id of savedPhoneContacts) {
    const contact = WebContacts[id];
    const item = node("li");
    const link = phoneCallButton(id, contact.title, "browser-contact-link");
    const avatar = node("span", id === "police" ? "警" : link.textContent[0], "phone-avatar");
    avatar.setAttribute("aria-hidden", "true");
    item.id = "phone-contact-" + id;
    item.tabIndex = -1;
    link.append(node("span", formatContactNumber(contact.phone), "browser-contact-number"));
    const call = phoneCallButton(id, "", "phone-call-button phone-handset");
    call.setAttribute("aria-label", "拨打" + contact.title);
    item.append(avatar, link, call);
    links.push(item);
  }
  contactsList.replaceChildren(...links);
}

function formatContactNumber(number) {
  return number.replace(/^(\d{4})(\d{4})$/, "$1 $2");
}

function contactNumberField(label, id) {
  const field = node("label", "", "contact-number-field");
  field.append(node("span", label), contactNumberButton(id));
  return field;
}

function contactNumberButton(id) {
  const contact = WebContacts[id];
  const number = button(formatContactNumber(contact.phone));
  number.className = "contact-save-number";
  number.dataset.contactId = id;
  number.title = "点击存入并打开通讯录";
  number.setAttribute("aria-label", contact.title + "，" + number.textContent + "，" + number.title);
  number.setAttribute("aria-controls", contactsPanel.id);
  number.addEventListener("click", () => {
    const saved = savedPhoneContacts.has(id);
    if (!saved) {
      knownContacts.add("contacts/" + id);
      savedPhoneContacts.add(id);
      save();
      renderContactDirectory();
    }
    phoneOpener = number;
    selectPhoneTab(document.getElementById("directory-tab"));
    setPanel(contactsPanel, true);
    document.getElementById("phone-contact-" + id).focus();
    phoneSaveNotice.textContent = contact.title + (saved ? " 已在通讯录中" : " 已存入手机通讯录");
    clearTimeout(phoneNoticeTimer);
    phoneNoticeTimer = setTimeout(() => { phoneSaveNotice.textContent = ""; }, 2400);
  });
  return number;
}

function rememberVisibleContacts() {
  const previous = knownContacts.size;
  if (!page.querySelector(".v3-access-notice")) {
    for (const control of page.querySelectorAll(".contact-save-number[data-contact-id]")) {
      if (!control.getClientRects().length) continue;
      knownContacts.add("contacts/" + control.dataset.contactId);
    }
  }
  if (previous !== knownContacts.size) save();
}

function endContactCall() {
  activeCall?.scene?.close();
  activeCall = undefined;
}

function dialContact(id) {
  const route = "contacts/" + id;
  if (!phoneContactRoutes.has(route) || !knownContacts.has(route) || (ending && ending !== "rescued")) return false;
  endContactCall();
  const trigger = document.activeElement;
  const returnFocus = contactsPanel.contains(trigger) ? phoneOpener : trigger;
  CaseDesk.called(id);
  const scene = createPhoneScene(id, () => {
    endContactCall();
    returnFocus?.focus({preventScroll: true});
  });
  activeCall = {route: location.hash, scene};
  return true;
}

const phoneTabs = [...contactsPanel.querySelectorAll('[role="tab"]')];
function selectPhoneTab(selected) {
  for (const tab of phoneTabs) {
    const active = tab === selected;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
  }
  document.querySelector("#browser-contacts-heading").textContent = selected.textContent;
  phoneFeedback.hidden = true;
}

phoneTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectPhoneTab(tab));
  tab.addEventListener("keydown", event => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? 1 : 1 - index;
    selectPhoneTab(phoneTabs[next]);
    phoneTabs[next].focus();
  });
});

function editPhoneNumber(digit) {
  let start = phoneNumber.selectionStart;
  const end = phoneNumber.selectionEnd;
  if (!digit && start === end) start = Math.max(0, start - 1);
  if (digit && start === end && phoneNumber.value.length >= phoneNumber.maxLength) return;
  phoneNumber.setRangeText(digit, start, end, "end");
  phoneNumber.scrollLeft = phoneNumber.scrollWidth;
  phoneFeedback.hidden = true;
}

const dialLetters = ["+", "", "ABC", "DEF", "GHI", "JKL", "MNO", "PQRS", "TUV", "WXYZ"];
for (const digit of "123456789*0#") {
  const key = button(digit);
  key.setAttribute("aria-label", digit);
  if (dialLetters[digit]) key.append(node("small", dialLetters[digit]));
  key.addEventListener("click", () => editPhoneNumber(digit));
  phoneKeypad.append(key);
}
document.querySelector("#phone-delete").addEventListener("click", () => editPhoneNumber(""));
phoneNumber.addEventListener("input", () => { phoneFeedback.hidden = true; });
function placePhoneCall(id) {
  if (dialContact(id)) {
    setPanel(contactsPanel, false);
    phoneFeedback.hidden = true;
  } else {
    phoneFeedback.textContent = "无法接通。请核对已取得的号码。";
    phoneFeedback.hidden = false;
  }
}
function phoneCallButton(id, label, className = "lead-card contact-dial") {
  const control = button(label);
  control.className = className;
  control.disabled = Boolean(ending && ending !== "rescued");
  control.onclick = () => placePhoneCall(id);
  return control;
}
dialer.addEventListener("submit", event => {
  event.preventDefault();
  const number = phoneNumber.value.normalize("NFKC").replace(/[\s()-]/gu, "");
  const recipient = contactIds.find(id => WebContacts[id].phone === number);
  placePhoneCall(recipient);
});

function renderBookmarks() {
  bookmarkBar.replaceChildren();
  bookmarksList.replaceChildren();
  for (const [route, title] of bookmarks) {
    if (!mainRoute(route)) continue;
    const [path, query] = route.split("?");
    const [section, id] = path.split("/");
    const address = addressFor(section, id, new URLSearchParams(query));
    const shortcut = tabLink("", route, "bookmark-shortcut");
    shortcut.append(node("span", title));
    shortcut.title = title;
    bookmarkBar.append(shortcut);
    const item = node("li");
    const open = tabLink("", route, "browser-bookmark-link");
    open.append(node("span", title), node("small", address));
    const remove = button("×");
    remove.setAttribute("aria-label", "移除收藏 " + title);
    remove.title = "移除收藏";
    remove.onclick = event => {
      const nextRoute = item.nextElementSibling?.querySelector("a")?.hash;
      bookmarks.delete(route);
      saveBookmarks();
      updateBookmarkButton();
      renderBookmarks();
      if (event.detail === 0) {
        const next = [...bookmarksList.querySelectorAll("a")].find(link => link.hash === nextRoute && !link.parentElement.hidden);
        (next || (bookmarkFilter.hidden ? bookmarksToggle : bookmarkFilter)).focus();
      }
    };
    item.append(open, remove);
    bookmarksList.append(item);
  }
  bookmarkFilter.hidden = !bookmarkBar.childElementCount;
  if (bookmarkFilter.hidden) bookmarkFilter.value = "";
  filterBookmarks();
}

function filterBookmarks() {
  const query = normalizeSearch(bookmarkFilter.value);
  bookmarksList.querySelector(".bookmarks-empty")?.remove();
  for (const row of bookmarksList.children) {
    row.hidden = !normalizeSearch(row.querySelector("a").textContent).includes(query);
  }
  if (!bookmarksList.querySelector("li:not([hidden])")) {
    bookmarksList.append(node("li", query ? "没有匹配的书签。" : "点击地址栏的星标即可添加书签。", "bookmarks-empty"));
  }
}
bookmarkFilter.addEventListener("input", filterBookmarks);

function updateBookmarkButton() {
  bookmarkButton.hidden = !activeBookmark;
  const saved = Boolean(activeBookmark && bookmarks.has(activeBookmark.route));
  bookmarkButton.setAttribute("aria-pressed", String(saved));
  bookmarkButton.title = saved ? "取消收藏" : "收藏此页";
  bookmarkButton.setAttribute("aria-label", bookmarkButton.title);
}

bookmarkButton.addEventListener("click", () => {
  if (!activeBookmark) return;
  const { route, title } = activeBookmark;
  if (bookmarks.has(route)) bookmarks.delete(route);
  else bookmarks.set(route, title);
  saveBookmarks();
  updateBookmarkButton();
  renderBookmarks();
});

forumSearch.addEventListener("submit", event => {
  event.preventDefault();
  const query = forumSearch.elements.q.value.trim();
  location.hash = "forum" + forumQuery(query, 1);
});

const forumPageSize = 10;

function forumQuery(query, page, originalOnly = false) {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (page > 1) params.set("page", String(page));
  if (originalOnly) params.set("see_lz", "1");
  return params.size ? "?" + params : "";
}

function forumPagination(query, page, pageCount) {
  const nav = node("nav", "", "forum-pagination");
  nav.setAttribute("aria-label", "帖子分页");
  function pageLink(label, target) {
    const item = link(label, "forum" + forumQuery(query, target), "forum-page-link");
    item.setAttribute("aria-label", label === String(target) ? "第 " + target + " 页" : label);
    return item;
  }
  if (page > 1) nav.append(pageLink("上一页", page - 1));
  for (let number = 1; number <= pageCount; number++) {
    if (number === page) {
      const current = node("span", String(page), "forum-page-link");
      current.setAttribute("aria-current", "page");
      current.setAttribute("aria-label", "第 " + page + " 页");
      nav.append(current);
    } else nav.append(pageLink(String(number), number));
  }
  if (page < pageCount) nav.append(pageLink("下一页", page + 1));
  return nav;
}

const campusAvatars = new Map([
  ["北门烤冷面", "campus-grilled-noodles"],
  ["Serendipity", "campus-sleepy-cat"],
  ["贝克街篮球王", "campus-basket"],
]);

function forumAvatar(author, filename = campusAvatars.get(author)) {
  const avatar = node("span", "", "forum-avatar");
  avatar.setAttribute("aria-hidden", "true");
  const portrait = author === HospitalForum.author;
  const photo = node("img", "", portrait ? "profile-portrait" : "");
  photo.alt = "";
  const defaultSrc = "assets/forum-avatars/carp.webp";
  const src = portrait ? "assets/portraits/night-nurse.webp"
    : filename ? "assets/forum-avatars/" + filename + ".webp" : defaultSrc;
  if (src !== defaultSrc) {
    photo.addEventListener("error", () => {
      photo.classList.remove("profile-portrait");
      photo.src = defaultSrc;
    }, { once: true });
  }
  photo.src = src;
  avatar.append(photo);
  return avatar;
}

function showForumBoard(body, params) {
  const query = (params.get("q") ?? "").trim();
  const list = node("ul", "", "forum-thread-list");
  const terms = query ? normalizeSearch(query).split(/\s+/u) : [];
  const accountMatch = terms.length && textMatches(publishedNurseThreads().map(forumThreadKeywords).join(" "), terms);
  const matches = publishedForumThreads().filter(thread => textMatches(forumThreadKeywords(thread), terms));
  const pageCount = Math.max(1, Math.ceil(matches.length / forumPageSize));
  const requestedPage = Number(params.get("page"));
  const page = Number.isInteger(requestedPage) ? Math.max(1, Math.min(pageCount, requestedPage)) : 1;
  const offset = (page - 1) * forumPageSize;
  const origin = forumQuery(query, page);
  for (const thread of matches.slice(offset, offset + forumPageSize)) {
    const row = node("li", "", "forum-row");
    const count = thread.posts.length - 1;
    const badge = node("span", String(count), "forum-reply-count");
    badge.setAttribute("role", "img");
    badge.setAttribute("aria-label", count + " 条回复");
    badge.title = count + " 条回复";
    const detail = node("div", "", "forum-row-main");
    const destination = "thread/" + thread.id + origin;
    const title = link(thread.title, destination, "forum-thread-title");
    const content = thread.posts[0][1].replaceAll("**", "").replace(/\s+/gu, " ");
    const previewLength = thread.id === helpThread.id ? 20 : 70;
    detail.append(title, node("p",
      content.length > previewLength ? content.slice(0, previewLength) + "…" : content, "forum-thread-preview"));
    if (thread.attachment) {
      const thumbnail = node("img", "", "forum-thumb");
      thumbnail.src = thread.attachment.src;
      thumbnail.alt = "";
      thumbnail.loading = "lazy";
      const preview = link("", destination, "forum-thumb-link");
      preview.setAttribute("aria-label", "查看配图：" + thread.title);
      preview.append(thumbnail);
      detail.append(preview);
    }
    const activity = node("span", "", "forum-meta forum-activity");
    const byline = node("span", "", "forum-byline");
    byline.append(forumAvatar(thread.author, thread.posts[0][2]), node("span", thread.author));
    activity.append(byline);
    if (thread.activity) activity.append(node("time", thread.activity));
    row.append(badge, detail, activity);
    list.append(row);
  }
  if (accountMatch) body.append(link("用户 · " + HospitalForum.author, "profile"));
  if (matches.length) body.append(list);
  else if (!accountMatch) body.append(node("p", "没有符合条件的帖子。"), link("查看全部帖子", "forum"));
  if (pageCount > 1) body.append(forumPagination(query, page, pageCount));
}

function markHelpPostRead() {
  if (!openingProgress.helpPostRead) {
    openingProgress.helpPostRead = true;
    save();
  }
}

function showThread(body, id, params) {
  const tools = node("div", "", "forum-thread-tools");
  const query = params.get("q");
  const page = Number(params.get("page"));
  tools.append(link("‹ 返回帖子列表", "forum" + forumQuery(query, page), "forum-back"));
  body.append(tools);
  const thread = threadById.get(id);
  if (!thread) {
    body.append(node("p", "这条帖子找不到了。"));
    return;
  }
  if (id === helpThread.id && forumStep >= 1) {
    const notice = node("section", "", "forum-topic forum-deleted");
    notice.append(node("strong", "404", "forum-error-code"), node("p", HospitalForum.deleted),
      link("查看发帖人资料", "profile"), " · ", link("私信", "inbox"));
    body.append(notice);
    return;
  }
  if (id === helpThread.id) markHelpPostRead();
  const originalOnly = params.get("see_lz") === "1";
  if (thread.posts.length > 1) {
    const toggle = link(originalOnly ? "查看全部楼层" : "只看楼主",
      "thread/" + id + forumQuery(query, page, !originalOnly), "forum-floor-filter");
    tools.append(toggle);
  }
  thread.posts.forEach(([author, text, avatarFile], index) => {
    if (originalOnly && author !== thread.author) return;
    const isHelpPost = id === helpThread.id && index === 0;
    const post = node("article", "", "forum-topic forum-floor");
    const authorPanel = node("div", "", "forum-author");
    const avatar = forumAvatar(author, avatarFile);
    const authorName = author === HospitalForum.author ? link(author, "profile", "forum-user")
      : node("span", author, "forum-user");
    if (author === HospitalForum.author) {
      const avatarLink = link("", "profile", "forum-avatar-link");
      avatarLink.setAttribute("aria-label", "查看" + author + "的资料");
      avatarLink.append(avatar);
      authorPanel.append(avatarLink, authorName);
    } else authorPanel.append(avatar, authorName);
    if (index === 0) authorPanel.append(node("span", "楼主", "forum-author-role"));
    const content = node("div", "", "forum-post-content");
    for (const paragraph of text.split("\n")) {
      const copy = isHelpPost ? paragraph.replace("京海的林一", "**京海的林一**") : paragraph;
      content.append(marked("p", copy, isHelpPost ? "forum-quote" : undefined));
    }
    if (index === 0 && thread.attachment) {
      const figure = node("figure", "", "forum-attachment");
      const photo = node("img");
      photo.src = thread.attachment.src;
      photo.alt = thread.attachment.alt;
      figure.append(photo, node("figcaption", "楼主上传的照片"));
      content.append(figure);
    }
    const floorInfo = node("footer", "", "forum-floor-meta");
    floorInfo.append(node("span", (index + 1) + " 楼"));
    if (index === 0 && thread.activity) floorInfo.append(node("time", thread.activity));
    content.append(floorInfo);
    post.append(authorPanel, content);
    body.append(post);
  });
}

function updateBoardSidebar(board) {
  const sidebar = document.querySelector("#forum-sidebar");
  sidebar.hidden = !board;
  if (!board) return;
  const stats = node("dl", "", "forum-side-stats");
  const published = publishedForumThreads();
  const replyCount = published.reduce((total, thread) => total + thread.posts.length - 1, 0);
  for (const [label, count] of [["主题", published.length], ["回复", replyCount]]) {
    const pair = node("div");
    pair.append(node("dt", label), node("dd", String(count)));
    stats.append(pair);
  }
  sidebar.replaceChildren(node("h2", "本吧信息"), stats);
}

function updateFollowButton() {
  followButton.setAttribute("aria-pressed", String(forumFollowed));
  followButton.textContent = forumFollowed ? "已关注" : "关注";
}

function showProfile(body) {
  const account = node("div", "", "forum-account");
  const avatar = forumAvatar(HospitalForum.author);
  const details = node("div");
  details.append(node("strong", HospitalForum.author), node("p", HospitalForum.signature, "record-origin"));
  account.append(avatar, details, link("私信", "inbox"));
  body.append(account, node("h3", "公开动态"));
  for (const thread of publishedNurseThreads()) {
    const entry = node("article", "", "forum-dynamic");
    entry.append(node("time", thread.activity),
      link(thread.title, "thread/" + thread.id));
    for (const paragraph of thread.posts[0][1].split("\n")) entry.append(marked("p", paragraph));
    entry.append(link((thread.posts.length - 1) + " 条回复", "thread/" + thread.id));
    body.append(entry);
  }
}

function inboxMessage(text, outgoing = false) {
  const row = node("div", "", outgoing ? "pm-message pm-sent" : "pm-message pm-received");
  row.setAttribute("aria-label", outgoing ? "我" : HospitalForum.author);
  row.append(outgoing ? node("span", "我", "pm-self") : forumAvatar(HospitalForum.author),
    marked("p", text, "pm-bubble"));
  return row;
}

function showInbox(body, params) {
  const exchange = nurseMessages[openingProgress.nurseQuestion] ?? nurseMessages[0];
  const list = node("aside", "", "pm-sidebar");
  const contact = node("div", "", "pm-contact");
  const summary = node("div");
  const preview = node("small", "新会话", "pm-preview");
  summary.append(node("strong", HospitalForum.author), preview);
  contact.append(forumAvatar(HospitalForum.author), summary);
  list.append(node("h3", "最近会话"), contact);

  const chat = node("section", "", "pm-chat");
  chat.setAttribute("aria-label", "与" + HospitalForum.author + "的私信");
  const header = node("header", "", "pm-header");
  header.append(forumAvatar(HospitalForum.author), node("strong", HospitalForum.author),
    link("查看主页", "profile", "pm-profile"));
  const log = node("div", "", "pm-history");
  log.setAttribute("role", "log");
  log.setAttribute("aria-label", "聊天记录");
  log.tabIndex = 0;
  const quote = node("details", "", "pm-reference");
  const caption = node("summary");
  caption.append(node("span", "关联帖子"), node("strong", HospitalForum.title));
  quote.append(caption, node("time", HospitalForum.published), marked("p", HospitalForum.post),
    link("查看原帖", "thread/help", "pm-profile"));
  quote.addEventListener("toggle", () => {
    if (quote.open) markHelpPostRead();
  });
  log.append(quote);
  const composer = node("footer", "", "pm-composer");
  chat.append(header, log, composer);
  body.append(list, chat);

  if (forumStep === 0) {
    showInboxQuestions(composer);
    return;
  }
  if (openingProgress.nurseMessageAt) {
    const time = node("time", openingProgress.nurseMessageAt.slice(11, 16), "pm-time");
    time.dateTime = openingProgress.nurseMessageAt;
    log.append(time);
  }
  log.append(inboxMessage(exchange.question, true), node("small", "已读", "pm-receipt"));
  for (const line of exchange.reply) log.append(inboxMessage(line));
  const blocked = node("p", HospitalForum.blocked, "pm-blocked");
  if (albumArchiveOpened || params.has("attach")) {
    log.append(blocked, node("h3", "林一的调查通信", "pm-divider"));
    showInboxFollowup(log, composer, params, preview);
  } else composer.append(blocked);
  const received = log.querySelectorAll(".pm-received .pm-bubble");
  preview.textContent = received[received.length - 1].textContent;
  requestAnimationFrame(() => { log.scrollTop = log.scrollHeight; });
}

function showInboxQuestions(composer) {
  const form = node("form", "", "pm-draft");
  const choices = node("div", "", "pm-choices");
  choices.setAttribute("role", "group");
  choices.setAttribute("aria-label", "快捷消息");
  const draft = node("output", "选择一条消息…", "pm-draft-text");
  const send = button("发送", "submit");
  send.className = "pm-send";
  send.disabled = true;
  let selected;
  nurseMessages.forEach(({question}, index) => {
    const choice = button(question);
    choice.setAttribute("aria-pressed", "false");
    choice.addEventListener("click", () => {
      selected = index;
      for (const option of choices.children) option.setAttribute("aria-pressed", String(option === choice));
      draft.textContent = question;
      send.disabled = false;
    });
    choices.append(choice);
  });
  form.append(choices, draft, send);
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (selected === undefined || forumStep !== 0) return;
    CaseDesk.collect("post", "京海街坊 · 02:47", helpThread.author + "\n" + helpThread.posts[0][1], "thread/help");
    openingProgress.nurseQuestion = selected;
    openingProgress.nurseMessageAt = document.querySelector(".taskbar-clock").dateTime;
    forumStep = 1;
    save();
    render(true);
    const log = page.querySelector(".pm-history");
    if (!log || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const preview = page.querySelector(".pm-preview");
    preview.textContent = "我：" + nurseMessages[selected].question;
    const arrivals = Array.from(page.querySelectorAll(".pm-received, .pm-blocked"))
      .slice(0, nurseMessages[selected].reply.length + 1);
    arrivals.forEach((item, index) => {
      item.hidden = true;
      setTimeout(() => {
        if (!item.isConnected) return;
        const atBottom = log.scrollHeight - log.clientHeight - log.scrollTop < 32;
        item.hidden = false;
        if (item.matches(".pm-received")) preview.textContent = item.querySelector(".pm-bubble").textContent;
        if (atBottom) log.scrollTop = log.scrollHeight;
      }, 600 + index * 1150);
    });
  });
  composer.append(form);
}

function showInboxFollowup(log, composer, params, preview) {
  for (const {url, reply} of openingProgress.inboxLinks ?? []) {
    log.append(inboxMessage(url, true), inboxMessage(reply));
  }
  if (albumMessageForwarded) {
    log.append(inboxMessage("我看到这个账号发了三句话，时间是 " + albumMessageDate + "。\n\n" + albumMessage, true),
      inboxMessage("三点十六……我发完帖才过了半个钟头。\n她以前也在这个点给我发过消息。我手机里还留着，你想看看吗？"));
    if (!correspondenceAuthorized) {
      const request = button("请求林一共享往来记录");
      request.addEventListener("click", () => {
        correspondenceAuthorized = true;
        save();
        render(true);
      });
      composer.append(request);
    } else {
      log.append(inboxMessage("可以给你看。是我自己的聊天备份。里面有我妈的消息，也有那个账号发来的。"),
        tabLink("打开林一授权的通信记录", "correspondence"));
    }
    return;
  }
  const form = node("form", "", "pm-share");
  const label = node("label", "给林一捎个网页");
  const source = node("input");
  source.id = label.htmlFor = "inbox-source";
  source.required = true;
  source.placeholder = "粘贴游戏地址栏里的网址";
  const attached = params.get("attach");
  if (["alumni/birthday", "album/private", "blog/update"].includes(attached)) {
    const [section, id] = attached.split("/");
    source.value = addressFor(section, id, new URLSearchParams());
  }
  const send = button("发送网页", "submit");
  send.className = "pm-send";
  form.append(label, source, send);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const routes = evidenceLinks(source.value.trim());
    if (albumArchiveOpened && (routes.has("album/sealed") || routes.has("blog/update"))) {
      albumMessageForwarded = true;
      save();
      render(true);
      return;
    }
    let reply = "我这边只能看一眼。把你想让我读的那条原文单独发过来，好吗？";
    if (routes.has("alumni/birthday")) reply = "这是我交给校友会的。那年蜡烛断了一截，小萍坚持也要点上。你在哪儿看到她最近写的东西了？";
    else if (albumAccountOpen && routes.has("album/private")) reply = "这件蓝外套我认得。可这批照片很早就上传了。你看见她留字了吗？";
    else if (routes.has("school/memorial")) reply = "校刊那篇我读过。那是二〇二三年的事了。你说的消息是什么时候写的？";
    const url = source.value.trim();
    (openingProgress.inboxLinks ??= []).push({url, reply});
    save();
    log.append(inboxMessage(url, true), inboxMessage(reply));
    preview.textContent = reply;
    source.value = "";
    log.scrollTop = log.scrollHeight;
  });
  composer.append(form);
}

function careerPortrait(profile, small = false) {
  const image = node("img", "", small ? "professional-mini-avatar" : "professional-avatar");
  image.src = "assets/portraits/" + profile.portrait;
  image.alt = small ? "" : profile.name + " · 职业档案头像";
  return image;
}

function careerSearchForm(query = "") {
  const form = node("form", "", "professional-search");
  form.setAttribute("role", "search");
  form.setAttribute("aria-label", "领英会员搜索");
  const input = node("input");
  input.type = "search";
  input.setAttribute("aria-label", "姓名");
  input.placeholder = "请输入完整姓名";
  input.maxLength = 160;
  input.required = true;
  input.value = query;
  form.append(input, button("搜索", "submit"));
  form.addEventListener("submit", event => {
    event.preventDefault();
    const name = input.value.trim();
    if (name) goBrowser("#career?" + new URLSearchParams({q: name}));
  });
  return form;
}

function showCareerHome(body, query) {
  const home = node("section", "", "professional-card professional-search-home");
  const heading = node("h2", "查找公开档案");
  heading.tabIndex = -1;
  home.append(heading, careerSearchForm(query));
  if (query) {
    const match = Object.entries(careerProfiles).find(([, profile]) =>
      profile.aliases.some(alias => searchKey(alias) === searchKey(query)));
    if (match) {
      const [id, profile] = match;
      const result = link("", "career/" + id, "professional-search-result");
      const info = node("span");
      info.append(node("strong", profile.displayName ?? profile.name));
      if (profile.headline) info.append(node("span", profile.headline));
      if (profile.location) info.append(node("small", profile.location));
      result.append(careerPortrait(profile, true), info);
      home.append(result);
    } else home.append(node("p", "没有找到对应的公开档案。"));
  }
  body.append(home);
}

function careerSectionLinks(container, links = []) {
  for (const [label, route, photo, description] of links) {
    const anchor = tabLink(label, route, "professional-link");
    if (photo) {
      const image = node("img");
      image.src = "assets/press/" + photo + ".webp";
      image.alt = description;
      image.decoding = "async";
      anchor.classList.add("professional-attachment");
      anchor.prepend(image);
    }
    container.append(anchor);
  }
}

function showCareer(body, profile) {
  const layout = node("div", "", "professional-layout");
  const hero = node("section", "", "professional-card professional-hero");
  const cover = node("div", "", "professional-cover");
  cover.setAttribute("aria-hidden", "true");
  const intro = node("div", "", "professional-intro");
  const name = node("h2", profile.displayName ?? profile.name);
  name.tabIndex = -1;
  const identity = node("div", "", "professional-identity");
  identity.append(name);
  if (profile.headline) identity.append(node("p", profile.headline));
  const metadata = node("p", "", "professional-location");
  metadata.append(node("span", profile.age + " 岁"));
  if (profile.birthday) {
    const month = Number(profile.birthday.slice(4, 6));
    const day = Number(profile.birthday.slice(6));
    metadata.append(node("span", `生日　${month} 月 ${day} 日`));
  }
  if (profile.affiliation) metadata.append(node("span", profile.affiliation));
  if (profile.location) metadata.append(node("span", profile.location));
  identity.append(metadata);
  if (profile.about) identity.append(node("p", profile.about, "professional-summary"));
  intro.append(careerPortrait(profile), identity);
  if (profile.contact) {
    const contact = contactNumberField(...profile.contact);
    contact.classList.add("professional-contact");
    intro.append(contact);
  }
  hero.append(cover, intro);
  layout.append(hero);

  const directory = node("nav", "", "professional-directory");
  directory.setAttribute("aria-label", "档案目录");
  hero.append(directory);
  for (const section of profile.sections) {
    const card = node("section", "", "professional-card professional-section");
    const heading = node("h3", section.heading);
    heading.tabIndex = -1;
    card.append(heading);
    const jump = button(section.heading);
    jump.onclick = () => {
      heading.focus({preventScroll: true});
      card.scrollIntoView({block: "start"});
    };
    directory.append(jump);
    for (const entry of section.entries ?? []) {
      const row = node("div", "", "professional-entry");
      if (entry.title) row.append(node("h4", entry.title));
      if (entry.organization && entry.title !== entry.organization) row.append(node("p", entry.organization));
      if (entry.detail) row.append(node("p", entry.detail));
      if (entry.date) row.append(node("p", entry.date, "professional-meta"));
      if (entry.note) row.append(node("p", entry.note, "professional-note"));
      if (entry.fields) {
        const fields = node("dl", "", "professional-fields");
        for (const [label, value] of entry.fields) fields.append(node("dt", label), node("dd", value));
        row.append(fields);
      }
      careerSectionLinks(row, entry.links);
      card.append(row);
    }
    if (section.post) {
      const post = node("article", "", "professional-post");
      const author = node("header");
      const byline = node("div");
      byline.append(node("strong", profile.name), node("small", profile.headline));
      author.append(careerPortrait(profile, true), byline);
      post.append(author, marked("p", section.post.text));
      card.append(post);
    }
    layout.append(card);
  }
  body.append(layout);
}

function showDirectory(body) {
  body.append(node("p", "院区信息 · 更新于 2026 年 3 月", "record-origin"));
  body.append(node("h3", "东院区住院部"), marked("p", "**松桥路 18 号**。住院探视请从东门登记。"));
  renderWebBlocks(body, [["image", caseImages.campus, "东院区住院部 · 东门接转入口。"]], "directory");
}

function rememberReadingPosition() {
  const view = visits[visitIndex]?.view;
  if (!view) return;
  view.y = window.scrollY;
  view.details = [...page.querySelectorAll("details")].map(element => element.open);
  view.slide = page.querySelector('.company-controls [aria-pressed="true"]')?.textContent;
}

function restoreReadingPosition(view) {
  if (!view) return;
  page.querySelectorAll("details").forEach((element, index) => {
    if (view.details?.[index] !== undefined) element.open = view.details[index];
  });
  if (view.slide) {
    [...page.querySelectorAll(".company-controls button")].find(button => button.textContent === view.slide)?.click();
  }
  window.scrollTo(0, view.y);
}

function syncVisit(desktopRoute) {
  const route = location.hash;
  const key = history.state?.visitKey;
  const previous = visits[visitIndex];
  if (previous && previous.key === key && previous.route === route) return false;
  rememberReadingPosition();
  const index = key ? visits.findIndex(visit => visit.key === key && visit.route === route) : -1;
  if (index >= 0) {
    visitIndex = index;
    const {tab, view} = visits[index];
    if (tab) {
      if (!browserTabs.includes(tab)) browserTabs.push(tab);
      activeTab = tab;
      tab.view = view;
    }
  } else {
    if (!desktopRoute && !activeTab) {
      activeTab = {};
      browserTabs.push(activeTab);
    }
    const tab = desktopRoute ? undefined : activeTab;
    if (tab && tab.route !== route) tab.view = {y: 0};
    const visit = {route, tab, view: tab?.view, key: Math.random().toString(36).slice(2)};
    visits.splice(++visitIndex, visits.length, visit);
    // Browsers may evict the oldest native entries during a long investigation.
    const expired = visits.length - history.length;
    if (expired > 0) {
      visits.splice(0, expired);
      visitIndex -= expired;
    }
    history.replaceState({visitKey: visit.key}, "");
  }
  return true;
}

function nextVisit(direction) {
  const current = visits[visitIndex];
  for (let i = visitIndex + direction; visits[i]; i += direction) {
    const visit = visits[i];
    if (isBrowserPage(visit.route) && browserTabs.includes(visit.tab) && (visit.tab !== current.tab || visit.route !== current.route)) return i;
  }
  return -1;
}

function syncTabs(route, title) {
  activeTab.route = route;
  activeTab.title = title;
  visits[visitIndex].title = title;
  for (const [control, direction, label] of [[backButton, -1, "后退"], [forwardButton, 1, "前进"]]) {
    const target = visits[nextVisit(direction)];
    control.disabled = !target;
    control.title = target ? label + " · " + target.title : label;
  }
  tabStrip.replaceChildren();
  for (const tab of browserTabs) {
    const selected = tab === activeTab;
    const tabRow = node("div", "", "browser-tab" + (selected ? " active" : ""));
    const select = button(tab.title);
    select.className = "browser-tab-title";
    if (/^#company(?:[/?]|$)/.test(tab.route)) select.prepend(companyMark());
    select.title = tab.title;
    select.setAttribute("aria-pressed", String(selected));
    select.addEventListener("click", () => {
      if (tab === activeTab) return;
      activeTab = tab;
      goBrowser(tab.route);
    });
    const close = button("×");
    close.className = "browser-tab-close";
    close.setAttribute("aria-label", "关闭标签页：" + tab.title);
    close.addEventListener("click", () => closeTab(tab));
    tabRow.append(select, close);
    tabStrip.append(tabRow);
  }
  tabStrip.querySelector(".active")?.scrollIntoView({ block: "nearest", inline: "nearest" });
}

function goBrowser(route) {
  if (launchMapRoute(route)) return;
  if (location.hash !== route) {
    location.hash = route;
  } else {
    if (route !== "#desktop" && visits[visitIndex]?.tab !== activeTab) {
      history.pushState(null, "", location.href);
    }
    render(true);
  }
}

function openTab(destination) {
  const route = "#" + (destination ?? "start");
  if (launchMapRoute(route)) return;
  const existing = destination && browserTabs.find(tab => tab.route === route);
  if (existing) {
    activeTab = existing;
    goBrowser(route);
    return;
  }
  activeTab = {title: "新标签页"};
  browserTabs.push(activeTab);
  goBrowser(route);
}

function closeTab(tab) {
  const index = browserTabs.indexOf(tab);
  browserTabs.splice(index, 1);
  if (tab !== activeTab) {
    syncTabs(activeTab.route, activeTab.title);
    return;
  }
  activeTab = visits[nextVisit(-1)]?.tab ?? browserTabs[index] ?? browserTabs.at(-1);
  goBrowser(activeTab?.route ?? "#desktop");
}

function changeBrowserHistory(direction) {
  const next = nextVisit(direction);
  if (next >= 0) history.go(next - visitIndex);
}

function prepareDesktopNoticeAudio() {
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!Context) return;
  try {
    desktopNoticeAudio ??= new Context();
    if (desktopNoticeAudio.state !== "running") desktopNoticeAudio.resume().catch(() => {});
  } catch { /* The visual notification also works without an audio device. */ }
}

function playDesktopNoticeChime() {
  prepareDesktopNoticeAudio();
  const audio = desktopNoticeAudio;
  if (!audio) return;
  desktopNoticeAudio = undefined;
  const start = audio.currentTime;
  for (const [offset, frequency, duration] of [[0, 659.25, .32], [.14, 880, .46]]) {
    const time = start + offset;
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    tone.frequency.value = frequency;
    volume.gain.setValueAtTime(0, time);
    volume.gain.linearRampToValueAtTime(.15, time + .012);
    volume.gain.exponentialRampToValueAtTime(.0001, time + duration);
    tone.connect(volume).connect(audio.destination);
    tone.start(time);
    tone.stop(time + duration);
  }
  // Discard suspended notes as well, so a later interaction cannot play an old alert.
  setTimeout(() => audio.close().catch(() => {}), 850);
}

function renderDesktopNotice() {
  const arrival = openingProgress.openingNoticeAt;
  const isResumeNotice = !arrival && Boolean(resumeRoute || forumStep || ending);
  desktopNotice.querySelector(".desktop-alert-open").onclick = isResumeNotice ? resumeInvestigation : () => openTab("forum");
  desktopNoticeClose.hidden = !isResumeNotice;
  if (isResumeNotice && openingProgress.resumeNoticeDismissed) {
    desktopNotice.hidden = true;
    return;
  }
  if (isResumeNotice) {
    desktopNotice.querySelector("small").textContent = "Microsoft Edge · 上次调查";
    const [site, record = ""] = resumeRoute.slice(1).split("?")[0].split("/");
    desktopNotice.querySelector("strong").textContent = webSites[site]?.pages?.[record]?.title || sections[site] ||
      (ending ? WebContacts.endings[ending].title : "京海街坊 · 站内私信");
    desktopNotice.querySelector("span").textContent = "回到调查";
  } else {
    desktopNotice.querySelector("small").textContent = HospitalForum.name + " · 热帖 · " + HospitalForum.published.slice(-5);
    desktopNotice.querySelector("strong").textContent = HospitalForum.title;
    desktopNotice.querySelector("span").textContent = "进入贴吧";
  }
  function reveal() {
    desktopNotice.hidden = false;
    if (!arrival || openingProgress.openingNoticePresented) return;
    openingProgress.openingNoticePresented = true;
    save();
    playDesktopNoticeChime();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      desktopNotice.animate([{opacity: 0, transform: "translateY(12px)"}, {opacity: 1, transform: "translateY(0)"}],
        {duration: 240, easing: "ease-out"});
    }
  }
  const remaining = (arrival ?? 0) - Date.now();
  if (remaining > 0) {
    desktopNotice.hidden = true;
    desktopNoticeTimer = setTimeout(reveal, remaining);
  } else {
    reveal();
  }
}

function render(focusHeading = false) {
  document.querySelector(".family-viewer[open]")?.close();
  clearTimeout(desktopNoticeTimer);
  if (typeof GameHome !== "undefined" && GameHome.update()) {
    desktopGuide.close();
    hideDesktopMap();
    lastRenderedHash = location.hash;
    return;
  }
  const { section, id, params } = getRoute();
  if (section === "map") {
    const background = lastRenderedHash && lastRenderedHash !== "#home" ? lastRenderedHash : "#desktop";
    history.replaceState(history.state, "", new URL(background, location.href));
    if (lastRenderedHash !== background) render();
    showDesktopMap(params.get("q"));
    return;
  }
  if (activeCall && activeCall.route !== location.hash) endContactCall();
  if (section === "blog" && (id?.startsWith("ping-") || id === "fengping" || id === "fengru")) {
    const hash = "#" + blogRoute(id);
    if (location.hash !== hash) history.replaceState(history.state, "", new URL(hash, location.href));
  }
  const visitChanged = syncVisit(section === "desktop");
  const routeChanged = location.hash !== lastRenderedHash;
  if (routeChanged) hideDesktopMap();
  if (routeChanged) stopCaseMusic();
  lastRenderedHash = location.hash;
  const inArchiveHome = section === "archive" && !id;
  if (!inArchiveHome) closeArchiveAltar();
  desktop.hidden = section !== "desktop";
  browser.hidden = !desktop.hidden;
  if (routeChanged && !contactsPanel.hidden) setPanel(contactsPanel, false);
  if (browser.hidden && !bookmarksPanel.hidden) setPanel(bookmarksPanel, false);
  updateEdgeButton();
  if (section === "desktop") {
    document.title = "地狱无门 · 桌面";
    if (focusHeading) desktop.querySelector("[data-open-browser]").focus();
    if (desktopGuide.show()) desktopNotice.hidden = true;
    else renderDesktopNotice();
    return;
  }
  desktopGuide.close();

  const query = (params.get("q") ?? "").trim().slice(0, 160);
  if (section === "search" && query && !activeTab.view.searchRecorded) {
    activeTab.view.searchRecorded = true;
    rememberSearch(query);
  }
  const sitePages = webSites[section]?.pages;
  const webPage = sitePages && Object.hasOwn(sitePages, id ?? "") ? sitePages[id ?? ""] : undefined;
  if (routeChanged) {
    resumeRoute = location.hash;
    if ((section === "forum" && !params.size) || (section === "thread" && id === helpThread.id)) {
      delete openingProgress.openingNoticeAt;
      delete openingProgress.openingNoticePresented;
      desktopNoticeAudio?.close().catch(() => {});
      desktopNoticeAudio = undefined;
    }
    const route = section + "/" + id;
    if (readingSources.has(route) && canReadV3Page(webPage?.access) && (section !== "archive" || archiveSessionOpen)) readSources.add(route);
    save();
  }
  const inPress = section === "press" && webPage;
  const inInstitution = institutionSections.has(section) && (webPage || section === "directory");
  const inV3Site = webSites[section]?.skin && webPage;
  const inArchiveLogin = section === "archive" && Boolean(webPage) && (id === "login" || !archiveSessionOpen);
  const inAlbumLogin = section === "album" && (id === "login" || (!albumAccountOpen && ["sealed", "private", "overtime"].includes(id)));
  const title = inArchiveLogin ? webSites.archive.pages.login.title
    : inAlbumLogin ? webSites.album.pages.login.title
    : section === "endings" && !canViewEnding(id) ? "消息回执" : webPage?.title ?? {
    start: "新标签页",
    search: "搜索结果",
    forum: query ? "吧内搜索结果" : "全部帖子",
    thread: id === helpThread.id && forumStep ? "帖子已删除" : threadById.get(id)?.title ?? "帖子不存在",
    profile: HospitalForum.author + " · 个人主页",
    inbox: "站内私信",
    career: careerProfiles[id]?.title ?? "LinkedIn",
    directory: "查找院区",
  }[section] ?? "页面未找到";

  const tabTitle = section === "company" && id === "workspace" && openingProgress.companySignedIn && params.has("doc")
    ? bolanOfficeFile(params).title
    : section === "search" && query ? query + " · 搜索" : title;
  syncTabs(location.hash, tabTitle);
  document.title = title + " · " + sections[section];
  const address = addressFor(section, id, params);
  currentAddressText = section === "search" && query ? query : address;
  browserAddress.value = currentAddressText;
  const header = node("header", "", "source-header");
  const heading = node("h2", title);
  heading.tabIndex = -1;
  header.append(node("p", sections[section]), heading);
  const body = node("div", "", "source-body");
  page.dataset.section = section;
  const onForum = forumPages.has(section);
  if (onForum) forumSearch.elements.q.value = section === "forum" ? query : "";
  const edgeHome = section === "start" || section === "search";
  browser.classList.toggle("forum-window", onForum);
  browser.classList.toggle("forum-inbox-window", section === "inbox");
  browser.classList.toggle("edge-home", edgeHome);
  browser.classList.toggle("professional-window", section === "career");
  browser.classList.toggle("press-window", Boolean(inPress));
  browser.classList.toggle("institution-window", Boolean(inInstitution));
  browser.classList.toggle("v3-window", Boolean(inV3Site));
  browser.classList.toggle("archive-login-window", inArchiveLogin);
  browser.classList.toggle("story-web-window", Boolean(webSites[section]) && !inPress && !inInstitution && !inV3Site && !inArchiveLogin);

  const publicBoard = section === "forum" || (section === "thread" && id !== helpThread.id);
  browser.classList.toggle("single-site-window", !publicBoard && !edgeHome);
  let focusTarget = heading;
  if (inArchiveLogin) {
    focusTarget = renderArchiveLogin(page);
  } else if (inPress) {
    focusTarget = renderPressArticle(page, webPage);
  } else if (inInstitution) {
    page.replaceChildren();
    focusTarget = renderInstitutionSite(page, section, id, params, content => {
      if (section === "directory") showDirectory(content);
      else renderWebPage(content, section, id, params);
    });
  } else if (inV3Site) {
    focusTarget = renderV3Site(page, section, id, params, title);
  } else {
    renderStandardPage(body, section, id, query, params, webPage);
    if (section === "career" || edgeHome) {
      page.replaceChildren(body);
      focusTarget = body.querySelector("h2");
    } else {
      page.replaceChildren(header, body);
      if (section === "diary" && webPage) focusTarget = body.querySelector(".diary-page-title");
    }
  }
  tidyMainPage(page, section, id);
  if (section === "thread" || section === "campus" || (section === "school" && id === "transfer-thread")) {
    enablePostPhotos(page.querySelector(".source-body"));
  }
  rememberVisibleContacts();
  CaseDesk.visit(section, id, params, tabTitle, webPage);
  const bookmarkRoute = section === "blog" && id?.startsWith("ping-") ? blogRoute(id) : addressRoute(address);
  activeBookmark = bookmarkRoute ? {route: bookmarkRoute, title: tabTitle} : undefined;
  updateBookmarkButton();
  for (const tab of document.querySelectorAll("[data-page]")) {
    if (tab.dataset.page === (onForum ? "forum" : section)) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
  }
  updateBoardSidebar(publicBoard);
  updateFollowButton();
  if (focusHeading) {
    focusTarget?.focus({ preventScroll: true });
  }
  if (visitChanged) restoreReadingPosition(activeTab.view);
  if (inArchiveHome && !inArchiveLogin && !archiveAltarSeen) openArchiveAltar();
}

function renderStandardPage(body, section, id, query, params, webPage) {
  if (section === "start") showStart(body);
  else if (section === "search") showSearch(body, query);
  else if (section === "career") {
    if (id) showCareer(body, careerProfiles[id]);
    else showCareerHome(body, query);
  } else if (section === "forum") showForumBoard(body, params);
  else if (section === "thread") showThread(body, id, params);
  else if (section === "profile") showProfile(body);
  else if (section === "inbox") showInbox(body, params);
  else if (section === "album" && webPage && id !== "blog") {
    if (id === "login" || (!albumAccountOpen && ["sealed", "private", "overtime"].includes(id))) {
      renderAlbumLogin(body, id === "login" ? "album/sealed" : "album/" + id);
    } else if (id === "sealed") {
      renderSealedAlbum(body);
      renderCaseMusic(body, "旧照片", "album-score.mp3");
    } else {
      renderPhotoAlbum(body, id);
      if (!id) renderCaseMusic(body, "旧照片", "album-score.mp3");
    }
  }
  else if (section === "diary" && webPage) {
    if (canReadV3Page(webPage.access)) renderDiaryBook(body, id);
    else renderV3AccessNotice(body, webPage.access);
  }
  else if (webPage) {
    renderRecordsSite(body, section, id, params, content => renderWebPage(content, section, id, params));
  }
  else body.append(node("p", "找不到这个地址。"));
}

function initFontSize() {
  // 字号跟随本机，不随调查存档切换或清除。
  const key = "escape-hospital-font-size";
  const toggle = document.getElementById("font-size-toggle");
  const choices = [...fontSizePanel.querySelectorAll('input[type="radio"]')];
  const toolbar = browser.querySelector(".browser-chrome");
  function apply(value) {
    const choice = choices.find(input => input.value === value) ?? choices.find(input => input.defaultChecked);
    choice.checked = true;
    toggle.title = "调整字号（当前为" + choice.labels[0].textContent + "）";
    toggle.setAttribute("aria-label", toggle.title);
    const root = document.documentElement;
    if (root.dataset.fontSize === choice.value) return;

    // 保持正在读的段落与浏览器顶栏的距离，避免上方内容重排后丢失位置。
    let anchor;
    if (!browser.hidden && window.scrollY > 0) {
      const top = toolbar.getBoundingClientRect().bottom + parseFloat(getComputedStyle(root).fontSize);
      anchor = [...page.querySelectorAll("h1,h2,h3,p,blockquote,figure,li,tr")].find(element => {
        const rect = element.getBoundingClientRect();
        return rect.bottom > top && rect.top < window.innerHeight;
      });
    }
    const offset = () => anchor.getBoundingClientRect().top - toolbar.getBoundingClientRect().bottom;
    const before = anchor && offset();
    root.dataset.fontSize = choice.value;
    if (anchor) window.scrollBy(0, offset() - before);
  }
  let stored;
  try { stored = localStorage.getItem(key); } catch {}
  apply(stored);
  fontSizePanel.addEventListener("change", event => {
    apply(event.target.value);
    try { localStorage.setItem(key, event.target.value); } catch {}
  });
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) apply(event.newValue);
  });
}

function setStartMenu(open) {
  startMenu.hidden = !open;
  startMenuButton.setAttribute("aria-expanded", String(open));
}

function showDesktopMap(query, opener = document.activeElement) {
  if (mapWindow.hidden) mapOpener = opener;
  setStartMenu(false);
  for (const panel of panels.keys()) {
    if (!panel.hidden) setPanel(panel, false);
  }
  const value = (query ?? openingProgress.mapQuery ?? "").trim().slice(0, 160);
  if (value !== (openingProgress.mapQuery ?? "")) {
    openingProgress.mapQuery = value;
    save();
  }
  mapWindow.hidden = false;
  updateEdgeButton();
  for (const shortcut of mapShortcuts) shortcut.setAttribute("aria-expanded", "true");
  mapContent.replaceChildren();
  PostcodeMap.mount(mapContent, value, showDesktopMap);
  mapContent.scrollTop = 0;
  document.getElementById("map-lookup-input").focus({preventScroll: true});
}

function hideDesktopMap(restoreFocus = false) {
  if (mapWindow.hidden) return;
  mapWindow.hidden = true;
  updateEdgeButton();
  for (const shortcut of mapShortcuts) shortcut.setAttribute("aria-expanded", "false");
  if (restoreFocus) {
    const target = mapOpener && mapOpener !== document.body && mapOpener.getClientRects().length
      ? mapOpener : document.querySelector(".taskbar-button[data-open-map]");
    target.focus({preventScroll: true});
  }
  mapOpener = undefined;
}

function launchMapRoute(route, opener) {
  if (!/^#map(?:\?|$)/.test(route)) return false;
  const query = new URLSearchParams(route.slice("#map".length));
  showDesktopMap(query.get("q"), opener);
  return true;
}

function setPanel(panel, open) {
  if (open) hideDesktopMap();
  panel.hidden = !open;
  for (const toggle of panels.get(panel)) toggle.setAttribute("aria-expanded", String(open));
  if (open && panel === contactsPanel) {
    phoneSaveNotice.textContent = "";
    contactsPanel.querySelector('[aria-selected="true"]').focus({preventScroll: true});
  } else if (open) {
    bookmarkFilter.value = "";
    filterBookmarks();
    (bookmarkFilter.hidden ? document.getElementById("bookmarks-close") : bookmarkFilter).focus({preventScroll: true});
  }
}

function closePanel(panel) {
  setPanel(panel, false);
  (panel === contactsPanel ? phoneOpener : bookmarksToggle).focus({preventScroll: true});
}

document.getElementById("phone-close").addEventListener("click", () => closePanel(contactsPanel));
document.getElementById("bookmarks-close").addEventListener("click", () => closePanel(bookmarksPanel));
startMenuButton.addEventListener("click", () => setStartMenu(startMenu.hidden));
for (const [panel, toggles] of panels) {
  for (const toggle of toggles) {
    toggle.addEventListener("click", () => {
      if (panel === contactsPanel && panel.hidden) phoneOpener = toggle;
      setPanel(panel, panel.hidden);
    });
  }
}
document.addEventListener("click", event => {
  if (!event.target.closest("#desktop-start, #start-menu-button")) setStartMenu(false);
  if (event.target.closest(".taskbar-font")) return;
  const path = event.composedPath();
  for (const [panel, toggles] of panels) {
    if (panel === contactsPanel && path.includes(phoneOpener)) continue;
    if (!panel.hidden && !toggles.some(toggle => path.includes(toggle)) && (!path.includes(panel) || event.target.closest("a"))) {
      setPanel(panel, false);
    }
  }
});
document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || document.querySelector("dialog[open]") || fontSizePanel.matches(":popover-open")) return;
  if (!startMenu.hidden) {
    setStartMenu(false);
    startMenuButton.focus();
    return;
  }
  if (!mapWindow.hidden) hideDesktopMap(true);
  for (const panel of panels.keys()) {
    if (!panel.hidden) closePanel(panel);
  }
});
function resumeInvestigation() {
  const firstPage = openingProgress.openingNoticeAt ? "#start" : "#thread/help";
  const route = isBrowserPage(activeTab?.route) ? activeTab.route : resumeRoute;
  goBrowser(route || (ending ? "#endings/" + ending : forumStep ? "#inbox" : firstPage));
}
desktopNoticeClose.addEventListener("click", () => {
  openingProgress.resumeNoticeDismissed = true;
  desktopNotice.hidden = true;
  save();
  desktop.querySelector("[data-open-browser]").focus({preventScroll: true});
});
function updateEdgeButton() {
  const foreground = !browser.hidden && mapWindow.hidden;
  taskbarEdge.setAttribute("aria-pressed", String(foreground));
  taskbarEdge.setAttribute("aria-label", foreground ? "最小化 Microsoft Edge" : "打开 Microsoft Edge");
}
function toggleBrowserWindow() {
  if (!mapWindow.hidden) {
    hideDesktopMap();
    if (!browser.hidden) {
      taskbarEdge.focus({preventScroll: true});
      return;
    }
  }
  if (browser.hidden) resumeInvestigation();
  else goBrowser("#desktop");
}
taskbarEdge.addEventListener("click", toggleBrowserWindow);
document.querySelector("#browser-minimize").addEventListener("click", () => goBrowser("#desktop"));
for (const shortcut of document.querySelectorAll("[data-open-browser]")) {
  shortcut.addEventListener("click", () => {
    setStartMenu(false);
    resumeInvestigation();
  });
}
for (const shortcut of mapShortcuts) {
  shortcut.addEventListener("click", () => {
    if (shortcut.classList.contains("taskbar-button") && !mapWindow.hidden) hideDesktopMap(true);
    else showDesktopMap(null, shortcut);
  });
}
document.getElementById("map-close").addEventListener("click", () => hideDesktopMap(true));
document.querySelector("#browser-close").addEventListener("click", () => goBrowser("#desktop"));
followButton.addEventListener("click", () => {
  forumFollowed = !forumFollowed;
  save();
  updateFollowButton();
});
document.querySelector("#browser-new-tab").addEventListener("click", () => openTab());
backButton.addEventListener("click", () => changeBrowserHistory(-1));
forwardButton.addEventListener("click", () => changeBrowserHistory(1));
document.addEventListener("click", event => {
  const anchor = event.target.closest("a");
  if (!anchor || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (launchMapRoute(anchor.hash, anchor)) {
    event.preventDefault();
  } else if (mapWindow.contains(anchor) && anchor.hash) {
    event.preventDefault();
    hideDesktopMap(anchor.hash === location.hash);
    if (anchor.hash !== location.hash) openTab(anchor.hash.slice(1));
  } else if (anchor.hasAttribute("data-new-tab")) {
    event.preventDefault();
    openTab(anchor.hash.slice(1));
  }
});
omnibox.addEventListener("submit", event => {
  event.preventDefault();
  const input = browserAddress.value.trim();
  if (input) {
    const destination = addressRoute(input);
    const route = "#" + (destination ?? searchRoute(input));
    if (destination && /^map(?:\?|$)/.test(destination)) browserAddress.value = currentAddressText;
    if (!destination && route === location.hash) rememberSearch(input);
    goBrowser(route);
  }
});
browserAddress.addEventListener("focus", () => browserAddress.select());
browserAddress.addEventListener("keydown", event => {
  if (event.key === "Escape") browserAddress.value = currentAddressText;
});
document.addEventListener("keydown", event => {
  if (!browser.hidden && mapWindow.hidden && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "l") {
    event.preventDefault();
    browserAddress.focus();
    browserAddress.select();
  }
});

window.addEventListener("popstate", () => render(true));
window.addEventListener("hashchange", () => {
  if (lastRenderedHash !== location.hash) render(true);
});
window.addEventListener("pagehide", () => {
  endContactCall();
  if (!GameSaves.isCurrent()) return;
  rememberReadingPosition();
  try {
    sessionStorage.setItem(browserSessionKey, JSON.stringify({
      tabs: browserTabs,
      active: browserTabs.indexOf(activeTab),
      visits: visits.map(visit => ({...visit, tab: visit.tab && browserTabs.indexOf(visit.tab)})),
    }));
  } catch {
    // Navigation still works in memory when session storage is unavailable.
  }
});
page.addEventListener("toggle", rememberVisibleContacts, true);
renderBookmarks();
renderContactDirectory();
render();
