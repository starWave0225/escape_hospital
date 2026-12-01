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
    rescued: ["救援交接记录尚未归档。", "查看求助入口", "contacts/police"],
    truth: ["此件随调查结案材料发放。", "查看调查资料", "evidence"],
    ending: ["目前暂无可发布的案件通报。", "返回京海晚报首页", "press"],
  }[access];
  body.append(node("p", message, "v3-access-notice"), tabLink(label, route));
}

function renderV3Site(container, section, id, params, title) {
  const site = webSites[section];
  const page = site.pages[id ?? ""];
  const active = section + (id ? "/" + id : "");
  const frame = node("div", "", "v3-site");
  frame.dataset.skin = site.skin;
  if (section === "blog") frame.dataset.blogOwner = id === "fengru" ? "ru" : "ping";
  const masthead = node("header", "", "v3-masthead");
  const toolbar = node("div", "", "v3-wrap v3-toolbar");
  const isNewBlog = section === "blog" && (id === "fengping" || id === "fengru" || id?.startsWith("ping-"));
  const home = isNewBlog ? "blog/" + (id === "fengru" ? "fengru" : "fengping") : section;
  const wordmark = link(site.title, home, "v3-wordmark");
  const nav = node("nav", "", "v3-navigation");
  nav.setAttribute("aria-label", "站内导航");
  for (const [label, route] of site.navigation) {
    const anchor = (route.split("/")[0] === section ? link : tabLink)(label, route, "v3-nav-link");
    if (route === active) anchor.setAttribute("aria-current", "page");
    nav.append(anchor);
  }
  toolbar.append(wordmark, nav);
  masthead.append(toolbar);

  const layout = node("div", "", "v3-wrap v3-reading");
  const article = node("article", "", "v3-article");
  const heading = node("h1", title);
  heading.tabIndex = -1;
  frame.append(masthead);
  if (section === "blog" && (!id || id === "fengping" || id === "fengru")) {
    article.append(buildPersonalBlogCover(frame.dataset.blogOwner, heading, page.byline));
  } else {
    if (!id && institutionHomePhotos[section]) frame.append(buildInstitutionBanner(section, heading));
    else article.append(heading);
    if (page.byline && canReadV3Page(page.access)) article.append(node("p", page.byline, "v3-byline"));
  }
  const body = node("div", "", "source-body v3-content");
  renderWebPage(body, section, id, params);
  article.append(body);
  layout.append(article);
  frame.append(layout);
  if (section === "blog" && id === "fengru") frame.append(renderFengRuWindowsill(body));
  container.replaceChildren(frame);
  return heading;
}
