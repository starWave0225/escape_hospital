"use strict";

const sourceNotes = {
  identity: {
    title: "删帖备忘 · 我在替谁找人？",
    prompt: "给这段求救原文留一句来源说明。",
    sources: [["林一的公开履历", "career/lin-yi"], ["校友活动旧图集", "press/lin-family"]],
    options: [
      ["林一是这名夜班护士的本名。", "原帖里的人在向外求救。再看发帖账号从前写的值班琐事，两个人说的是同一种生活吗？"],
      ["海岬大学的林一是林海的长子，有人借夜班账号以他的名字求救。", ""],
      ["集团出资办过校友活动，所以表叔一定值得信任。", "图注可以认人。接到求助后表叔会做什么，还要向别处核实。"],
    ],
    saved: "旧图集里的长子和履历里的毕业生对上了。想找他熟悉的人，可以查母亲的旧节目。想知道集团会怎样处理求助，可以查家里上一次有人提出疑问时发生了什么。",
  },
  "press-reply": {
    title: "京海晚报 · 跟进这条线索",
    prompt: "6 月 23 日更新。林家司机老周看到求救帖，认出了自己三天前接回来的孩子。那天派车单上的回电单位，也是王多丽找过的国内业务办公室。老周请值班记者代为联络。编辑想先确认，四月给家属的文件出了什么问题。你会在来信中指出哪一处可以向原件查证的出入？",
    sources: [["曲医生的执业登记", "health-register/doctor-qu"], ["家属收到的照护介绍", "health-register/home-team"]],
    options: [
      ["两份材料足以认定王多丽的手术死因。", "这两份纸都没有记录手术经过。记者能找当事人问清的是哪两处署名或职务？"],
      ["执业登记和照护介绍都把曲医生列在同一个科室。", "请分别看执业登记的科室和介绍页上家属看到的职务。"],
      ["同一个名字，在院方登记为麻醉科，在家属介绍里却负责精神科会诊。", ""],
    ],
    saved: "值班记者回信｜我核过两处原件。关于你提到的求助帖，6 月 20 日接机的老周同意把他亲手写的行车摘记给寻找当事人的人看。我遮掉了车牌和电话。",
  },
  witness: {
    title: "201 · 给询问笔录加一条核对意见",
    prompt: "林一想知道，那晚究竟有谁可以替他作证。哪一句可以让陈念本人签字？",
    sources: [["陈念的询问笔录", "evidence/nurse-statement"], ["当夜的探视登记", "evidence/visitor-log"]],
    options: [
      ["陈念读过床边纸条，能证明是谁写的。", "陈念登记了访客，带上门后去了别的病房。纸条是林一后来提供的。"],
      ["登记写冯如，陈念看见她坐在床边。陈念离开后的事，需要另外的来源。", ""],
      ["登记簿记下了冯萍的名字和她说的每一句话。", "登记簿只填了访客、时间和床位。纸条上的称呼由林一提供。"],
    ],
    saved: "核对意见已随笔录保存。登记和护士的见闻证实了探视。林一能证明自己摸到过纸条，无法指认留下它的人。",
  },
};

const readingSources = new Set(Object.values(sourceNotes).flatMap(note => note.sources.map(([, route]) => route)));
readingSources.add("archive/hospital-slip");

const timingSources = ["evidence/consent", "evidence/pickup"];
for (const route of timingSources) readingSources.add(route);

function reportAttachment(label, finding, routes) {
  const attach = button(label);
  attach.addEventListener("click", () => {
    const draft = contactDrafts.report ?? "";
    const parts = [draft.trimEnd()];
    if (!draft.includes(finding)) parts.push(finding);
    const cited = evidenceLinks(draft);
    for (const route of routes) {
      if (cited.has(route)) continue;
      const [section, id] = route.split("/");
      parts.push(addressFor(section, id, new URLSearchParams()));
    }
    const result = parts.filter(Boolean).join("\n");
    if (result.length > 8000) {
      attach.textContent = "报告草稿已满，请先整理";
      return;
    }
    contactDrafts.report = result;
    knownContacts.add("contacts/report");
    renderContactDirectory();
    save();
    openTab("contacts/report");
  });
  return attach;
}

