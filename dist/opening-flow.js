"use strict";

// Shared by the public records, family albums and the two verification calls.
const openingFacts = Object.freeze({
  yiBirthday: "20010316",
  slogan: "让每个孩子都有勇气发问",
  adminUser: "LB017",
  accidentDate: "20231019",
  medicalPass: "JH-CARE-0512",
});
const openingPhones = {
  nurse: {title: "白小菏 · 工作电话", phone: "63271846", summary: "京海医疗系统 · 精神科护理。", initial: "喂？我这会儿刚下班，请问哪位？"},
  liyi: {title: "林一", phone: "62910316", summary: "校友活动登记的联络号码。", unanswered: true},
  linchen: {title: "林晨", phone: "62650471", summary: "社区活动联络号码。", unanswered: true},
  xinyu: {title: "林心雨", phone: "62650829", summary: "社区活动联络号码。", unanswered: true},
  linhua: {title: "林画 · 活动联络", phone: "62651037", summary: "社区活动联络号码，现由海外办公室代接。", initial: "您好，这是林画留给活动组的号码。她的国内来电现在转到我这里。我是 Katty。"},
};

function installOpeningEntrances(sites) {
  sites.company.pages.admin = {title: "管理员登录", indexed: false, blocks: []};
  sites.company.pages.workspace = {title: "林博览的个人空间", indexed: false, blocks: []};
  sites.clinical.pages.login = {title: "医疗门户 · 查阅入口", indexed: false, blocks: []};
  sites.clinical.pages.operation = {
    title: "王多丽 · 四月手术登记", access: "clinical", indexed: false,
    blocks: [
      ["fields", [["患者", "王多丽"], ["登记单位", "惠民医院"], ["登记号", "HM-0418"], ["手术日期", "2026 年 4 月 18 日"], ["关联术前复核件", "QD-0418"]]],
      ["p", "病区在手术前收到一次来电。值班护士把通话记在术前复核件内，纸质原件另行归档。"],
      ["link", "返回门户查询", "clinical/login"],
    ],
  };
  sites.archive.pages["hospital-slip"] = {
    title: "急诊登记联 · 个人留存", indexed: false, blocks: [
      ["p", "纸边已经起毛，装订孔旁还留着拆过订书钉的痕迹。"],
      ["fields", [["姓名", "冯萍"], ["事由", "放学途中交通事故"], ["事发日期", openingFacts.accidentDate.replace(/(\d{4})(\d{2})(\d{2})/, "$1 年 $2 月 $3 日")]]],
      ["p", "背面只有一句铅笔字：到了医院，她的书包还在护士那里。"],
      ["link", "回到个人档案", "archive"],
    ],
  };
  sites.archive.pages[""].blocks.push(["link", "一张折过的急诊登记联", "archive/hospital-slip"]);
  sites.album.searchable = false;
  sites.blog.searchable = false;
}

function openingArchivePassword() {
  return ruchuProjectCode.replaceAll("-", "").toLowerCase() + "-0513";
}

function enterBolanAccount(username, password, destination = "archive") {
  if (username !== openingFacts.adminUser.toLowerCase()) return false;
  const regular = openingArchivePassword();
  if (password === regular) {
    openingProgress.companySignedIn = true;
    save();
    goBrowser("#company/workspace");
    return true;
  }
  if (password !== Array.from(regular).reverse().join("")) return false;
  setArchiveSession(true);
  archiveAccessed = true;
  save();
  goBrowser("#" + destination);
  return true;
}

function renderCompanyAccount(body, id) {
  if (id === "workspace" && openingProgress.companySignedIn) {
    renderWebBlocks(body, [
      ["h", "林博览 · 工作随笔"],
      ["p", "第一次去如初看课，小教室还漏雨。孩子们挪了桌子，继续举手问问题。那天我跟冯老师说，这件事可以一直做下去。"],
      ["p", "哥哥把国内业务交给我已经很多年。旧采访寄来一张照片，镜头前他还在说：家里最让我放心的是博览。"],
      ["h", "置顶便签"], ["quote", "旧游戏，签名照旧。口令从末位往前读一次。"],
      ["link", "回到登录页", "company/admin"],
    ], "company");
    return;
  }
  const name = loginCredential("company-account", "账号");
  const password = loginCredential("company-password", "密码", "password");
  const form = node("form", "", "lookup-form");
  const reply = node("p", "", "web-reply");
  reply.setAttribute("role", "status");
  form.append(name.field, password.field, button("进入个人空间", "submit"), reply);
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (enterBolanAccount(credentialValue(name.input), credentialValue(password.input))) return;
    reply.textContent = "账号或密码未能对应到个人空间。";
  });
  body.append(form);
}

