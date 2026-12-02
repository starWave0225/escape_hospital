"use strict";

const institutionSites = {
  university: {
    brand: "海岬大学", mark: "海", detail: "HAIJIAO UNIVERSITY",
    navigation: [["研究生院", "university"], ["研究生项目", "university/project"], ["合作伙伴与奖助", "university/sponsorship"]],
  },
  company: {
    brand: "林氏集团", mark: "", detail: "LIN GROUP",
    navigation: [["首页", "company"],
      ...Object.entries(companyChannels).map(([id, channel]) => [channel.title, "company/" + id]),
      ["管理员登录", "company/admin"]],
  },
  registry: {
    brand: "企查查", mark: "查", detail: "企业信息查询",
    navigation: [["查企业", "registry"]],
  },
  directory: {
    brand: "青山康宁疗养中心", mark: "+", detail: "QINGSHAN CARE CENTER",
    navigation: [["院区导航", "directory"]],
  },
  feng: {
    brand: "如初文化", mark: "如", detail: "京海如初文化传播有限公司",
    navigation: [["关于我们", "feng"], ["旧项目查询", "feng/projects"], ["节目作品", "parenting"], ["创办人联系", "contacts/mother"]],
  },
  parenting: {
    brand: "京海生活台", mark: "生", detail: "家庭与生活栏目",
    navigation: [["育儿经", "parenting"], ["嘉宾机构", "feng"]],
  },
};

const institutionSections = new Set(Object.keys(institutionSites));

const institutionHomeTitles = {
  university: "研究生院",
  company: "林氏集团",
  registry: "查企业",
  directory: "院区导航",
  feng: "关于如初文化",
  parenting: "《育儿经》｜冯如谈家里两个孩子",
};

const institutionHomePhotos = {
  clinical: "clinical",
  huimin: "huimin",
  "care-center": "qingshan",
  directory: "qingshan",
  "health-register": "health-register",
  "care-guide": "care-guide",
  "health-watch": "health-watch",
  company: "lin-group",
  feng: "ruchu",
  foundation: "foundation",
};

function officePhoto(asset, caption) {
  const photo = node("div", "", "office-photo");
  photo.style.backgroundImage = "url(assets/homepages/" + asset + ".webp)";
  const watching = openingProgress.companyFailures >= 3;
  photo.classList.toggle("watching", watching);
  photo.setAttribute("role", "img");
  photo.setAttribute("aria-label", watching ? "照片里的人面无表情地望向镜头" : caption);
  return photo;
}

function buildInstitutionBanner(section, heading) {
  const banner = node("header", "", "site-home-banner");
  const image = document.createElement("img");
  image.alt = "";
  image.width = 1680;
  image.height = 672;
  image.src = "assets/homepages/" + institutionHomePhotos[section] + ".webp";
  const inner = node("div", "", "site-home-banner-inner");
  inner.append(heading);
  banner.append(image, inner);
  return banner;
}

function buildInstitutionHeader(section, id, theme) {
  const bar = node("header", "", "institution-bar");
  const inner = node("div", "", "institution-inner institution-bar-inner");
  const brand = link("", section, "institution-brand");
  const mark = node("span", theme.mark, "institution-mark");
  mark.setAttribute("aria-hidden", "true");
  const wordmark = node("span", "", "institution-wordmark");
  wordmark.append(node("strong", theme.brand), node("small", theme.detail));
  brand.append(mark, wordmark);

  const navigation = node("nav", "", "institution-nav");
  navigation.setAttribute("aria-label", theme.brand + "站内导航");
  const activeRoute = section + (id ? "/" + id : "");
  for (const [label, route] of theme.navigation) {
    const anchor = route.split("/")[0] === section ? link(label, route, "institution-nav-link") : tabLink(label, route, "institution-nav-link");
    if (route === activeRoute) anchor.setAttribute("aria-current", "page");
    navigation.append(anchor);
  }
  inner.append(brand, navigation);
  bar.append(inner);
  return bar;
}

