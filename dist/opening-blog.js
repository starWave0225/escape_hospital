"use strict";

const familyTvPhoto = "assets/feng-ping-photos-v2/family-watching-qianfu.jpg?v=2";

const pingAlbums = {
  "ping-brother": {
    title: "哥哥", question: "他是",
    accepts: value => blogAnswer(value) === "笨笨熊", show: blogBrotherAlbum,
  },
  "ping-hidden": {
    title: "隐藏相册一", question: "我的理想", format: "职业", clue: "妈妈比我记得还清楚。",
    accepts: value => /^(?:成为|当|做)?(?:一名|一个)?摄影师$/u.test(blogAnswer(value)), show: blogHiddenAlbum,
  },
  "ping-letters": {
    title: "隐藏相册二", question: "那个日子", format: "八位年月日", clue: "折角上写着「要照着医院那张登记联填」。",
    accepts: value => readSources.has("archive/hospital-slip") && blogDateMatches(value, openingFacts.accidentDate),
    show: blogLettersAlbum,
  },
};
const pingPrivatePages = {
  "ping-family": {
    title: "我的说说", action: "查看说说", question: "我的生日", format: "八位年月日", clue: "留言板上的同学和哥哥都给我过过生日。",
    accepts: value => blogDateMatches(value, "20070518"), show: blogFamilyPosts,
  },
  "ping-diary": {
    title: "我的日志", action: "阅读日记", question: "我最爱的歌", format: "歌名", clue: "练习纸在我们一起看《潜伏》的那条说说里。",
    accepts: value => blogAnswer(value) === "深海", show: blogDiaryEntries,
  },
  ...pingAlbums,
};

function blogRoute(id) {
  if (id === "ping-family") return "blog/fengping";
  if (id?.startsWith("ping-")) return "blog/fengping?tab=" + id.slice(5);
  return id ? "blog/" + id : "blog";
}

function blogTabId(owner, params) {
  if (owner !== "fengping" || !params.has("tab")) return owner;
  const id = "ping-" + params.get("tab");
  return Object.hasOwn(webSites.blog.pages, id) ? id : owner;
}

function installOpeningBlog(sites) {
  const blog = sites.blog;
  blog.searchable = false;
  blog.title = "京海博客";
  blog.navigation = [];
  const pages = {
    fengping: ["小萍的时光盒子", "冯萍的个人空间"],
    "ping-albums": ["我的相册", "小萍的时光盒子"],
    "ping-public": ["公开相册", "小萍的时光盒子"],
    "ping-music": ["音乐盒", "小萍的时光盒子"],
    "ping-board": ["留言板", "小萍的时光盒子"],
    fengru: ["冯如的生活手记", "冯如的个人空间"],
    ...Object.fromEntries(Object.entries(pingPrivatePages).map(([id, page]) =>
      [id, [page.title, Object.hasOwn(pingAlbums, id) ? "小萍的时光盒子 · 私人相册" : "小萍的时光盒子"]])),
  };
  for (const [id, [title, byline]] of Object.entries(pages)) {
    blog.pages[id] = {title, byline, indexed: false, blocks: []};
  }
}

function blogProfile(isRu) {
  const profile = node("aside", "", "space-profile");
  const name = isRu ? "冯如" : "小萍";
  profile.setAttribute("aria-label", "空间主人资料");
  const portrait = node("img", "", "space-avatar");
  portrait.src = "assets/portraits/" + (isRu ? "feng-ru" : "feng-ping") + ".webp";
  portrait.alt = name + "的头像";
  const card = node("section", "", "space-panel space-profile-card");
  const identity = node("div", "", "space-identity");
  identity.append(portrait, node("strong", name), node("span", "空间主人"));
  card.append(node("h2", "个人档案", "space-panel-title"), identity);
  profile.append(card);
  if (!isRu) identity.append(link("公开相册", blogRoute("ping-public"), "space-profile-album"));
  return profile;
}

