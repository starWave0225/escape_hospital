"use strict";

const transferPassengers = ["林海", "林晨", "林心雨", "林画", "林一"];
const transferRows = PostcodeMap.transferSites.map((destination, index) => ({
  ...destination, passenger: transferPassengers[index],
}));
const transferCode = [2, 4, 0, 3, 1].map(i => transferRows[i].postal).join("");

function normalizeTransferCode(query) {
  return query.normalize("NFKC").replace(/[\s,、;]+/gu, "");
}

Object.assign(WebContacts, openingPhones);
const contactIds = Object.keys(WebContacts).filter(id => id !== "endings");
const webSites = {
  ...WebPublicSites,
  ...WebEvidenceSites,
  ...V3Sites,
  transfer: {
    title: "转运回执", domain: "transfer.local", description: "按同批回执查询原始联络点。",
    keywords: ["转运回执 校验 邮编 联络点"], pages: Object.fromEntries(
      [["", "转运回执查询"], ...transferRows.map(({ passenger }, index) => ["0" + (index + 1), passenger + " · 转运回执"])]
        .map(([id, title]) => [id, { title }]),
    ),
  },
  endings: {
    title: "消息回执", domain: "outcome.local", searchable: false,
    pages: Object.fromEntries(Object.entries(WebContacts.endings).map(([id, { title }]) => [id, { title }])),
  },
};
for (const [site, pages] of Object.entries(V3PageAdditions)) {
  webSites[site] = { ...webSites[site], pages: { ...webSites[site].pages, ...pages } };
}
installCasePublication(webSites);
installOpeningPublic(webSites);
installOpeningBlog(webSites);
installOpeningEntrances(webSites);

function marked(tag, text, className) {
  const element = node(tag, "", className);
  for (const [index, part] of text.split("**").entries()) {
    element.append(index % 2 === 1 ? node("strong", part) : document.createTextNode(part));
  }
  return element;
}

function siteLink(label, destination, section) {
  // 外站引用集团公开文章时，读者从官网首页进入所属栏目。
  if (section !== "company" && destination.startsWith("company/")) {
    const id = destination.split("/")[1];
    if (companyArticleChannel(id)) {
      return tabLink("林氏集团官网", "company");
    }
  }
  return (destination.split("/")[0] === section ? link : tabLink)(label, destination);
}

function createDiaryTalisman() {
  const stage = node("div", "", "diary-talisman-stage");
  const inscription = node("div", "", "diary-under-ink");
  inscription.id = "diary-talisman-inscription";
  inscription.hidden = true;
  inscription.append(node("span", "林海"), node("span", "林海"));

  const lift = button("");
  lift.className = "diary-talisman-lift";
  lift.setAttribute("aria-controls", inscription.id);
  lift.setAttribute("aria-expanded", "false");
  const paper = node("img", "", "diary-talisman-paper");
  paper.alt = "";
  paper.width = 750;
  paper.height = 2097;
  paper.decoding = "async";
  paper.src = "assets/diary/folded-talisman-night.webp";
  const label = node("span", "掀开符纸", "diary-talisman-action");
  lift.append(paper, label);
  lift.addEventListener("click", () => {
    const lifted = inscription.hidden;
    inscription.hidden = !lifted;
    stage.toggleAttribute("data-lifted", lifted);
    lift.setAttribute("aria-expanded", String(lifted));
    label.textContent = lifted ? "放回符纸" : "掀开符纸";
  });
  stage.append(inscription, lift);
  return stage;
}

