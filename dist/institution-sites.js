"use strict";

const institutionSites = {
  university: {
    brand: "北海大学", mark: "北", detail: "BEIHAI UNIVERSITY",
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
    brand: "如初教育", mark: "", detail: "RUCHU EDUCATION",
    navigation: [],
  },
  parenting: {
    brand: "京海生活台", mark: "生", detail: "家庭与生活栏目",
    navigation: [],
  },
};

const institutionSections = new Set(Object.keys(institutionSites));

const institutionHomeTitles = {
  university: "研究生院",
  company: "林氏集团",
  registry: "查企业",
  directory: "院区导航",
  feng: "关于我们",
  parenting: webSites.parenting.pages[""].title,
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
  foundation: "foundation",
};

function officePhoto(asset, caption) {
  const photo = node("div", "", "office-photo");
  photo.style.backgroundImage = "url(assets/homepages/" + asset + ".webp)";
  photo.setAttribute("role", "img");
  photo.setAttribute("aria-label", caption);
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

function companyMark() {
  const mark = node("span", "", "company-mark");
  mark.setAttribute("aria-hidden", "true");
  return mark;
}

function buildInstitutionBrand(section, theme) {
  const brand = link("", section, "institution-brand");
  const isCompany = section === "company";
  if (isCompany) brand.classList.add("company-brand");
  const mark = isCompany ? companyMark() : node("span", theme.mark, "institution-mark");
  if (!isCompany) mark.setAttribute("aria-hidden", "true");
  const wordmark = node("span", "", "institution-wordmark");
  wordmark.append(node("strong", theme.brand), node("small", theme.detail));
  brand.append(mark, wordmark);
  return brand;
}

function buildInstitutionHeader(section, id, theme) {
  const bar = node("header", "", "institution-bar");
  const inner = node("div", "", "institution-inner institution-bar-inner");
  inner.append(buildInstitutionBrand(section, theme));
  if (theme.navigation.length) {
    const navigation = node("nav", "", "institution-nav");
    navigation.setAttribute("aria-label", theme.brand + "站内导航");
    const activeRoute = section + (id ? "/" + id : "");
    for (const [label, route] of theme.navigation) {
      const anchor = route.split("/")[0] === section ? link(label, route, "institution-nav-link") : tabLink(label, route, "institution-nav-link");
      if (route === activeRoute) anchor.setAttribute("aria-current", "page");
      navigation.append(anchor);
    }
    inner.append(navigation);
  }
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
  if (section === "parenting") {
    copy.append(node("p", webSites.parenting.pages[""].byline, "institution-description"));
    inner.append(buildFounderPortrait(section));
  }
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

function ruchuSidebar() {
  const home = webSites.feng.pages[""];
  const sidebar = node("aside", "", "ruchu-side");
  const founder = node("section");
  founder.append(node("h3", "创办人"), buildFounderPortrait("feng"));
  const program = node("section");
  const photo = node("figure", "", "source-body ruchu-program-photo");
  const still = node("img");
  still.src = home.interview.photo;
  still.alt = home.interview.caption;
  photo.append(still, node("figcaption", home.interview.caption));
  enablePostPhotos(photo);
  program.append(node("h3", "节目访谈"), photo);
  sidebar.append(founder, program);
  return sidebar;
}

function ruchuInterview(interview) {
  const feature = node("section", "", "ruchu-interview");
  const text = node("div", "", "ruchu-copy");
  renderWebBlocks(text, interview.blocks, "feng");
  feature.append(node("h3", interview.title), node("p", interview.byline, "ruchu-credit"), text);
  return feature;
}

function ruchuCarousel(photos) {
  const box = node("section", "", "ruchu-carousel");
  box.setAttribute("aria-label", "如初教育课堂照片");
  const stage = node("div", "", "source-body ruchu-slides");
  const controls = node("div", "", "ruchu-controls");
  const words = openingFacts.slogan.split("，");
  photos.forEach((photo, index) => {
    const image = node("img");
    image.src = photo.src;
    image.alt = photo.alt + "墙上的标语写着“" + words[index] + "”。";
    stage.append(image);
    const choice = button(String(index + 1));
    choice.setAttribute("aria-label", "第 " + (index + 1) + " 张");
    choice.addEventListener("click", () => select(index));
    controls.append(choice);
  });
  enablePostPhotos(stage, {allowZoom: true});
  const slides = stage.querySelectorAll(".post-photo-open");
  const viewer = stage.querySelector("dialog");
  const pause = button("");
  controls.append(pause);
  box.append(stage, controls);

  let current = 0;
  let paused = false;
  let timer;
  function select(index) {
    current = index;
    slides.forEach((slide, i) => {
      slide.inert = i !== current;
      controls.children[i].setAttribute("aria-pressed", String(i === current));
    });
    clearTimeout(timer);
    if (paused || viewer.open) return;
    timer = setTimeout(() => {
      if (!box.isConnected || viewer.open) return;
      select(document.hidden ? current : (current + 1) % slides.length);
    }, 4000);
  }
  function setPaused(value) {
    paused = value;
    pause.textContent = paused ? "▶" : "Ⅱ";
    pause.title = paused ? "继续轮播" : "暂停轮播";
    pause.setAttribute("aria-label", pause.title);
    select(current);
  }
  pause.addEventListener("click", () => setPaused(!paused));
  viewer.addEventListener("close", () => select(current));
  setPaused(false);
  return box;
}

function renderRuchuSite(container, site, title, renderContent) {
  const home = webSites.feng.pages[""];
  const paper = node("div", "", "ruchu-paper");
  const header = buildInstitutionHeader("feng", "", institutionSites.feng);
  const path = node("div", "", "ruchu-path");
  path.append(node("span", "欢迎光临如初教育网站！"), "您现在的位置：", link("首页", "feng", "ruchu-home"));

  const layout = node("div", "", "ruchu-layout");
  const content = node("div", "", "ruchu-content");
  const article = node("article");
  const heading = node("h2", title);
  heading.tabIndex = -1;
  const copy = node("div", "", "ruchu-copy");
  renderContent(copy);
  article.append(heading, copy);
  content.append(ruchuCarousel(home.classroomPhotos), article, ruchuInterview(home.interview));
  layout.append(content, ruchuSidebar());
  const footer = node("footer", "版权所有　" + webSites.feng.title);
  paper.append(header, path, layout, footer);
  site.append(paper);
  container.replaceChildren(site);
  return heading;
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
  if (section === "feng") return renderRuchuSite(container, site, visibleTitle, renderContent);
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
  if (section === "parenting") enablePostPhotos(body, {allowZoom: true});
  if (section === "directory") formatInstitutionDirectory(body);
  site.append(bar, hero, body);
  container.replaceChildren(site);
  return heading;
}

function companyList(articles) {
  const list = node("div", "", "company-list");
  for (const [label, id] of articles) {
    const row = link("", "company/" + id, "company-row");
    if (label) row.append(node("small", label));
    row.append(node("strong", webSites.company.pages[id].title));
    list.append(row);
  }
  return list;
}

function renderCompanyHome(site, heading) {
  const hero = node("section", "", "company-hero");
  const backdrop = node("div", "", "company-backdrop");
  const inner = node("div", "", "institution-inner company-hero-inner");
  const copy = node("div", "", "company-slide");
  copy.setAttribute("aria-live", "polite");
  const controls = node("div", "", "company-controls");
  const select = index => {
    const [topic, title, summary, asset] = companySlides[index];
    backdrop.dataset.asset = asset;
    backdrop.replaceChildren();
    if (asset !== "lin-group") backdrop.append(officePhoto(asset, topic));
    heading.textContent = title;
    copy.replaceChildren(heading, node("p", summary));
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

  site.append(hero);
}

function formatOfficeHeadline(heading) {
  if (!heading) return;
  const [title, subtitle] = heading.textContent.split("｜");
  if (!subtitle) return;
  const separator = node("span", "｜");
  separator.hidden = true;
  heading.replaceChildren(title, separator, node("span", subtitle, "office-subtitle"));
}

function renderCompanyChannel(body, id, header) {
  const channel = companyChannels[id];
  const intro = node("p", channel.intro, "company-intro");
  const articles = companyList(channel.articles);
  if (id !== "business") {
    body.append(intro, articles);
    return;
  }
  header.copy.append(intro);
  const offices = node("div", "", "company-offices");
  for (const [asset, name, service] of [
    ["office-jinghai", "京海办公室", "供应商遴选、样品确认、批次品控与运输协调"],
    ["office-overseas", "海外办公室", "订单受理、到港验收、面对面交付与售后服务"],
  ]) {
    const office = node("article");
    office.append(node("h3", name), node("p", service), officePhoto(asset, name));
    offices.append(office);
  }
  const feature = node("div", "", "company-report");
  renderWebBlocks(feature, [youngLinHaiStatue], "company");
  // 铜像和叠在照片上的图注一起绘制。
  feature.querySelector("img").decoding = "sync";
  formatOfficeHeadline(articles.querySelector('a[href="#company/offices"] strong'));
  feature.append(articles);
  body.append(offices, feature);
}

function layoutOfficeReport(header, body) {
  formatOfficeHeadline(header.heading);
  const byline = body.querySelector(":scope > p");
  if (byline) header.copy.append(byline);
}

function renderCompanySite(container, id, renderContent) {
  const site = node("div", "", "institution-site company-site");
  site.dataset.site = "company";
  site.dataset.page = id || "home";
  const channel = companyArticleChannel(id);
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
    if (Object.hasOwn(companyChannels, id)) renderCompanyChannel(body, id, header);
    else {
      body.classList.add("company-article");
      renderContent(body);
      if (id === "offices") layoutOfficeReport(header, body);
      const published = companyChannels.announcements.articles.find(([, article]) => article === id)?.[0];
      if (published) {
        const [year, month, day] = published.split(".");
        const date = node("time", `${year} 年 ${Number(month)} 月 ${Number(day)} 日`, "record-origin");
        date.dateTime = published.replaceAll(".", "-");
        body.prepend(date);
      }
      if (channel) body.append(link("←　返回" + companyChannels[channel].title, "company/" + channel, "company-return"));
    }
    site.append(header.hero, body);
  }
  const footer = node("footer", "", "company-footer");
  const footerInner = node("div", "", "institution-inner");
  footerInner.append(link("© 林氏集团　LIN GROUP", "company", "company-copyright"));
  footer.append(footerInner);
  site.append(footer);
  container.replaceChildren(site);
  return heading;
}