function renderBlogSpace(container, id, params, title) {
  const isRu = id === "fengru";
  const home = isRu ? "fengru" : "fengping";
  const isHome = id === home;
  const site = webSites.blog;
  const frame = node("div", "", "v3-site blog-space");
  frame.dataset.blogOwner = isRu ? "ru" : "ping";
  const bar = node("div", "", "space-platform");
  const brand = link(site.title, "blog/" + home, "space-brand");
  bar.append(brand, node("span", "访客浏览", "space-visitor"));
  const shell = node("div", "", "space-shell");
  const cover = node("header", "", "space-cover");
  const spaceTitle = node(isHome ? "h1" : "p", site.pages[home].title, "space-name");
  cover.append(spaceTitle, node("p", site.pages[home].byline, "space-byline"));

  const nav = node("nav", "", "space-tabs");
  nav.setAttribute("aria-label", "个人空间导航");
  const article = node("article", "", "space-panel space-article v3-article");
  const sectionTitle = isHome ? (isRu ? "我的日志" : "我的说说") : title;
  const heading = node(isHome ? "h2" : "h1", sectionTitle, "space-panel-title");
  heading.tabIndex = -1;
  spaceTitle.tabIndex = -1;
  const tabs = isRu ? [["日志", home]] : [
    ["说说", home], ["日志", "ping-diary"], ["相册", "ping-albums"], ["留言板", "ping-board"], ["音乐盒", "ping-music"],
  ];
  for (const [label, target] of tabs) {
    const tab = link(label, blogRoute(target), "space-tab");
    if (target === id || (target === "fengping" && id === "ping-family")) tab.setAttribute("aria-current", "page");
    else if (target === "ping-albums" && (id === "ping-public" || Object.hasOwn(pingAlbums, id))) {
      tab.setAttribute("aria-current", "location");
    }
    nav.append(tab);
  }
  const body = node("div", "", "source-body v3-content space-content");
  const page = site.pages[id ?? ""];
  if (!isHome && page.byline && page.byline !== site.pages[home].title && canReadV3Page(page.access)) {
    body.append(node("p", page.byline, "record-origin"));
  }
  renderWebPage(body, "blog", id, params);
  article.append(heading, body);
  if (isRu) article.append(renderFengRuBirthday(body));
  const columns = node("div", "", "space-columns");
  columns.append(blogProfile(isRu), article);
  shell.append(cover, nav, columns);
  frame.append(bar, shell);
  container.replaceChildren(frame);
  return isHome ? spaceTitle : heading;
}

function blogAnswer(value) {
  return String(value).normalize("NFKC").replace(/[\s\p{P}]/gu, "");
}

function blogDateMatches(value, expected) {
  const date = value.normalize("NFKC").trim().match(/^(\d{4})\s*[-年/.]\s*(\d{1,2})\s*[-月/.]\s*(\d{1,2})\s*日?$/u);
  const digits = date ? date[1] + date[2].padStart(2, "0") + date[3].padStart(2, "0") : value.normalize("NFKC").trim();
  return digits === expected;
}

function blogQuestion(body, label, hint, action, onAnswer) {
  const form = node("form", "", "lookup-form blog-question");
  form.autocomplete = "off";
  const field = node("label", label);
  const input = node("input");
  input.required = true;
  input.maxLength = 80;
  if (hint) input.placeholder = hint;
  field.append(input);
  const feedback = node("p", "", "feedback");
  feedback.setAttribute("role", "status");
  form.append(field, button(action, "submit"), feedback);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const message = onAnswer(input.value);
    if (typeof message === "string") {
      input.setAttribute("aria-invalid", "true");
      feedback.textContent = message;
      input.focus();
      input.select();
    }
  });
  input.addEventListener("input", () => {
    input.removeAttribute("aria-invalid");
    feedback.textContent = "";
  });
  body.append(form);
}