function renderWebBlocks(body, blocks, section) {
  for (const [type, text, detail, variant] of blocks) {
    if (type === "link") body.append(siteLink(text, detail, section));
    else if (type === "phone") body.append(contactNumberField(text, detail));
    else if (type === "call") body.append(phoneCallButton(detail, text));
    else if (type === "h") body.append(marked(section === "people" ? "h2" : "h3", text));
    else if (type === "quote") body.append(marked("blockquote", text));
    else if (type === "notices") {
      const notices = node("ul", "", "v3-notices");
      notices.setAttribute("aria-label", "院务公告");
      for (const [date, id] of text) {
        const row = node("li");
        const notice = link(webSites[section].pages[id].title, section + "/" + id, "v3-notice-link");
        const time = node("time", date.replaceAll("-", "/"));
        time.dateTime = date;
        row.append(notice, time);
        notices.append(row);
      }
      body.append(notices);
    } else if (type === "relationships") {
      const list = node("ul", "", "encyclopedia-relations");
      list.setAttribute("aria-label", "人物关系");
      for (const [person, relation] of text) {
        const card = person.route ? siteLink("", person.route, section) : node("div");
        card.className = "encyclopedia-person";
        const photo = node("img");
        photo.alt = "";
        photo.src = person.portrait;
        card.append(photo, node("strong", person.name), node("span", relation));
        const item = node("li");
        item.append(card);
        list.append(item);
      }
      body.append(list);
    } else if (type === "fields") {
      const fields = node("table", "", "v3-fields");
      if (Array.isArray(detail)) {
        const heading = fields.createTHead().insertRow();
        for (const label of detail) {
          const cell = node("th", label);
          cell.scope = "col";
          heading.append(cell);
        }
      }
      const rows = node("tbody");
      for (const [label, value, action] of text) {
        const row = node("tr");
        const key = node("th", label);
        key.scope = "row";
        const cell = marked("td", value);
        if (action?.destination) {
          cell.append(" ", tabLink(action.label, action.destination, "field-action"));
        }
        row.append(key, cell);
        rows.append(row);
      }
      fields.append(rows);
      body.append(fields);
    } else if (type === "video") {
      const figure = node("figure", "", "v3-inline-photo");
      const clip = node("video");
      clip.controls = true;
      clip.playsInline = true;
      clip.preload = "metadata";
      clip.src = text;
      if (variant) {
        const captions = document.createElement("track");
        captions.kind = "captions";
        captions.label = "中文";
        captions.srclang = "zh";
        captions.src = variant;
        captions.default = true;
        clip.append(captions);
      }
      clip.setAttribute("aria-label", detail);
      clip.style.maxWidth = "100%";
      figure.append(clip, node("figcaption", detail));
      body.append(figure);
    } else if (type === "office-photo") {
      const figure = node("figure", "", "office-report-photo");
      figure.append(officePhoto(text, detail), node("figcaption", detail));
      body.append(figure);
    } else if (type === "image") {
      const figure = node("figure", "", "v3-inline-photo");
      if (variant) figure.dataset.variant = variant;
      const photo = node("img");
      photo.src = text;
      photo.alt = detail;
      photo.decoding = "async";
      if (variant === "case-envelope") {
        const zoom = button("");
        zoom.setAttribute("aria-label", "放大照片");
        zoom.append(photo);
        zoom.addEventListener("click", () => {
          const viewer = node("dialog", "", "press-zoom");
          const close = button("关闭");
          close.addEventListener("click", () => viewer.close());
          const full = photo.cloneNode();
          full.alt = "京海惠民医院 · 王多丽 · 病案号 HM-0418";
          viewer.append(close, full);
          figure.append(viewer);
          viewer.addEventListener("close", () => viewer.remove());
          viewer.showModal();
        });
        figure.append(zoom);
      } else figure.append(photo);
      if (variant !== "uncaptioned") figure.append(node("figcaption", detail));
      body.append(figure);
    } else if (type === "transfer-stub") {
      const fold = node("details", "", "archive-transfer-stub");
      const slip = node("div", "", "archive-transfer-paper");
      slip.append(node("small", "转送底稿　JH-0620"), node("samp", transferCode));
      slip.append(node("p", "林家五人，含林一。原定院址各一处。"));
      const source = location.hash.slice(1);
      fold.addEventListener("toggle", () => {
        if (fold.open) CaseDesk.collect("batch", "转送底稿 · JH-0620", transferCode, source);
      });
      fold.append(node("summary", text), slip, tabLink("打开地图", "map"));
      body.append(fold);
    } else if (type === "contributions") {
      for (const [place, date, stars, comment] of text) {
        const entry = node("article", "", "place-contribution");
        const meta = node("div", "", "place-contribution-meta");
        const time = node("time", date);
        time.dateTime = date.replaceAll("/", "-");
        meta.append(time, node("span", stars, "place-stars"));
        entry.append(node("h3", place), meta, node("p", comment));
        body.append(entry);
      }
    } else if (type === "reviews") {
      for (const [date, author, stars, comment, profile] of text) {
        const entry = node("article", "", "place-review");
        entry.append(node("span", author[0], "place-avatar"),
          profile ? link(author, profile, "place-reviewer") : node("strong", author),
          node("time", date), node("span", stars, "place-stars"), node("p", comment));
        body.append(entry);
      }
    } else if (type === "messages") renderCaseMessages(body, text);
    else if (type === "shore-photo") {
      const envelope = node("details", "", "source-note");
      envelope.append(node("summary", "几个月后，跟林一去海边"));
      renderWebBlocks(envelope, [["image", caseImages.shore, text]], section);
      body.append(envelope);
    }
    else if (type === "birthday-photo") renderBirthdayPhoto(body);
    else if (type === "diary-imprint") {
      const fold = node("details", "", "diary-imprint");
      fold.append(node("summary", text + " · " + detail + "　把薄纸举到灯前"),
        node("p", "从纸背看清的铅笔字　" + [...detail].reverse().join("")));
      body.append(fold);
    }
    else if (type === "diary-note") body.append(marked("p", text, "diary-note"));
    else if (type === "diary-photo") {
      const photo = node("figure", "", "diary-snapshot");
      photo.dataset.photo = text;
      const image = node("img");
      image.alt = "";
      [image.width, image.height] = text === "floral-dress" ? [1122, 1402] : [1536, 1024];
      image.decoding = "async";
      image.src = `assets/diary/${text}.webp`;
      photo.append(image, marked("figcaption", detail));
      body.append(photo);
    } else if (type === "scene") {
      const scene = node("figure", "", "web-scene");
      scene.dataset.scene = text;
      if (text === "talisman") {
        scene.append(createDiaryTalisman());
      } else if (text === "altar") {
        scene.append(createArchiveAltarHall());
      }
      scene.append(marked("figcaption", detail));
      if (text === "altar") {
        const replay = button("重看灵堂");
        replay.className = "web-altar-open";
        replay.addEventListener("click", () => openArchiveAltar(true));
        scene.querySelector("figcaption").append(replay);
      }
      body.append(scene);
    } else body.append(marked("p", text));
  }
}