function renderTimeComparison(body) {
  const panel = node("section", "", "source-note");
  panel.append(node("h3", "E-0620 · 给两张单据对时"),
    node("p", "录音里有人让值班员先勾上「本人同意」。机场用落地时间，病区用首次写入时间，两处都是京海当地时间。"));
  body.append(panel);
  panel.append(tabLink("翻看同意书的首次写入时间", timingSources[0]), tabLink("翻看机场的实际落地记录", timingSources[1]));
  if (pingClues.has("timing")) {
    const finding = "同一交接号 E-0620 的现场同意比航班落地早了 90 分钟。";
    panel.append(node("p", finding));
    panel.append(reportAttachment("将对时结果和三份出处附入报告", finding, ["archive/transfer", ...timingSources]));
    return;
  }
  const form = node("form", "", "lookup-form");
  const label = node("label", "「本人同意」比航班落地早多少分钟？");
  const input = node("input");
  input.type = "number";
  input.required = true;
  input.id = label.htmlFor = "timeline-minutes";
  const feedback = node("p", "", "feedback");
  feedback.setAttribute("role", "status");
  form.append(label, input, button("对齐两张单据", "submit"), feedback);
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!timingSources.every(route => readSources.has(route))) feedback.textContent = "先翻看两处原件。若病区副本尚未开放，先把住院地点交给院外接应者。";
    else if (input.valueAsNumber !== 90) feedback.textContent = "两张单据同在 6 月 20 日。从首次勾选的时刻往后算，到航班真正落地为止。";
    else {
      pingClues.add("timing");
      save();
      render(true);
    }
  });
  panel.append(form);
}

function renderSourceNote(body, key) {
  const note = sourceNotes[key];
  const panel = node("section", "", "source-note");
  panel.append(node("h3", note.title));
  body.append(panel);
  if (pingClues.has(key)) {
    panel.append(node("p", note.saved, "web-reply"));
    if (key === "identity") panel.append(tabLink("沿冯如的访谈找家人", "press/feng-ru"),
      tabLink("查王多丽上一次问过什么", "press/duoli-inquiry"));
    if (key === "press-reply") {
      panel.append(node("p", "随车簿按发车顺序装订，客人都隐去了姓名。司机记得行李，护士的公开动态也提过那只箱子。"),
        tabLink("回看白茶bxh记得的行李", "profile"));
      for (const [stamp, luggage, note, hospitalRun] of [
        ["16:15", "两只纸箱 · 易碎贴", "西货站交仓，收件人清点了两箱玻璃样品。", false],
        ["19:10", "拉杆箱 · 大学挂牌", "京海机场接人。箱子上的海岬大学牌缠在推车把上，是我解下来的。从松桥路卸箱。乘客和箱子一起交给青山康宁的人，收条盖的「住院夜班」。", true],
        ["21:30", "黑色琴盒 · 演出证", "文化宫北门。乘客自己提走琴盒。", false],
      ]) {
        const trip = node("details", "", "driver-trip");
        trip.append(node("summary", stamp + "　" + luggage), node("blockquote", note));
        if (hospitalRun) {
          trip.open = pingClues.has("transfer-verified");
          renderPickupAddress(trip, "driver");
        }
        panel.append(trip);
      }
    }
    if (key === "witness") panel.append(tabLink("读林一留下的那张纸", "evidence/bedside-note"));
    return;
  }
  panel.append(node("p", note.prompt));
  const sources = node("ul");
  for (const [label, route] of note.sources) {
    const item = node("li");
    item.append(tabLink(label, route));
    if (readSources.has(route)) item.append(node("small", " 已翻阅"));
    sources.append(item);
  }
  const form = node("form", "", "source-note-form");
  const choices = node("fieldset");
  choices.append(node("legend", key === "identity" ? "我的备忘" : key === "witness" ? "核对意见" : "给记者的来信"));
  for (const [index, [answer]] of note.options.entries()) {
    const option = node("input");
    option.type = "radio";
    option.name = "finding";
    option.value = String(index);
    option.required = true;
    const label = node("label");
    label.append(option, document.createTextNode(answer));
    choices.append(label);
  }
  const feedback = node("p", "", "feedback");
  feedback.setAttribute("role", "status");
  form.append(choices, button(key === "press-reply" ? "寄给值班记者" : "记下这句话", "submit"), feedback);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const missing = note.sources.filter(([, route]) => !readSources.has(route));
    if (missing.length) {
      feedback.textContent = "还有原件待翻阅：" + missing.map(([name]) => name).join("、") + "。";
      return;
    }
    const correction = note.options[Number(new FormData(form).get("finding"))][1];
    if (correction) {
      feedback.textContent = correction;
      return;
    }
    pingClues.add(key);
    save();
    render(true);
  });
  panel.append(sources, form);
}

function renderBirthdayPhoto(body, frontCaption = "校友林一捐存。相纸的一角已经卷起。") {
  const figure = node("figure", "", "v3-inline-photo");
  const photo = node("img");
  const caption = node("figcaption");
  const flip = button("翻到照片背面");
  function show(back) {
    photo.src = back ? caseImages.birthdayBack : caseImages.birthday;
    photo.alt = back ? "生日照片背面的蓝色手写字" : "林一和妹妹守着生日蛋糕";
    caption.textContent = back ? "背注｜2014 年 5 月 18 日。小萍七岁生日，哥哥答应带我去看海。" : frontCaption;
    flip.textContent = back ? "翻回照片正面" : "翻到照片背面";
    flip.setAttribute("aria-pressed", String(back));
  }
  caption.setAttribute("aria-live", "polite");
  flip.addEventListener("click", () => show(flip.getAttribute("aria-pressed") !== "true"));
  show(false);
  figure.append(photo, caption, flip);
  body.append(figure);
}