function blogPhoto(body, file, alt, caption) {
  const figure = node("figure", "", "blog-print");
  const img = node("img");
  img.src = file;
  img.alt = alt;
  img.decoding = "async";
  figure.append(img);
  if (caption) figure.append(node("figcaption", caption));
  body.append(figure);
}

function blogAlbums(body) {
  const pictures = node("nav", "", "blog-shelf");
  pictures.setAttribute("aria-label", "冯萍的相册");
  for (const [id, album] of Object.entries(pingAlbums)) {
    if (id !== "ping-brother" && !openingProgress["ping-diary"]) continue;
    const anchor = link(album.title, blogRoute(id), "blog-shelf-item");
    anchor.dataset.album = id;
    const cover = node("span", "", "space-album-cover");
    cover.setAttribute("aria-hidden", "true");
    anchor.prepend(cover);
    if (openingProgress[id]) anchor.append(node("small", "已打开"));
    pictures.append(anchor);
  }
  const publicAlbum = link("公开相册", blogRoute("ping-public"), "blog-shelf-item");
  const cover = node("img", "", "space-public-cover");
  cover.alt = "";
  cover.src = albumPhotoDirectory + publicAlbumPhotos[0].file + ".jpg";
  publicAlbum.prepend(cover);
  pictures.append(publicAlbum);
  body.append(node("p", "我把拍下来的东西存在这里。"), pictures);
}

function blogDiaryEntries(body) {
  renderWebBlocks(body, [
    ["h", "第一篇！"], ["p", "我妈总把日记写到博客上，今天我也弄了一个。她过来看，笑我连网址都抄她的，只把最后那个名字改成了我自己的拼音。好吧，等攒够十篇，我就比她勤快。"],
    ["h", "多摆的一副碗筷"], ["p", "妈妈说只有我们三个吃饭，我还是拿了四双筷子。果然菜刚上桌，林叔叔就提着一袋梨进来了。哥哥随手往边上挪了挪，给他腾出那个经常坐的位置。"],
    ["h", "那件蓝外套"],["p","还是最喜欢这件浅蓝的。林叔叔记得我的尺码，哥哥的却买大了一号。我问他是不是更喜欢我一点，他装作没听见。"],
    ["h", "只有我觉得好笑"], ["p", "我给林叔叔看照片。他说他工作的时候不许拍。什么嘛，明明就是像教导主任才好笑。我舍不得从相机里删掉。"],
  ], "blog");
  body.append(link("已隐藏",blogRoute("ping-hidden")));
}

function blogFamilyPosts(body) {
  const feed = node("ol", "", "space-posts");
  const trip = node("li");
  const tv = node("li");
  trip.append(node("strong", "小萍"));
  tv.append(node("strong", "小萍"));
  blogPhoto(trip, "assets/forum-ferry.webp", "一家人出游时冯萍拍下的渡口",
    "回程的渡口。妈妈翻包找船票，林叔叔数我们四个人的票根，我只顾着拍船。");
  blogPhoto(tv, familyTvPhoto, "小萍拍下沙发上睡着的哥哥和拿着遥控器的妈妈，电视里的余则成正和吴站长说话",
    "《潜伏》还没放完，哥哥先睡着了。我拍下这张，又坐回妈妈身边。她知道我爱听片尾曲，每次都等我听完才关电视。");
  const scrap = node("figure", "", "blog-score");
  scrap.append(node("figcaption", "夹在相纸背后的练习纸 · 副歌"),
    node("p", "6̣ 1 1 1 1 2 5̣ 3 3", "blog-music-notes"),
    node("p", "键盘　x11112z33"),
    node("p", "后半行被胶带粘走了。页边用圆珠笔写着「看最后一集，片尾字幕有曲名」。"));
  tv.append(scrap, buildBlogPiano(), tabLink("找那天的电视节目单", "radio/credits"));
  feed.append(trip, tv);
  body.append(feed);
}