function renderRegistrySearch(body, query) {
  const form = node("form", "", "lookup-form web-site-search");
  const label = node("label", "查询企业");
  label.htmlFor = "web-site-search";
  const input = node("input");
  input.id = label.htmlFor;
  input.type = "search";
  input.value = query;
  input.maxLength = 100;
  input.placeholder = "输入企业名称";
  form.append(label, input, button("站内搜索", "submit"));
  form.addEventListener("submit", event => {
    event.preventDefault();
    const text = input.value.trim();
    goBrowser("#registry" + (text ? "?" + new URLSearchParams({ q: text }) : ""));
  });
  body.append(form);
  if (!query) return;

  const terms = normalizeSearch(query).split(/\s+/u);
  const results = Object.entries(webSites.registry.pages).filter(([id, page]) => {
    if (!id) return false;
    const bodyText = page.blocks.filter(([type]) => type !== "link").map(([, text]) => text).join(" ");
    return textMatches(page.title + " " + bodyText.replaceAll("**", ""), terms);
  });
  if (!results.length) body.append(node("p", "没有找到相关资料。"));
  for (const [id, { title }] of results) body.append(link(title, "registry/" + id));
}

function normalizeProjectCode(value) {
  return value.normalize("NFKC").toUpperCase().replace(/[‐‑‒–—−]/gu, "-").replace(/\s+/gu, "");
}

