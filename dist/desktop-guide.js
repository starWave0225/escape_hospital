"use strict";

function createDesktopGuide() {
  const steps = [
    [desktop.querySelector("[data-open-browser]"), "浏览器",
      "点此处打开调查网页。地址栏可输入关键词或网址。网页可使用浏览器的「收藏」功能方便回看。"],
    [desktopPhone, "手机",
      "点击网页上的电话号码，会打开通讯录并保存联系人。点联系人，或用拨号键盘输入号码，即可拨打电话。"],
    [desktop.querySelector("[data-open-map]"), "地图",
      "输入地点或邮编，查看对应的位置。点「标记地点」，下次可以从「我的标记」找回。"],
    [document.getElementById("desktop-evidence-bag"), "档案袋",
      "发现的证据/解锁的剧情cg会自动放入此处。打开「调查线索」可以看到你收集的线索，「CG 与结局」里可以回看已解锁的CG内容。"],
    [document.querySelector(".desktop-taskbar"), "任务栏",
      "调查进度会自动保存。点底部的图标，在不同应用间切换。点右下角的「Aa」可以调整全局字号。"],
  ];
  const dialog = node("dialog", "", "desktop-guide");
  dialog.setAttribute("aria-labelledby", "guide-title");
  dialog.setAttribute("aria-describedby", "guide-heading guide-description");
  dialog.innerHTML = `
    <div class="guide-focus" aria-hidden="true"></div>
    <section class="guide-card">
      <header><span><span id="guide-title">指南</span> <span class="guide-count"></span></span><button type="button" class="guide-skip">跳过引导</button></header>
      <div aria-live="polite" aria-atomic="true">
        <h2 id="guide-heading"></h2>
        <p id="guide-description"></p>
      </div>
      <footer><button type="button" class="guide-back">上一步</button><button type="button" class="guide-next" autofocus>下一步</button></footer>
    </section>`;
  document.body.append(dialog);
  const card = dialog.querySelector(".guide-card");
  const focusRing = dialog.querySelector(".guide-focus");
  const back = dialog.querySelector(".guide-back");
  const next = dialog.querySelector(".guide-next");
  let bootScreen;
  let bootTimer;

  function closeBoot() {
    if (!bootScreen) return;
    clearTimeout(bootTimer);
    bootScreen.close();
    bootScreen.remove();
    bootScreen = undefined;
  }
  function showBoot() {
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 450 : 3200;
    bootScreen = node("dialog", "", "desktop-boot");
    bootScreen.setAttribute("aria-label", "电脑正在启动");
    bootScreen.style.setProperty("--boot-duration", duration + "ms");
    bootScreen.innerHTML = `
      <div class="boot-visual" aria-hidden="true"><span class="boot-logo"></span><span class="boot-spinner"></span></div>`;
    bootScreen.oncancel = event => event.preventDefault();
    document.body.append(bootScreen);
    bootScreen.showModal();
    openingProgress.desktopGuideStep = 0;
    save();
    bootTimer = setTimeout(() => {
      closeBoot();
      show();
    }, duration);
  }

  function position() {
    if (!dialog.open) return;
    const [target] = steps[openingProgress.desktopGuideStep];
    const rect = target.getBoundingClientRect();
    const width = dialog.clientWidth;
    const height = dialog.clientHeight;
    const gap = 16;
    Object.assign(focusRing.style, {
      left: rect.left - 3 + "px", top: rect.top - 3 + "px",
      width: rect.width + 6 + "px", height: rect.height + 6 + "px",
    });
    const below = height - rect.bottom >= rect.top;
    const space = below ? height - rect.bottom : rect.top;
    card.style.width = "";
    card.style.maxHeight = "";
    const onRight = width - rect.right >= rect.left;
    const sideWidth = (onRight ? width - rect.right : rect.left) - gap - 8;
    if (card.offsetHeight + gap + 8 > space && sideWidth >= 240) {
      card.style.width = Math.min(sideWidth, card.offsetWidth) + "px";
      card.style.maxHeight = height - 16 + "px";
      card.style.left = (onRight ? rect.right + gap : rect.left - gap - card.offsetWidth) + "px";
      const middle = rect.top + (rect.height - card.offsetHeight) / 2;
      card.style.top = Math.max(8, Math.min(middle, height - card.offsetHeight - 8)) + "px";
      return;
    }
    card.style.maxHeight = Math.max(0, space - gap - 8) + "px";
    const centered = rect.left + (rect.width - card.offsetWidth) / 2;
    card.style.left = Math.max(8, Math.min(centered, width - card.offsetWidth - 8)) + "px";
    card.style.top = (below ? rect.bottom + gap : rect.top - gap - card.offsetHeight) + "px";
  }
  function show() {
    if (bootScreen) return true;
    const index = openingProgress.desktopGuideStep;
    if (index === "boot") {
      showBoot();
      return true;
    }
    if (!Number.isInteger(index) || !steps[index]) return false;
    const [, title, description] = steps[index];
    dialog.querySelector("#guide-heading").textContent = title;
    dialog.querySelector("#guide-description").textContent = description;
    dialog.querySelector(".guide-count").textContent = (index + 1) + " / " + steps.length;
    back.disabled = index === 0;
    next.textContent = index === steps.length - 1 ? "完成引导" : "下一步";
    if (!dialog.open) dialog.showModal();
    position();
    return true;
  }
  function move(offset) {
    openingProgress.desktopGuideStep += offset;
    save();
    show();
    if (back.disabled) next.focus({preventScroll: true});
  }
  function finish() {
    prepareDesktopNoticeAudio();
    dialog.close();
    delete openingProgress.desktopGuideStep;
    openingProgress.openingNoticeAt = Date.now() + 1500;
    save();
    render();
  }
  back.onclick = () => move(-1);
  next.onclick = () => openingProgress.desktopGuideStep === steps.length - 1 ? finish() : move(1);
  dialog.querySelector(".guide-skip").onclick = finish;
  dialog.oncancel = event => { event.preventDefault(); finish(); };
  window.addEventListener("resize", position);
  function close() {
    closeBoot();
    if (dialog.open) dialog.close();
  }
  return {show, close};
}
