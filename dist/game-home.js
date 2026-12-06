"use strict";

const GameHome = (() => {
  const home = document.getElementById("game-home");
  const dialog = document.getElementById("save-dialog");
  const content = document.getElementById("save-dialog-content");
  const status = document.getElementById("home-save-status");
  const dateFormat = new Intl.DateTimeFormat("zh-CN", {month:"short", day:"numeric", hour:"2-digit", minute:"2-digit"});

  function showError() {
    const message = "浏览器无法读写本机存档。请检查此站点的存储权限。";
    if (dialog.open) {
      let error = content.querySelector("[role=alert]");
      if (!error) {
        error = node("p");
        error.setAttribute("role", "alert");
        content.append(error);
      }
      error.textContent = message;
    } else status.textContent = message;
  }
  function withStorage(action) {
    try { action(); } catch { showError(); }
  }
  function suggestedName(saves) {
    const names = new Set(saves.map(save => save.data.saveName));
    let number = saves.length + 1;
    while (names.has("调查 " + String(number).padStart(2, "0"))) number++;
    return "调查 " + String(number).padStart(2, "0");
  }
  function refresh() {
    withStorage(() => {
      const saves = GameSaves.list();
      status.textContent = saves.length ? "最近存档 · " + GameSaves.chapterTitle(saves[0].data) : "本机暂无存档";
    });
  }
  function openDialog(title) {
    document.getElementById("save-title").textContent = title;
    content.replaceChildren();
    if (!dialog.open) dialog.showModal();
  }
  function openNew() {
    withStorage(() => {
      const name = suggestedName(GameSaves.list());
      openDialog("新的开始");
      const form = node("form");
      const chapter = node("strong", GameSaves.chapterTitle());
      const label = node("label", "存档备注（选填）");
      const input = node("input");
      input.id = label.htmlFor = "new-save-name";
      input.maxLength = 28;
      input.placeholder = name;
      const submit = button("开始调查", "submit");
      form.append(chapter, label, input, submit);
      form.addEventListener("submit", event => {
        event.preventDefault();
        withStorage(() => GameSaves.create(input.value.trim() || name));
      });
      content.append(form);
      input.focus();
    });
  }
  function openSaves() {
    withStorage(() => {
      const saves = GameSaves.list();
      openDialog("读取存档");
      if (!saves.length) content.append(node("p", "本机暂无存档"));
      for (const {id, data} of saves) {
        const row = button("");
        row.className = "save-row";
        const leadCount = Object.keys(data.openingProgress?.journal || {}).length;
        const info = [data.saveName || "调查存档", leadCount + " 条线索"];
        if (data.ending && WebContacts.endings[data.ending]) info.push(WebContacts.endings[data.ending].title);
        if (data.savedAt) info.push(dateFormat.format(data.savedAt));
        row.append(node("strong", GameSaves.chapterTitle(data)), node("small", info.join("　·　")));
        row.addEventListener("click", () => withStorage(() => GameSaves.enter(id, data)));
        content.append(row);
      }
      const clear = button("清除本地存档");
      clear.className = "clear-saves";
      clear.onclick = openClear;
      content.append(clear);
      (content.querySelector(".save-row") || document.getElementById("save-close")).focus();
    });
  }
  function returnAfterClear() {
    GameSaves.clearSession();
    const url = new URL(location.href);
    url.searchParams.delete("slot");
    url.hash = "";
    history.replaceState(null, "", url);
    location.reload();
  }
  function openClear() {
    openDialog("清除本地存档");
    const form = node("form");
    const cancel = button("取消");
    cancel.onclick = openSaves;
    form.append(node("p", "将清除本浏览器中的全部调查存档、书签、地图标记和已解锁的 CG 与结局。清除后无法恢复。"),
      cancel, button("确认清除", "submit"));
    form.onsubmit = event => {
      event.preventDefault();
      withStorage(() => {
        GameSaves.clearAll();
        returnAfterClear();
      });
    };
    content.append(form);
    cancel.focus();
  }
  document.getElementById("home-play").addEventListener("click", () => withStorage(() => {
    const saves = GameSaves.list();
    if (saves.length) GameSaves.enter(saves[0].id, saves[0].data);
    else GameSaves.create(suggestedName(saves));
  }));
  document.getElementById("home-load").addEventListener("click", openSaves);
  document.getElementById("home-new").addEventListener("click", openNew);
  document.getElementById("home-gallery").addEventListener("click", () => CaseDesk.gallery());
  document.getElementById("save-close").addEventListener("click", () => dialog.close());
  document.getElementById("return-game-home").addEventListener("click", () => {
    const url = new URL(location.href);
    url.searchParams.delete("slot");
    url.hash = "";
    location.assign(url.href);
  });
  function refreshStorage() {
    if (!GameSaves.isCurrent()) returnAfterClear();
    else if (!home.hidden) refresh();
  }
  window.addEventListener("pageshow", refreshStorage);
  window.addEventListener("storage", refreshStorage);

  function update() {
    if (!GameSaves.isCurrent()) {
      returnAfterClear();
      return true;
    }
    const visible = !location.hash || location.hash === "#home";
    home.hidden = !visible;
    document.body.classList.toggle("at-game-home", visible);
    if (visible) {
      document.title = "地狱无门";
      desktop.hidden = browser.hidden = true;
      setStartMenu(false);
      stopCaseMusic();
      closeArchiveAltar();
      endContactCall();
      refresh();
    } else if (dialog.open) dialog.close();
    return visible;
  }
  return {update};
})();
