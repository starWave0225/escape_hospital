"use strict";

// Shared with the preview catalogue. Retired pages remain on disk outside the playable routes.
const mainRoutes = {
  desktop:"",start:"",search:"",forum:"",map:"",inbox:"",directory:"",
  thread:"*",profile:" watcher",career:" lin-yi bai-xiaohe",
  places:" buns white-tea",huimin:" honours-2023",people:" lin-hai lin-bolan wang-duoli lin-chen lin-xinyu lin-hua feng-ru",
  company:" about business announcements community brothers family statement education offices team admin workspace",
  press:" lin-hai feng-ru wang-duoli lin-family",weekend:" curse missing",radio:" credits",
  feng:" founder classroom questions",parenting:"",alumni:"spring-volunteers",school:" transfer-thread fengping-profile",
  blog:"fengping fengru ping-albums ping-public ping-music ping-board ping-family ping-diary ping-brother ping-hidden ping-letters",
  archive:" login hospital-slip transfer calls diagnosis",clinical:" directory login operation hai chen xinyu hua ru",
  contacts:" police group liyi linchen xinyu linhua qufamily",endings:"group rescued truth ru silent",
};
function mainRoute(route) {
  const [site,id="",extra] = route.replace(/^#/,"").split("?")[0].split("/");
  return !extra && Object.hasOwn(mainRoutes,site) && (mainRoutes[site] === "*" || mainRoutes[site].split(" ").includes(id));
}
const patientFiles = {
  hai:["林海","DA-0312","注意力下降，步态不稳","03.12　改由国内办公室指定人员接手照护。复评报告单送林博览。","06.28"],
  chen:["林晨","BS-0512","反应迟缓","05.12　沿用家属照护安排。复评报告单送林博览。","06.29"],
  xinyu:["林心雨","HB-0512","短时记忆异常","05.12　沿用家属照护安排。复评报告单送林博览。","06.30"],
  hua:["林画","BJ-0512","间歇性眩晕","原定接收。海外办公室撤回转介，独立诊疗。签收栏空白。","—"],
  ru:["冯如","FR-0312","间歇性记忆缺失","03.12　复诊一次。处方覆盖当期及此后三个疗程。本人签领当期，余三期代领。"],
  operation:["王多丽","HM-0418"],
};
const familyRecords = Object.entries(patientFiles).slice(0,4);
const callLog = "曲医生　63170418\n04.17　21:06　去电\n04.19　00:12　来电";
const visitText = "03.12　冯如复诊一次，只领当期。另三期按林博览要求提前开在她名下，转林海照护组。\n03.12　林海上门照护改由林博览指定人员接手。对家属仍称精神科会诊。\n05.12　林晨、林心雨沿用上述安排，复评结果只送林博览。林画未签收。";
const recordingText = "04.17　21:06\n曲：她昨天问护士，我是不是精神科的。\n林：明天王多丽那台手术，麻醉换你。家属那一栏，照旧填我哥。\n曲：你知道的，她要是出事了呢？\n林：那就让她留在手术台上。\n\n04.19　00:12\n曲：昨天监护已经报警了。我照你说的，没叫人。她就那么死在台上了。\n林：你记住，是我哥让你去的。";
const statementText = "RC-23-017　秋季阅读课\n2023.09.08　如初教育签收教材款，项目已结清。\n2024.03.11　集团再次拨付 86,000 元至如初教育。审批：林博览。\n03.12　如初教育转出 86,000 元。附银行回单：冯如个人住房贷款提前还款。";
const mainPage = (title, blocks=[]) => ({title, indexed:false, blocks});
Object.assign(webSites.archive.pages,{
  "":mainPage("林博览 · 私人留存",[
    ["h","给女儿"],["p","你走以后，我才知道，你每张照片背面都写着拍照的人。那张生日照，写的是“林叔叔定好时间，跑回来坐下”。"],
    ["p","萍萍，我把那三个字擦了，又照着你的字描回去。你活着的时候，我都没敢让你叫过一声爸爸。"],
    ["link","急诊登记联","archive/hospital-slip"],["link","医疗档案 · 转送底稿","archive/transfer"],
    ["link","通讯备份","archive/calls"],["link","诊断书留底","archive/diagnosis"]]),
  transfer:mainPage("转送底稿", [["transfer-stub","展开家属联"]]),
  calls:mainPage("通讯备份",[["quote",callLog]]),
  diagnosis:mainPage("诊断书留底",[["fields",[["姓名","冯如"],["病案号","FR-0312"],["主诉","夜间记忆断续，醒后不能回忆昨夜言行。"]]]]),
});
webSites.archive.navigation = [["私人留存","archive"]];
for (const [key,[name]] of Object.entries(patientFiles)) {
  if (key!=="operation") webSites.clinical.pages[key]=mainPage(name+" · 档案");
}
webSites.weekend.pages.missing=mainPage("赴东南亚后失联，曲连杰家属寻人",[
  ["p","京海寻人 · 六月更新"],["p","曲连杰，原惠民医院麻醉科医生。五月赴东南亚后未再联系家人。姐姐说，他临走前留下一份通话备份，家人一直不知道另一端是谁。"],
  ["quote","如果您认识他，或知道四月十七日晚上那通电话是谁打来的，请联系我们。"],["link","家属留电","contacts/qufamily"]]);
webSites.school.pages["transfer-thread"]=mainPage("毕业旅行去哪里？｜同学交流",[
  ["messages",[["2023.06.11","周遥","先填意向，毕业再去。别把家里电话写上，留个能找到你的地方就行。"],
    ["06.12","许栩","冯萍说去海边她负责拍照。表我收齐了，换班群之前大家存一份。"]]]]);
webSites.school.pages[""]=mainPage("同学交流",[["link","毕业旅行去哪里？","school/transfer-thread"]]);
webSites.school.pages["fengping-profile"]=mainPage("冯萍｜学生履历",[["fields",[["年级","2023 年秋 · 高二"],["社团","摄影社"],["作品","窗台、回程的渡口"]]]]);
webSites.school.navigation=[["同学交流","school/transfer-thread"]];
webSites.clinical.navigation=[["医院名录","clinical/directory"],["档案查询","clinical/login"]];
webSites.clinical.pages[""].blocks=[["link","成员医院与精神卫生转介名录","clinical/directory"],["link","档案查询","clinical/login"]];
Object.assign(WebContacts.group,{title:"林博览",summary:"国内办公室 · 私人联络",initial:"我是博览，哪位？"});
webSites.contacts.pages.group.title="林博览";
Object.assign(WebContacts.endings,{
  group:{title:"遗传灾厄",text:"那通电话之后，林一被转移。林家人相继死在疗养机构。你的收件箱里多出一份东南亚团建行程，上面有你的全名。"},
  rescued:{title:"林一获救",text:"林一的号码第一次打了回来。“是你看到帖子的吗？我出来了。”"},
  truth:{title:"恶意",text:"两案并查，林博览借用哥哥的名义干预手术和照护的经过终于被揭穿。"},
  ru:{title:"冯如的笔录",text:"冯如说出了林博览的名字。她承认自己察觉异常后替他隐瞒，接受治疗，并为隐瞒承担责任。"},
  silent:{title:"冯如的沉默",text:"她承认给林海送过东西。问到是谁让她送的，她沉默了。笔录最后一行是她的名字。"},
});
for (const [id,e] of Object.entries(WebContacts.endings)) webSites.endings.pages[id]=mainPage(e.title);
caseEndingScenes.group=[];
caseEndingScenes.ru=[];
caseEndingScenes.silent=[];
caseEndingScenes.rescued=[["quote","床垫下面有张纸，写着“笨笨熊，别睡了”。那天晚上……我妈是不是来过？"]];
caseEndingScenes.truth=[["p","几个月后，林一带着七岁生日那张旧照，独自去了海边。"]];
function fileLink(label,file) {
  const a=node("a",label,"lead-card");
  a.href="assets/records/"+file;
  a.download=file;
  return a;
}
function recordText(text) {
  const el=node("p",text,"record-sheet");
  return el;
}
function entryForm(body,label,action,accept) {
  const form=node("form","","lookup-form");
  const field=node("label",label);
  const input=node("input");
  input.required=true;
  input.autocomplete="off";
  field.append(input);
  const result=node("div");
  result.setAttribute("role","status");
  form.append(field,button(action,"submit"));
  form.onsubmit=e=>{e.preventDefault();result.replaceChildren();accept(input.value.normalize("NFKC").trim(),result)};
  body.append(form,result);
  return input;
}
function officeSupplement(sheet,file) {
  sheet.append(link("林博览 · 私人电话","contacts/group"));
  if(file===bolanOfficeFiles.reading) {
    function show(){
      sheet.append(recordText(statementText));
      CaseDesk.collect("funds","如初教育 · 银行回单",statementText,"company/workspace?doc=reading");
    }
    if(openingProgress.funds) show();
    else entryForm(sheet,"项目编号","调阅凭证",(value,result)=>{
      if(value.toUpperCase()!=="RC-23-017") {result.textContent="未找到对应项目。";return}
      openingProgress.funds=true;save();render(true);
    });
  }
}
function privateExit(leave) {
  const d=node("dialog","","private-exit");
  const yes=button("认确"), no=button("消取");
  d.append(node("p","shbfqsh"),yes,no);
  yes.onclick=()=>{d.close();leave()};
  no.onclick=()=>{
    d.replaceChildren();
    const input=entryForm(d,"密码","进入",(value,result)=>{
      if(value!==[...openingArchivePassword()].reverse().join("")){result.textContent="口令不符";return}
      d.close();enterBolanAccount(openingFacts.adminUser,value);
    });
    input.type="password";input.focus();
    const back=button("返回");back.onclick=()=>d.close();d.append(back);
  };
  d.onclose=()=>d.remove();
  document.body.append(d);d.showModal();
}
function medicalQuery(body) {
  const p=openingProgress;
  entryForm(body,p.clinicalOpen?"姓名或病案号":"档案检索","查询",(value,result)=>{
    if(!p.clinicalOpen){
      if(value.toUpperCase()===openingFacts.medicalPass){p.clinicalOpen=true;save();render(true)}
      else result.textContent="缺少查阅权限。请输入门户口令。";
      return;
    }
    for(const [id,[name,code]] of Object.entries(patientFiles)){
      if(value===name){result.textContent=name+" · 登记一份，请输入对应病案号。";return}
      if(value.toUpperCase()===code){
        (p.records??={})[id]=true;
        if(id==="operation")p.operationMatched=true;
        save();result.append(link(name+" · 调阅原件","clinical/"+id));return;
      }
    }
    result.textContent="查无登记。";
  });
}
function flowPage(body,section,id) {
  const p=openingProgress;
  if(section==="school" && id==="transfer-thread"){
    renderWebBlocks(body,webSites.school.pages[id].blocks,section);
    const fold=node("details");
    fold.append(node("summary","预览表格"),recordText("姓名　意向　联系方式或主页\n周遥　山里　班群里找我\n许栩　都行　班群\n冯萍　海边　xiaoping-blog.local/blog/fengping\n周宜　南京　找周遥"));
    body.append(fileLink("下载班级通讯录.xlsx","trip.xlsx"),fold);
  }else if(section==="archive"){
    if(!archiveSessionOpen)return true;
    renderWebBlocks(body,webSites.archive.pages[id||""].blocks,section);
    if(!id){const b=button("林海 · 灵堂");b.onclick=openArchiveAltar;body.append(b)}
    if(id==="calls")CaseDesk.collect("archive/calls","曲医生 · 通话记录",callLog,"archive/calls");
    if(id==="diagnosis")CaseDesk.collect("archive/diagnosis","冯如 · 诊断书","FR-0312","archive/diagnosis");
  }else if(section==="clinical" && (id==="login" || Object.hasOwn(patientFiles,id))){
    if(id==="login" || !p.clinicalOpen || !p.records?.[id]){medicalQuery(body);return true}
    const [name,code,symptom,detail]=patientFiles[id];
    if(id==="operation")renderWebBlocks(body,webSites.clinical.pages.operation.blocks,section);
    else {
      const index=familyRecords.findIndex(([key])=>key===id);
      const hospital=PostcodeMap.transferSites[index]?.name||"京海门诊";
      const record=[name+"　"+code,hospital,symptom,detail].join("\n");
      body.append(recordText(record));
      CaseDesk.collect("clinical/"+id,name+" · "+code,detail,"clinical/"+id,record);
      if(index>=0)body.append(node("h3","探访登记"),node("p",id==="hua"?"无":"林博览　06.18"));
      if(id==="hai"){
        const fold=node("details");
        fold.append(node("summary","调阅病房监控"));body.append(fold);
        fold.ontoggle=()=>{
          if(fold.open && !fold.querySelector("video")){
            renderWardCamera(fold);
            CaseDesk.collect("camera","林海 · 探视监控","303 观察室","clinical/hai");
          }
          if(!fold.open)fold.querySelector("video")?.pause();
        };
      }
    }
    body.append(link("返回档案检索","clinical/login"));
  }else return false;
  return true;
}

// Keep the manuscript's evidence numbers. The original forum post is a lead.
const proofFiles = [
  {number:"一", title:"如初教育项目往来凭证", keys:["funds"]},
  {number:"二", title:"曲医生通话记录", keys:["archive/calls"]},
  {number:"三", title:"冯如处方记录", keys:["clinical/ru"]},
  {number:"五", title:"家属送院安排", keys:["office/referrals"]},
  {number:"六", title:"转送底稿", keys:["batch"]},
  {number:"七", title:"王多丽术前变更单", keys:["clinical/operation"]},
  {number:"八", title:"四月通话录音", keys:["audio"]},
  {number:"九", title:"曲连杰出诊留底", keys:["visits"]},
  {number:"十", title:"林家病历", keys:["clinical/hai","clinical/chen","clinical/xinyu"]},
  {number:"十一", title:"林海病房探视监控", keys:["camera"]},
];
const proofNumbers = Object.fromEntries(proofFiles.flatMap(file => file.keys.map(key => [key, file.number])));
function quAttachments(body){
  const source="contacts/qufamily";
  body.append(node("p","姐姐：我把他留下的两段电话合在一起了，日期都在。你听听，是不是你说的那个人。"),fileLink("下载附件 · qu.zip","qu.zip"));
  for(const [key,title,text] of [["audio","calls.mp3 · 四月通话",recordingText],["visits","visits.docx · 出诊留底",visitText]]){
    const fold=node("details");
    fold.append(node("summary",title));
    if(key==="audio"){
      const audio=node("audio");audio.controls=true;audio.preload="none";audio.src="assets/records/calls.mp3";
      fold.append(audio);
    }
    fold.append(recordText(text));
    fold.ontoggle=()=>{
      if(fold.open)CaseDesk.collect(key,title,text,source);
      else fold.querySelector("audio")?.pause();
    };
    body.append(fold);
  }
}
function finishCase(id,recipient="police"){
  ending=id;endingContact=recipient;endContactCall();save();goBrowser("#endings/"+id);
}
function flowCall(body,id){
  const p=openingProgress;
  if(id==="group"){
    if(!ending){
      const alert=button("告诉表叔，林一发帖说自己被困了");
      alert.onclick=()=>finishCase("group",id);body.append(alert);
    }
  }else if(id==="qufamily"){
    if(!p.package){
      body.append(node("p","姐姐：四月十七日晚上九点零六分，他接过一个电话。您能帮我核实另一端是谁吗？"));
      if(p.journal?.["archive/calls"]){
        const b=button("出示林博览的通话记录");b.onclick=()=>{p.package=true;save();render(true)};body.append(b);
      }
    }
  }else if(id==="police")policeDesk(body);
  else return false;
  return true;
}

function policeDesk(body){
  const p=openingProgress;
  const reports=p.reports??={};
  const applications=[["wang","王多丽"],["yi","林一"],["hai","林海和其子女"]];
  const desk=node("section","","police-desk");
  desk.append(node("h3","你要反映什么案件？"));
  const choices=node("div"), rows=node("div");
  desk.append(choices,rows);
  function check(container,title,selected){
    const label=node("label"),box=node("input");
    box.type="checkbox";box.checked=selected;label.append(box,title);container.append(label);
    return box;
  }
  for(const [id,title] of applications){
    const previous=reports[id];
    const tick=check(choices,title,!!previous);
    const card=node("article");
    card.hidden=!tick.checked;tick.onchange=()=>card.hidden=!tick.checked;
    rows.append(card);
    card.append(node("h4",title));
    const label=node("label","这件事，你怀疑谁？");
    const name=node("input");name.autocomplete="off";name.placeholder="姓名 · 不清楚可留空";
    name.value=previous?.name||"";label.append(name);card.append(label);
    const evidence=node("details"),fields=[];
    evidence.append(node("summary","出示材料，指出要核对的记录"));
    for(const [key,info] of Object.entries(p.journal||{})){
      if(!proofNumbers[key])continue;
      const group=node("fieldset");
      group.append(node("legend",info.title));
      const lines=info.detail.split("\n").filter(Boolean);
      for(const [i,line] of lines.entries())
        fields.push([key,i,check(group,line,previous?.lines[key]?.includes(i)||false)]);
      evidence.append(group);
    }
    if(!fields.length)evidence.append(node("p","目前没有可附的材料。"));
    const submit=button("登记这条线索"),result=node("p");
    result.setAttribute("role","status");
    function submitCase(){
      const lines={};
      for(const [key,i,box] of fields)if(box.checked)(lines[key]??=[]).push(i);
      reports[id]={name:name.value.trim(),lines};
      save();
      result.textContent="已登记。挂断后可以回拨补充或更正。";
      if(id==="hai" && reports[id].name==="冯如" && lines["clinical/ru"])result.textContent+=" 药开在她名下。你知道是谁安排开的吗？";
    }
    submit.onclick=submitCase;
    card.append(evidence,submit,result);
    if(id==="yi" && !p.rescued)hospitalInput(card,"向警方报出院名",()=>{
      submitCase();p.rescued=true;ending="rescued";endingContact="police";save();
      card.querySelector(".hospital-entry").remove();
      card.append(link("现场回电 · 林一获救","endings/rescued"));
    });
    if(id==="yi" && p.rescued)card.append(link("查看救援回执","endings/rescued"));
  }
  const done=button("结束调查"),feedback=node("p");
  done.onclick=()=>{
    const has=(key,i)=>Object.values(reports).some(r=>i===undefined ? !!r.lines[key] : r.lines[key]?.includes(i));
    const medical=has("visits",1)&&has("clinical/hai") || has("visits",2)&&(has("clinical/chen")||has("clinical/xinyu"));
    const surgery=has("clinical/operation")&&has("audio",2)&&has("archive/calls",1);
    if(reports.hai?.name==="冯如"&&has("clinical/ru"))finishCase(has("visits",0)?"ru":"silent");
    else if(reports.wang?.name==="林博览"&&reports.hai?.name==="林博览"&&medical&&surgery)finishCase("truth");
    else if(p.rescued)finishCase("rescued");
    else feedback.textContent="已登记的线索会继续核查。还可以补充材料或请求救援。";
  };
  desk.append(node("p","逐案登记后再结束调查。未登记的修改不会计入。"),done,feedback);
  body.append(desk);
}

function tidyMainPage(root,section,id){
  for(const a of root.querySelectorAll('a[href^="#"]')){
    const route=a.hash.slice(1);
    if(!route)continue;
    if(!mainRoute(route) || route==="contacts/group" && !(section==="company"&&id==="workspace")
      || route.startsWith("archive") && section!=="archive"
      || route.startsWith("blog/") && section!=="blog"){
      a.remove();
    }
  }
}
