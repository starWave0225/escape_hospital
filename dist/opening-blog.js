"use strict";

const pingShelf = {
  "ping-family": {title: "家", question: "我的生日", format: "八位年月日", clue: "留言板上的同学和哥哥都给我过过生日。"},
  "ping-diary": {title: "日记", question: "我最爱的歌", format: "歌名", clue: "我把记谱的那张纸塞进了「家」。"},
  "ping-brother": {title: "问哥哥", question: "他的昵称", format: "家里的叫法", clue: "他给我留生日祝福的时候，一直用这个名字。"},
  "ping-hidden": {title: "已隐藏", question: "我的理想", format: "职业", clue: "上回生日大家问我长大想做什么，我在留言板回过。"},
};

function installOpeningBlog(sites) {
  const blog = sites.blog;
  blog.searchable = false;
  blog.title = "京海博客";
  blog.navigation = [];
  const pages = {
    fengping: ["小萍的时光盒子", "冯萍的个人空间"],
    "ping-board": ["留言板", "小萍的时光盒子"],
    fengru: ["冯如的生活手记", "冯如的个人空间"],
    ...Object.fromEntries(Object.entries(pingShelf).map(([id, album]) => [id, [album.title, "小萍的时光盒子 · 私人相册"]])),
  };
  for (const [id, [title, byline]] of Object.entries(pages)) {
    blog.pages[id] = {title, byline, indexed: false, blocks: []};
  }
}

function buildPersonalBlogCover(owner, heading, byline) {
  const cover = node("header", "", "blog-cover");
  const title = node("div", "", "blog-cover-title");
  title.append(heading);
  if (owner === "ping") title.append(node("p", byline, "v3-byline"));
  const prints = node("div", "", "blog-cover-prints");
  const files = owner === "ping"
    ? [albumPhotoDirectory + "school-tree.jpg", albumPhotoDirectory + "windowsill-cat.jpg"]
    : ["assets/diary/window-teacup.webp"];
  for (const file of files) {
    const print = node("span", "", "blog-cover-print");
    const image = node("img");
    image.alt = "";
    image.src = file;
    print.append(image);
    prints.append(print);
  }
  cover.append(title, prints);
  return cover;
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
  input.placeholder = hint;
  field.append(input);
  const feedback = node("p", "", "feedback");
  feedback.setAttribute("role", "status");
  form.append(field, button(action, "submit"), feedback);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const message = onAnswer(input.value);
    if (message) {
      feedback.textContent = message;
      input.focus();
      input.select();
    }
  });
  body.append(form);
}

function blogPhoto(body, file, alt, caption) {
  const figure = node("figure", "", "blog-print");
  const img = node("img");
  img.src = file;
  img.alt = alt;
  img.decoding = "async";
  figure.append(img, node("figcaption", caption));
  body.append(figure);
}

function blogHome(body) {
  const pictures = node("nav", "", "blog-shelf");
  pictures.setAttribute("aria-label", "冯萍的四本相册");
  for (const [id, album] of Object.entries(pingShelf)) {
    const anchor = link(album.title, "blog/" + id, "blog-shelf-item");
    anchor.append(node("small", openingProgress[id] ? "已打开" : "访问问题 · " + album.question));
    pictures.append(anchor);
  }
  body.append(node("p", "我把拍下来的东西存在这里。点开一本，记得答封面上的问题。"),
    node("p", "最后一篇公开日志　2023 年 9 月", "record-origin"), pictures,
    link("留言板", "blog/ping-board"));
}

function blogDiaryEntries(body) {
  renderWebBlocks(body, [
    ["h", "第一篇！"], ["p", "我妈总把日记写到博客上，今天我也弄了一个。她过来看，笑我连网址都抄她的，只把最后那个名字改成了我自己的拼音。好吧，等攒够十篇，我就比她勤快。"],
    ["h", "多摆的一副碗筷"], ["p", "妈妈说只有我们三个吃饭，我还是拿了四双筷子。果然菜刚上桌，林叔叔就提着一袋梨进来了。哥哥随手往边上挪了挪，给他腾出那个经常坐的位置。"],
    ["h", "只有我觉得好笑"], ["p", "我给林叔叔看照片。他说他工作的时候不许拍。什么嘛，明明就是像教导主任才好笑。我舍不得从相机里删掉。"],
  ], "blog");
}

