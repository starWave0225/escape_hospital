"use strict";

function clinicalMasthead(site, current) {
  const header = node("header", "", "medical-masthead");
  const bar = node("div", "", "medical-wrap medical-bar");
  const brand = link("", "clinical", "medical-brand");
  const emblem = node("span", "", "medical-emblem");
  emblem.setAttribute("aria-hidden", "true");
  const words = node("span");
  words.append(node("strong", site.title), node("small", "JINGHAI MEDICAL SYSTEM"));
  brand.append(emblem, words);
  const nav = node("nav", "", "medical-nav");
  nav.setAttribute("aria-label", "站内导航");
  for (const [label, route] of site.navigation) {
    const item = link(label, route, "medical-nav-link");
    if (route === current) item.setAttribute("aria-current", "page");
    nav.append(item);
  }
  bar.append(brand, nav);
  header.append(bar);
  return header;
}

function clinicalSearchForm(params) {
  const form = node("form", "", "medical-search");
  form.setAttribute("role", "search");
  form.setAttribute("aria-label", "查询医疗机构");
  const field = node("input");
  field.type = "search";
  field.name = "q";
  field.maxLength = 100;
  field.setAttribute("aria-label", "医院名称、地址或服务项目");
  field.placeholder = "输入院名、地址或服务项目";
  field.value = params.get("q") ?? "";
  const select = node("select");
  select.name = "region";
  select.setAttribute("aria-label", "所属地区");
  for (const region of ["", "京海市", "岬汀群岛"]) {
    select.add(new Option(region || "全部地区", region, false, region === params.get("region")));
  }
  select.addEventListener("change", () => form.requestSubmit());
  form.append(select, field, button("查询医院", "submit"));
  form.addEventListener("submit", event => {
    event.preventDefault();
    const filters = new URLSearchParams();
    for (const [key, value] of new FormData(form)) {
      if (value.trim()) filters.set(key, value.trim());
    }
    goBrowser("#clinical/directory" + (filters.size ? "?" + filters : ""));
  });
  return form;
}

function clinicalMemberList(members) {
  const list = node("ul", "", "medical-member-grid");
  for (const member of members) {
    const card = node("li", "", "medical-member");
    const photo = node("img");
    photo.src = PostcodeMap.entrancePhoto(member);
    photo.alt = member.photoCaption;
    photo.width = 240;
    photo.height = 160;
    photo.loading = "lazy";
    const info = node("div", "", "medical-member-info");
    info.append(link(member.name, member.route, "medical-member-name"), node("span", member.summary),
      link(member.routeLabel, member.route, "medical-member-site"));
    card.append(photo, info);
    list.append(card);
  }
  return list;
}

function clinicalHome(frame, pages, heading) {
  const banner = node("img", "", "medical-hero");
  banner.src = "assets/homepages/clinical.webp";
  banner.alt = "";
  frame.append(banner);

  const content = node("div", "", "medical-wrap medical-home-body");
  const hospitals = pages.directory.members;

  const services = node("section", "", "medical-services");
  heading.textContent = "公共服务";
  services.append(heading);
  for (const [label, detail, route] of [
    [pages.directory.title, "按院名、地区或服务项目查询", "clinical/directory"],
    ["档案查询", "授权用户查阅医疗档案", "clinical/login"],
  ]) {
    const service = link("", route, "medical-service");
    const arrow = node("span", "→", "medical-arrow");
    arrow.setAttribute("aria-hidden", "true");
    const copy = node("span");
    copy.append(node("strong", label), node("small", detail));
    service.append(copy, arrow);
    services.append(service);
  }
  const members = node("section", "", "medical-members");
  const featured = pages[""].featured.map(id => hospitals.find(hospital => hospital.id === id));
  members.append(node("h2", "成员医院"), clinicalMemberList(featured),
    link("查看全部成员医院", "clinical/directory", "medical-inline-link"));
  content.append(services, members);
  frame.append(content);
}

function clinicalDirectory(body, directory, params) {
  const terms = (params.get("q") ?? "").normalize("NFKC").toLowerCase().split(/\s+/u).filter(Boolean);
  const lookingForReferral = terms.some(term => term.includes("转介") || term.includes("协作网络"));
  const region = params.get("region");
  body.append(clinicalSearchForm(params), node("p", "各院地址与地图见机构介绍。", "medical-directory-hint"));
  const memberResults = directory.members.filter(member => {
    if (region && !member.address.startsWith(region)) return false;
    const fields = [member.name, member.address, member.type, member.services, member.summary, ...member.about,
      ...(member.aliases || []), ...(member.searchTerms || [])];
    if (lookingForReferral && member.mentalHealthReferral) fields.push("精神卫生转介申请", "精神卫生协作网络");
    const searchable = fields.map(value => value.normalize("NFKC").replace(/\s+/gu, "").toLowerCase());
    return terms.every(term => searchable.some(value => value.includes(term)));
  });
  if (memberResults.length) {
    body.append(clinicalMemberList(memberResults));
  } else {
    const empty = node("div", "", "medical-empty");
    empty.append(node("p", "未找到符合条件的医院。"), link("查看全部医院", "clinical/directory", "medical-inline-link"));
    body.append(empty);
  }
  const archive = node("div", "", "medical-directory-end");
  archive.append(link("医疗门户 · 档案查阅", "clinical/login", "medical-inline-link"));
  body.append(archive);
}

function renderClinicalSite(container, id, params, title) {
  const site = webSites.clinical;
  const frame = node("div", "", "medical-site");
  const isMember = Object.hasOwn(hospitalProfiles, id);
  const current = !id ? "clinical" : id === "directory" || isMember ? "clinical/directory" : "clinical/login";
  frame.append(clinicalMasthead(site, current));
  const heading = node("h1", title);
  heading.tabIndex = -1;
  if (!id) clinicalHome(frame, site.pages, heading);
  else {
    const wrap = node("div", "", "medical-wrap medical-interior");
    const bread = node("nav", "", "medical-crumb");
    bread.setAttribute("aria-label", "当前位置");
    bread.append(link("首页", "clinical", "medical-inline-link"), node("span", "›"));
    if (isMember) bread.append(link("医院名录", "clinical/directory", "medical-inline-link"), node("span", "›"), node("span", title));
    else bread.append(node("span", id === "directory" ? "医院名录" : "档案查询"));
    const article = node("article", "", "medical-paper");
    article.append(heading);
    if (id === "directory") clinicalDirectory(article, site.pages.directory, params);
    else {
      const page = site.pages[id];
      if (page.byline && canReadV3Page(page.access)) article.append(node("p", page.byline, "v3-byline"));
      const body = node("div", "", "source-body v3-content medical-records");
      renderWebPage(body, "clinical", id, params);
      article.append(body);
    }
    wrap.append(bread, article);
    frame.append(wrap);
  }
  const footer = node("footer", "", "medical-footer");
  const row = node("div", "", "medical-wrap");
  row.append(node("span", "主办单位　" + site.title), link("网站首页", "clinical", "medical-footer-link"));
  footer.append(row);
  frame.append(footer);
  container.replaceChildren(frame);
  return heading;
}
