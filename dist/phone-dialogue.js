"use strict";

const phoneSpeakers = {
  police: {name: "接警员", portrait: "dispatcher"},
  linhua: {name: "Katty", portrait: "katty"},
  group: {name: "林博览", portrait: "lin-bolan"},
  qufamily: {name: "曲连杰的姐姐", portrait: "qu-sister"},
};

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
  const scene = {say, choice, controls, hangUp, playerSays, documentView};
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
    if (id === "linhua") return kattyCall(scene);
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
