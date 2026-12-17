"use strict";

const albumPhotoDirectory = "assets/feng-ping-photos-v2/";
const publicAlbumPhotos = [
  { file: "half-rose.webp", caption: "花", uploaded: "2018-06-02 18:43" },
  { file: "two-suns.webp", caption: "太阳", uploaded: "2021-08-14 19:26" },
  { file: "school-tree.webp", caption: "树", uploaded: "2023-05-26 18:55", cover: true },
  { file: "windowsill-cat.webp", caption: "猫", uploaded: "2023-06-03 11:08" },
  { file: "feng-ru-cooking.webp", caption: "妈妈在做饭", uploaded: "2023-07-16 19:12" },
  { file: "lin-yi-on-sofa.webp", caption: "贪睡", uploaded: "2023-08-19 22:34" },
];
const overtimePhoto = {
  file: "lin-bolan-briefcase.jpg", thumbnail: "lin-bolan-briefcase-preview.jpg", size: [1448, 1086],
  caption: "林叔叔又在加班，严肃得像我们教导主任哈哈哈。",
};
const privateAlbumPhotos = [
  { file: "private/blue-jacket-selfie-v2.jpg", caption: "镜子前" },
  { file: "private/old-birthday-album.jpg", caption: "七岁那天" },
];
const albumMessage = "哥哥真的回来了。\n可是妈妈不敢救他。\n我得想想办法。";
const albumMessageDate = "2026 年 6 月 23 日 03:16";

function renderAlbumMessage(body) {
  body.append(node("p", "Ping_0518 · " + albumMessageDate, "record-origin"),
    marked("blockquote", albumMessage), tabLink("把这条留言附到给林一的私信", "inbox?attach=blog/update"));
}

function renderAlbumLogin(body, destination) {
  if (albumAccountOpen) {
    body.append(node("p", "当前已登录光影社区。"), link("打开「还没有去过的海」", "album/sealed"), link("查看私密相册", "album/private"));
    return;
  }
  const form = node("form", "", "lookup-form");
  form.autocomplete = "off";
  const username = loginCredential("album-login-user", "用户名");
  const password = loginCredential("album-login-password", "密码", "password");
  const feedback = node("p", "", "feedback album-login-feedback");
  feedback.setAttribute("role", "status");
  form.append(username.field, password.field, button("登录私密账号", "submit"), feedback);
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (credentialValue(username.input) !== "ping_0518" || credentialValue(password.input) !== "kanhai20140518") {
      feedback.textContent = credentialValue(username.input) !== "ping_0518"
        ? "看看校园摄影展的投稿署名，旧账号里保留了下划线。"
        : "账号认出来了。再看日志里的约定和照片背注，日期要写全年、月、日。";
      password.input.focus();
      password.input.select();
      return;
    }
    albumAccountOpen = true;
    save();
    goBrowser("#" + destination);
  });
  body.append(node("p", "请使用旧相册的账号登录。小萍在日志里留过密码提示。"), form,
    tabLink("翻翻小萍的日志《给哥哥的礼物》", "blog/gift"), tabLink("查看校园摄影展的投稿署名", "school/exhibition"));
}

function renderSealedAlbum(body) {
  if (!albumArchiveOpened) {
    albumArchiveOpened = true;
    save();
  }
  renderAlbumMessage(body);
  body.append(tabLink("查看账号留言页", "blog/update"), link("打开私密相册", "album/private"));
}

function renderPhotoAlbum(body, id) {
  const privateAlbum = id === "private";
  let photos = publicAlbumPhotos;
  if (privateAlbum) photos = privateAlbumPhotos;
  else if (id === "overtime") photos = [overtimePhoto];
  else if (id === "bear") photos = publicAlbumPhotos.filter(photo => photo.file === "lin-yi-on-sofa.webp");
  if (privateAlbum) body.append(node("p", "2024 年初上传", "record-origin"));
  else body.append(node("p", "光影社区 · Ping_0518", "record-origin"));
  renderPhotoGallery(body, photos);
  if (photos !== publicAlbumPhotos) body.append(link("返回公开相册", "album"));
  if (privateAlbum) body.append(link("仅自己可见 · 林叔叔又在加班", "album/overtime"), tabLink("把这组照片附到给林一的私信", "inbox?attach=album/private"),
    link("打开「还没有去过的海」", "album/sealed"));
  if (photos === publicAlbumPhotos) {
    body.append(link("小萍的时光盒子", "album/blog"),
      tabLink("个人博客首页", "blog"),
      link("还没有去过的海", "album/sealed"),
      tabLink("联系相册主人", "contacts/ping"),
      tabLink("校园摄影展存档", "school/exhibition"));
    body.append(albumAccountOpen ? link("私密相册", "album/private") : link("登录私密账号", "album/login"));
  }
  body.append(tabLink("查看冯萍的联系电话", "contacts/ping"));
}

