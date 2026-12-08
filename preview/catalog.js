"use strict";

const pageGroups = document.querySelector("#page-groups");
const groupFilter = document.querySelector("#preview-group");
const scopeFilter = document.querySelector("#preview-filter");
const search = document.querySelector("#preview-search");
const countLabel = document.querySelector("#page-count");
const images = new Map();
const mediaRoutes = new Map([
  ["company/brothers", "founders-interview"],
  ["album", "sound-album"], ["album/sealed", "sound-album"],
  ["archive", "sound-altar"], ["archive/login", "sound-altar"],
  ["endings/truth", "sound-return"], ["evidence/ward-camera", "sound-camera"],
]);
const openingRoutes = new Set([
  "desktop",
  "thread/help", "profile", "inbox", "career", ...Object.keys(careerProfiles).map(id => "career/" + id), "map", "directory",
  ...nurseThreads.map(thread => "thread/" + thread.id),
  "company", "company/offices", "company/health", "company/representative", "company/team", "company/brothers", "company/family",
  "company/statement", "company/community-contacts", "company/admin", "company/workspace", "archive/hospital-slip",
  "press/wang-duoli", "health-watch/night-transfer", "alumni/lin-yi", "alumni/overseas-update", "alumni/spring-volunteers",
  "feng", "feng/classroom", "feng/questions", "parenting", "school/transfer-thread",
  ...["fengping", "fengru", "ping-board", "ping-albums", "ping-public", "ping-music", ...Object.keys(pingPrivatePages)].map(blogRoute),
  ...["campus", "places", "huimin", "clinical", "people", "radio", "weekend"].flatMap(section =>
    Object.keys(webSites[section].pages).map(id => section + (id ? "/" + id : ""))),
]);
const latestRoutes = new Set([
  ...openingRoutes,
  "start", "thread/help", "inbox", "profile", "career", "career/lin-yi", "directory",
  "university", "university/project", "university/sponsorship", "press", "press/wang-duoli", "press/case-report",
  "school", "school/exhibition", "school/memorial", "blog", "blog/uncle", "blog/gift", "blog/update",
  "album", "album/login", "album/private", "album/sealed", "album/overtime",
  "correspondence", "diary", "diary/bolan", "feng/projects", "company/founder-letter",
  "company/transport", "registry/project", "foundation/interview", "health-register", "care-center",
  "transfer", "transfer/05", "map", "archive", "archive/login", "archive/letter",
  "evidence", "evidence/pickup", "evidence/consent", "evidence/dispatch", "evidence/handover",
  "evidence/operation", "evidence/ward-camera", "evidence/rescue",
  ...Object.entries(casePages).flatMap(([site, pages]) => Object.keys(pages).map(id => site + "/" + id)),
]);

function el(tag, value, className) {
  const element = document.createElement(tag);
  if (value) element.textContent = value;
  if (className) element.className = className;
  return element;
}

function asset(path) { return "../dist/" + path; }

function stageFor(route, access) {
  if (["thread/help", "album/login", "archive/login"].includes(route)) return "fresh";
  if (route.startsWith("endings/")) return route.split("/")[1];
  if (route === "contacts/report" || access === "rescued") return "rescued";
  if (access === "truth" || access === "ending") return "truth";
  return "";
}

function openPage(label, route, stage = "", className = "") {
  const link = el("a", label, className);
  link.href = "page.html" + (stage ? "?stage=" + stage : "") + "#" + route;
  link.target = "jinghai-page-preview";
  return link;
}

function previewPage(route, title, site, options = {}) {
  const base = route.startsWith("blog/fengping?tab=") ? route : route.split("?")[0];
  return {
    route, base, title, site: site.title, domain: site.domain,
    latest: options.latest ?? (latestRoutes.has(base) ||
      ["archive", "contacts", "correspondence", "diary", "endings", "evidence", "memorial", "transfer"].includes(base.split("/")[0])),
    stage: options.stage ?? stageFor(base, options.access),
    note: options.note ?? "",
    terms: options.terms ?? [],
  };
}

