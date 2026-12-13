"use strict";

function canReadV3Page(access) {
  if (access === "clinical") return openingProgress.clinicalOpen === true;
  if (access === "forum") return forumStep > 0;
  if (access === "album") return albumAccountOpen && albumArchiveOpened;
  if (access === "shared") return correspondenceAuthorized;
  if (access === "late") return pingClues.has("room") || ending === "rescued" || ending === "truth";
  if (access === "diary") return pingClues.has("diary");
  if (access === "receipt") return pingClues.has("receipt");
  if (access === "private-album") return albumAccountOpen;
  if (access === "memorial") return memorialOpened;
  if (access === "rescued") return ending === "rescued" || ending === "truth";
  if (access === "truth") return ending === "truth";
  if (access === "ending") return Boolean(ending);
  return true;
}

function renderV3AccessNotice(body, access) {
  const [message, label, route] = {
    clinical: ["此登记须通过医疗门户查阅。", "前往医疗门户", "clinical/login"],
    forum: ["暂无可查看的回信。", "查看论坛私信", "inbox"],
    album: ["这条留言来自私密账号。", "打开「还没有去过的海」", "album/sealed"],
    shared: ["当前访客尚未获得林一的通信授权。", "查看论坛私信", "inbox"],
    late: ["该份材料暂未开放查阅。", "查看京海警方联络入口", "contacts"],
    diary: ["日记只对持有共享权限的访客开放。", "回到冯萍的联络页", "contacts/ping"],
    receipt: ["此联为私下共享的回执。公开附件只到 04。", "回到冯萍的联络页", "contacts/ping"],
    "private-album": ["登录后可以查看私密相册。", "登录私密账号", "album/login"],
    memorial: ["请先核验家属分享卡。", "返回纪念档案查询", "memorial"],
    rescued: ["救援交接记录尚未归档。", "拨打 110 求助"],
    truth: ["此件随调查结案材料发放。", "查看调查资料", "evidence"],
    ending: ["目前暂无可发布的案件通报。", "返回京海搜索", "start"],
  }[access];
  body.append(node("p", message, "v3-access-notice"), route ? tabLink(label, route) : phoneCallButton("police", label));
}

function renderCampusThread(body, posts) {
  const floors = node("ol", "", "campus-floors");
  floors.setAttribute("aria-label", "帖子楼层");
  posts.forEach(([timestamp, author, message, attachment, floorNumber], index) => {
    const row = node("li", "", "campus-floor");
    row.value = floorNumber ?? index + 1;
    const user = node("div", "", "campus-user");
    user.append(forumAvatar(author), node("strong", author));
    if (author === posts[0][1]) user.append(node("small", "楼主", "campus-op"));
    const content = node("div", "", "campus-message");
    const meta = node("div", "", "campus-post-meta");
    const time = node("time", timestamp.replace("T", " "));
    time.dateTime = timestamp;
    meta.append(time, node("span", row.value + " 楼"));
    content.append(meta, node("p", message));
    if (attachment) renderWebBlocks(content, [attachment], "campus");
    row.append(user, content);
    floors.append(row);
  });
  body.append(floors);
}

