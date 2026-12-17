"use strict";

// Both prints use the same framing. The marked regions are in original image pixels.
const familyPhotos = [
  {id: "moving", title: "搬新家", taken: "2019 年暑假", timer: true, width: 1536, height: 1024, x: 1381, y: 727, radius: 62, detailRadius: 104},
  {id: "quilt", title: "晒被子", taken: "2014 年初夏", width: 1536, height: 1024, x: 345, y: 237, radius: 88, detailRadius: 126},
  {id: "relay", title: "接力赛", taken: "2022-10-22", width: 1536, height: 1024, x: 1301, y: 105, radius: 40, detailRadius: 38},
  {id: "dumplings", title: "包饺子", taken: "2013 年除夕", width: 1536, height: 1024, x: 225, y: 350, radius: 80, detailRadius: 110},
  {id: "carousel", title: "旋转木马", width: 1536, height: 1024, x: 900, y: 403, radius: 49, detailRadius: 54},
];

function familyPhotoMarked(photo) {
  return openingProgress.photoMarks?.[photo.id] === true;
}

function allFamilyPhotosMarked() {
  return familyPhotos.every(familyPhotoMarked);
}

function familyPhotoPath(source, photo) {
  return "assets/family-photos/" + source + "/" + photo.id + ".png?v=3";
}

// Use the displayed print for both hit testing and drawing. Focusing the photo
// with Tab must not give away the location of the anomaly.
function familyPhotoTarget(photo, img, onFound) {
  const target = button("");
  target.className = "family-target";
  target.setAttribute("aria-label", "圈出照片中的异常，可用方向键移动，回车确认");
  const ring = node("span", "", "family-ring");
  ring.style.width = 200 * photo.radius / photo.width + "%";
  target.append(ring);
  function position(x, y) {
    ring.style.left = 100 * x / photo.width + "%";
    ring.style.top = 100 * y / photo.height + "%";
  }
  function mark() {
    position(photo.x, photo.y);
    target.classList.add("marked");
    target.setAttribute("aria-label", "已圈出异常");
  }
  if (familyPhotoMarked(photo)) mark();
  let x = photo.width / 2, y = photo.height / 2;
  target.onkeydown = event => {
    if (familyPhotoMarked(photo)) return;
    const step = event.shiftKey ? 8 : 32;
    if (event.key === "ArrowLeft") x = Math.max(0, x - step);
    else if (event.key === "ArrowRight") x = Math.min(photo.width, x + step);
    else if (event.key === "ArrowUp") y = Math.max(0, y - step);
    else if (event.key === "ArrowDown") y = Math.min(photo.height, y + step);
    else return;
    event.preventDefault();
    position(x, y);
    ring.scrollIntoView({block: "nearest", inline: "nearest"});
  };
  target.onclick = event => {
    if (!img.complete || !img.naturalWidth || familyPhotoMarked(photo)) return;
    const rect = img.getBoundingClientRect();
    const scale = rect.width / photo.width;
    if (event.detail) {
      x = (event.clientX - rect.left) / scale;
      y = (event.clientY - rect.top) / scale;
    }
    for (const effect of ring.getAnimations()) effect.cancel();
    if (Math.hypot(x - photo.x, y - photo.y) > Math.max(photo.radius, 18 / scale)) {
      position(x, y);
      if (event.detail) ring.animate([{opacity: .85}, {opacity: 0}], 400);
      return;
    }
    mark();
    (openingProgress.photoMarks ??= {})[photo.id] = true;
    save();
    onFound();
  };
  return target;
}

function familyPhotoEntry(dialog) {
  const entry = button("打开私人留存");
  entry.className = "family-entry";
  entry.hidden = !allFamilyPhotosMarked();
  entry.onclick = () => {
    setArchiveSession(true);
    if (!archiveSessionOpen) return;
    dialog?.close();
    archiveAccessed = true;
    save();
    goBrowser("#archive");
  };
  return entry;
}

