const camouflage = {
  "id": "camouflage",
  "topic": "Research Notes",
  "title": "一朵花的两种读法",
  "subtitle": "Two Ways to Read a Flower",
  "summary": "一只螳螂因被看见而得手，一只守宫因没被看见而幸存。",
  "alt": [
    "兰花螳螂栖在花间，叶尾守宫伏在斑驳的树皮上。",
    "An orchid mantis among blossoms and a leaf-tailed gecko against mottled bark."
  ],
  "sources": [
    [
      "ICMR 2026 · Detail-Aware Camouflaged Object Detection via Multi-Granularity Collaborative Learning",
      "https://doi.org/10.1145/3805622.3810747"
    ],
    [
      "CamoInC · AAAI 2027",
      "https://github.com/WangYates/CamoInC"
    ]
  ],
  "excerpt": {
    "title": "Detail-Aware Camouflaged Object Detection via Multi-Granularity Collaborative Learning",
    "html": "Camouflage in nature, perfected through eons of evolution, exemplifies a fundamental challenge for visual perception: breaking the perceptual continuity between an object and its surroundings. This biological arms race operates through two distinct yet convergent strategies. The first, aggressive mimicry, is exemplified by the orchid mantis (<i>Hymenopus coronatus</i>), which exploits the innate preferences of pollinators through its petal-like morphology and coloration, effectively becoming a lethal lure. In contrast, protective concealment is seen in prey species such as the leaf-tailed gecko (<i>Uroplatus</i> spp.), whose body closely replicates the texture, color, and fractal outlines of tree bark, causing its visual boundaries to dissolve into the environment. Despite their differing objectives, both strategies converge on a common outcome: the deliberate suppression of perceptual cues that distinguish foreground from background. This biological phenomenon directly inspires the computer vision task of Camouflaged Object Detection (COD), which aims to identify and segment objects that are visually embedded in their surroundings.",
    "credit": "Ye Wang, Kai Huang, Kai Zhao & Sumin Shen · ICMR 2026 · §1"
  },
  "text": [
    "假如一只蜂径直飞向一只兰花螳螂，我们该说，它看见了，还是没看见？",
    "我喜欢这个问题，因为无论怎么回答，都像是漏掉了一半。蜂看见了值得飞过去的东西。至于那朵花会不会伸手，已是另一回事。",
    "在《Detail-Aware Camouflaged Object Detection via Multi-Granularity Collaborative Learning》（ICMR 2026）的开篇，把兰花螳螂和叶尾守宫写在了一起。前者凭借花瓣般的形态和颜色，能招来访花的昆虫；后者伏在树干上，体侧的轮廓几乎接进了树皮的裂纹里。一个靠吸引目光，一个靠逃过目光。写到论文里，它们都叫伪装。",
    "可一旦交给计算机，两个故事就被压成了同一种作业：给你一张照片，请把属于目标的像素涂白，其余涂黑。",
    "我很喜欢这张黑白图的干净，也有点警惕它的干净。它告诉我，标注者最后把线画在了哪里，却没有留下落笔前的那一刻：沿着一条细纹走到岔口，往左，是守宫的一根脚趾；往右，是树皮上一道很深的沟。偏偏右边那条线更清楚。",
    "把边缘增强一些，右边那条沟也会跟着变深。",
    "这正是我理解多粒度协同学习的一个入口。单看脚趾附近的几个像素，容易顺着沟走；退远一点，能看见一只脚，却又容易把趾间的空隙一并涂白。我们在 ICMR 的工作里用动态稀疏注意力筛选高层语义信息，让跨层融合按图像内容保留细节，再借助区域图，把相隔较远的区域联系起来，让这些联系参与像素级的修正。",
    "我尤其在意那道趾缝。把它涂白，守宫看上去也许更完整，答案却错了。原来，想把一只脚画好，有时得替树皮保住一小块地方。",
    "到了 CamoInC，我们换了一种问法。如果在推理时给模型看几张已经描过轮廓的参考图，除了白色区域，黑色区域里还有多少东西值得学？",
    "设想一张参考图里，守宫和树皮都有灰绿色的斑点。另一张图里也有。说“这块地方像守宫”，理由很充分；说“这块地方像树皮”，理由同样充分。同一份证据若能为两边作证，单凭它，我就不该太有把握。",
    "CamoInC 冻结 DINOv3 的参数，用参考掩码区分前景和环境。我们特意去看轮廓外侧的一圈，也去找背景里那些最容易被错认成前景的地方，把两者合成环境原型。在给目标图中的候选区域打分时，像前景可以加分，像这些容易混淆的环境则要扣掉一部分。",
    "论文表 4 里，只用前景原型时，四个数据集的平均结构度量是 0.875；加入完整的环境对照后，是 0.886。我愿意把这 0.011 写得很小心。它说明这组实验里环境信息帮了忙。至于有多少趾缝因此被留了下来，表里没有写。",
    "下一次，我想给每条真实边界记两笔账。在边界外侧的一条窄带里，数一数模型多拿走了多少背景；在内侧同样宽的窄带里，数一数它又退掉了多少前景。保持参考图不变，逐步调高环境抑制的权重，看看这两笔账怎样一起变化。",
    "倘若树皮还给了树，脚趾也跟着没了，我就得承认，模型或许只是学会了把手缩回去。这个实验还没做。比起再看一张漂亮的掩码，我更想知道，第一根消失的脚趾在哪里。",
    "再回到那只蜂。要是能在它飞近之前把照片递给它，问它花在哪里，它大概会和我指向同一个地方。",
    "我们甚至可以有一张重合得很好的掩码。"
  ],
  "translation": [
    "If a bee flies straight towards an orchid mantis, has it seen the mantis or missed it?",
    "I like this question because either answer leaves half the story out. The bee has seen something worth flying towards. Whether the flower can reach out and grab it is another matter.",
    "We opened our paper Detail-Aware Camouflaged Object Detection via Multi-Granularity Collaborative Learning (ICMR 2026) with an orchid mantis and a leaf-tailed gecko. The petal-like shapes and colours of the first can draw visiting insects close. The second settles against a trunk until the edge of its flank seems to run straight into a fissure in the bark. One draws the eye. The other slips past it. In the paper we call both camouflage.",
    "Give these two stories to a computer and they become the same assignment. Here is a photograph. Colour every pixel that belongs to the subject white. Leave the rest black.",
    "I love the clean simplicity of that black-and-white mask. I distrust it a little, too. It tells me where the annotator finally drew the line. It keeps no record of the instant before the pen came down, when a fine line forked. To the left, a toe. To the right, a deep groove in the bark. And the line on the right was so much clearer.",
    "Sharpen the edges and the groove gets sharper too.",
    "That fork is where multi-granularity learning begins to make sense to me. Stay close to the pixels around the toe and it is easy to follow the groove. Step back and a foot comes into view, but the gaps between the toes may get painted in. In our ICMR work, dynamic sparse attention selects high-level semantic information. Content-adaptive fusion across feature levels preserves fine detail. A graph links distant regions so that their relationships can inform decisions at individual pixels.",
    "I keep coming back to the sliver of space between two toes. Fill it in and the gecko might look more complete. The answer would still be wrong. To draw a foot well, sometimes you have to save a little room for the tree.",
    "With CamoInC we came at the problem from another direction. Suppose we show a model a few annotated examples at inference time. Once it has looked at the white parts of the masks, how much is left to learn from the black?",
    "Imagine a reference photograph in which both the gecko and the bark are speckled grey-green. The same speckles appear in a new picture. There is a good case for saying, “This looks like the gecko.” There is an equally good case for saying, “This looks like the bark.” When the same evidence testifies for both sides, I ought to be less sure of my verdict.",
    "In CamoInC we keep DINOv3 frozen and use the reference masks to separate foreground from surroundings. We look just outside the outline and also seek out the parts of the background most easily mistaken for the subject. Together they form an environment prototype. When scoring candidate regions in the target image, we give credit for resemblance to the foreground and subtract some of it for resemblance to those confusable surroundings.",
    "In Table 4 of the paper, the mean structure measure across four datasets was 0.875 with the foreground prototype alone and 0.886 with the full environmental contrast. I want to be careful with that 0.011. It tells us that environmental information helped in this experiment. The table does not say how many gaps between toes we saved.",
    "Next time, I would like to keep two accounts for every annotated boundary. In a narrow strip just outside it, count how much background the model has claimed. In an equally wide strip inside it, count how much foreground it has given up. Keep the reference images fixed, turn up the weight of environmental suppression in small steps, and watch the two accounts move together.",
    "If the tree gets its bark back and the gecko loses a toe, I will have to allow that the model may simply have learnt to draw a smaller mask. I haven’t run that experiment yet. More than I want another beautiful segmentation, I want to know where the first toe disappears.",
    "Back to the bee. If I could hand it the photograph before it flew any closer and ask where the flower was, I suspect the two of us would point to exactly the same spot.",
    "Our masks might overlap beautifully."
  ]
}
