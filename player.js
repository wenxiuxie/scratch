let teardownPlayer = function () {};

function mountPlayer(lessonNumber) {
  teardownPlayer();
  const data = window.STAGE && window.STAGE[String(lessonNumber)];
  const wrap = document.createElement("div");
  wrap.className = "play";
  if (!data) return wrap;

  const zh = document.body.dataset.lang !== "en";
  const text = (a, b) => (zh ? a : b);
  wrap.innerHTML = `
    <div class="frame"><div class="stage-fit"><div class="stage">
      <img class="bg" alt="">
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
      <button type="button" data-key="up" aria-label="up">↑</button>
      <button type="button" data-key="left" aria-label="left">←</button>
      <button type="button" data-key="down" aria-label="down">↓</button>
      <button type="button" data-key="right" aria-label="right">→</button>
    </div>
    <p class="note" aria-live="polite"></p>`;

  const fitEl = wrap.querySelector(".stage-fit");
  const stage = wrap.querySelector(".stage");
  const bg = wrap.querySelector(".bg");
  const say = wrap.querySelector(".say");
  const ask = wrap.querySelector(".ask");
  const askText = ask.querySelector("p");
  const answerInput = ask.querySelector("input");
  const flag = wrap.querySelector(".flag");
  const again = wrap.querySelector(".text-btn");
  const pad = wrap.querySelector(".pad");
  const note = wrap.querySelector(".note");
  flag.setAttribute("aria-label", text("绿旗，开始", "Green flag, start"));
  again.textContent = text("再来一次", "Play again");
  if (lessonNumber === 7 || lessonNumber === 8) pad.hidden = false;

  const sprites = data.sprites.map((source, index) => ({
    id: source.id,
    x: source.x,
    y: source.y,
    dir: source.dir,
    size: source.size,
    costume: source.costume,
    rot: source.rot,
    brightness: 0,
    costumes: source.costumes,
    sounds: source.sounds || {},
    el: null,
    z: index + 1
  }));
  const home = sprites.map((sprite) => ({
    x: sprite.x, y: sprite.y, dir: sprite.dir, size: sprite.size,
    costume: sprite.costume, rot: sprite.rot, brightness: 0
  }));
  sprites.forEach((sprite) => {
    const img = document.createElement("img");
    img.className = "actor";
    img.alt = "";
    img.style.zIndex = String(sprite.id === "milo" || sprite.id === "truck" || sprite.id === "car" || sprite.id === "animal" ? 4 : sprite.z);
    sprite.el = img;
    stage.append(img);
  });

  let backdropIndex = data.backdrop || 0;
  let token = 0;
  let answer = "";
  let speaker = null;
  let askWait = null;
  const pending = [];
  const keys = new Set();
  const maskCache = {};
  const scripts = buildScripts(lessonNumber);

  function spriteById(id) {
    return sprites.find((sprite) => sprite.id === id);
  }

  function paint(sprite) {
    const costume = sprite.costumes[sprite.costume % sprite.costumes.length];
    const scale = sprite.size / 100;
    const width = costume.w * scale;
    const height = costume.h * scale;
    const cx = costume.cx * scale;
    const cy = costume.cy * scale;
    if (!sprite.el.getAttribute("src") || sprite.el.dataset.costume !== costume.src) {
      sprite.el.src = costume.src;
      sprite.el.dataset.costume = costume.src;
    }
    sprite.el.style.width = width + "px";
    sprite.el.style.height = height + "px";
    sprite.el.style.left = (sprite.x + 240 - cx) + "px";
    sprite.el.style.top = (180 - sprite.y - cy) + "px";
    sprite.el.style.transformOrigin = cx + "px " + cy + "px";
    let flip = 1;
    let rotation = 0;
    if (sprite.rot === "left-right") {
      if (Math.sin(sprite.dir * Math.PI / 180) < -0.01) flip = -1;
    } else if (sprite.rot === "all around") {
      rotation = sprite.dir - 90;
    }
    sprite.el.style.transform = "rotate(" + rotation + "deg) scaleX(" + flip + ")";
    const brightness = sprite.brightness || 0;
    sprite.el.style.filter = brightness ? "brightness(" + ((100 + brightness) / 100) + ")" : "none";
    if (speaker === sprite && !say.hidden) placeSay();
  }

  function boundsOf(sprite, inset) {
    const costume = sprite.costumes[sprite.costume % sprite.costumes.length];
    const scale = sprite.size / 100;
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

  function showBackdrop(index) {
    const files = data.backdrops;
    backdropIndex = (index + files.length) % files.length;
    bg.src = files[backdropIndex];
  }

  function decodeMask(b64) {
    if (maskCache[b64]) return maskCache[b64];
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    maskCache[b64] = bytes;
    return bytes;
  }

  function maskFor(name) {
    if (name === "wall" && data.wallMasks) return decodeMask(data.wallMasks[backdropIndex]);
    if (data.masks && data.masks[name]) return decodeMask(data.masks[name]);
    return null;
  }

  function hitsMask(sprite, name) {
    const mask = maskFor(name);
    if (!mask) return false;
    const box = boundsOf(sprite, 0.22);
    const x0 = Math.max(0, Math.floor(box.left + 240));
    const x1 = Math.min(479, Math.ceil(box.right + 240));
    const y0 = Math.max(0, Math.floor(180 - box.top));
    const y1 = Math.min(359, Math.ceil(180 - box.bottom));
    for (let y = y0; y <= y1; y += 2) {
      for (let x = x0; x <= x1; x += 2) {
        const i = y * 480 + x;
        if ((mask[i >> 3] >> (7 - (i & 7))) & 1) return true;
      }
    }
    return false;
  }

  function hitsSprite(a, b) {
    if (!a || !b) return false;
    const A = boundsOf(a, 0.2);
    const B = boundsOf(b, 0.15);
    return A.left < B.right && A.right > B.left && A.bottom < B.top && A.top > B.bottom;
  }

  function placeSay() {
    if (!speaker || say.hidden) return;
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
    say.textContent = message;
    say.hidden = false;
    placeSay();
  }

  function hideSay() {
    say.hidden = true;
    speaker = null;
  }

  function fit() {
    const scale = fitEl.clientWidth / 480;
    stage.style.transform = "scale(" + scale + ")";
    fitEl.style.height = (360 * scale) + "px";
    placeSay();
  }

  function idleNote() {
    if (lessonNumber === 3) note.textContent = text("再点一次绿旗，会换成下一只动物。", "Click the green flag again for the next animal.");
    else if (lessonNumber === 7) note.textContent = text("方向键用来转向。碰到绿色草地会退回来。", "Arrow keys turn Milo. Green grass pushes him back.");
    else if (lessonNumber === 8) note.textContent = text("方向键用来走动。碰到出口进入下一个迷宫。", "Arrow keys walk. The exit opens the next maze.");
    else note.textContent = "";
  }

  function restore(keepCostume) {
    const costumes = sprites.map((sprite) => sprite.costume);
    sprites.forEach((sprite, index) => {
      Object.assign(sprite, home[index]);
      if (keepCostume) sprite.costume = costumes[index];
      paint(sprite);
    });
    showBackdrop(data.backdrop || 0);
    hideSay();
    ask.hidden = true;
    answer = "";
    answerInput.value = "";
    highlight("");
    idleNote();
  }

  function halt() {
    token += 1;
    pending.splice(0).forEach((finish) => finish());
    if (askWait) {
      const resume = askWait;
      askWait = null;
      resume("");
    }
  }

  function sleep(active, seconds) {
    return new Promise((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        resolve();
      };
      const timer = setTimeout(finish, Math.max(0, seconds * 1000));
      const cancel = () => {
        clearTimeout(timer);
        finish();
      };
      pending.push(cancel);
      setTimeout(() => {
        const index = pending.indexOf(cancel);
        if (index >= 0) pending.splice(index, 1);
      }, seconds * 1000 + 40);
    }).then(() => active === token);
  }

  function highlight(step) {
    document.querySelectorAll("[data-step]").forEach((node) => {
      node.classList.toggle("on", !!(step && node.dataset.step === step));
    });
  }

  function norm(value) {
    return String(value || "").replace(/[０-９]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0)).trim().toLowerCase();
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
    paint(sprite);
  }

  async function runList(active, sprite, ops) {
    for (let i = 0; i < ops.length; i++) {
      if (active !== token) return;
      await runOp(active, sprite, ops[i]);
    }
  }

  function broadcast(active, name) {
    scripts.filter((script) => script.when === name).forEach((script) => {
      runList(active, spriteById(script.id), script.ops);
    });
  }

  async function runOp(active, sprite, op) {
    if (active !== token) return;
    const kind = op[0];
    if (kind === "go") {
      sprite.x = op[1];
      sprite.y = op[2];
      paint(sprite);
    } else if (kind === "point") {
      sprite.dir = Number(op[1]);
      paint(sprite);
    } else if (kind === "rot") {
      sprite.rot = op[1];
      paint(sprite);
    } else if (kind === "move") {
      const rad = sprite.dir * Math.PI / 180;
      sprite.x += Math.sin(rad) * op[1];
      sprite.y += Math.cos(rad) * op[1];
      paint(sprite);
    } else if (kind === "dxy") {
      if (op[1] === "x") sprite.x += op[2];
      else sprite.y += op[2];
      paint(sprite);
    } else if (kind === "next") {
      sprite.costume = (sprite.costume + 1) % sprite.costumes.length;
      paint(sprite);
    } else if (kind === "costume") {
      const index = sprite.costumes.findIndex((costume) => costume.name === op[1]);
      if (index >= 0) sprite.costume = index;
      paint(sprite);
    } else if (kind === "size") {
      sprite.size = op[1];
      paint(sprite);
    } else if (kind === "chg") {
      sprite.size += op[1];
      paint(sprite);
    } else if (kind === "bright") {
      sprite.brightness = op[1];
      paint(sprite);
    } else if (kind === "clear") {
      sprite.brightness = 0;
      paint(sprite);
    } else if (kind === "wait") {
      await sleep(active, op[1]);
    } else if (kind === "say") {
      showSay(sprite, text(op[1], op[2]));
      const still = await sleep(active, op[3]);
      if (still && speaker === sprite) hideSay();
    } else if (kind === "glide") {
      const x0 = sprite.x;
      const y0 = sprite.y;
      const frames = Math.max(1, Math.round(op[1] * 30));
      for (let frame = 1; frame <= frames; frame++) {
        if (active !== token) return;
        sprite.x = x0 + (op[2] - x0) * frame / frames;
        sprite.y = y0 + (op[3] - y0) * frame / frames;
        paint(sprite);
        await sleep(active, op[1] / frames);
      }
    } else if (kind === "repeat") {
      const visual = op[2].length === 1 && op[2][0][0] === "chg";
      for (let count = 0; count < op[1]; count++) {
        if (active !== token) return;
        await runList(active, sprite, op[2]);
        if (visual) await sleep(active, 0.016);
      }
    } else if (kind === "forever") {
      const paced = JSON.stringify(op[1]).indexOf('"wait"') === -1;
      while (active === token) {
        await runList(active, sprite, op[1]);
        if (paced && active === token) await sleep(active, 0.033);
      }
    } else if (kind === "ask") {
      askText.textContent = text(op[1], op[2]);
      answerInput.style.width = op[3] === "text" ? "140px" : "76px";
      answerInput.setAttribute("aria-label", askText.textContent);
      answerInput.value = "";
      ask.hidden = false;
      answerInput.focus();
      answer = await new Promise((resolve) => { askWait = resolve; });
      ask.hidden = true;
    } else if (kind === "ifEq") {
      const ok = op[1].some((choice) => norm(choice) === norm(answer));
      await runList(active, sprite, ok ? op[2] : (op[3] || []));
    } else if (kind === "ifKey") {
      if (keys.has(op[1])) await runList(active, sprite, op[2]);
    } else if (kind === "ifMask") {
      if (hitsMask(sprite, op[1])) await runList(active, sprite, op[2]);
    } else if (kind === "ifTouch") {
      if (hitsSprite(sprite, spriteById(op[1]))) await runList(active, sprite, op[2]);
    } else if (kind === "edge") {
      bounce(sprite);
    } else if (kind === "sound") {
      const src = sprite.sounds[op[1]];
      if (src) {
        const audio = new Audio(src);
        audio.play().catch(() => {});
      }
    } else if (kind === "broadcast") {
      broadcast(active, op[1]);
    } else if (kind === "backdrop") {
      showBackdrop(op[1]);
    } else if (kind === "nextBackdrop") {
      showBackdrop(backdropIndex + 1);
    } else if (kind === "mark") {
      highlight(op[1]);
    } else if (kind === "note") {
      note.textContent = text(op[1], op[2]);
    } else if (kind === "stop") {
      halt();
    }
  }

  function start() {
    const keep = lessonNumber === 3;
    halt();
    const active = token;
    restore(keep);
    if (lessonNumber !== 7 && lessonNumber !== 8) note.textContent = "";
    scripts.filter((item) => !item.when).forEach((item) => {
      runList(active, spriteById(item.id), item.ops);
    });
  }

  flag.addEventListener("click", start);
  again.addEventListener("click", () => {
    halt();
    restore(false);
  });
  ask.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = answerInput.value;
    if (!value.trim()) {
      note.textContent = text("先输入，再点确定。", "Type an answer first.");
      return;
    }
    note.textContent = "";
    if (askWait) {
      const resume = askWait;
      askWait = null;
      resume(value);
    }
  });

  function press(name, down) {
    if (down) keys.add(name);
    else keys.delete(name);
    const button = pad.querySelector('[data-key="' + name + '"]');
    if (button) button.classList.toggle("held", down);
  }
  pad.querySelectorAll("button").forEach((button) => {
    const name = button.dataset.key;
    button.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      press(name, true);
    });
    button.addEventListener("pointerup", () => press(name, false));
    button.addEventListener("pointercancel", () => press(name, false));
  });
  const keyName = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" };
  function onKey(event) {
    const name = keyName[event.key];
    if (!name || pad.hidden) return;
    event.preventDefault();
    press(name, event.type === "keydown");
  }
  function onBlur() {
    ["up", "down", "left", "right"].forEach((name) => press(name, false));
  }
  window.addEventListener("keydown", onKey);
  window.addEventListener("keyup", onKey);
  window.addEventListener("blur", onBlur);
  window.addEventListener("resize", fit);

  showBackdrop(backdropIndex);
  sprites.forEach(paint);
  idleNote();
  setTimeout(fit, 0);

  teardownPlayer = function () {
    halt();
    window.removeEventListener("keydown", onKey);
    window.removeEventListener("keyup", onKey);
    window.removeEventListener("blur", onBlur);
    window.removeEventListener("resize", fit);
  };
  return wrap;
}