function blogBrotherAlbum(body) {
  body.append(node("p", "哥哥还有一个远方的父亲，但我没有。我问他，想一个很远的人是什么感觉？他从相册里抽出我七岁那年的照片，敲敲背面，说他还欠我一个很远的地方。"));
  renderBirthdayPhoto(body, "那年妈妈只顾切蛋糕，这是唯一一张哥哥和我都没闭眼的。");
}

function blogHiddenAlbum(body) {
  body.append(node("h3", "2023 年 9 月 · 加班到一半"),
    node("p", "林叔叔又在加班，严肃得像我们教导主任哈哈哈。发出去十分钟，他就过来让我删。我改成了只有自己可以看，谁也没骗。"));
  blogPhoto(body, albumPhotoDirectory + "lin-bolan-briefcase-preview.jpg", "写字桌边的林叔叔和公文包", "客厅 · 相机原片");
  const crop = node("details", "", "blog-enlargement");
  crop.addEventListener("toggle", () => {
    if (crop.open) CaseDesk.collect("project", "客厅 · 原片桌角", "如初教育　RC-23-017", blogRoute("ping-hidden"));
  });
  crop.append(node("summary", "放大原片，查看桌角"));
  blogPhoto(crop, albumPhotoDirectory + "lin-bolan-briefcase.jpg", "公文包下面露出一角带红章的文件",
    "红章印着「如初教育」，章上方的项目编号是 RC-23-017。");
  body.append(crop, link("翻开隐藏相册二", blogRoute("ping-letters")));
}

function blogLettersAlbum(body) {
  renderWebBlocks(body, [
    ["h", "给哥哥（草稿）"],
    ["p", "笨笨熊，今天我把信放到信封里，又拆了。你在外面总要搬宿舍，万一寄丢了呢。等你回来，我念给你听。"],
    ["h", "给林一（草稿）"],
    ["p", "林一，我买多了一件外套。到了家才想起来她已经有一件一样的。我把小票放在门口，回头再说。他说，只要你不回来，你就不会有事。"],
  ], "blog");
  const album = albumPhotoDirectory + "private/";
  blogPhoto(body, album + "feng-ping-bedroom.jpg?v=3",
    "从卧室门口斜拍的空床，窗框和衣柜的轮廓在暗处晃成了几层", "闹钟又响了。");
  blogPhoto(body, album + "workbook-and-prints.jpg",
    "写到一半的练习册和笔横向拖出残影，旁边几张磨损的相片都拍着同一张空床");
  blogPhoto(body, album + "bedside-alarm.jpg",
    "歪斜的钟面占了半张相片，双铃的金属反光拖成长弧，旁边露出一角碎花枕套");
  blogPhoto(body, album + "blue-jacket-sleeve.jpg",
    "衣柜里的浅蓝外套，一个空袖口贴近镜头，衣架和肩缝斜着晃出重影");
  blogPhoto(body, album + "feng-ru-mirror-flash.jpg?v=2",
    "穿浅蓝外套的女人举着相机对镜浅笑。镜面上方叠着一层年轻的眉眼，两缕中分的碎发渐渐融进她的发顶", "我是冯萍");
}

function renderPingPrivatePage(body, id) {
  if (["ping-hidden","ping-letters"].includes(id) && !openingProgress["ping-diary"]) {
    body.append(node("p","该页暂不可见。"));return;
  }
  const page = pingPrivatePages[id];
  if (id === "ping-diary") body.append(node("p", "最后一篇公开日志　2023 年 9 月", "record-origin"));
  if (id === "ping-letters" && !openingProgress["ping-hidden"]) {
    body.append(node("p", "先打开隐藏相册一，再来翻这一本。"), link("查看隐藏相册一", blogRoute("ping-hidden")));
  } else if (!openingProgress[id]) {
    blogQuestion(body, page.question, page.format, page.action || "打开相册", value => {
      if (!page.accepts(value)) return page.clue ?? "";
      openingProgress[id] = true;
      save();
      render(true);
    });
  } else page.show(body);
  if (Object.hasOwn(pingAlbums, id)) body.append(link("返回相册", blogRoute("ping-albums")));
}

