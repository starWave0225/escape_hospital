"use strict";

const bolanOfficeFiles = {
  hospital: {
    title: "惠民医院来函", date: "2026.04.23", type: "收文",
    subject: "王多丽手术调查来函", form: "收文签收联", serial: "办收〔2026〕041",
    fields: [["发文单位", "京海惠民医院医务科"], ["收件单位", "林氏集团国内业务办公室"], ["收件日期", "2026 年 4 月 23 日"], ["事故调查编号", "HM-0418"]],
    paragraphs: ["王多丽女士四月十八日手术一事已立卷。家属留存的术前沟通单，请与本函一并保存。后续处理结果沿用上列编号，可在京海医疗系统的事故公示栏查阅。"],
    signed: "经收人　国内业务办公室值班员", stamp: "收讫",
    attachment: ["京海医疗系统 · 事故公示查询", "clinical/inquiry"],
  },
  hua: {
    title: "林画 · 转介登记", date: "2026.05", type: "家属联",
    subject: "林画 · 入院转介安排", form: "转介单", issuer: "国内业务办公室 · 家属留存",
    fields: [["姓名", "林画"], ["原定接收医院", PostcodeMap.destinations[3].name],
      ["接收地址", PostcodeMap.destinations[3].address], ["实际签收", "—"], ["下次探望", "—"]],
    paragraphs: ["接收联还没寄回来。等海外办公室回电再定日子。"],
    signed: "经办　林博览",
  },
  reading: {
    title: "如初阅读课签收联", date: "2023.09.08", type: "签批",
    subject: "周末伴学计划 · 秋季阅读课", form: "项目签收联", serial: "RC-23-017",
    fields: [["承办单位", "如初教育"], ["项目地点", "松桥路"], ["计划课次", "八次"], ["经办人", "林博览"]],
    paragraphs: ["教材和教室的费用按八次课登记。第一节课结束后，请把孩子们实际领到的书目附在原单后面。"],
    signed: "批注　书缺了可以补送。先给孩子们开课。　博览", stamp: "已签",
    attachment: ["如初教育 · 查看归档签收联", "feng/project-attachment"],
  },
  memo: {
    title: "留给自己的便笺", date: "未署日期", type: "手记", issuer: "林博览 · 私人留存",
    subject: "旧采访寄来一张照片", form: "案头手记",
    paragraphs: ["哥哥把那张合影摆在桌上。他记得摄影师叫我们靠近一点，倒忘了拍照前是谁把那间办公室收拾出来的。", "第一次去如初看课，小教室还漏雨。孩子们挪了桌子，继续举手问问题。那天我跟冯老师说，这件事可以一直做下去。"],
    note: "旧游戏，签名照旧。口令从末位往前读一次。", signed: "博览",
  },
};

function bolanOfficeFile(params) {
  const id = params.get("doc");
  return Object.hasOwn(bolanOfficeFiles, id) ? bolanOfficeFiles[id] : bolanOfficeFiles.hospital;
}

function renderBolanOffice(container, params) {
  const file = bolanOfficeFile(params);
  if (file === bolanOfficeFiles.hua && !openingProgress.huaReferralRead) {
    openingProgress.huaReferralRead = true;
    save();
  }
  const office = node("div", "", "bolan-office");
  const mast = node("header", "", "office-mast");
  const top = node("div", "", "office-top");
  const brand = link("", "company", "office-brand");
  const mark = node("span", "林", "office-mark");
  mark.setAttribute("aria-hidden", "true");
  brand.append(mark, node("strong", "林氏集团"));
  const account = node("div", "", "office-account");
  const exit = button("退出登录");
  exit.addEventListener("click", () => {
    openingProgress.companySignedIn = false;
    setArchiveSession(false);
    save();
    goBrowser("#company/admin");
  });
  account.append(node("span", "林博览"), exit);
  top.append(brand, account);
  const hero = node("div", "", "office-hero");
  const heading = node("h1", "国内业务办公室");
  heading.tabIndex = -1;
  hero.append(node("p", "集团内网 / 办公档案"), heading);
  mast.append(top, hero);

  const layout = node("div", "", "office-layout");
  const index = node("nav", "", "office-register");
  index.setAttribute("aria-label", "办公室文件目录");
  index.append(node("h2", "文件目录"));
  for (const [id, entry] of Object.entries(bolanOfficeFiles)) {
    const row = link("", "company/workspace?doc=" + id, "office-file");
    if (entry === file) row.setAttribute("aria-current", "page");
    row.append(node("small", entry.type + "  /  " + entry.date), node("strong", entry.title));
    index.append(row);
  }
  const sheet = node("article", "", "office-sheet");
  const ledger = node("div", "", "office-ledger");
  ledger.append(node("span", file.form), node("span", file.serial || file.issuer));
  const title = node("h2", file.subject);
  title.tabIndex = -1;
  sheet.append(ledger, title);
  if (file.fields) {
    const fields = node("dl", "", "office-fields");
    for (const [label, value] of file.fields) fields.append(node("dt", label), node("dd", value));
    sheet.append(fields);
  }
  for (const paragraph of file.paragraphs) sheet.append(node("p", paragraph));
  if (file.note) {
    const corner = node("details", "", "office-fold");
    corner.append(node("summary", "翻看折角"), node("p", file.note));
    sheet.append(corner);
  }
  const sign = node("footer", "", "office-sign");
  sign.append(node("span", file.signed));
  if (file.stamp) sign.append(node("strong", file.stamp, "office-stamp"));
  sheet.append(sign);
  if (file.attachment) sheet.append(tabLink(...file.attachment, "office-attachment"));
  layout.append(index, sheet);
  office.append(mast, layout);
  container.replaceChildren(office);
  return params.has("doc") ? title : heading;
}
