let teardownCourse = function () {};

function mountCourse(course, lessonNumber) {
  teardownCourse();
  const programs = course === "advanced" ? window.PROGRAMS_ADVANCED : window.PROGRAMS_BASIC;
  const program = programs && programs[String(lessonNumber)];
  const zh = () => document.body.dataset.lang !== "en";
  const wrap = document.createElement("div");
  wrap.className = "play";
  wrap.innerHTML = `
    <div class="frame"><div class="stage-fit"><div class="stage">
      <img class="bg" alt="">
      <canvas class="pen" width="480" height="360"></canvas>
      <div class="monitors"></div>
    </div><p class="say" hidden></p></div></div>
    <form class="ask" hidden>
      <p></p>
      <input autocomplete="off">
      <button type="submit">✓</button>
    </form>
    <div class="controls">
      <button class="flag" type="button"><svg viewBox="0 0 48 48" aria-hidden="true"><rect x="11" y="7" width="5" height="34" rx="1" fill="#fff"/><path fill="#fff" d="M17 8h22l-5 8 5 8H17z"/></svg></button>
      <button class="text-btn" type="button"></button>
    </div>
    <div class="pad" hidden>
      <button type="button" data-key="arrowup" aria-label="up">↑</button>
      <button type="button" data-key="arrowleft" aria-label="left">←</button>
      <button type="button" data-key="arrowdown" aria-label="down">↓</button>
      <button type="button" data-key="arrowright" aria-label="right">→</button>
    </div>
    <p class="note" aria-live="polite"></p>`;

  const fitEl = wrap.querySelector(".stage-fit");
  const stage = wrap.querySelector(".stage");
  const bg = wrap.querySelector(".bg");
  const pen = wrap.querySelector(".pen");
  const penCtx = pen.getContext("2d");
  const monitorsEl = wrap.querySelector(".monitors");
  const say = wrap.querySelector(".say");
  const ask = wrap.querySelector(".ask");
  const askText = ask.querySelector("p");
  const answerInput = ask.querySelector("input");
  const flag = wrap.querySelector(".flag");
  const again = wrap.querySelector(".text-btn");
  const pad = wrap.querySelector(".pad");
  const note = wrap.querySelector(".note");
  const keys = new Set();
  const mouse = { x: 0, y: 0, down: false };
  let answer = "";
  let speaker = null;
  let askWait = null;
  let threads = [];
  let instances = [];
  let clones = 0;
  let zTop = 20;
  let raf = 0;
  let last = 0;
  let timerStart = 0;
  let generation = 0;
  let running = false;

  flag.setAttribute("aria-label", zh() ? "绿旗，开始" : "Green flag, start");
  again.textContent = zh() ? "再来一次" : "Play again";

  if (!program) {
    note.textContent = zh()
      ? "这一课请下载作品，用 Scratch 打开。下面是这一课的步骤。"
      : "Download this lesson and open it in Scratch. The steps are below.";
    teardownCourse = function () {};
    return wrap;
  }

  const blob = JSON.stringify(program);
  if (/up arrow|down arrow|left arrow|right arrow/.test(blob)) pad.hidden = false;

  const stageHome = program.stage || { costumes: [], scripts: [], vars: {}, lists: {}, sounds: {}, procs: {}, backdrop: 0 };
  const spriteHomes = program.sprites || [];

  function freshStage() {
    return {
      isStage: true,
      name: stageHome.name || "Stage",
      costumes: stageHome.costumes || [],
      sounds: stageHome.sounds || {},
      scripts: stageHome.scripts || [],
      procs: stageHome.procs || {},
      vars: JSON.parse(JSON.stringify(stageHome.vars || {})),
      lists: JSON.parse(JSON.stringify(stageHome.lists || {})),
      backdrop: stageHome.backdrop || 0,
      dead: false
    };
  }

  function freshSprite(source, index) {
    const img = document.createElement("img");
    img.className = "actor";
    img.alt = "";
    img.style.pointerEvents = "auto";
    stage.append(img);
    const sprite = {
      isStage: false,
      isClone: false,
      name: source.name,
      costumes: source.costumes || [],
      sounds: source.sounds || {},
      scripts: source.scripts || [],
      procs: source.procs || {},
      vars: JSON.parse(JSON.stringify(source.vars || {})),
      lists: JSON.parse(JSON.stringify(source.lists || {})),
      x: source.x || 0,
      y: source.y || 0,
      dir: source.dir == null ? 90 : source.dir,
      size: source.size == null ? 100 : source.size,
      costume: source.costume || 0,
      rot: source.rot || "all around",
      visible: source.visible !== false,
      effects: {},
      penDown: false,
      penColor: "#4c97ff",
      penSize: 1,
      penHue: 200,
      el: img,
      z: index + 1,
      dead: false
    };
    sprite.proto = sprite;
    img.addEventListener("pointerdown", (event) => {
      event.stopPropagation();
      mouse.down = true;
      if (running) startHats(sprite, "click");
    });
    return sprite;
  }

  let stageObj = null;

  function costumeOf(sprite) {
    const list = sprite.costumes || [];
    if (!list.length) return { src: "", w: 40, h: 40, cx: 20, cy: 20, name: "" };
    const index = ((sprite.costume % list.length) + list.length) % list.length;
    return list[index];
  }

  function paint(sprite) {
    if (!sprite.el) return;
    const costume = costumeOf(sprite);
    const scale = (sprite.size || 100) / 100;
    const width = costume.w * scale;
    const height = costume.h * scale;
    const cx = costume.cx * scale;
    const cy = costume.cy * scale;
    if (costume.src && sprite.el.dataset.costume !== costume.src) {
      sprite.el.src = costume.src;
      sprite.el.dataset.costume = costume.src;
    }
    sprite.el.style.width = width + "px";
    sprite.el.style.height = height + "px";
    sprite.el.style.left = (sprite.x + 240 - cx) + "px";
    sprite.el.style.top = (180 - sprite.y - cy) + "px";
    sprite.el.style.transformOrigin = cx + "px " + cy + "px";
    sprite.el.style.zIndex = String(sprite.z || 1);
    let flip = 1;
    let rotation = 0;
    if (sprite.rot === "left-right") {
      if (Math.sin(sprite.dir * Math.PI / 180) < -0.01) flip = -1;
    } else if (sprite.rot !== "don't rotate") {
      rotation = sprite.dir - 90;
    }
    sprite.el.style.transform = "rotate(" + rotation + "deg) scaleX(" + flip + ")";
    const ghost = sprite.effects.ghost || 0;
    const brightness = sprite.effects.brightness || 0;
    const color = sprite.effects.color || 0;
    sprite.el.style.opacity = String(Math.max(0, 1 - ghost / 100));
    sprite.el.style.filter = (brightness || color)
      ? "brightness(" + ((100 + brightness) / 100) + ") hue-rotate(" + (color * 1.8) + "deg)"
      : "none";
    sprite.el.style.display = sprite.visible && !sprite.dead ? "block" : "none";
    if (speaker === sprite && !say.hidden) placeSay();
  }

  function paintBackdrop() {
    const list = stageObj.costumes || [];
    const costume = list.length ? list[((stageObj.backdrop % list.length) + list.length) % list.length] : null;
    if (costume && costume.src) {
      if (bg.dataset.costume !== costume.src) {
        bg.src = costume.src;
        bg.dataset.costume = costume.src;
      }
      bg.hidden = false;
    } else {
      bg.removeAttribute("src");
      bg.hidden = true;
    }
  }

  function boundsOf(sprite, inset) {
    const costume = costumeOf(sprite);
    const scale = (sprite.size || 100) / 100;
    const width = costume.w * scale;
    const height = costume.h * scale;
    const cx = costume.cx * scale;
    const cy = costume.cy * scale;
    const box = {
      left: sprite.x - cx,
      right: sprite.x - cx + width,
      top: sprite.y + cy,
      bottom: sprite.y + cy - height
    };
    const padX = (box.right - box.left) * inset;
    const padY = (box.top - box.bottom) * inset;
    return {
      left: box.left + padX,
      right: box.right - padX,
      top: box.top - padY,
      bottom: box.bottom + padY
    };
  }

  function placeSay() {
    if (!speaker || !speaker.el || say.hidden) return;
    const scale = fitEl.clientWidth / 480;
    say.style.left = "0px";
    say.style.top = "0px";
    const width = say.offsetWidth;
    const height = say.offsetHeight;
    let left = (speaker.el.offsetLeft + speaker.el.offsetWidth * 0.5) * scale - width / 2;
    let top = speaker.el.offsetTop * scale - height - 4;
    left = Math.max(6, Math.min(left, fitEl.clientWidth - width - 6));
    top = Math.max(6, top);
    say.style.left = left + "px";
    say.style.top = top + "px";
  }

  function showSay(sprite, message) {
    speaker = sprite;
    say.textContent = message == null ? "" : String(message);
    say.hidden = false;
    placeSay();
  }

  function hideSay() {
    say.hidden = true;
    speaker = null;
  }

  function fit() {
    const scale = fitEl.clientWidth / 480 || 1;
    stage.style.transform = "scale(" + scale + ")";
    fitEl.style.height = (360 * scale) + "px";
    placeSay();
  }

  function scratchX(px) { return px - 240; }
  function canvasPoint(x, y) { return [x + 240, 180 - y]; }

  function penLine(sprite, x0, y0, x1, y1) {
    if (!sprite.penDown) return;
    const a = canvasPoint(x0, y0);
    const b = canvasPoint(x1, y1);
    penCtx.strokeStyle = sprite.penColor || "#4c97ff";
    penCtx.lineWidth = sprite.penSize || 1;
    penCtx.lineCap = "round";
    penCtx.beginPath();
    penCtx.moveTo(a[0], a[1]);
    penCtx.lineTo(b[0], b[1]);
    penCtx.stroke();
  }

  function moveSprite(sprite, x, y) {
    const x0 = sprite.x;
    const y0 = sprite.y;
    sprite.x = x;
    sprite.y = y;
    penLine(sprite, x0, y0, x, y);
  }

  function num(value) {
    if (typeof value === "boolean") return value ? 1 : 0;
    const n = Number(value);
    return Number.isFinite(n) ? n : 0;
  }

  function truth(value) {
    if (value === true) return true;
    if (value === false || value == null) return false;
    if (typeof value === "number") return value !== 0 && !Number.isNaN(value);
    const text = String(value).trim().toLowerCase();
    return text !== "" && text !== "0" && text !== "false";
  }

  function findVar(sprite, name) {
    if (sprite && sprite.vars && Object.prototype.hasOwnProperty.call(sprite.vars, name)) return sprite.vars;
    if (stageObj && stageObj.vars && Object.prototype.hasOwnProperty.call(stageObj.vars, name)) return stageObj.vars;
    if (sprite && sprite.vars) return sprite.vars;
    return stageObj.vars;
  }

  function findList(sprite, name) {
    if (sprite && sprite.lists && Object.prototype.hasOwnProperty.call(sprite.lists, name)) return sprite.lists[name];
    if (stageObj && stageObj.lists && Object.prototype.hasOwnProperty.call(stageObj.lists, name)) return stageObj.lists[name];
    if (sprite) {
      if (!sprite.lists) sprite.lists = {};
      sprite.lists[name] = sprite.lists[name] || [];
      return sprite.lists[name];
    }
    stageObj.lists[name] = stageObj.lists[name] || [];
    return stageObj.lists[name];
  }

  function listIndex(list, index) {
    if (index === "last") return list.length;
    if (index === "random" || index === "any") return 1 + Math.floor(Math.random() * list.length);
    const n = Math.round(num(index));
    return n;
  }

  function originals() {
    return instances.filter((sprite) => !sprite.isStage && !sprite.isClone && !sprite.dead);
  }

  function spriteByName(name) {
    return originals().find((sprite) => sprite.name === name) || instances.find((sprite) => sprite.name === name && !sprite.dead);
  }

  function touching(sprite, target) {
    if (!sprite || sprite.dead || sprite.visible === false) return false;
    const name = String(target || "");
    if (name === "_mouse_") {
      const box = boundsOf(sprite, 0);
      return mouse.x >= box.left && mouse.x <= box.right && mouse.y <= box.top && mouse.y >= box.bottom;
    }
    if (name === "_edge_") {
      const box = boundsOf(sprite, 0);
      return box.left < -240 || box.right > 240 || box.top > 180 || box.bottom < -180;
    }
    const other = instances.find((item) => item !== sprite && !item.dead && item.visible !== false && item.name === name);
    if (!other) return false;
    const a = boundsOf(sprite, 0.12);
    const b = boundsOf(other, 0.12);
    return a.left < b.right && a.right > b.left && a.bottom < b.top && a.top > b.bottom;
  }

  function colorAt(x, y) {
    const px = Math.round(x + 240);
    const py = Math.round(180 - y);
    if (px < 0 || py < 0 || px >= 480 || py >= 360) return null;
    try {
      const pixel = penCtx.getImageData(px, py, 1, 1).data;
      return pixel;
    } catch (error) {
      return null;
    }
  }

  function sameColor(pixel, color) {
    if (!pixel) return false;
    const hex = String(color || "").replace("#", "");
    if (hex.length < 6) return false;
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return Math.abs(pixel[0] - r) < 30 && Math.abs(pixel[1] - g) < 30 && Math.abs(pixel[2] - b) < 30 && pixel[3] > 20;
  }

  function evalRep(sprite, node) {
    if (node == null) return "";
    if (typeof node !== "object") return node;
    if (!Array.isArray(node)) return "";
    const op = node[0];
    const a = evalRep(sprite, node[1]);
    const b = evalRep(sprite, node[2]);
    if (op === "add") return num(a) + num(b);
    if (op === "sub") return num(a) - num(b);
    if (op === "mul") return num(a) * num(b);
    if (op === "div") return num(b) === 0 ? Infinity : num(a) / num(b);
    if (op === "join") return String(a == null ? "" : a) + String(b == null ? "" : b);
    if (op === "random") {
      const from = num(a);
      const to = num(b);
      const lo = Math.min(from, to);
      const hi = Math.max(from, to);
      if (Number.isInteger(from) && Number.isInteger(to)) return lo + Math.floor(Math.random() * (hi - lo + 1));
      return lo + Math.random() * (hi - lo);
    }
    if (op === "eq") return String(a) === String(b) || (Number.isFinite(num(a)) && Number.isFinite(Number(b)) && String(a) !== "" && String(b) !== "" && num(a) === num(b));
    if (op === "lt") return num(a) < num(b);
    if (op === "gt") return num(a) > num(b);
    if (op === "and") return truth(a) && truth(b);
    if (op === "or") return truth(a) || truth(b);
    if (op === "not") return !truth(a);
    if (op === "round") return Math.round(num(a));
    if (op === "contains") return String(a).toLowerCase().includes(String(b).toLowerCase());
    if (op === "math") {
      const n = num(b);
      const name = String(a || "abs");
      const rad = n * Math.PI / 180;
      if (name === "abs") return Math.abs(n);
      if (name === "floor") return Math.floor(n);
      if (name === "ceiling") return Math.ceil(n);
      if (name === "sqrt") return Math.sqrt(n);
      if (name === "sin") return Math.sin(rad);
      if (name === "cos") return Math.cos(rad);
      if (name === "tan") return Math.tan(rad);
      if (name === "asin") return Math.asin(n) * 180 / Math.PI;
      if (name === "acos") return Math.acos(n) * 180 / Math.PI;
      if (name === "atan") return Math.atan(n) * 180 / Math.PI;
      if (name === "ln") return Math.log(n);
      if (name === "log") return Math.log(n) / Math.LN10;
      if (name === "e ^") return Math.exp(n);
      if (name === "10 ^") return 10 ** n;
      return Math.abs(n);
    }
    if (op === "var") {
      const bag = findVar(sprite, node[1]);
      return bag[node[1]];
    }
    if (op === "item") {
      const list = findList(sprite, node[2]);
      const index = listIndex(list, a);
      return list[index - 1] == null ? "" : list[index - 1];
    }
    if (op === "length") return findList(sprite, node[1]).length;
    if (op === "itemNum") {
      const list = findList(sprite, node[2]);
      const index = list.findIndex((item) => String(item) === String(a));
      return index < 0 ? 0 : index + 1;
    }
    if (op === "answer") return answer;
    if (op === "touch") return touching(sprite, a);
    if (op === "touchColor") {
      if (!sprite || sprite.isStage) return false;
      const box = boundsOf(sprite, 0.3);
      return [ [sprite.x, sprite.y], [box.left, box.top], [box.right, box.bottom] ].some((point) => sameColor(colorAt(point[0], point[1]), a));
    }
    if (op === "colorTouch") return false;
    if (op === "key") return keyDown(a);
    if (op === "mouseDown") return mouse.down;
    if (op === "mouseX") return mouse.x;
    if (op === "mouseY") return mouse.y;
    if (op === "timer") return (performance.now() - timerStart) / 1000;
    if (op === "x") return sprite && !sprite.isStage ? sprite.x : 0;
    if (op === "y") return sprite && !sprite.isStage ? sprite.y : 0;
    if (op === "dir") return sprite && !sprite.isStage ? sprite.dir : 90;
    if (op === "sizeRep") return sprite && !sprite.isStage ? sprite.size : 100;
    if (op === "costumeRep") {
      const costume = costumeOf(sprite);
      return node[1] === "name" ? costume.name : (sprite.costume || 0) + 1;
    }
    if (op === "backdropRep") {
      const list = stageObj.costumes || [];
      const costume = list[stageObj.backdrop] || { name: "" };
      return node[1] === "name" ? costume.name : stageObj.backdrop + 1;
    }
    if (op === "of") {
      const target = node[2] === "_stage_" ? stageObj : spriteByName(node[2]);
      if (!target) return 0;
      if (node[1] === "x position") return target.x || 0;
      if (node[1] === "y position") return target.y || 0;
      if (node[1] === "direction") return target.dir || 90;
      if (node[1] === "size") return target.size || 100;
      if (node[1] === "costume name") return costumeOf(target).name;
      if (node[1] === "costume #") return (target.costume || 0) + 1;
      return 0;
    }
    if (op === "arg") return "";
    return "";
  }

  function keyDown(name) {
    const value = String(name || "").toLowerCase();
    if (value === "any") return keys.size > 0;
    const map = { "space": " ", "up arrow": "arrowup", "down arrow": "arrowdown", "left arrow": "arrowleft", "right arrow": "arrowright", "enter": "enter" };
    return keys.has(map[value] || value);
  }

  function bounce(sprite) {
    const box = boundsOf(sprite, 0);
    const distLeft = Math.max(0, -240 - box.left);
    const distRight = Math.max(0, box.right - 240);
    const distTop = Math.max(0, box.top - 180);
    const distBottom = Math.max(0, -180 - box.bottom);
    let edge = "";
    let max = 0;
    if (distLeft > max) { max = distLeft; edge = "left"; }
    if (distRight > max) { max = distRight; edge = "right"; }
    if (distTop > max) { max = distTop; edge = "top"; }
    if (distBottom > max) { max = distBottom; edge = "bottom"; }
    if (!edge) return;
    const rad = sprite.dir * Math.PI / 180;
    let dx = Math.sin(rad);
    let dy = Math.cos(rad);
    if (edge === "left") dx = Math.max(0.2, Math.abs(dx));
    else if (edge === "right") dx = -Math.max(0.2, Math.abs(dx));
    else if (edge === "top") dy = -Math.max(0.2, Math.abs(dy));
    else dy = Math.max(0.2, Math.abs(dy));
    sprite.dir = Math.atan2(dx, dy) * 180 / Math.PI;
    const next = boundsOf(sprite, 0);
    if (next.left < -240) sprite.x += -240 - next.left;
    if (next.right > 240) sprite.x -= next.right - 240;
    if (next.top > 180) sprite.y -= next.top - 180;
    if (next.bottom < -180) sprite.y += -180 - next.bottom;
  }

  function switchCostume(sprite, value) {
    const list = sprite.costumes || [];
    if (typeof value === "number" || (typeof value === "string" && value !== "" && !Number.isNaN(Number(value)) && list.every((item) => item.name !== value))) {
      sprite.costume = Math.round(num(value)) - 1;
      return;
    }
    const index = list.findIndex((item) => item.name === value);
    if (index >= 0) sprite.costume = index;
  }

  function switchBackdrop(value) {
    const list = stageObj.costumes || [];
    let index = -1;
    if (typeof value === "number") index = Math.round(value) - 1;
    else index = list.findIndex((item) => item.name === value);
    if (index < 0 && value !== "" && !Number.isNaN(Number(value))) index = Math.round(num(value)) - 1;
    if (index < 0) return;
    stageObj.backdrop = index;
    paintBackdrop();
    instances.forEach((sprite) => {
      if (sprite.dead) return;
      (sprite.scripts || []).forEach((script) => {
        if (script.hat === "backdrop" && script.name === (list[index] && list[index].name)) startThread(sprite, script.ops);
      });
    });
  }

  function startThread(sprite, ops) {
    const thread = { sprite, stack: [{ ops: ops || [], i: 0, kind: "block" }], alive: true, wait: 0, glide: null, waitFor: null, gen: generation };
    threads.push(thread);
    return thread;
  }

  function startHats(sprite, hat, name) {
    (sprite.scripts || []).forEach((script) => {
      if (script.hat !== hat) return;
      if (name != null && script.name !== name) return;
      startThread(sprite, script.ops);
    });
  }

  function stopAll() {
    generation += 1;
    threads.forEach((thread) => { thread.alive = false; });
    threads = [];
    if (askWait) {
      const resume = askWait;
      askWait = null;
      resume("");
    }
    ask.hidden = true;
    hideSay();
  }

  function removeClone(sprite) {
    if (!sprite || !sprite.isClone) return;
    sprite.dead = true;
    if (sprite.el) sprite.el.remove();
    threads.forEach((thread) => {
      if (thread.sprite === sprite) thread.alive = false;
    });
    clones = Math.max(0, clones - 1);
  }

  function spawnClone(source) {
    if (!source || source.isStage || clones >= 240) return null;
    const img = document.createElement("img");
    img.className = "actor";
    img.alt = "";
    img.style.pointerEvents = "auto";
    stage.append(img);
    const clone = {
      isStage: false,
      isClone: true,
      name: source.name,
      costumes: source.costumes,
      sounds: source.sounds,
      scripts: source.proto ? source.proto.scripts : source.scripts,
      procs: source.procs,
      vars: JSON.parse(JSON.stringify(source.vars || {})),
      lists: source.lists,
      x: source.x,
      y: source.y,
      dir: source.dir,
      size: source.size,
      costume: source.costume,
      rot: source.rot,
      visible: source.visible,
      effects: Object.assign({}, source.effects),
      penDown: false,
      penColor: source.penColor,
      penSize: source.penSize,
      penHue: source.penHue,
      el: img,
      z: ++zTop,
      dead: false,
      proto: source.proto || source
    };
    img.addEventListener("pointerdown", (event) => {
      event.stopPropagation();
      mouse.down = true;
      if (running) startHats(clone, "click");
    });
    instances.push(clone);
    clones += 1;
    paint(clone);
    startHats(clone, "clone");
    return clone;
  }

  function broadcast(name, fromThread, wait) {
    const born = [];
    instances.forEach((sprite) => {
      if (sprite.dead) return;
      (sprite.scripts || []).forEach((script) => {
        if (script.hat === "broadcast" && script.name === name) born.push(startThread(sprite, script.ops));
      });
    });
    if (wait && fromThread) fromThread.waitFor = born;
  }

  function playSound(sprite, name) {
    const src = (sprite.sounds && sprite.sounds[name]) || (stageObj.sounds && stageObj.sounds[name]);
    if (!src) return;
    const audio = new Audio(src);
    audio.play().catch(() => {});
  }

  function stamp(sprite) {
    if (!sprite.el || !sprite.el.complete || !sprite.el.naturalWidth) return;
    const costume = costumeOf(sprite);
    const scale = (sprite.size || 100) / 100;
    const width = costume.w * scale;
    const height = costume.h * scale;
    const point = canvasPoint(sprite.x, sprite.y);
    penCtx.save();
    penCtx.translate(point[0], point[1]);
    if (sprite.rot === "left-right" && Math.sin(sprite.dir * Math.PI / 180) < -0.01) penCtx.scale(-1, 1);
    else if (sprite.rot !== "don't rotate" && sprite.rot !== "left-right") penCtx.rotate((sprite.dir - 90) * Math.PI / 180);
    penCtx.drawImage(sprite.el, -costume.cx * scale, -costume.cy * scale, width, height);
    penCtx.restore();
  }

  function runOp(thread, op) {
    const sprite = thread.sprite;
    const kind = op[0];
    if (kind === "go") moveSprite(sprite, num(evalRep(sprite, op[1])), num(evalRep(sprite, op[2])));
    else if (kind === "move") {
      const steps = num(evalRep(sprite, op[1]));
      const rad = sprite.dir * Math.PI / 180;
      moveSprite(sprite, sprite.x + Math.sin(rad) * steps, sprite.y + Math.cos(rad) * steps);
    } else if (kind === "point") sprite.dir = num(evalRep(sprite, op[1]));
    else if (kind === "turn") sprite.dir += num(evalRep(sprite, op[1]));
    else if (kind === "dxy") {
      const amount = num(evalRep(sprite, op[2]));
      if (op[1] === "x") moveSprite(sprite, sprite.x + amount, sprite.y);
      else moveSprite(sprite, sprite.x, sprite.y + amount);
    } else if (kind === "setx") moveSprite(sprite, num(evalRep(sprite, op[1])), sprite.y);
    else if (kind === "sety") moveSprite(sprite, sprite.x, num(evalRep(sprite, op[1])));
    else if (kind === "rot") sprite.rot = op[1] || "all around";
    else if (kind === "edge") bounce(sprite);
    else if (kind === "glide") {
      const secs = Math.max(0, num(evalRep(sprite, op[1])));
      thread.glide = { x0: sprite.x, y0: sprite.y, x1: num(evalRep(sprite, op[2])), y1: num(evalRep(sprite, op[3])), t: 0, dur: Math.max(0.05, secs) };
      thread.wait = thread.glide.dur;
      return "wait";
    } else if (kind === "goto") {
      const target = String(evalRep(sprite, op[1]) || op[1] || "");
      if (target === "_mouse_") moveSprite(sprite, mouse.x, mouse.y);
      else if (target === "_random_") moveSprite(sprite, Math.random() * 480 - 240, Math.random() * 360 - 180);
      else {
        const other = spriteByName(target);
        if (other) moveSprite(sprite, other.x, other.y);
      }
    } else if (kind === "pointTo") {
      const target = String(evalRep(sprite, op[1]) || op[1] || "");
      let x = mouse.x;
      let y = mouse.y;
      if (target !== "_mouse_") {
        const other = spriteByName(target);
        if (other) { x = other.x; y = other.y; }
      }
      sprite.dir = Math.atan2(x - sprite.x, y - sprite.y) * 180 / Math.PI;
    } else if (kind === "costume") switchCostume(sprite, evalRep(sprite, op[1]));
    else if (kind === "next") sprite.costume = (sprite.costume || 0) + 1;
    else if (kind === "show") sprite.visible = true;
    else if (kind === "hide") sprite.visible = false;
    else if (kind === "size") sprite.size = num(evalRep(sprite, op[1]));
    else if (kind === "chgSize") sprite.size += num(evalRep(sprite, op[1]));
    else if (kind === "effect") sprite.effects[op[1]] = num(evalRep(sprite, op[2]));
    else if (kind === "chgEffect") sprite.effects[op[1]] = (sprite.effects[op[1]] || 0) + num(evalRep(sprite, op[2]));
    else if (kind === "clearEffects") sprite.effects = {};
    else if (kind === "say") {
      showSay(sprite, evalRep(sprite, op[1]));
      const secs = num(op[2]);
      if (secs > 0) { thread.wait = secs; return "wait"; }
    } else if (kind === "backdrop") switchBackdrop(evalRep(sprite, op[1]));
    else if (kind === "nextBackdrop") {
      const list = stageObj.costumes || [];
      if (list.length) switchBackdrop((stageObj.backdrop + 1) % list.length + 1);
    } else if (kind === "layer") {
      if (op[1] === "front" || op[1] === "forward") sprite.z = ++zTop;
      else sprite.z = 0;
    } else if (kind === "wait") {
      thread.wait = Math.max(0.016, num(evalRep(sprite, op[1])));
      return "wait";
    } else if (kind === "repeat") {
      thread.stack.push({ ops: op[2] || [], i: 0, kind: "repeat", left: Math.max(0, Math.round(num(evalRep(sprite, op[1])))) });
    } else if (kind === "forever") {
      thread.stack.push({ ops: op[1] || [], i: 0, kind: "forever" });
    } else if (kind === "if") {
      if (truth(evalRep(sprite, op[1]))) thread.stack.push({ ops: op[2] || [], i: 0, kind: "block" });
    } else if (kind === "ifelse") {
      thread.stack.push({ ops: (truth(evalRep(sprite, op[1])) ? op[2] : op[3]) || [], i: 0, kind: "block" });
    } else if (kind === "repeatUntil") {
      thread.stack.push({ ops: op[2] || [], i: 0, kind: "until", cond: op[1] });
    } else if (kind === "waitUntil") {
      if (!truth(evalRep(sprite, op[1]))) {
        thread.stack[thread.stack.length - 1].i -= 1;
        thread.wait = 0.05;
        return "wait";
      }
    } else if (kind === "stop") {
      const option = String(op[1] || "all");
      if (option.indexOf("other") >= 0) {
        threads.forEach((item) => { if (item !== thread && item.sprite === sprite) item.alive = false; });
      } else if (option.indexOf("this") >= 0) {
        thread.alive = false;
        return "stop";
      } else {
        stopAll();
        return "stop";
      }
    } else if (kind === "clone") {
      const target = String(evalRep(sprite, op[1]) || op[1] || "_myself_");
      const source = target === "_myself_" ? sprite : spriteByName(target);
      if (source) spawnClone(source);
    } else if (kind === "deleteClone") {
      removeClone(sprite);
      thread.alive = false;
      return "stop";
    } else if (kind === "broadcast") broadcast(String(evalRep(sprite, op[1]) || ""), thread, false);
    else if (kind === "broadcastWait") {
      broadcast(String(evalRep(sprite, op[1]) || ""), thread, true);
      return "wait";
    } else if (kind === "setVar") {
      const bag = findVar(sprite, op[1]);
      bag[op[1]] = evalRep(sprite, op[2]);
    } else if (kind === "addVar") {
      const bag = findVar(sprite, op[1]);
      bag[op[1]] = num(bag[op[1]]) + num(evalRep(sprite, op[2]));
    } else if (kind === "listAdd") findList(sprite, op[1]).push(evalRep(sprite, op[2]));
    else if (kind === "listDelete") {
      const list = findList(sprite, op[1]);
      const index = listIndex(list, evalRep(sprite, op[2]));
      if (String(op[2]) === "all") list.length = 0;
      else if (index >= 1 && index <= list.length) list.splice(index - 1, 1);
    } else if (kind === "listClear") findList(sprite, op[1]).length = 0;
    else if (kind === "listInsert") {
      const list = findList(sprite, op[1]);
      const index = listIndex(list, evalRep(sprite, op[2]));
      list.splice(Math.max(0, index - 1), 0, evalRep(sprite, op[3]));
    } else if (kind === "penClear") penCtx.clearRect(0, 0, 480, 360);
    else if (kind === "penDown") sprite.penDown = true;
    else if (kind === "penUp") sprite.penDown = false;
    else if (kind === "stamp") stamp(sprite);
    else if (kind === "penColor") {
      const color = evalRep(sprite, op[1]);
      sprite.penColor = typeof color === "string" && color.indexOf("#") === 0 ? color : "#4c97ff";
    } else if (kind === "penSize") sprite.penSize = num(evalRep(sprite, op[1]));
    else if (kind === "penChange") {
      sprite.penHue = (sprite.penHue + num(evalRep(sprite, op[2]))) % 360;
      sprite.penColor = "hsl(" + sprite.penHue + " 80% 50%)";
    } else if (kind === "sound") playSound(sprite, String(evalRep(sprite, op[1]) || ""));
    else if (kind === "ask") {
      askText.textContent = String(evalRep(sprite, op[1]) || "");
      answerInput.value = "";
      ask.hidden = false;
      answerInput.focus();
      thread.wait = 9999;
      askWait = (value) => {
        answer = value;
        thread.wait = 0;
      };
      return "wait";
    } else if (kind === "resetTimer") timerStart = performance.now();
    else if (kind === "call") {
      const body = (sprite.procs && sprite.procs[op[1]]) || [];
      if (body.length) thread.stack.push({ ops: body, i: 0, kind: "block" });
    }
    return "";
  }

  function schedule() {
    raf = setTimeout(() => tick(performance.now()), 32);
  }

  function tick(now) {
    try {
    const dt = Math.min(1, last ? (now - last) / 1000 : 0.032);
    last = now;
    threads.forEach((thread) => {
      if (!thread.alive || thread.gen !== generation) {
        thread.alive = false;
        return;
      }
      if (thread.glide) {
        const glide = thread.glide;
        glide.t += dt;
        const p = Math.min(1, glide.t / glide.dur);
        moveSprite(thread.sprite, glide.x0 + (glide.x1 - glide.x0) * p, glide.y0 + (glide.y1 - glide.y0) * p);
        if (p >= 1) thread.glide = null;
      }
      if (thread.wait > 0) {
        thread.wait -= dt;
        return;
      }
      if (thread.waitFor) {
        thread.waitFor = thread.waitFor.filter((item) => item.alive);
        if (thread.waitFor.length) return;
        thread.waitFor = null;
      }
      let guard = 0;
      while (thread.alive && guard < 2000) {
        guard += 1;
        const frame = thread.stack[thread.stack.length - 1];
        if (!frame) { thread.alive = false; break; }
        if (frame.kind === "repeat" && frame.i === 0 && frame.left <= 0) {
          thread.stack.pop();
          continue;
        }
        if (frame.kind === "until" && frame.i === 0 && truth(evalRep(thread.sprite, frame.cond))) {
          thread.stack.pop();
          continue;
        }
        if (frame.i >= frame.ops.length) {
          if (frame.kind === "forever" || frame.kind === "until") {
            frame.i = 0;
            break;
          }
          if (frame.kind === "repeat") {
            frame.left -= 1;
            if (frame.left > 0) { frame.i = 0; break; }
          }
          thread.stack.pop();
          continue;
        }
        const op = frame.ops[frame.i++];
        if (!op) continue;
        const signal = runOp(thread, op);
        if (signal === "wait" || signal === "stop") break;
      }
    });
    threads = threads.filter((thread) => thread.alive);
    instances.forEach((sprite) => { if (!sprite.isStage && !sprite.dead) paint(sprite); });
    monitorsEl.replaceChildren();
    (program.monitors || []).forEach((monitor) => {
      const owner = monitor.sprite ? spriteByName(monitor.sprite) : stageObj;
      const bag = owner && owner.vars;
      if (!bag || !Object.prototype.hasOwnProperty.call(bag, monitor.name)) return;
      const row = document.createElement("p");
      row.textContent = monitor.name + " " + bag[monitor.name];
      monitorsEl.append(row);
    });
    } catch (error) {
      window.__courseError = String(error && error.stack || error);
    } finally {
      schedule();
    }
  }

  function resetWorld() {
    stopAll();
    generation += 1;
    instances.forEach((sprite) => { if (sprite.el) sprite.el.remove(); });
    instances = [];
    clones = 0;
    penCtx.clearRect(0, 0, 480, 360);
    stageObj = freshStage();
    instances.push(stageObj);
    spriteHomes.forEach((source, index) => instances.push(freshSprite(source, index)));
    paintBackdrop();
    instances.forEach((sprite) => { if (!sprite.isStage) paint(sprite); });
    answer = "";
    timerStart = performance.now();
    running = true;
    note.textContent = zh() ? "点绿旗，先看一遍。" : "Click the green flag and watch it once.";
    instances.forEach((sprite) => startHats(sprite, "flag"));
    if (raf) clearTimeout(raf);
    raf = 0;
    tick(performance.now());
  }

  function onKeyDown(event) {
    if (event.repeat) return;
    if (event.target && (event.target.tagName === "INPUT" || event.target.tagName === "TEXTAREA")) return;
    keys.add(event.key.toLowerCase());
    if (!running) return;
    const name = event.key.length === 1 ? event.key.toLowerCase() : ({ "arrowup": "up arrow", "arrowdown": "down arrow", "arrowleft": "left arrow", "arrowright": "right arrow", " ": "space" })[event.key.toLowerCase()];
    if (!name) return;
    instances.forEach((sprite) => {
      if (!sprite.dead) startHats(sprite, "key", name);
    });
  }
  function onKeyUp(event) { keys.delete(event.key.toLowerCase()); }

  function onPointerMove(event) {
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouse.x = ((event.clientX - rect.left) / rect.width) * 480 - 240;
    mouse.y = 180 - ((event.clientY - rect.top) / rect.height) * 360;
  }
  function onPointerDown() { mouse.down = true; }
  function onPointerUp() { mouse.down = false; }

  pad.querySelectorAll("button").forEach((button) => {
    const key = button.dataset.key;
    const down = (event) => { event.preventDefault(); keys.add(key); button.classList.add("held"); };
    const up = () => { keys.delete(key); button.classList.remove("held"); };
    button.addEventListener("pointerdown", down);
    button.addEventListener("pointerup", up);
    button.addEventListener("pointerleave", up);
  });

  ask.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = answerInput.value;
    ask.hidden = true;
    if (askWait) {
      const resume = askWait;
      askWait = null;
      resume(value);
    }
  });

  flag.addEventListener("click", resetWorld);
  again.addEventListener("click", resetWorld);
  window.addEventListener("resize", fit);
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  stage.addEventListener("pointermove", onPointerMove);
  stage.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("pointerup", onPointerUp);

  stageObj = freshStage();
  instances.push(stageObj);
  spriteHomes.forEach((source, index) => instances.push(freshSprite(source, index)));
  paintBackdrop();
  instances.forEach((sprite) => { if (!sprite.isStage) paint(sprite); });
  fit();
  note.textContent = zh() ? "点绿旗，先看一遍。" : "Click the green flag and watch it once.";

  teardownCourse = function () {
    clearTimeout(raf);
    raf = 0;
    window.removeEventListener("resize", fit);
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("keyup", onKeyUp);
    window.removeEventListener("pointerup", onPointerUp);
    stopAll();
    teardownCourse = function () {};
  };
  return wrap;
}