const portal = {title: "京海搜索与浏览器", domain: "jinghai-search.local"};
const forum = {title: HospitalForum.name, domain: "jinghai-bbs.local"};
const career = {title: "领英", domain: "linkedin.local"};
const directory = {title: "青山康宁疗养中心", domain: "jinghai-hospital.local"};
const mapSite = {title: "京海地图", domain: ""};
const catalogue = [
  previewPage("desktop", "桌面新手引导", {title: "电脑桌面", domain: ""}, {stage: "fresh"}),
  previewPage("start", "京海搜索首页", portal),
  previewPage("search?q=" + encodeURIComponent("曲医生 麻醉科"), "搜索结果 · 曲医生", portal, {latest: true}),
  previewPage("search?q=RC-23-017", "搜索结果 · 如初教育项目编号", portal, {latest: true}),
  previewPage("start", "书签栏 · 回看网页", portal, {stage: "bookmarks", latest: true}),
  previewPage("forum", "京海街坊 · 全部帖子", forum, {stage: "fresh"}),
  previewPage("thread/help", "林一的求救帖", forum, {note: "原始求救与发送私信"}),
  previewPage("thread/help", "求救帖 · 删除后", forum, {stage: "inbox", latest: true}),
  previewPage("profile", "白茶bxh · 公开动态", forum),
  ...nurseThreads.map(thread => previewPage("thread/" + thread.id, thread.title, forum, {terms: [thread.author, thread.title]})),
  previewPage("inbox", "站内私信 · 发帖已失联", forum, {stage: "inbox", latest: true}),
  previewPage("inbox", "站内私信 · 找到冯萍账号后", forum, {note: "新留言、回复与授权通信"}),
  ...ForumLegends.map(thread => previewPage("thread/" + thread.id, thread.title, forum)),
  previewPage("career", "领英 · 搜索公开档案", career),
  previewPage("career?q=" + encodeURIComponent("林一 京海"), "领英 · 查找林一的结果", career, {latest: true}),
  ...Object.entries(careerProfiles).map(([id, profile]) =>
    previewPage("career/" + id, profile.title, career, {latest:true, terms:profile.aliases})),
  previewPage("directory", "院区和门诊名录", directory),
  previewPage("map", "查地址或邮编", mapSite),
  ...PostcodeMap.destinations.map(place => previewPage("map?" + new URLSearchParams({q: place.name}),
    place.name + " · 地图", mapSite, {latest: true, terms: [place.name, place.address, place.postal]})),
];

const media = [
  {id: "founders-interview", title: "林海与林博览的创业访谈", kind: "video", source: "assets/evidence/founders-interview.mp4",
    note: "两位创办人口述早年经历，档案照配字幕。", route: "company/brothers", page: "查看视频与逐段文字稿"},
  {id: "sound-album", title: "《旧照片》", kind: "audio", source: "assets/evidence/album-score.mp3",
    note: "原创拨弦音色主题，用于冯萍的相册。", route: "album", page: "公开相册"},
  {id: "sound-altar", title: "灵堂丧乐", kind: "audio", source: "assets/evidence/funeral-music-v2.mp3",
    note: "香港葬礼现场录音的降调与回声版本。", route: "archive/login", stage: "fresh", page: "测试登录后自动播放"},
  {id: "sound-return", title: "《归途》", kind: "audio", source: "assets/evidence/return-score.mp3",
    note: "相册主题的慢速变奏，配海边尾声。", route: "endings/truth", stage: "truth", page: "查看《恶意》尾声"},
  {id: "sound-camera", title: "303 观察室监控", kind: "video", source: "assets/evidence/ward-303-visits.mp4",
    poster: "assets/evidence/ward-303-visits-poster.jpg",
    note: "黑白静音回放。进入实际页面可按日期跳转，并查看下方对白。", route: "evidence/ward-camera", page: "查看监控页面"},
];

function addImage(path, title, route, stage = "") {
  if (!images.has(path)) images.set(path, {path, title, routes: new Map()});
  images.get(path).routes.set(route, stage);
}

