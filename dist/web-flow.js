"use strict";

const transferPassengers = ["林海", "林晨", "林心雨", "林画", "林一"];
const transferRows = PostcodeMap.destinations.map((destination, index) => ({
  ...destination, passenger: transferPassengers[index],
}));
const transferCode = transferRows.map(({ postal }) => postal).join("");

function normalizeTransferCode(query) {
  return query.normalize("NFKC").replace(/[\s,、;]+/gu, "");
}

const contactIds = ["group", "mother", "ping", "katty", "police", "report"];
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
  contacts: {
    title: "京海警方与联络", domain: "contact.local", description: "京海警方公开求助与收证入口。",
    keywords: ["警方 报警 求助 收证"], pages: Object.fromEntries(
      [["", "京海警方 · 联系入口"], ...contactIds.map(id => [id, WebContacts[id].title])]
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

function marked(tag, text, className) {
  const element = node(tag, "", className);
  for (const [index, part] of text.split("**").entries()) {
    element.append(index % 2 === 1 ? node("strong", part) : document.createTextNode(part));
  }
  return element;
}

function siteLink(label, destination, section) {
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
    else if (type === "h") body.append(marked("h3", text));
    else if (type === "quote") body.append(marked("blockquote", text));
    else if (type === "fields") {
      const fields = node("table", "", "v3-fields");
      const rows = node("tbody");
      for (const [label, value] of text) {
        const row = node("tr");
        const key = node("th", label);
        key.scope = "row";
        row.append(key, marked("td", value));
        rows.append(row);
      }
      fields.append(rows);
      body.append(fields);
    } else if (type === "image") {
      const figure = node("figure", "", "v3-inline-photo");
      if (variant) figure.dataset.variant = variant;
      const photo = node("img");
      photo.src = text;
      photo.alt = detail;
      photo.decoding = "async";
      figure.append(photo, node("figcaption", detail));
      body.append(figure);
    } else if (type === "messages") renderCaseMessages(body, text);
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

function renderTransfer(body, id, params) {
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
    return;
  }

  const form = node("form", "", "lookup-form");
  const label = node("label", "同批回执号码");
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
  body.append(marked("p", "按回执编号 **01 至 05** 核对目的地邮编，共 **30 位**。输入时可用空格分隔。"), form);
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
  if (normalized !== transferCode) {
    const text = /^\d{30}$/.test(normalized) ? "查不到这批回执。看一下编号顺序。"
      : /^\d{6}$/.test(normalized) ? "这里只有一张回执的邮编。单个邮编可以在地图上查询。"
      : /^\d{24}$/.test(normalized) ? "还少一联回执。公开附件止于 04。"
      : "请填齐同批五张回执上的 30 位号码。";
    const feedback = node("p", text, "feedback");
    feedback.setAttribute("role", "status");
    body.append(feedback);
    return;
  }
  if (!pingClues.has("receipt")) {
    renderV3AccessNotice(body, "receipt");
    return;
  }
  pingClues.add("transfer-verified");
  save();
  const lastPostal = transferRows.at(-1).postal;
  body.append(node("h3", "05 · 原始联络点"),
    marked("p", "姓名 **林一**。内部地址码 **" + lastPostal + "**。接转地点为 **京海市立医院东院区住院部，松桥路 18 号**。", "complete-note"),
    marked("p", "回执已核验。可致电说明实际接转地点。"),
    tabLink("查京海市立医院的公开名录", "directory"),
    tabLink("向共享人核对接转记录", "contacts/ping"),
    tabLink("京海警方求助入口", "contacts/police"));
}

const reportSections = [
  ["送院与交班", ["archive/transfer", "evidence/admissions", "evidence/handover", "evidence/pickup", "evidence/consent"]],
  ["补品的发放和检验", ["archive/medicine", "evidence/dispatch", "evidence/lab"]],
  ["王多丽的手术与冯如签字", ["archive/surgery", "archive/control", "evidence/operation", "evidence/payment", "evidence/escort"]],
  ["接班安排", ["archive/letter", "evidence/board"]],
];

function evidenceLinks(message) {
  return new Set(message.split(/[\s,，;；、]+/u).map(part => {
    const clean = part.replace(/^[（(【\[]+|[）)】\]。]+$/gu, "");
    const hash = clean.includes("#") ? clean.slice(clean.indexOf("#") + 1) : "";
    const route = hash || addressRoute(clean) || clean;
    return route.split("?")[0];
  }));
}

function hasOriginalPost(text) {
  const compact = text.normalize("NFKC").replace(/\s+/gu, "");
  return (compact.includes("我是京海的林一") && compact.includes("我被困在一处医院")) ||
    evidenceLinks(text).has("thread/help");
}

function reportReferenceText(value) {
  return value.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}

function missingReportSections(text) {
  const links = evidenceLinks(text);
  const references = reportReferenceText(text);
  return reportSections.filter(([, records]) => records.some(route => {
    const [section, id] = route.split("/");
    const record = webSites[section].pages[id];
    if (!canReadV3Page(record.access) || (section === "archive" && !archiveAccessed)) return true;
    return !links.has(route) && !references.includes(reportReferenceText(record.title));
  })).map(([subject]) => subject);
}

function replyFromPing(text) {
  const compact = text.normalize("NFKC").replace(/\s+/gu, "");
  if (pingClues.has("diary") && compact.includes("院外康复转运")) {
    pingClues.add("receipt");
    return "这张是 **05**，我藏了一份。付款单也在下面。日记上三处页脚的字是我留的，顺序在最后一页。";
  }
  if (hasOriginalPost(text)) {
    pingClues.add("diary");
    return WebContacts.ping.success;
  }
  return pingClues.has("diary")
    ? "查到那个项目叫什么了吗？知道他们把我哥送去哪儿的话，也告诉我一声。" : WebContacts.ping.blocked;
}

function renderContacts(body, id) {
  if (!id) {
    body.append(link("拨打京海警方求助电话", "contacts/police"), link("补交调查材料", "contacts/report"));
    return;
  }
  if (!knownContacts.has("contacts/" + id)) {
    body.append(node("p", "你还没有取得这个联络方式。"));
    return;
  }
  const contact = WebContacts[id];
  const call = activeCall?.id === id ? activeCall : undefined;
  body.append(marked("p", contact.summary));
  if (!contact.phone || call?.connected) body.append(marked("p", contact.initial, "web-reply"));
  const received = contactMessages[id] ?? [];
  for (const exchange of received) {
    body.append(node("p", exchange.message, "forum-outgoing"),
      marked("p", exchange.reply, "web-reply"));
  }
  if (id === "ping") {
    body.append(tabLink("打开冯萍的相册", "album"));
    if (pingClues.has("diary")) body.append(tabLink("冯如的日记副本", "diary"));
    if (albumAccountOpen) body.append(tabLink("打开私密相册", "album/private"));
    else if (pingClues.has("diary")) body.append(tabLink("登录冯萍的私密账号", "album/login"));
    if (pingClues.has("receipt")) body.append(tabLink("05 号回执", "transfer/05"), tabLink("付款单", "evidence/payment"));
    if (pingClues.has("room")) body.append(tabLink("前往京海警方求助入口", "contacts/police"));
  }
  if (ending === "group" || ending === "mother" || ending === "truth") {
    body.append(link("查看消息回执", "endings/" + ending));
    return;
  }
  if (ending === "rescued") body.append(link("查看救援回执", "endings/rescued"), link("补交调查材料", "contacts/report"));

  function recordExchange(text, reply, outcome) {
    contactMessages[id] = [...received, {message: text, reply}].slice(-20);
    if (!outcome && id === "report") contactDrafts[id] = text;
    else delete contactDrafts[id];
    if (outcome) {
      ending = outcome;
      endingContact = id;
      endContactCall();
    }
    save();
    if (outcome) goBrowser("#endings/" + outcome);
    else render(true);
  }

  if (contact.phone) {
    const controls = node("div", "", "contact-call-controls");
    const dial = button(call ? "挂断" : "拨打");
    dial.addEventListener("click", () => {
      if (call) {
        endContactCall();
        render(true);
      } else dialContact(id);
    });
    const status = node("span", call ? call.connected ? "通话中" : "拨号中…" : "未接通", "record-origin");
    status.setAttribute("role", "status");
    controls.append(contactNumberButton(id), dial, status);
    body.append(controls);
    if (!call?.connected) return;
    if (id !== "ping") {
      const emergency = id === "police" && !ending;
      const ask = button(emergency ? "报告林一被困" : "询问林一的情况");
      ask.addEventListener("click", () => recordExchange(emergency ? "我看到一条求救帖。发帖的人说自己叫林一，被困在医院里。" : "请问你知道林一现在的情况吗？", ending === "rescued"
        ? "现场已经完成接应，后续请等警方的消息。" : contact.blocked));
      controls.append(ask);
    }
    if (pingClues.has("transfer-verified")) {
      const disclose = button(id === "police" && !ending ? "报警并告知林一的地址" : "告知林一的地址");
      disclose.addEventListener("click", () => {
        const previousRoom = pingClues.has("room");
        const address = "林一在京海市立医院东院区住院部，松桥路 18 号。" + (previousRoom ? "床位是 201。" : "");
        if (id === "ping") {
          pingClues.add("room");
          recordExchange(address, "我问到了。东院区住院部，**201**。告诉院外能接应的人。别提我的名字。");
        } else if (ending === "rescued") {
          recordExchange(address, "知道了。现场已经完成接应，后续请等警方的消息。");
        } else {
          const outcome = id === "group" || id === "mother" ? id : reportComplete ? "truth" : "rescued";
          recordExchange(address, contact.success, outcome);
        }
      });
      controls.append(disclose);
    }
    if (id !== "ping") return;
  }

  const form = node("form", "", "case-message-form");
  const label = node("label", id === "report" ? "情况说明与材料出处" : "你要说的话");
  label.htmlFor = "contact-message";
  const message = node("textarea");
  message.id = label.htmlFor;
  message.rows = id === "report" ? 8 : 4;
  message.maxLength = 8000;
  message.required = true;
  message.value = contactDrafts[id] ?? "";
  message.addEventListener("input", () => {
    contactDrafts[id] = message.value;
    save();
  });
  if (id === "report") {
    message.placeholder = "写下情况，可注明原件标题或粘贴材料网址。";
  }
  form.append(label, message);
  form.append(button(contact.phone ? "说出这句话" : "确认提交调查报告", "submit"));
  form.addEventListener("submit", event => {
    event.preventDefault();
    const text = message.value.trim();
    if (!text) {
      message.focus();
      return;
    }
    let reply = contact.blocked;
    let outcome;
    if (id === "ping") {
      reply = replyFromPing(text);
    } else if (id === "report") {
      const missing = missingReportSections(text);
      if (!missing.length) {
        reportComplete = true;
        if (ending === "rescued") {
          reply = contact.success;
          outcome = "truth";
        } else reply = "材料收到了。若林一还有危险，请从紧急求助入口提交地址。";
      } else reply = "还要补交这几项的原件或录音：**" + missing.join("、") + "**。";
    }
    recordExchange(text, reply, outcome);
  });
  body.append(form);
}

function renderWebPage(body, section, id, params) {
  const webPage = webSites[section].pages[id ?? ""];
  if (!canReadV3Page(webPage.access)) renderV3AccessNotice(body, webPage.access);
  else if (section === "memorial" && !id) renderMemorialSearch(body);
  else if (section === "evidence" && id === "ward-camera") {
    renderWardCamera(body);
    body.append(link("核对当夜交班页", "evidence/handover"));
  }
  else if (section === "blog" && id === "update") renderAlbumMessage(body);
  else if (section === "transfer") renderTransfer(body, id, params);
  else if (section === "contacts") renderContacts(body, id);
  else if (section === "endings") {
    const result = WebContacts.endings[id];
    if (result && canViewEnding(id)) {
      const received = ending === id && contactMessages[endingContact]?.at(-1);
      if (received) body.append(marked("p", received.reply, "web-reply"));
      body.append(marked("p", result.text, "complete-note"));
      renderWebBlocks(body, caseEndingScenes[id], section);
      body.append(tabLink("查看京海晚报后续报道", "press/case-report"));
      if (id === "truth") {
        renderCaseMusic(body, "归途", "return-score.mp3", true);
        body.append(tabLink("查看未寄出的信", "correspondence/mail"));
      }
      if (id === "rescued" || id === "truth") body.append(
        tabLink("查看救援记录", "evidence/rescue"), link("警方收证", "contacts/report"),
      );
      const hospital = node("a", "游玩医院逃生 DLC", "lead-card");
      hospital.href = "hospital.html";
      hospital.hidden = true;
      body.append(tabLink("返回京海街坊", "forum"), hospital);
      const restart = button("从求救帖重来");
      restart.className = "web-note-action";
      restart.addEventListener("click", () => {
        forumStep = 0;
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
    if (id && section === "registry") body.append(link("返回站内搜索", section));
  }
}