function script(id, ops, when) {
  return { id: id, ops: ops, when: when || "" };
}

function buildScripts(n) {
  const step = (wait) => [["next"], ["move", 30], ["wait", wait]];
  if (n === 1) {
    return [script("milo", [
      ["rot", "left-right"], ["go", -112, -105], ["point", 90],
      ["say", "出发喽", "Let's go", 2],
      ["repeat", 4, step(1)], ["point", 0], ["repeat", 8, step(1)],
      ["say", "蜂蜜真好吃！", "The honey is yummy!", 2]
    ])];
  }
  if (n === 2) {
    const bit = step(0.5);
    return [script("milo", [
      ["rot", "left-right"], ["go", -211, -141], ["point", 90], ["costume", "米乐熊1"],
      ["say", "出发过马路吧！", "Let's cross the street!", 2],
      ["repeat", 5, bit], ["point", 45], ["repeat", 5, bit], ["point", 90], ["repeat", 6, bit],
      ["say", "成功过马路了！", "I crossed the street!", 2],
      ["sound", "欢呼"]
    ])];
  }
  if (n === 3) {
    return [script("animal", [
      ["size", 100], ["go", 0, 0], ["next"], ["bright", -100],
      ["repeat", 10, [
        ["repeat", 10, [["chg", 5]]],
        ["repeat", 10, [["chg", -5]]]
      ]],
      ["clear"]
    ])];
  }
  if (n === 4) {
    return [
      script("milo", [
        ["go", 4, -25], ["size", 1],
        ["repeat", 50, [["wait", 0.1], ["chg", 2]]],
        ["say", "我到了！", "I'm here!", 1],
        ["stop"]
      ]),
      script("milo", [["forever", [["wait", 0.1], ["next"]]]])
    ];
  }
  if (n === 5) {
    const fish = [
      ["mark", "fish"], ["glide", 1, -182, -59], ["costume", "吃鱼"],
      ["say", "鱼儿真好吃！", "The fish is yummy!", 1], ["stop"]
    ];
    const honey = [
      ["mark", "honey"], ["glide", 1, 141, -3], ["costume", "吃蜂蜜"],
      ["say", "蜂蜜真甜啊！", "The honey is so sweet!", 2], ["stop"]
    ];
    return [script("milo", [
      ["mark", "start"], ["costume", "疑问"], ["go", 12, -118],
      ["mark", "ask"],
      ["ask", "好饿呀，吃鱼还是吃蜂蜜呢？小朋友帮我决定吧！1：吃鱼；2：吃蜂蜜", "I'm hungry. Fish or honey? 1 = fish, 2 = honey.", "number"],
      ["ifEq", ["1"], fish, [
        ["ifEq", ["2"], honey, [
          ["mark", "miss"],
          ["note", "熊熊还站在原地。看看流程图，这一次走到了哪一步。", "Milo stayed put. Look at the flowchart and see which step this answer reached."]
        ]]
      ]]
    ])];
  }
  if (n === 6) {
    const question = "什么动物早晨用四条腿走路，中午用两条腿走路，晚上用三条腿走路？";
    const questionEn = "Which animal walks on 4 legs in the morning, 2 at noon, and 3 in the evening?";
    return [
      script("sphinx", [
        ["go", 97, 18], ["costume", "狮身人面像1"],
        ["ask", question, questionEn, "text"],
        ["ifEq", ["人", "human", "person", "a human"], [
          ["glide", 1, 171, 22], ["costume", "狮身人面像3"], ["broadcast", "成功"],
          ["say", "什么！你竟然猜对了，这是我最难的问题，你进去吧！", "You got it. This was my hardest question. You may enter!", 2]
        ], [
          ["glide", 1, 69, 22], ["costume", "狮身人面像2"], ["broadcast", "失败"],
          ["say", "愚蠢的米乐熊，果然没有猜对我的问题，你走吧，永远不要回来！", "Wrong, Milo. Go away, and do not come back!", 2]
        ]]
      ]),
      script("milo", [["go", 7, 0], ["costume", "疑问"]]),
      script("milo", [
        ["costume", "答对"], ["wait", 2], ["say", "哇，好厉害！", "Wow!", 2]
      ], "成功"),
      script("milo", [
        ["costume", "挨打"], ["wait", 2], ["say", "好疼呀！", "That hurts!", 2]
      ], "失败")
    ];
  }
  if (n === 7) {
    const turn = (key, dir) => ["ifKey", key, [["point", dir]]];
    return [
      script("milo", [
        ["go", -209, 107], ["point", 90],
        ["forever", [
          ["wait", 0.2], ["move", 10], ["next"],
          ["ifMask", "wall", [["move", -10]]],
          ["ifMask", "exit", [["say", "成功了", "I made it", 2], ["stop"]]],
          ["ifTouch", "ghost", [["say", "有鬼呀", "A ghost!", 2], ["stop"]]]
        ]]
      ]),
      script("milo", [["forever", [
        turn("up", 0), turn("down", 180), turn("left", -90), turn("right", 90)
      ]]]),
      script("ghost", [
        ["go", 131, 10], ["point", 90],
        ["forever", [["wait", 0.333], ["move", 20], ["next"], ["edge"]]]
      ])
    ];
  }
  if (n === 8) {
    const walk = (key, dir, axis, amount) => ["ifKey", key, [
      ["point", dir], ["dxy", axis, amount], ["next"],
      ["ifMask", "wall", [["dxy", axis, -amount]]]
    ]];
    return [
      script("milo", [
        ["backdrop", 0], ["rot", "left-right"], ["go", 86, -163], ["size", 25],
        ["forever", [
          walk("up", 0, "y", 4),
          walk("down", 180, "y", -4),
          walk("right", 90, "x", 4),
          walk("left", -90, "x", -4),
          ["ifTouch", "exit", [
            ["say", "我赢了", "I win", 2],
            ["go", 86, -163],
            ["broadcast", "下一个迷宫"]
          ]]
        ]]
      ]),
      script("", [["nextBackdrop"]], "下一个迷宫"),
      script("exit", [["size", 50], ["go", -27, 160]])
    ];
  }
  if (n === 9) {
    return [script("truck", [
      ["rot", "left-right"],
      ["forever", [["move", 5], ["edge"]]]
    ])];
  }
  return [
    script("car", [
      ["go", 0, -100], ["rot", "left-right"], ["point", 90],
      ["forever", [["move", 5], ["edge"]]]
    ]),
    script("car", [["forever", [["next"], ["wait", 0.5]]]]),
    script("bat", [["forever", [["next"], ["wait", 0.3]]]])
  ];
}