addImage(caseImages.birthday, "七岁生日照 · 正面", "alumni/birthday");
addImage(caseImages.birthdayBack, "七岁生日照 · 背面", "alumni/birthday");
addImage(caseImages.campus, "青山康宁疗养中心东院区入口", "directory");
addImage(caseImages.folder, "如初旧项目 · 纸质档案", "feng/project-attachment");
addImage(caseImages.shore, "《归途》海边", "correspondence/mail", "truth");
for (const [file, title, route] of [
  ["school-tree", "学校的树", "blog/tree"],
  ["windowsill-cat", "窗台上的猫", "blog/cat"],
  ["lin-bolan-briefcase", "林叔叔加班 · 原图", "album/overtime"],
  ["feng-ru-cooking", "妈妈在做饭", "blog/kitchen"],
  ["lin-yi-on-sofa", "哥哥又睡着了", "album/bear"],
  ["private/blue-jacket-selfie-v2", "私密自拍 · 浅蓝外套", "album/private"],
]) addImage("assets/feng-ping-photos-v2/" + file + ".jpg", title, route);
addImage(familyTvPhoto, "小萍拍的妈妈和哥哥 · 看《潜伏》", "blog/fengping");
for (const [id, profile] of Object.entries(careerProfiles)) {
  addImage("assets/portraits/" + profile.portrait, profile.name + " · 领英证件照", "career/" + id);
}
addImage(caseImages.birthday, "七岁生日照 · 正面", "album/private");
addImage("assets/evidence/lin-hai-funeral-hall-v2.webp", "林海灵堂 · 全屏图", "archive");
addImage("assets/evidence/ward-303-visits-poster.jpg", "303 观察室监控 · 画面截帧", "evidence/ward-camera");

for (const [section, site] of Object.entries(webSites)) {
  for (const [id, page] of Object.entries(site.pages)) {
    if (section === "blog" && id === "ping-family") continue;
    const route = section === "blog" ? blogRoute(id) : section + (id ? "/" + id : "");
    const entry = previewPage(route, page.title, site, {access: page.access, note: page.byline, terms: page.aliases ?? (!id ? site.keywords : [])});
    catalogue.push(entry);
    for (const [, , , attachment] of page.posts ?? []) {
      if (attachment?.[0] === "image") addImage(attachment[1], attachment[2], route, entry.stage);
    }
    for (const [type, path, caption] of (page.blocks ?? [])) {
      if (type === "image") addImage(path, caption, route, entry.stage);
      if (type === "diary-photo") addImage("assets/diary/" + path + ".webp", caption, route);
    }
  }
}
for (const [id, photos] of Object.entries(pressPhotos)) {
  for (const [file, caption] of photos) addImage("assets/press/" + file + ".webp", caption, "press/" + id);
}

catalogue.push(
  previewPage("album/sealed", "还没有去过的海 · 上锁", webSites.album, {stage:"fresh", latest:true}),
  previewPage("feng/projects?code=" + ruchuProjectCode, "如初教育旧项目 · RC-23-017 查询结果", webSites.feng, {latest:true}),
  previewPage("transfer/05", "行李箱在哪个护士站？", webSites.transfer, {stage:"receipt", latest:true}),
  previewPage("transfer?code=" + transferCode, "转运校验 · 已核对接应地点", webSites.transfer, {latest:true}),
  previewPage("evidence?q=E-0620", "案件资料查询 · E-0620", webSites.evidence, {latest:true}),
  ...["group", "mother", "rescued"].map(ending => previewPage("press/case-report",
    "京海案件特别报道 · " + WebContacts.endings[ending].title, webSites.press, {stage:ending, latest:true})),
);

const withImages = new Map();
for (const [index, image] of [...images.values()].entries()) {
  image.id = "image-" + (index + 1);
  for (const route of image.routes.keys()) {
    if (!withImages.has(route)) withImages.set(route, image.id);
  }
}
for(const [key,title] of [["referrals","家属送院安排"],["hua","林画 · 转介登记"],["reading","关联项目"],["staffLetter","致全员信 · 发布副本"]]) {
  catalogue.push(previewPage("company/workspace?doc="+key,title,webSites.company));
}
for (let i=catalogue.length-1;i>=0;i--) {
  if (!mainRoute(catalogue[i].route)) catalogue.splice(i,1);
  else catalogue[i].latest=true;
}
const siteNames = [...new Set(catalogue.map(page => page.site))];
for (const site of siteNames) groupFilter.append(new Option(site, site));
if (new URLSearchParams(location.search).get("scope") === "opening") scopeFilter.value = "opening";