function buildInstitutionHeading(section, id, title, query) {
  const heading = node("h2", title, "institution-heading");
  heading.tabIndex = -1;
  if (!id && institutionHomePhotos[section]) {
    return { hero: buildInstitutionBanner(section, heading), heading };
  }
  const hero = node("header", "", "institution-hero");
  const inner = node("div", "", "institution-inner institution-hero-inner");
  const copy = node("div", "", "institution-hero-copy");
  if (id || (section === "registry" && query)) {
    const path = node("nav", "", "institution-crumbs");
    path.setAttribute("aria-label", "当前位置");
    const current = node("span", title);
    current.setAttribute("aria-current", "page");
    path.append(link(institutionHomeTitles[section], section, "institution-crumb-home"), current);
    copy.append(path);
  }

  copy.append(heading);
  inner.append(copy);
  if (section === "parenting") inner.append(buildFounderPortrait(section));
  hero.append(inner);
  return { hero, heading, copy };
}

function buildFounderPortrait(section) {
  const portrait = node("figure", "", "institution-portrait");
  const frame = node("div", "", "institution-portrait-frame");
  const monogram = node("span", "如", "institution-portrait-monogram");
  monogram.setAttribute("aria-hidden", "true");
  const image = document.createElement("img");
  image.alt = "";
  image.hidden = true;
  image.addEventListener("load", () => { image.hidden = false; }, { once: true });
  image.addEventListener("error", () => image.remove(), { once: true });
  image.src = "assets/portraits/feng-ru.webp";
  frame.append(monogram, image);
  portrait.append(frame, node("figcaption", section === "feng" ? "冯如 · 创办人" : "冯如 · 嘉宾"));
  return portrait;
}

function formatInstitutionDirectory(body) {
  const headings = [...body.querySelectorAll(":scope > h3")];
  if (!headings.length) return;
  const addresses = node("ul", "", "institution-directory");
  headings[0].before(addresses);
  for (const title of headings) {
    const description = title.nextElementSibling;
    const card = node("li", "", "institution-address");
    const symbol = node("span", "", "institution-location-pin");
    symbol.setAttribute("aria-hidden", "true");
    card.append(symbol, title);
    if (description?.tagName === "P") card.append(description);
    addresses.append(card);
  }
}

function renderInstitutionSite(container, section, id, params, renderContent) {
  if (section === "company" && id === "workspace" && openingProgress.companySignedIn) {
    return renderBolanOffice(container, params);
  }
  if (section === "company") return renderCompanySite(container, id, renderContent);
  const theme = institutionSites[section];
  const query = params.get("q")?.trim();
  const title = id ? webSites[section]?.pages[id]?.title : institutionHomeTitles[section];
  const visibleTitle = !id && section === "registry" && query ? "企业查询结果" : title ?? "页面未找到";
  const site = node("div", "", "institution-site");
  site.dataset.site = section;
  site.dataset.page = id || (section === "registry" && query ? "results" : "home");
  const bar = buildInstitutionHeader(section, id, theme);
  const { hero, heading, copy } = buildInstitutionHeading(section, id, visibleTitle, query);
  const body = node("div", "", "source-body institution-content institution-inner");
  renderContent(body);
  if (section === "university" && !id) {
    const introduction = body.querySelector(":scope > p");
    if (introduction) {
      introduction.classList.add("institution-description");
      copy.append(introduction);
    }
    body.prepend(node("h3", "研究生项目"));
  }
  if (section === "feng" && !id) body.prepend(buildFounderPortrait(section));
  if (section === "directory") formatInstitutionDirectory(body);
  site.append(bar, hero, body);
  container.replaceChildren(site);
  return heading;
}

function companyList(articles) {
  const list = node("div", "", "company-list");
  for (const [label, id] of articles) {
    const row = link("", "company/" + id, "company-row");
    row.append(node("small", label), node("strong", webSites.company.pages[id].title));
    list.append(row);
  }
  return list;
}

function companyReport() {
  const report = link("", "company/offices", "company-report");
  report.append(officePhoto("office-reporter", "记者在京海港滨水步道出镜"),
    node("small", "全球业务　/　驻站报道"), node("strong", webSites.company.pages.offices.title));
  return report;
}