// 《京海周末》街谈封面。合影和小图仍可点开查看无标注的原图。
function renderWeekendFeature(container, page, params) {
  const frame = node("div", "", "v3-site weekend-feature");
  const article = node("article", "", "source-body weekend-paper");
  const mast = node("header", "", "weekend-mast");
  const [name, column, date] = page.byline.split(" · ");
  const brand = link("", "weekend", "weekend-brand");
  brand.setAttribute("aria-label", name + " · 周末版");
  brand.append(node("strong", name), node("span", "JINGHAI WEEKEND"));
  mast.append(brand, node("b", column), node("span", date));

  const body = node("div", "", "weekend-story");
  renderWebPage(body, "weekend", "curse", params);
  for (const image of body.querySelectorAll("figure img")) image.decoding = "sync";
  const cover = node("div", "", "weekend-cover");
  const intro = node("div", "", "weekend-intro");
  const heading = node("h1");
  heading.tabIndex = -1;
  const split = page.title.indexOf("？") + 1;
  heading.append(node("span", page.title.slice(0, split)), page.title.slice(split));
  intro.append(node("b", "封面直击"), heading, node("p", page.deck));
  const collage = node("div", "", "weekend-collage");
  const group = body.querySelector('[data-variant="weekend-cover"]');
  const inset = body.querySelector('[data-variant="weekend-inset"]');
  group.append(node("span", page.callout, "weekend-callout"));
  collage.append(group, inset);
  cover.append(intro, collage);

  // 连续的现场照按原稿顺序排成一组。
  for (const photo of body.querySelectorAll("figure")) {
    let spread = photo.previousElementSibling;
    if (!spread?.classList.contains("weekend-spread")) {
      spread = node("div", "", "weekend-spread");
      photo.before(spread);
    }
    spread.append(photo);
  }
  article.append(mast, cover, body);
  enablePostPhotos(article);
  frame.append(article);
  container.replaceChildren(frame);
  return heading;
}

function renderV3Site(container, section, id, params, title) {
  if (section === "clinical") return renderClinicalSite(container, id ?? "", params, title);
  if (section === "blog") return renderBlogSpace(container, id, params, title);
  const site = webSites[section];
  const page = site.pages[id ?? ""];
  if (section === "weekend" && id === "curse") return renderWeekendFeature(container, page, params);
  const active = section + (id ? "/" + id : "");
  const frame = node("div", "", "v3-site");
  frame.dataset.skin = site.skin;
  const masthead = node("header", "", "v3-masthead");
  const toolbar = node("div", "", "v3-wrap v3-toolbar");
  const wordmark = site.pages[""] ? link(site.title, section, "v3-wordmark") : node("span", site.title, "v3-wordmark");
  const nav = node("nav", "", "v3-navigation");
  nav.setAttribute("aria-label", "站内导航");
  for (const [label, route] of site.navigation) {
    const anchor = (route.split("/")[0] === section ? link : tabLink)(label, route, "v3-nav-link");
    if (route === active) anchor.setAttribute("aria-current", "page");
    nav.append(anchor);
  }
  toolbar.append(wordmark);
  if (nav.childElementCount) toolbar.append(nav);
  masthead.append(toolbar);

  const layout = node("div", "", "v3-wrap v3-reading");
  const article = node("article", "", "v3-article");
  const encyclopediaEntry = section === "people" && page.personName;
  const heading = node("h1", encyclopediaEntry ? page.personName : title);
  heading.tabIndex = -1;
  frame.append(masthead);
  if (encyclopediaEntry) {
    const intro = node("header", "", "encyclopedia-intro");
    const text = node("div");
    text.append(heading);
    if (page.byline) text.append(node("p", page.byline, "encyclopedia-identity"));
    for (const paragraph of page.introduction) text.append(node("p", paragraph));
    const portrait = node("img");
    portrait.src = page.portrait;
    portrait.alt = page.personName + " · 资料照片";
    intro.append(text, portrait);
    article.append(intro);
  } else {
    if (!id && institutionHomePhotos[section]) frame.append(buildInstitutionBanner(section, heading));
    else article.append(heading);
    if (page.byline && canReadV3Page(page.access)) article.append(node("p", page.byline, "v3-byline"));
  }
  const body = node("div", "", "source-body v3-content");
  if (section === "campus") {
    heading.after(node("p", (page.posts.length - 1) + " 条回复", "v3-byline"));
    renderCampusThread(body, page.posts);
  } else renderWebPage(body, section, id, params);
  article.append(body);
  layout.append(article);
  frame.append(layout);
  if (site.footerLink) {
    const [label, route] = site.footerLink;
    const footer = node("footer", "", "v3-affiliation");
    footer.append(tabLink(label, route, "v3-affiliation-link"));
    frame.append(footer);
  }
  container.replaceChildren(frame);
  return heading;
}
