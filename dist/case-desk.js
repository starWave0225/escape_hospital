"use strict";

const CaseDesk = (() => {
  const galleryKey = "escape-hospital-gallery";
  let unlocked = new Set();
  function refreshCollection() {
    try {
      for (const id of JSON.parse(localStorage.getItem(galleryKey) || "[]")) unlocked.add(id);
    } catch {}
  }
  refreshCollection();
  window.addEventListener("storage", event => {
    if (event.key === galleryKey) refreshCollection();
  });
  const journal = () => openingProgress.journal ??= {};
  const dialog = document.createElement("dialog");
  dialog.id = "case-desk";
  dialog.setAttribute("aria-labelledby", "case-desk-title");
  dialog.addEventListener("close", () => { if (!dialog.open) dialog.replaceChildren(); });

  function action(text, handler) {
    const control = button(text);
    control.onclick = handler;
    return control;
  }
  function add(key, title, detail, route, documentText) {
    if (Object.hasOwn(journal(), key)) return false;
    journal()[key] = {title: title + (proofNumbers[key] ? "（证据"+proofNumbers[key]+"）" : ""), detail, route, documentText};
    return true;
  }
  function collect(...args) {
    if (add(...args)) save();
  }
  function sync() {
    const p = openingProgress;
    const count = unlocked.size;
    for (const [id, title] of Object.entries({
      "ping-family":"小萍的家庭照片", "ping-diary":"小萍的日志", "ping-brother":"七岁生日照",
      "ping-hidden":"客厅里的加班照", "ping-letters":"没寄出的信",
    })) {
      if (!p[id]) continue;
      add(id, title, "小萍的博客", blogRoute(id));
      unlocked.add(id);
    }
    if (p.blogEmployee) add("account", "文件袋上的账号贴纸", "小萍的私信", blogRoute("ping-board"));
    if (p.fengRuCandleGrid?.length === 16 && !p.fengRuCandleGrid.some(Boolean)) {
      add("diary", "锁起来的几页", "冯如的博客", "blog/fengru");
      unlocked.add("birthday");
    }
    if (ending) unlocked.add("ending/" + ending);
    if (ending==="truth" && p.rescued) unlocked.add("sea");
    if (ending==="ru" && p.rescued) unlocked.add("knife");
    if (unlocked.size !== count) {
      refreshCollection();
      try { localStorage.setItem(galleryKey, JSON.stringify([...unlocked])); } catch {}
    }
  }
  function visit(section, id, params, title, webPage) {
    const route = location.hash.slice(1);
    const p = openingProgress;
    const path = section + (id ? "/" + id : "");
    const gated = section==="archive" && !archiveSessionOpen
      || path==="company/workspace" && !p.companySignedIn
      || section==="clinical" && patientFiles[id] && !p.records?.[id]
      || section==="blog" && Object.hasOwn(pingPrivatePages,id) && !p[id];
    if (!gated && (webPage || ["career","thread","profile","inbox","directory","forum"].includes(section)) && !["contacts","endings"].includes(section) && mainRoute(path)) {
      const pages = p.pages ??= {};
      if (!pages[path]) { pages[path]={title,route}; save(); }
    }
    if (section === "thread" && id === helpThread.id && !forumStep)
      collect("post", "京海街坊 · 02:47", helpThread.author + "\n" + helpThread.posts[0][1], route);
    if (section === "company" && id === "workspace" && openingProgress.companySignedIn) {
      const file = bolanOfficeFile(params);
      const key = Object.keys(bolanOfficeFiles).find(k => bolanOfficeFiles[k] === file);
      collect("office/" + key, file.title, (file.fields || []).map(row => row.join("　")).join("\n"), "company/workspace?doc=" + key);
    }
    const source = section + "/" + id;
    const publicNotes = {
      "places/white-tea": "白茶bxh 的地图贡献", "huimin/honours-2023": "惠民医院 · 2023 年实习公示",
      "career/bai-xiaohe": "白小菏 · 职业档案", "people/lin-hai": "林海 · 公开履历",
      "press/wang-duoli": "王多丽 · 事故报道", "school/transfer-thread": "冯萍的同学帖",
      "clinical/directory": webSites.clinical.pages.directory.title, "alumni/spring-volunteers": "校友活动记录",
    };
    if (Object.hasOwn(publicNotes, source)) collect(source, publicNotes[source], domainFor(section), route);
    if (source === "clinical/operation" && openingProgress.clinicalOpen && openingProgress.records?.operation)
      collect(source, "王多丽 · 术前变更单", wangDuoliRecordNumber + "　原定李鹤铭，改为曲连杰。家属栏登记为林海。", route);
    if (!gated && !proofNumbers[source] && (readSources.has(source) || (webPage && id && canReadV3Page(webPage.access)
      && (section === "archive" && archiveSessionOpen || section === "evidence")))) {
      collect(source, title, domainFor(section), route);
    }
  }
  function called(id) {
    openingProgress.calls = [id, ...(openingProgress.calls || []).filter(x => x !== id)].slice(0, 8);
    save();
    recentCalls();
  }
  function recentCalls() {
    const pane = document.getElementById("phone-directory");
    pane.querySelector(".recent-calls")?.remove();
    if (!openingProgress.calls?.length) return;
    const list = node("details", "", "recent-calls");
    list.append(node("summary", "最近拨出"));
    for (const id of openingProgress.calls) {
      const contact = WebContacts[id];
      list.append(action(contact.title + "　" + contact.phone, () => placePhoneCall(id)));
    }
    pane.prepend(list);
  }
  function map(body, panel, matches) {
    const pins = openingProgress.pins ??= {};
    const notes = node("section", "", "map-pins");
    body.append(notes);
    const refresh = () => { save(); draw(); };
    function draw() {
      notes.replaceChildren();
      panel.querySelectorAll(".map-result-card").forEach((card, index) => {
        card.querySelector("button")?.remove();
        const place = matches[index];
        card.append(action(pins[place.postal] ? "取消标记" : "标记地点", () => {
          if (pins[place.postal]) delete pins[place.postal];
          else pins[place.postal] = {name: place.name, address: place.address};
          refresh();
        }));
      });
      const files = journal();
      if (!Object.keys(pins).length && !files.batch) return;
      notes.append(node("h3", "我的标记"));
      if (files.batch) notes.append(node("p", "JH-0620　" + files.batch.detail));
      if (files["office/referrals"]) {
        const index = node("details");
        index.append(node("summary", "家属送院安排"), node("p", files["office/referrals"].detail));
        notes.append(index);
      }
      for (const [postal, place] of Object.entries(pins)) {
        const row = node("div", "", "pin-row");
        const source = link(postal + "　" + place.name, "map?q=" + postal, "pin-link");
        if (place.excluded) source.style.textDecoration = "line-through";
        row.append(source, action(place.excluded ? "恢复" : "排除", () => {
          place.excluded = !place.excluded; refresh();
        }), action("移除", () => { delete pins[postal]; refresh(); }));
        notes.append(row);
      }
    }
    draw();
  }
  const bag = ["档案袋", bagHome];
  const evidenceFolder = ["证据档案", evidenceBag];
  const clueFolder = ["调查线索", notes];
  const cgFolder = ["CG 与结局", gallery];

  function frame(title, parents = [], status = "") {
    const explorer = !document.body.classList.contains("at-game-home");
    dialog.classList.toggle("folder-window", explorer);
    const bar = node("header");
    const heading = node("h2", title);
    heading.id = "case-desk-title";
    heading.tabIndex = -1;
    const content = node("section");
    const back = parents.at(-1)?.[1];
    bar.append(heading);
    const close = action(explorer ? "×" : "关闭", () => dialog.close());
    close.setAttribute("aria-label", "关闭");
    if (explorer) {
      const icon = node("span", "", "folder-icon");
      icon.setAttribute("aria-hidden", "true");
      bar.prepend(icon);
      bar.append(close);
      const nav = node("nav", "", "folder-nav");
      nav.setAttribute("aria-label", "文件夹路径");
      const up = button("↑");
      up.setAttribute("aria-label", "返回上一级");
      up.title = "返回上一级";
      up.disabled = !back;
      if (back) up.onclick = () => back();
      const path = node("div", "", "folder-path");
      for (const [name, open] of parents) path.append(action(name, () => open()));
      const here = node("span", title);
      here.setAttribute("aria-current", "location");
      path.append(here);
      nav.append(up, path);
      dialog.replaceChildren(bar, nav, content, node("footer", status));
    } else {
      if (back) bar.append(action("返回", back));
      bar.append(close);
      dialog.replaceChildren(bar, content);
    }
    setStartMenu(false);
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    heading.focus();
    return content;
  }

  function fileRow(name, type, open) {
    const row = open ? action("", open) : node("span");
    if (open) row.setAttribute("aria-label", name);
    row.className = "file-row" + (open ? "" : " bag-locked");
    const icon = node("span", "", type === "文件夹" ? "folder-icon" : "document-icon");
    icon.setAttribute("aria-hidden", "true");
    row.append(icon, node("span", name), node("small", type));
    return row;
  }
  function fileColumns() {
    const labels = node("div", "", "file-columns");
    labels.setAttribute("aria-hidden", "true");
    labels.append(node("span", "名称"), node("span", "类型"));
    return labels;
  }
  function bagHome() {
    const content = frame(bag[0], [], "3 个文件夹");
    content.append(fileColumns());
    for (const [name, open] of [evidenceFolder, clueFolder, cgFolder]) {
      content.append(fileRow(name, "文件夹", () => open()));
    }
  }
  function notes(query = "") {
    const entries = Object.values(journal()).reverse();
    const content = frame(clueFolder[0], [bag], entries.length + " 条线索");
    const input = node("input");
    input.type = "search";
    input.placeholder = "筛选已收集的线索";
    input.setAttribute("aria-label", input.placeholder);
    input.value = query;
    const list = node("div");
    content.append(input, fileColumns(), list);
    function filter() {
      list.replaceChildren();
      for (const item of entries) {
        if (!(item.title + item.detail).includes(input.value.trim())) continue;
        const sms = item === journal().katty;
        const type = sms ? "短信截图" : "线索文档";
        list.append(fileRow(item.title, type, () => {
          const parent = [clueFolder[0], () => notes(input.value)];
          const view = frame(item.title, [bag, parent], type);
          view.append(sms ? linHuaSmsScreenshot() : node("p", item.detail));
          if (item === journal().post) markHelpPostRead();
          if (item.route?.startsWith("contacts/")) {
            const id = item.route.slice("contacts/".length);
            const call = action("回拨 " + formatContactNumber(WebContacts[id].phone), () => {
              dialog.close();
              placePhoneCall(id);
            });
            call.disabled = Boolean(ending && ending !== "rescued");
            view.append(call);
          } else view.append(action("查看来源", () => { dialog.close(); openTab(item.route); }));
        }));
      }
      if (!list.childElementCount) list.append(node("p", entries.length ? "没有匹配的线索。" : "读过的重要材料会留在这里。"));
    }
    input.oninput = filter;
    filter();
  }
  function evidenceBag(selected) {
    const records = journal();
    const files = proofFiles.filter(file => file.keys.some(key => Object.hasOwn(records, key)));
    const content = frame(evidenceFolder[0], [bag]);
    content.append(fileColumns());
    if (!files.length) content.append(node("p", "【未发现证据】"));
    for (const file of files) {
      const open = fileRow(file.title, "证据文档", () => evidenceFile(file));
      content.append(open);
      if (file === selected) requestAnimationFrame(() => open.focus());
    }
  }
  function evidenceFile(file) {
    const content = frame("证据" + file.number + " · " + file.title,
      [bag, [evidenceFolder[0], () => evidenceBag(file)]], "证据文档");
    for (const key of file.keys) {
      const entry = journal()[key];
      if (!entry) continue;
      const record = node("article");
      record.append(node("h3", entry.title));
      if (key === "clinical/operation") {
        const blocks = webSites.clinical.pages.operation.blocks.filter(([type]) => type === "fields" || type === "p");
        renderWebBlocks(record, blocks, "clinical");
      } else {
        record.append(recordText(entry.documentText || entry.detail));
      }
      if (key === "audio") {
        const audio = node("audio");
        audio.controls = true;
        audio.preload = "metadata";
        audio.src = "assets/records/calls.mp3";
        record.append(audio);
      } else if (key === "visits") {
        record.append(fileLink("下载出诊留底文档", "visits.docx"));
      } else if (key === "camera") {
        renderWardCamera(record);
      }
      content.append(record);
    }
  }
  function gallery() {
    refreshCollection();
    const scenes = [
      ["ping-family", "电视机前", familyTvPhoto],
      ["ping-brother", "七岁生日", caseImages.birthday],
      ["ping-hidden", "客厅", albumPhotoDirectory + "lin-bolan-briefcase-preview.jpg"],
      ["birthday", "十六岁生日", "assets/diary/birthday-windowsill.webp?v=3"],
      ["ping-letters", "我是冯萍", albumPhotoDirectory + "private/feng-ru-mirror-flash.jpg?v=2"],
      ...Object.entries(WebContacts.endings).filter(([id])=>mainRoute("endings/"+id)).map(([id,e]) => ["ending/" + id, e.title]),
    ];
    const inBag = !document.body.classList.contains("at-game-home");
    const count = scenes.filter(([id]) => unlocked.has(id)).length + " / " + scenes.length;
    const content = frame(inBag ? cgFolder[0] : cgFolder[0] + "　" + count, inBag ? [bag] : [], "已解锁 " + count);
    content.className = "cg-grid";
    for (const [key,title,src] of scenes) {
      if (!unlocked.has(key)) {
        content.append(node("span", "？", "cg-locked"));
        continue;
      }
      const image = () => Object.assign(node("img"), {src, alt:title});
      const card = action(title, () => {
        const view = frame(title, inBag ? [bag, cgFolder] : [cgFolder], src ? "CG 图片" : "结局记录");
        if (key === "birthday") view.append(renderFengRuBirthday(view, true));
        else if (src) view.append(image());
        else {
          const id = key.split("/")[1];
          view.append(node("p", WebContacts.endings[id].text));
          if(id!=="truth" || unlocked.has("sea"))renderWebBlocks(view, caseEndingScenes[id], "endings");
          if(id==="ru" && unlocked.has("knife"))view.append(node("blockquote","“那把餐刀是你留下的吗？” 冯如说：“我不知道。可我希望是我。”"));
        }
      });
      if (src) card.prepend(image());
      content.append(card);
    }
  }
  document.addEventListener("DOMContentLoaded", () => {
    document.body.append(dialog);
    for (const shortcut of document.querySelectorAll('button[aria-controls="case-desk"]')) {
      shortcut.addEventListener("click", bagHome);
    }
    sync();
    recentCalls();
  });
  return {sync, visit, collect, called, recentCalls, map, gallery};
})();