function renderRuchuProjectSearch(body, params) {
  const code = (params.get("code") ?? "").slice(0, 40);
  const form = node("form", "", "lookup-form web-site-search");
  const label = node("label", "项目编号");
  label.htmlFor = "ruchu-project-code";
  const input = node("input");
  input.id = label.htmlFor;
  input.type = "search";
  input.maxLength = 40;
  input.autocomplete = "off";
  input.spellcheck = false;
  input.required = true;
  input.value = code;
  form.append(label, input, button("查询档案", "submit"));
  form.addEventListener("submit", event => {
    event.preventDefault();
    const value = normalizeProjectCode(input.value);
    goBrowser("#feng/projects" + (value ? "?" + new URLSearchParams({ code: value }) : ""));
  });
  body.append(node("p", "这里可按项目原编号查阅如初教育时期保留的公开摘要。"), form);
  if (!params.has("code")) return;
  if (normalizeProjectCode(code) === ruchuProjectCode) {
    renderWebBlocks(body, webSites.feng.pages.projects.blocks, "feng");
  } else {
    const feedback = node("p", "没有找到这个编号。请核对原件上的字母、数字和连字符。", "feedback");
    feedback.setAttribute("role", "status");
    body.append(feedback);
  }
}

function canViewEnding(id) {
  return Boolean(ending) && (ending === id || (ending === "truth" && id === "rescued"));
}

function renderPickupSlip(body) {
  const slip = node("section", "", "pickup-carbon");
  slip.append(node("h3", "05 · 夜班签收底联"), node("p", "青山康宁疗养中心留存联　｜　6 月 20 日夜"));
  renderWebBlocks(slip, [["fields", [
    ["接收班组", "住院夜班"],
    ["随身物品", "北海大学行李牌，拉杆箱一只，暂放护士站。"],
    ["院区", "复写纸错开半格，只印下了框线。"],
  ]]], "transfer");
  body.append(slip);
  renderPickupAddress(body, "receipt");
}

function renderPickupAddress(body, source) {
  if (pingClues.has("transfer-verified")) {
    body.append(node("p", "已核对接应地点 · 青山康宁疗养中心东院区住院部，松桥路 18 号。", "complete-note"),
      phoneCallButton("police", "拨打 110 求助"),
      tabLink("翻找林画的院外联系人", "press/lin-hua"), tabLink("集团公开联络处", "company"),
      tabLink("查找母亲的联络方式", "parenting"));
    if (pingClues.has("diary")) body.append(tabLink("向共享人核对床位", "contacts/ping"));
    return;
  }
  body.append(tabLink("打开地图", "map"));
  hospitalInput(body, "记下推定院址", () => render(true));
}

function hospitalInput(body, submitLabel, onMatch, inputId = "hospital-name") {
  const form = node("form", "", "lookup-form hospital-entry");
  const label = node("label", "林一在哪家医院？");
  const input = node("input");
  input.id = label.htmlFor = inputId;
  input.type = "text";
  input.autocomplete = "off";
  input.spellcheck = false;
  input.required = true;
  input.placeholder = "输入医院全名";
  const feedback = node("p", "", "feedback");
  feedback.setAttribute("role", "status");
  form.append(label, input, button(submitLabel, "submit"), feedback);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const name = input.value.normalize("NFKC").replace(/\s+/gu, "");
    const place = PostcodeMap.transferSites[4];
    const normalized = name.replace(/^京海市?/u, "").replace(/东院区(?:住院部)?$/u, "");
    if (normalized !== place.name) {
      feedback.textContent = "这个院名还对不上，请再核对。";
      input.focus();
      return;
    }
    pingClues.add("transfer-verified");
    CaseDesk.collect("location", "林一 · 推定院址", place.name + "　" + place.address, "map?q=" + place.postal);
    save();
    onMatch(name);
  });
  body.append(form);
}