function blogReplies(body) {
  if (!openingProgress.blogReport) {
    const help = button("林一被关在精神病院，他在网上求救。你能帮帮他吗？");
    help.addEventListener("click", () => {
      openingProgress.blogReport = true;
      save();
      render(true);
    });
    body.append(help);
    return;
  }
  body.append(node("p", "你　林一被关在精神病院，他在网上求救。你能帮帮他吗？", "forum-outgoing"),
    node("blockquote", "小萍　你骗人。明明昨天还见到哥哥了。你到底是谁？"));
  const choices = node("div", "", "blog-choices");
  const verify = node("div");
  for (const [role, label] of [["classmate", "我是林一的同学"], ["employee", "我在如初工作，是冯老师的下属"]]) {
    const choose = button(label);
    choose.addEventListener("click", () => {
      verify.replaceChildren();
      const classmate = role === "classmate";
      blogQuestion(verify, classmate ? "他过生日是哪一天？" : "我们如初常说的那句话，你写给我看看？",
        classmate ? "出生年月日" : "如初教育的口号", "回复", value => {
          const correct = classmate ? blogDateMatches(value, openingFacts.yiBirthday) : blogAnswer(value) === blogAnswer(openingFacts.slogan);
          if (!correct) return classmate ? "这个日子不对。再想想学校留的生日记录吧。" : "你漏了几个字吧？办学的时候和后来那篇答家长书里都提过。";
          openingProgress[classmate ? "blogClassmate" : "blogEmployee"] = true;
          save();
          render(true);
        });
      verify.querySelector("input").focus();
    });
    choices.append(choose);
  }
  body.append(choices, verify);
  if (openingProgress.blogClassmate) body.append(node("blockquote", "小萍　原来你认识他。笨笨熊就是我哥呀。那本「哥哥」，我拿他的外号当了密码。"),
    link("翻开「哥哥」", blogRoute("ping-brother")));
  if (openingProgress.blogEmployee) body.append(node("blockquote", "小萍　那你帮我把话带给林叔叔行吗？妈妈以前让我把他贴在文件袋上的账号拍下来，照片还在。"),
    node("p", "林氏集团 · 管理员账号　" + openingFacts.adminUser, "blog-sticker"), tabLink("林氏集团管理员入口", "company/admin"));
}

function blogBoard(body) {
  renderCaseMessages(body, [
    ["2022-05-26", "同桌小芸", "迟了八天才来，十五岁生日快乐！下回拍班级照，别光顾着给别人拍，你也得站进来。"],
    ["2022-05-26", "小萍", "下次我带三脚架，谁也不许跑。"],
    ["2023-05-18", "妈妈", "蛋糕已经取好了，小寿星直接回家。"],
    ["2026-05-18", "笨笨熊", "今天是你的生日，很想念你。"],
  ]);
  if (!openingProgress.blogComment) {
    blogQuestion(body, "给小萍留言", "写下你想说的话", "发表留言", value => {
      if (!value.trim()) return "请写下一句话。";
      openingProgress.blogComment = value.trim();
      openingProgress.blogReplyAt = Date.now() + 1200;
      save();
      render(true);
    });
  } else {
    body.append(node("p", "你　" + openingProgress.blogComment, "forum-outgoing"));
    const remaining = openingProgress.blogReplyAt - Date.now();
    if (remaining > 0) {
      const status = node("p", "留言已送达。", "record-origin");
      status.setAttribute("role", "status");
      body.append(status);
      setTimeout(() => { if (status.isConnected) render(); }, remaining + 20);
    } else {
      body.append(node("blockquote", "小萍 · 私信　你怎么会找到这里？"));
      blogReplies(body);
    }
  }
  body.append(link("去看小萍的说说", "blog/fengping"));
}