function familyPhotoGallery(source) {
  const office = source === "office";
  const gallery = node("section", "", "family-photos");
  const strip = node("div", "", "family-strip");
  gallery.append(node("h3", office ? "冯如发来的照片" : "未命名"));
  if (office) gallery.append(node("p", "博览，小萍那儿也存了这几张。你看看，是不是每张都多了点东西？帮我圈出来。"));
  else gallery.append(blogTime("整组上传于", "2022-10-23 16:32"));
  gallery.append(strip);
  const entry = office && familyPhotoEntry();
  if (entry) gallery.append(entry);

  function refresh() {
    if (!office) return;
    familyPhotos.forEach((photo, i) => {
      const marked = familyPhotoMarked(photo);
      strip.children[i].classList.toggle("marked", marked);
      strip.children[i].setAttribute("aria-label", photo.title + (marked ? "，已圈出" : ""));
    });
    entry.hidden = !allFamilyPhotosMarked();
  }
  familyPhotos.forEach((photo, i) => {
    const thumb = button("");
    thumb.setAttribute("aria-haspopup", "dialog");
    const img = node("img");
    img.loading = "lazy";
    img.alt = "";
    img.src = familyPhotoPath(source, photo);
    thumb.append(img, node("span", photo.title));
    if (!office && photo.taken) thumb.append(node("small", photo.taken, "blog-time"));
    thumb.onclick = () => viewFamilyPhoto(source, i, refresh);
    strip.append(thumb);
  });
  refresh();
  return gallery;
}

function viewFamilyPhoto(source, index, refresh) {
  const office = source === "office";
  const dialog = node("dialog", "", "family-viewer");
  dialog.setAttribute("aria-label", "查看照片");
  const top = node("header");
  const title = node("strong");
  const zoom = button("放大");
  const close = button("关闭");
  top.append(title, zoom, close);
  const stage = node("div", "", "family-stage");
  const print = node("div", "", "family-print");
  const img = node("img");
  img.draggable = false;
  const detail = node("img", "", "family-detail");
  detail.alt = "";
  detail.draggable = false;
  if (!office) print.classList.add("album-print");
  stage.append(print);
  const tools = node("footer");
  const prev = button("上一张");
  const next = button("下一张");
  const compare = button("对照小萍的相册");
  const status = node("span");
  status.setAttribute("role", "status");
  const entry = office && familyPhotoEntry(dialog);
  tools.append(prev, next);
  if (office && openingProgress["ping-hidden"]) tools.append(compare);
  tools.append(status);
  if (entry) tools.append(entry);
  dialog.append(top, stage, tools);
  let comparing = false;

  function updateMarks() {
    if (!office) return;
    const count = familyPhotos.filter(familyPhotoMarked).length;
    status.textContent = comparing ? "小萍的相册" : "已圈出 " + count + " / " + familyPhotos.length;
    entry.hidden = comparing || !allFamilyPhotosMarked();
  }

  function showPhoto() {
    const photo = familyPhotos[index];
    const credit = photo.timer ? "冯如定时拍摄" : "冯如拍摄";
    title.textContent = photo.title;
    if (office) title.textContent += "　·　" + (comparing ? "小萍的相册" : credit);
    img.alt = photo.title;
    img.src = familyPhotoPath(source, photo);
    print.style.setProperty("--ratio", photo.width / photo.height);
    print.style.setProperty("--original", photo.width + "px");
    print.replaceChildren(img);
    // Only the anomaly should change when switching between the two prints.
    if (office && openingProgress["ping-hidden"]) {
      const {width, height, x, y, detailRadius: r} = photo;
      detail.src = familyPhotoPath("album", photo);
      detail.style.maskImage = `radial-gradient(ellipse ${100*r/width}% ${100*r/height}% at ${100*x/width}% ${100*y/height}%, black 75%, transparent 100%)`;
      if (comparing) print.append(detail);
    }
    updateMarks();
    if (!office || comparing) return;

    print.append(familyPhotoTarget(photo, img, () => {
      updateMarks();
      refresh();
    }));
  }

  function changePhoto(direction) {
    index = (index + direction + familyPhotos.length) % familyPhotos.length;
    comparing = false;
    compare.textContent = "对照小萍的相册";
    print.classList.remove("enlarged");
    zoom.textContent = "放大";
    showPhoto();
  }
  prev.onclick = () => changePhoto(-1);
  next.onclick = () => changePhoto(1);
  compare.onclick = () => {
    comparing = !comparing;
    compare.textContent = comparing ? "返回冯如的照片" : "对照小萍的相册";
    showPhoto();
  };
  zoom.onclick = () => {
    const enlarged = print.classList.toggle("enlarged");
    zoom.textContent = enlarged ? "还原" : "放大";
    stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2;
    stage.scrollTop = (stage.scrollHeight - stage.clientHeight) / 2;
  };
  close.onclick = () => dialog.close();
  if (!office) img.onclick = close.onclick;
  dialog.onclick = event => {
    if (event.target === dialog || event.target === stage) dialog.close();
  };
  dialog.onclose = () => dialog.remove();
  showPhoto();
  document.body.append(dialog);
  dialog.showModal();
}
