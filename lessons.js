function pair(zh, en) { return { zh: zh, en: en }; }

function steps(list) {
  const out = [];
  list.forEach(function (item) {
    for (let i = 0; i < item[0]; i++) out.push(item[1]);
  });
  return out;
}

window.LESSONS = [
  {
    n: 1,
    title: pair("初识编程", "First look at coding"),
    sb3: "../S1-1 Scratch入门篇/第1课：初识编程/第1课：初识编程.sb3",
    lead: pair("河对岸有一罐蜂蜜。帮米乐熊从家里走过去。", "There is a pot of honey across the river. Help Milo walk there from home."),
    task: pair("绿旗之后，米乐熊先向右走，再向上走到蜂蜜那里，并说出「蜂蜜真好吃！」。", "After the green flag, Milo walks right, then up to the honey, and says the honey tastes good."),
    flow: [
      { kind: "event", text: pair("点击绿旗", "Click the green flag") },
      { kind: "motion", text: pair("移到起点，面向右边", "Go to the start and point right") },
      { kind: "looks", text: pair("说「出发喽」", "Say “Let's go”") },
      { kind: "looks", text: pair("下一个造型，移动，等待。向右多走几次", "Next costume, move, wait. Do this several times to the right") },
      { kind: "motion", text: pair("面向上面", "Point up") },
      { kind: "looks", text: pair("再下一个造型，移动，等待，走到蜂蜜那里", "Next costume, move, and wait again, up to the honey") },
      { kind: "looks", text: pair("说「蜂蜜真好吃！」", "Say “The honey is yummy!”") }
    ],
    modules: ["hat", "go", "point", "say", "next", "move", "wait"],
    hints: [
      pair("从「当绿旗被点击」开始。先把旋转方式设为左右翻转，移到家里的位置，面向 90 度（右边）。", "Start with “when green flag clicked”. Set the rotation style to left-right, go to home, and point in direction 90 (right)."),
      pair("加上「说出发喽 2 秒」。", "Add “say Let's go for 2 seconds”."),
      pair("接下来一组是：下一个造型、移动 30 步、等待 1 秒。向右走时，这一组接 4 次。这一课还没用「重复执行」，所以是一块一块接上。", "The next group is: next costume, move 30 steps, wait 1 second. Going right, attach this group 4 times. This lesson does not use repeat yet, so the blocks are attached one after another."),
      pair("用「面向 0 度」让米乐熊朝上。再把同一组接 8 次，走到蜂蜜那里。", "Use “point in direction 0” so Milo faces up. Attach the same group 8 more times to reach the honey."),
      pair("最后说「蜂蜜真好吃！」2 秒。想让角色开口，用的就是「说」积木。", "Finish with “say The honey is yummy for 2 seconds”. The say block is how a sprite talks.")
    ],
    upgrade: [
      pair("这些指令学过了。让米乐熊走到蜂蜜罐那儿。", "The blocks are in place. Get Milo all the way to the honey pot."),
      pair("想让米乐熊更快吃到蜂蜜，应该怎么做？步子可以迈得更大，也可以走得更快。", "How can Milo reach the honey sooner? Bigger steps, or less waiting.")
    ],
    create: [
      pair("演示里米乐熊还会说话。在 Scratch 里，怎样让角色开口说话？", "In the demo, Milo also talks. How do you make a sprite speak in Scratch?")
    ],
    sprites: [
      {
        name: pair("米乐熊", "Milo"),
        stacks: [[
          { t: "hat" },
          { t: "rot" },
          { t: "go", x: -112, y: -105 },
          { t: "point", d: "90" },
          { t: "say", m: pair("出发喽", "Let's go"), s: 2 }
        ].concat(steps([[4, { t: "next" }], [4, { t: "move", n: 30 }], [4, { t: "wait", n: 1 }]])).concat([
          { t: "point", d: "0" }
        ]).concat(steps([[8, { t: "next" }], [8, { t: "move", n: 30 }], [8, { t: "wait", n: 1 }]])).concat([
          { t: "say", m: pair("蜂蜜真好吃！", "The honey is yummy!"), s: 2 }
        ])]
      }
    ],
    codeNote: pair("向右的「下一个造型、移动 30 步、等待 1 秒」接了 4 组，面向上之后又接了 8 组。作品里没有用重复执行。", "The group “next costume, move 30, wait 1 second” is attached 4 times to the right, then 8 times after pointing up. The project does not use repeat.")
  },
  {
    n: 2,
    title: pair("小熊过马路", "Milo crosses the street"),
    sb3: "../S1-1 Scratch入门篇/第2课：小熊过马路/第2课：小熊过马路.sb3",
    lead: pair("米乐熊站在马路这边，要走过斑马线，到对面去。", "Milo is on one side of the street and needs to cross at the crosswalk."),
    task: pair("用重复执行，让米乐熊分段走过马路，到了对面说出「成功过马路了！」。", "Use repeat so Milo crosses in sections, then says that the street is crossed."),
    flow: [
      { kind: "event", text: pair("点击绿旗，移到出发的路边，面向右", "Green flag, go to the curb, point right") },
      { kind: "looks", text: pair("说「出发过马路吧！」", "Say “Let's cross the street!”") },
      { kind: "control", text: pair("重复 5 次：下一个造型，移动 30 步，等待", "Repeat 5 times: next costume, move 30 steps, wait") },
      { kind: "motion", text: pair("面向斜上方", "Point up and to the right") },
      { kind: "control", text: pair("再重复 5 次", "Repeat 5 times again") },
      { kind: "motion", text: pair("面向右边", "Point right") },
      { kind: "control", text: pair("再重复 6 次", "Repeat 6 times") },
      { kind: "looks", text: pair("说「成功过马路了！」，并播放声音", "Say “I crossed the street!” and play a sound") }
    ],
    modules: ["hat", "go", "point", "say", "repeat", "next", "move", "wait", "sound"],
    hints: [
      pair("绿旗后先初始化：左右翻转，移到马路这边，面向 90 度，换成出发的造型。", "After the flag, initialize: left-right rotation, go to this side of the street, point in direction 90, and switch to the starting costume."),
      pair("说「出发过马路吧！」2 秒。", "Say “Let's cross the street!” for 2 seconds."),
      pair("用「重复执行 5 次」，里面放：下一个造型、移动 30 步、等待 0.5 秒。", "Use “repeat 5”. Inside it: next costume, move 30 steps, wait 0.5 seconds."),
      pair("走到转弯的地方，把面向改成 45 度，再重复 5 次。然后面向 90 度，再重复 6 次。", "At the turn, point in direction 45 and repeat 5 times. Then point in direction 90 and repeat 6 times."),
      pair("最后说「成功过马路了！」2 秒，再播放声音。想走到别的地方，只改重复次数或面向的角度。", "Finish by saying “I crossed the street!” for 2 seconds, then play a sound. To walk somewhere else, change only the repeat count or the direction.")
    ],
    upgrade: [
      pair("如果要走到小汽车那里，应该改哪一处？只能改参数。", "To walk toward the car instead, which part do you change? Change only the numbers.")
    ],
    create: [
      pair("这课用的是「重复执行几次」。如果改成没有次数的「重复执行」，会变成什么样？", "This lesson uses “repeat (n) times”. What happens if you use “forever” instead?")
    ],
    sprites: [
      {
        name: pair("米乐熊", "Milo"),
        stacks: [[
          { t: "hat" }, { t: "rot" }, { t: "go", x: -211, y: -141 }, { t: "point", d: "90" }, { t: "costume", name: pair("出发的造型", "the starting costume") },
          { t: "say", m: pair("出发过马路吧！", "Let's cross the street!"), s: 2 },
          { t: "repeat", n: 5, body: [{ t: "next" }, { t: "move", n: 30 }, { t: "wait", n: 0.5 }] },
          { t: "point", d: "45" },
          { t: "repeat", n: 5, body: [{ t: "next" }, { t: "move", n: 30 }, { t: "wait", n: 0.5 }] },
          { t: "point", d: "90" },
          { t: "repeat", n: 6, body: [{ t: "next" }, { t: "move", n: 30 }, { t: "wait", n: 0.5 }] },
          { t: "say", m: pair("成功过马路了！", "I crossed the street!"), s: 2 },
          { t: "sound" }
        ]]
      }
    ]
  },
  {
    n: 3,
    title: pair("猜猜我是谁", "Guess who I am"),
    sb3: "../S1-1 Scratch入门篇/第3课：猜猜我是谁/第3课：猜猜我是谁.sb3",
    lead: pair("晚会上来了十二生肖。先看成黑色剪影，猜一猜是谁，再露出真身。", "The zodiac animals arrive. First they are black silhouettes. Guess who, then see the real costume."),
    task: pair("绿旗后换成下一个动物，变成黑影，变大变小 10 轮，最后清除特效。", "After the flag, switch to the next animal, turn it into a silhouette, pulse the size 10 times, then clear the effect."),
    flow: [
      { kind: "event", text: pair("点击绿旗", "Click the green flag") },
      { kind: "looks", text: pair("大小设为 100，移到舞台中间", "Set size to 100 and go to the center") },
      { kind: "looks", text: pair("下一个造型", "Next costume") },
      { kind: "looks", text: pair("亮度设为 -100，变成黑影", "Set brightness to -100, a black silhouette") },
      { kind: "control", text: pair("重复 10 次：先变大 10 下，再变小 10 下", "Repeat 10 times: grow 10 steps, then shrink 10 steps") },
      { kind: "looks", text: pair("清除图形特效，看到真身", "Clear graphic effects and see the real animal") }
    ],
    modules: ["hat", "size", "go", "next", "effect", "repeat", "chgSize", "clear"],
    hints: [
      pair("绿旗后把大小设为 100，移到 x:0 y:0，再下一个造型。", "After the flag, set size to 100, go to x:0 y:0, then next costume."),
      pair("把亮度特效设为 -100。角色会变成黑色剪影。", "Set the brightness effect to -100. The sprite becomes a black silhouette."),
      pair("外面「重复执行 10 次」。里面先「重复执行 10 次」将大小增加 5，再「重复执行 10 次」将大小增加 -5。", "Outside, repeat 10. Inside, repeat 10 and change size by 5, then repeat 10 and change size by -5."),
      pair("循环结束后，用「清除图形特效」，就能看见这只动物。", "After the loop, use “clear graphic effects” to see the animal."),
      pair("想闪得慢一点，就把变大变小里面的等待加长，或者把每次增加的大小改小。", "To pulse more slowly, wait longer inside the size changes, or change the size by a smaller number.")
    ],
    upgrade: [
      pair("试着让角色闪得慢一点。", "Try making the animal pulse more slowly.")
    ],
    create: [
      pair("闪了 10 次以后，怎样让角色缓缓变回原来的样子？", "After 10 pulses, how can the animal ease back to its first look?")
    ],
    sprites: [
      {
        name: pair("小动物", "The animal"),
        stacks: [[
          { t: "hat" },
          { t: "size", n: 100 },
          { t: "go", x: 0, y: 0 },
          { t: "next" },
          { t: "effect", name: pair("亮度", "brightness"), n: -100 },
          { t: "repeat", n: 10, body: [
            { t: "repeat", n: 10, body: [{ t: "chgSize", n: 5 }] },
            { t: "repeat", n: 10, body: [{ t: "chgSize", n: -5 }] }
          ]},
          { t: "clear" }
        ]]
      }
    ]
  },
  {
    n: 4,
    title: pair("奔跑的米乐熊", "Milo runs closer"),
    sb3: "../S1-1 Scratch入门篇/第4课：奔跑的米乐熊/第4课：奔跑的米乐熊.sb3",
    lead: pair("米乐熊从远处跑过来，身子越来越大，一边跑一边换造型，跑到眼前说「我到了！」。", "Milo runs in from far away, grows larger, changes costume while running, and says “I'm here!”"),
    task: pair("用两条同时开始的脚本：一条让身体变大，一条不停换造型。变大结束后说一句话，并停止全部脚本。", "Use two scripts that start together: one grows Milo, one keeps changing costume. Then say a line and stop all."),
    flow: [
      { kind: "event", text: pair("第一条：点击绿旗，移到远处，大小设为 1", "Script 1: green flag, go far away, set size to 1") },
      { kind: "control", text: pair("重复 50 次：等待 0.1 秒，大小增加 2", "Repeat 50: wait 0.1 seconds, change size by 2") },
      { kind: "looks", text: pair("说「我到了！」", "Say “I'm here!”") },
      { kind: "control", text: pair("停止全部脚本", "Stop all") }
    ],
    branches: [
      [
        { kind: "event", text: pair("第二条也从绿旗开始", "Script 2 also starts at the green flag") },
        { kind: "control", text: pair("重复执行：等待 0.1 秒，下一个造型", "Forever: wait 0.1 seconds, next costume") }
      ]
    ],
    modules: ["hat", "go", "size", "repeat", "wait", "chgSize", "say", "stop", "forever", "next"],
    hints: [
      pair("第一条绿旗：移到远处，把大小设为 1。", "First flag script: go to the far spot and set size to 1."),
      pair("重复执行 50 次，里面等待 0.1 秒，将大小增加 2。看起来就是从远处跑近。", "Repeat 50. Inside, wait 0.1 seconds and change size by 2. Milo seems to run closer."),
      pair("再拖一条新的「当绿旗被点击」。下面用重复执行：等待 0.1 秒，下一个造型。两条脚本会同时跑。", "Add a second “when green flag clicked”. Under it, forever: wait 0.1 seconds, next costume. Both scripts run at the same time."),
      pair("变大的循环结束以后，说「我到了！」1 秒，然后停止全部脚本。换造型的那条也会停。", "After the growing loop, say “I'm here!” for 1 second, then stop all. The costume script stops too.")
    ],
    upgrade: [
      pair("米乐熊一说话就停下脚步，应该用哪个指令？", "Which block makes Milo stop as soon as he speaks?")
    ],
    create: [
      pair("可以让米乐熊按原路返回吗？", "Can Milo run back the way he came?")
    ],
    sprites: [
      {
        name: pair("米乐熊", "Milo"),
        stacks: [
          [
            { t: "hat" }, { t: "go", x: 4, y: -25 }, { t: "size", n: 1 },
            { t: "repeat", n: 50, body: [{ t: "wait", n: 0.1 }, { t: "chgSize", n: 2 }] },
            { t: "say", m: pair("我到了！", "I'm here!"), s: 1 },
            { t: "stop", what: pair("全部脚本", "all") }
          ],
          [
            { t: "hat" },
            { t: "forever", body: [{ t: "wait", n: 0.1 }, { t: "next" }] }
          ]
        ]
      }
    ]
  },
  {
    n: 5,
    title: pair("熊熊吃什么", "What should Milo eat?"),
    sb3: "../S1-1 Scratch入门篇/第5课：熊熊吃什么/第5课：熊熊吃什么.sb3",
    demo: "bear",
    lead: pair("米乐熊不知道晚饭吃鱼还是吃蜂蜜。先点绿旗玩一玩，再照着流程图自己搭。", "Milo cannot decide between fish and honey. Play with the green flag, then build from the flowchart."),
    task: pair("绿旗之后，米乐熊提问。回答 1 去吃鱼，回答 2 去吃蜂蜜。", "After the green flag, Milo asks what to eat. Answer 1 for fish, answer 2 for honey."),
    flow: [
      { kind: "event", step: "start", text: pair("点击绿旗，程序开始", "Click the green flag") },
      { kind: "looks", step: "start", text: pair("换成「疑问」造型", "Switch to the wondering costume") },
      { kind: "motion", step: "start", text: pair("移到画面下方的起点", "Go to the starting spot") },
      { kind: "sensing", step: "ask", text: pair("询问：1 吃鱼，2 吃蜂蜜", "Ask: 1 for fish, 2 for honey") }
    ],
    branches: [
      [
        { kind: "control", text: pair("如果回答是 1", "If the answer is 1") },
        { kind: "motion", text: pair("滑到左边河边", "Glide to the stream") },
        { kind: "looks", text: pair("换成「吃鱼」造型", "Switch to eating fish") },
        { kind: "looks", text: pair("说「鱼儿真好吃！」", "Say “The fish is yummy!”") },
        { kind: "control", text: pair("停止全部脚本", "Stop all") }
      ],
      [
        { kind: "control", text: pair("如果回答是 2", "If the answer is 2") },
        { kind: "motion", text: pair("滑到右边蜂巢", "Glide to the hive") },
        { kind: "looks", text: pair("换成「吃蜂蜜」造型", "Switch to eating honey") },
        { kind: "looks", text: pair("说「蜂蜜真甜啊！」", "Say “The honey is so sweet!”") },
        { kind: "control", text: pair("停止全部脚本", "Stop all") }
      ]
    ],
    branchStep: ["fish", "honey"],
    other: { step: "miss", text: pair("如果回答不是 1，也不是 2，先不要动", "Any other answer: do not move yet") },
    modules: ["hat", "costume", "go", "ask", "answer", "if", "glide", "say", "stop"],
    hints: [
      pair("从「当绿旗被点击」开始。把造型换成「疑问」，再移到画面下方、熊熊背对你的位置。", "Start with the green flag. Switch to wondering, then go to the lower middle, where Milo faces away."),
      pair("加上「询问并等待」。问句写上：好饿呀，吃鱼还是吃蜂蜜呢？1 是吃鱼，2 是吃蜂蜜。", "Add “ask and wait”. Ask which one to eat, with 1 for fish and 2 for honey."),
      pair("加上一个「如果」，条件是「回答 = 1」。成立以后：滑到左边河边，换成「吃鱼」，说「鱼儿真好吃！」，然后停止全部脚本。", "Add an if for answer = 1. Then glide to the stream, switch to eating fish, say the fish is yummy, and stop all."),
      pair("再加一个「如果」，条件是「回答 = 2」。成立以后：滑到右边蜂巢，换成「吃蜂蜜」，说「蜂蜜真甜啊！」，然后停止全部脚本。", "Add another if for answer = 2. Then glide to the hive, switch to eating honey, say the honey is sweet, and stop all."),
      pair("输入 1 和 2 以外的内容时，熊熊不会动。想一想：能不能改成「如果…否则」，让它说「请输入 1 或者 2」？", "Any other answer leaves Milo still. Can you use if…else so Milo says to type 1 or 2?")
    ],
    upgrade: [
      pair("试一试「如果…那么…否则」。", "Try the if…then…else block.")
    ],
    create: [
      pair("输入了错误的选项，会出现什么？有办法让熊熊有反应吗？", "What happens if the answer is neither 1 nor 2? Can Milo respond?")
    ],
    sprites: [
      {
        name: pair("米乐熊", "Milo"),
        stacks: [[
          { t: "hat" },
          { t: "costume", name: pair("疑问", "wondering") },
          { t: "go", x: 12, y: -118 },
          { t: "ask", q: pair("好饿呀……1：吃鱼；2：吃蜂蜜", "I'm hungry… 1 = fish, 2 = honey") },
          { t: "if", cond: pair("回答 = 1", "answer = 1"), body: [
            { t: "glide", s: 1, x: -182, y: -59 },
            { t: "costume", name: pair("吃鱼", "eating fish") },
            { t: "say", m: pair("鱼儿真好吃！", "The fish is yummy!"), s: 1 },
            { t: "stop", what: pair("全部脚本", "all") }
          ]},
          { t: "if", cond: pair("回答 = 2", "answer = 2"), body: [
            { t: "glide", s: 1, x: 141, y: -3 },
            { t: "costume", name: pair("吃蜂蜜", "eating honey") },
            { t: "say", m: pair("蜂蜜真甜啊！", "The honey is so sweet!"), s: 2 },
            { t: "stop", what: pair("全部脚本", "all") }
          ]}
        ]]
      }
    ],
    extraTitle: pair("加上否则", "With else"),
    extraLead: pair("想到「输错了也要有反应」之后，可以改成这样。", "After deciding a wrong answer should get a reply, the script can look like this."),
    extra: [
      {
        name: pair("米乐熊", "Milo"),
        stacks: [[
          { t: "hat" },
          { t: "costume", name: pair("疑问", "wondering") },
          { t: "go", x: 12, y: -118 },
          { t: "ask", q: pair("好饿呀……1：吃鱼；2：吃蜂蜜", "I'm hungry… 1 = fish, 2 = honey") },
          { t: "ifelse", cond: pair("回答 = 1", "answer = 1"), yes: [
            { t: "glide", s: 1, x: -182, y: -59 },
            { t: "costume", name: pair("吃鱼", "eating fish") },
            { t: "say", m: pair("鱼儿真好吃！", "The fish is yummy!"), s: 1 },
            { t: "stop", what: pair("全部脚本", "all") }
          ], no: [
            { t: "ifelse", cond: pair("回答 = 2", "answer = 2"), yes: [
              { t: "glide", s: 1, x: 141, y: -3 },
              { t: "costume", name: pair("吃蜂蜜", "eating honey") },
              { t: "say", m: pair("蜂蜜真甜啊！", "The honey is so sweet!"), s: 2 },
              { t: "stop", what: pair("全部脚本", "all") }
            ], no: [
              { t: "say", m: pair("请输入 1 或者 2", "Please type 1 or 2"), s: 2 }
            ]}
          ]}
        ]]
      }
    ]
  },
  {
    n: 6,
    title: pair("斯芬克斯的问答", "The Sphinx's riddle"),
    sb3: "../S1-1 Scratch入门篇/第6课：斯芬克斯的问答/第6课：斯芬克斯的问答.sb3",
    lead: pair("狮身人面像挡住了金字塔入口。答对谜语才让路。", "The Sphinx blocks the pyramid. Only the right answer opens the way."),
    task: pair("询问谜语。回答是「人」就让路并广播成功，否则广播失败。米乐熊收到消息后换造型并说话。", "Ask the riddle. If the answer is “human”, let Milo pass and broadcast success. Otherwise broadcast failure. Milo reacts to the message."),
    flow: [
      { kind: "event", text: pair("绿旗，狮身人面像挡住入口", "Green flag, the Sphinx blocks the door") },
      { kind: "sensing", text: pair("询问：什么动物早晨四条腿、中午两条腿、晚上三条腿？", "Ask: which animal walks on 4 legs, then 2, then 3?") }
    ],
    branches: [
      [
        { kind: "control", text: pair("如果回答是「人」", "If the answer is “human”") },
        { kind: "motion", text: pair("滑到一边，换成高兴的造型", "Glide aside and switch to the happy costume") },
        { kind: "event", text: pair("广播「成功」", "Broadcast “success”") },
        { kind: "looks", text: pair("说出：你猜对了，进去吧", "Say the answer is right") }
      ],
      [
        { kind: "control", text: pair("否则", "Else") },
        { kind: "looks", text: pair("换成生气的造型", "Switch to the angry costume") },
        { kind: "event", text: pair("广播「失败」", "Broadcast “failure”") },
        { kind: "looks", text: pair("说出：你走吧", "Say Milo must leave") }
      ]
    ],
    modules: ["hat", "go", "costume", "ask", "answer", "ifelse", "glide", "broadcast", "whenB", "say"],
    hints: [
      pair("狮身人面像：绿旗后移到入口前面，换成一开始的造型。米乐熊也移到自己的起点，换成「疑问」。", "Sphinx: after the flag, go in front of the door and use the first costume. Milo also goes to the start and switches to wondering."),
      pair("用询问发出谜语：什么动物早晨四条腿、中午两条腿、晚上三条腿走路？", "Ask which animal uses four legs in the morning, two at noon, and three in the evening."),
      pair("用「如果…否则」。条件是回答 = 人。", "Use if…else. The condition is answer = human."),
      pair("回答对了：滑行到旁边，换造型，广播「成功」，并说出让路的话。否则：换造型，广播「失败」，并说出赶走的话。", "If right: glide aside, switch costume, broadcast success, and say Milo may enter. Else: switch costume, broadcast failure, and say Milo must leave."),
      pair("米乐熊另写两段：当收到「成功」，换成答对，说「哇，好厉害！」；当收到「失败」，换成挨打，说「好疼呀！」。", "Give Milo two scripts: when I receive success, switch costume and say “Wow!”; when I receive failure, switch costume and say “That hurts!”")
    ],
    upgrade: [
      pair("失败的时候，让米乐熊滑到另一个位置。", "When the answer is wrong, make Milo glide somewhere else.")
    ],
    create: [
      pair("再加一轮问题。提示：判断里面再套一个判断。", "Add another question. Hint: put one if inside another if.")
    ],
    sprites: [
      {
        name: pair("狮身人面像", "Sphinx"),
        stacks: [[
          { t: "hat" },
          { t: "go", x: 97, y: 18 },
          { t: "costume", name: pair("一开始的造型", "the first costume") },
          { t: "ask", q: pair("什么动物早晨四条腿、中午两条腿、晚上三条腿？", "4 legs in the morning, 2 at noon, 3 in the evening?") },
          { t: "ifelse", cond: pair("回答 = 人", "answer = human"), yes: [
            { t: "glide", s: 1, x: 171, y: 22 },
            { t: "costume", name: pair("高兴", "happy") },
            { t: "broadcast", name: pair("成功", "success") },
            { t: "say", m: pair("你竟然猜对了，你进去吧！", "You got it. You may enter!"), s: 2 }
          ], no: [
            { t: "glide", s: 1, x: 69, y: 22 },
            { t: "costume", name: pair("生气", "angry") },
            { t: "broadcast", name: pair("失败", "failure") },
            { t: "say", m: pair("没有猜对，你走吧！", "Wrong. Go away!"), s: 2 }
          ]}
        ]]
      },
      {
        name: pair("米乐熊", "Milo"),
        stacks: [
          [{ t: "hat" }, { t: "go", x: 7, y: 0 }, { t: "costume", name: pair("疑问", "wondering") }],
          [{ t: "whenB", name: pair("成功", "success") }, { t: "costume", name: pair("答对", "correct") }, { t: "wait", n: 2 }, { t: "say", m: pair("哇，好厉害！", "Wow!"), s: 2 }],
          [{ t: "whenB", name: pair("失败", "failure") }, { t: "costume", name: pair("挨打", "hurt") }, { t: "wait", n: 2 }, { t: "say", m: pair("好疼呀！", "That hurts!"), s: 2 }]
        ]
      }
    ]
  },
  {
    n: 7,
    title: pair("迷宫大冒险", "Maze adventure"),
    sb3: "../S1-1 Scratch入门篇/第7课：迷宫大冒险/第7课：迷宫大冒险.sb3",
    lead: pair("米乐熊走进黑暗森林的迷宫。躲开幽灵，找到出口。", "Milo enters a maze in the dark forest. Avoid the ghost and find the exit."),
    task: pair("米乐熊一直往前走。碰到墙就退回，碰到出口就成功，碰到幽灵就失败。方向键用来转向。", "Milo keeps walking. Touching a wall steps back, the exit wins, the ghost loses. Arrow keys turn Milo."),
    flow: [
      { kind: "event", text: pair("绿旗，米乐熊移到迷宫入口，面向右", "Green flag, Milo goes to the entrance and points right") },
      { kind: "control", text: pair("重复执行：等待一下，往前走，换造型", "Forever: wait a moment, move forward, next costume") },
      { kind: "control", text: pair("如果碰到墙壁，退回刚才那一步", "If touching a wall, step back") },
      { kind: "control", text: pair("如果碰到出口，说「成功了」，停止全部", "If touching the exit, say “I made it” and stop all") },
      { kind: "control", text: pair("如果碰到幽灵，说「有鬼呀」，停止全部", "If touching the ghost, say “A ghost!” and stop all") },
      { kind: "event", text: pair("另一条脚本：按上、下、左、右时，改变面向", "Another script: arrow keys change the direction") },
      { kind: "motion", text: pair("幽灵自己来回移动，碰到边缘就反弹", "The ghost patrols and bounces off the edge") }
    ],
    modules: ["hat", "go", "point", "forever", "wait", "move", "next", "if", "touching", "say", "stop", "ifkey", "edge"],
    hints: [
      pair("米乐熊第一条：绿旗后移到入口，面向 90 度。", "Milo's first script: after the flag, go to the entrance and point in direction 90."),
      pair("重复执行里面：等待 0.2 秒，移动 10 步，下一个造型。", "Inside forever: wait 0.2 seconds, move 10 steps, next costume."),
      pair("如果碰到墙壁，就移动 -10 步，等于退回来。如果碰到出口，说「成功了」2 秒，停止全部脚本。如果碰到幽灵，说「有鬼呀」2 秒，停止全部脚本。", "If touching the wall, move -10 steps. If touching the exit, say “I made it” and stop all. If touching the ghost, say “A ghost!” and stop all."),
      pair("再写一条绿旗脚本，也是重复执行。如果按下上移键就面向 0 度，下移键面向 180，左移键面向 -90，右移键面向 90。", "Add another flag script with forever. Up points to 0, down to 180, left to -90, right to 90."),
      pair("幽灵：绿旗后移到自己的位置，重复执行移动、换造型，并用碰到边缘就反弹。", "Ghost: after the flag, go to its spot, then forever move, switch costume, and bounce on the edge.")
    ],
    upgrade: [
      pair("让米乐熊跟着上、下、左、右键走，而不是自己一直往前。要怎么做？", "Make Milo move with the arrow keys, instead of walking forward on his own. How?")
    ],
    create: [
      pair("还有一个幽灵角色。可以怎么用它？", "There is also a ghost. What could you do with it?")
    ],
    sprites: [
      {
        name: pair("米乐熊", "Milo"),
        stacks: [
          [
            { t: "hat" }, { t: "go", x: -209, y: 107 }, { t: "point", d: "90" },
            { t: "forever", body: [
              { t: "wait", n: 0.2 }, { t: "move", n: 10 }, { t: "next" },
              { t: "if", cond: pair("碰到墙壁", "touching a wall"), body: [{ t: "move", n: -10 }] },
              { t: "if", cond: pair("碰到出口", "touching the exit"), body: [{ t: "say", m: pair("成功了", "I made it"), s: 2 }, { t: "stop", what: pair("全部脚本", "all") }] },
              { t: "if", cond: pair("碰到幽灵", "touching the ghost"), body: [{ t: "stop", what: pair("该角色的其他脚本", "other scripts in sprite") }, { t: "say", m: pair("有鬼呀", "A ghost!"), s: 2 }, { t: "stop", what: pair("全部脚本", "all") }] }
            ]}
          ],
          [
            { t: "hat" },
            { t: "forever", body: [
              { t: "ifkey", k: pair("上移键", "up arrow"), body: [{ t: "point", d: "0" }] },
              { t: "ifkey", k: pair("下移键", "down arrow"), body: [{ t: "point", d: "180" }] },
              { t: "ifkey", k: pair("左移键", "left arrow"), body: [{ t: "point", d: "-90" }] },
              { t: "ifkey", k: pair("右移键", "right arrow"), body: [{ t: "point", d: "90" }] }
            ]}
          ]
        ]
      },
      {
        name: pair("幽灵", "Ghost"),
        stacks: [[
          { t: "hat" }, { t: "go", x: 131, y: 10 }, { t: "point", d: "90" },
          { t: "forever", body: [{ t: "wait", n: 0.3 }, { t: "move", n: 20 }, { t: "next" }, { t: "edge" }] }
        ]]
      }
    ]
  },
  {
    n: 8,
    title: pair("变幻迷宫", "Changing mazes"),
    sb3: "../S1-1 Scratch入门篇/第8课：变幻迷宫/第8课：变幻迷宫.sb3",
    lead: pair("这一次米乐熊自己用方向键走。碰到蓝墙走不动，碰到出口就进入下一层迷宫。", "This time Milo walks with the arrow keys. Blue walls block the way. The exit opens the next maze."),
    task: pair("按下方向键就朝那边移动并换造型。如果这一步会碰到蓝墙，就退回来。碰到出口就广播，背景换成下一个迷宫。", "Arrow keys move Milo and change the costume. If that step would touch a blue wall, undo it. The exit broadcasts, and the backdrop switches."),
    flow: [
      { kind: "event", text: pair("绿旗，米乐熊到起点，舞台换成第一个迷宫", "Green flag, Milo goes to the start, the stage shows the first maze") },
      { kind: "control", text: pair("重复执行里判断四个方向键", "Forever, check the four arrow keys") },
      { kind: "motion", text: pair("按下哪边，就面向哪边，并移动一小步，换造型", "The key that is pressed points Milo that way and moves one step") },
      { kind: "control", text: pair("如果碰到蓝色墙壁，把这一步退回去", "If touching the blue wall, undo that step") },
      { kind: "control", text: pair("如果碰到出口，说「我赢了」，回到起点，广播「下一个迷宫」", "If touching the exit, say “I win”, go back to the start, broadcast “next maze”") },
      { kind: "looks", text: pair("舞台收到广播，换成下一个背景", "The stage receives the message and switches backdrop") }
    ],
    modules: ["hat", "go", "size", "rot", "forever", "ifkey", "point", "dxy", "next", "touching", "say", "broadcast", "whenB", "backdrop"],
    hints: [
      pair("米乐熊：绿旗后设左右翻转，移到入口，大小设为 25。", "Milo: after the flag, use left-right rotation, go to the entrance, and set size to 25."),
      pair("重复执行。如果按下上移键：面向 0 度，将 y 增加 4，下一个造型。下、左、右同样，只是方向和 x 或 y 不同。", "Forever. If up arrow: point in direction 0, change y by 4, next costume. Down, left, and right are the same idea with a different direction and x or y."),
      pair("每走一步后面再套一个如果：如果碰到蓝色，就把刚才的 x 或 y 改回去。这是判断里面再放判断。", "After each step, add an if: if touching blue, undo the x or y change. That is an if inside an if."),
      pair("如果碰到出口：说「我赢了」2 秒，移回起点，广播「下一个迷宫」。", "If touching the exit: say “I win” for 2 seconds, go back to the start, and broadcast “next maze”."),
      pair("舞台：绿旗后换成第一个背景。当收到「下一个迷宫」，下一个背景。出口角色放在终点。", "Stage: after the flag, switch to the first backdrop. When I receive “next maze”, next backdrop. Place the exit sprite at the goal.")
    ],
    upgrade: [
      pair("从角色库里拿出钥匙。让米乐熊先拿到钥匙，再开门。", "Add the key sprite from the library. Milo should pick up the key before the door opens.")
    ],
    create: [
      pair("迷宫会一直换下去。有没有办法，让米乐熊不用走重复的迷宫？", "The mazes keep changing. Is there a way for Milo to stop repeating the same mazes?")
    ],
    sprites: [
      {
        name: pair("舞台", "Stage"),
        stacks: [
          [{ t: "hat" }, { t: "backdrop", name: pair("第一个迷宫", "the first maze") }],
          [{ t: "whenB", name: pair("下一个迷宫", "next maze") }, { t: "nextBackdrop" }]
        ]
      },
      {
        name: pair("米乐熊", "Milo"),
        stacks: [[
          { t: "hat" }, { t: "rot" }, { t: "go", x: 86, y: -163 }, { t: "size", n: 25 },
          { t: "forever", body: [
            { t: "ifkey", k: pair("上移键", "up arrow"), body: [
              { t: "point", d: "0" }, { t: "dxy", axis: "y", n: 4 }, { t: "next" },
              { t: "if", cond: pair("碰到蓝色", "touching blue"), body: [{ t: "dxy", axis: "y", n: -4 }] }
            ]},
            { t: "ifkey", k: pair("下移键", "down arrow"), body: [
              { t: "point", d: "180" }, { t: "dxy", axis: "y", n: -4 }, { t: "next" },
              { t: "if", cond: pair("碰到蓝色", "touching blue"), body: [{ t: "dxy", axis: "y", n: 4 }] }
            ]},
            { t: "ifkey", k: pair("右移键", "right arrow"), body: [
              { t: "point", d: "90" }, { t: "dxy", axis: "x", n: 4 }, { t: "next" },
              { t: "if", cond: pair("碰到蓝色", "touching blue"), body: [{ t: "dxy", axis: "x", n: -4 }] }
            ]},
            { t: "ifkey", k: pair("左移键", "left arrow"), body: [
              { t: "point", d: "-90" }, { t: "dxy", axis: "x", n: -4 }, { t: "next" },
              { t: "if", cond: pair("碰到蓝色", "touching blue"), body: [{ t: "dxy", axis: "x", n: 4 }] }
            ]},
            { t: "if", cond: pair("碰到出口", "touching the exit"), body: [
              { t: "say", m: pair("我赢了", "I win"), s: 2 },
              { t: "go", x: 86, y: -163 },
              { t: "broadcast", name: pair("下一个迷宫", "next maze") }
            ]}
          ]}
        ]]
      }
    ]
  },
  {
    n: 9,
    title: pair("一起来绘画", "Let's draw"),
    sb3: "../S1-1 Scratch入门篇/第9课：一起来绘画/第9课：一起来绘画.sb3",
    lead: pair("这一课先画出自己的马路、太阳和卡车，再让卡车动起来。", "This lesson draws a road, a sun, and a truck, then makes the truck move."),
    task: pair("用位图绘制背景和卡车。画完以后，让卡车重复移动，碰到边缘就反弹。", "Draw the backdrop and the truck with the bitmap editor. Then repeat move, and bounce at the edge."),
    flow: [
      { kind: "looks", text: pair("绘制新背景", "Paint a new backdrop") },
      { kind: "looks", text: pair("用矩形画马路，填充颜色", "Use a rectangle for the road and fill it") },
      { kind: "looks", text: pair("用圆形和线条画太阳", "Use a circle and lines for the sun") },
      { kind: "looks", text: pair("绘制新角色：用矩形、圆形、线条画卡车，再上色", "Paint a new sprite: a truck made of rectangles, circles, and lines, then color it") },
      { kind: "event", text: pair("绿旗", "Green flag") },
      { kind: "control", text: pair("重复执行：移动几步", "Forever: move a few steps") },
      { kind: "motion", text: pair("碰到边缘就反弹", "If on edge, bounce") }
    ],
    modules: ["hat", "forever", "move", "edge", "rot"],
    hints: [
      pair("舞台右下角可以绘制新背景。先用矩形勾出路的轮廓，再用填充上色。", "Paint a new backdrop from the stage. Draw the road with a rectangle, then fill it."),
      pair("太阳用圆形，光线用线条。", "The sun is a circle. The rays are lines."),
      pair("绘制新角色当卡车。车身用矩形，轮子用圆形，再上色。", "Paint a new sprite for the truck. The body is rectangles, the wheels are circles, then add color."),
      pair("角色脚本：绿旗，旋转方式左右翻转，重复执行移动 5 步，碰到边缘就反弹。", "The sprite script: green flag, left-right rotation, forever move 5 steps, if on edge bounce.")
    ],
    upgrade: [
      pair("给画好的小车写代码，让小车动起来。", "Write a script for the truck you painted, so it moves.")
    ],
    create: [
      pair("怎样画一棵松树角色？", "How would you paint a pine-tree sprite?")
    ],
    sprites: [
      {
        name: pair("卡车", "Truck"),
        stacks: [[
          { t: "hat" },
          { t: "rot" },
          { t: "forever", body: [{ t: "move", n: 5 }, { t: "edge" }] }
        ]]
      }
    ],
    codeNote: pair("这一课大部分时间在画背景和角色。作品里的脚本是让画好的角色一直移动。", "Most of this lesson is drawing. The script in the project makes the painted sprite keep moving.")
  },
  {
    n: 10,
    title: pair("创意大比拼", "Creative challenge"),
    sb3: "../S1-1 Scratch入门篇/第10课：创意大比拼/第10课：创意大比拼.sb3",
    lead: pair("改用矢量图画画。画一辆会换颜色的小车，让它开起来，再加一只飞着的蝙蝠。", "Switch to vector drawing. Draw a car that changes color, make it drive, and add a flying bat."),
    task: pair("矢量图绘制小车的两个造型，选一张背景。小车重复移动并换造型。蝙蝠也重复换造型。", "Draw two vector costumes for the car and choose a backdrop. The car repeats move and costume. The bat repeats costume too."),
    flow: [
      { kind: "looks", text: pair("切换到矢量图，画出绿色外壳的小车", "Switch to vector and draw a car with a green body") },
      { kind: "looks", text: pair("增加一个造型，外壳改成红色", "Add a costume and make the body red") },
      { kind: "looks", text: pair("从背景库选一张背景", "Choose a backdrop from the library") },
      { kind: "event", text: pair("绿旗", "Green flag") },
      { kind: "control", text: pair("重复执行：移动，碰到边缘就反弹", "Forever: move, and bounce on the edge") },
      { kind: "control", text: pair("另一条重复执行：下一个造型，等待", "Another forever: next costume, then wait") },
      { kind: "looks", text: pair("蝙蝠也重复换造型", "The bat also repeats its costumes") }
    ],
    modules: ["hat", "go", "point", "rot", "forever", "move", "edge", "next", "wait"],
    hints: [
      pair("绘制角色时切换到矢量图。先观察它和位图不一样：矢量图是用形状画的。", "When painting a sprite, switch to vector. Notice it is different from bitmap: vector art is made of shapes."),
      pair("画出小车，外壳填绿色。再复制一个造型，外壳改成红色。", "Draw the car and fill the body green. Duplicate the costume and make the body red."),
      pair("背景从背景库里选一张，不用自己画。", "Pick a backdrop from the backdrop library."),
      pair("小车第一条：绿旗，移到底部，左右翻转，面向 90 度，重复执行移动 5 步，碰到边缘就反弹。", "Car, script 1: flag, go to the bottom, left-right, point in direction 90, forever move 5 steps, bounce on the edge."),
      pair("小车第二条：重复执行，下一个造型，等待 0.5 秒。蝙蝠：重复执行，下一个造型，等待 0.3 秒。", "Car, script 2: forever, next costume, wait 0.5 seconds. Bat: forever, next costume, wait 0.3 seconds.")
    ],
    upgrade: [
      pair("背景可以动起来吗？要怎么做？", "Can the backdrop move? How would you do it?")
    ],
    create: [
      pair("再加一个蝙蝠角色，让它在夜空里飞。", "Add a bat sprite and make it fly in the night sky.")
    ],
    sprites: [
      {
        name: pair("小车", "Car"),
        stacks: [
          [
            { t: "hat" }, { t: "go", x: 0, y: -100 }, { t: "rot" }, { t: "point", d: "90" },
            { t: "forever", body: [{ t: "move", n: 5 }, { t: "edge" }] }
          ],
          [{ t: "hat" }, { t: "forever", body: [{ t: "next" }, { t: "wait", n: 0.5 }] }]
        ]
      },
      {
        name: pair("蝙蝠", "Bat"),
        stacks: [[
          { t: "hat" },
          { t: "forever", body: [{ t: "next" }, { t: "wait", n: 0.3 }] }
        ]]
      }
    ]
  },
  {
    n: 11,
    title: pair("穿越峡谷", "Cross the canyon"),
    sb3: "../S1-1 Scratch入门篇/第11课：穿越峡谷/第11课：穿越峡谷.sb3",
    lead: pair("米乐熊跟着鼠标走过峡谷。碰到岩壁或电流会喊疼，走到出口才算成功。", "Milo follows the mouse through the canyon. Walls and currents hurt. The exit means he made it."),
    task: pair("绿旗先把米乐熊放到起点。点击他以后，他一直移到鼠标指针。碰到深色岩壁、电流陷阱或旋转电流，就说「好疼啊！」并停止全部。碰到出口的颜色，就说「终于走出峡谷了！」并停止全部。", "The green flag places Milo at the start. After he is clicked, he keeps going to the mouse pointer. Dark rock, the current trap, or the spinning current makes him say it hurts and stop all. The exit color makes him say he is out, then stop all."),
    flow: [
      { kind: "event", text: pair("绿旗：移到起点，左右翻转", "Flag: go to the start, left-right") },
      { kind: "event", text: pair("点击米乐熊", "Click Milo") },
      { kind: "control", text: pair("重复执行：移到鼠标指针", "Forever: go to the mouse pointer") },
      { kind: "control", text: pair("碰到岩壁或电流：说好疼，停止全部", "Touch a wall or a current: say it hurts, stop all") },
      { kind: "control", text: pair("碰到出口：说终于走出峡谷了，停止全部", "Touch the exit: say he is out, stop all") },
      { kind: "looks", text: pair("电流陷阱一直换造型，旋转电流一直右转", "The trap keeps changing costume. The spinning current keeps turning right") }
    ],
    modules: ["hat", "go", "rot", "click", "forever", "goto", "if", "say", "stop", "next", "turn"],
    hints: [
      pair("米乐熊第一条：绿旗，移到 x -52、y -149，旋转方式设为左右翻转。", "Milo, script 1: flag, go to x -52 y -149, set rotation style to left-right."),
      pair("第二条从「当角色被点击」开始，外面套一个重复执行，里面先移到鼠标指针。", "Script 2 starts with when this sprite clicked. Wrap a forever around go to mouse pointer."),
      pair("还在这个重复执行里：如果碰到深色岩壁，说「好疼啊！」2 秒，停止全部。碰到电流陷阱、碰到旋转电流，也是同样两块。", "Still inside forever: if touching the dark rock, say it hurts for 2 seconds, then stop all. Touching the current trap or the spinning current uses the same two blocks."),
      pair("如果碰到出口那块浅一点的颜色，说「终于走出峡谷了！」2 秒，停止全部。", "If touching the lighter exit color, say he finally left the canyon for 2 seconds, then stop all."),
      pair("电流陷阱：绿旗，重复执行，下一个造型，等待 1 秒。旋转电流：绿旗，重复执行，右转 1 度，等待 0.01 秒。", "Current trap: flag, forever, next costume, wait 1 second. Spinning current: flag, forever, turn right 1 degree, wait 0.01 seconds.")
    ],
    upgrade: [
      pair("给出口再加一句别的话，或者把「好疼啊」换成你自己的句子。", "Give the exit another line, or change the hurt line to your own words.")
    ],
    create: [
      pair("再加一个不能碰的障碍，碰到它也要停下来。", "Add another obstacle that also stops the game when Milo touches it.")
    ],
    sprites: [
      {
        name: pair("米乐熊", "Milo"),
        stacks: [
          [{ t: "hat" }, { t: "go", x: -52, y: -149 }, { t: "rot" }],
          [
            { t: "click" },
            { t: "forever", body: [
              { t: "goto", to: pair("鼠标指针", "mouse pointer") },
              { t: "if", cond: pair("碰到颜色 岩壁", "touching color wall"), body: [
                { t: "say", m: pair("好疼啊！", "That hurts!"), s: 2 },
                { t: "stop", what: pair("全部", "all") }
              ]},
              { t: "if", cond: pair("碰到颜色 出口", "touching color exit"), body: [
                { t: "say", m: pair("终于走出峡谷了！", "I made it out!"), s: 2 },
                { t: "stop", what: pair("全部", "all") }
              ]},
              { t: "if", cond: pair("碰到 电流陷阱", "touching Current trap"), body: [
                { t: "say", m: pair("好疼啊！", "That hurts!"), s: 2 },
                { t: "stop", what: pair("全部", "all") }
              ]},
              { t: "if", cond: pair("碰到 旋转电流", "touching Spinning current"), body: [
                { t: "say", m: pair("好疼啊！", "That hurts!"), s: 2 },
                { t: "stop", what: pair("全部", "all") }
              ]}
            ]}
          ]
        ]
      },
      {
        name: pair("电流陷阱", "Current trap"),
        stacks: [[{ t: "hat" }, { t: "forever", body: [{ t: "next" }, { t: "wait", n: 1 }] }]]
      },
      {
        name: pair("旋转电流", "Spinning current"),
        stacks: [[{ t: "hat" }, { t: "forever", body: [{ t: "turn", n: 1 }, { t: "wait", n: 0.01 }] }]]
      }
    ]
  },
  {
    n: 12,
    title: pair("海峡竞速", "Strait race"),
    sb3: "../S1-1 Scratch入门篇/第12课：海峡竞速/第12课：海峡竞速.sb3",
    lead: pair("小船跟着鼠标开过海峡。浅绿色和水阀会把船撞碎，黄色海岸才算登陆。", "The boat follows the mouse across the strait. Pale green and the valve smash the boat. The yellow shore is the finish."),
    task: pair("舞台用变量 time 每秒加 1。小船离鼠标超过 5 就面向鼠标并移动 2 步。碰到浅绿色或水阀就换成碎裂、说失败、再回到起点。碰到黄色就说出用了多少秒并停止全部。碰到很浅的水面再多走 3 步。", "The stage adds 1 to time every second. If the boat is more than 5 from the mouse, it points toward the mouse and moves 2 steps. Pale green or the valve switches to the smashed costume, says it failed, and returns to the start. Yellow says how many seconds it took and stops all. The pale current adds 3 more steps."),
    flow: [
      { kind: "event", text: pair("舞台：time 设为 0，然后每等 1 秒加 1", "Stage: set time to 0, then add 1 after each 1 second wait") },
      { kind: "event", text: pair("小船回到左下角，面向右边", "The boat returns to the lower left and points right") },
      { kind: "motion", text: pair("离鼠标远就面向鼠标，再移动", "When far from the mouse, point toward it, then move") },
      { kind: "looks", text: pair("碰到浅绿色或水阀：碎裂，说失败，回到起点", "Pale green or the valve: smash, say it failed, go back") },
      { kind: "looks", text: pair("碰到黄色：说出用时，停止全部", "Yellow: say the time, stop all") },
      { kind: "motion", text: pair("水阀一直向右转", "The valve keeps turning right") }
    ],
    modules: ["hat", "setVar", "forever", "wait", "changeVar", "costume", "point", "go", "if", "move", "say", "stop", "turn"],
    hints: [
      pair("先在舞台上建变量 time。舞台脚本：绿旗，将 time 设为 0，重复执行，等待 1 秒，将 time 增加 1。", "Make a stage variable named time. Stage script: flag, set time to 0, forever, wait 1 second, change time by 1."),
      pair("小船：绿旗，换成造型「船」，面向 90 度，移到 x -190、y -150。", "Boat: flag, switch costume to boat, point in direction 90, go to x -190 y -150."),
      pair("重复执行里，如果到鼠标的距离大于 5，就面向鼠标指针，移动 2 步。", "Inside forever, if the distance to the mouse is greater than 5, point toward the mouse pointer and move 2 steps."),
      pair("如果碰到浅绿色，或者碰到水阀：换成「碎裂」，说「呀，失败了！」1 秒，再换回「船」，面向 0 度，移回 x -190、y -150。", "If touching pale green or touching the valve: switch to smashed, say the failure line for 1 second, switch back to the boat, point in direction 0, go back to x -190 y -150."),
      pair("如果碰到黄色：说「成功登陆了，我们一共用了」接上 time 再接「秒！」，停 2 秒，停止全部。如果碰到很浅的水面，再移动 3 步。水阀自己重复向右转 1 度。", "If touching yellow: say the landing line joined with time and the word for seconds, wait 2 seconds, stop all. If touching the pale current, move 3 more steps. The valve forever turns right 1 degree.")
    ],
    upgrade: [
      pair("把移动的步数改小一点，海峡会更难开过去。", "Make the move steps smaller so the strait is harder to cross.")
    ],
    create: [
      pair("再加一个会挡路的角色，碰到它也要重新开始。", "Add another sprite that blocks the way and sends the boat back to the start.")
    ],
    sprites: [
      {
        name: pair("舞台", "Stage"),
        stacks: [[
          { t: "hat" },
          { t: "setVar", name: "time", n: 0 },
          { t: "forever", body: [{ t: "wait", n: 1 }, { t: "changeVar", name: "time", n: 1 }] }
        ]]
      },
      {
        name: pair("小船", "Boat"),
        stacks: [[
          { t: "hat" },
          { t: "costume", name: pair("船", "boat") },
          { t: "point", d: "90" },
          { t: "go", x: -190, y: -150 },
          { t: "forever", body: [
            { t: "if", cond: pair("到鼠标的距离 > 5", "distance to mouse > 5"), body: [
              { t: "pointAt", to: pair("鼠标指针", "mouse pointer") },
              { t: "move", n: 2 }
            ]},
            { t: "if", cond: pair("碰到浅绿色 或 碰到水阀", "touching pale green or valve"), body: [
              { t: "costume", name: pair("碎裂", "smashed") },
              { t: "say", m: pair("呀，失败了！", "Oh no, I failed!"), s: 1 },
              { t: "costume", name: pair("船", "boat") },
              { t: "point", d: "0" },
              { t: "go", x: -190, y: -150 }
            ]},
            { t: "if", cond: pair("碰到颜色 黄色海岸", "touching color yellow shore"), body: [
              { t: "say", m: pair("成功登陆了，我们一共用了 time 秒！", "We landed! It took time seconds!"), s: 2 },
              { t: "stop", what: pair("全部", "all") }
            ]},
            { t: "if", cond: pair("碰到很浅的水面", "touching the pale current"), body: [{ t: "move", n: 3 }] }
          ]}
        ]]
      },
      {
        name: pair("水阀", "Valve"),
        stacks: [[{ t: "hat" }, { t: "forever", body: [{ t: "turn", n: 1 }] }]]
      }
    ],
    codeNote: pair("速度更快的那一块，是再移动 3 步，只有碰到很浅的水面才发生。", "The faster stretch is another move of 3 steps, and it runs only on the pale current.")
  },
  {
    n: 13,
    title: pair("猜数字", "Guess the number"),
    sb3: "../S1-1 Scratch入门篇/第13课：猜数字/第13课：猜数字.sb3",
    lead: pair("角色心里想一个 1 到 100 的数。你有 10 次机会，它会告诉你太大还是太小。", "The sprite picks a number from 1 to 100. You have 10 tries, and it tells you too high or too low."),
    task: pair("绿旗后把「数字」设成 1 到 100 的随机数，「次数」设为 0，换成疑问造型。重复 10 次：次数加 1，询问猜的数。比数字大就换「高了」并说太大了；比数字小说太小了；相等就说用了几次并停止全部。10 次都没猜中，就说出答案并停止全部。", "After the flag, set 数字 to a random number from 1 to 100, set 次数 to 0, and switch to the question costume. Repeat 10 times: add 1 to 次数 and ask for a guess. Too high switches to the high costume. Too low says too small. Equal says how many tries and stops all. After 10 misses, say the answer and stop all."),
    flow: [
      { kind: "event", text: pair("移到舞台下方，换成疑问造型", "Go to the lower stage and switch to the question costume") },
      { kind: "control", text: pair("数字设为 1 到 100 的随机数，次数设为 0", "Set the secret to a random 1–100, and tries to 0") },
      { kind: "control", text: pair("重复 10 次：次数加 1，询问", "Repeat 10: add 1 to tries, then ask") },
      { kind: "control", text: pair("太大、太小、答对，三种说法", "Three replies: too high, too low, correct") },
      { kind: "looks", text: pair("10 次用完，说出答案", "After 10 tries, say the answer") }
    ],
    modules: ["hat", "go", "costume", "setVar", "repeat", "changeVar", "ask", "if", "say", "stop"],
    hints: [
      pair("角色先移到 x 0、y -50，换成造型「疑问」。新建变量「数字」和「次数」。", "Go to x 0 y -50 and switch costume to the question mark. Make variables 数字 and 次数."),
      pair("将数字设为 1 到 100 的随机数，将次数设为 0。", "Set 数字 to a random number from 1 to 100. Set 次数 to 0."),
      pair("重复执行 10 次。里面先将次数增加 1，再询问「猜猜看，我想的是几呢？在 1 到 100 之间哦！」并等待。", "Repeat 10. Inside, change 次数 by 1, then ask the guess question and wait."),
      pair("如果回答大于数字：换成「高了」，说「太大了！」1 秒。如果回答小于数字：换成「低了」，说「太小了！」1 秒。", "If answer is greater than 数字: switch to the high costume and say too high for 1 second. If answer is less: switch to the low costume and say too low for 1 second."),
      pair("如果回答等于数字：换成「答对」，说「恭喜你，答对了！我们一共用了」接上次数再接「次机会」，然后停止全部。重复执行的外面：说「太遗憾了，我们的答案是」接上数字，再停止全部。", "If answer equals 数字: switch to the correct costume, say the congratulations line joined with 次数, then stop all. After the repeat: say the answer line joined with 数字, then stop all.")
    ],
    upgrade: [
      pair("把机会改成 7 次，或者把范围改成 1 到 50。", "Change the tries to 7, or change the range to 1–50.")
    ],
    create: [
      pair("答对的时候，让角色换一个更大的造型，或者播放一段声音。", "When the guess is right, switch to a bigger costume or play a sound.")
    ],
    sprites: [
      {
        name: pair("角色1", "Sprite 1"),
        stacks: [[
          { t: "hat" },
          { t: "go", x: 0, y: -50 },
          { t: "costume", name: pair("疑问", "question") },
          { t: "setVar", name: pair("数字", "number"), n: pair("1 到 100 的随机数", "pick random 1 to 100") },
          { t: "setVar", name: pair("次数", "tries"), n: 0 },
          { t: "repeat", n: 10, body: [
            { t: "changeVar", name: pair("次数", "tries"), n: 1 },
            { t: "ask", q: pair("猜猜看，我想的是几呢？在1~100之间哦！", "Guess my number from 1 to 100!") },
            { t: "if", cond: pair("回答 > 数字", "answer > number"), body: [
              { t: "costume", name: pair("高了", "too high") },
              { t: "say", m: pair("太大了！", "Too high!"), s: 1 }
            ]},
            { t: "if", cond: pair("回答 < 数字", "answer < number"), body: [
              { t: "costume", name: pair("低了", "too low") },
              { t: "say", m: pair("太小了！", "Too low!"), s: 1 }
            ]},
            { t: "if", cond: pair("回答 = 数字", "answer = number"), body: [
              { t: "costume", name: pair("答对", "correct") },
              { t: "say", m: pair("恭喜你，答对了！我们一共用了次数次机会", "You got it! Tries used: 次数"), s: 1 },
              { t: "stop", what: pair("全部", "all") }
            ]}
          ]},
          { t: "say", m: pair("太遗憾了，我们的答案是数字", "Too bad. The answer was 数字"), s: 1 },
          { t: "stop", what: pair("全部", "all") }
        ]]
      }
    ]
  },
  {
    n: 14,
    title: pair("思维图形", "Number patterns"),
    sb3: "../S1-1 Scratch入门篇/第14课：思维图形/第14课：思维图形.sb3",
    lead: pair("两颗骰子先转一转，再停在两个随机点数上。把它们加起来。", "Two dice spin, then stop on two random numbers. Add them."),
    task: pair("询问角色记下答题次数，并把数字 1、数字 2 设成 1 到 6 的随机数。一直询问两数相加是多少。答对就说出用了几次并停止全部，答错就说再来一次。两颗骰子各自先快速换造型，再换成自己那个数字的造型。", "The asker counts attempts and sets 数字1 and 数字2 to random numbers from 1 to 6. It keeps asking for the sum. A correct answer says how many tries and stops all. A wrong answer says to try again. Each die flips costumes quickly, then switches to the costume of its number."),
    flow: [
      { kind: "event", text: pair("数字 1 和数字 2 各取 1 到 6", "Pick 1–6 for each number") },
      { kind: "sensing", text: pair("询问相加是多少", "Ask for the sum") },
      { kind: "control", text: pair("答对就停止，答错就鼓励再来", "Stop when correct, encourage another try when wrong") },
      { kind: "looks", text: pair("骰子先快转，再停在对应点数", "The dice spin quickly, then stop on their numbers") }
    ],
    modules: ["hat", "go", "setVar", "forever", "changeVar", "ask", "ifelse", "say", "stop", "wait", "repeat", "next", "costume", "show"],
    hints: [
      pair("询问角色移到 x 168、y 111。将答题次数设为 0。将数字1、数字2 都设为 1 到 6 的随机数。", "Move the asker to x 168 y 111. Set 答题次数 to 0. Set both 数字1 and 数字2 to a random number from 1 to 6."),
      pair("重复执行：答题次数增加 1，询问「聪明的小朋友们来算一算下面的数字相加是多少？」并等待。", "Forever: change 答题次数 by 1, then ask for the sum and wait."),
      pair("如果回答等于数字1加数字2，就说「好厉害，我们用了」接上答题次数再接「次，回答正确」，然后停止全部。否则说「不要灰心，再来一次」1 秒。", "If answer equals 数字1 + 数字2, say the success line joined with 答题次数, then stop all. Else say to try again for 1 second."),
      pair("示例角色：绿旗，移到 x -62、y 26，显示。", "Example sprite: flag, go to x -62 y 26, show."),
      pair("骰子1 先等待 0.1 秒，移到 x -130、y -60。重复随机 1 到 10 次：下一个造型，等待 0.05 秒。最后换成数字1 对应的造型。骰子2 移到 x 0、y -60，最后换成数字2。", "Die 1 waits 0.1 seconds, goes to x -130 y -60, repeats a random 1 to 10 times of next costume and wait 0.05, then switches costume to 数字1. Die 2 goes to x 0 y -60 and ends on 数字2.")
    ],
    upgrade: [
      pair("把加法改成减法，记得让大的数在前面。", "Change the sum to a difference, and keep the larger number first.")
    ],
    create: [
      pair("再加一颗骰子，问三个数加起来是多少。", "Add a third die and ask for the sum of three numbers.")
    ],
    sprites: [
      {
        name: pair("询问", "Asker"),
        stacks: [[
          { t: "hat" },
          { t: "go", x: 168, y: 111 },
          { t: "setVar", name: pair("答题次数", "tries"), n: 0 },
          { t: "setVar", name: pair("数字1", "number 1"), n: pair("1 到 6 的随机数", "pick random 1 to 6") },
          { t: "setVar", name: pair("数字2", "number 2"), n: pair("1 到 6 的随机数", "pick random 1 to 6") },
          { t: "forever", body: [
            { t: "changeVar", name: pair("答题次数", "tries"), n: 1 },
            { t: "ask", q: pair("聪明的小朋友们来算一算下面的数字相加是多少？", "What is the sum of the numbers below?") },
            { t: "ifelse", cond: pair("回答 = 数字1 + 数字2", "answer = number 1 + number 2"),
              yes: [
                { t: "say", m: pair("好厉害，我们用了答题次数次，回答正确", "Nice! Correct in 答题次数 tries"), s: 1 },
                { t: "stop", what: pair("全部", "all") }
              ],
              no: [{ t: "say", m: pair("不要灰心，再来一次", "Don't give up. Try again"), s: 1 }]
            }
          ]}
        ]]
      },
      {
        name: pair("骰子1", "Die 1"),
        stacks: [[
          { t: "hat" },
          { t: "wait", n: 0.1 },
          { t: "go", x: -130, y: -60 },
          { t: "repeat", n: pair("1 到 10 的随机数", "pick random 1 to 10"), body: [{ t: "next" }, { t: "wait", n: 0.05 }] },
          { t: "costume", name: pair("数字1", "number 1") }
        ]]
      },
      {
        name: pair("骰子2", "Die 2"),
        stacks: [[
          { t: "hat" },
          { t: "wait", n: 0.1 },
          { t: "go", x: 0, y: -60 },
          { t: "repeat", n: pair("1 到 10 的随机数", "pick random 1 to 10"), body: [{ t: "next" }, { t: "wait", n: 0.05 }] },
          { t: "costume", name: pair("数字2", "number 2") }
        ]]
      }
    ]
  },
  {
    n: 15,
    title: pair("速算爬树", "Speed-math climb"),
    sb3: "../S1-1 Scratch入门篇/第15课：速算爬树/第15课：速算爬树.sb3",
    lead: pair("算对一道加法，米乐熊就往上爬一截。爬到蜂蜜那里，会告诉你用了多少秒。", "Each correct sum lifts Milo one step. At the honey, he tells you how many seconds it took."),
    task: pair("米乐熊从树下开始，造型是爬树。一直检查：如果 y 大于 110，就说出计时器的秒数并停止全部。否则一直换新的 a、b，询问 a+b，直到答对，再将 y 增加 30，换下一个造型。", "Milo starts under the tree in the climbing costume. Forever: if y is greater than 110, say the timer seconds and stop all. Otherwise keep picking new a and b and asking a+b until the answer is right, then change y by 30 and go to the next costume."),
    flow: [
      { kind: "event", text: pair("移到树下，换成爬树造型", "Go under the tree and switch to the climbing costume") },
      { kind: "sensing", text: pair("记下计时器，并抽出两个 1 到 9 的数", "Read the timer and pick two numbers from 1 to 9") },
      { kind: "control", text: pair("爬得够高就报时并停止", "High enough: say the time and stop") },
      { kind: "sensing", text: pair("没答对就换题，再问一次", "A wrong answer gets a new question") },
      { kind: "motion", text: pair("答对就向上 30，换造型", "A right answer moves up 30 and changes costume") }
    ],
    modules: ["hat", "go", "costume", "forever", "setVar", "if", "say", "stop", "until", "ask", "dxy", "next"],
    hints: [
      pair("绿旗，移到 x -108、y -126，换成造型「爬树」。变量有：时间、a、b。", "Flag, go to x -108 y -126, switch costume to climbing. Variables: 时间, a, and b."),
      pair("重复执行一开始，就把时间设为计时器四舍五入后的数，a 和 b 各设为 1 到 9 的随机数。", "At the start of forever, set 时间 to the timer rounded, and set a and b each to a random number from 1 to 9."),
      pair("如果 y 坐标大于 110，说「小朋友好厉害，用了」接上时间再接「秒吃到了蜂蜜」，停 2 秒，停止全部。", "If y position is greater than 110, say the honey line joined with 时间 for 2 seconds, then stop all."),
      pair("重复执行直到回答等于 a+b。里面重新抽 a 和 b，再询问「a + b =？」并等待。", "Repeat until answer equals a+b. Inside, pick a and b again, then ask a + b = ? and wait."),
      pair("答对以后，将 y 增加 30，下一个造型。", "After a correct answer, change y by 30 and go to the next costume.")
    ],
    upgrade: [
      pair("把每次上升改成 20，看看要多答几题才能到蜂蜜。", "Change each climb to 20 and see how many more answers it takes to reach the honey.")
    ],
    create: [
      pair("加一个倒计时。时间到了还没爬到，就说没吃到蜂蜜。", "Add a countdown. If time runs out before the top, say the honey was missed.")
    ],
    sprites: [
      {
        name: pair("米乐熊", "Milo"),
        stacks: [[
          { t: "hat" },
          { t: "go", x: -108, y: -126 },
          { t: "costume", name: pair("爬树", "climbing") },
          { t: "forever", body: [
            { t: "setVar", name: pair("时间", "time"), n: pair("计时器四舍五入", "timer rounded") },
            { t: "setVar", name: "a", n: pair("1 到 9 的随机数", "pick random 1 to 9") },
            { t: "setVar", name: "b", n: pair("1 到 9 的随机数", "pick random 1 to 9") },
            { t: "if", cond: pair("y 坐标 > 110", "y position > 110"), body: [
              { t: "say", m: pair("小朋友好厉害，用了时间秒吃到了蜂蜜", "You reached the honey in 时间 seconds"), s: 2 },
              { t: "stop", what: pair("全部", "all") }
            ]},
            { t: "until", cond: pair("回答 = a + b", "answer = a + b"), body: [
              { t: "setVar", name: "a", n: pair("1 到 9 的随机数", "pick random 1 to 9") },
              { t: "setVar", name: "b", n: pair("1 到 9 的随机数", "pick random 1 to 9") },
              { t: "ask", q: pair("a + b =？", "a + b = ?") }
            ]},
            { t: "dxy", axis: "y", n: 30 },
            { t: "next" }
          ]}
        ]]
      }
    ]
  },
  {
    n: 16,
    title: pair("爬杆大比拼", "Pole-climbing race"),
    sb3: "../S1-1 Scratch入门篇/第16课：爬杆大比拼/第16课：爬杆大比拼.sb3",
    lead: pair("狮子和兔子自己往上爬。熊要你算对加法，才向上一截。谁先到顶，谁说胜利了。", "The lion and the rabbit climb by themselves. The bear climbs only when you answer an addition. Whoever reaches the top first says they won."),
    task: pair("三个角色都用左右翻转，面向右边。狮子每次 y 增加 2，换造型，等 0.7 秒。兔子每次 y 增加 3，等 0.5 秒。熊一直出 1 到 10 的加法，答对才 y 增加 30 并换造型。谁的 y 大于 120，谁说「胜利了！」并停止全部。", "All three use left-right and point right. The lion changes y by 2, switches costume, and waits 0.7 seconds. The rabbit changes y by 3 and waits 0.5 seconds. The bear keeps asking an addition from 1 to 10 and climbs 30 only when the answer is right. Whoever has y greater than 120 says they won and stops all."),
    flow: [
      { kind: "event", text: pair("三个角色各自回到杆下", "Each racer starts at the bottom of a pole") },
      { kind: "motion", text: pair("狮子、兔子按自己的速度往上爬", "The lion and the rabbit climb at their own speeds") },
      { kind: "sensing", text: pair("熊要等加法答对才往上", "The bear climbs only after a correct sum") },
      { kind: "looks", text: pair("y 超过 120 就说胜利了", "y past 120 means victory") }
    ],
    modules: ["hat", "go", "point", "rot", "forever", "dxy", "next", "wait", "if", "say", "stop", "setVar", "until", "ask"],
    hints: [
      pair("狮子：绿旗，移到 x -92、y -98，面向 90，左右翻转。重复执行：y 增加 2，下一个造型，等待 0.7 秒。如果 y 大于 120，说「胜利了！」2 秒，停止全部。", "Lion: flag, go to x -92 y -98, point in direction 90, left-right. Forever: change y by 2, next costume, wait 0.7 seconds. If y is greater than 120, say victory for 2 seconds and stop all."),
      pair("兔子移到 x 168、y -100。重复执行：y 增加 3，下一个造型，等待 0.5 秒。到顶就说「胜利了！」并停止全部。兔子用的是「说」，不用秒数。", "Rabbit goes to x 168 y -100. Forever: change y by 3, next costume, wait 0.5 seconds. At the top it says victory without a time, then stop all."),
      pair("熊有两条绿旗脚本。一条先移到 x 38、y -93，左右翻转，面向 90，然后一直检查 y 是否大于 120。", "The bear has two flag scripts. One goes to x 38 y -93, sets left-right, points in direction 90, then keeps checking whether y is greater than 120."),
      pair("另一条重复执行：a、b 各设为 1 到 10 的随机数。重复执行直到回答等于 a+b，询问「a + b =?」。答对以后，y 增加 30，下一个造型。", "The other forever sets a and b to random numbers from 1 to 10. Repeat until answer equals a+b, asking a + b = ?. Then change y by 30 and go to the next costume.")
    ],
    upgrade: [
      pair("把兔子的等待改成 0.8 秒，看熊能不能抢先到顶。", "Change the rabbit's wait to 0.8 seconds and see if the bear can win.")
    ],
    create: [
      pair("给先到顶的角色加一个欢呼的造型。", "Give the winner an extra cheering costume.")
    ],
    sprites: [
      {
        name: pair("狮子爬", "Climbing lion"),
        stacks: [[
          { t: "hat" }, { t: "go", x: -92, y: -98 }, { t: "point", d: "90" }, { t: "rot" },
          { t: "forever", body: [
            { t: "dxy", axis: "y", n: 2 },
            { t: "next" },
            { t: "wait", n: 0.7 },
            { t: "if", cond: pair("y 坐标 > 120", "y position > 120"), body: [
              { t: "say", m: pair("胜利了！", "I won!"), s: 2 },
              { t: "stop", what: pair("全部", "all") }
            ]}
          ]}
        ]]
      },
      {
        name: pair("熊爬", "Climbing bear"),
        stacks: [
          [
            { t: "hat" },
            { t: "forever", body: [
              { t: "setVar", name: "a", n: pair("1 到 10 的随机数", "pick random 1 to 10") },
              { t: "setVar", name: "b", n: pair("1 到 10 的随机数", "pick random 1 to 10") },
              { t: "until", cond: pair("回答 = a + b", "answer = a + b"), body: [
                { t: "ask", q: pair("a + b =?", "a + b = ?") }
              ]},
              { t: "if", cond: pair("回答 = a + b", "answer = a + b"), body: [
                { t: "dxy", axis: "y", n: 30 },
                { t: "next" }
              ]}
            ]}
          ],
          [
            { t: "hat" }, { t: "go", x: 38, y: -93 }, { t: "rot" }, { t: "point", d: "90" },
            { t: "forever", body: [
              { t: "if", cond: pair("y 坐标 > 120", "y position > 120"), body: [
                { t: "say", m: pair("胜利了！", "I won!"), s: 2 },
                { t: "stop", what: pair("全部", "all") }
              ]}
            ]}
          ]
        ]
      },
      {
        name: pair("兔子爬", "Climbing rabbit"),
        stacks: [[
          { t: "hat" }, { t: "go", x: 168, y: -100 }, { t: "point", d: "90" }, { t: "rot" },
          { t: "forever", body: [
            { t: "dxy", axis: "y", n: 3 },
            { t: "next" },
            { t: "wait", n: 0.5 },
            { t: "if", cond: pair("y 坐标 > 120", "y position > 120"), body: [
              { t: "say", m: pair("胜利了！", "I won!"), s: 2 },
              { t: "stop", what: pair("全部", "all") }
            ]}
          ]}
        ]]
      }
    ],
    codeNote: pair("兔子到顶时，作品里用的是不带秒数的「说」。页面上写成说 2 秒，是为了和另外两个角色放在同一种积木里。搭兔子时可以不填秒数。", "At the top, the rabbit uses say without a time. The page shows 2 seconds so it matches the other racers. You can leave the rabbit's say without seconds.")
  },
  {
    n: 17,
    title: pair("炫彩烟花", "Colorful fireworks"),
    sb3: "../S1-1 Scratch入门篇/第17课 ：炫彩烟花/第17课：炫彩烟花.sb3",
    lead: pair("一朵烟花先升到天上，再炸开成很多彩色的小火花，火花慢慢落下、变淡。", "A firework rises, then bursts into many colored sparks. The sparks fall and fade."),
    task: pair("烟花先隐藏。重复执行里随机等一会儿，显示，升到空中，播放爆炸，再克隆自己几十次。每个克隆体随机一个颜色和速度，一直改变位置，虚像慢慢增加，落到舞台下面就隐藏并删除。", "The firework starts hidden. Forever, it waits a random moment, shows, rises, plays the boom, then clones itself dozens of times. Each clone gets a random color and speed, keeps moving, fades, and deletes itself below the stage."),
    flow: [
      { kind: "looks", text: pair("先隐藏，过一会儿再出现", "Hide first, then appear after a short wait") },
      { kind: "motion", text: pair("从底部滑到空中", "Glide from the bottom into the sky") },
      { kind: "sound", text: pair("播放爆炸", "Play the boom") },
      { kind: "control", text: pair("克隆出很多火花", "Clone many sparks") },
      { kind: "looks", text: pair("火花变色、下落、变淡，然后删除", "Sparks change color, fall, fade, then delete") }
    ],
    modules: ["hat", "hide", "forever", "wait", "show", "costume", "setVar", "go", "glide", "sound", "effect", "repeat", "clone", "whenClone", "until", "dxy", "changeVar", "delClone"],
    hints: [
      pair("绿旗后先隐藏。重复执行：等待 0.5 到 2 秒的随机数，显示，换成造型「烟火」。", "After the flag, hide. Forever: wait a random 0.5 to 2 seconds, show, switch costume to the rising firework."),
      pair("把变量 x 设为 -200 到 200 的随机数。移到 x 这个数、y -170。在 1 秒内滑行到同一个 x、y 为 0 到 170 的随机数。", "Set variable x to a random number from -200 to 200. Go to that x and y -170. Glide 1 second to the same x and a random y from 0 to 170."),
      pair("播放声音「爆炸」。将虚像特效设为 0，隐藏，换成造型「爆炸烟花」。", "Play the boom sound. Set the ghost effect to 0, hide, and switch costume to the burst."),
      pair("重复 50 到 80 的随机数次：克隆自己。", "Repeat a random 50 to 80 times: create clone of myself."),
      pair("当作为克隆体启动时：x坐标设为 -4 到 4 的随机数，y坐标设为 1 到 4 的随机数，颜色特效设为 1 到 150 的随机数，显示。重复执行直到 y 坐标小于 -170：x 增加 x坐标，y 增加 y坐标，y坐标增加 -0.2，虚像增加 1。然后隐藏，删除此克隆体。", "When I start as a clone: set x坐标 to random -4 to 4, y坐标 to random 1 to 4, color effect to random 1 to 150, and show. Repeat until y position is less than -170: change x by x坐标, change y by y坐标, change y坐标 by -0.2, change ghost by 1. Then hide and delete this clone.")
    ],
    upgrade: [
      pair("把克隆次数改少，烟花会更稀疏。改多，会更密。", "Fewer clones make a thinner burst. More clones make a thicker one.")
    ],
    create: [
      pair("再给一种火花换成别的造型，让夜空里有两种烟花。", "Give one kind of spark another costume so the sky has two kinds of fireworks.")
    ],
    sprites: [
      {
        name: pair("烟花", "Firework"),
        stacks: [
          [
            { t: "hat" },
            { t: "hide" },
            { t: "forever", body: [
              { t: "wait", n: pair("0.5 到 2 的随机数", "pick random 0.5 to 2") },
              { t: "show" },
              { t: "costume", name: pair("烟火", "rising firework") },
              { t: "setVar", name: "x", n: pair("-200 到 200 的随机数", "pick random -200 to 200") },
              { t: "go", x: "x", y: -170 },
              { t: "glide", s: 1, x: "x", y: pair("0 到 170 的随机数", "pick random 0 to 170") },
              { t: "sound", name: pair("爆炸", "boom") },
              { t: "effect", name: pair("虚像", "ghost"), n: 0 },
              { t: "hide" },
              { t: "costume", name: pair("爆炸烟花", "burst") },
              { t: "repeat", n: pair("50 到 80 的随机数", "pick random 50 to 80"), body: [{ t: "clone" }] }
            ]}
          ],
          [
            { t: "whenClone" },
            { t: "setVar", name: pair("x坐标", "x speed"), n: pair("-4 到 4 的随机数", "pick random -4 to 4") },
            { t: "setVar", name: pair("y坐标", "y speed"), n: pair("1 到 4 的随机数", "pick random 1 to 4") },
            { t: "effect", name: pair("颜色", "color"), n: pair("1 到 150 的随机数", "pick random 1 to 150") },
            { t: "show" },
            { t: "until", cond: pair("y 坐标 < -170", "y position < -170"), body: [
              { t: "dxy", axis: "x", n: pair("x坐标", "x speed") },
              { t: "dxy", axis: "y", n: pair("y坐标", "y speed") },
              { t: "changeVar", name: pair("y坐标", "y speed"), n: -0.2 },
              { t: "chgEffect", name: pair("虚像", "ghost"), n: 1 }
            ]},
            { t: "hide" },
            { t: "delClone" }
          ]
        ]
      }
    ],
    codeNote: pair("下落时，作品里是「将虚像特效增加 1」，不是「将虚像特效设为 1」。颜色特效是设成一个随机数。", "While falling, the project changes the ghost effect by 1. It does not set ghost to 1. The color effect is set to a random number.")
  },
  {
    n: 18,
    title: pair("生日贺卡", "Birthday card"),
    sb3: "../S1-1 Scratch入门篇/第18课：生日贺卡/第18课 生日贺卡.sb3",
    lead: pair("贺卡先自己轻轻晃。点它一下，背景一张张翻开，翻到最后一页就放烟花。", "The card wobbles. Click it and the backdrops turn, page by page. The last page launches fireworks."),
    task: pair("绿旗后显示贺卡，换成贺卡1，并左右小幅转动。点击后隐藏，每隔 0.5 秒换成下一张贺卡，直到贺卡 4。两朵烟花平时隐藏，背景变成贺卡 4 才升空、变大、变色、变淡。", "After the flag, show the card, switch to card 1, and rock it left and right. A click hides it and switches the backdrop every 0.5 seconds until card 4. Both fireworks stay hidden until the backdrop becomes card 4, then they rise, grow, shift color, and fade."),
    flow: [
      { kind: "event", text: pair("绿旗：显示，换成第一张贺卡", "Flag: show, switch to the first card") },
      { kind: "motion", text: pair("左右轻轻转动", "Rock left and right") },
      { kind: "event", text: pair("点击后，一张张换背景", "After the click, turn the backdrops one by one") },
      { kind: "looks", text: pair("换成贺卡 4 时，烟花升起再炸开", "On card 4, the fireworks rise and burst") }
    ],
    modules: ["hat", "show", "backdrop", "point", "go", "forever", "repeat", "turn", "click", "hide", "wait", "whenBack", "costume", "size", "until", "dxy", "effect", "chgSize"],
    hints: [
      pair("打开贺卡的角色：绿旗，显示，换成背景「贺卡1」，面向 90 度，移到 x 149、y -107。", "The opener: flag, show, switch backdrop to card 1, point in direction 90, go to x 149 y -107."),
      pair("重复执行里面放两段：重复 10 次右转 1 度，再重复 10 次左转 1 度。", "Inside forever, repeat 10 of turn right 1 degree, then repeat 10 of turn left 1 degree."),
      pair("当角色被点击：隐藏，等待 0.5 秒，换成背景「贺卡2」，再等 0.5 秒换成「贺卡 3」，再等 0.5 秒换成「贺卡 4」。注意后两张名字里有空格。", "When this sprite clicked: hide, wait 0.5 seconds, switch backdrop to 贺卡2, wait 0.5, switch to 贺卡 3, wait 0.5, switch to 贺卡 4. The last two names include a space."),
      pair("烟花1 和烟花2 在绿旗时都隐藏。当背景换成「贺卡 4」才显示。", "Firework 1 and firework 2 both hide on the green flag. They show when the backdrop switches to 贺卡 4."),
      pair("烟花1：换成「烟花1」，大小设为 20，移到随机的 x 和 y -180。重复执行直到 y 大于 100 到 150 的随机数：y 增加 10。再换成「生日快乐-」，颜色和虚像都设为 0。重复 25 次：大小增加 8，颜色增加 7，虚像增加 1。最后等待 1 秒。烟花2 换成「烟花2」和「铃铛烟花」，大小增加 7，颜色增加 9。", "Firework 1 switches to 烟花1, sets size to 20, and goes to a random x and y -180. Repeat until y is greater than a random 100 to 150: change y by 10. Then switch to the birthday burst, set color and ghost to 0, and repeat 25 of change size by 8, color by 7, ghost by 1. Wait 1 second. Firework 2 uses 烟花2 and the bell burst, change size by 7 and color by 9.")
    ],
    upgrade: [
      pair("在最后一页加上「生日快乐」这句话。", "On the last page, add the words happy birthday.")
    ],
    create: [
      pair("把贺卡中间的图案换成你想送给别人的画。", "Change the middle picture into a drawing you would give someone.")
    ],
    sprites: [
      {
        name: pair("打开贺卡", "Open the card"),
        stacks: [
          [
            { t: "hat" }, { t: "show" },
            { t: "backdrop", name: pair("贺卡1", "card 1") },
            { t: "point", d: "90" },
            { t: "go", x: 149, y: -107 },
            { t: "forever", body: [
              { t: "repeat", n: 10, body: [{ t: "turn", n: 1 }] },
              { t: "repeat", n: 10, body: [{ t: "turn", dir: "left", n: 1 }] }
            ]}
          ],
          [
            { t: "click" }, { t: "hide" }, { t: "wait", n: 0.5 },
            { t: "backdrop", name: pair("贺卡2", "card 2") }, { t: "wait", n: 0.5 },
            { t: "backdrop", name: pair("贺卡 3", "card 3") }, { t: "wait", n: 0.5 },
            { t: "backdrop", name: pair("贺卡 4", "card 4") }
          ]
        ]
      },
      {
        name: pair("烟花1", "Firework 1"),
        stacks: [
          [{ t: "hat" }, { t: "hide" }],
          [
            { t: "whenBack", name: pair("贺卡 4", "card 4") },
            { t: "show" },
            { t: "wait", n: 0.5 },
            { t: "forever", body: [
              { t: "costume", name: pair("烟花1", "firework 1") },
              { t: "size", n: 20 },
              { t: "go", x: pair("随机", "random"), y: -180 },
              { t: "until", cond: pair("y 坐标 > 100 到 150 的随机数", "y position > pick random 100 to 150"), body: [
                { t: "dxy", axis: "y", n: 10 }
              ]},
              { t: "costume", name: pair("生日快乐-", "birthday burst") },
              { t: "effect", name: pair("颜色", "color"), n: 0 },
              { t: "effect", name: pair("虚像", "ghost"), n: 0 },
              { t: "repeat", n: 25, body: [
                { t: "chgSize", n: 8 },
                { t: "chgEffect", name: pair("颜色", "color"), n: 7 },
                { t: "chgEffect", name: pair("虚像", "ghost"), n: 1 }
              ]},
              { t: "wait", n: 1 }
            ]}
          ]
        ]
      }
    ],
    codeNote: pair("烟花2 和烟花1 是同一套上升、变大、变淡。它换成的是「烟花2」和「铃铛烟花」，重复里大小增加 7、颜色增加 9，最后没有再等待 1 秒。变色和变淡用的是「将特效增加」，不是变量积木。", "Firework 2 follows the same rise, grow, and fade. It switches to 烟花2 and the bell burst, changes size by 7 and color by 9, and does not wait 1 second at the end. Color and ghost use change effect, not a variable block.")
  },
  {
    n: 19,
    title: pair("音乐绘本", "Music picture book"),
    sb3: "../S1-1 Scratch入门篇/第19课：音乐绘本/第19课：音乐绘本.sb3",
    lead: pair("背景每隔几秒翻一页，音乐一直播。每一页上，米乐熊用两个造型轻轻动一动。", "The backdrop turns every few seconds while the music plays. On each page, Milo moves between two costumes."),
    task: pair("舞台绿旗后换成背景 1，然后一直等待 4.5 秒再下一个背景，并把绘本音乐播完再播。角色在每一页先停掉自己的其他脚本，再显示、设大小、移到该页的位置，重复两次两个造型。第 9 页和第 10 页隐藏。最后一页播完就停止全部。", "After the flag, the stage switches to backdrop 1, then forever waits 4.5 seconds and goes to the next backdrop, and plays the book music until done before playing it again. On each page the sprite stops its other scripts, shows, sets its size, goes to that page's spot, and repeats two costumes twice. Pages 9 and 10 hide it. The last page stops all."),
    flow: [
      { kind: "looks", text: pair("从第 1 页开始，每隔 4.5 秒翻页", "Start on page 1 and turn the page every 4.5 seconds") },
      { kind: "sound", text: pair("绘本音乐播完再播", "Play the book music again after it finishes") },
      { kind: "looks", text: pair("每一页换位置，并在两个造型之间切换", "Each page has its own place and two costumes") },
      { kind: "control", text: pair("有的页隐藏，最后一页停止全部", "Some pages hide the sprite. The last page stops all") }
    ],
    modules: ["hat", "backdrop", "forever", "wait", "nextBackdrop", "soundUntil", "whenBack", "stop", "show", "size", "go", "repeat", "costume", "hide"],
    hints: [
      pair("舞台第一条：绿旗，换成背景 1，重复执行，等待 4.5 秒，下一个背景。", "Stage, script 1: flag, switch backdrop to 1, forever, wait 4.5 seconds, next backdrop."),
      pair("舞台第二条：绿旗，重复执行，播放声音「绘本BGM」等待播完。", "Stage, script 2: flag, forever, play sound 绘本BGM until done."),
      pair("角色在每一页都用「当背景换成」。一开始先停止该角色的其他脚本，避免上一页还在动。", "The sprite uses when backdrop switches to for every page. First stop the other scripts in this sprite, so the previous page does not keep running."),
      pair("第 1 页：显示，大小设为 80，移到 x -4、y -108。重复 2 次：换成「开心」，等待 1 秒，换成「开心1」，等待 1 秒。", "Page 1: show, set size to 80, go to x -4 y -108. Repeat 2: switch to happy, wait 1 second, switch to happy 1, wait 1 second."),
      pair("第 2 页到第 8 页、第 11 页都是同一套，只是大小、坐标和两个造型不同。第 9 页和第 10 页只隐藏。第 11 页重复两次以后，停止全部。", "Pages 2 through 8 and page 11 use the same pattern, with their own size, position, and two costumes. Pages 9 and 10 only hide. After page 11 repeats twice, stop all.")
    ],
    upgrade: [
      pair("把翻页的 4.5 秒改成 6 秒，每一页可以看得更久。", "Change the 4.5 second page turn to 6 seconds so each page stays longer.")
    ],
    create: [
      pair("给其中一页换成你画的造型。", "Replace one page's costumes with drawings of your own.")
    ],
    sprites: [
      {
        name: pair("舞台", "Stage"),
        stacks: [
          [
            { t: "hat" },
            { t: "backdrop", name: "1" },
            { t: "forever", body: [{ t: "wait", n: 4.5 }, { t: "nextBackdrop" }] }
          ],
          [{ t: "hat" }, { t: "forever", body: [{ t: "soundUntil", name: pair("绘本BGM", "book music") }] }]
        ]
      },
      {
        name: pair("米乐熊", "Milo"),
        stacks: [
          [
            { t: "whenBack", name: "1" },
            { t: "stop", what: pair("该角色的其他脚本", "other scripts in sprite") },
            { t: "show" },
            { t: "size", n: 80 },
            { t: "go", x: -4, y: -108 },
            { t: "repeat", n: 2, body: [
              { t: "costume", name: pair("开心", "happy") }, { t: "wait", n: 1 },
              { t: "costume", name: pair("开心1", "happy 1") }, { t: "wait", n: 1 }
            ]}
          ],
          [
            { t: "whenBack", name: "9" },
            { t: "stop", what: pair("该角色的其他脚本", "other scripts in sprite") },
            { t: "hide" }
          ],
          [
            { t: "whenBack", name: "11" },
            { t: "stop", what: pair("该角色的其他脚本", "other scripts in sprite") },
            { t: "show" },
            { t: "size", n: 60 },
            { t: "go", x: 82, y: -63 },
            { t: "repeat", n: 2, body: [
              { t: "costume", name: pair("告别", "goodbye") }, { t: "wait", n: 1 },
              { t: "costume", name: pair("告别1", "goodbye 1") }, { t: "wait", n: 1 },
              { t: "stop", what: pair("全部", "all") }
            ]}
          ]
        ]
      }
    ],
    codeNote: pair("第 2 页到第 8 页也各有一条「当背景换成」。造型依次是蜂蜜、疑问、害怕、疑问、猜数字、爬杆、吹萨克斯，每一组都有一个不带数字和一个带 1 的造型。第 10 页同样只隐藏。", "Pages 2 through 8 each have their own when backdrop switches to. The costume pairs are honey, question, scared, question, guess-the-number, climbing, and saxophone. Each pair has one costume and a second costume with 1 in the name. Page 10 only hides, like page 9.")
  },
  {
    n: 20,
    title: pair("动画绘本", "Animated picture book"),
    sb3: "../S1-1 Scratch入门篇/第20课：动画绘本/第20课：动画绘本.sb3",
    lead: pair("还是一页一页翻开的绘本。这一课让每一页上的米乐熊在两个造型之间来回换，看起来像在动。", "This is still a picture book that turns page by page. Here Milo swaps two costumes on each page, so he looks as if he is moving."),
    task: pair("舞台从背景 1 开始，每 4.5 秒下一个背景，音乐播完再播。每一页先停掉这个角色的其他脚本，再显示到这一页的位置，把两个造型各停 1 秒，重复 2 次。没有角色的页面只隐藏。最后一页做完就停止全部。", "The stage starts on backdrop 1, turns every 4.5 seconds, and replays the music after it finishes. Each page stops the sprite's other scripts, shows it at that page's spot, and holds each of two costumes for 1 second, twice. Pages without the character only hide. The last page stops all when it finishes."),
    flow: [
      { kind: "looks", text: pair("背景自动翻页", "The backdrop turns by itself") },
      { kind: "sound", text: pair("音乐循环播放", "The music repeats") },
      { kind: "looks", text: pair("两个造型交替，角色就动起来", "Two costumes take turns, so the character moves") },
      { kind: "control", text: pair("翻到最后一页，故事停住", "The last page stops the story") }
    ],
    modules: ["hat", "backdrop", "forever", "wait", "nextBackdrop", "soundUntil", "whenBack", "stop", "show", "hide", "size", "go", "repeat", "costume"],
    hints: [
      pair("舞台和音乐绘本一样：换成背景 1，重复执行等待 4.5 秒再下一个背景。另一条重复播放「绘本BGM」直到播完。", "The stage matches the music book: switch backdrop to 1, forever wait 4.5 seconds, next backdrop. Another script plays 绘本BGM until done, forever."),
      pair("动画来自重复 2 次的两个造型。例如第 1 页是「开心」和「开心1」，各等待 1 秒。", "The motion comes from repeating two costumes twice. Page 1 uses happy and happy 1, each with a 1 second wait."),
      pair("换页时先停止该角色的其他脚本。不然上一页的等待还没完，角色会在两页之间乱跳。", "When the page changes, stop the other scripts in this sprite first. Otherwise a wait from the previous page is still running and the sprite jumps between pages."),
      pair("第 1 页大小 80，位置 x -4、y -108。第 6 页和第 7 页大小是 50。第 11 页大小 60，位置 x 82、y -63，造型是「告别」和「告别1」。", "Page 1 is size 80 at x -4 y -108. Pages 6 and 7 are size 50. Page 11 is size 60 at x 82 y -63, with the goodbye costumes."),
      pair("背景 9 和背景 10：停止其他脚本，然后隐藏。背景 11 的重复里面，最后一块是停止全部。", "Backdrops 9 and 10: stop the other scripts, then hide. Inside backdrop 11's repeat, the last block is stop all.")
    ],
    upgrade: [
      pair("把等待 1 秒改成 0.4 秒，同一页上的动作会更快。", "Change the 1 second wait to 0.4 seconds so the motion on a page is quicker.")
    ],
    create: [
      pair("选一页，再多画一个造型，让重复里换成三个造型。", "Pick one page, draw a third costume, and use three costumes inside the repeat.")
    ],
    sprites: [
      {
        name: pair("舞台", "Stage"),
        stacks: [
          [
            { t: "hat" },
            { t: "backdrop", name: "1" },
            { t: "forever", body: [{ t: "wait", n: 4.5 }, { t: "nextBackdrop" }] }
          ],
          [{ t: "hat" }, { t: "forever", body: [{ t: "soundUntil", name: pair("绘本BGM", "book music") }] }]
        ]
      },
      {
        name: pair("米乐熊", "Milo"),
        stacks: [
          [
            { t: "whenBack", name: "1" },
            { t: "stop", what: pair("该角色的其他脚本", "other scripts in sprite") },
            { t: "show" },
            { t: "size", n: 80 },
            { t: "go", x: -4, y: -108 },
            { t: "repeat", n: 2, body: [
              { t: "costume", name: pair("开心", "happy") }, { t: "wait", n: 1 },
              { t: "costume", name: pair("开心1", "happy 1") }, { t: "wait", n: 1 }
            ]}
          ],
          [
            { t: "whenBack", name: "6" },
            { t: "stop", what: pair("该角色的其他脚本", "other scripts in sprite") },
            { t: "show" },
            { t: "size", n: 50 },
            { t: "go", x: 29, y: -63 },
            { t: "repeat", n: 2, body: [
              { t: "costume", name: pair("猜数字", "guess") }, { t: "wait", n: 1 },
              { t: "costume", name: pair("猜数字1", "guess 1") }, { t: "wait", n: 1 }
            ]}
          ],
          [
            { t: "whenBack", name: "11" },
            { t: "stop", what: pair("该角色的其他脚本", "other scripts in sprite") },
            { t: "show" },
            { t: "size", n: 60 },
            { t: "go", x: 82, y: -63 },
            { t: "repeat", n: 2, body: [
              { t: "costume", name: pair("告别", "goodbye") }, { t: "wait", n: 1 },
              { t: "costume", name: pair("告别1", "goodbye 1") }, { t: "wait", n: 1 },
              { t: "stop", what: pair("全部", "all") }
            ]}
          ]
        ]
      }
    ],
    codeNote: pair("其余页也是「当背景换成」加上两个造型。第 2 页蜂蜜，第 3 页和第 5 页疑问，第 4 页害怕，第 7 页爬杆，第 8 页吹萨克斯。第 9 页和第 10 页隐藏。", "The other pages also use when backdrop switches to and a costume pair. Page 2 is honey, pages 3 and 5 are the question, page 4 is scared, page 7 is climbing, and page 8 is the saxophone. Pages 9 and 10 hide.")
  }
];

(function fixLesson1() {
  const lesson = window.LESSONS[0];
  const right = [];
  const up = [];
  for (let i = 0; i < 4; i++) right.push({ t: "next" }, { t: "move", n: 30 }, { t: "wait", n: 1 });
  for (let i = 0; i < 8; i++) up.push({ t: "next" }, { t: "move", n: 30 }, { t: "wait", n: 1 });
  lesson.sprites[0].stacks[0] = [
    { t: "hat" }, { t: "rot" }, { t: "go", x: -112, y: -105 }, { t: "point", d: "90" },
    { t: "say", m: pair("出发喽", "Let's go"), s: 2 }
  ].concat(right).concat([{ t: "point", d: "0" }]).concat(up).concat([
    { t: "say", m: pair("蜂蜜真好吃！", "The honey is yummy!"), s: 2 }
  ]);
})();