function blogFamilyAlbum(body) {
  blogPhoto(body, "assets/forum-ferry.webp", "一家人出游时冯萍拍下的渡口",
    "回程的渡口。妈妈翻包找船票，林叔叔数我们四个人的票根，我只顾着拍船。");
  blogPhoto(body, albumPhotoDirectory + "lin-yi-on-sofa.jpg", "追剧时先在沙发上睡着的哥哥",
    "我们三个挤在沙发上看《潜伏》。片尾还没放完，哥哥就睡着了。妈妈每次都等我把这段听完才关电视。");
  const scrap = node("figure", "", "blog-score");
  scrap.append(node("figcaption", "夹在相纸背后的练习纸 · 副歌"),
    node("p", "5̣ ｜ 1　5̣　1 2 ｜ 3 …", "blog-music-notes"),
    node("p", "后半行被胶带粘走了。页边用圆珠笔写着「看最后一集，片尾字幕有曲名」。"));
  body.append(scrap, tabLink("找那天的电视节目单", "radio/credits"));
}

function blogHiddenAlbum(body) {
  body.append(node("h3", "2023 年 9 月 · 加班到一半"),
    node("p", "林叔叔又在加班，严肃得像我们教导主任哈哈哈。发出去十分钟，他就过来让我删。我改成了只有自己可以看，谁也没骗。"));
  blogPhoto(body, albumPhotoDirectory + "lin-bolan-briefcase-preview.jpg", "写字桌边的林叔叔和公文包", "客厅 · 相机原片");
  const crop = node("details", "", "blog-enlargement");
  crop.append(node("summary", "放大原片，查看桌角"));
  blogPhoto(crop, albumPhotoDirectory + "lin-bolan-briefcase.jpg", "公文包下面露出一角带红章的文件",
    "红章印着「如初教育」，章上方的项目编号是 RC-23-017。");
  body.append(crop, node("h3", "后补的夹页"));
  if (!openingProgress.blogLetters) {
    blogQuestion(body, "那个日子", "八位年月日", "打开夹页", value => {
      if (!readSources.has("archive/hospital-slip") || !blogDateMatches(value, openingFacts.accidentDate)) {
        return "夹页仍然封着。折角上写着「要照着医院那张登记联填」。";
      }
      openingProgress.blogLetters = true;
      save();
      render(true);
    });
    return;
  }
  renderWebBlocks(body, [
    ["h", "给哥哥（草稿）"],
    ["p", "笨笨熊，今天我把信放到信封里，又拆了。你在外面总要搬宿舍，万一寄丢了呢。等你回来，我念给你听。"],
    ["h", "给林一（草稿）"],
    ["p", "林一，我买多了一件外套。到了家才想起来她已经有一件一样的。我把小票放在门口，回头再说。"],
  ], "blog");
  blogPhoto(body, albumPhotoDirectory + "private/blue-jacket-selfie-v2.jpg",
    "一个穿浅蓝色外套的成年人在镜子前举着相机", "后来上传的自拍 · 没有写说明");
}

function blogAlbum(body, id) {
  const album = pingShelf[id];
  if (!openingProgress[id]) {
    const expected = {"ping-family": "20070518", "ping-diary": "深海", "ping-brother": "笨笨熊", "ping-hidden": "摄影师"}[id];
    blogQuestion(body, album.question, album.format, "打开相册", value => {
      const answer = blogAnswer(value);
      const matches = id === "ping-family" ? blogDateMatches(value, expected)
        : id === "ping-hidden" ? /^(?:成为|当|做)?(?:一名|一个)?摄影师$/u.test(answer) : answer === expected;
      if (!matches) return album.clue;
      openingProgress[id] = true;
      save();
      render(true);
    });
  } else if (id === "ping-family") blogFamilyAlbum(body);
  else if (id === "ping-diary") blogDiaryEntries(body);
  else if (id === "ping-brother") {
    body.append(node("p", "哥哥还有一个远方的父亲，但我没有。我问他，想一个很远的人是什么感觉？他从相册里抽出我七岁那年的照片，敲敲背面，说他还欠我一个很远的地方。"));
    renderBirthdayPhoto(body, "那年妈妈只顾切蛋糕，这是唯一一张哥哥和我都没闭眼的。");
  } else blogHiddenAlbum(body);
  body.append(link("回到小萍的空间", "blog/fengping"), link("去留言板", "blog/ping-board"));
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
  if (openingProgress.blogClassmate) body.append(node("blockquote", "小萍　原来你认识他。笨笨熊就是我哥呀。那本「问哥哥」，我拿他的外号当了密码。"),
    link("翻开「问哥哥」", "blog/ping-brother"));
  if (openingProgress.blogEmployee) body.append(node("blockquote", "小萍　那你帮我把话带给林叔叔行吗？妈妈以前让我把他贴在文件袋上的账号拍下来，照片还在。"),
    node("p", "林氏集团 · 管理员账号　" + openingFacts.adminUser, "blog-sticker"), tabLink("林氏集团管理员入口", "company/admin"));
}

