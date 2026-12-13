"use strict";

// Shared by the public records, family albums and the two verification calls.
const openingFacts = Object.freeze({
  yiBirthday: "20010316",
  slogan: "让每个孩子，享受平等教育",
  adminUser: "rsrzrcj", // 人生若只如初见
  accidentDate: "20231019",
  medicalPass: "pleasehelp",
});
const openingPhones = {
  qufamily:{title:"曲连杰家属",phone:"63041719",summary:"寻人启事 · 家属留电"},
  nurse: {title: "白小荷", phone: "63271846", summary: "京海医疗系统 · 精神科护理。", initial: "喂？我这会儿刚下班，请问哪位？"},
  liyi: {title: "林一", phone: "62910316", summary: "校友活动登记的联络号码。", unanswered: true},
  linchen: {title: "林晨", phone: "62650471", summary: "社区活动联络号码。", unanswered: true},
  xinyu: {title: "林心雨", phone: "62650829", summary: "社区活动联络号码。", unanswered: true},
  linhua: {title: "林画", phone: "62651037", initial: "你好"},
};

function installOpeningEntrances(sites) {
  sites.company.pages.admin = {title: "管理员登录", indexed: false, blocks: []};
  sites.company.pages.workspace = {title: "国内业务办公室 · 林博览", indexed: false, blocks: []};
  sites.clinical.pages.inquiry = {title: "医疗事故处理公示", blocks: [], aliases: ["医疗事故 调查编号 事故公示"]};
  sites.clinical.pages.login = {title: "医疗门户 · 查阅入口", indexed: false, blocks: []};
  sites.clinical.pages.operation = {
    title: "王多丽 · 四月手术调查摘要", indexed: false,
    blocks: [
      ["fields", [["病案号", wangDuoliRecordNumber], ["登记单位", "京海惠民医院"], ["手术日期", "2026 年 4 月 18 日"], ["关联术前复核件", "QD-0418"]]],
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
  return "hsqfbhs"; // 何事秋风悲画扇
}

function enterBolanAccount(username, password) {
  if (username !== openingFacts.adminUser || password !== openingArchivePassword()) return false;
  setArchiveSession(false);
  openingProgress.companySignedIn = true;
  save();
  const route = getRoute();
  goBrowser(route.section === "company" && route.id === "workspace" ? location.hash : "#company/workspace");
  return true;
}

function renderCompanyAccount(body) {
  const name = loginCredential("company-account", "账号");
  const password = loginCredential("company-password", "密码", "password");
  const form = node("form", "", "lookup-form");
  const reply = node("p", "", "web-reply");
  reply.setAttribute("role", "status");
  const photo = officePhoto("office-login", "港口办公室里员工正在交谈");
  const panel = node("div", "", "office-login-panel");
  panel.append(photo, form);
  form.append(name.field, password.field, button("进入内部办公系统", "submit"), reply);
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (enterBolanAccount(credentialValue(name.input), credentialValue(password.input))) return;
    reply.textContent = "账号或密码错误，请重新输入。";
    photo.classList.add("watching");
    photo.setAttribute("aria-label", "？？？");
  });
  body.append(panel);
}

function matchesWangDuoliRecord(value) {
  return value.normalize("NFKC").trim().toUpperCase().replace(/^HM[\s-]*/, "HM-") === wangDuoliRecordNumber;
}

function renderClinicalInquiry(body, params) {
  const form = node("form", "", "lookup-form");
  const field = loginCredential("clinical-inquiry-number", "病案号");
  const code = params.get("code") || "";
  field.input.value = code;
  form.append(field.field, button("查询公示", "submit"));
  form.addEventListener("submit", event => {
    event.preventDefault();
    goBrowser("#clinical/inquiry?" + new URLSearchParams({code: field.input.value.trim()}));
  });
  body.append(form);
  if (!code) return;
  if (matchesWangDuoliRecord(code)) {
    openingProgress.operationMatched = true;
    save();
    body.append(link(wangDuoliRecordNumber + " · 王多丽手术调查摘要", "clinical/operation"));
  } else {
    const feedback = node("p", "未找到这份公示。请核对来函或报道配图上以 HM 开头的病案号。", "web-reply");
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
      else if (matchesWangDuoliRecord(key.input.value)) {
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

function kattyCall(scene) {
  const speaker = phoneSpeakers.linhua.name;
  function verified() {
    scene.say(speaker, [
      "我并不知道你是谁",
      "至少，林画现在是安全的",
      "我并不关心，那些事，我只希望林画能够免于灾难",
      "如果你有意去营救其他人，我也会给你一些帮助",
    ], () => {
      if (!openingProgress.journal?.katty) {
        CaseDesk.collect("katty", "林画号码发来的短信", "医疗门户的密钥是 " + openingFacts.medicalPass, "contacts/linhua");
        playDesktopNoticeChime();
      }
      scene.showMessage(linHuaSmsScreenshot());
    });
  }
  function checkReferral() {
    if (!openingProgress.huaReferralRead) {
      scene.say(speaker, ["你知道林画身上发生了什么吗？"], () => {
        scene.choice("我去查查，稍后再打给你", scene.hangUp);
      });
      return;
    }
    scene.playerSays("我已经知道林家的事", () => {
      scene.say(speaker, ["我需要你告诉我，原定接收林画的那家医院，地址写的是哪里？"], () => {
        const hospital = PostcodeMap.transferSites[3];
        const address = hospital.name + "，" + hospital.address;
        scene.choice(address, () => {
          openingProgress.kattyVerified = true;
          save();
          scene.playerSays(address, verified);
        });
      });
    });
  }
  if (openingProgress.kattyVerified) return verified();
  if (openingProgress.kattyAsked) return checkReferral();
  const question = "林画，你的哥哥林一正在网上求救，你能帮忙吗？";
  scene.say(speaker, [WebContacts.linhua.initial, "请问你是哪位？"], () => {
    scene.choice(question, () => {
      openingProgress.kattyAsked = true;
      save();
      scene.playerSays(question, checkReferral);
    });
  });
}
