"use strict";

const familyOutingPhoto = "assets/feng-ping-photos-v2/family-outing.webp";
const familyTvPhoto = "assets/feng-ping-photos-v2/family-watching-qianfu-score.webp";

const pingAlbums = {
  "ping-family": {
    title: "家", question: "我的生日", format: "八位年月日",
    accepts: value => blogDateMatches(value, "20070518"), show: blogFamilyAlbum,
  },
  "ping-brother": {
    title: "哥哥", question: "他是",
    accepts: value => blogAnswer(value) === "笨笨熊", show: blogBrotherAlbum,
  },
  "ping-hidden": {
    title: "隐藏相册一", hidden: true, question: "我的理想",
    accepts: value => /^(?:成为|当|做)?(?:一名|一个)?摄影师$/u.test(blogAnswer(value)), show: blogHiddenAlbum,
  },
  "ping-letters": {
    title: "隐藏相册二", hidden: true, question: "那个日子", format: "八位年月日",
    accepts: value => readSources.has("archive/hospital-slip") && blogDateMatches(value, openingFacts.accidentDate),
    show: blogLettersAlbum,
  },
};
const pingPrivatePages = {
  "ping-diary": {
    title: "我的日志", action: "阅读日记", question: "我最爱的歌", format: "歌名",
    accepts: value => blogAnswer(value) === "深海", show: blogDiaryEntries,
  },
  ...pingAlbums,
};

function blogRoute(id) {
  if (id?.startsWith("ping-")) return "blog/fengping?tab=" + id.slice(5);
  return id ? "blog/" + id : "blog";
}

function blogTabId(owner, params) {
  const id = owner === "fengping" && params.has("tab") ? "ping-" + params.get("tab") : owner;
  if (id === "ping-diary" && !openingProgress.pingMelodyPlayed) return "fengping";
  return Object.hasOwn(webSites.blog.pages, id) ? id : owner;
}

function installOpeningBlog(sites) {
  const blog = sites.blog;
  blog.searchable = false;
  blog.title = "博客";
  blog.navigation = [];
  const pingTitle = "小萍-时光盒子";
  const pages = {
    fengping: [pingTitle, ""],
    "ping-public": ["公开相册", pingTitle],
    "ping-board": ["留言板", pingTitle],
    fengru: ["冯如的生活手记", "冯如的个人空间"],
    ...Object.fromEntries(Object.entries(pingPrivatePages).map(([id, page]) =>
      [id, [page.title, Object.hasOwn(pingAlbums, id) ? pingTitle + " · 私人相册" : pingTitle]])),
  };
  for (const [id, [title, byline]] of Object.entries(pages)) {
    blog.pages[id] = {title, byline, indexed: false, blocks: []};
  }
}

function ruCalendar() {
  const calendar = node("section", "", "ru-calendar");
  calendar.setAttribute("aria-label", "二〇二三年五月，十八日画着红圈");
  calendar.append(node("div", "二〇二三年　五月", "ru-month"));
  const grid = node("div", "", "ru-dates");
  grid.setAttribute("aria-hidden", "true");
  for (const day of "日一二三四五六") grid.append(node("small", day));
  grid.append(node("span")); // 2023 年 5 月 1 日是周一。
  for (let day = 1; day <= 31; day++) {
    const date = node("span", String(day));
    date.dataset.day = day;
    grid.append(date);
  }
  calendar.append(grid);
  return calendar;
}