function renderPages() {
  const terms = search.value.normalize("NFKC").trim().toLowerCase().split(/\s+/u).filter(Boolean);
  const scoped = catalogue.filter(page => scopeFilter.value === "opening" ? openingRoutes.has(page.base) : scopeFilter.value === "all" || page.latest);
  const matches = scoped.filter(page =>
    (!groupFilter.value || page.site === groupFilter.value) &&
    terms.every(term => [page.title, page.site, page.route, page.domain, page.note, ...page.terms]
      .join(" ").normalize("NFKC").toLowerCase().includes(term)));
  const total = scoped.length;
  pageGroups.replaceChildren();
  countLabel.textContent = "显示 " + matches.length + " 项，共 " + total + " 项。";
  if (!matches.length) pageGroups.append(el("p", "没有符合条件的网页。试试切到「全部网页」或清空站点条件。"));
  for (const site of siteNames) {
    const pages = matches.filter(page => page.site === site);
    if (!pages.length) continue;
    const group = el("section", "", "site-group");
    const header = el("header");
    header.append(el("h3", site), el("span", pages[0].domain, "site-address"));
    const list = el("ul", "", "page-list");
    for (const page of pages) {
      const card = el("li", "", "page-card");
      card.append(openPage(page.title, page.route, page.stage));
      if (page.note) card.append(el("p", page.note));
      if (scopeFilter.value === "opening" && page.terms.length) {
        const words = el("details");
        words.append(el("summary", "查看关键词"), el("p", page.terms.join("　·　")));
        card.append(words);
      }
      if (withImages.has(page.base)) {
        const shortcut = el("a", "图片", "asset-link");
        shortcut.href = "#" + withImages.get(page.base);
        card.append(shortcut);
      }
      if (mediaRoutes.has(page.base)) {
        const shortcut = el("a", page.base === "company/brothers" ? "访谈视频" : page.base === "evidence/ward-camera" ? "监控" : "配乐", "asset-link");
        shortcut.href = "#" + mediaRoutes.get(page.base);
        if (withImages.has(page.base)) card.append(document.createTextNode("　"));
        card.append(shortcut);
      }
      list.append(card);
    }
    group.append(header, list);
    pageGroups.append(group);
  }
}

function showImages() {
  const viewer = document.querySelector("#photo-viewer");
  const original = document.querySelector("#photo-original");
  const download = document.querySelector("#photo-download");
  const title = document.querySelector("#photo-title");
  const grid = document.querySelector("#image-grid");
  for (const image of images.values()) {
    const card = el("figure", "", "image-card");
    card.id = image.id;
    const zoom = el("button");
    zoom.type = "button";
    zoom.setAttribute("aria-label", "查看原图 " + image.title);
    const thumbnail = el("img");
    thumbnail.src = asset(image.path);
    thumbnail.alt = image.title;
    thumbnail.loading = "lazy";
    thumbnail.decoding = "async";
    zoom.append(thumbnail);
    zoom.addEventListener("click", () => {
      title.textContent = image.title;
      original.src = asset(image.path);
      original.alt = image.title;
      download.href = asset(image.path);
      viewer.showModal();
    });
    const sources = el("p");
    for (const [route, stage] of image.routes) {
      if(!mainRoute(route))continue;
      if (sources.childElementCount) sources.append(document.createTextNode(" · "));
      const page = catalogue.find(page => page.base === route);
      sources.append(openPage(page?.title ?? route, route, stage));
    }
    card.append(zoom, el("figcaption", image.title), sources);
    grid.append(card);
  }
}

function showMedia() {
  const grid = document.querySelector("#sound-grid");
  for (const file of media) {
    const card = el("article", "", "sound-card");
    card.id = file.id;
    const player = el(file.kind);
    player.src = asset(file.source);
    player.controls = true;
    player.preload = "none";
    player.setAttribute("aria-label", file.title);
    if (file.poster) player.poster = asset(file.poster);
    if (file.kind === "video") player.playsInline = true;
    player.addEventListener("play", () => {
      for (const other of grid.querySelectorAll("audio, video")) {
        if (other !== player) other.pause();
      }
    });
    card.append(el("h3", file.title), el("p", file.note), player,
      openPage(file.page, file.route, file.stage));
    grid.append(card);
  }
}

scopeFilter.addEventListener("change", renderPages);
groupFilter.addEventListener("change", renderPages);
search.addEventListener("input", renderPages);
renderPages();
showImages();
showMedia();