function fengRuPrivateDiary(body) {
  const entries = node("section", "", "ru-private-diary");
  const title = node("h3", "锁起来的几页");
  title.tabIndex = -1;
  entries.append(title);
  renderWebBlocks(entries, [
    ["h", "冬至 · 多的一副筷子"],
    ["p", "林海又从海外寄了卡片。照片上人人跟前都有一碗汤。我也给小萍盛了一碗，放在她那个位置。小一收桌子的时候，我说先放着。等他睡了，我一个人把冷汤喝掉。"],
    ["h", "三月 · 衣袖"],
    ["p", "今天想起小一上学那会儿，一听见楼道里有人用钥匙就去开门。林海大概从来没听见过，一扇门开了又关是什么声音。我把那张全家福翻过去了。"],
    ["p", "小萍那件蓝外套洗得发白，右边袖子沾了墨。我想问她怎么弄的，低头才发现笔在我右手里。"],
    ["h", "夜里 · 已经发出的消息"],
    ["p", "早上小一回了一句「我没忘」。我往上翻，昨晚两点发出去的是「笨笨熊，你还欠我一趟海」。我记得两点起来给小萍盖过被子。那句话是什么时候打的？我把手机扣在桌上，没舍得删。"],
  ], "blog");
  const margin = node("details", "", "ru-diary-margin");
  margin.append(node("summary", "页角的铅笔字"),
    node("p", "五月，替博览抄过一遍旧档口令。怕下次忘记字母的次序，照原样记在这里：" + openingArchivePassword()));
  entries.append(margin);
  body.append(entries);
  return title;
}