function renderCompanyHome(site, heading) {
  const hero = node("section", "", "company-hero");
  const backdrop = node("div", "", "company-backdrop");
  const inner = node("div", "", "institution-inner company-hero-inner");
  const copy = node("div", "", "company-slide");
  copy.setAttribute("aria-live", "polite");
  const controls = node("div", "", "company-controls");
  const select = index => {
    const [topic, title, summary, action, id, asset] = companySlides[index];
    backdrop.dataset.asset = asset;
    backdrop.replaceChildren();
    if (asset !== "lin-group") backdrop.append(officePhoto(asset, topic));
    heading.textContent = title;
    copy.replaceChildren(heading, node("p", summary), link(action, "company/" + id, "company-action"));
    for (const [i, control] of [...controls.children].entries()) {
      control.setAttribute("aria-pressed", String(i === index));
    }
  };
  companySlides.forEach(([topic], index) => {
    const control = button(topic);
    control.addEventListener("click", () => select(index));
    controls.append(control);
  });
  select(0);
  inner.append(copy, controls);
  hero.append(backdrop, inner);

  const news = node("section", "", "institution-inner company-news");
  const columns = node("div", "", "company-news-columns");
  const notices = node("div");
  const header = node("div", "", "company-news-header");
  header.append(node("h3", "集团公告"), link("全部公告　→", "company/announcements", "company-more"));
  notices.append(header, companyList(companyChannels.announcements.articles));
  columns.append(companyReport(), notices);
  news.append(columns);
  const features = node("div", "", "company-features");
  for (const [id, story] of [["about", "brothers"], ["community", "family"]]) {
    const card = link("", "company/" + story, "company-feature");
    card.append(node("small", companyChannels[id].title), node("strong", webSites.company.pages[story].title));
    features.append(card);
  }
  news.append(features);
  site.append(hero, news);
}

function renderCompanyChannel(body, id) {
  const channel = companyChannels[id];
  body.append(node("p", channel.intro, "company-intro"));
  if (id === "business") {
    const offices = node("div", "", "company-offices");
    for (const [asset, name, service] of [
      ["office-jinghai", "京海办公室", "供应商遴选、样品确认、批次品控与出运协调"],
      ["office-overseas", "海外办公室", "订单受理、到港验收、本地交付与售后服务"],
    ]) {
      const office = node("article");
      office.append(officePhoto(asset, name), node("h3", name), node("p", service));
      offices.append(office);
    }
    body.append(offices);
  }
  body.append(companyList(channel.articles));
}

function renderCompanySite(container, id, renderContent) {
  const site = node("div", "", "institution-site company-site");
  site.dataset.site = "company";
  site.dataset.page = id || "home";
  const channel = Object.keys(companyChannels).find(key =>
    companyChannels[key].articles.some(([, article]) => article === id));
  const bar = buildInstitutionHeader("company", id, institutionSites.company);
  if (channel) bar.querySelector('a[href="#company/' + channel + '"]').setAttribute("aria-current", "location");
  site.append(bar);

  let heading;
  if (!id) {
    heading = node("h2");
    heading.tabIndex = -1;
    renderCompanyHome(site, heading);
  } else {
    const header = buildInstitutionHeading("company", id, webSites.company.pages[id].title);
    heading = header.heading;
    const crumbs = header.hero.querySelector(".institution-crumbs");
    crumbs.lastElementChild.remove();
    if (channel) crumbs.append(link(companyChannels[channel].title, "company/" + channel, "institution-crumb-home"));
    const body = node("div", "", "source-body institution-content institution-inner");
    if (Object.hasOwn(companyChannels, id)) renderCompanyChannel(body, id);
    else {
      body.classList.add("company-article");
      renderContent(body);
      if (channel) body.append(link("←　返回" + companyChannels[channel].title, "company/" + channel, "company-return"));
    }
    site.append(header.hero, body);
  }
  const footer = node("footer", "", "company-footer");
  const links = node("nav", "", "institution-inner");
  links.setAttribute("aria-label", "林氏集团页脚导航");
  links.append(link("© 林氏集团　LIN GROUP", "company", "company-copyright"));
  for (const [label, route] of institutionSites.company.navigation.slice(1)) links.append(link(label, route, "company-footer-link"));
  footer.append(links);
  site.append(footer);
  container.replaceChildren(site);
  return heading;
}
