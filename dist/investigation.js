"use strict";

const page = document.querySelector("#case-page");
const bookmarksList = document.querySelector("#browser-bookmarks-list");
const bookmarksToggle = document.querySelector("#browser-bookmarks-toggle");
const bookmarksPanel = document.querySelector("#browser-bookmarks");
const contactsList = document.querySelector("#browser-contacts-list");
const contactsToggle = document.querySelector("#browser-contacts-toggle");
const contactsPanel = document.querySelector("#browser-contacts");
const desktopPhone = document.querySelector("#desktop-phone");
const phoneSaveNotice = document.querySelector("#phone-save-notice");
const dialer = document.querySelector("#browser-dialer");
const phoneKeypad = document.querySelector("#browser-keypad");
const phoneNumber = document.querySelector("#phone-number");
const phoneFeedback = document.querySelector("#phone-feedback");
const browserPanels = [[contactsPanel, contactsToggle], [bookmarksPanel, bookmarksToggle]];
const stateKey = "escape-hospital-web-case-v2";
const bookmarksKey = "escape-hospital-browser-bookmarks";
const watcherAccount = {
  name: "松桥北", joinedAt: "2026-06-23 02:50",
  reply: "帖子里有病人的事，先别到处转。有具体地址可以私发我，我帮你问。",
};
const helpThread = {
  id: "help", author: HospitalForum.author, title: HospitalForum.title,
  category: "求证", posts: [[HospitalForum.author, HospitalForum.post], [watcherAccount.name, watcherAccount.reply]],
};
const familyRumor = {
  id: "lin-family-rumor",
  title: "又有人说林家是家族诅咒了",
  author: "好好睡觉",
  category: "旧闻",
  posts: [
    ["好好睡觉", "先是**王多丽**没了，五月又听说**林海**和几个孩子都住了院。我妈还说他们老宅有东西，我去晚报翻了半天，只看见说是家里人接去休养。"],
    ["午休别找我", "都没说住哪家医院，怎么就传成一家人得了同一种病？"],
  ],
};
const forumThreads = [ForumLegends[0], helpThread, familyRumor, ...ForumLegends.slice(1), ...nurseThreads];
const forumCategories = [...new Set(forumThreads.map(thread => thread.category))];
const featuredThreads = new Set(["ferry-last-stop", "library-receipt", "bridge-sound"]);
const forumViews = { all: "看帖", featured: "精品", photos: "图片" };
const threadById = new Map(forumThreads.map((thread, index) => [thread.id, { ...thread,
  activity: thread.id === helpThread.id ? HospitalForum.published.slice(-5)
    : thread.activity ?? ["23:51", "", "23:40", "23:32", "23:08", "22:54", "22:13", "21:36"][index],
}]));
const desktop = document.querySelector("#desktop-view");
const browser = document.querySelector("#browser-view");
const startMenu = document.querySelector("#desktop-start");
const startMenuButton = document.querySelector("#start-menu-button");
const taskbarEdge = document.querySelector("#taskbar-edge");
const backButton = document.querySelector("#browser-back");
const forwardButton = document.querySelector("#browser-forward");
const omnibox = document.querySelector("#browser-omnibox");
const browserAddress = document.querySelector("#browser-address");
const bookmarkButton = document.querySelector("#browser-bookmark");
const tabStrip = document.querySelector("#browser-tab-strip");
const followButton = document.querySelector("#forum-follow");
let currentAddressText = "";
let lastRenderedHash;
const browserTabs = [];
let activeTab;
let activeBookmark;
const sections = {
  start: "Microsoft Edge",
  search: "京海搜索",
  map: PostcodeMap.region + "地图",
  forum: HospitalForum.name + " · 本地怪谈",
  thread: HospitalForum.name + " · 都市传说板",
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
  family: "press/lin-family", news: "press", relay: "contacts/katty", report: "contacts/report",
  airport: "evidence/pickup", hospital: "directory", messages: "evidence", group: "company",
};
const linYiProfile = {
  name: "林一（Lin Yi）",
  description: "京海 · 2026 届硕士毕业生 · 求职中",
  keywords: "领英 公开档案 求职 京海 回国 留学 海外硕士 林一京海 海岬大学 国际企业管理硕士",
};
const forumPages = new Set(["forum", "thread", "profile", "inbox"]);
const bookmarks = new Map();
const knownContacts = new Set();
const savedPhoneContacts = new Set();
const contactDirectory = new Map([
  ["inbox", HospitalForum.author + " · 站内私信"],
  ...contactIds.map(id => ["contacts/" + id, WebContacts[id].title]),
]);
const pingClues = new Set();
const contactMessages = Object.create(null);
const contactDrafts = Object.create(null);
const readSources = new Set();
let openingProgress = {};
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
let archiveAccessed = archiveSessionOpen;
let activeCall;
let connectTimer;
let phoneNoticeTimer;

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
  if (saved) {
    if (saved.openingProgress && typeof saved.openingProgress === "object" && !Array.isArray(saved.openingProgress)) openingProgress = saved.openingProgress;
    if (typeof saved.resumeRoute === "string" && /^#[a-z]/.test(saved.resumeRoute)) resumeRoute = saved.resumeRoute;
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
      if (contactDirectory.has(route)) knownContacts.add(route);
    }
    for (const id of saved.savedPhoneContacts ?? []) {
      if (WebContacts[id]?.phone && knownContacts.has("contacts/" + id)) savedPhoneContacts.add(id);
    }
    if (forumStep) knownContacts.add("inbox");
    if (pingClues.has("diary")) knownContacts.add("contacts/ping");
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
      if (messages.length || typeof draft === "string" || saved.endingContact === id) knownContacts.add("contacts/" + id);
    }
    if (Object.hasOwn(WebContacts.endings, saved.ending)) ending = saved.ending;
    if (contactIds.includes(saved.endingContact)) endingContact = saved.endingContact;
    reportComplete = saved.reportComplete === true;
    archiveAccessed ||= saved.archiveCredentialsVerified === true;
  }
} catch {}