function renderTransfer(body, id, params) {
  if (!pingClues.has("transfer-verified")) {
    body.append(node("p", "请先核实林一的去向。"), tabLink("打开地图", "map"));
    return;
  }
  if (id) {
    const { passenger, name, postal, address } = transferRows[Number(id) - 1];
    const fields = node("dl", "", "web-record");
    for (const [label, value] of [
      ["项目", "院外康复转运"], ["批次", "JH-0620"], ["回执序号", id],
      ["姓名", "**" + passenger + "**"], ["纸面目的地", "**" + name + "**"],
      ["目的地地址", address], ["目的地邮编", "**" + postal + "**"],
    ]) {
      fields.append(node("dt", label), marked("dd", value));
    }
    body.append(fields, tabLink("在地图查这个邮编", "map?" + new URLSearchParams({ q: postal })),
      link("打开同批回执查询", "transfer"));
    if (id === "05") body.append(link("翻到夜班签收底联", "transfer?code=" + postal));
    return;
  }

  const form = node("form", "", "lookup-form");
  const label = node("label", "回执邮编或整批号码");
  label.htmlFor = "transfer-code";
  const input = node("input");
  input.id = label.htmlFor;
  input.inputMode = "numeric";
  input.autocomplete = "off";
  input.maxLength = 48;
  const query = params.get("code") ?? "";
  input.value = query;
  form.append(label, input, button("查询", "submit"));
  form.addEventListener("submit", event => {
    event.preventDefault();
    goBrowser("#transfer?" + new URLSearchParams({ code: normalizeTransferCode(input.value) }));
  });
  body.append(node("p", "持有共享联可按该联邮编调阅签收底联。整批查询请照录底稿上的三十位数字。"), form);
  const batch = node("details", "", "case-attachment-group");
  batch.open = !params.has("code");
  batch.append(node("summary", "查看本批回执 · JH-0620"));
  const receipts = node("ul", "", "case-attachment-list");
  for (const [index, { passenger }] of transferRows.entries()) {
    const receipt = String(index + 1).padStart(2, "0");
    const item = node("li");
    if (receipt !== "05" || pingClues.has("receipt")) {
      item.append(link(receipt + " · " + passenger, "transfer/" + receipt, "record-link"));
    } else {
      item.append(node("span", "05 · 待共享"), link("问项目联系人", "contacts/ping", "record-link"));
    }
    receipts.append(item);
  }
  batch.append(receipts);
  body.append(batch);
  if (!params.has("code")) return;
  const normalized = normalizeTransferCode(query);
  if (normalized !== transferCode && normalized !== transferRows.at(-1).postal) {
    const text = /^\d{30}$/.test(normalized) ? "查不到这批回执。看一下编号顺序。"
      : /^\d{6}$/.test(normalized) ? "此号码没有可调阅的夜班签收底联。纸面目的地可在地图上查询。"
      : /^\d{24}$/.test(normalized) ? "还少一联回执。公开附件止于 04。"
      : "请核对共享联的六位邮编，或填写同批五张回执的整组号码。";
    const feedback = node("p", text, "feedback");
    feedback.setAttribute("role", "status");
    body.append(feedback);
    return;
  }
  const hasArchiveCode = archiveAccessed && normalized === transferCode;
  if (!pingClues.has("receipt") && !hasArchiveCode) {
    renderV3AccessNotice(body, "receipt");
    return;
  }
  renderPickupSlip(body);
}

function evidenceLinks(message) {
  return new Set(message.split(/[\s,，;；、]+/u).map(part => {
    const clean = part.replace(/^[（(【\[]+|[）)】\]。]+$/gu, "");
    const hash = clean.includes("#") ? clean.slice(clean.indexOf("#") + 1) : "";
    const route = hash || addressRoute(clean) || clean;
    return route.split("?")[0];
  }));
}

