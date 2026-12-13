"use strict";

const phoneSpeakers = {
  police: {name: "接警员", portrait: "dispatcher"},
  linhua: {name: "？？？", portrait: "katty"},
  group: {name: "林博览", portrait: "lin-bolan"},
  qufamily: {name: "曲连杰的姐姐", portrait: "qu-sister"},
};

// The call and the clue folder show the same cropped SMS screen.
function linHuaSmsScreenshot() {
  const number = formatContactNumber(WebContacts.linhua.phone);
  const key = openingFacts.medicalPass;
  const image = node("img", "", "sms-screenshot");
  image.alt = `${number} 发来的短信：医疗门户的密钥是 ${key}`;
  const screen = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 202" width="360" height="202"
    font-family="Arial, Microsoft YaHei, sans-serif" fill="#111">
    <defs>
      <linearGradient id="avatar" x2="0" y2="1">
        <stop stop-color="#b7bbc6"/><stop offset="1" stop-color="#848a9a"/>
      </linearGradient>
    </defs>
    <rect width="360" height="202" fill="white"/>
    <path fill="#f5f5f7" d="M0 0h360v80H0z"/>
    <path stroke="#d2d2d6" d="M0 80h360"/>
    <g fill="none" stroke="#087aff" stroke-linecap="round" stroke-linejoin="round">
      <path stroke-width="3" d="M26 28l-10 10 10 10"/>
      <rect stroke-width="1.7" x="315" y="31" width="18" height="14" rx="4"/>
      <path stroke-width="1.7" d="M333 36l7-4v12l-7-4"/>
    </g>
    <circle cx="180" cy="30" r="21" fill="url(#avatar)"/>
    <circle cx="180" cy="25" r="6.7" fill="white"/>
    <path fill="white" d="M167 42a13 9 0 0 1 26 0q-13 13-26 0"/>
    <text x="177" y="68" font-size="13" text-anchor="middle">${number}</text>
    <path stroke="#96969c" stroke-width="1.4" fill="none" d="M216 61l3 3-3 3"/>
    <text x="180" y="105" font-size="12" fill="#717178" text-anchor="middle">短信 · SMS</text>
    <g fill="#e9e9eb">
      <rect x="15" y="118" width="174" height="64" rx="19"/>
      <path d="M15 158q2 19-7 24 13 0 20-8z"/>
    </g>
    <text x="30" y="144" font-size="18">医疗门户的密钥是<tspan x="30" dy="24">${key}</tspan></text>
  </svg>`;
  image.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(screen);
  return image;
}

function policeCall(scene) {
  const speaker = phoneSpeakers.police.name;
  const progress = openingProgress;
  if (!progress.journal?.diary) {
    if (progress.helpPostReported) {
      scene.say(speaker, ["你之前说的那条求救，已经登记了。", "要是查到具体位置，再给我们打电话。"]);
      return;
    }
    scene.say(speaker, ["您好，这里是京海 110。请问发生了什么事？"], () => {
      if (!progress.helpPostRead) {
        scene.choice("抱歉，我打错了。", () => scene.say(speaker, ["好的，再见。"]));
        return;
      }
      scene.choice("京海街坊上有人发帖求救，说自己被困在医院。", () => {
        scene.say(speaker, ["发帖的账号叫什么？帖子是几点发的？"], () => {
          const account = HospitalForum.author;
          const time = HospitalForum.published.split(" ")[1];
          scene.choice(`账号叫「${account}」，凌晨 ${time} 发的。求助者名字是林一。`, () => {
            progress.helpPostReported = true;
            save();
            scene.say(speaker, ["好，帖子的信息我记下了。你要是查到具体位置，再给我们打电话。"]);
          });
        });
      });
    });
    return;
  }

  function operator() {
    const hasReport = Object.keys(progress.reports || {}).length > 0 || progress.rescued;
    let question = "你要反映什么案件？";
    if (hasReport) question = "之前的报案记录在。你要补充什么情况？";
    else if (progress.helpPostReported) question = "你之前说的那条求救帖，有新线索了？";
    scene.say(speaker, ["您好，这里是京海 110。", question], () => {
      scene.choice(hasReport ? "我来补充案件线索" : "我想登记案件线索", () => {
        scene.documentView("接警登记", policeDesk, operator);
      });
    });
  }
  operator();
}

function playPhoneRingback() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  let audio;
  try {
    audio = new Audio();
    if (audio.state === "suspended") audio.resume().catch(() => {});
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    tone.frequency.value = 450;
    const start = audio.currentTime;
    volume.gain.value = 0;
    for (const offset of [0, .65, 1.3]) {
      const beat = start + offset;
      volume.gain.setValueAtTime(0, beat);
      volume.gain.linearRampToValueAtTime(.1, beat + .015);
      volume.gain.setValueAtTime(.1, beat + .35);
      volume.gain.linearRampToValueAtTime(0, beat + .38);
    }
    tone.connect(volume).connect(audio.destination);
    tone.start(start);
    tone.stop(start + 1.68);
    return audio;
  } catch {
    audio?.close().catch(() => {});
  }
}

function createPhoneScene(id, hangUp) {
  const contact = WebContacts[id];
  const speaker = phoneSpeakers[id];
  const dialog = node("dialog", "", "call-scene call-status-only");
  dialog.setAttribute("aria-labelledby", "call-title");
  const stage = node("div", "", "call-stage");
  const bar = node("header", "", "call-bar");
  const identity = node("div", "", "call-identity");
  const state = node("span", "正在呼叫", "call-state");
  state.setAttribute("role", "status");
  const title = node("h2", contact.title);
  title.id = "call-title";
  const number = node("span", formatContactNumber(contact.phone), "call-number");
  identity.append(state, title, number);
  const hang = button("挂断");
  hang.className = "call-hang";
  hang.onclick = hangUp;
  bar.append(identity, hang);
  const portrait = node("img", "", "call-portrait");
  portrait.alt = "";
  portrait.hidden = true;
  const box = node("section", "", "call-dialogue");
  const name = node("strong", "", "call-speaker");
  const line = node("p", "", "call-line");
  line.setAttribute("aria-live", "polite");
  const controls = node("div", "", "call-choices");
  box.append(name, line, controls);
  box.addEventListener("click", event => {
    if ((event.target === line || event.target === name || event.target === box) && !getSelection()?.toString()) {
      controls.querySelector(".call-next")?.click();
    }
  });
  stage.append(bar);
  dialog.append(stage);
  document.body.append(dialog);
  dialog.addEventListener("cancel", event => { event.preventDefault(); hangUp(); });
  dialog.showModal();
  let ringback = playPhoneRingback();
  const ringTimer = setTimeout(answer, 2000);

  function stopRingback() {
    ringback?.close().catch(() => {});
    ringback = undefined;
  }

  function choice(label, handler) {
    const control = button(label);
    control.onclick = handler;
    controls.append(control);
    return control;
  }
  function say(who, lines, onLast) {
    stage.classList.remove("call-paper");
    box.querySelectorAll("audio, video").forEach(media => media.pause());
    box.querySelector(".call-document")?.remove();
    name.textContent = who;
    stage.classList.toggle("player-turn", who === "我");
    let index = 0;
    function showLine() {
      controls.replaceChildren();
      line.textContent = lines[index];
      if (index + 1 < lines.length) {
        choice("继续", () => { index++; showLine(); }).className = "call-next";
      } else if (onLast) onLast();
      controls.querySelector("button")?.focus({preventScroll:true});
    }
    showLine();
  }
  function playerSays(text, reply) {
    say("我", [text], () => { choice("继续", reply).className = "call-next"; });
  }
  function documentView(label, draw, back) {
    stage.classList.add("call-paper");
    name.textContent = label;
    line.textContent = "";
    controls.replaceChildren();
    choice("返回通话", back);
    const paper = node("div", "", "call-document");
    paper.tabIndex = -1;
    draw(paper);
    box.append(paper);
    paper.focus();
  }
  function showMessage(image) {
    const message = node("figure", "", "call-message");
    message.setAttribute("role", "status");
    message.append(image, node("figcaption", "短信已存入档案袋 · 调查线索"));
    box.before(message);
    hang.focus({preventScroll: true});
  }
  const scene = {say, choice, controls, hangUp, playerSays, documentView, showMessage};
  function answer() {
    stopRingback();
    if (contact.unanswered || !speaker) {
      state.textContent = "无人接听";
      hang.focus();
      return;
    }
    state.textContent = "通话中";
    dialog.classList.remove("call-status-only");
    stage.append(portrait, box);
    portrait.src = "assets/phone-silhouettes/" + speaker.portrait + ".webp";
    portrait.hidden = false;
    if (id === "linhua") {
      title.textContent = speaker.name;
      return kattyCall(scene);
    }
    if (id === "qufamily") return quFamilyCall(scene);
    if (id === "group") {
      say(speaker.name, [contact.initial], () => {
        if (!ending) choice("告诉表叔，林一发帖说自己被困了", () => finishCase("group", id));
      });
      return;
    }
    if (id === "police") policeCall(scene);
  }
  function close() {
    clearTimeout(ringTimer);
    stopRingback();
    dialog.querySelectorAll("audio, video").forEach(media => media.pause());
    dialog.close();
    dialog.remove();
  }
  return {close};
}