function save() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({
      resumeRoute, openingProgress, readSources: [...readSources], forumStep, forumFollowed, pingClues: [...pingClues], archiveCredentialsVerified: archiveAccessed,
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

function addPortrait(avatar, person) {
  const photo = node("img", "", "profile-portrait");
  photo.alt = "";
  photo.addEventListener("error", () => photo.remove(), { once: true });
  photo.src = "assets/portraits/" + person + ".webp";
  avatar.append(photo);
}

function getRoute() {
  const [path, query] = location.hash.slice(1).split("?");
  const [section, id] = (Object.hasOwn(legacyRoutes, path) ? legacyRoutes[path] : path).split("/");
  if (!section || section === "desktop") return { section: "desktop" };
  const params = new URLSearchParams(query);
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
  if (!id) return section + query;
  if (section === "thread" && threadById.has(id)) return section + "/" + id + query;
  if (section === "profile" && id === "watcher") return "profile/watcher" + query;
  if (section === "career" && ["lin-yi", "bai-xiaohe"].includes(id)) return "career/" + id + query;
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

function nurseProfileKeywords() {
  return nurseThreads.map(forumThreadKeywords).join(" ");
}

function isPublished(thread) {
  return thread.id !== helpThread.id || forumStep === 0;
}

function searchResults(query) {
  const sites = [
    ["forum", HospitalForum.name, "京海本地论坛，讨论灵异经历、旧闻和都市传说。", [
      ...forumThreads.filter(isPublished).map(forumThreadKeywords),
      nurseProfileKeywords(),
    ]],
    ["career", "LinkedIn", "职业社交网站，可查找个人公开档案和职业动态。", [
      [linYiProfile.name, linYiProfile.description, linYiProfile.keywords].join(" "),
    ]],
    ["directory", "青山康宁疗养中心", "青山康宁的院区与门诊信息。", ["住院部 东院区 西院区 松桥路 榕安路"]],
    ["map", PostcodeMap.region + "地图", "查询岛内街道地址和六位邮编。", PostcodeMap.keywords],
    ...Object.entries(webSites).filter(([, site]) => site.searchable !== false)
      .map(([route, site]) => [route, site.title, site.description, site.keywords ?? []]),
  ];
  return rankCaseSearch(query, sites);
}

function showSearch(body, query) {
  const heading = node("h2", "京海搜索", "edge-search-title");
  heading.tabIndex = -1;
  body.append(heading);
  const results = query ? searchResults(query) : [];
  body.append(node("p", query ? `「${query}」 · ${results.length} 条结果` : "在地址栏输入要搜索的内容。", "search-count"));
  renderCaseSearchHistory(body, query);
  if (!query) return;
  if (!results.length) {
    body.append(node("p", "没有找到相关页面。可以试试完整姓名、机构全称或档案编号。也可先打开相应网站，再用站内搜索。"));
    return;
  }
  const list = node("ol", "", "search-results");
  for (const { destination, title, description, domain } of results) {
    const row = node("li");
    row.append(node("p", domain, "record-origin"),
      tabLink(title, destination, "search-result-link"), node("p", description, "search-excerpt"));
    list.append(row);
  }
  body.append(list);
}

function searchRoute(query) {
  return "search?" + new URLSearchParams({ q: query });
}

function renderCaseSearchHistory(body, current = "") {
  const earlier = recentSearches.filter(query => query !== current);
  if (!earlier.length) return;
  const history = node("div", "", "case-search-history");
  history.append(node("p", "最近搜索", "record-origin"), ...earlier.map(query => link(query, searchRoute(query), "record-link")));
  body.append(history);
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
    ["京海街坊 · 都市传说板", "forum", "怪"], ["京海晚报", "press", "晚"],
    ["LinkedIn", "career", "in"], ["地图 · 地址与邮编查询", "map", "图"],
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
  for (const route of knownContacts) {
    const id = route.split("/")[1];
    const contact = WebContacts[id];
    if (contact?.phone && !savedPhoneContacts.has(id)) continue;
    const item = node("li");
    const link = tabLink(contactDirectory.get(route), route, "browser-contact-link");
    item.append(link);
    if (contact?.phone) {
      link.append(node("span", formatContactNumber(contact.phone), "browser-contact-number"));
      const call = button("拨打");
      call.className = "phone-call-button";
      call.setAttribute("aria-label", "拨打" + contact.title);
      call.addEventListener("click", () => placePhoneCall(id));
      item.append(call);
    }
    links.push(item);
  }
  contactsList.replaceChildren(...links);
}

function formatContactNumber(number) {
  return number.replace(/^(\d{4})(\d{4})$/, "$1 $2");
}

function contactNumberButton(id) {
  const contact = WebContacts[id];
  const number = button(formatContactNumber(contact.phone));
  number.className = "contact-save-number";
  number.title = "双击存入手机通讯录";
  number.setAttribute("aria-label", contact.title + "，" + number.textContent + "，双击存入手机通讯录");
  function saveNumber() {
    const saved = savedPhoneContacts.has(id);
    if (!saved) {
      savedPhoneContacts.add(id);
      save();
      renderContactDirectory();
    }
    phoneSaveNotice.textContent = contact.title + (saved ? " 已在通讯录中" : " 已存入手机通讯录");
    clearTimeout(phoneNoticeTimer);
    phoneNoticeTimer = setTimeout(() => { phoneSaveNotice.textContent = ""; }, 2400);
  }
  number.addEventListener("dblclick", saveNumber);
  number.addEventListener("click", event => {
    if (event.detail === 0) saveNumber(); // Native keyboard or assistive activation.
  });
  return number;
}

function rememberVisibleContacts(section) {
  const previous = knownContacts.size;
  if (section === "inbox") knownContacts.add("inbox");
  if (!page.querySelector(".v3-access-notice")) {
    for (const anchor of page.querySelectorAll('a[href^="#contacts/"], a[href="#inbox"]')) {
      const route = anchor.hash.slice(1).split("?")[0];
      if (contactDirectory.has(route) && anchor.getClientRects().length) {
        knownContacts.add(route);
        const id = route.split("/")[1];
        if (WebContacts[id]?.phone && !anchor.nextElementSibling?.classList.contains("contact-save-number")) {
          anchor.after(contactNumberButton(id));
        }
      }
    }
  }
  if (previous !== knownContacts.size) {
    save();
    renderContactDirectory();
  }
}

function endContactCall() {
  clearTimeout(connectTimer);
  activeCall = undefined;
}

function dialContact(id) {
  if (!knownContacts.has("contacts/" + id) || !WebContacts[id]?.phone || (ending && ending !== "rescued")) return false;
  endContactCall();
  const call = {id, connected: false};
  activeCall = call;
  openTab("contacts/" + id);
  connectTimer = setTimeout(() => {
    if (activeCall !== call) return;
    call.connected = true;
    const route = getRoute();
    if (route.section === "contacts" && route.id === id) render(true);
  }, 700);
  return true;
}

for (const digit of ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "退格"]) {
  const key = button(digit);
  key.addEventListener("click", () => {
    phoneNumber.value = digit === "退格" ? phoneNumber.value.slice(0, -1) : (phoneNumber.value + digit).slice(0, 24);
    phoneFeedback.hidden = true;
  });
  phoneKeypad.append(key);
}
phoneNumber.addEventListener("input", () => { phoneFeedback.hidden = true; });
function placePhoneCall(id) {
  if (dialContact(id)) {
    setBrowserPanel(contactsPanel, contactsToggle, false);
    phoneFeedback.hidden = true;
  } else {
    phoneFeedback.textContent = "无法接通。请核对已取得的号码。";
    phoneFeedback.hidden = false;
  }
}
dialer.addEventListener("submit", event => {
  event.preventDefault();
  const number = phoneNumber.value.normalize("NFKC").replace(/[\s()-]/gu, "");
  const recipient = contactIds.find(id => WebContacts[id].phone === number);
  placePhoneCall(recipient);
});

function renderBookmarks() {
  bookmarksList.replaceChildren();
  if (!bookmarks.size) bookmarksList.append(node("li", "点击地址栏的星星，收藏当前网页。"));
  for (const [route, title] of bookmarks) {
    const item = node("li");
    const [path, query] = route.split("?");
    const [section, id] = path.split("/");
    item.append(tabLink(title, route, "browser-bookmark-link"),
      node("span", addressFor(section, id, new URLSearchParams(query)), "browser-bookmark-address"));
    bookmarksList.append(item);
  }
}

function updateBookmarkButton() {
  bookmarkButton.hidden = !activeBookmark;
  const saved = Boolean(activeBookmark && bookmarks.has(activeBookmark.route));
  bookmarkButton.setAttribute("aria-pressed", String(saved));
  bookmarkButton.title = saved ? "取消收藏" : "收藏此页";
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

function boardRoute(category, query = "", view = "all") {
  const params = new URLSearchParams();
  if (view !== "all") params.set("view", view);
  if (category) params.set("category", category);
  if (query) params.set("q", query);
  return "forum" + (params.size ? "?" + params.toString() : "");
}

function showForumBoard(body, params) {
  const category = params.get("category");
  const query = (params.get("q") ?? "").trim();
  const requestedView = params.get("view");
  const view = Object.hasOwn(forumViews, requestedView) ? requestedView : "all";
  const toolbar = node("div", "", "forum-board-tools");
  const views = node("nav", "", "forum-view-tabs");
  views.setAttribute("aria-label", "帖子视图");
  for (const [value, label] of Object.entries(forumViews)) {
    const tab = link(label, boardRoute("", "", value), "forum-view-tab");
    if (value === view) tab.setAttribute("aria-current", "page");
    views.append(tab);
  }
  const filters = node("nav", "", "forum-filters");
  filters.setAttribute("aria-label", "按主题筛选");
  for (const name of ["", ...forumCategories]) {
    const tab = link(name || "全部主题", boardRoute(name, query, view), "forum-filter");
    if ((!category && !name) || category === name) tab.setAttribute("aria-current", "true");
    filters.append(tab);
  }
  const form = node("form", "", "forum-search");
  form.setAttribute("role", "search");
  const search = node("input");
  search.type = "search";
  search.setAttribute("aria-label", "搜索帖子");
  search.placeholder = "吧内搜索";
  search.maxLength = 60;
  search.value = query;
  form.append(search, button("搜索", "submit"));
  form.addEventListener("submit", event => {
    event.preventDefault();
    location.hash = boardRoute(category, search.value.trim(), view);
  });
  toolbar.append(views, form, filters);
  const list = node("ul", "", "forum-thread-list");
  list.dataset.view = view;
  const terms = query ? normalizeSearch(query).split(/\s+/u) : [];
  const accountMatch = terms.length && !category && view === "all" && textMatches(nurseProfileKeywords(), terms);
  const matches = [...threadById.values()].filter(thread =>
    isPublished(thread) &&
    (view === "all" || (view === "featured" && featuredThreads.has(thread.id)) ||
      (view === "photos" && Boolean(thread.attachment))) &&
    (!category || thread.category === category) &&
    textMatches(forumThreadKeywords(thread), terms));
  for (const thread of matches) {
    const row = node("li", "", "forum-row");
    const count = thread.posts.length - 1;
    const badge = node("span", String(count), "forum-reply-count");
    badge.setAttribute("role", "img");
    badge.setAttribute("aria-label", count + " 条回复");
    badge.title = count + " 条回复";
    const detail = node("div", "", "forum-row-main");
    const title = link(thread.title, "thread/" + thread.id, "forum-thread-title");
    const heading = node("div", "", "forum-row-title");
    heading.append(title, node("span", thread.category, "forum-category"));
    const content = thread.posts[0][1].replaceAll("**", "").replace(/\s+/gu, " ");
    const previewLength = thread.id === helpThread.id ? 20 : 70;
    detail.append(heading, node("p",
      content.length > previewLength ? content.slice(0, previewLength) + "…" : content, "forum-thread-preview"));
    if (thread.attachment) {
      const thumbnail = node("img", "", "forum-thumb");
      thumbnail.src = thread.attachment.src;
      thumbnail.alt = "";
      thumbnail.loading = "lazy";
      const preview = link("", "thread/" + thread.id, "forum-thumb-link");
      preview.setAttribute("aria-label", "查看配图：" + thread.title);
      preview.append(thumbnail);
      detail.append(preview);
    }
    const activity = node("span", "", "forum-meta forum-activity");
    activity.append(node("span", thread.author), node("time", thread.activity));
    row.append(badge, detail, activity);
    list.append(row);
  }
  body.append(toolbar);
  if (accountMatch) body.append(link("用户 · " + HospitalForum.author, "profile"));
  if (matches.length) body.append(list);
  else if (!accountMatch) body.append(node("p", "没有符合条件的帖子。"), link("查看全部帖子", "forum"));
}

function showThread(body, id, params) {
  const tools = node("div", "", "forum-thread-tools");
  tools.append(link("‹ 返回都市传说板", "forum", "forum-back"));
  body.append(tools);
  const thread = threadById.get(id);
  if (!thread) {
    body.append(node("p", "这条帖子找不到了。"));
    return;
  }
  if (id === helpThread.id && forumStep >= 1) {
    const notice = node("section", "", "forum-topic forum-deleted");
    notice.append(node("p", "404 · 该帖已被发帖人删除。"), link("查看发帖人资料", "profile"), link("打开站内私信", "inbox"));
    body.append(notice);
    return;
  }
  const originalOnly = params.get("see_lz") === "1";
  if (thread.posts.length > 1) {
    const toggle = link(originalOnly ? "查看全部楼层" : "只看楼主",
      "thread/" + id + (originalOnly ? "" : "?see_lz=1"), "forum-floor-filter");
    tools.append(toggle);
  }
  thread.posts.forEach(([author, text], index) => {
    if (originalOnly && author !== thread.author) return;
    const isHelpPost = id === helpThread.id && index === 0;
    const post = node("article", "", "forum-topic forum-floor");
    const authorPanel = node("div", "", "forum-author");
    const avatar = node("span", Array.from(author)[0], "forum-avatar");
    avatar.setAttribute("aria-hidden", "true");
    const authorName = author === HospitalForum.author ? link(author, "profile", "forum-user")
      : id === helpThread.id ? link(author, "profile/watcher", "forum-user") : node("span", author, "forum-user");
    if (isHelpPost) {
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
    if (id === helpThread.id) floorInfo.append(node("time", isHelpPost ? HospitalForum.published : watcherAccount.joinedAt));
    else if (index === 0) floorInfo.append(node("time", thread.activity));
    content.append(floorInfo);
    post.append(authorPanel, content);
    body.append(post);
  });
  if (id === helpThread.id) {
    const actions = node("div", "", "forum-thread-actions");
    actions.append(link("查看楼主以前的帖子", "profile"), link("私信楼主", "inbox"));
    body.append(actions);
  }
}

function updateBoardSidebar(board) {
  const sidebar = document.querySelector("#forum-sidebar");
  sidebar.hidden = !board;
  if (!board) return;
  const stats = node("dl", "", "forum-side-stats");
  const replyCount = forumThreads.reduce((total, thread) => total + thread.posts.length - 1, 0);
  for (const [label, count] of [["主题", forumThreads.length - Number(forumStep >= 1)], ["回复", replyCount]]) {
    const pair = node("div");
    pair.append(node("dt", label), node("dd", String(count)));
    stats.append(pair);
  }
  const links = node("ul", "", "record-list forum-side-index");
  for (const category of forumCategories) {
    const item = node("li");
    item.append(link(category, boardRoute(category), "record-link"));
    links.append(item);
  }
  sidebar.replaceChildren(node("h2", "本吧信息"), stats,
    node("h3", "按分类看帖"), links);
}

function updateFollowButton() {
  followButton.setAttribute("aria-pressed", String(forumFollowed));
  followButton.textContent = forumFollowed ? "已关注" : "关注";
}

function showProfile(body, id) {
  if (id === "watcher") {
    const account = node("div", "", "forum-account");
    const avatar = node("span", "松", "forum-avatar");
    avatar.setAttribute("aria-hidden", "true");
    const details = node("div");
    details.append(node("strong", watcherAccount.name), node("p", "注册于 " + watcherAccount.joinedAt, "record-origin"));
    account.append(avatar, details);
    body.append(account, node("h3", "近期回复"), node("p", watcherAccount.reply),
      link("查看关联主题", "thread/help"), link("返回都市传说板", "forum"));
    return;
  }
  const account = node("div", "", "forum-account");
  const avatar = node("span", "茶", "forum-avatar");
  avatar.setAttribute("aria-hidden", "true");
  addPortrait(avatar, "night-nurse");
  const details = node("div");
  details.append(node("strong", HospitalForum.author), node("p", "公开动态", "record-origin"));
  account.append(avatar, details);
  body.append(
    account,
    ...nurseThreads.flatMap(thread => [link(thread.title, "thread/" + thread.id), marked("p", thread.posts[0][1])]),
    link("打开站内私信", "inbox"),
    tabLink("在新标签页打开京海搜索", "search"),
  );
  if (forumStep === 0) body.append(link("回到求助帖", "thread/help"));
  else body.append(link("查看原帖状态", "thread/help"));
}

function showInbox(body, params) {
  body.append(node("p", "你与「" + HospitalForum.author + "」之间的站内消息。", "record-origin"));
  const questions = [
    "你是京海的林一吗？你还安全吗？",
    "我看到了你发的帖子。要怎么联系你叔叔？",
    "你说那里是家医院。你看得见医院的名字吗？",
  ];
  const original = node("details");
  original.append(node("summary", "查看求助原文"),
    node("p", HospitalForum.published, "record-origin"),
    marked("blockquote", HospitalForum.post.replace("京海的林一", "**京海的林一**")));
  body.append(original);
  if (forumStep === 0) {
    body.append(node("h3", "给楼主发一条私信"));
    const choices = node("div", "", "forum-thread-actions");
    questions.forEach((question, index) => {
      const ask = button(question);
      ask.addEventListener("click", () => {
        openingProgress.nurseQuestion = index;
        forumStep = 1;
        save();
        render(true);
      });
      choices.append(ask);
    });
    body.append(choices);
    return;
  }
  body.append(
    node("p", questions[openingProgress.nurseQuestion] ?? questions[0], "forum-outgoing"),
    node("p", "白茶bxh：什么帖子？我刚拿回手机。等一下……这不是我发的。别再发消息了。", "web-reply"),
    node("p", albumMessageForwarded ? "已读" : "已读 · 对方已将你拉黑", "record-origin"),
    node("p", "关联帖子已被发帖人删除。对方已关闭与你的私信，无法继续发送。", "forum-deleted"),
    link("查看发帖人资料", "profile"),
  );
  if (!albumArchiveOpened && !params.has("attach")) return;
  body.append(node("h3", "林一的调查通信"));
  if (albumMessageForwarded) {
    body.append(marked("p", "我看到这个账号发了三句话，时间是 " + albumMessageDate + "。\n\n" + albumMessage, "forum-outgoing"),
      node("p", HospitalForum.author + " · 新消息", "record-origin"),
      marked("p", "三点十六……我发完帖才过了半个钟头。\n她以前也在这个点给我发过消息。我手机里还留着，你想看看吗？", "web-reply"));
    if (!correspondenceAuthorized) {
      const request = button("请求林一共享往来记录");
      request.addEventListener("click", () => {
        correspondenceAuthorized = true;
        save();
        render(true);
      });
      body.append(request);
    } else {
      body.append(marked("p", "可以给你看。是我自己的聊天备份。里面有我妈的消息，也有那个账号发来的。", "web-reply"),
        tabLink("打开林一授权的通信记录", "correspondence"));
    }
    return;
  }
  const form = node("form", "", "lookup-form");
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
  const reply = node("p", "", "web-reply");
  reply.setAttribute("role", "status");
  reply.hidden = true;
  form.append(label, source, button("发送网页", "submit"));
  form.addEventListener("submit", event => {
    event.preventDefault();
    const routes = evidenceLinks(source.value.trim());
    if (albumArchiveOpened && (routes.has("album/sealed") || routes.has("blog/update"))) {
      albumMessageForwarded = true;
      save();
      render(true);
      return;
    }
    reply.hidden = false;
    if (routes.has("alumni/birthday")) reply.textContent = "这是我交给校友会的。那年蜡烛断了一截，小萍坚持也要点上。你在哪儿看到她最近写的东西了？";
    else if (albumAccountOpen && routes.has("album/private")) reply.textContent = "这件蓝外套我认得。可这批照片很早就上传了。你看见她留字了吗？";
    else if (routes.has("school/memorial")) reply.textContent = "校刊那篇我读过。那是二〇二三年的事了。你说的消息是什么时候写的？";
    else reply.textContent = "我这边只能看一眼。把你想让我读的那条原文单独发过来，好吗？";
  });
  body.append(form, reply);
}

function showCareerHome(body, query) {
  const home = node("section", "", "professional-section");
  const heading = node("h2", "查找公开档案");
  heading.tabIndex = -1;
  const form = node("form", "", "lookup-form professional-search");
  const label = node("label", "姓名或关键词");
  const input = node("input");
  input.id = "career-search";
  label.htmlFor = input.id;
  input.type = "search";
  input.placeholder = "输入姓名、城市或学历";
  input.maxLength = 160;
  input.required = true;
  input.value = query;
  form.append(label, input, button("站内搜索", "submit"));
  form.addEventListener("submit", event => {
    event.preventDefault();
    const name = input.value.trim();
    goBrowser("#career" + (name ? "?" + new URLSearchParams({ q: name }) : ""));
  });
  home.append(heading, form);
  if (query) {
    const terms = normalizeSearch(query).split(/\s+/u);
    const profileText = [linYiProfile.name, linYiProfile.description, linYiProfile.keywords].join(" ");
    const nurseMatch = textMatches([openingNurseProfile.title, ...openingNurseProfile.aliases].join(" "), terms);
    if (nurseMatch) home.append(link(openingNurseProfile.title, "career/bai-xiaohe", "professional-search-result"));
    if (textMatches(profileText, terms)) {
      const result = node("article", "", "professional-search-result");
      const avatar = node("span", "LY", "professional-mini-avatar");
      avatar.setAttribute("aria-hidden", "true");
      addPortrait(avatar, "lin-yi");
      const details = node("div");
      details.append(link(linYiProfile.name, "career/lin-yi", "record-link"), node("p", linYiProfile.description));
      result.append(avatar, details);
      home.append(result);
    } else if (!nurseMatch && !["京海", "海岬", "硕士", "企业管理", "林"].some(term => query.includes(term))) {
      home.append(node("p", "没有找到对应的公开档案。"));
    }
    if (["京海", "海岬", "硕士", "企业管理", "林"].some(term => query.includes(term))) {
      home.append(node("p", "林宜 · 京海 · 海岬大学航运学院", "professional-search-result"),
        node("p", "周行远 · 京海 · 企业管理 · 2024 届", "professional-search-result"));
    }
  }
  body.append(home);
}

function showCareer(body) {
  const hero = node("section", "", "professional-hero");
  const cover = node("div", "", "professional-cover");
  cover.setAttribute("aria-hidden", "true");
  const summary = node("div", "", "professional-summary");
  const avatar = node("span", "LY", "professional-avatar");
  avatar.setAttribute("aria-hidden", "true");
  addPortrait(avatar, "lin-yi");
  const name = node("h2", "林一 · Lin Yi");
  name.tabIndex = -1;
  summary.append(avatar, name, node("p", "2026 届硕士毕业生 · 求职中"), node("p", "中国 · 京海", "record-origin"));
  hero.append(cover, summary);
  const education = node("section", "", "professional-section");
  education.append(node("h3", "教育经历"),
    marked("p", "**海岬大学** · **国际企业管理硕士**"),
    node("p", "2024 年秋 — 2026 年 6 月"),
    tabLink("海岬大学官网", "university"),
    marked("p", "北桥大学本科 · 2019 年 — 2023 年"),
    tabLink("北桥大学毕业生档案", "alumni/lin-yi"));
  const activity = node("section", "", "professional-section");
  activity.append(node("h3", "近期动态"), marked("p", "毕业了，**六月回京海**。想找企业管理方向的工作，有合适的岗位欢迎联系。"),
    tabLink("京海校友交流会｜旧图集", "press/lin-family"));
  activity.append(node("p", "校友采访简历写着，父亲林海在京海创办了林氏集团。"));
  body.append(hero, education, activity);
}

function showDirectory(body) {
  body.append(node("p", "院区信息 · 更新于 2026 年 3 月", "record-origin"));
  for (const [title, address] of [
    ["西院区住院部", "榕安路 36 号。"],
    ["东院区住院部", "**松桥路 18 号**。住院探视请从东门登记。"],
    ["松桥路社区门诊", "**松桥路 66 号**。只看门诊，没有住院床位。"],
  ]) {
    body.append(node("h3", title), marked("p", address));
  }
  renderWebBlocks(body, [["image", caseImages.campus, "东院区住院部 · 东门接转入口。"]], "directory");
}

function syncTabs(route, title) {
  if (!activeTab) {
    activeTab = { history: [], position: -1, title };
    browserTabs.push(activeTab);
  }
  if (activeTab.history[activeTab.position] !== route) {
    activeTab.history.splice(++activeTab.position, activeTab.history.length, route);
  }
  activeTab.title = title;
  backButton.disabled = activeTab.position <= 0;
  forwardButton.disabled = activeTab.position >= activeTab.history.length - 1;
  tabStrip.replaceChildren();
  for (const tab of browserTabs) {
    const selected = tab === activeTab;
    const tabRow = node("div", "", "browser-tab" + (selected ? " active" : ""));
    const select = button(tab.title);
    select.className = "browser-tab-title";
    select.title = tab.title;
    select.setAttribute("aria-pressed", String(selected));
    select.addEventListener("click", () => {
      if (tab === activeTab) return;
      activeTab = tab;
      goBrowser(tab.history[tab.position]);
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
  if (location.hash === route) render(true);
  else location.hash = route;
}

function openTab(destination) {
  const route = "#" + (destination ?? "start");
  const existing = destination && browserTabs.find(tab => tab.history[tab.position] === route);
  if (existing) {
    activeTab = existing;
    goBrowser(route);
    return;
  }
  activeTab = { history: [route], position: 0, title: "新标签页" };
  browserTabs.push(activeTab);
  goBrowser(route);
}

function closeTab(tab) {
  const index = browserTabs.indexOf(tab);
  browserTabs.splice(index, 1);
  if (tab === activeTab) activeTab = browserTabs[index] ?? browserTabs.at(-1);
  goBrowser(activeTab?.history[activeTab.position] ?? "#desktop");
}

function changeBrowserHistory(direction) {
  const next = activeTab.position + direction;
  if (!activeTab.history[next]) return;
  activeTab.position = next;
  goBrowser(activeTab.history[next]);
}

function render(focusHeading = false) {
  const { section, id, params } = getRoute();
  if (section === "blog" && (id?.startsWith("ping-") || id === "fengping" || id === "fengru")) {
    const hash = "#" + blogRoute(id);
    if (location.hash !== hash) history.replaceState(history.state, "", new URL(hash, location.href));
  }
  const routeChanged = location.hash !== lastRenderedHash;
  if (routeChanged) stopCaseMusic();
  lastRenderedHash = location.hash;
  const inArchiveHome = section === "archive" && !id;
  if (!inArchiveHome) closeArchiveAltar();
  desktop.hidden = section !== "desktop";
  browser.hidden = !desktop.hidden;
  taskbarEdge.setAttribute("aria-pressed", String(!browser.hidden));
  taskbarEdge.setAttribute("aria-label", browser.hidden ? "打开 Microsoft Edge" : "最小化 Microsoft Edge");
  if (section === "desktop") {
    document.title = "地狱无门 · 桌面";
    const alert = document.querySelector("#case-notification");
    if (resumeRoute || forumStep || ending) {
      alert.querySelector("small").textContent = "Microsoft Edge · 上次调查";
      const [site, record = ""] = resumeRoute.slice(1).split("?")[0].split("/");
      alert.querySelector("strong").textContent = webSites[site]?.pages?.[record]?.title || sections[site] ||
        (ending ? WebContacts.endings[ending].title : "京海街坊 · 站内私信");
      alert.querySelector("span").textContent = "回到调查";
    }
    if (focusHeading) desktop.querySelector("[data-open-browser]").focus();
    return;
  }

  const query = (params.get("q") ?? "").trim().slice(0, 160);
  if (section === "search" && query && routeChanged) {
    recentSearches = [query, ...recentSearches.filter(value => value !== query)].slice(0, 5);
    save();
  }
  const sitePages = webSites[section]?.pages;
  const webPage = sitePages && Object.hasOwn(sitePages, id ?? "") ? sitePages[id ?? ""] : undefined;
  if (routeChanged) {
    resumeRoute = location.hash;
    const route = section + "/" + id;
    if (readingSources.has(route) && canReadV3Page(webPage?.access) && (section !== "archive" || archiveSessionOpen)) readSources.add(route);
    save();
  }
  const inPress = section === "press" && webPage;
  const inInstitution = institutionSections.has(section) && (webPage || section === "directory");
  const inV3Site = webSites[section]?.skin && webPage;
  const inArchiveLogin = section === "archive" && Boolean(webPage) && (id === "login" || !archiveSessionOpen);
  const inAlbumLogin = section === "album" && (id === "login" || (!albumAccountOpen && ["sealed", "private", "overtime"].includes(id)));
  const title = inArchiveLogin ? "个人档案登录"
    : inAlbumLogin ? webSites.album.pages.login.title
    : section === "contacts" && id && webPage && !knownContacts.has("contacts/" + id) ? "联络方式未取得"
    : section === "endings" && !canViewEnding(id) ? "消息回执" : webPage?.title ?? {
    start: "新标签页",
    search: "搜索结果",
    map: "地址与邮编查询",
    forum: "都市传说板",
    thread: id === helpThread.id && forumStep ? "帖子已删除" : threadById.get(id)?.title ?? "帖子不存在",
    profile: (id === "watcher" ? watcherAccount.name : HospitalForum.author) + " · 个人主页",
    inbox: "站内私信",
    career: id === "lin-yi" ? linYiProfile.name : id === "bai-xiaohe" ? openingNurseProfile.title : "LinkedIn",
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
  const edgeHome = section === "start" || section === "search";
  browser.classList.toggle("forum-window", onForum);
  browser.classList.toggle("edge-home", edgeHome);
  browser.classList.toggle("professional-window", section === "career");
  browser.classList.toggle("press-window", Boolean(inPress));
  browser.classList.toggle("institution-window", Boolean(inInstitution));
  browser.classList.toggle("v3-window", Boolean(inV3Site));
  browser.classList.toggle("archive-login-window", inArchiveLogin);
  browser.classList.toggle("map-window", section === "map");
  browser.classList.toggle("story-web-window", Boolean(webSites[section]) && !inPress && !inInstitution && !inV3Site && !inArchiveLogin);

  const publicBoard = section === "forum" || (section === "thread" && id !== helpThread.id);
  browser.classList.toggle("single-site-window", !publicBoard && !edgeHome);
  let focusTarget = heading;
  if (inArchiveLogin) {
    const filename = id && id !== "login" ? "/" + id : "";
    const search = params.size ? "?" + params.toString() : "";
    focusTarget = renderArchiveLogin(page, "archive" + filename + search);
  } else if (inPress) {
    const newsroom = node("div");
    page.replaceChildren(newsroom);
    renderPressSite(newsroom, id ?? "", params);
    focusTarget = newsroom.querySelector(".press-page-title");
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
    if (section === "career" || section === "map" || edgeHome) {
      page.replaceChildren(body);
      focusTarget = body.querySelector("h2");
    } else {
      page.replaceChildren(header, body);
      if (section === "diary" && webPage) focusTarget = body.querySelector(".diary-page-title");
    }
  }
  rememberVisibleContacts(section);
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
    if (routeChanged) window.scrollTo(0, 0);
    focusTarget?.focus({ preventScroll: true });
  }
  if (inArchiveHome && !inArchiveLogin && !archiveAltarSeen) openArchiveAltar();
}

function renderStandardPage(body, section, id, query, params, webPage) {
  if (section === "start") showStart(body);
  else if (section === "search") showSearch(body, query);
  else if (section === "map") {
    PostcodeMap.mount(body, query, value => {
      goBrowser("#map" + (value ? "?" + new URLSearchParams({ q: value }) : ""));
    });
  } else if (section === "career") {
    if (id === "bai-xiaohe") {
      const entry = node("article", "", "professional-section");
      entry.append(node("h2", openingNurseProfile.title));
      renderWebBlocks(entry, openingNurseProfile.blocks, "career");
      body.append(entry);
    } else if (id === "lin-yi") showCareer(body);
    else showCareerHome(body, query);
  } else if (section === "forum") showForumBoard(body, params);
  else if (section === "thread") showThread(body, id, params);
  else if (section === "profile") showProfile(body, id);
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
    if (section === "contacts" && id && !knownContacts.has("contacts/" + id)) renderContacts(body, id);
    else renderRecordsSite(body, section, id, params, content => renderWebPage(content, section, id, params));
  }
  else body.append(node("p", "找不到这个地址。"));
}

function setStartMenu(open) {
  startMenu.hidden = !open;
  startMenuButton.setAttribute("aria-expanded", String(open));
}

function setBrowserPanel(panel, toggle, open) {
  panel.hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
  if (panel === contactsPanel) {
    desktopPhone.setAttribute("aria-expanded", String(open));
    if (open) phoneNumber.focus({preventScroll: true});
  }
}

function closePhone() {
  setBrowserPanel(contactsPanel, contactsToggle, false);
  (browser.hidden ? desktopPhone : contactsToggle).focus();
}

desktopPhone.addEventListener("click", () => setBrowserPanel(contactsPanel, contactsToggle, contactsPanel.hidden));
document.querySelector("#phone-close").addEventListener("click", closePhone);
startMenuButton.addEventListener("click", () => setStartMenu(startMenu.hidden));
for (const [panel, toggle] of browserPanels) {
  toggle.addEventListener("click", () => setBrowserPanel(panel, toggle, panel.hidden));
}
document.addEventListener("click", event => {
  if (!event.target.closest("#desktop-start, #start-menu-button")) setStartMenu(false);
  for (const [panel, toggle] of browserPanels) {
    if (panel === contactsPanel && desktopPhone.contains(event.target)) continue;
    if (!toggle.contains(event.target) && (!panel.contains(event.target) || event.target.closest("a"))) {
      setBrowserPanel(panel, toggle, false);
    }
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !startMenu.hidden) {
    setStartMenu(false);
    startMenuButton.focus();
  }
  if (event.key === "Escape") {
    for (const [panel, toggle] of browserPanels) {
      if (!panel.hidden) {
        if (panel === contactsPanel) closePhone();
        else {
          setBrowserPanel(panel, toggle, false);
          toggle.focus();
        }
      }
    }
  }
});
function resumeInvestigation() {
  goBrowser(activeTab?.history[activeTab.position] || resumeRoute || (ending ? "#endings/" + ending : forumStep ? "#inbox" : "#thread/help"));
}
document.querySelector("#case-notification").addEventListener("click", resumeInvestigation);
taskbarEdge.addEventListener("click", () => {
  if (browser.hidden) resumeInvestigation();
  else goBrowser("#desktop");
});
for (const shortcut of document.querySelectorAll("[data-open-browser]")) {
  shortcut.addEventListener("click", () => {
    setStartMenu(false);
    resumeInvestigation();
  });
}
for (const shortcut of document.querySelectorAll("[data-open-map]")) {
  shortcut.addEventListener("click", () => {
    setStartMenu(false);
    const existingMap = browserTabs.find(tab => /^#map(?:\?|$)/.test(tab.history[tab.position]));
    if (existingMap) {
      activeTab = existingMap;
      goBrowser(activeTab.history[activeTab.position]);
    } else openTab("map");
  });
}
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
  const anchor = event.target.closest("a[data-new-tab]");
  if (!anchor || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  openTab(anchor.hash.slice(1));
});
omnibox.addEventListener("submit", event => {
  event.preventDefault();
  const input = browserAddress.value.trim();
  if (input) goBrowser("#" + (addressRoute(input) ?? searchRoute(input)));
});
browserAddress.addEventListener("focus", () => browserAddress.select());
browserAddress.addEventListener("keydown", event => {
  if (event.key === "Escape") browserAddress.value = currentAddressText;
});
document.addEventListener("keydown", event => {
  if (!browser.hidden && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "l") {
    event.preventDefault();
    browserAddress.focus();
    browserAddress.select();
  }
});

window.addEventListener("hashchange", () => render(true));
page.addEventListener("toggle", () => rememberVisibleContacts(getRoute().section), true);
renderBookmarks();
renderContactDirectory();
render();