function renderWebPage(body, section, id, params) {
  const webPage = webSites[section].pages[id ?? ""];
  if (flowPage(body,section,id))return;
  if (!canReadV3Page(webPage.access)) renderV3AccessNotice(body, webPage.access);
  else if (section === "blog" && renderOpeningBlog(body, id)) return;
  else if (section === "company" && ["admin", "workspace"].includes(id)) renderCompanyAccount(body);
  else if (section === "clinical" && id === "operation" && (!openingProgress.clinicalOpen || !openingProgress.operationMatched)) renderClinicalLogin(body);
  else if (section === "clinical" && id === "inquiry") renderClinicalInquiry(body, params);
  else if (section === "clinical" && id === "login") renderClinicalLogin(body);
  else if (section === "memorial" && !id) renderMemorialSearch(body);
  else if (section === "evidence" && id === "ward-camera") {
    renderWardCamera(body);
    body.append(link("核对当夜交班页", "evidence/handover"));
  }
  else if (section === "blog" && id === "update") renderAlbumMessage(body);
  else if (section === "transfer") renderTransfer(body, id, params);
  else if (section === "endings") {
    const result = WebContacts.endings[id];
    if (result && canViewEnding(id)) {
      const received = ending === id && contactMessages[endingContact]?.at(-1);
      if (received) body.append(marked("p", received.reply, "web-reply"));
      body.append(marked("p", result.text, "complete-note"));
      if(id!=="truth" || openingProgress.rescued) renderWebBlocks(body, caseEndingScenes[id], section);
      if(id==="truth" && !openingProgress.rescued)body.append(node("p","林一的下落仍待核实。"));
      body.append(tabLink("查看京海晚报后续报道", "press/case-report"));
      if (id === "group" || id === "mother") {
        const reconsider = button("回到透露消息前");
        reconsider.addEventListener("click", () => {
          const recipient = endingContact || id;
          contactMessages[recipient]?.pop();
          ending = undefined;
          endingContact = undefined;
          save();
          const tab = visits[nextVisit(-1)]?.route;
          goBrowser(isBrowserPage(tab) && !tab.startsWith("#endings/") ? tab : "#" + (phoneSourcePages[recipient] ?? "start"));
        });
        body.append(reconsider);
      }
      if (id === "rescued" && ending === "rescued") body.append(phoneCallButton("police", "回拨 110 补证"));
      if (id==="ru" && openingProgress.rescued) body.append(node("blockquote","“那把餐刀是你留下的吗？” 冯如说：“我不知道。可我希望是我。”"));
      body.append(tabLink("返回京海街坊","forum"));
      const restart = button("从求救帖重来");
      restart.className = "web-note-action";
      restart.addEventListener("click", () => {
        openingProgress = {};
        CaseDesk.recentCalls();
        forumStep = 0;
        readSources.clear();
        resumeRoute = "";
        pingClues.clear();
        albumAccountOpen = false;
        albumArchiveOpened = false;
        albumMessageForwarded = false;
        correspondenceAuthorized = false;
        memorialOpened = false;
        setArchiveSession(false);
        archiveAccessed = false;
        endContactCall();
        phoneNumber.value = "";
        phoneFeedback.hidden = true;
        resetContacts();
        phoneSaveNotice.textContent = "";
        renderContactDirectory();
        for (const id of contactIds) {
          delete contactMessages[id];
          delete contactDrafts[id];
        }
        ending = undefined;
        endingContact = undefined;
        reportComplete = false;
        recentSearches = [];
        browserTabs.length = 0;
        activeTab = undefined;
        save();
        goBrowser("#thread/help");
      });
      body.append(restart);
    } else body.append(node("p", "还没有收到这条回执。"));
  } else {
    if (section === "feng" && id === "projects") {
      renderRuchuProjectSearch(body, params);
      return;
    }
    const query = (params.get("q") ?? "").trim().slice(0, 100);
    if (!id && section === "evidence") {
      renderCaseRecordsSearch(body, query);
      if (query) return;
    }
    if (!id && section === "registry") {
      renderRegistrySearch(body, query);
      if (query) return;
    }
    renderWebBlocks(body, webSites[section].pages[id ?? ""].blocks, section);
    if (section === "feng" && id === "project-attachment" && openingProgress.blogEmployee) {
      const envelope = node("details", "", "source-note");
      envelope.append(node("summary", "同一账号贴纸 · 展开归档员的抄录"),
        node("p", "旧副本：档案号去掉里面的横线，接一条短横线；最后四位抄林海休养公告的月日。"),
        tabLink("林氏集团官网", "company"));
      body.append(envelope);
    }
    if (section === "company" && id === "team" && pingClues.has("diary")) {
      body.append(node("p", "旧版通讯录附页　林海 LH003　林博览 " + openingFacts.adminUser + "　Katty KT028"));
    }
    if (section === "correspondence" && id === "chat-2026") {
      body.append(reportAttachment("把落地前的对话附入报告草稿", "6 月 20 日 18:35，林一说飞机仍在排队降落。", ["correspondence/chat-2026"]));
    }
    if (archiveAccessed && timingSources.includes(section + "/" + id)) body.append(tabLink("回到 E-0620 对时表", "archive/transfer"));
    if (section === "archive" && id === "transfer") renderTimeComparison(body);
    if (section === "evidence" && id === "nurse-statement") renderSourceNote(body, "witness");
    if (id && section === "registry") body.append(link("返回站内搜索", section));
  }
}
