"use strict";

// 晚报只保留单篇报道，报头用于署名。
function renderPressArticle(container, page) {
  const sheet = node("article", "", "source-body press-sheet press-mono");
  const [name, date, section] = page.byline.split(" · ");
  const mast = node("header", "", "press-mast");
  const brand = node("div", "", "press-brand");
  brand.append(node("strong", name), node("span", "JINGHAI EVENING NEWS"));
  mast.append(brand, node("b", section), node("span", date));

  const title = node("h1", page.title, "press-page-title");
  title.tabIndex = -1;
  sheet.append(mast, title);
  if (page.deck) {
    const deck = node("p", "", "press-deck");
    deck.append(...page.deck.split("　").map(part => node("span", part)));
    sheet.append(deck);
  }

  const report = node("div", "", "press-report");
  const isScene = ([type, , , variant]) => type === "image" && variant !== "portrait";
  renderWebBlocks(report, page.blocks.filter(block => !isScene(block)), "press");
  sheet.append(report);
  const scenes = page.blocks.filter(isScene);
  if (scenes.length) sheet.append(pressGallery(scenes));
  enablePostPhotos(sheet, {allowZoom: true});
  container.replaceChildren(sheet);
  return title;
}

function pressGallery(scenes) {
  const gallery = node("section", "", "press-gallery");
  gallery.setAttribute("aria-label", "现场图集");
  const heading = node("div", "", "press-gallery-heading");
  const previous = button("‹");
  const next = button("›");
  previous.setAttribute("aria-label", "上一张");
  next.setAttribute("aria-label", "下一张");
  const counter = node("span");
  counter.setAttribute("aria-live", "polite");
  heading.append(node("strong", "现场图集"), previous, counter, next);

  const stage = node("div", "", "press-gallery-stage");
  renderWebBlocks(stage, scenes, "press");
  const slides = [...stage.children];
  const strip = node("div", "", "press-gallery-strip");
  const thumbnails = scenes.map(([, src], index) => {
    const thumb = button("");
    thumb.setAttribute("aria-label", "第 " + (index + 1) + " 张");
    const image = node("img");
    image.alt = "";
    image.src = src;
    thumb.append(image);
    thumb.addEventListener("click", () => show(index));
    return thumb;
  });
  strip.append(...thumbnails);
  gallery.append(heading, stage, strip);

  let current = 0;
  function show(index) {
    current = (index + scenes.length) % scenes.length;
    counter.textContent = (current + 1) + " / " + scenes.length;
    slides.forEach((slide, i) => {
      slide.hidden = current !== i;
      thumbnails[i].setAttribute("aria-pressed", String(current === i));
    });
  }
  previous.addEventListener("click", () => show(current - 1));
  next.addEventListener("click", () => show(current + 1));
  gallery.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    show(current + (event.key === "ArrowLeft" ? -1 : 1));
    if (strip.contains(event.target)) thumbnails[current].focus({preventScroll: true});
    if (stage.contains(event.target)) slides[current].querySelector("button").focus({preventScroll: true});
  });
  show(0);
  return gallery;
}