function blogProfile(isRu) {
  const profile = node("aside", "", "space-profile");
  const name = isRu ? "冯如" : "小萍";
  profile.setAttribute("aria-label", "空间主人资料");
  const portrait = node("img", "", "space-avatar");
  portrait.src = isRu ? "assets/portraits/feng-ru.webp" : "assets/feng-ping-photos-v2/avatar-cat.webp";
  portrait.alt = "";
  const card = node("section", "", "space-panel space-profile-card");
  const identity = node("div", "", "space-identity");
  identity.append(portrait, node("strong", name), node("span", "空间主人"));
  card.append(node("h2", "个人档案", "space-panel-title"), identity);
  profile.append(card);
  if (isRu) profile.append(ruCalendar());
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
  if (isRu) frame.classList.add("ru-space", "ru-day");
  else if (openingProgress.pingMelodyPlayed) frame.classList.add("ping-sunset");
  const bar = node("div", "", "space-platform");
  const brand = link(site.title, "blog/" + home, "space-brand");
  bar.append(brand, node("span", "访客浏览", "space-visitor"));
  const shell = node("div", "", "space-shell");
  const cover = node("header", "", "space-cover");
  if (isRu) cover.append(node("div", "", "ru-hall"));
  const spaceTitle = node(isHome ? "h1" : "p", site.pages[home].title, "space-name");
  cover.append(spaceTitle);
  if (site.pages[home].byline) cover.append(node("p", site.pages[home].byline, "space-byline"));

  const nav = node("nav", "", "space-tabs");
  nav.setAttribute("aria-label", "个人空间导航");
  const article = node("article", "", "space-panel space-article v3-article");
  const sectionTitle = isHome ? (isRu ? "我的日志" : "我的相册") : title;
  const heading = node(isHome ? "h2" : "h1", sectionTitle, "space-panel-title");
  heading.tabIndex = -1;
  spaceTitle.tabIndex = -1;
  const tabs = isRu ? [] : [
    ["相册", home], ["日志", "ping-diary"], ["留言板", "ping-board"],
  ];
  let lockedDiary;
  for (const [label, target] of tabs) {
    const tab = link(label, blogRoute(target), "space-tab");
    if (target === "ping-diary" && !openingProgress.pingMelodyPlayed) {
      lockedDiary = tab;
      nav.setAttribute("aria-live", "polite");
      continue;
    }
    if (target === id) tab.setAttribute("aria-current", "page");
    else if (target === "fengping" && (id === "ping-public" || Object.hasOwn(pingAlbums, id))) {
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
  const profile = blogProfile(isRu);
  if (isRu) {
    article.append(renderFengRuBirthday(body, false, () => {
      frame.classList.replace("ru-day", "ru-empty");
      profile.querySelector(".ru-calendar").setAttribute("aria-label", "二〇二三年五月，每一天都是十八日");
      for (const day of profile.querySelectorAll("[data-day]")) day.textContent = "18";
    }));
  }
  const columns = node("div", "", "space-columns");
  columns.append(profile, article);
  if (id === "fengping") {
    columns.classList.add("ping-home");
    columns.append(buildBlogPiano(() => {
      if (openingProgress.pingMelodyPlayed) return;
      openingProgress.pingMelodyPlayed = true;
      frame.classList.add("ping-sunset");
      save();
      lockedDiary.classList.add("diary-revealed");
      nav.lastElementChild.before(lockedDiary);
      const toolbar = document.querySelector(".browser-chrome");
      if (nav.getBoundingClientRect().top < (toolbar?.getBoundingClientRect().bottom ?? 0)) {
        const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
        nav.scrollIntoView({block: "center", behavior: reduced ? "instant" : "smooth"});
      }
    }));
  }
  shell.append(cover);
  if (tabs.length) shell.append(nav);
  shell.append(columns);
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

function blogTime(label, timestamp) {
  const time = node("time", label + " " + timestamp, "blog-time");
  time.dateTime = timestamp.replace(" ", "T");
  return time;
}

function blogPhoto(body, file, caption, uploaded) {
  const figure = node("figure", "", "blog-print");
  const img = node("img");
  img.src = file;
  img.alt = "";
  img.decoding = "async";
  figure.append(img);
  if (caption || uploaded) {
    const legend = node("figcaption", caption);
    if (uploaded) legend.append(blogTime("上传于", uploaded));
    figure.append(legend);
  }
  body.append(figure);
  return figure;
}

function blogAlbums(body) {
  const pictures = node("nav", "", "blog-shelf");
  pictures.setAttribute("aria-label", "冯萍的相册");
  for (const [id, album] of Object.entries(pingAlbums)) {
    if (album.hidden && !openingProgress["ping-diary"]) continue;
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
  cover.src = albumPhotoDirectory + publicAlbumPhotos.find(photo => photo.cover).file;
  publicAlbum.prepend(cover);
  pictures.prepend(publicAlbum);
  body.append(node("p", "记录生活。"), pictures);
}

const pingDiaryEntries = [
  {
    title: "你好，这是我的第一篇日志！", published: "2017-05-18 20:36",
    paragraphs: [
      "我妈总把日记写到博客上，今天我也弄了一个，不过，是我的名字～这是专属于我的个人天地。",
      "想到以后有很多很多想说的都可以放在这里 我就非常开心。",
    ],
  },
  {
    title: "我手指头有这么大吗", published: "2018-06-02 18:51",
    paragraphs: [
      "借妈妈的手机下楼拍花，拍了十一张，十张都有我的手指头。",
      "哥哥说那就把第十一张洗出来呀。",
      "第十一张是我哥的大头，他非要凑过来看我拍好了没有！！！",
    ],
  },
  {
    title: "毕业啦", published: "2019-06-28 19:23",
    paragraphs: [
      "今天拍毕业照，我站第二排，小芸站我旁边。拍到第三遍的时候她偷偷勾住了我的小拇指。",
      "好羡慕那个拍照的叔叔，他可以让我们全班都听他的话，连班主任也是！",
      "不知道洗出来能不能看见我俩的手。",
    ],
  },
  {
    title: "十三岁", published: "2020-05-18 21:06",
    paragraphs: [
      "我有自己的相机了！！！！！！",
      "就是妈妈以前带我们出去玩用的那台。电池盖老是弹开，哥哥给我贴了块创可贴，上面还有两只小鸭子。",
      "今天拍了好多好多照片，妈妈说再拍下去她就要被我拍老了。",
    ],
  },
  {
    title: "两个太阳", published: "2021-08-14 19:39",
    paragraphs: [
      "蹲在楼下等了半天，太阳总算掉进那面小镜子里了。",
      "刚拍完，车主下楼来取车，说他在楼上看了我好久，以为我在撬他的锁……",
    ],
  },
  {
    title: "加了个密码", published: "2021-11-07 16:12",
    paragraphs: [
      "今天才知道，我妈每次夸我照片拍得好，下一步就是转到亲戚群里。",
      "尤其是我小时候的照片。",
      "有几本相册我锁起来了。大姨要是再问，就说我也打不开。",
    ],
  },
  {
    title: "多摆的一副碗筷", published: "2022-08-13 19:42",
    paragraphs: [
      "妈妈说只有我们三个吃饭，我还是拿了四双筷子。果然菜刚上桌，林叔叔就提着一袋梨进来了。哥哥随手往边上挪了挪，给他腾出那个经常坐的位置。",
    ],
  },
  {
    title: "差一点", published: "2022-10-23 16:45",
    paragraphs: [
      "昨天接力赛，妈妈说她拍到了我俩交棒的那一刻。",
      "我放大一看，哥哥的手离棒子还差那么一点点。光看这张，根本猜不到他接住了没有。",
      "我挑了半天，还是最喜欢这张。",
    ],
  },
  {
    title: "那件蓝外套", published: "2023-03-12 16:27",
    paragraphs: [
      "还是最喜欢这件浅蓝的。林叔叔记得我的尺码，哥哥的却买大了一号。我问他是不是更喜欢我一点，他装作没听见。",
    ],
  },
  {
    title: "试机", published: "2023-05-20 20:53",
    paragraphs: [
      "和妈妈逛了半天二手店，最后还是买了进门试的第一台。老板问我要不要把试拍的照片删掉，我说千万别。",
      "第一张是妈妈在柜台边上跟他砍价，手里比了个二。",
      "她以为我在拍镜头盖，笑得可好看了。",
    ],
  },
  {
    title: "只有我觉得好笑", published: "2023-09-23 22:08",
    hiddenAlbum: true,
    paragraphs: [
      "我给林叔叔看照片。他说他工作的时候不许拍。什么嘛，明明就是像教导主任才好笑。我舍不得从相机里删掉。",
    ],
  },
  {
    title: "给我留个位置", published: "2023-10-15 20:16",
    paragraphs: [
      "小芸翻出小学毕业照发给我。我俩的手刚好被前排一个男生的大脑袋挡住了，白惦记这么多年。",
      "约好下周日回小学门口再拍一张。她负责把那个男生也叫上，我负责带三脚架。",
      "这回让他站后面。",
    ],
  },
];

function blogDiaryEntries(body) {
  for (const entry of pingDiaryEntries) {
    const post = node("section", "", "ping-diary-entry");
    post.append(node("h3", entry.title), blogTime("发表于", entry.published));
    for (const text of entry.paragraphs) post.append(node("p", text));
    if (entry.hiddenAlbum) post.append(link("已隐藏", blogRoute("ping-hidden")));
    body.append(post);
  }
}

function blogFamilyAlbum(body) {
  blogPhoto(body, familyOutingPhoto, "出发咯！", "2023-08-05 20:17");
  const tvPrint = blogPhoto(body, familyTvPhoto, "《潜伏》是我们一家人最爱看的剧。", "2023-08-19 22:41");
  enablePostPhotos(tvPrint, {allowZoom: true});
}

function blogBrotherAlbum(body) {
  body.append(
    blogTime("上传于", "2022-06-19 21:14"),
    node("p", "想念一个不存在的人是什么感觉呢？我问过哥哥这个问题。"),
    node("p", "我俩很小就没有了父亲，甚至，我没有见过他一面。"),
    node("p", "哥哥有一个远方的爸爸，常常寄来一些礼物，我很羡慕哥哥。"),
    node("p", "哪怕是片刻的温暖，也比虚无缥缈的想象更好吧，"),
    node("p", "想到这里，我有点难过，却不知道该对谁说起。")
  );
  renderBirthdayPhoto(body, {frontCaption: "七岁生日，哥哥答应带我去看海。"});
  body.append(
    node("p", "还好有妈妈，陪我们过生日，记录我们的成长，我很爱她，但偶尔也会觉得她太辛苦了，我有点怪爸爸，但好笑的是我从来没见过他。"),
    node("p", "如果可以实现一个愿望，我希望我的妈妈永远幸福、快乐，能永远陪着我。")
  );
}

function blogHiddenAlbum(body) {
  body.append(node("h3", "加班狂"), blogTime("上传于", "2023-09-23 20:46"),
    node("p", "林叔叔又在加班了，如果认真读书以后每天都要像林叔叔这么忙，或许贪玩才是正经事。"),
    node("p", "叔叔工作的时候严肃得像我们教导主任哈哈哈。"));
  blogPhoto(body, albumPhotoDirectory + "lin-bolan-briefcase-preview.jpg", "客厅 · 相机原片");
  const crop = node("details", "", "blog-enlargement");
  crop.addEventListener("toggle", () => {
    if (crop.open) CaseDesk.collect("project", "客厅 · 原片桌角", "如初教育　RC-23-017", blogRoute("ping-hidden"));
  });
  crop.append(node("summary", "放大原片"));
  blogPhoto(crop, albumPhotoDirectory + "lin-bolan-briefcase.jpg", "红章印着「如初教育」，章上方的项目编号是 RC-23-017。");
  body.append(crop, familyPhotoGallery("album"), link("翻开隐藏相册二", blogRoute("ping-letters")));
}

function blogLettersAlbum(body) {
  body.append(node("h3", "（草稿）"), blogTime("最后保存于", "2024-05-17 23:52"),
    node("p", "我时常觉得很孤独，家里很冷清，哥哥和妈妈都很忙，林叔叔也不常来了。"),
    node("h3", "照片"));
  const album = albumPhotoDirectory + "private/";
  blogPhoto(body, album + "feng-ping-bedroom.jpg?v=3", "闹钟又响了。", "2023-11-02 06:30");
  blogPhoto(body, album + "workbook-and-prints.jpg", "", "2023-12-17 02:13");
  blogPhoto(body, album + "bedside-alarm.jpg", "", "2024-03-06 06:30");
  blogPhoto(body, album + "blue-jacket-sleeve.jpg", "", "2024-05-17 23:48");
  blogPhoto(body, album + "feng-ru-mirror-flash.jpg?v=2", "我是冯萍", "2024-05-18 00:00");
}

function renderPingPrivatePage(body, id) {
  const page = pingPrivatePages[id];
  if (page.hidden && !openingProgress["ping-diary"]) {
    body.append(node("p", "该页暂不可见。"));
    return;
  }
  if (id === "ping-letters" && !openingProgress["ping-hidden"]) {
    body.append(node("p", "该页暂不可见。"), link("查看隐藏相册一", blogRoute("ping-hidden")));
  } else if (!openingProgress[id]) {
    blogQuestion(body, page.question, page.format, page.action || "打开相册", value => {
      if (!page.accepts(value)) return "错误";
      openingProgress[id] = true;
      save();
      render(true);
    });
  } else page.show(body);
  if (Object.hasOwn(pingAlbums, id)) body.append(link("返回相册", blogRoute("fengping")));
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
          if (!correct) return "错误";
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
    ["2017-05-18", "笨笨熊", "沙发！妹妹你可真挺时髦的吧。"],
    ["2017-05-19", "酷酷芸妹", "板凳板凳！留下我的小脚印，记得回踩哦～ O(∩_∩)O"],
    ["2017-05-19", "小萍", "你倒是告诉我你的秘密到底是神么哇！！！我在你空间门口答了半天题了"],
    ["2020-05-26", "酷酷芸妹", "迟到啦，迟到啦，亲爱的萍妹十三岁生日快乐！\n好想念和你聚会的日子，我们的下一次是什么时候哇！"],
    ["2020-05-27", "石头姐", "暑假暑假！！！等疫情结束，我们还去上次那家拍大头贴吧，我这回一定把眼睛睁大！"],
    ["2020-09-26", "狗屎运先人", "某些人不是说要请我喝秋天的第一杯奶茶吗？"],
    ["2020-09-26", "笨笨熊", "厨房，保温杯里的枸杞是你小子给我放的吗？"],
    ["2020-09-26", "小萍", "是咱妈放的，我哪有那么好心！"],
    ["2021-08-15", "一颗鱼丸", "回踩～你拍的那个山景和落日能不能发我原图，我当头像呀？"],
    ["2021-08-15", "小萍", "可以呀，想要哪一个？"],
    ["2021-08-15", "一颗鱼丸", "小孩子才做选择，我全都要！正好跟我同桌一人一个嘿嘿"],
    ["2023-06-04", "不吃香菜-上岸清北", "窗台上那只猫是你家的吗？昨天跟了我一路，跟到小卖部就不走了。"],
    ["2023-06-04", "小萍", "不是我家的，她谁都跟，想着蹭一口吃的呗。"],
    ["2023-06-04", "不吃香菜-上岸清北", "懂了，咱俩是它的饭搭子。"],
    ["2026-05-18", "笨笨熊", "你的生日又到了，不知你在那边可好啊，很想念你。"],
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
  body.append(link("翻开「家」", blogRoute("ping-family")));
}

function fengRuPrivateDiary(body) {
  // 只取旧日记中的手记与夹页。旧版的反字地址、账号拼法和站外链接不进入博客。
  const pages = ["waiting", "school", "photo", "bolan", "talisman"].map(id => {
    const {title, blocks} = WebEvidenceSites.diary.pages[id];
    const entries = blocks.filter(([type]) =>
      ["p", "quote", "diary-photo", "scene"].includes(type) || (id === "photo" && type === "diary-note"));
    return {id, title, blocks: entries};
  });
  pages.push(
    {id: "winter", title: "冬至 · 多的一副筷子", blocks: [
      ["p", "林海又从海外寄了卡片。照片上人人跟前都有一碗汤。我也给小萍盛了一碗，放在她那个位置。小一收桌子的时候，我说先放着。等他睡了，我一个人把冷汤喝掉。"],
    ]},
    {id: "sleeve", title: "三月 · 衣袖", blocks: [
      ["p", "今天想起小一上学那会儿，一听见楼道里有人用钥匙就去开门。林海大概从来没听见过，一扇门开了又关是什么声音。我把那张全家福翻过去了。"],
      ["p", "小萍那件蓝外套洗得发白，右边袖子沾了墨。我想问她怎么弄的，低头才发现笔在我右手里。"],
    ]},
    {id: "message", title: "夜里 · 已经发出的消息", blocks: [
      ["p", "早上小一回了一句「我没忘」。我往上翻，昨晚两点发出去的是「笨笨熊，你还欠我一趟海」。我记得两点起来给小萍盖过被子。那句话是什么时候打的？我把手机扣在桌上，没舍得删。"],
    ]},
    {id: "may", title: "五月 · 备忘", blocks: [
      ["p", "替博览抄过一遍旧档口令。怕下次忘记字母的次序，照原样记在这里。"],
    ]},
  );

  const book = node("section", "", "ru-private-diary diary-book");
  const controls = node("nav", "", "diary-controls");
  controls.setAttribute("aria-label", "日记翻页");
  const title = node("h3", "锁起来的几页");
  title.tabIndex = -1;
  const previous = button("上一页");
  previous.className = "diary-prev";
  const next = button("下一页");
  next.className = "diary-next";
  controls.append(previous, title, next);
  const stack = node("div", "", "diary-stack");
  stack.setAttribute("aria-live", "polite");
  book.append(controls, stack);
  body.append(book);

  let index = Math.max(0, pages.findIndex(page => page.id === openingProgress.fengRuDiaryPage));
  function showPage(direction) {
    const page = pages[index];
    book.dataset.recordId = page.id;
    const {leaf, writing} = diaryLeaf(page.title, page.blocks, index + 1, pages.length);
    // 冯如的原稿没有扫描件里的画面说明。
    writing.querySelectorAll("figcaption").forEach(caption => caption.remove());
    enablePostPhotos(writing, {allowZoom: true});
    if (page.id === "may") {
      const margin = node("details", "", "ru-diary-margin");
      margin.append(node("summary", "页角的铅笔字"), node("code", openingArchivePassword()));
      writing.append(margin);
    }
    stack.replaceChildren(leaf);
    previous.disabled = index === 0;
    next.disabled = index === pages.length - 1;
    if (!direction) return;
    openingProgress.fengRuDiaryPage = page.id;
    save();
    book.scrollIntoView({block: "start", behavior: "instant"});
    if (leaf.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finishDiaryTurn(leaf, direction);
    }
  }
  previous.addEventListener("click", () => { index--; showPage("backward"); });
  next.addEventListener("click", () => { index++; showPage("forward"); });
  showPage();
  return {book, title};
}

function renderFengRuBirthday(body, replay = false, onAllOut) {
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
  scene.setAttribute("aria-label", "生日蜡烛");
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
    onAllOut?.();
    zoom.hidden = true;
    footer.classList.remove("enlarged");
    // 直接在最后一次点击里起播，避免等照片淡出后浏览器拦截播放。
    if (!replay) playCaseBackgroundMusic("deng-zhe-ni-hui-lai.m4a");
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
    status.textContent = "锁起来的几页已打开。";
    if (replay) return;
    const diary = body.cloneNode(false);
    footer.append(diary);
    const {book, title} = fengRuPrivateDiary(diary);
    if (justSolved && scene.getBoundingClientRect().top < innerHeight) {
      title.focus({preventScroll: true});
      book.scrollIntoView({block: "start", behavior: "instant"});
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
  if (id === "fengping") blogAlbums(body);
  else if (id === "ping-public") {
    renderPhotoGallery(body, publicAlbumPhotos);
    body.append(link("返回相册", blogRoute("fengping")));
  }
  else if (id === "ping-board") blogBoard(body);
  else if (Object.hasOwn(pingPrivatePages, id)) renderPingPrivatePage(body, id);
  else if (id === "fengru") {
    const posts = [
      ["下班晚了", "林海走了以后，小一还是爱在放学的人堆里找他。我告诉他，想就想，没什么不好意思的。今天我下班晚，博览替我去接，带他绕了远路去吃馄饨。到家时小一把打包的那碗捂得热热的，说是留给妹妹的。"],
      ["相机", "柜台的人问要不要换台新的。她抱着那台旧相机，说等自己当了摄影师，第一笔工资要给我拍一张肖像。"],
      ["两张课桌", "第一间教室是借来的。椅子脚有点晃，我拿旧日历垫住，孩子们来时谁也没发现。下个月要是还能招到一个班，就把窗边那张桌子换了。"],
    ];
    posts.forEach(([heading, text], i) => {
      const post = node("section", "", "ru-post");
      const print = node("div", "", "ru-print");
      print.style.backgroundPositionX = (i * 50) + "%";
      post.append(print, node("h3", heading), node("p", text));
      body.append(post);
    });
    body.append(node("p", "小萍总要等最后一点火光灭了，才肯许愿。", "ru-margin-note"));
  } else return false;
  return true;
}
