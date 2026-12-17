"use strict";

let blogPianoAudio;
let blogPianoTimbre;

function soundBlogPiano(midi, onUnavailable) {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) {
    onUnavailable();
    return;
  }
  if (!blogPianoAudio) {
    blogPianoAudio = new Audio();
    // The hammer brings out the upper partials briefly at the start of each note.
    const partials = Float32Array.of(0, 1, .48, .32, .13, .16, .06, .055, .045, .024);
    blogPianoTimbre = blogPianoAudio.createPeriodicWave(new Float32Array(partials.length), partials);
  }
  const audio = blogPianoAudio;
  if (audio.state !== "running") audio.resume().catch(onUnavailable);
  const start = audio.currentTime;
  const frequency = 440 * 2 ** ((midi - 69) / 12);
  const hammer = audio.createBiquadFilter();
  hammer.type = "lowpass";
  hammer.Q.value = .4;
  hammer.frequency.setValueAtTime(frequency * 11, start);
  hammer.frequency.exponentialRampToValueAtTime(frequency * 2.6, start + .45);
  const volume = audio.createGain();
  volume.gain.setValueAtTime(.0001, start);
  volume.gain.exponentialRampToValueAtTime(.17, start + .008);
  volume.gain.exponentialRampToValueAtTime(.065, start + .23);
  volume.gain.exponentialRampToValueAtTime(.0001, start + 2.4);
  const damper = audio.createGain();
  hammer.connect(volume).connect(damper).connect(audio.destination);
  const strings = [-2, 2].map(cents => {
    const string = audio.createOscillator();
    string.setPeriodicWave(blogPianoTimbre);
    string.frequency.value = frequency;
    string.detune.value = cents;
    string.connect(hammer);
    string.start(start);
    string.stop(start + 2.42);
    return string;
  });
  return () => {
    const release = Math.max(start + .045, audio.currentTime);
    damper.gain.setTargetAtTime(0, release, .035);
    for (const string of strings) string.stop(Math.min(start + 2.42, release + .2));
  };
}

function buildBlogPiano(onMelody) {
  const piano = node("figure", "", "blog-piano");
  const viewport = node("div", "", "blog-piano-viewport");
  const keys = node("div", "", "blog-piano-keys");
  keys.setAttribute("role", "group");
  keys.setAttribute("aria-label", "练习钢琴，从低音 5 到高音 5");
  const hint = node("figcaption");
  hint.append(node("span", "点琴键试弹。数字下方的点表示低音，上方的点表示高音。", "piano-touch-hint"),
    node("span", "左右滑动琴键可查看整个音域。", "piano-scroll-hint"));
  const whiteNotes = [55, 57, 59, 60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79];
  const bindings = "ZXC1234567QWERT";
  keys.style.setProperty("--white-keys", whiteNotes.length);
  const active = new Map();
  const shortcuts = new Map();
  // 《潜伏》照片上的简谱。低音 6 只在开头出现，弹错时可直接从它重新开始。
  const melody = [57, 60, 60, 60, 60, 62, 55, 64, 64];
  let matched = 0;

  function liftAll() {
    for (const input of active.keys()) lift(input);
  }
  function press(key, input) {
    if (active.has(input)) return;
    const midi = Number(key.dataset.midi);
    const release = soundBlogPiano(midi, () => {
      hint.textContent = "当前浏览器无法播放琴声。请在支持网页音频的浏览器中打开。";
    });
    if (!active.size) {
      window.addEventListener("blur", liftAll);
      window.addEventListener("hashchange", liftAll);
    }
    active.set(input, {key, release});
    key.classList.add("is-playing");
    if (matched < melody.length) {
      matched = midi === melody[matched] ? matched + 1 : Number(midi === melody[0]);
      if (matched === melody.length) onMelody();
    }
  }
  function lift(input) {
    const voice = active.get(input);
    if (!voice) return;
    voice.release?.();
    active.delete(input);
    if (!active.size) {
      window.removeEventListener("blur", liftAll);
      window.removeEventListener("hashchange", liftAll);
    }
    if (![...active.values()].some(other => other.key === voice.key)) voice.key.classList.remove("is-playing");
  }
  function addKey(midi, index, raised) {
    const degree = String((index + 4) % 7 + 1);
    const octave = midi < 60 ? "低音" : midi < 72 ? "中音" : "高音";
    const octaveMark = midi < 60 ? "\u0323" : midi < 72 ? "" : "\u0307";
    const binding = bindings[index];
    const key = button(raised ? "" : degree + octaveMark);
    key.className = raised ? "piano-black" : "piano-white";
    key.setAttribute("aria-label", octave + (raised ? "升 " : " ") + degree);
    key.setAttribute("aria-keyshortcuts", (raised ? "Shift+" : "") + binding);
    key.dataset.midi = midi;
    if (raised) key.style.left = (index + 1) / whiteNotes.length * 100 + "%";
    shortcuts.set((raised ? "#" : "") + binding, key);
    key.addEventListener("pointerdown", event => {
      if (event.button !== 0) return;
      key.setPointerCapture(event.pointerId);
      press(key, event.pointerId);
    });
    key.addEventListener("pointerup", event => lift(event.pointerId));
    key.addEventListener("pointercancel", event => lift(event.pointerId));
    key.addEventListener("lostpointercapture", event => lift(event.pointerId));
    key.addEventListener("click", event => {
      if (event.detail === 0) {
        press(key, "activate");
        lift("activate");
      }
    });
    keys.append(key);
  }
  whiteNotes.forEach((midi, index) => {
    addKey(midi, index, false);
    if (whiteNotes[index + 1] === midi + 2) addKey(midi + 1, index, true);
  });
  function shortcutKey(event) {
    const binding = /^(?:Key|Digit|Numpad)([A-Z1-7])$/.exec(event.code);
    if (binding) return shortcuts.get((event.shiftKey ? "#" : "") + binding[1]);
    if (["Enter", " "].includes(event.key)) return event.target.closest("button[data-midi]");
  }
  piano.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
    const key = shortcutKey(event);
    if (!key) return;
    event.preventDefault();
    if (!event.repeat) {
      const bounds = key.getBoundingClientRect();
      const frame = viewport.getBoundingClientRect();
      if (bounds.left < frame.left) viewport.scrollLeft += bounds.left - frame.left;
      else if (bounds.right > frame.right) viewport.scrollLeft += bounds.right - frame.right;
      press(key, event.code);
    }
  });
  piano.addEventListener("keyup", event => {
    if (active.has(event.code)) {
      event.preventDefault();
      lift(event.code);
    }
  });
  piano.addEventListener("focusout", event => {
    if (!piano.contains(event.relatedTarget)) liftAll();
  });
  viewport.append(keys);
  piano.append(viewport, hint);
  return piano;
}
