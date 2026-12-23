const rain = {
  "id": "rain",
  "topic": "Perspectives",
  "title": "请把这场雨停一下",
  "subtitle": "Could You Stop the Rain for a Moment?",
  "summary": "如果 AI 能替我们造一场雨，我想看看雨停后的第一秒。",
  "alt": [
    "雨后的山路，远处的车灯在路面映出两道金色的光。",
    "On a wet mountain road, two headlights cast long gold reflections."
  ],
  "sources": [
    [
      "OpenAI · Introducing OpenAI Voyager",
      "https://openai.com/index/voyager/"
    ]
  ],
  "text": [
    "请把这场雨停一下。",
    "别把路弄干。",
    "这是我看完 OpenAI 的 Voyager 演示后，最想试的一句指令。真要打进对话框里，我大概还会补一句：对面那辆车照常开过来，别让它等我。",
    "在一段演示里，几个人和 GPT-Ada 一起，把动画里的 CRITTERZ 岛做成了可以走进去玩的游戏。另一段演示更让我惦记。OpenAI 把它归在 Voyager 候选模型名下，并没有指明是 GPT-Ada。画面里，一辆拉力赛车正在雨中的林道上行驶。",
    "照 OpenAI 的描述，挡风玻璃上被雨刮器扫走的那些水滴，也参与了雨声的生成。我读到这里，回去又看了一遍那块玻璃。",
    "给一段雨景配上雨声，闭着眼睛也可以挑得八九不离十。可如果画面和声音都认得同一滴雨，我就有了一点好奇心。假如这一滴偏巧没有落下来，耳朵听到的世界，会不会也跟着少一点什么？",
    "做伪装目标检测久了，我对这种“少一点什么”的问题有点偏爱。我们给一张照片描出轮廓，其实很少有机会收集到它的另一半：同一棵树，同一束光，同一个机位，唯独那只贴在树干上的守宫已经走了。",
    "守宫会动，光也会动。等它爬开，一片叶子的影子可能已经替它占了位置。为了等这两张照片，做实验的人得向风借几秒钟。",
    "一个可编辑的三维场景，似乎肯借。",
    "我想做一个很小的试验。先请模型搭好一片林子，固定相机、光源和树枝。第一张图里有守宫。第二张，移走守宫，重新计算它挡住的光，让藏在腹下的树皮露出来。第三张，守宫还在，只把另一处空树皮的纹理换掉。然后把三张图打乱，交给一个从没参与造景的视觉模型。",
    "第二张里，原来那只守宫的位置还剩多少响应？第三张里，远处换了一块树皮，守宫的脚趾会不会跟着少一根？我想把这两个问题放在一起问。一个考验模型在证据消失时肯不肯改口，另一个考验它在无关的东西变了时能不能坚持。",
    "不过，我刚才写下“让藏在腹下的树皮露出来”时，自己就停了一下。",
    "那块树皮是谁见过的？",
    "假如整棵树由程序搭建，树皮早就在场景文件里，我们可以查它的材质、坐标和光照。假如起点只有一张野外照片，请 AI 抹掉守宫，它补上的那一块，也许连最挑剔的眼睛都骗得过。可那是它替这棵树想出来的一段身世。真正的树皮上，兴许有一枚钉子。",
    "这两张“没有守宫”的图，在屏幕上可以一样漂亮，在实验记录本上却得分开写。一张是给定场景里可以复查的干预，一张是对未知部分的猜测。前者能帮我查出一个模型在这个世界里犯了什么错；它在真实树林里会不会犯同样的错，我仍得带着相机回去。",
    "所以，比起让 AI 一夜之间替我造十万张图，我更愿意先请它交出一对图，连同场景文件、改动记录，以及一张它自己也没有把握的清单。清单的第一行，就写那枚钉子。",
    "再说回那场雨。此刻你在页首停掉它，路面仍然是湿的。这件事我只用了几行代码：把落下来的雨丝藏起来，底下那幅水彩一笔没动。它经得起我的第一句追问。",
    "第二句就难了。等十分钟，再让我看看。",
    "哪一小块路面会先干？"
  ],
  "translation": [
    "Could you stop the rain for a moment?",
    "Leave the road wet.",
    "That was the instruction I most wanted to try after seeing OpenAI’s Voyager demos. If I were actually typing it into a chat window, I’d probably add one more thing. Let the car coming the other way keep going. Don’t make it wait for me.",
    "In one demo, a small team worked with GPT-Ada to turn CRITTERZ Island from an animated film into a playable game. It was another demo that stayed with me. OpenAI credits that one to a candidate model for Voyager, without naming it as GPT-Ada. A rally car is making its way along a forest road in the rain.",
    "According to OpenAI, the drops swept away by the windscreen wipers also helped produce the sound of rain. I went back for another look at the glass.",
    "You could choose a pretty convincing rain track for a film with your eyes closed. But if the picture and the soundtrack both know the same drop of water, I get curious. Had that one drop happened to miss the glass, would something be missing from the world I heard?",
    "After years of working on camouflage, I have a weakness for questions about what goes missing. We draw an outline on a photograph. We seldom get to collect its other half: the same tree, the same light, the same camera position, only the gecko has walked away.",
    "The gecko moves. So does the light. By the time it crawls away, the shadow of a leaf may have taken its place. For the sake of those two photographs, an experimenter would have to borrow a few seconds from the wind.",
    "An editable 3D scene might be willing to lend them.",
    "Here is a small experiment I would like to try. Ask a model to build a patch of forest. Fix the camera, the lights and the branches. In the first rendering, leave the gecko on the tree. In the second, remove it, recompute the light it had blocked and expose the bark beneath its belly. In the third, keep the gecko and change the texture of a separate, unoccupied patch of bark. Shuffle the images and give them to a vision model that had no part in building the scene.",
    "In the second image, how much of a signal remains where the gecko used to be? In the third, does the gecko lose a toe because a patch of bark changed somewhere else? I want to ask these questions together. One tests whether the model will change its mind when the evidence is gone. The other asks whether it can hold its ground when something incidental changes.",
    "But as I wrote “expose the bark beneath its belly,” I had to stop.",
    "Who has ever seen that bark?",
    "If the whole tree was built in software, the bark was in the scene file all along. We can inspect its material, coordinates and lighting. If we start instead with a single wildlife photograph and ask AI to erase the gecko, the patch it fills in might fool the most exacting eye. But that patch is a past it has invented for this particular tree. There might have been a nail in the real one.",
    "On a screen, the two pictures without a gecko might look equally good. In a lab notebook, I would put them under different headings. One is an intervention we can audit within a specified scene. The other is a guess about something hidden. The first can expose a mistake a model makes in that world. To find out whether it makes the same mistake in a real wood, I still have to take a camera back there.",
    "So before asking AI to make me a hundred thousand images overnight, I’d like to ask for two. I’d like the scene file, a record of the changes, and a list of things it cannot be sure of. The nail can go on the first line.",
    "Back to the rain. Stop it at the top of this page and the road stays wet. It took only a few lines of code. The falling streaks disappear. The watercolour underneath stays exactly as it was. It passes my first test.",
    "The second is harder. Wait ten minutes. Show me again.",
    "Which patch of road dries first?"
  ]
}