function renderClinicalLogin(body) {
  const form = node("form", "", "lookup-form");
  const feedback = node("p", "", "web-reply");
  feedback.setAttribute("role", "status");
  const authorized = openingProgress.clinicalOpen;
  const key = loginCredential("clinical-search", authorized ? "档案检索" : "查阅口令", authorized ? "text" : "password");
  form.append(key.field, button(authorized ? "查询" : "进入门户", "submit"), feedback);
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (authorized) {
      feedback.replaceChildren();
      if (/王多丽|手术|(?:HM|QD)[-－]?0418/i.test(key.input.value)) feedback.append(link("王多丽 · 四月手术登记", "clinical/operation"));
      else feedback.textContent = "没有可查阅的登记。可按公开报道中的患者姓名查询。";
    } else if (credentialValue(key.input) === openingFacts.medicalPass.toLowerCase()) {
      openingProgress.clinicalOpen = true;
      save();
      render(true);
    } else feedback.textContent = "查阅口令不匹配。";
  });
  body.append(form);
}

function renderKattyVerification(body) {
  if (openingProgress.kattyVerified) {
    body.append(node("p", "Katty 留言　医疗门户的查阅口令是 " + openingFacts.medicalPass + "。", "web-reply"),
      tabLink("打开京海医疗门户", "clinical/login"));
    return;
  }
  if (!openingProgress.kattyAsked) {
    const ask = button("林一在网上求救。你能帮我联系林画吗？");
    ask.addEventListener("click", () => {
      openingProgress.kattyAsked = true;
      save();
      render(true);
    });
    body.append(ask);
    return;
  }
  const form = node("form", "", "case-message-form");
  const planned = loginCredential("hua-hospital", "林画原定接收医院");
  const current = loginCredential("yi-hospital", "林一实际所在医院");
  const feedback = node("p", "", "web-reply");
  feedback.setAttribute("role", "status");
  form.append(node("p", "Katty：我不能就凭一条帖子把她的事告诉你。名册上原本要把林画送去哪儿？你查到她哥哥现在在哪里？这两件事我可以核对。"),
    planned.field, current.field, button("告诉 Katty", "submit"), feedback);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const hua = credentialValue(planned.input).replace(/\s/g, "");
    const yi = credentialValue(current.input).replace(/\s/g, "");
    if (![PostcodeMap.destinations[3].name, "北岬"].includes(hua)) {
      feedback.textContent = "Katty：林画出国前，纸面上给她留过一个院位。你再看看五月的转介说明。";
    } else if (!/^(?:京海市?)?青山康宁(?:疗养中心|疗养院)?(?:东院区|东区)?$/u.test(yi)) {
      feedback.textContent = "Katty：林一的纸面目的地我也见过。你查到的是他当晚真正去的地方吗？";
    } else {
      openingProgress.kattyVerified = true;
      save();
      render(true);
    }
  });
  body.append(form);
}

function renderOpeningPhone(body, id, call) {
  if (id === "katty") {
    renderKattyVerification(body);
    return false; // Keep Katty's independent rescue call available.
  }
  if (id === "linhua") {
    renderKattyVerification(body);
    body.append(tabLink("记下 Katty 的独立联络方式", "contacts/katty"));
    return true;
  }
  if (id === "nurse") {
    const ask = button("询问林一的情况");
    ask.addEventListener("click", () => {
      if (activeCall !== call) return;
      openingProgress.nurseHungUp = true;
      contactMessages.nurse = [{message: "林一是不是在你那儿住院？", reply: "患者信息不方便透露。抱歉，我要挂了。"}];
      endContactCall();
      save();
      render(true);
    });
    body.append(ask);
    return true;
  }
  return false;
}