function blogBoard(body) {
  renderCaseMessages(body, [
    ["2022-05-26", "同桌小芸", "迟了八天才来，十五岁生日快乐！下回拍班级照，别光顾着给别人拍，你也得站进来。"],
    ["2022-05-26", "小萍", "等我以后成了摄影师，你要合照优先找我。"],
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
  body.append(link("回到小萍的空间", "blog/fengping"));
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
    node("p", "五月，替博览抄过一遍旧档口令。怕下次把横线落了，照原样记在这里：" + openingArchivePassword()));
  entries.append(margin);
  body.append(entries);
  return title;
}

function renderFengRuWindowsill(body) {
  const size = 3;
  // Wick locations in birthday-windowsill.webp, measured as percentages, back row first.
  const wicks = [
    [61.24, 20.5], [67.20, 20.4], [72.67, 20.7],
    [60.97, 32.2], [67.43, 32.4], [73.30, 32.3],
    [61.32, 44.8], [67.49, 45.2], [73.56, 44.8],
  ];
  const lit = openingProgress.fengRuCandleGrid ?? Array(wicks.length).fill(true);
  const footer = node("footer", "", "ru-candles");
  const scene = node("div", "", "ru-windowsill");
  scene.setAttribute("role", "group");
  scene.setAttribute("aria-label", "窗台上的蜡烛，按从后到前、从左到右排列");
  const status = node("span", "", "ru-candle-status");
  status.setAttribute("role", "status");
  footer.append(scene, status);

  const candles = wicks.map(([x, y], index) => {
    const candle = button("");
    candle.className = "ru-candle";
    candle.setAttribute("aria-label", "第 " + (index + 1) + " 支蜡烛");
    candle.style.left = x + "%";
    candle.style.top = y + "%";
    candle.addEventListener("click", () => {
      const row = Math.floor(index / size);
      const column = index % size;
      for (let next = 0; next < lit.length; next++) {
        const distance = Math.abs(Math.floor(next / size) - row) + Math.abs(next % size - column);
        if (distance <= 1) lit[next] = !lit[next];
      }
      openingProgress.fengRuCandleGrid = lit;
      save();
      const diary = update();
      if (diary) diary.focus();
    });
    scene.append(candle);
    return candle;
  });
  function update() {
    const remaining = lit.filter(Boolean).length;
    candles.forEach((candle, index) => {
      candle.setAttribute("aria-pressed", String(lit[index]));
      candle.disabled = remaining === 0;
    });
    status.textContent = remaining ? "亮着 " + remaining + " 支" : "蜡烛都熄了。";
    if (remaining === 0) return fengRuPrivateDiary(body);
  }
  update();
  return footer;
}

function renderOpeningBlog(body, id) {
  if (id === "fengping") blogHome(body);
  else if (id === "ping-board") blogBoard(body);
  else if (Object.hasOwn(pingShelf, id)) blogAlbum(body, id);
  else if (id === "fengru") {
    renderWebBlocks(body, [
      ["h", "下班晚了"], ["p", "林海走了以后，小一还是爱在放学的人堆里找他。我告诉他，想就想，没什么不好意思的。今天我下班晚，博览替我去接，带他绕了远路去吃馄饨。到家时小一把打包的那碗捂得热热的，说是留给妹妹的。"],
      ["h", "两张课桌"], ["p", "第一间教室是借来的。椅子脚有点晃，我拿旧日历垫住，孩子们来时谁也没发现。下个月要是还能招到一个班，就把窗边那张桌子换了。"],
    ], "blog");
    body.append(node("p", "小萍总要等最后一点火光灭了，才肯许愿。", "ru-margin-note"));
  } else return false;
  return true;
}
