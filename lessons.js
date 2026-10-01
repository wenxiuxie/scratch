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