function createPhotoViewer(body, { closeOnImageClick = false, allowZoom = !closeOnImageClick } = {}) {
  const viewer = node("dialog", "", "album-viewer");
  const header = node("header", "", "album-viewer-header");
  const caption = node("p", "", "album-viewer-caption");

  const controls = node("div", "", "album-viewer-controls");
  const zoom = button("放大");
  const close = button("关闭");
  close.setAttribute("autofocus", "");
  if (allowZoom) controls.append(zoom);
  controls.append(close);
  header.append(caption, controls);

  const frame = node("div", "", "album-viewer-frame");
  if (allowZoom) frame.tabIndex = 0;
  frame.setAttribute("role", "region");
  frame.setAttribute("aria-label", "照片浏览区");
  const imageButton = button("");
  imageButton.className = "album-viewer-image";
  if (closeOnImageClick) {
    imageButton.classList.add("post-photo-dismiss");
    imageButton.setAttribute("aria-label", "关闭原图");
  }
  const image = node("img");
  image.alt = "";
  image.draggable = false;
  imageButton.append(image);
  frame.append(imageButton);
  viewer.append(header, frame);
  const zoomHint = node("p", "放大后可滑动图片，也可以用方向键查看边缘。", "album-viewer-hint");
  zoomHint.hidden = true;
  viewer.append(zoomHint);

  function setZoom(zoomed, x = 0.5, y = 0.5) {
    frame.toggleAttribute("data-zoomed", zoomed);
    zoomHint.hidden = !zoomed;
    zoom.textContent = zoomed ? "缩小" : "放大";
    if (!closeOnImageClick) imageButton.setAttribute("aria-label", zoom.textContent + "照片");
    if (!zoomed) {
      frame.scrollTo(0, 0);
      return;
    }
    const bounds = image.getBoundingClientRect();
    const viewport = frame.getBoundingClientRect();
    frame.scrollTo(
      frame.scrollLeft + bounds.left - viewport.left + bounds.width * x - frame.clientWidth / 2,
      frame.scrollTop + bounds.top - viewport.top + bounds.height * y - frame.clientHeight / 2,
    );
    frame.focus({preventScroll: true});
  }

  zoom.addEventListener("click", () => setZoom(!frame.hasAttribute("data-zoomed")));
  frame.addEventListener("keydown", event => {
    const offset = {ArrowUp: [0, -90], ArrowDown: [0, 90], ArrowLeft: [-90, 0], ArrowRight: [90, 0]}[event.key];
    if (!offset || !frame.hasAttribute("data-zoomed")) return;
    event.preventDefault();
    frame.scrollBy(...offset);
  });
  // 新闻配图放大后可以用鼠标拖动，触屏沿用浏览器的滑动操作。
  let dragged = false;
  if (closeOnImageClick && allowZoom) {
    imageButton.addEventListener("pointerdown", event => {
      dragged = false;
      if (event.pointerType !== "mouse" || event.button !== 0 || !frame.hasAttribute("data-zoomed")) return;
      const {clientX, clientY, pointerId} = event;
      const {scrollLeft, scrollTop} = frame;
      imageButton.setPointerCapture(pointerId);
      function pan(move) {
        if (move.pointerId !== pointerId) return;
        const dx = clientX - move.clientX;
        const dy = clientY - move.clientY;
        if (!dragged && Math.hypot(dx, dy) < 5) return;
        dragged = true;
        frame.scrollTo(scrollLeft + dx, scrollTop + dy);
      }
      imageButton.addEventListener("pointermove", pan);
      imageButton.addEventListener("lostpointercapture", () => imageButton.removeEventListener("pointermove", pan), {once: true});
    });
  }
  imageButton.addEventListener("click", event => {
    if (dragged && event.detail) return;
    if (closeOnImageClick) {
      viewer.close();
      return;
    }
    const bounds = image.getBoundingClientRect();
    if (!event.detail || !bounds.width || !bounds.height) {
      setZoom(!frame.hasAttribute("data-zoomed"));
      return;
    }
    setZoom(!frame.hasAttribute("data-zoomed"),
      (event.clientX - bounds.left) / bounds.width, (event.clientY - bounds.top) / bounds.height);
  });
  close.addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", event => {
    if (event.target === viewer) viewer.close();
  });

  body.append(viewer);
  return (src, description, label, size) => {
    caption.textContent = label;
    caption.hidden = !label;
    viewer.setAttribute("aria-label", label || "查看原图");
    image.alt = description;
    if (size) [image.width, image.height] = size;
    image.src = src;
    viewer.showModal();
    if (allowZoom) setZoom(false);
  };
}

function enablePostPhotos(body, {allowZoom = false} = {}) {
  if (!body) return;
  const photos = [...body.querySelectorAll("img")].filter(photo => !photo.closest(".forum-avatar, a, button, dialog"));
  if (!photos.length) return;
  const open = createPhotoViewer(body, {closeOnImageClick: true, allowZoom});
  for (const photo of photos) {
    const trigger = button("");
    trigger.className = "post-photo-open";
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.setAttribute("aria-label", "查看原图" + (photo.alt ? "，" + photo.alt : ""));
    photo.replaceWith(trigger);
    trigger.append(photo);
    trigger.addEventListener("click", () => open(photo.currentSrc || photo.src, photo.dataset.fullAlt || photo.alt, ""));
  }
}

function renderPhotoGallery(body, photos) {
  const gallery = node("ul", "", "photo-album-grid");
  if (photos.length === 1) gallery.classList.add("photo-album-grid--single");
  body.append(gallery);
  const open = createPhotoViewer(body);
  for (const photo of photos) {
    const tile = button("");
    tile.className = "photo-album-tile";
    tile.setAttribute("aria-haspopup", "dialog");
    const thumbnail = node("img");
    thumbnail.alt = "";
    thumbnail.width = 640;
    thumbnail.height = 480;
    thumbnail.decoding = "async";
    thumbnail.src = albumPhotoDirectory + (photo.thumbnail ?? photo.file);
    tile.append(thumbnail, node("span", photo.caption));
    if (photo.uploaded) {
      const time = node("time", "上传于 " + photo.uploaded);
      time.dateTime = photo.uploaded.replace(" ", "T");
      tile.append(time);
    }
    tile.addEventListener("click", () => open(albumPhotoDirectory + photo.file, photo.alt ?? "", photo.caption, photo.size));
    const item = node("li");
    item.append(tile);
    gallery.append(item);
  }
}