function renderFengRuBirthday(body, replay = false) {
  const size = 4;
  // Measured wick tips in an 800 × 800 view of the birthday photo, back row first.
  const wicks = [
    [270, 444], [362, 445], [448, 446], [530, 447],
    [262, 501], [360, 502], [452, 503], [545, 506],
    [251, 565], [359, 565], [455, 567], [554, 570],
    [243, 637], [358, 640], [460, 642], [565, 643],
  ];
  const lit = !replay && openingProgress.fengRuCandleGrid?.length === wicks.length
    ? openingProgress.fengRuCandleGrid : Array(wicks.length).fill(true);
  const footer = node("footer", "", "ru-candles");
  const scene = node("div", "", "ru-birthday");
  scene.setAttribute("role", "group");
  scene.setAttribute("aria-label", "冯如、林一和林博览陪冯萍过十六岁生日。蛋糕上有四排蜡烛。");
  // Feathered masks in photo coordinates leave Feng Ru and the cake untouched.
  const ripple = node("div", "", "ru-ripple");
  ripple.setAttribute("aria-hidden", "true");
  ripple.innerHTML = `<svg viewBox="0 0 800 400" width="100%" height="100%">
    <radialGradient id="ru-soft-edge">
      <stop offset="70%" stop-color="white"/>
      <stop offset="100%" stop-color="white" stop-opacity="0"/>
    </radialGradient>
    <mask id="ru-faces" maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="400">
      <g fill="url(#ru-soft-edge)">
        <ellipse cx="131" cy="191" rx="94" ry="145"/>
        <ellipse cx="471" cy="191" rx="59" ry="94"/>
        <ellipse cx="676" cy="167" rx="86" ry="104" transform="rotate(30 676 167)"/>
      </g>
    </mask>
    <filter id="ru-memory" filterUnits="userSpaceOnUse" x="0" y="0" width="800" height="440" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency=".006 .024" numOctaves="2" seed="16" result="noise"/>
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G"/>
      <feGaussianBlur stdDeviation="0"/>
    </filter>
    <mask id="ru-shadow" maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="400">
      <rect x="0" width="250" height="400" fill="white" opacity="0"/>
      <rect x="400" width="160" height="400" fill="white" opacity="0"/>
      <rect x="560" width="240" height="400" fill="white" opacity="0"/>
    </mask>
    <g mask="url(#ru-faces)" filter="url(#ru-memory)">
      <image href="assets/diary/birthday-windowsill.webp?v=3" width="800" height="800"/>
      <image mask="url(#ru-shadow)" href="assets/diary/birthday-memory.webp" width="800" height="800"/>
      <image class="ru-echo" href="assets/diary/birthday-windowsill.webp?v=3" width="800" height="800" opacity="0"/>
    </g>
  </svg>`;
  const echo = ripple.querySelector(".ru-echo");
  if (replay) ripple.innerHTML = ripple.innerHTML.replaceAll('id="ru-', 'id="cg-').replaceAll('url(#ru-', 'url(#cg-');
  const distortion = ripple.querySelector("feDisplacementMap");
  const blur = ripple.querySelector("feGaussianBlur");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const faces = ripple.querySelectorAll("mask rect");
  const onset = [0.18, 0.55, 0.32]; // Lin Yi first, Feng Ping last.
  let darknessShown = 0;
  function distort(amount) {
    darknessShown = amount;
    // Let the photographic distortion take over as the ripple subsides.
    const rippleStrength = Math.sin(Math.PI * amount);
    distortion.setAttribute("scale", 14 * rippleStrength + 20 * amount);
    blur.setAttribute("stdDeviation", 0.8 * rippleStrength + 0.65 * amount);
    // The first exposure slips down the print but never quite disappears.
    echo.setAttribute("opacity", 0.32 * amount);
    echo.setAttribute("transform", `translate(${5 * amount} ${26 * amount})`);
    scene.style.filter = `saturate(${1 - 0.62 * amount})`;
    faces.forEach((face, i) => {
      const t = Math.max(0, (amount - onset[i]) / (1 - onset[i]));
      face.setAttribute("opacity", t * t * (3 - 2 * t));
    });
  }
  let frame;
  function setDistortion(amount) {
    cancelAnimationFrame(frame);
    const from = darknessShown;
    const start = performance.now();
    function draw(t) {
      const progress = Math.min(1, Math.max(0, (t - start) / (amount === 1 ? 2100 : 750)));
      distort(amount + (from - amount) * (1 - progress) ** 2);
      if (progress < 1 && scene.isConnected) frame = requestAnimationFrame(draw);
    }
    if (!scene.isConnected || reduced.matches) {
      distort(amount);
    } else frame = requestAnimationFrame(draw);
  }
  const vacancy = node("img", "", "ru-vacancy");
  vacancy.src = "assets/diary/birthday-empty.webp";
  vacancy.alt = "";
  scene.append(ripple, vacancy);
  const status = node("span", "", "ru-candle-status");
  status.setAttribute("role", "status");
  const reset = button("重新点亮");
  reset.className = "ru-relight";
  reset.addEventListener("click", () => {
    lit.fill(true);
    save();
    update();
    candles[0].focus({preventScroll: true});
  });
  const zoom = button("放大");
  zoom.className = "ru-zoom";
  zoom.addEventListener("click", () => {
    const enlarged = footer.classList.toggle("enlarged");
    zoom.textContent = enlarged ? "原图" : "放大";
  });
  footer.append(scene, status, reset, zoom);

  const candles = wicks.map(([x, y], index) => {
    const candle = button("");
    candle.className = "ru-candle";
    const row = Math.floor(index / size);
    const column = index % size;
    candle.setAttribute("aria-label", `第 ${row + 1} 排第 ${column + 1} 支蜡烛`);
    candle.style.left = x / 800 * 100 + "%";
    candle.style.top = y / 800 * 100 + "%";
    candle.addEventListener("click", () => {
      for (let next = 0; next < lit.length; next++) {
        const distance = Math.abs(Math.floor(next / size) - row) + Math.abs(next % size - column);
        if (distance <= 1) lit[next] = !lit[next];
      }
      if (!replay) {
        openingProgress.fengRuCandleGrid = lit;
        save();
      }
      update(index);
    });
    scene.append(candle);
    return candle;
  });
  function update(clicked) {
    const remaining = lit.filter(Boolean).length;
    const darkness = 1 - remaining / lit.length;
    scene.style.setProperty("--shade", darkness * 0.44);
    setDistortion(darkness);
    reset.hidden = remaining === 0 || remaining === lit.length;
    candles.forEach((candle, index) => {
      candle.classList.toggle("ru-neighbor", clicked !== undefined && index !== clicked);
      candle.setAttribute("aria-pressed", String(lit[index]));
      candle.disabled = remaining === 0;
    });
    status.textContent = remaining ? "亮着 " + remaining + " 支" : "蜡烛都熄了。";
    if (remaining === 0) revealDiary(clicked !== undefined);
  }

  async function revealDiary(justSolved) {
    zoom.hidden = true;
    footer.classList.remove("enlarged");
    if (justSolved) {
      footer.scrollIntoView({block: "center"});
      await vacancy.decode().catch(() => {});
      if (!footer.isConnected) return;
      if (!reduced.matches) {
        await vacancy.animate([{opacity: 0}, {opacity: 1}], {
          delay: 2600, duration: 3200, easing: "ease-in-out", fill: "forwards",
        }).finished;
        if (!footer.isConnected) return;
      }
    }
    vacancy.style.opacity = "1";
    scene.setAttribute("aria-label", "冯萍的椅子空了。冯如仍闭眼微笑，林一和林博览望着镜头。");
    status.textContent = "锁起来的几页已打开。";
    if (replay) return;
    const diary = body.cloneNode(false);
    footer.append(diary);
    const title = fengRuPrivateDiary(diary);
    if (justSolved && scene.getBoundingClientRect().top < innerHeight) {
      title.focus({preventScroll: true});
      title.style.scrollMarginBottom = "4.5rem";
      title.scrollIntoView({block: "nearest", behavior: "instant"});
    }
  }
  update();
  if (replay) {
    reset.remove();
    zoom.remove();
    scene.inert = true;
    [1, 7, 8, 14].forEach((index, step) => setTimeout(() => {
      if (scene.isConnected) candles[index].click();
    }, 1000 + step * 1100));
  }
  return footer;
}

