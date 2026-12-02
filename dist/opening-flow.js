"use strict";

// Shared by the public records, family albums and the two verification calls.
const openingFacts = Object.freeze({
  yiBirthday: "20010316",
  slogan: "让每个孩子都有勇气发问",
  adminUser: "adminlbl",
  accidentDate: "20231019",
  medicalPass: "JH-CARE-0512",
});
const openingPhones = {
  qufamily:{title:"曲连杰家属",phone:"63041719",summary:"寻人启事 · 家属留电"},
  nurse: {title: "白小菏 · 工作电话", phone: "63271846", summary: "京海医疗系统 · 精神科护理。", initial: "喂？我这会儿刚下班，请问哪位？"},
  liyi: {title: "林一", phone: "62910316", summary: "校友活动登记的联络号码。", unanswered: true},
  linchen: {title: "林晨", phone: "62650471", summary: "社区活动联络号码。", unanswered: true},
  xinyu: {title: "林心雨", phone: "62650829", summary: "社区活动联络号码。", unanswered: true},
  linhua: {title: "林画 · 活动联络", phone: "62651037", summary: "社区公益日登记的联络号码。", initial: "你好，我是 Katty。林画现在不在国内，她把这部手机留给我了。请问你是哪位？"},
};

function installOpeningEntrances(sites) {
  sites.company.pages.admin = {title: "管理员登录", indexed: false, blocks: []};
  sites.company.pages.workspace = {title: "国内业务办公室 · 林博览", indexed: false, blocks: []};
  sites.clinical.pages.inquiry = {title: "医疗事故处理公示", blocks: [], aliases: ["医疗事故 调查编号 事故公示"]};
  sites.clinical.pages.login = {title: "医疗门户 · 查阅入口", indexed: false, blocks: []};
  sites.clinical.pages.operation = {
    title: "王多丽 · 四月手术调查摘要", indexed: false,
    blocks: [
      ["fields", [["事故调查编号", "HM-0418"], ["登记单位", "京海惠民医院"], ["手术日期", "2026 年 4 月 18 日"], ["关联术前复核件", "QD-0418"]]],
      ["p", "原定麻醉医师为李鹤铭。术前变更单记载，应家属林海要求，麻醉医师改为曲连杰。"],
      ["p", "王多丽女士在手术中死亡。曲医生因履职失当被停职。"],
      ["link", "返回事故公示查询", "clinical/inquiry"],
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
  return "jcszsrr";
}

function enterBolanAccount(username, password, destination = "archive") {
  if (username !== openingFacts.adminUser.toLowerCase()) return false;
  const regular = openingArchivePassword();
  if (password === regular) {
    setArchiveSession(false);
    openingProgress.companyFailures = 0;
    openingProgress.companySignedIn = true;
    save();
    const route = getRoute();
    goBrowser(route.section === "company" && route.id === "workspace" ? location.hash : "#company/workspace");
    return true;
  }
  if (password !== Array.from(regular).reverse().join("")) return false;
  openingProgress.companyFailures = 0;
  setArchiveSession(true);
  archiveAccessed = true;
  save();
  goBrowser("#" + destination);
  return true;
}

function renderCompanyAccount(body) {
  const name = loginCredential("company-account", "账号");
  const password = loginCredential("company-password", "密码", "password");
  const form = node("form", "", "lookup-form");
  const reply = node("p", "", "web-reply");
  reply.setAttribute("role", "status");
  const photo = officePhoto("office-login", "港口办公室里正在交谈的三个人");
  const panel = node("div", "", "office-login-panel");
  panel.append(photo, form);
  form.append(name.field, password.field, button("进入办公室", "submit"), reply);
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (enterBolanAccount(credentialValue(name.input), credentialValue(password.input))) return;
    reply.textContent = "账号或密码错误，请重新输入。";
    openingProgress.companyFailures = (openingProgress.companyFailures || 0) + 1;
    save();
    if (openingProgress.companyFailures === 3) {
      photo.replaceWith(officePhoto("office-login", "港口办公室里的三个人"));
    }
  });
  body.append(panel);
}

function renderClinicalInquiry(body, params) {
  const form = node("form", "", "lookup-form");
  const field = loginCredential("clinical-inquiry-number", "事故调查编号");
  const code = params.get("code") || "";
  field.input.value = code;
  form.append(field.field, button("查询公示", "submit"));
  form.addEventListener("submit", event => {
    event.preventDefault();
    goBrowser("#clinical/inquiry?" + new URLSearchParams({code: field.input.value.trim()}));
  });
  body.append(form);
  if (!code) return;
  if (/^HM[\s-]*0418$/iu.test(code.normalize("NFKC"))) {
    openingProgress.operationMatched = true;
    save();
    body.append(link("HM-0418 · 王多丽手术调查摘要", "clinical/operation"));
  } else {
    const feedback = node("p", "未找到这份公示。请核对来函或报道配图上以 HM 开头的调查编号。", "web-reply");
    feedback.setAttribute("role", "status");
    body.append(feedback);
  }
}

function renderClinicalLogin(body) {
  body.append(link("医疗事故处理公示 · 按编号查询", "clinical/inquiry"));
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
      if (key.input.value.trim() === "王多丽") feedback.textContent = "京海惠民医院 · 住院档案一份。请输入病案号查阅。";
      else if (/^HM[-－]?0418$/i.test(key.input.value.trim())) {
        openingProgress.operationMatched = true;
        save();
        if (getRoute().id === "operation") render(true);
        else feedback.append(link("王多丽 · 四月手术调查摘要", "clinical/operation"));
      }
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
    body.append(node("p", "Katty：地址对得上。画画没去那里。她是我和林海的女儿。出国前她也有过那些症状。这里面有些事我还说不清，你多小心。她托我复核家属档案，给我开了只读权限。你帮我查查林一有没有登记。医疗门户的查阅口令是 " + openingFacts.medicalPass + "。", "web-reply"),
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
  body.append(node("p", "我在网上看见林一求救。他说自己被关在医院里。", "forum-outgoing"),
    node("p", "Katty：那份转介单，国内办公室和我各留了一份。我只问你一件事。原定接收林画的那家医院，地址写的是哪里？", "web-reply"));
  if (openingProgress.huaReferralRead) {
    const form = node("form", "", "case-message-form");
    const planned = loginCredential("hua-hospital", "原定接收地址");
    const feedback = node("p", "", "web-reply");
    feedback.setAttribute("role", "status");
    form.append(planned.field, button("告诉 Katty", "submit"), feedback);
    form.addEventListener("submit", event => {
      event.preventDefault();
      const address = credentialValue(planned.input).replace(/\s/gu, "");
      const full = PostcodeMap.transferSites[3].address.replace(/\s/gu, "");
      if (![full, full.replace(PostcodeMap.region, ""), full.split("区").at(-1)].includes(address)) {
        feedback.textContent = "Katty：和我手里这份对不上。你再看一下街道和门牌。";
        return;
      }
      openingProgress.kattyVerified = true;
      save();
      render(true);
    });
    body.append(form);
  }
  const later = button("我去查查，稍后再打给你。");
  later.addEventListener("click", () => {
    endContactCall();
    render(true);
  });
  body.append(later);
}

function renderOpeningPhone(body, id, call) {
  if (id === "katty") {
    renderKattyVerification(body);
    return false; // Keep Katty's independent rescue call available.
  }
  if (id === "linhua") {
    renderKattyVerification(body);
    if (openingProgress.kattyVerified) body.append(tabLink("记下 Katty 的独立联络方式", "contacts/katty"));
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
