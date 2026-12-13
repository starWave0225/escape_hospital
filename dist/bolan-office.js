"use strict";

const bolanOfficeFiles = {
  referrals: {
    title: "家属送院安排", date: "2026.06", type: "家属联", subject: "家属送院安排",
    form: "探视备忘", issuer: "国内业务办公室",
    fields: ["林海", "林晨", "林心雨", "林画"].map((name, i) =>
      [name, PostcodeMap.transferSites[i].name + (i === 3 ? " · 原定接收，未签收" : " · 在院")]),
    paragraphs: ["林画的单子仍算在这批里。"], signed: "博览",
  },
  hua: {
    title: "林画 · 转介登记", date: "2026.05", type: "家属联",
    subject: "林画 · 入院转介安排", form: "转介单", issuer: "国内业务办公室 · 家属留存",
    fields: [["姓名", "林画"], ["原定接收医院", PostcodeMap.transferSites[3].name],
      ["接收地址", PostcodeMap.transferSites[3].address], ["实际签收", "—"], ["下次探望", "—"]],
    paragraphs: ["接收联还没寄回来。等海外办公室回电再定日子。"],
    signed: "经办　林博览",
  },
  staffLetter: {
    title: "致全员信 · 发布副本", date: "2026.05.26", type: "发文留存",
    subject: companyStaffLetter.title, form: "发布副本", issuer: "国内业务办公室",
    fields: [["拟稿人", "林博览"], ["发布位置", "集团官网 · 集团公告"]],
    paragraphs: companyStaffLetter.paragraphs,
    signed: companyStaffLetter.signed + "　" + companyStaffLetter.date,
    note: "5 月 25 日，博览手记：原稿里“今天接过这份责任”一句，发稿时改为“今天把这份责任交给博览”。落款用哥的名字，清样直接回我。",
  },
  reading:{title:"关联项目",date:"2024.03",type:"归档",subject:"如初教育 · 项目凭证",form:"凭证调阅",issuer:"国内办公室",paragraphs:["林海要求复核国内业务。已结清的项目也须留存原始回单。"],signed:"林博览"},
};

function bolanOfficeFile(params) {
  const id = params.get("doc");
  return Object.hasOwn(bolanOfficeFiles, id) ? bolanOfficeFiles[id] : bolanOfficeFiles.referrals;
}

function renderBolanOffice(container, params) {
  bolanOfficeFiles.referrals.fields = familyRecords.map(([, [name,code,symptom,,next]],i) =>
    [name, PostcodeMap.transferSites[i].name + "　" + code + "　" + symptom + "　" + (i===3?"原定接收，未签收":"下次探望 "+next)]);
  const file = bolanOfficeFile(params);
  if (file === bolanOfficeFiles.hua && !openingProgress.huaReferralRead) {
    openingProgress.huaReferralRead = true;
    save();
  }
  const office = node("div", "", "bolan-office");
  const mast = node("header", "", "office-mast");
  const top = node("div", "", "office-top");
  const brand = buildInstitutionBrand("company", institutionSites.company);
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
  officeSupplement(sheet,file);
  sheet.append(familyPhotoGallery("office"));
  layout.append(index, sheet);
  office.append(mast, layout);
  container.replaceChildren(office);
  return params.has("doc") ? title : heading;
}