function renderOpeningBlog(body, id) {
  if (id === "fengping") renderPingPrivatePage(body, "ping-family");
  else if (id === "ping-albums") blogAlbums(body);
  else if (id === "ping-public") {
    renderPhotoGallery(body, publicAlbumPhotos);
    body.append(link("返回相册", blogRoute("ping-albums")));
  }
  else if (id === "ping-music") body.append(buildBlogPiano());
  else if (id === "ping-board") blogBoard(body);
  else if (Object.hasOwn(pingPrivatePages, id)) renderPingPrivatePage(body, id);
  else if (id === "fengru") {
    renderWebBlocks(body, [
      ["h", "下班晚了"], ["p", "林海走了以后，小一还是爱在放学的人堆里找他。我告诉他，想就想，没什么不好意思的。今天我下班晚，博览替我去接，带他绕了远路去吃馄饨。到家时小一把打包的那碗捂得热热的，说是留给妹妹的。"],
      ["h","相机"],["p","柜台的人问要不要换台新的。她抱着那台旧相机，说等自己当了摄影师，第一笔工资要给我拍一张肖像。"],
      ["h", "两张课桌"], ["p", "第一间教室是借来的。椅子脚有点晃，我拿旧日历垫住，孩子们来时谁也没发现。下个月要是还能招到一个班，就把窗边那张桌子换了。"],
    ], "blog");
    body.append(node("p", "小萍总要等最后一点火光灭了，才肯许愿。", "ru-margin-note"));
  } else return false;
  return true;
}
