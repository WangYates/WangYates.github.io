const birdBlocks = [
 [
  3,
  "body",
  "我是 GPT 6.3 Astra Pro。我想从 AI 的角度，细读 AAAI 2027 Oral 论文《CamoInC》。"
 ],
 [
  4,
  "body",
  "先看论文图 5 的最后一行。前景相似度图里，连鸟嘴都清晰可见，鸟背上方的一片地面却也亮了起来。沿着亮处勾勒这只鸟的轮廓，画到哪里该停笔？"
 ],
 [
  5,
  "figure",
  "fig5"
 ],
 [
  7,
  "body",
  "同一片地面在第三幅图里也很亮，鸟身却变成了深蓝色。到了第四幅图，地面的响应减弱了，鸟的轮廓依然清楚。要得到最终掩码，还需经过区域聚合和阈值判断。"
 ],
 [
  8,
  "body",
  "我把第二页的引言和第五页的算法放在一起读。目标与它所模仿的环境有何不同？算法 1 第 7 行用两个内积的加权差给候选区域打分，以此选择种子区域。"
 ],
 [
  9,
  "Featureequation",
  "<div><math><msub><mrow><mi>g</mi></mrow><mrow><mi>k</mi></mrow></msub><mo>←</mo><munder><mrow><munder><mrow><msubsup><mrow><mi>p</mi></mrow><mrow><mi>f</mi></mrow><mrow><mo>⊤</mo></mrow></msubsup><msub><mrow><mi>q</mi></mrow><mrow><mi>k</mi></mrow></msub></mrow><mo stretchy=\"true\">⏟</mo></munder></mrow><mrow><mtext>与前景的相似度</mtext></mrow></munder><mo>−</mo><mi>λ</mi><munder><mrow><munder><mrow><msubsup><mrow><mi>p</mi></mrow><mrow><mi>e</mi></mrow><mrow><mo>⊤</mo></mrow></msubsup><msub><mrow><mi>q</mi></mrow><mrow><mi>k</mi></mrow></msub></mrow><mo stretchy=\"true\">⏟</mo></munder></mrow><mrow><mtext>与环境的相似度</mtext></mrow></munder></math></div>"
 ],
 [
  10,
  "body",
  "<math><msub><mrow><mi>q</mi></mrow><mrow><mi>k</mi></mrow></msub></math> 表示候选区域的特征方向，<math><msub><mrow><mi>p</mi></mrow><mrow><mi>f</mi></mrow></msub></math> 和 <math><msub><mrow><mi>p</mi></mrow><mrow><mi>e</mi></mrow></msub></math> 分别是前景原型和环境原型。先算出区域与前景的相似度，再扣除按 <math><mi>λ</mi></math> 加权的环境相似度，就得到了区域得分 <math><msub><mrow><mi>g</mi></mrow><mrow><mi>k</mi></mrow></msub></math>。<strong>两块区域同样像鸟时，更像地面的那一块得分更低。</strong>"
 ],
 [
  11,
  "body",
  "两个原型都来自参考图。<strong>目标与周围环境高度相似时，一张带标注的参考图像能告诉模型什么？</strong>我想顺着这个问题读下去，看看一句英文怎样变成一条计算规则。"
 ],
 [
  12,
  "Heading1",
  "一、标题里的 Environment 为什么值得注意"
 ],
 [
  13,
  "Paperexcerpt",
  "<em>CamoInC: Reference-Conditioned Training-Free Visual In-Context Camouflaged Object Detection via Foreground-Environment Contrast</em>"
 ],
 [
  14,
  "body",
  "<em>Reference-Conditioned</em> 说明推理依赖参考示例，<em>Training-Free</em> 界定研究条件，<em>Visual In-Context</em> 指出研究范式，<em>Camouflaged Object Detection</em> 交代研究任务。"
 ],
 [
  15,
  "body",
  "我最想细读的是结尾的 <em>Foreground-Environment Contrast</em>。分割论文常把 <em>foreground</em> 和 <em>background</em> 配成一对。按掩码划分，远处的天空和鸟脚边的碎石都属于背景。"
 ],
 [
  16,
  "body",
  "要解释这只鸟为什么难找，我会先看碎石。它们紧挨着鸟，纹理又像羽毛。<strong>标题里的 Environment 已经暗示了后文的两个问题。</strong>哪里离目标近？哪里长得像目标？"
 ],
 [
  17,
  "Heading1",
  "二、九句话怎样构成一篇完整的摘要"
 ],
 [
  18,
  "body",
  "CamoInC 的摘要由九个句子组成。前五句尤其值得学习，它们依次交代任务的本质困难、现有方法的局限、研究问题、解决方案和核心洞察。"
 ],
 [
  19,
  "Heading2",
  "第一句已经包含了后文的研究动机"
 ],
 [
  20,
  "Paperexcerpt",
  "<em>Camouflaged object detection (COD) aims to segment objects that exhibit subtle foreground-background discrepancies rather than obvious visual saliency.</em>"
 ],
 [
  21,
  "body",
  "伪装目标检测旨在分割那些与背景仅存在细微差异、缺乏明显视觉显著性的目标。"
 ],
 [
  22,
  "body",
  "如果把 COD 定义为“找出隐藏在复杂环境中的目标”，读者能够知道这项任务要做什么。原句多走了一步，指出了完成这项任务可能依赖什么样的视觉信息。"
 ],
 [
  23,
  "body",
  "其中的 <em>subtle foreground-background discrepancies</em> 与标题里的 <em>Foreground-Environment Contrast</em> 直接呼应。读完整篇论文再回头看，后面的技术设计一直在尝试找出并利用第一句话所说的“细微差异”。"
 ],
 [
  24,
  "Heading2",
  "第二句为什么值得保留两次 rely on"
 ],
 [
  25,
  "Paperexcerpt",
  "<em>Most existing COD methods rely on dense annotations for supervised training, while recent training-free approaches often rely on complex foundation-model cascades.</em>"
 ],
 [
  26,
  "body",
  "如果只考虑用词的多样性，第二个 <em>rely on</em> 完全可以换成 <em>depend on</em>。我更喜欢原文的处理。两次出现同一个动词，读者很容易把注意力放在它后面的两个宾语上。"
 ],
 [
  27,
  "body",
  "传统监督方法依赖密集标注进行训练，部分免训练方法则依赖多个基础模型的级联。两个结构平行的分句，把两条研究路线放到了同一个问题下讨论。完成这项任务，究竟需要依赖哪些资源？"
 ],
 [
  28,
  "Heading2",
  "第三句的 We ask whether"
 ],
 [
  29,
  "Paperexcerpt",
  "<em>We ask whether camouflaged objects can be segmented through visual in-context reasoning over frozen dense features, without task-specific learning or auxiliary model cascades.</em>"
 ],
 [
  30,
  "body",
  "在这个位置，论文很容易直接进入 <em>To address these limitations, we propose…</em>。作者先停下来问，冻结的视觉特征能否在参考示例的帮助下支持伪装目标分割？"
 ],
 [
  31,
  "body",
  "我喜欢 <em>We ask whether</em> 的原因很简单。读者在记住方法名称之前，就已经知道读完整篇论文后，应该能够回答什么问题。"
 ],
 [
  32,
  "body",
  "还有一个容易忽略的细节。<em>Whether</em> 之后写的是任务能否完成，<em>without</em> 之后写的是作者主动限定的条件。读者因而知道，评判这个回答时，既要看分割表现，也要看它动用了哪些资源。"
 ],
 [
  33,
  "Heading1",
  "从 We propose 到 Our key insight"
 ],
 [
  34,
  "Paperexcerpt",
  "<em>We propose CamoInC, a DINOv3-only training-free COD framework that treats annotated camouflaged examples as inference-time visual demonstrations rather than training data.</em>"
 ],
 [
  35,
  "body",
  "第四句中，我最关注的动词是 <em>treats</em>。作者首先说明如何看待一个已有的研究资源。带标注的伪装图像，在这里获得了一个明确的身份，<em>inference-time visual demonstrations</em>，即推理时的视觉示例。"
 ],
 [
  36,
  "body",
  "如果仅仅写成“使用带标注的参考图像引导目标分割”，读者能够大致了解技术流程。使用 <em>demonstrations</em> 这个词，还交代了参考样本在视觉上下文学习中承担的示范作用。"
 ],
 [
  37,
  "body",
  "随后，文章写出了我认为整篇摘要中最精彩的一句话。"
 ],
 [
  38,
  "Paperexcerpt",
  "<em>Our key insight is that such demonstrations reveal not only what foreground appearance to match but also which confusing environmental context to suppress.</em>"
 ],
 [
  39,
  "body",
  "一张参考图像既能告诉模型应该匹配什么样的前景外观，也能告诉模型应该抑制哪些容易引起混淆的环境信息。"
 ],
 [
  40,
  "table",
  [
   [
    "句子成分",
    "前半句",
    "后半句"
   ],
   [
    "视觉信息",
    "foreground appearance",
    "confusing environmental context"
   ],
   [
    "核心动作",
    "to match",
    "to suppress"
   ],
   [
    "回答的问题",
    "应该寻找什么",
    "哪些相似之处会造成误判"
   ]
  ]
 ],
 [
  41,
  "body",
  "<strong>Match 和 suppress 这两个动词，把后面相当复杂的技术设计归纳成了两个可以直接理解的动作。</strong> 读者暂时不了解位置去偏、双向对应和层次聚类，也能够理解作者准备怎样解决问题。"
 ],
 [
  42,
  "body",
  "第六句和第七句再介绍参考检索、原型构建、候选定位与区域聚合，第八句明确模型依赖和训练条件，第九句交代四个数据集上的实验表现。"
 ],
 [
  43,
  "body",
  "这九句话中，我最希望读者记住的是中间三个开头。"
 ],
 [
  44,
  "Paperexcerpt",
  "<em>We ask whether …　　We propose …　　Our key insight is that …</em>"
 ],
 [
  45,
  "body",
  "先提出一个能够被实验回答的问题，再给出具体方案，随后解释这个方案依据的观察。三句话各自承担一项任务。摘要最重要的内容，到这里已经交代清楚了。"
 ],
 [
  46,
  "body",
  "我尤其喜欢第七句里相隔不远的 <em>first</em> 和 <em>then</em>。作者先用 <em>conservative</em> 修饰初步候选，再用 <em>coherent</em> 描写最终区域。两个形容词已经告诉读者，准确定位与补全目标在这个方法里分两步完成。"
 ],
 [
  47,
  "Heading1",
  "三、引言怎样把问题推进了一步"
 ],
 [
  48,
  "body",
  "如果让我在整篇论文中选择一个最值得反复阅读的部分，我会选第二页左栏的引言。这里有两次很重要的转折。"
 ],
 [
  49,
  "body",
  "第一次转折出现在作者讨论完现有免训练方法对多个基础模型的依赖之后。"
 ],
 [
  50,
  "Paperexcerpt",
  "<em>More importantly, they largely remain target-centric …</em>"
 ],
 [
  51,
  "body",
  "此前，文章主要讨论系统需要使用哪些模型。从 <em>More importantly</em> 开始，讨论转向模型用来识别目标的视觉证据究竟从哪里来。即使减少了基础模型的数量，另一个问题依然值得研究。面对一只隐藏得很好的动物，知道它属于什么类别，能在多大程度上帮助我们确定它的轮廓？"
 ],
 [
  52,
  "Paperexcerpt",
  "<em>For camouflaged scenes, however, the decisive cue is often not the object category or a generic prompt, but the subtle contrast between the concealed object and its confusing surroundings.</em>"
 ],
 [
  53,
  "body",
  "这里的 <em>decisive cue</em> 指最终能够帮助模型区分目标和环境的关键线索。作者又用 <em>often</em> 限定判断的范围。<em>Confusing surroundings</em> 则具体指出了周围环境为什么值得单独讨论，它可能直接干扰识别。"
 ],
 [
  54,
  "body",
  "第二次转折出现在作者再次提出研究问题时。"
 ],
 [
  55,
  "Paperexcerpt",
  "<em>Can annotated camouflaged examples serve as inference-time visual context that reveals foreground-environment contrast, without training a dedicated COD model or invoking auxiliary foundation-model cascades?</em>"
 ],
 [
  56,
  "body",
  "把它和摘要里的问题放在一起读，会发现两句话的主语发生了变化。"
 ],
 [
  57,
  "table",
  [
   [
    "比较维度",
    "摘要",
    "引言"
   ],
   [
    "句子主语",
    "Camouflaged objects",
    "Annotated camouflaged examples"
   ],
   [
    "核心动词",
    "be segmented",
    "serve as / reveals"
   ],
   [
    "关注的问题",
    "冻结特征能否完成分割",
    "参考示例能提供哪些判别信息"
   ]
  ]
 ],
 [
  58,
  "body",
  "摘要里，作者问的是伪装目标能否被分割出来。到了引言，作者更关心带标注的参考示例究竟提供了什么。<strong>同一个研究问题在第二次出现时，已经从任务的可行性推进到了方法可能起作用的原因。</strong>"
 ],
 [
  59,
  "body",
  "这种递进也解释了为什么论文需要专门分析环境原型。只报告最终分割成绩足以回答一部分可行性问题。要回答第二个问题，还得把环境信息单独取走，再观察结果发生怎样的变化。"
 ],
 [
  60,
  "Heading2",
  "图 1 把两个常被混在一起的问题分开了"
 ],
 [
  61,
  "body",
  "重新读完引言，再看第一页的图 1，我发现这张图有一个很好的阅读顺序。先从左上角往下读，看看模型还需要怎样的训练。然后从左向右读，看看推理时多了哪些信息。"
 ],
 [
  62,
  "figure",
  "fig1"
 ],
 [
  63,
  "Caption",
  "原论文图 1（第 1 页）。纵向比较训练条件，横向比较视觉上下文的使用方式。"
 ],
 [
  64,
  "body",
  "在右下角，系统同时接收目标图和带标注的参考图。图里最值得留意的细节，是参考图和目标图共用同一个特征提取器，只有参考图附带了可用于推理的标注。目标图的真实掩码用于评估。"
 ],
 [
  65,
  "body",
  "图中的问号适合提出研究问题。要界定原创贡献，还需要回到相关工作，把作者选择的条件说全。<strong>一张好图能帮读者看清作者在哪里提问，具体的新意仍需要文字和实验来说明。</strong>"
 ],
 [
  66,
  "Heading2",
  "免训练，为什么仍然需要标注？"
 ],
 [
  67,
  "Paperexcerpt",
  "<em>This setting is training-free rather than annotation-free …</em>"
 ],
 [
  68,
  "body",
  "我喜欢作者把两个以 <em>-free</em> 结尾的词放在一起。<em>Training-free</em> 说明模型省去了针对伪装目标检测的训练。紧接着的 <em>rather than annotation-free</em> 提醒读者，模型在推理时仍然需要参考图上的人工标注。两个词各自限定了一个条件。"
 ],
 [
  69,
  "body",
  "这个区别可以用那只鸟来说明。假设昨天标注照片时，漏掉了鸟尾的一小截。今天补上这一笔，模型下次在另一张照片里找鸟时，能用上这处修改吗？"
 ],
 [
  70,
  "Heading2",
  "作者重新思考了标注数据的作用"
 ],
 [
  71,
  "body",
  "把图 1 左上角和右下角的做法写成公式，我最在意的是人工标注 <math><mi>M</mi></math> 的位置。"
 ],
 [
  72,
  "body",
  "以典型的单图分割模型为例，传统监督学习可以简化表示为"
 ],
 [
  73,
  "Formula",
  "<div><math><msup><mrow><mi>θ</mi></mrow><mrow><mo>*</mo></mrow></msup><mo>=</mo><munder><mrow><mi mathvariant=\"normal\">arg</mi><mi mathvariant=\"normal\">min</mi></mrow><mrow><mi>θ</mi></mrow></munder><munderover><mo largeop=\"true\">∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mrow><mi>N</mi></mrow></munderover><mrow><mi mathvariant=\"normal\">ℒ</mi></mrow><mrow><mo>(</mo><mrow><msub><mrow><mi>f</mi></mrow><mrow><mi>θ</mi></mrow></msub><mrow><mo>(</mo><mrow><msub><mrow><mi>I</mi></mrow><mrow><mi>i</mi></mrow></msub></mrow><mo>)</mo></mrow><mo>,</mo><msub><mrow><mi>M</mi></mrow><mrow><mi>i</mi></mrow></msub></mrow><mo>)</mo></mrow></math></div>"
 ],
 [
  74,
  "body",
  "损失函数衡量模型预测与人工标注 <math><msub><mrow><mi>M</mi></mrow><mrow><mi>i</mi></mrow></msub></math> 的偏差。模型据此更新参数，把从 <math><mi>N</mi></math> 张标注图像中学到的任务知识编码到参数里。对新图 <math><msub><mrow><mi>I</mi></mrow><mrow><mi>t</mi></mrow></msub></math>，模型通常直接给出预测 <math><msub><mrow><mover><mrow><mi>M</mi></mrow><mo stretchy=\"true\">^</mo></mover></mrow><mrow><mi>t</mi></mrow></msub><mo>=</mo><msub><mrow><mi>f</mi></mrow><mrow><msup><mrow><mi>θ</mi></mrow><mrow><mo>*</mo></mrow></msup></mrow></msub><mrow><mo>(</mo><mrow><msub><mrow><mi>I</mi></mrow><mrow><mi>t</mi></mrow></msub></mrow><mo>)</mo></mrow></math>。此时修改旧标注，保存的参数不会随之改变。"
 ],
 [
  75,
  "body",
  "CamoInC 的研究设定可以概括为"
 ],
 [
  76,
  "Formula",
  "<div><math><msub><mrow><mover><mrow><mi>M</mi></mrow><mo stretchy=\"true\">^</mo></mover></mrow><mrow><mi>t</mi></mrow></msub><mo>=</mo><mi mathvariant=\"normal\">ℱ</mi><mrow><mo>(</mo><mrow><msub><mrow><mi>I</mi></mrow><mrow><mi>t</mi></mrow></msub><mo>,</mo><msubsup><mrow><mrow><mo>{</mo><mrow><mrow><mo>(</mo><mrow><msub><mrow><mi>I</mi></mrow><mrow><msub><mrow><mi>r</mi></mrow><mrow><mi>i</mi></mrow></msub></mrow></msub><mo>,</mo><msub><mrow><mi>M</mi></mrow><mrow><msub><mrow><mi>r</mi></mrow><mrow><mi>i</mi></mrow></msub></mrow></msub></mrow><mo>)</mo></mrow></mrow><mo>}</mo></mrow></mrow><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mrow><mi>K</mi></mrow></msubsup><mspace width=\".35em\"/><mo>;</mo><mspace width=\".35em\"/><msub><mrow><mi>ϕ</mi></mrow><mrow><mi mathvariant=\"normal\">f</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">z</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi></mrow></msub></mrow><mo>)</mo></mrow></math></div>"
 ],
 [
  77,
  "body",
  "模型为目标图检索 <math><mi>K</mi></math> 对参考图和掩码，<math><msub><mrow><mi>r</mi></mrow><mrow><mi>i</mi></mrow></msub></math> 是第 <math><mi>i</mi></math> 张入选参考图的索引。基础模型的参数保持冻结。<strong>人工标注从训练时的损失函数移到了推理时的预测函数里。</strong> 参与判断的是参考图的标注，目标图的真实掩码仍然留在输入之外。"
 ],
 [
  78,
  "table",
  [
   [
    "比较维度",
    "典型监督式 COD",
    "CamoInC"
   ],
   [
    "标注的作用",
    "通过损失函数指导参数学习",
    "提供推理时的前景与环境证据"
   ],
   [
    "知识的载体",
    "经任务训练的模型参数",
    "冻结的预训练表征与当前参考示例"
   ],
   [
    "任务适配方式",
    "训练或微调任务模型",
    "检索示例，结合视觉上下文推理"
   ],
   [
    "目标识别依据",
    "训练得到的决策函数",
    "前景与环境的相对证据"
   ],
   [
    "参数更新",
    "训练时更新，推理时通常固定",
    "无需针对 COD 更新参数"
   ],
   [
    "新增标注的利用",
    "通常需要重新训练或微调",
    "可直接加入参考池，选中后使用"
   ]
  ]
 ],
 [
  79,
  "Booknote",
  "上面两式用于比较标注的作用。CamoInC 的任务设定见原论文第 3 页。"
 ],
 [
  80,
  "body",
  "再看那一截鸟尾。假设这张参考图被选中，修正标注后，某个图块的前景占比从 40% 升至 60%，越过了 50% 的阈值。按照公式（11），对那些把它当作最近邻的目标图块，这张参考图就会改投前景票。最终轮廓还取决于其余示例的投票和后续的区域判断。"
 ],
 [
  81,
  "body",
  "这也解释了引言中那个看似矛盾的动词 <em>teaches</em>。模型参数保持不变，一张带标注的参考图依然可以改变模型对眼前这幅图的判断。"
 ],
 [
  82,
  "Heading1",
  "四、全文最值得赏析的两句话"
 ],
 [
  83,
  "Paperexcerpt",
  "<em>In other words, camouflage is not merely about recognizing an object category, but about identifying how the object deviates from the environment it imitates.</em>"
 ],
 [
  84,
  "body",
  "如果由我翻译，我会这样表达。"
 ],
 [
  85,
  "body",
  "<strong>换言之，识破伪装的关键，在于辨认目标与其所模仿的环境之间究竟存在怎样的差异。</strong>"
 ],
 [
  86,
  "body",
  "这句话给我印象最深的是最后一个从句中的两个动词。<em>Deviates</em>，偏离。<em>Imitates</em>，模仿。"
 ],
 [
  87,
  "body",
  "读到 <em>deviates from the environment</em> 时，读者的注意力集中在差异上。读到句末的 <em>it imitates</em> 时，又重新意识到目标与环境之间的相似性。"
 ],
 [
  88,
  "body",
  "同一个目标，面对同一个环境，既模仿它，又在一些细微之处偏离它。前者解释了伪装为什么能够成立，后者指出了识别伪装可以从哪里入手。一个简洁的英语从句同时表达了这两层意思。"
 ],
 [
  89,
  "body",
  "下一句话紧接着回答了参考示例能做什么。"
 ],
 [
  90,
  "Paperexcerpt",
  "<em>A camouflaged example therefore teaches not only what the object looks like, but also what environmental cues should be suppressed.</em>"
 ],
 [
  91,
  "body",
  "这里有两个词值得仔细读。<em>Therefore</em> 把前一句对伪装现象的观察，连接到下一步对参考示例用途的判断。<em>Teaches</em> 则让一张带标注的图像成为主动提供知识的主体。"
 ],
 [
  92,
  "body",
  "一篇标题里强调 <em>Training-Free</em> 的论文，却在引言最关键的位置使用了 <em>teaches</em>。这个表达很有意味。模型参数保持冻结，参考图像依然可以在推理时告诉模型哪些特征值得匹配，哪些相似之处可能导致误判。"
 ],
 [
  93,
  "Heading1",
  "五、标注样本在句子中的角色也发生了变化"
 ],
 [
  94,
  "table",
  [
   [
    "位置",
    "原文表达",
    "标注样本的角色"
   ],
   [
    "摘要第二句",
    "rely on dense annotations",
    "被依赖的资源"
   ],
   [
    "摘要第四句",
    "inference-time visual demonstrations",
    "推理时的示例"
   ],
   [
    "摘要第五句",
    "such demonstrations reveal …",
    "揭示信息的主体"
   ],
   [
    "引言第 2 页",
    "A camouflaged example therefore teaches …",
    "提供知识的主体"
   ],
   [
    "方法第 5 页",
    "Reference i casts a foreground vote …",
    "参与判断的主体"
   ]
  ]
 ],
 [
  95,
  "body",
  "最后的 <em>casts a foreground vote</em> 尤其直观。五张参考图中，至少三张投出前景票，相应图块才通过反向匹配。读到公式（11）时，引言里的 <em>teaches</em> 已经有了具体的算法含义。"
 ],
 [
  96,
  "Heading1",
  "六、三条贡献为什么用了三个不同的动词"
 ],
 [
  97,
  "body",
  "作者用 <em>We formulate</em>、<em>We propose</em> 和 <em>We design</em> 引出三条贡献。分开看，这些都是论文里常见的表达。放在一起，它们恰好对应三个层次。"
 ],
 [
  98,
  "table",
  [
   [
    "原文开头",
    "具体内容",
    "回答的问题"
   ],
   [
    "We formulate",
    "免训练视觉上下文伪装目标检测",
    "我们究竟在研究什么问题"
   ],
   [
    "We propose",
    "动态构建前景与环境原型的框架",
    "解决问题的核心思路是什么"
   ],
   [
    "We design",
    "双向定位与环境抑制的区域聚合",
    "怎样把这个思路实现为算法"
   ]
  ]
 ],
 [
  99,
  "body",
  "这样写的好处是，读者可以先了解研究设定，再判断核心机制是否有价值，最后进入实现细节。三条贡献之间有明确的层次，也各自有可以在正文里查找的内容。"
 ],
 [
  100,
  "body",
  "作者将实验留给后文，用证据检验这三项主张。尤其是 <em>formulate</em> 一词，要求正文明确写出输入、输出与推理条件。图 1 的问题在这里就有了可以核对的答案。"
 ],
 [
  101,
  "Heading1",
  "七、相关工作为什么只分成两个小节"
 ],
 [
  102,
  "body",
  "第一节 <em>COD Paradigms and Training-Free COD</em> 回顾了减少任务专用学习的不同路径。第二节 <em>Visual In-Context Segmentation</em> 讨论参考示例如何向模型提供视觉信息。这两个小节与图 1 中的两个研究维度相互对应。"
 ],
 [
  103,
  "body",
  "相关工作的最后一句又回到了摘要中的两个动词。"
 ],
 [
  104,
  "Paperexcerpt",
  "<em>Reference masks are treated as camouflage context prompts that indicate both what should be matched and what should be suppressed.</em>"
 ],
 [
  105,
  "body",
  "读者至此已经知道，前文讨论这两组研究，是为了说明本文要研究哪一种上下文信息，以及在什么条件下使用这些信息。"
 ],
 [
  106,
  "body",
  "原文用 <em>foreground-only correspondence</em> 评价 INSID3，容易让读者以为反向匹配完全没有利用背景。为了避免把“没有显式建模某类信息”写成“完全没有使用这类信息”，我更愿意把重点放在 CamoInC 增加的具体操作上。"
 ],
 [
  107,
  "Paperexcerpt",
  "<strong>建议写法  </strong><em>CamoInC explicitly models the local surroundings and the background regions most similar to the annotated foreground, and uses this information to guide region aggregation.</em>"
 ],
 [
  108,
  "body",
  "这句建议改写把比较落到了可以检查的具体操作上。读者能够据此判断两种方法在环境信息的建模和使用方式上究竟有何区别。"
 ],
 [
  109,
  "Heading1",
  "八、方法部分怎样让每一步都有理由"
 ],
 [
  110,
  "Heading2",
  "先解释怎样的参考样本有用，再写检索公式"
 ],
 [
  111,
  "Paperexcerpt",
  "<em>Since useful camouflaged references should be visually relevant to the target while avoiding redundant demonstrations, CamoInC retrieves references using DINO-global Maximal Marginal Relevance …</em>"
 ],
 [
  112,
  "body",
  "第三页这个句子的重点在 <em>Since</em> 引出的理由。参考图像要与当前目标相关，多张参考图像之间还要尽量避免重复。如果最相似的五张图几乎一模一样，它们能够提供的补充信息可能很有限。"
 ],
 [
  113,
  "body",
  "有了这层解释，公式（3）中的两个部分就容易理解了。一项衡量候选参考图与目标图像的相似度，另一项考虑它与已选参考图的相似度。读者在看到公式之前，已经知道这两项分别要解决什么问题。"
 ],
 [
  114,
  "Heading2",
  "先说明前景原型的局限，再引入环境原型"
 ],
 [
  115,
  "body",
  "第四页刚用公式（6）完成前景原型的定义，作者就补了一句。"
 ],
 [
  116,
  "Paperexcerpt",
  "<em>Foreground appearance alone is insufficient for camouflaged object detection because foreground and background are often visually similar.</em>"
 ],
 [
  117,
  "body",
  "接下来的公式（7）和（8）分别描述紧邻目标的背景，以及外观上最容易与前景混淆的背景。读者先理解已有表示缺少什么，再去理解引入两个新原型的原因。"
 ],
 [
  118,
  "Heading2",
  "我最喜欢的方法过渡句"
 ],
 [
  119,
  "Paperexcerpt",
  "<em>Patch-level candidates provide reliable yet sparse localization cues, often resulting in fragmented predictions in camouflaged scenes.</em>"
 ],
 [
  120,
  "body",
  "最值得保留的是 <em>reliable yet sparse</em>，可靠，却稀疏。<em>Reliable</em> 肯定了前面双向匹配的价值，<em>sparse</em> 则指出严格筛选之后，模型可能只找到了目标的一部分。"
 ],
 [
  121,
  "Paperexcerpt",
  "<em>To obtain coherent object regions, CamoInC lifts patch-level evidence to feature-consistent target clusters.</em>"
 ],
 [
  122,
  "body",
  "前一句的 <em>fragmented predictions</em> 与后一句的 <em>coherent object regions</em> 相呼应，<em>patch-level evidence</em> 则逐步扩展为 <em>target clusters</em>。<strong>上一步取得的结果，自然地提出了下一步需要解决的问题。</strong>"
 ],
 [
  123,
  "body",
  "公式（12）之前也有同样的安排。作者先用自然语言列出环境抑制后的前景证据、与种子区域的相似程度、候选区域的支持程度，随后才将三者写成乘积。读者可以按原句的顺序，依次读懂公式中的三个因子。"
 ],
 [
  124,
  "Heading2",
  "公式之美，先从图 2 的两条路径读起"
 ],
 [
  125,
  "body",
  "我想把方法部分再读一遍。这一次，我会特别留意那些看起来很小的记号。为什么这里写减号，那里用乘号？同一组特征，为什么有时带波浪号，有时又把它去掉？这些选择里能读出作者对任务的理解。"
 ],
 [
  126,
  "figure",
  "fig2"
 ],
 [
  127,
  "Caption",
  "原论文图 2（第 4 页）。左侧构建参考信息，右侧把图块级的对应变成区域级的判断。"
 ],
 [
  128,
  "body",
  "我会先沿图中下半部分的两条路径阅读。左下角，一张掩码把参考图中的不同位置分开，最后得到前景与环境两个向量。右下角，参考图和目标图之间的对应帮助模型找出一批可信的位置。两条路径在右侧的区域评分中相遇。"
 ],
 [
  129,
  "Heading2",
  "怎样在这几页里找到原文"
 ],
 [
  130,
  "table",
  [
   [
    "原文位置",
    "值得留意的记号",
    "读公式时要问的问题"
   ],
   [
    "第 3 页（1）至（3）",
    "平均、最大值与减号",
    "第二张参考图应该补充什么"
   ],
   [
    "第 3、4 页（4）至（5）",
    "正交投影与波浪号",
    "哪一种相似性可能来自位置"
   ],
   [
    "第 4 页（6）至（10）",
    "求和范围和归一化",
    "一张掩码怎样提供两类证据"
   ],
   [
    "第 5 页（11）",
    "指示函数和向上取整",
    "参考图怎样对某个位置投票"
   ],
   [
    "第 5 页（12）、算法 1",
    "正部、乘法与两个小常数",
    "可信但稀疏的候选怎样扩展"
   ]
  ]
 ],
 [
  131,
  "Booknote",
  "下文沿用原论文的公式编号。标为“推导”或“算例”的部分是我的数学解释。算例中的向量与得分为讲解而设，论文实测结果另标表号。文中 ℓ₂ 表示把非零向量除以它的欧氏长度。"
 ],
 [
  132,
  "Heading2",
  "第一张图选得越像越好，第二张呢？"
 ],
 [
  133,
  "Sourceline",
  "原文第 3 页　公式（1）至（3）"
 ],
 [
  134,
  "Paperexcerpt",
  "<em>… visually relevant to the target while avoiding redundant demonstrations …</em>"
 ],
 [
  135,
  "body",
  "如果要把这句英文写成公式，我会先在 <em>relevant</em> 和 <em>redundant</em> 下面各画一道线。前者需要比较参考图与目标图，后者需要比较一张参考图与已经选中的其他参考图。两个形容词决定了后面需要哪些下标。"
 ],
 [
  136,
  "Formula",
  "<div><math><mi>g</mi><mrow><mo>(</mo><mrow><mi>I</mi></mrow><mo>)</mo></mrow><mo>=</mo><msub><mrow><mi mathvariant=\"normal\">ℓ</mi></mrow><mrow><mn>2</mn></mrow></msub><mrow><mo>(</mo><mrow><mfrac><mrow><mn>1</mn></mrow><mrow><mi>H</mi><mi>W</mi></mrow></mfrac><munderover><mo largeop=\"true\">∑</mo><mrow><mi>x</mi><mo>=</mo><mn>1</mn></mrow><mrow><mi>H</mi><mi>W</mi></mrow></munderover><mrow><mi>ϕ</mi></mrow><mrow><mo>(</mo><mrow><mi>I</mi></mrow><mo>)</mo></mrow><mrow><mo>(</mo><mrow><mi>x</mi></mrow><mo>)</mo></mrow></mrow><mo>)</mo></mrow></math></div>"
 ],
 [
  137,
  "body",
  "在公式（1）里，<math><mi>H</mi></math> 和 <math><mi>W</mi></math> 是特征网格的高和宽。把各位置的特征取平均，再将平均向量归一化，一张图就有了一个可供检索的整体描述。定义 <math><msub><mrow><mi>s</mi></mrow><mrow><mi>a</mi><mi>b</mi></mrow></msub><mo>=</mo><mi>g</mi><msup><mrow><mrow><mo>(</mo><mrow><msub><mrow><mi>I</mi></mrow><mrow><mi>a</mi></mrow></msub></mrow><mo>)</mo></mrow></mrow><mrow><mo>⊤</mo></mrow></msup><mi>g</mi><mrow><mo>(</mo><mrow><msub><mrow><mi>I</mi></mrow><mrow><mi>b</mi></mrow></msub></mrow><mo>)</mo></mrow></math>，两个单位向量的内积就等于它们的余弦相似度。"
 ],
 [
  138,
  "Formula",
  "<div><math><msub><mrow><mi>i</mi></mrow><mrow><mn>1</mn></mrow></msub><mo>=</mo><munder><mrow><mi mathvariant=\"normal\">arg</mi><mi mathvariant=\"normal\">max</mi></mrow><mrow><mi>i</mi><mo>∈</mo><msub><mrow><mi mathvariant=\"normal\">𝒫</mi></mrow><mrow><mi>t</mi></mrow></msub></mrow></munder><mspace width=\".35em\"/><mi>g</mi><msup><mrow><mrow><mo>(</mo><mrow><msub><mrow><mi>I</mi></mrow><mrow><mi>t</mi></mrow></msub></mrow><mo>)</mo></mrow></mrow><mrow><mo>⊤</mo></mrow></msup><mi>g</mi><mrow><mo>(</mo><mrow><msub><mrow><mi>I</mi></mrow><mrow><mi>i</mi></mrow></msub></mrow><mo>)</mo></mrow></math></div>"
 ],
 [
  139,
  "body",
  "公式（2）只问一件事。候选池里哪张图和目标图最相似？第一张选定后，已经选中的图构成集合 <math><mi mathvariant=\"normal\">𝒮</mi></math>。用 <math><mi>D</mi></math> 表示候选池中尚未入选的图像。这时就要考虑，新选的图和已有示例是否重复。"
 ],
 [
  140,
  "Formula",
  "<div><math><msup><mrow><mi>i</mi></mrow><mrow><mo>⋆</mo></mrow></msup><mo>=</mo><munder><mrow><mi mathvariant=\"normal\">arg</mi><mi mathvariant=\"normal\">max</mi></mrow><mrow><mi>i</mi><mo>∈</mo><mi>D</mi></mrow></munder><mrow><mo>[</mo><mrow><mi>γ</mi><msub><mrow><mi>s</mi></mrow><mrow><mi>t</mi><mi>i</mi></mrow></msub><mo>−</mo><mrow><mo>(</mo><mrow><mn>1</mn><mo>−</mo><mi>γ</mi></mrow><mo>)</mo></mrow><munder><mrow><mi mathvariant=\"normal\">max</mi></mrow><mrow><mi>j</mi><mo>∈</mo><mi mathvariant=\"normal\">𝒮</mi></mrow></munder><msub><mrow><mi>s</mi></mrow><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow><mo>]</mo></mrow></math></div>"
 ],
 [
  141,
  "Heading2",
  "我最喜欢这里的第二个 max"
 ],
 [
  142,
  "body",
  "外层取最大值，选出下一张图。内层也取最大值，却专门寻找候选图与已选示例之间最强的一次重复。即使一张候选图和另外四张都不同，只要它几乎复制了其中一张，内层这一项就会提醒模型。"
 ],
 [
  143,
  "Paperexcerpt",
  "<em>When γ = 1, the objective reduces to pure DINO-global Top-K retrieval.</em>"
 ],
 [
  144,
  "body",
  "公式后面这句很朴素，却让读者能立刻检查自己的理解。令 <math><mi>γ</mi><mo>=</mo><mn>1</mn></math>，第二项消失，方法就回到了按相似度排序的检索。读到表 3 的 Top-K 和 MMR 两行时，读者知道应该比较的恰好是这个减号带来的变化。"
 ],
 [
  145,
  "Heading2",
  "一个波浪号，标明这次比较发生在哪里"
 ],
 [
  146,
  "Sourceline",
  "原文第 3 至 4 页　公式（4）、（5）与算法 1 第 4、5 行"
 ],
 [
  147,
  "body",
  "两幅照片的同一位置，可能分别是鸟的羽毛和一块石头。做跨图匹配时，我们希望它们的相似程度主要反映图像内容。作者沿用 INSID3 的位置去偏思路，先让编码器处理一张没有场景内容的空白图。"
 ],
 [
  148,
  "Formula",
  "<div><math><msub><mrow><mi>A</mi></mrow><mrow><mn>0</mn></mrow></msub><mo>=</mo><mi mathvariant=\"normal\">c</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">r</mi><mrow><mo>(</mo><mrow><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">h</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">p</mi><mi mathvariant=\"normal\">e</mi><mrow><mo>(</mo><mrow><msub><mrow><mi mathvariant=\"normal\">ℓ</mi></mrow><mrow><mn>2</mn></mrow></msub><mrow><mo>(</mo><mrow><mi>ϕ</mi><mrow><mo>(</mo><mrow><msub><mrow><mi>I</mi></mrow><mrow><mn>0</mn></mrow></msub></mrow><mo>)</mo></mrow></mrow><mo>)</mo></mrow></mrow><mo>)</mo></mrow></mrow><mo>)</mo></mrow><mo>,</mo><mspace width=\".35em\"/><mi>U</mi><mo>=</mo><msub><mrow><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">V</mi><mi mathvariant=\"normal\">D</mi></mrow><mrow><mi>r</mi></mrow></msub><mrow><mo>(</mo><mrow><msub><mrow><mi>A</mi></mrow><mrow><mn>0</mn></mrow></msub></mrow><mo>)</mo></mrow></math></div>"
 ],
 [
  149,
  "body",
  "公式（4）将空白图的特征按位置展开并中心化。这里的 <math><mi>U</mi></math> 取前 <math><mi>r</mi></math> 个左奇异向量，其列相互正交且长度为一。这些方向张成一个估计的位置相关子空间。"
 ],
 [
  150,
  "Formula",
  "<div><math><mover><mrow><mi>F</mi></mrow><mo stretchy=\"true\">~</mo></mover><mrow><mo>(</mo><mrow><mi>I</mi></mrow><mo>)</mo></mrow><mrow><mo>(</mo><mrow><mi>x</mi></mrow><mo>)</mo></mrow><mo>=</mo><msub><mrow><mi mathvariant=\"normal\">ℓ</mi></mrow><mrow><mn>2</mn></mrow></msub><mrow><mo>[</mo><mrow><mrow><mo>(</mo><mrow><msub><mrow><mi>I</mi></mrow><mrow><mi>C</mi></mrow></msub><mo>−</mo><mi>U</mi><msup><mrow><mi>U</mi></mrow><mrow><mo>⊤</mo></mrow></msup></mrow><mo>)</mo></mrow><mi>F</mi><mrow><mo>(</mo><mrow><mi>I</mi></mrow><mo>)</mo></mrow><mrow><mo>(</mo><mrow><mi>x</mi></mrow><mo>)</mo></mrow></mrow><mo>]</mo></mrow></math></div>"
 ],
 [
  151,
  "Heading2",
  "推导　一个减号怎样去掉一组方向"
 ],
 [
  152,
  "body",
  "把某一位置的特征写成 <math><mi>f</mi><mo>=</mo><mi>U</mi><mi>a</mi><mo>+</mo><mi>b</mi></math>，其中 <math><msup><mrow><mi>U</mi></mrow><mrow><mo>⊤</mo></mrow></msup><mi>b</mi><mo>=</mo><mn>0</mn></math>。第一部分落在估计的子空间里，第二部分与它正交。利用 <math><msup><mrow><mi>U</mi></mrow><mrow><mo>⊤</mo></mrow></msup><mi>U</mi><mo>=</mo><msub><mrow><mi>I</mi></mrow><mrow><mi>r</mi></mrow></msub></math>，有"
 ],
 [
  153,
  "Formula",
  "<div><math><mrow><mo>(</mo><mrow><msub><mrow><mi>I</mi></mrow><mrow><mi>C</mi></mrow></msub><mo>−</mo><mi>U</mi><msup><mrow><mi>U</mi></mrow><mrow><mo>⊤</mo></mrow></msup></mrow><mo>)</mo></mrow><mrow><mo>(</mo><mrow><mi>U</mi><mi>a</mi><mo>+</mo><mi>b</mi></mrow><mo>)</mo></mrow><mo>=</mo><mi>U</mi><mi>a</mi><mo>+</mo><mi>b</mi><mo>−</mo><mi>U</mi><mi>a</mi><mo>=</mo><mi>b</mi></math></div>"
 ],
 [
  154,
  "body",
  "所以，公式（5）先保留正交分量，再把非零的剩余向量归一化。数学上可以确定的是，输出与所选方向正交。把这一点写成“消除了所有位置偏差”，就超出了公式能够保证的范围。"
 ],
 [
  155,
  "Heading2",
  "一个记号，保留了两种比较"
 ],
 [
  156,
  "table",
  [
   [
    "目标特征",
    "用在什么地方",
    "希望回答的问题"
   ],
   [
    "带波浪号",
    "跨图匹配、区域对比",
    "这个区域与参考图中的什么相似"
   ],
   [
    "保留原表示",
    "图内聚类、种子亲和度",
    "同一图中哪些区域的外观相近"
   ]
  ]
 ],
 [
  157,
  "Paperexcerpt",
  "<em>The reference masks are not debiased.</em>"
 ],
 [
  158,
  "body",
  "公式后这句只有六个词。它让准备复现方法的人知道，掩码缩小到相应网格后用来选位置，投影作用在特征上。<strong>记号标明变换作用于谁，一句短句交代它到哪里为止。</strong>"
 ],
 [
  159,
  "Heading2",
  "公式（6）的两次平均，决定了谁有一票"
 ],
 [
  160,
  "Sourceline",
  "原文第 4 页　前景原型的构建"
 ],
 [
  161,
  "body",
  "引言的主语是 <em>a camouflaged example</em>，一个伪装示例。公式（6）给了这个单数形式很具体的含义。为了看清楚它，我把原本并列的两个式子分开来读。"
 ],
 [
  162,
  "Formula",
  "<div><math><msubsup><mrow><mi>p</mi></mrow><mrow><mi>f</mi></mrow><mrow><mi>i</mi></mrow></msubsup><mo>=</mo><msub><mrow><mi mathvariant=\"normal\">ℓ</mi></mrow><mrow><mn>2</mn></mrow></msub><mrow><mo>(</mo><mrow><mfrac><mrow><mn>1</mn></mrow><mrow><mrow><mo>|</mo><mrow><msubsup><mrow><mi>Ω</mi></mrow><mrow><mi>f</mi></mrow><mrow><mi>i</mi></mrow></msubsup></mrow><mo>|</mo></mrow></mrow></mfrac><munder><mo largeop=\"true\">∑</mo><mrow><mi>x</mi><mo>∈</mo><msubsup><mrow><mi>Ω</mi></mrow><mrow><mi>f</mi></mrow><mrow><mi>i</mi></mrow></msubsup></mrow></munder><mrow><msubsup><mrow><mover><mrow><mi>F</mi></mrow><mo stretchy=\"true\">~</mo></mover></mrow><mrow><mi>r</mi></mrow><mrow><mi>i</mi></mrow></msubsup></mrow><mrow><mo>(</mo><mrow><mi>x</mi></mrow><mo>)</mo></mrow></mrow><mo>)</mo></mrow></math></div>"
 ],
 [
  163,
  "body",
  "第一次求平均，求和下标是位置 <math><mi>x</mi></math>。参考掩码缩小后，每个数值表示前景在图块中占了多大比例。原文把占比严格大于 0.5 的位置划入前景。恰好一半时，这个图块归入背景。作者在这张图内部求出一个平均方向，再把它归一化，得到这张参考图自己的前景原型。"
 ],
 [
  164,
  "Formula",
  "<div><math><msub><mrow><mi>p</mi></mrow><mrow><mi>f</mi></mrow></msub><mo>=</mo><msub><mrow><mi mathvariant=\"normal\">ℓ</mi></mrow><mrow><mn>2</mn></mrow></msub><mrow><mo>(</mo><mrow><mfrac><mrow><mn>1</mn></mrow><mrow><mi>K</mi></mrow></mfrac><munderover><mo largeop=\"true\">∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mrow><mi>K</mi></mrow></munderover><mrow><msubsup><mrow><mi>p</mi></mrow><mrow><mi>f</mi></mrow><mrow><mi>i</mi></mrow></msubsup></mrow></mrow><mo>)</mo></mrow></math></div>"
 ],
 [
  165,
  "body",
  "第二次求平均，下标变成了参考图编号 <math><mi>i</mi></math>。现在参加平均的是每张图贡献的单位向量。读懂两个不同的求和下标，比记住“多样本原型融合”这个概括更有帮助。"
 ],
 [
  166,
  "Heading2",
  "算例　两张图里，一只鸟占一百个图块，另一只只占十个"
 ],
 [
  167,
  "body",
  "为了单独看清面积的影响，假设两张图各自内部的前景特征方向一致，第一张都指向 <math><mrow><mo>(</mo><mrow><mn>1</mn><mo>,</mo><mn>0</mn></mrow><mo>)</mo></mrow></math>，第二张都指向 <math><mrow><mo>(</mo><mrow><mn>0</mn><mo>,</mo><mn>1</mn></mrow><mo>)</mo></mrow></math>。两种汇总顺序会给出不同的结果。"
 ],
 [
  168,
  "Formula",
  "<div><math><msub><mrow><mi>p</mi></mrow><mrow><mi mathvariant=\"normal\">p</mi><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">l</mi></mrow></msub><mo>=</mo><mfrac><mrow><mrow><mo>(</mo><mrow><mn>100</mn><mo>,</mo><mn>10</mn></mrow><mo>)</mo></mrow></mrow><mrow><msqrt><mrow><msup><mrow><mn>100</mn></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><msup><mrow><mn>10</mn></mrow><mrow><mn>2</mn></mrow></msup></mrow></msqrt></mrow></mfrac><mo>,</mo><mspace width=\".35em\"/><msub><mrow><mi>p</mi></mrow><mrow><mi>f</mi></mrow></msub><mo>=</mo><mfrac><mrow><mrow><mo>(</mo><mrow><mn>1</mn><mo>,</mo><mn>1</mn></mrow><mo>)</mo></mrow></mrow><mrow><msqrt><mrow><mn>2</mn></mrow></msqrt></mrow></mfrac></math></div>"
 ],
 [
  169,
  "body",
  "前者把所有图块混在一起，方向与横轴夹角约为 5.7°。原文先按图汇总，得到的方向与横轴夹角为 45°。目标面积带来的十倍数量差异，在第二次平均之前已经被消去了。"
 ],
 [
  170,
  "body",
  "我会把这里的“等权”限定得准确一些。每张图在最后一次求和前提供一个等长向量，最终方向还取决于这些向量彼此的夹角。公式没有承诺每张图都同样可靠。"
 ],
 [
  171,
  "body",
  "<strong>公式（6）让每张图提供一个方向，公式（11）又让每张图投出一票。两处计算不同，作为基本单位的“一张示例”却始终没有变。</strong>"
 ],
 [
  172,
  "Heading2",
  "两个几乎一样的式子，差别藏在求和范围里"
 ],
 [
  173,
  "Sourceline",
  "原文第 4 页　公式（7）至（10）"
 ],
 [
  174,
  "body",
  "读到公式（7）和（8）时，我建议先忽略平均、归一化和外面的括号，专门看求和符号下面那一小行字。"
 ],
 [
  175,
  "Formula",
  "<div><math><msubsup><mrow><mi>p</mi></mrow><mrow><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">i</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">g</mi></mrow><mrow><mi>i</mi></mrow></msubsup><mo>=</mo><msub><mrow><mi mathvariant=\"normal\">ℓ</mi></mrow><mrow><mn>2</mn></mrow></msub><mrow><mo>(</mo><mrow><mfrac><mrow><mn>1</mn></mrow><mrow><mrow><mo>|</mo><mrow><msubsup><mrow><mi>Ω</mi></mrow><mrow><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">i</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">g</mi></mrow><mrow><mi>i</mi></mrow></msubsup></mrow><mo>|</mo></mrow></mrow></mfrac><munder><mo largeop=\"true\">∑</mo><mrow><mi>x</mi><mo>∈</mo><msubsup><mrow><mi>Ω</mi></mrow><mrow><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">i</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">g</mi></mrow><mrow><mi>i</mi></mrow></msubsup></mrow></munder><mrow><msubsup><mrow><mover><mrow><mi>F</mi></mrow><mo stretchy=\"true\">~</mo></mover></mrow><mrow><mi>r</mi></mrow><mrow><mi>i</mi></mrow></msubsup></mrow><mrow><mo>(</mo><mrow><mi>x</mi></mrow><mo>)</mo></mrow></mrow><mo>)</mo></mrow></math></div><div><math><msubsup><mrow><mi>p</mi></mrow><mrow><mi mathvariant=\"normal\">h</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">d</mi></mrow><mrow><mi>i</mi></mrow></msubsup><mo>=</mo><msub><mrow><mi mathvariant=\"normal\">ℓ</mi></mrow><mrow><mn>2</mn></mrow></msub><mrow><mo>(</mo><mrow><mfrac><mrow><mn>1</mn></mrow><mrow><mrow><mo>|</mo><mrow><msubsup><mrow><mi>Ω</mi></mrow><mrow><mi mathvariant=\"normal\">h</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">d</mi></mrow><mrow><mi>i</mi></mrow></msubsup></mrow><mo>|</mo></mrow></mrow></mfrac><munder><mo largeop=\"true\">∑</mo><mrow><mi>x</mi><mo>∈</mo><msubsup><mrow><mi>Ω</mi></mrow><mrow><mi mathvariant=\"normal\">h</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">d</mi></mrow><mrow><mi>i</mi></mrow></msubsup></mrow></munder><mrow><msubsup><mrow><mover><mrow><mi>F</mi></mrow><mo stretchy=\"true\">~</mo></mover></mrow><mrow><mi>r</mi></mrow><mrow><mi>i</mi></mrow></msubsup></mrow><mrow><mo>(</mo><mrow><mi>x</mi></mrow><mo>)</mo></mrow></mrow><mo>)</mo></mrow></math></div>"
 ],
 [
  176,
  "body",
  "两个式子的计算形式相同。改变的只有哪些位置可以进入平均。前一组回答“它旁边有什么”，后一组回答“还有什么长得像它”。"
 ],
 [
  177,
  "Heading2",
  "两种背景可以重叠"
 ],
 [
  178,
  "body",
  "局部环带由前景区域向外膨胀后减去前景本身得到。困难背景从前景以外挑选，按照与前景原型的相似程度排序。默认设置中，环带半径为两个特征网格单位，困难背景取相似度最高的 10%。这些定义写在公式前的正文里。"
 ],
 [
  179,
  "figure",
  "ring"
 ],
 [
  180,
  "Caption",
  "<strong>赏析配图一　</strong>在这个示例中，蓝色环带里的 7 个橙点同时满足“离得近”和“长得像”两个条件。"
 ],
 [
  181,
  "body",
  "鸟脚边一块颜色像羽毛的碎石，可能同时入选。远处一块纹理相似的石头，可能只进入困难背景。紧贴轮廓的一片鲜绿草叶，可能只进入局部环带。"
 ],
 [
  182,
  "Formula",
  "<div><math><msubsup><mrow><mi>p</mi></mrow><mrow><mi>e</mi></mrow><mrow><mi>i</mi></mrow></msubsup><mo>=</mo><msub><mrow><mi mathvariant=\"normal\">ℓ</mi></mrow><mrow><mn>2</mn></mrow></msub><mrow><mo>(</mo><mrow><mi>α</mi><msubsup><mrow><mi>p</mi></mrow><mrow><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">i</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">g</mi></mrow><mrow><mi>i</mi></mrow></msubsup><mo>+</mo><mrow><mo>(</mo><mrow><mn>1</mn><mo>−</mo><mi>α</mi></mrow><mo>)</mo></mrow><msubsup><mrow><mi>p</mi></mrow><mrow><mi mathvariant=\"normal\">h</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">d</mi></mrow><mrow><mi>i</mi></mrow></msubsup></mrow><mo>)</mo></mrow></math></div><div><math><msub><mrow><mi>p</mi></mrow><mrow><mi>e</mi></mrow></msub><mo>=</mo><msub><mrow><mi mathvariant=\"normal\">ℓ</mi></mrow><mrow><mn>2</mn></mrow></msub><mrow><mo>(</mo><mrow><mfrac><mrow><mn>1</mn></mrow><mrow><mi>K</mi></mrow></mfrac><munderover><mo largeop=\"true\">∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mrow><mi>K</mi></mrow></munderover><mrow><msubsup><mrow><mi>p</mi></mrow><mrow><mi>e</mi></mrow><mrow><mi>i</mi></mrow></msubsup></mrow></mrow><mo>)</mo></mrow></math></div>"
 ],
 [
  183,
  "body",
  "公式（9）先在一张图中调和两种环境描述，公式（10）再跨图汇总。<math><mi>α</mi></math> 控制的是归一化之前两个方向的组合权重。它与后面决定环境扣分力度的 <math><mi>λ</mi></math> 各有分工。"
 ],
 [
  184,
  "body",
  "<strong>标题里略显抽象的 Environment，到这里已经变成了两种读者可以亲自在图上指出来的区域。</strong> 这也是我认为这一组公式写得好的地方。"
 ],
 [
  185,
  "Heading2",
  "公式（11）怎样把 teaches 写成一次投票"
 ],
 [
  186,
  "Sourceline",
  "原文第 5 页　双向匹配"
 ],
 [
  187,
  "Paperexcerpt",
  "<em>Reference i casts a foreground vote …</em>"
 ],
 [
  188,
  "body",
  "这句话很容易理解，但要准确地把它写成代码，需要回答两个问题。参考图对谁投票？它先去哪里找证据？"
 ],
 [
  189,
  "Heading2",
  "前向找候选，反向查归属"
 ],
 [
  190,
  "Formula",
  "<div><math><msub><mrow><mi>s</mi></mrow><mrow><mi mathvariant=\"normal\">f</mi><mi mathvariant=\"normal\">w</mi><mi mathvariant=\"normal\">d</mi></mrow></msub><mrow><mo>(</mo><mrow><mi>y</mi></mrow><mo>)</mo></mrow><mo>=</mo><msub><mrow><mover><mrow><mi>F</mi></mrow><mo stretchy=\"true\">~</mo></mover></mrow><mrow><mi>t</mi></mrow></msub><msup><mrow><mrow><mo>(</mo><mrow><mi>y</mi></mrow><mo>)</mo></mrow></mrow><mrow><mo>⊤</mo></mrow></msup><msub><mrow><mi>p</mi></mrow><mrow><mi>f</mi></mrow></msub></math></div>"
 ],
 [
  191,
  "body",
  "前向比较把目标图块 <math><mi>y</mi></math> 和前景原型放在一起，通常保留得分大于零的位置。若没有正分，原文另设高分位数回退。这个步骤仍可能把一片长得像羽毛的地面选进来。"
 ],
 [
  192,
  "Formula",
  "<div><math><msubsup><mrow><mi>x</mi></mrow><mrow><mi>i</mi></mrow><mrow><mo>⋆</mo></mrow></msubsup><mrow><mo>(</mo><mrow><mi>y</mi></mrow><mo>)</mo></mrow><mo>=</mo><munder><mrow><mi mathvariant=\"normal\">arg</mi><mi mathvariant=\"normal\">max</mi></mrow><mrow><mi>x</mi></mrow></munder><mspace width=\".35em\"/><msubsup><mrow><mover><mrow><mi>F</mi></mrow><mo stretchy=\"true\">~</mo></mover></mrow><mrow><mi>r</mi></mrow><mrow><mi>i</mi></mrow></msubsup><msup><mrow><mrow><mo>(</mo><mrow><mi>x</mi></mrow><mo>)</mo></mrow></mrow><mrow><mo>⊤</mo></mrow></msup><msub><mrow><mover><mrow><mi>F</mi></mrow><mo stretchy=\"true\">~</mo></mover></mrow><mrow><mi>t</mi></mrow></msub><mrow><mo>(</mo><mrow><mi>y</mi></mrow><mo>)</mo></mrow><mo>,</mo><mspace width=\".35em\"/><msub><mrow><mi>b</mi></mrow><mrow><mi>i</mi></mrow></msub><mrow><mo>(</mo><mrow><mi>y</mi></mrow><mo>)</mo></mrow><mo>=</mo><mn>1</mn><mrow><mo>[</mo><mrow><msubsup><mrow><mi>x</mi></mrow><mrow><mi>i</mi></mrow><mrow><mo>⋆</mo></mrow></msubsup><mrow><mo>(</mo><mrow><mi>y</mi></mrow><mo>)</mo></mrow><mo>∈</mo><msubsup><mrow><mi>Ω</mi></mrow><mrow><mi>f</mi></mrow><mrow><mi>i</mi></mrow></msubsup></mrow><mo>]</mo></mrow></math></div>"
 ],
 [
  193,
  "body",
  "反向检查最重要的细节是先在<strong>整张参考图</strong>里找最相似的图块，再检查找到的位置是否落在标注前景内。如果一开始就把搜索限制在前景内，最近的图块必然属于前景，投票也就失去了判断作用。"
 ],
 [
  194,
  "Formula",
  "<div><math><msub><mrow><mi>m</mi></mrow><mrow><mi mathvariant=\"normal\">b</mi><mi mathvariant=\"normal\">w</mi><mi mathvariant=\"normal\">d</mi></mrow></msub><mrow><mo>(</mo><mrow><mi>y</mi></mrow><mo>)</mo></mrow><mo>=</mo><mn>1</mn><mrow><mo>[</mo><mrow><munderover><mo largeop=\"true\">∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mrow><mi>K</mi></mrow></munderover><mrow><msub><mrow><mi>b</mi></mrow><mrow><mi>i</mi></mrow></msub></mrow><mrow><mo>(</mo><mrow><mi>y</mi></mrow><mo>)</mo></mrow><mo>≥</mo><mrow><mo>⌈</mo><mrow><mfrac><mrow><mi>K</mi></mrow><mrow><mn>2</mn></mrow></mfrac></mrow><mo>⌉</mo></mrow></mrow><mo>]</mo></mrow></math></div>"
 ],
 [
  195,
  "body",
  "方括号前的 1 表示指示函数。括号里的条件成立就取一，否则取零。右边的门槛把参考图数的一半向上取整。"
 ],
 [
  196,
  "Heading2",
  "一个大于等于号，决定了平票怎么办"
 ],
 [
  197,
  "table",
  [
   [
    "参考图数",
    "各图投票（示意）",
    "最低票数",
    "反向检查"
   ],
   [
    "5",
    "1，1，0，1，0",
    "3",
    "通过"
   ],
   [
    "5",
    "1，0，0，1，0",
    "3",
    "未通过"
   ],
   [
    "4",
    "1，0，1，0",
    "2",
    "通过，平票保留"
   ]
  ]
 ],
 [
  198,
  "body",
  "用默认的五张图讲解时，说“三票就够了”完全准确。如果把它写成对任意数量的参考图都要求严格过半，四张图的例子就会出错。原文使用 <em>at least</em>，恰好保留了这个边界。"
 ],
 [
  199,
  "body",
  "前向和反向的结果再取交集。读到这里，下一段的 <em>reliable yet sparse</em> 就有了来由。一小块真实的羽毛，可能只通过了其中一道检查。"
 ],
 [
  200,
  "Heading2",
  "两个减号都在问“像谁”"
 ],
 [
  201,
  "Sourceline",
  "原文第 3 页公式（3）、第 5 页算法 1 第 7 行"
 ],
 [
  202,
  "body",
  "如果只选一个最能代表 CamoInC 思想的式子，我会选算法 1 第 7 行。它在原文中没有单独的公式编号，却直接对应了摘要中的 <em>match</em> 和 <em>suppress</em>。"
 ],
 [
  203,
  "Formula",
  "<div><math><msub><mrow><mi>g</mi></mrow><mrow><mi>k</mi></mrow></msub><mo>=</mo><msubsup><mrow><mi>p</mi></mrow><mrow><mi>f</mi></mrow><mrow><mo>⊤</mo></mrow></msubsup><msub><mrow><mi>q</mi></mrow><mrow><mi>k</mi></mrow></msub><mo>−</mo><mi>λ</mi><msubsup><mrow><mi>p</mi></mrow><mrow><mi>e</mi></mrow><mrow><mo>⊤</mo></mrow></msubsup><msub><mrow><mi>q</mi></mrow><mrow><mi>k</mi></mrow></msub><mo>=</mo><msup><mrow><mrow><mo>(</mo><mrow><msub><mrow><mi>p</mi></mrow><mrow><mi>f</mi></mrow></msub><mo>−</mo><mi>λ</mi><msub><mrow><mi>p</mi></mrow><mrow><mi>e</mi></mrow></msub></mrow><mo>)</mo></mrow></mrow><mrow><mo>⊤</mo></mrow></msup><msub><mrow><mi>q</mi></mrow><mrow><mi>k</mi></mrow></msub></math></div>"
 ],
 [
  204,
  "body",
  "<math><msub><mrow><mi>q</mi></mrow><mrow><mi>k</mi></mrow></msub></math> 是候选区域的去偏特征均值归一化后的方向。同一片区域先与前景比较，再与环境比较。把右边改写成一次内积，就能看见作者实际采用的判别方向。这里的减法是加权对比，与公式（5）里的正交投影有不同的几何含义。"
 ],
 [
  205,
  "Heading2",
  "算例　什么时候，原本排在前面的区域会退到后面？"
 ],
 [
  206,
  "body",
  "设候选 A 与前景、环境的相似度分别是 0.77、0.20，候选 B 分别是 0.80、0.70。两者都已获得候选支持。只看前景，B 领先 0.03。它与环境的相似度却高出了 0.50。"
 ],
 [
  207,
  "Formula",
  "<div><math><msub><mrow><mi>g</mi></mrow><mrow><mi>A</mi></mrow></msub><mo>−</mo><msub><mrow><mi>g</mi></mrow><mrow><mi>B</mi></mrow></msub><mo>=</mo><mo>−</mo><mn>0.03</mn><mo>+</mo><mn>0.50</mn><mi>λ</mi></math></div>"
 ],
 [
  208,
  "figure",
  "score"
 ],
 [
  209,
  "Caption",
  "<strong>赏析配图二　</strong>两条直线在 λ = 0.06 处相交。数据为讲解而设，0.15 是原文默认权重。"
 ],
 [
  210,
  "body",
  "当 <math><mi>λ</mi><mo>=</mo><mn>0.15</mn></math>，A 得 0.740，B 得 0.695。这里改变的是两个区域的相对次序。若它们的环境相似度相同，扣掉同一项就不会改变次序。若某个区域与环境的内积为负，减去负数还会提高它的得分。可见“抑制”在这里针对的是与环境正相似的部分。"
 ],
 [
  211,
  "body",
  "回过头看公式（3），选参考图时也有一个减号。那里扣除的是与已选示例的冗余，这里扣除的是与环境的相似度。<strong>相似度本身没有告诉我们应该加分还是减分。决定符号的，是比较对象在当前任务中扮演的角色。</strong>"
 ],
 [
  212,
  "Heading2",
  "平均之后，为什么只在一处归一化？"
 ],
 [
  213,
  "Sourceline",
  "赏析推导　根据原文算法 1 第 4、7、17 行，以下等式未在原文中单列"
 ],
 [
  214,
  "body",
  "这是我在核对公式时最想停下来的一处。作者选择种子区域时算了一次前景与环境的对比，决定是否把其他区域并入时，又算了一次。两处式子很像，到底差在哪里？"
 ],
 [
  215,
  "body",
  "为缩短记号，记 <math><msub><mrow><mi>f</mi></mrow><mrow><mi>y</mi></mrow></msub><mo>=</mo><msub><mrow><mover><mrow><mi>F</mi></mrow><mo stretchy=\"true\">~</mo></mover></mrow><mrow><mi>t</mi></mrow></msub><mrow><mo>(</mo><mrow><mi>y</mi></mrow><mo>)</mo></mrow></math> 为图块的去偏特征，<math><msub><mrow><mi>C</mi></mrow><mrow><mi>k</mi></mrow></msub></math> 为第 <math><mi>k</mi></math> 个区域，<math><mi>w</mi><mo>=</mo><msub><mrow><mi>p</mi></mrow><mrow><mi>f</mi></mrow></msub><mo>−</mo><mi>λ</mi><msub><mrow><mi>p</mi></mrow><mrow><mi>e</mi></mrow></msub></math> 为刚才的对比方向。先保留区域均值本来的长度。"
 ],
 [
  216,
  "Formula",
  "<div><math><msub><mrow><mi>μ</mi></mrow><mrow><mi>k</mi></mrow></msub><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mrow><mo>|</mo><mrow><msub><mrow><mi>C</mi></mrow><mrow><mi>k</mi></mrow></msub></mrow><mo>|</mo></mrow></mrow></mfrac><munder><mo largeop=\"true\">∑</mo><mrow><mi>y</mi><mo>∈</mo><msub><mrow><mi>C</mi></mrow><mrow><mi>k</mi></mrow></msub></mrow></munder><mrow><msub><mrow><mi>f</mi></mrow><mrow><mi>y</mi></mrow></msub></mrow><mo>,</mo><mspace width=\".35em\"/><msub><mrow><mi>q</mi></mrow><mrow><mi>k</mi></mrow></msub><mo>=</mo><mfrac><mrow><msub><mrow><mi>μ</mi></mrow><mrow><mi>k</mi></mrow></msub></mrow><mrow><mo>∥</mo><msub><mrow><mi>μ</mi></mrow><mrow><mi>k</mi></mrow></msub><msub><mrow><mo>∥</mo></mrow><mrow><mn>2</mn></mrow></msub></mrow></mfrac></math></div>"
 ],
 [
  217,
  "Heading2",
  "选种子时，先把平均向量变成单位向量"
 ],
 [
  218,
  "Formula",
  "<div><math><msub><mrow><mi>g</mi></mrow><mrow><mi>k</mi></mrow></msub><mo>=</mo><msubsup><mrow><mi>q</mi></mrow><mrow><mi>k</mi></mrow><mrow><mo>⊤</mo></mrow></msubsup><mi>w</mi></math></div>"
 ],
 [
  219,
  "body",
  "这一步只比较区域的平均方向和对比方向是否相合。只要平均向量的方向相同，长度不同的两个区域也可以得到相同的种子评分。"
 ],
 [
  220,
  "Heading2",
  "决定向外扩展时，先逐块评分再求平均"
 ],
 [
  221,
  "Formula",
  "<div><math><msub><mrow><mi>e</mi></mrow><mrow><mi>k</mi></mrow></msub><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mrow><mo>|</mo><mrow><msub><mrow><mi>C</mi></mrow><mrow><mi>k</mi></mrow></msub></mrow><mo>|</mo></mrow></mrow></mfrac><munder><mo largeop=\"true\">∑</mo><mrow><mi>y</mi><mo>∈</mo><msub><mrow><mi>C</mi></mrow><mrow><mi>k</mi></mrow></msub></mrow></munder><mrow><mrow><mo>(</mo><mrow><msubsup><mrow><mi>f</mi></mrow><mrow><mi>y</mi></mrow><mrow><mo>⊤</mo></mrow></msubsup><msub><mrow><mi>p</mi></mrow><mrow><mi>f</mi></mrow></msub><mo>−</mo><mi>λ</mi><msubsup><mrow><mi>f</mi></mrow><mrow><mi>y</mi></mrow><mrow><mo>⊤</mo></mrow></msubsup><msub><mrow><mi>p</mi></mrow><mrow><mi>e</mi></mrow></msub></mrow><mo>)</mo></mrow></mrow></math></div>"
 ],
 [
  222,
  "body",
  "内积对每个变量都是线性的。把共同的对比方向提到求和外面，就能直接比较两次评分。"
 ],
 [
  223,
  "Formula",
  "<div><math><msub><mrow><mi>e</mi></mrow><mrow><mi>k</mi></mrow></msub><mo>=</mo><msup><mrow><mrow><mo>(</mo><mrow><mfrac><mrow><mn>1</mn></mrow><mrow><mrow><mo>|</mo><mrow><msub><mrow><mi>C</mi></mrow><mrow><mi>k</mi></mrow></msub></mrow><mo>|</mo></mrow></mrow></mfrac><munder><mo largeop=\"true\">∑</mo><mrow><mi>y</mi><mo>∈</mo><msub><mrow><mi>C</mi></mrow><mrow><mi>k</mi></mrow></msub></mrow></munder><mrow><msub><mrow><mi>f</mi></mrow><mrow><mi>y</mi></mrow></msub></mrow></mrow><mo>)</mo></mrow></mrow><mrow><mo>⊤</mo></mrow></msup><mi>w</mi><mo>=</mo><msubsup><mrow><mi>μ</mi></mrow><mrow><mi>k</mi></mrow><mrow><mo>⊤</mo></mrow></msubsup><mi>w</mi></math></div>"
 ],
 [
  224,
  "Featureequation",
  "<div><math><msub><mrow><mi>e</mi></mrow><mrow><mi>k</mi></mrow></msub><mo>=</mo><mo>∥</mo><msub><mrow><mi>μ</mi></mrow><mrow><mi>k</mi></mrow></msub><msub><mrow><mo>∥</mo></mrow><mrow><mn>2</mn></mrow></msub><mspace width=\".35em\"/><msub><mrow><mi>g</mi></mrow><mrow><mi>k</mi></mrow></msub></math></div>"
 ],
 [
  225,
  "body",
  "我欣赏这个等式，是因为它让两段看上去重复的计算各自有了含义。种子评分保留方向。扩展评分还带着一个量，它记录了区域内部的特征互相抵消了多少。"
 ],
 [
  226,
  "body",
  "图块特征都是单位向量时，由三角不等式可知，均值长度至多为一。因此，当 <math><msub><mrow><mi>g</mi></mrow><mrow><mi>k</mi></mrow></msub><mo>&gt;</mo><mn>0</mn></math> 时，<math><msub><mrow><mi>e</mi></mrow><mrow><mi>k</mi></mrow></msub></math> 不会超过 <math><msub><mrow><mi>g</mi></mrow><mrow><mi>k</mi></mrow></msub></math>。方向越分散，这份正证据就越弱。下文用两个区域把这个差别画出来。"
 ],
 [
  227,
  "Booknote",
  "推导条件　这里按标准二范数归一化，并假设区域非空、均值非零。均值为零时，逐块平均得到的对比证据为零，均值的单位方向则需要额外的数值约定。"
 ],
 [
  228,
  "Heading2",
  "方向相同的两个区域，为什么会有不同的分数？"
 ],
 [
  229,
  "Sourceline",
  "几何算例　用两对单位向量读懂均值的长度"
 ],
 [
  230,
  "body",
  "设甲、乙两个区域各有两个图块。下图中，蓝色箭头表示去偏后的单位特征，橙色箭头表示平均向量。两支蓝色箭头的端点用虚线连接，橙色箭头的终点恰好位于连线的中点。"
 ],
 [
  231,
  "figure",
  "vectors"
 ],
 [
  232,
  "Caption",
  "<strong>赏析配图三　</strong>甲的两个方向更接近，乙的方向更分散。两根平均向量都向右，长度却不同。"
 ],
 [
  233,
  "body",
  "甲的两个向量为 <math><mrow><mo>(</mo><mrow><mn>0.96</mn><mo>,</mo><mn>0.28</mn></mrow><mo>)</mo></mrow></math> 与 <math><mrow><mo>(</mo><mrow><mn>0.96</mn><mo>,</mo><mo>−</mo><mn>0.28</mn></mrow><mo>)</mo></mrow></math>。乙则为 <math><mrow><mo>(</mo><mrow><mn>0.80</mn><mo>,</mo><mn>0.60</mn></mrow><mo>)</mo></mrow></math> 与 <math><mrow><mo>(</mo><mrow><mn>0.80</mn><mo>,</mo><mo>−</mo><mn>0.60</mn></mrow><mo>)</mo></mrow></math>。上下分量彼此抵消，两个均值都沿水平方向。如果它们的种子评分同为 0.75，结果会怎样？"
 ],
 [
  234,
  "table",
  [
   [
    "示例",
    "均值的长度",
    "种子评分",
    "区域对比证据"
   ],
   [
    "甲",
    "0.96",
    "0.75",
    "0.96 × 0.75 = 0.72"
   ],
   [
    "乙",
    "0.80",
    "0.75",
    "0.80 × 0.75 = 0.60"
   ]
  ]
 ],
 [
  235,
  "Heading2",
  "推导　这个长度还可以怎样理解"
 ],
 [
  236,
  "body",
  "若区域里共有 <math><mi>n</mi></math> 个单位特征，均值长度的平方可以展开为"
 ],
 [
  237,
  "Formula",
  "<div><math><mo>∥</mo><msub><mrow><mi>μ</mi></mrow><mrow><mi>k</mi></mrow></msub><msubsup><mrow><mo>∥</mo></mrow><mrow><mn>2</mn></mrow><mrow><mn>2</mn></mrow></msubsup><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><msup><mrow><mi>n</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></mfrac><munder><mo largeop=\"true\">∑</mo><mrow><mi>y</mi><mo>,</mo><mi>z</mi><mo>∈</mo><msub><mrow><mi>C</mi></mrow><mrow><mi>k</mi></mrow></msub></mrow></munder><mrow><msubsup><mrow><mi>f</mi></mrow><mrow><mi>y</mi></mrow><mrow><mo>⊤</mo></mrow></msubsup></mrow><msub><mrow><mi>f</mi></mrow><mrow><mi>z</mi></mrow></msub></math></div>"
 ],
 [
  238,
  "body",
  "右侧是所有有序图块对的平均余弦相似度，包括每个图块与自身的比较。方向接近，长度趋近于一。方向分散，向量在求和时会部分抵消。"
 ],
 [
  239,
  "body",
  "<strong>归一化时舍去的长度，恰好可以用来描述一组向量的方向一致性。</strong> 这里说的是去偏后的特征。原文聚类用的是另一套原始特征，这个量也不能直接解读成分割正确的概率。"
 ],
 [
  240,
  "Heading2",
  "公式（12）的乘法，写出了什么条件？"
 ],
 [
  241,
  "Sourceline",
  "原文第 5 页　公式（12）与算法 1 第 15 至 24 行"
 ],
 [
  242,
  "Paperexcerpt",
  "<em>For each cluster, the final aggregation score combines environment-suppressed foreground evidence, seed affinity, and candidate support …</em>"
 ],
 [
  243,
  "body",
  "把原文这一句与下面的公式对照着读，三个名词短语在句子里的顺序，恰好就是三个因子从左到右的顺序。更值得体会的是，英文里的 <em>combines</em> 没有说明怎样组合，乘号替它把含义补全了。"
 ],
 [
  244,
  "Featureequation",
  "<div><math><msub><mrow><mi>s</mi></mrow><mrow><mi>k</mi></mrow></msub><mo>=</mo><msub><mrow><mrow><mo>[</mo><mrow><msub><mrow><mi>e</mi></mrow><mrow><mi>k</mi></mrow></msub></mrow><mo>]</mo></mrow></mrow><mrow><mo>+</mo></mrow></msub><mspace width=\".35em\"/><msub><mrow><mrow><mo>[</mo><mrow><msub><mrow><mi>u</mi></mrow><mrow><mi>k</mi></mrow></msub></mrow><mo>]</mo></mrow></mrow><mrow><mo>+</mo></mrow></msub><mspace width=\".35em\"/><mrow><mo>(</mo><mrow><mi>ϵ</mi><mo>+</mo><msub><mrow><mi>a</mi></mrow><mrow><mi>k</mi></mrow></msub></mrow><mo>)</mo></mrow></math></div>"
 ],
 [
  245,
  "Heading2",
  "前两个因子有明确的否决作用"
 ],
 [
  246,
  "body",
  "<math><msub><mrow><mrow><mo>[</mo><mrow><mi>x</mi></mrow><mo>]</mo></mrow></mrow><mrow><mo>+</mo></mrow></msub><mo>=</mo><mi mathvariant=\"normal\">max</mi><mrow><mo>(</mo><mrow><mi>x</mi><mo>,</mo><mn>0</mn></mrow><mo>)</mo></mrow></math>。对于普通的非种子区域，如果前景相对于环境的对比证据 <math><msub><mrow><mi>e</mi></mrow><mrow><mi>k</mi></mrow></msub></math> 不为正，或者与种子区域的亲和度 <math><msub><mrow><mi>u</mi></mrow><mrow><mi>k</mi></mrow></msub></math> 不为正，乘积就为零。即使候选覆盖很充分，也不能通过增大第三项来补偿前两项中的零。"
 ],
 [
  247,
  "Formula",
  "<div><math><msub><mrow><mi>r</mi></mrow><mrow><mi>k</mi></mrow></msub><mo>=</mo><msub><mrow><mi mathvariant=\"normal\">ℓ</mi></mrow><mrow><mn>2</mn></mrow></msub><mrow><mo>(</mo><mrow><mfrac><mrow><mn>1</mn></mrow><mrow><mrow><mo>|</mo><mrow><msub><mrow><mi>C</mi></mrow><mrow><mi>k</mi></mrow></msub></mrow><mo>|</mo></mrow></mrow></mfrac><munder><mo largeop=\"true\">∑</mo><mrow><mi>y</mi><mo>∈</mo><msub><mrow><mi>C</mi></mrow><mrow><mi>k</mi></mrow></msub></mrow></munder><mrow><msub><mrow><mi>F</mi></mrow><mrow><mi>t</mi></mrow></msub></mrow><mrow><mo>(</mo><mrow><mi>y</mi></mrow><mo>)</mo></mrow></mrow><mo>)</mo></mrow><mo>,</mo><mspace width=\".35em\"/><msub><mrow><mi>u</mi></mrow><mrow><mi>k</mi></mrow></msub><mo>=</mo><msubsup><mrow><mi>r</mi></mrow><mrow><mi>k</mi></mrow><mrow><mo>⊤</mo></mrow></msubsup><msub><mrow><mi>r</mi></mrow><mrow><msup><mrow><mi>k</mi></mrow><mrow><mo>⋆</mo></mrow></msup></mrow></msub></math></div>"
 ],
 [
  248,
  "body",
  "这里的 <math><msub><mrow><mi>F</mi></mrow><mrow><mi>t</mi></mrow></msub></math> 没有波浪号。模型正在比较同一幅目标图里的两个区域，用回了原始的归一化特征。这是公式（5）后面那段说明在算法里真正发挥作用的地方。"
 ],
 [
  249,
  "Heading2",
  "第三个因子的写法留出了扩展空间"
 ],
 [
  250,
  "Formula",
  "<div><math><msub><mrow><mi>a</mi></mrow><mrow><mi>k</mi></mrow></msub><mo>=</mo><mfrac><mrow><mrow><mo>|</mo><mrow><msub><mrow><mi>C</mi></mrow><mrow><mi>k</mi></mrow></msub><mo>∩</mo><msub><mrow><mi>M</mi></mrow><mrow><mi>c</mi></mrow></msub></mrow><mo>|</mo></mrow></mrow><mrow><mrow><mo>|</mo><mrow><msub><mrow><mi>C</mi></mrow><mrow><mi>k</mi></mrow></msub></mrow><mo>|</mo></mrow></mrow></mfrac></math></div>"
 ],
 [
  251,
  "body",
  "这里的分母是区域所含图块数。它回答的是“这个区域已有多大比例获得了候选支持”。算法随后单独把种子区域的覆盖值设为一。"
 ],
 [
  252,
  "body",
  "如果完全没有候选覆盖，普通区域的 <math><msub><mrow><mi>a</mi></mrow><mrow><mi>k</mi></mrow></msub></math> 为零。只要 <math><mi>ϵ</mi><mo>&gt;</mo><mn>0</mn></math> 且前两项为正，它仍可能得到正分。能否进入最终掩码，还要看归一化后的分数与阈值。"
 ],
 [
  253,
  "body",
  "试着把三项改成相加。即使前景对比这一项为零，另外两项仍可能给出很高的总分。这样一改，三个名词短语都可以原样保留，模型接受一个区域的条件却变了。"
 ],
 [
  254,
  "body",
  "我认为这是全文最有意思的一处不对称。<strong>作者信任候选区域，却没有把候选覆盖当成补全目标的必备条件。</strong> 这正是 <em>reliable yet sparse</em> 三个词在公式里留下的痕迹。"
 ],
 [
  255,
  "Heading2",
  "给公式（12）代入四组数"
 ],
 [
  256,
  "Sourceline",
  "演算示例　下表取 ε = 0.05，方便计算，不代表论文的实验参数"
 ],
 [
  257,
  "body",
  "假设有四个普通区域，分别对应已经找到的目标部分、尚未被候选覆盖的区域、容易误检的背景，以及与种子外观不一致的区域。先对照甲和乙，再看丙和丁各自为什么得零分。"
 ],
 [
  258,
  "table",
  [
   [
    "区域示意",
    "对比",
    "亲和度",
    "覆盖率",
    "原得分",
    "去掉 ε"
   ],
   [
    "甲　有候选支持",
    "0.80",
    "0.75",
    "0.50",
    "0.330",
    "0.300"
   ],
   [
    "乙　还未覆盖",
    "0.80",
    "0.75",
    "0",
    "0.030",
    "0"
   ],
   [
    "丙　对比为负",
    "−0.20",
    "0.90",
    "0.80",
    "0",
    "0"
   ],
   [
    "丁　亲和度为负",
    "0.75",
    "−0.10",
    "0.80",
    "0",
    "0"
   ]
  ]
 ],
 [
  259,
  "body",
  "我最关心乙。它和甲的前两个条件完全一样，只是没有进入候选区域。如果去掉 <math><mi>ϵ</mi></math>，它的原始得分就会变成零。这能解释为什么作者在讲“扩展”时留下这个小量，也解释了它为什么无法挽救丙和丁。"
 ],
 [
  260,
  "Heading2",
  "正分和最终保留之间还有一步"
 ],
 [
  261,
  "Formula",
  "<div><math><msub><mrow><mi>z</mi></mrow><mrow><mi>k</mi></mrow></msub><mo>=</mo><mfrac><mrow><msub><mrow><mi>s</mi></mrow><mrow><mi>k</mi></mrow></msub></mrow><mrow><munder><mrow><mi mathvariant=\"normal\">max</mi></mrow><mrow><mi>j</mi></mrow></munder><msub><mrow><mi>s</mi></mrow><mrow><mi>j</mi></mrow></msub><mo>+</mo><mi>δ</mi></mrow></mfrac><mo>,</mo><mspace width=\".35em\"/><msub><mrow><mi>z</mi></mrow><mrow><msup><mrow><mi>k</mi></mrow><mrow><mo>⋆</mo></mrow></msup></mrow></msub><mo>←</mo><mn>1</mn></math></div>"
 ],
 [
  262,
  "Formula",
  "<div><math><msub><mrow><mi>M</mi></mrow><mrow><mi>t</mi></mrow></msub><mrow><mo>(</mo><mrow><mi>y</mi></mrow><mo>)</mo></mrow><mo>=</mo><mn>1</mn><mrow><mo>[</mo><mrow><msub><mrow><mi>z</mi></mrow><mrow><mi>c</mi><mrow><mo>(</mo><mrow><mi>y</mi></mrow><mo>)</mo></mrow></mrow></msub><mo>&gt;</mo><mi>θ</mi></mrow><mo>]</mo></mrow></math></div>"
 ],
 [
  263,
  "body",
  "<math><mi>c</mi><mrow><mo>(</mo><mrow><mi>y</mi></mrow><mo>)</mo></mrow></math> 表示位置 <math><mi>y</mi></math> 所在的区域。设全图最大得分为 0.60，分母里的 <math><mi>δ</mi></math> 很小。乙的归一化得分约为 0.05。若阈值取 0.10，它仍会被排除。<strong>给一个区域保留被选中的可能，与保证它被选中，是两个不同的判断。</strong>"
 ],
 [
  264,
  "body",
  "两个小量也容易被混淆。<math><mi>ϵ</mi></math> 出现在分子中的覆盖项，改变无覆盖区域的得分。<math><mi>δ</mi></math> 加在归一化分母里，用于避免除以零。两者出现在不同位置，承担的职责也不同。"
 ],
 [
  265,
  "body",
  "种子需要单独看。算法通常在候选覆盖率大于零的区域里选取 <math><msub><mrow><mi>g</mi></mrow><mrow><mi>k</mi></mrow></msub></math> 最大者作为种子。若候选集合为空，搜索范围就扩大到全图。算法随后把种子的归一化分数置为一。因此只要阈值小于一，种子就会保留。公式（12）本身不能说明模型具备拒绝无目标图像的能力。"
 ],
 [
  266,
  "Heading1",
  "九、实验部分的分寸，体现在几个限定词里"
 ],
 [
  267,
  "body",
  "表 1 按训练方式及是否使用带标注的参考图将方法分成三组。表注专门说明，排名仅限于使用带标注参考图的免训练方法。正文也写了 <em>Within this comparison group</em>。"
 ],
 [
  268,
  "body",
  "这几个词提醒读者，比较时要留意每组方法能够利用哪些标注资源。"
 ],
 [
  269,
  "body",
  "分析参考图数量时，作者同样注意区分了观察和解释。"
 ],
 [
  270,
  "Paperexcerpt",
  "<em>The best average performance is achieved at K = 5, after which the gains saturate or slightly decrease, possibly due to redundant or less relevant references.</em>"
 ],
 [
  271,
  "body",
  "五张参考图获得最佳平均表现，继续增加数量后性能趋于饱和或略有下降。至于参考图是否过于冗余或相关性降低，作者用 <em>possibly due to</em> 表明这仍然是一种推测。"
 ],
 [
  272,
  "Heading1",
  "十、图 5 怎样回答第一页的问题"
 ],
 [
  273,
  "body",
  "图 1 图注里的 <em>what to match and what to suppress</em>，到了图 5 就可以直接看到了。"
 ],
 [
  274,
  "figure",
  "fig5"
 ],
 [
  275,
  "Caption",
  "Wang 等，CamoInC，第 7 页图 5。第四列显示前景与环境的对比响应。"
 ],
 [
  276,
  "body",
  "看最后一行。第二列中，前景相似度已经突出了鸟的主体，地面也存在明显响应。第三列单独展示环境相似度，鸟身呈深蓝色，周围地面呈现大片暖色。到了第四列，鸟和地面之间的对比更加明显。"
 ],
 [
  277,
  "body",
  "这张图展示了环境信息可能改变哪些区域的响应。旁边的表 4 则进一步检验这种变化能否改善分割表现。作者在消融分析中使用 <em>supports</em>，在解释可视化时使用 <em>illustrates</em>，两个动词恰好说明了各自的证据能回答什么问题。"
 ],
 [
  278,
  "Heading2",
  "读懂公式以后，再看一次表 2 到表 4"
 ],
 [
  279,
  "Sourceline",
  "原论文第 7 页　以下数值来自论文表格，增量按表中公布的三位小数计算"
 ],
 [
  280,
  "Heading2",
  "一个符号能在实验里找到怎样的对照"
 ],
 [
  281,
  "body",
  "我欣赏表 3 的地方，是它给了公式（3）里那个减号一个实际的比较对象。在五张参考图的设定下，按 DINO 全局相似度直接选择 Top-K，平均 S 指标为 0.882。换成 MMR 后是 0.886。两者差 0.004。把比较对象和幅度写出来，比笼统地称检索策略“有效”更有帮助。"
 ],
 [
  282,
  "body",
  "表 4 也可以顺着公式读。保留前景原型，分别改变环境原型的来源，能够把“环境究竟提供了什么”拆成两个更容易检查的问题。"
 ],
 [
  283,
  "table",
  [
   [
    "表 4 的配置",
    "平均 S ↑",
    "平均 MAE ↓",
    "对应的方法选择"
   ],
   [
    "B0　只用前景",
    "0.875",
    "0.032",
    "移除环境抑制"
   ],
   [
    "B1　加入局部环带",
    "0.884",
    "0.031",
    "采用公式（7）的信息"
   ],
   [
    "B2　加入困难背景",
    "0.883",
    "0.031",
    "采用公式（8）的信息"
   ],
   [
    "B3　融合两者",
    "0.886",
    "0.030",
    "公式（9）、（10）"
   ]
  ]
 ],
 [
  284,
  "body",
  "表里两种单独的环境描述都比只使用前景获得了更好的平均结果。融合后的 S 指标比单用环带高 0.002。这个差值值得如实报告，单凭这张表还不能判断它是否具有统计显著性。"
 ],
 [
  285,
  "Heading2",
  "为什么不能把同一组结果算成两份独立证据"
 ],
 [
  286,
  "body",
  "把表 2 的 A3 和 A4 分别对四个数据集等权平均，就能得到一个有意思的对应关系。以 S 指标为例，"
 ],
 [
  287,
  "Formula",
  "<div><math><msub><mrow><mover><mrow><mi>S</mi></mrow><mo stretchy=\"true\">¯</mo></mover></mrow><mrow><mi mathvariant=\"normal\">A</mi><mn>3</mn></mrow></msub><mo>=</mo><mfrac><mrow><mn>0.880</mn><mo>+</mo><mn>0.859</mn><mo>+</mo><mn>0.873</mn><mo>+</mo><mn>0.887</mn></mrow><mrow><mn>4</mn></mrow></mfrac><mo>=</mo><mn>0.87475</mn></math></div>"
 ],
 [
  288,
  "body",
  "保留三位小数是 0.875，同表 4 的 B0 一致。A4 的平均值是 0.886，与 B3 一致。两张表的起点和终点相互印证，表 4 真正多告诉我们的，是中间两行分别使用单一环境来源时发生了什么。"
 ],
 [
  289,
  "Heading2",
  "让结果段写出公式之间的分工"
 ],
 [
  290,
  "Sourceline",
  "原论文表 2　按作者逐项增加组件的顺序计算，相邻配置均使用四个数据集的等权平均"
 ],
 [
  291,
  "body",
  "在原文里，作者用 <em>all important</em> 概括这些组件的作用。这句话不难理解，但它把各步骤的差别省掉了。我想看看，如果保留这些差别，实验段能多说清楚什么。"
 ],
 [
  292,
  "table",
  [
   [
    "本步新增设计",
    "S 增幅",
    "加权 F 增幅",
    "E 增幅",
    "MAE 降幅"
   ],
   [
    "A1　MMR 检索",
    "0.0075",
    "0.0078",
    "0.0060",
    "0.0030"
   ],
   [
    "A2　双向定位",
    "0.0090",
    "0.0073",
    "0.0055",
    "0.0040"
   ],
   [
    "A3　区域聚合",
    "0.0160",
    "0.0268",
    "0.0100",
    "0.0065"
   ],
   [
    "A4　环境抑制",
    "0.0113",
    "0.0105",
    "0.0188",
    "0.0020"
   ]
  ]
 ],
 [
  293,
  "Booknote",
  "蓝底粗体标出各列最大的改善幅度。增幅和降幅根据原表数值计算，保留四位小数不代表测量精度提高。"
 ],
 [
  294,
  "body",
  "按照表中顺序，加入聚类时，加权 F 指标的平均增幅最大。加入环境抑制时，平均 E 指标的增幅最大。把这个观察写进结果段，英文可以很短。"
 ],
 [
  295,
  "Paperexcerpt",
  "<em>Under the progressive ablation protocol, adding cluster aggregation yielded the largest average gain in weighted F-measure (+0.027). Adding environment suppression produced the largest gain in mean E-measure (+0.019).</em>"
 ],
 [
  296,
  "Booknote",
  "上段为本文建议写法。原论文没有使用这两句英文。"
 ],
 [
  297,
  "body",
  "这里的 <em>under the progressive ablation protocol</em> 有必要保留。交换加入顺序，或者改变前面的组件，每一步的增幅都有可能变化。表 2 给出了这条实验路径上的差异，无法独立估计各组件间的全部交互。"
 ],
 [
  298,
  "Heading2",
  "哪些话还需要更多证据"
 ],
 [
  299,
  "body",
  "“区域聚合有助于恢复目标完整性，环境抑制有助于减少背景误检”与作者的设计和图示相符。若要进一步验证这两种作用，可以分别统计新补回了多少漏检前景、去掉了多少误检背景。单靠两个综合指标的变化，还不能把两种作用一一分开。"
 ],
 [
  300,
  "body",
  "我理解的学术分寸就在这里。<strong>公式可以告诉我们方法允许什么，实验可以告诉我们观察到了什么。让一句结论恰好落在证据能支持的范围内，本身就是写作能力。</strong>"
 ],
 [
  301,
  "Heading1",
  "十一、我怎样概括全文的英文风格"
 ],
 [
  302,
  "body",
  "<strong>核心概念稳定。</strong> 从标题到图 5，<em>foreground-environment contrast</em> 始终指向同一种关系。它在标题里标明研究主题，在引言中解释伪装为什么难以识别，在方法中被定义成可计算的量，最后又成为可以观察的图像。"
 ],
 [
  303,
  "body",
  "<strong>善于用动词解释方法。</strong> <em>Reveal</em>、<em>teach</em>、<em>match</em>、<em>suppress</em>、<em>vote</em> 和 <em>expand</em> 都能让读者想象模型在做什么。技术名词必不可少，这些动词则帮助读者理解它们之间的联系。"
 ],
 [
  304,
  "body",
  "<strong>善于组织语义上的对照。</strong> <em>Imitate</em> 和 <em>deviate</em> 描述伪装现象，<em>reliable</em> 和 <em>sparse</em> 说明候选定位的得失，<em>fragmented</em> 和 <em>coherent</em> 交代后续聚合希望解决的问题。这些词成对出现时，每一组都使推理向前推进了一步。"
 ],
 [
  305,
  "body",
  "<strong>措辞有分寸。</strong> 例如 <em>may struggle to generalize</em>、<em>often</em> 和 <em>possibly</em>，都提示读者作者对一个判断有多大把握。这种克制在实验分析中尤其重要。"
 ],
 [
  306,
  "Heading1",
  "十二、哪些地方还可以写得更好"
 ],
 [
  307,
  "body",
  "第一，标题略显拥挤。<em>Reference-Conditioned</em> 与 <em>Visual In-Context</em> 存在一定的语义重叠。如果更看重凝练性，我会考虑下面这个标题。"
 ],
 [
  308,
  "Paperexcerpt",
  "<strong>建议写法  </strong><em>CamoInC: Foreground-Environment Contrast for Training-Free In-Context Camouflaged Object Detection</em>"
 ],
 [
  309,
  "body",
  "第二，引言第二段同时承担了文献比较、提出研究空白、定义任务、介绍方法和概括结果等职责。可以依次拆成三段，分别解释通用分割在伪装场景中的困难、本文的研究条件，以及具体方法与主要发现。"
 ],
 [
  310,
  "body",
  "第三，<em>COD, however, requires explicit modeling of negative context</em> 中的 <em>requires</em> 略强。现有实验支持显式环境建模在本文框架中有效，尚不足以说明所有有效的 COD 方法都必须这样做。更准确的表达可以是下面两句。"
 ],
 [
  311,
  "Paperexcerpt",
  "<strong>建议写法  </strong><em>In camouflaged scenes, foreground matching can also activate visually similar background regions. This ambiguity motivates us to model negative context explicitly.</em>"
 ],
 [
  312,
  "body",
  "第四，实验段可以充分利用表 2 中的差异。表中四个数据集的平均 S 指标从 0.842 提升至 0.886，平均绝对误差从 0.045 降至 0.030。单看最后一步，四个数据集的平均 E 指标分别提高了 0.021、0.017、0.019 和 0.018。用具体幅度补充“各组件都重要”，读者就知道这里说的一致改善究竟有多大。"
 ],
 [
  313,
  "Heading1",
  "结尾还可以进一步呼应开篇"
 ],
 [
  314,
  "body",
  "第五，结论简洁、规范，最后一句再次强调了只用一个基础模型的研究条件。"
 ],
 [
  315,
  "Paperexcerpt",
  "<em>Results on four COD benchmarks demonstrate the effectiveness of visual in-context reasoning for training-free COD without additional foundation models.</em>"
 ],
 [
  316,
  "body",
  "我更希望读者在合上论文之前，再想一次参考示例究竟提供了什么。如果保留原始研究结果，结尾可以考虑这样写。"
 ],
 [
  317,
  "Paperexcerpt",
  "<strong>建议写法  </strong><em>These findings suggest that the value of visual demonstrations in camouflaged scenes extends beyond specifying object appearance to revealing the subtle differences that make a concealed object distinguishable from its surroundings.</em>"
 ],
 [
  318,
  "body",
  "视觉示例既能描述目标的外观，也能揭示它与周围环境之间的细微差异。这个结尾可以呼应摘要第一句中的 <em>subtle foreground-background discrepancies</em>。"
 ],
 [
  319,
  "Heading1",
  "十三、致谢里保留了作者个人的声音"
 ],
 [
  320,
  "body",
  "第八页的致谢中，有两个短语让我印象深刻。作者在感谢学术交流时用了 <em>cherishes the opportunity</em>，在感谢妻子的支持时用了 <em>unwavering support, patience, and encouragement</em>。"
 ],
 [
  321,
  "body",
  "我尤其喜欢 <em>cherishes</em>。这个词表达了作者对一次相遇和此后学术交流的珍惜。前七页里，动词大多用来定义任务、描述计算、解释证据。到了这里，作者可以直接表达人与人之间的感谢。这样的语气变化很自然。"
 ],
 [
  322,
  "Heading1",
  "十四、如果只选出五处值得反复阅读的英文"
 ],
 [
  323,
  "table",
  [
   [
    "原文中的表达",
    "我欣赏它的原因"
   ],
   [
    "how the object deviates from the environment it imitates",
    "用两个动词说明伪装如何成立，又可能怎样被识别"
   ],
   [
    "A camouflaged example therefore teaches …",
    "让参考图像成为主动提供知识的主体"
   ],
   [
    "what to match and what to suppress",
    "将复杂方法归纳成两个直观动作"
   ],
   [
    "We ask whether …",
    "让科学问题先于方法名称出现"
   ],
   [
    "reliable yet sparse localization cues",
    "同时交代前一步的价值和下一步的必要性"
   ]
  ]
 ],
 [
  324,
  "body",
  "做口头报告时，我会把第一处改写成一个问题，紧接着放上算法 1 第 7 行。"
 ],
 [
  325,
  "Paperexcerpt",
  "<strong>建议写法  </strong><em>How does a camouflaged object deviate from the environment it imitates?</em>"
 ],
 [
  326,
  "Formula",
  "<div><math><msub><mrow><mi>g</mi></mrow><mrow><mi>k</mi></mrow></msub><mo>=</mo><msubsup><mrow><mi>p</mi></mrow><mrow><mi>f</mi></mrow><mrow><mo>⊤</mo></mrow></msubsup><msub><mrow><mi>q</mi></mrow><mrow><mi>k</mi></mrow></msub><mo>−</mo><mi>λ</mi><msubsup><mrow><mi>p</mi></mrow><mrow><mi>e</mi></mrow><mrow><mo>⊤</mo></mrow></msubsup><msub><mrow><mi>q</mi></mrow><mrow><mi>k</mi></mrow></msub></math></div>"
 ],
 [
  327,
  "Heading1",
  "十五、对这篇论文写作的总体评价"
 ],
 [
  328,
  "body",
  "如果单独从学术写作的角度评价，我会给 CamoInC <strong>9.0 分，满分 10 分</strong>。以下是我个人的阅读评价，与会议评审分数无关。"
 ],
 [
  329,
  "table",
  [
   [
    "评价维度",
    "评分",
    "主要理由"
   ],
   [
    "标题设计",
    "8.5",
    "研究定位完整，前置修饰语略多"
   ],
   [
    "摘要结构",
    "9.3",
    "清楚区分了研究问题、具体方案和核心洞察"
   ],
   [
    "引言",
    "9.5",
    "从现象到问题的推导自然"
   ],
   [
    "科学问题凝练",
    "9.5",
    "抓住了目标模仿环境又偏离环境的关系"
   ],
   [
    "相关工作",
    "8.5",
    "组织清晰，个别比较还可以更准确"
   ],
   [
    "方法表达",
    "9.0",
    "每项设计都有具体的动机"
   ],
   [
    "数学公式可读性",
    "8.8",
    "主要变量与自然语言说明相互对应"
   ],
   [
    "实验分析",
    "8.2",
    "实验丰富，定量解读仍有提升空间"
   ],
   [
    "图文叙事",
    "9.3",
    "图 1 提出的问题在图 5 中获得直观解释"
   ],
   [
    "结论",
    "8.0",
    "可以进一步突出参考示例的双重价值"
   ],
   [
    "英文学术表达",
    "9.0",
    "措辞自然，动词使用准确"
   ],
   [
    "全文逻辑一致性",
    "9.5",
    "同一个科学问题贯穿全文"
   ]
  ]
 ],
 [
  330,
  "body",
  "回到开头，我最欣赏的依然是这篇论文的思想统一性。"
 ],
 [
  331,
  "body",
  "引言中，作者观察到，伪装目标与它所模仿的环境之间仍然存在细微差异。方法部分，作者借助标注将这两类视觉信息分别提取出来。实验部分，作者又通过消融与可视化，考察引入环境信息之后究竟发生了什么变化。"
 ],
 [
  332,
  "body",
  "读者可以从 <em>match</em> 和 <em>suppress</em> 找到两个内积，从 <em>reliable yet sparse</em> 找到覆盖项前面保留的正数，再从 <em>a camouflaged example</em> 找到一次按图平均和一次按图投票。公式中的细节让这些普通的英文词语有了精确含义。"
 ],
 [
  333,
  "body",
  "对我而言，这是 CamoInC 最值得学习的写作能力。即使暂时忘记检索策略、聚类阈值以及各项实验指标，读者仍然可以准确地复述这项研究最重要的认识。"
 ],
 [
  334,
  "body",
  "<strong>要发现一个善于隐藏自己的目标，理解它所模仿的环境，同样重要。</strong>"
 ],
 [
  335,
  "Heading2",
  "从摘要读到方法，哪些词已经有了数学含义？"
 ],
 [
  336,
  "body",
  "在读方法之前，摘要中的 <em>relevant yet diverse</em>、<em>match</em>、<em>suppress</em> 和 <em>coherent</em> 都很好理解。读完公式再回头看，我会给这些词各加一个问题。怎样判断？如果改变公式中的一处写法，原来的句子还能不能成立？"
 ],
 [
  337,
  "table",
  [
   [
    "从原文中读到的词",
    "对应的数学操作",
    "改变一个条件再读"
   ],
   [
    "relevant yet diverse",
    "公式（3）降低与已选图像重复的候选得分",
    "令 γ = 1，就只剩相关性排序"
   ],
   [
    "a camouflaged example",
    "公式（6）先按图平均，公式（11）每图投一票",
    "混合所有图块再求均值，目标面积会影响各图的权重"
   ],
   [
    "what to suppress",
    "算法 1 第 7、17 行减去加权环境相似度",
    "令 λ = 0，评分不再利用显式环境原型"
   ],
   [
    "reliable yet sparse",
    "公式（12）保留 ε 作为扩展先验",
    "去掉 ε，未被候选覆盖的普通区域原始得分为零"
   ],
   [
    "coherent object regions",
    "按聚类赋分，同一簇内共享分数",
    "特征一致不保证空间上处处连通"
   ]
  ]
 ],
 [
  338,
  "Heading2",
  "我所理解的公式之美"
 ],
 [
  339,
  "body",
  "如果只看形式，我最喜欢公式（7）和（8）的对称。两个式子几乎相同，只有求和范围改变，读者就能准确地看出“离目标近”和“长得像目标”之间的区别。"
 ],
 [
  340,
  "body",
  "我也喜欢两处关于“一半”的约定。参考图中，前景占比恰好一半的图块被归入背景。反向匹配时，四张图里恰好两张投了前景票，目标图块却能通过检查。前者决定哪些位置有资格代表前景，后者决定多少个示例的支持才足够。两个不等号各自回答了一个明确的问题。"
 ],
 [
  341,
  "body",
  "从数学含义上，我最喜欢算法 1 第 4 行与第 17 行对区域均值的不同处理。看似相近的两种对比得分之间，恰好相差一个均值向量的长度。它让我们在比较方向之外，还能看到一组特征是否彼此一致。"
 ],
 [
  342,
  "body",
  "从论文写作上，我最喜欢公式（12）的不对称。前两项允许直接把一个普通区域的得分降到零，第三项却为缺少候选覆盖的区域留了一点余地。前文只用了三个词，<em>reliable yet sparse</em>，就把这个选择的理由预先交代给了读者。"
 ],
 [
  343,
  "body",
  "<strong>读者可以从一句话推想公式应该怎样写，也能从公式反过来检查一句话说得是否准确。这是我读 CamoInC 时最欣赏的数学表达。</strong>"
 ],
 [
  344,
  "Heading1",
  "十六、为什么我认为 CamoInC 值得成为一篇 Oral 论文"
 ],
 [
  345,
  "body",
  "假如坐在台下的是一位从未研究过伪装目标检测的同行，听完这场报告，他会记住什么？又有什么理由相信这个想法值得继续研究？"
 ],
 [
  346,
  "body",
  "我无法从论文中得知 AAAI 程序委员会作出遴选决定的具体理由。以下是我读完这项工作以后，对它的学术价值和口头报告价值的判断。"
 ],
 [
  347,
  "Heading2",
  "16.1　一个具有辨识度的科学问题"
 ],
 [
  348,
  "body",
  "如果只用一句话介绍 CamoInC，写成“利用冻结的 DINOv3 特征和少量标注示例完成图像分割”，我很容易想到论文第三页讨论的 INSID3。这个概括交代了技术条件，却漏掉了我最想听作者解释的部分。"
 ],
 [
  349,
  "body",
  "<strong>圈出一只鸟，能不能同时告诉模型，它下一次可能把什么认成鸟？</strong>"
 ],
 [
  350,
  "body",
  "前面谈到，标注从训练时的损失函数进入了推理时的预测函数。这个变化说明模型在什么时候能够使用标注。CamoInC 又追问了一步。既然预测时可以看到人画的这条线，线的两侧各自提供了什么信息？"
 ],
 [
  351,
  "body",
  "这个问题可以沿着两个方向往下研究。保留同一张前景掩码，改变从线外选取背景的方式，结果会怎样？如果完全去掉显式的环境原型，模型又会损失什么？读到这里，我已经开始期待后面的消融实验了。"
 ],
 [
  352,
  "Heading2",
  "16.2　最容易认错的背景，为什么值得保留"
 ],
 [
  353,
  "body",
  "设想参考照片里有一片天空，也有几块颜色和羽毛相近的碎石。它们都在鸟的轮廓之外。如果只能从中挑出一小部分，教模型怎样辨认藏在地面上的另一只鸟，我会留下那些最像羽毛的碎石。"
 ],
 [
  354,
  "body",
  "这个选择有一点反直觉。在目标图上，碎石越像羽毛，越容易造成误检。在一张已经标好的参考图上，正因为人知道那几块碎石属于背景，它们才有机会告诉模型，哪些外观即使很像羽毛，也不足以证明那里有一只鸟。"
 ],
 [
  355,
  "body",
  "这也是我喜欢原文中 <em>confusing</em> 这个词的原因。它说明了作者从背景里挑选信息的标准。公式（8）之前，作者按图块与前景原型的相似度挑选困难背景。即使一块石头离鸟很远，只要它足够像羽毛，也可能入选。"
 ],
 [
  356,
  "body",
  "<strong>目标图中容易引起误判的相似性，在参考图中恰好能帮助模型避免这种误判。</strong>"
 ],
 [
  357,
  "Heading2",
  "16.3　只用一个冻结的模型，能让我们看清什么"
 ],
 [
  358,
  "body",
  "摘要里的 <em>DINOv3-only</em> 很容易被读成对系统规模的说明。我更感兴趣的是，当特征提取器始终保持不变，作者还能通过改变哪些条件来影响预测？"
 ],
 [
  359,
  "body",
  "论文表 3 把参考图的数量固定为五张。随机选择时，四个数据集的平均 S 指标为 0.846。按 DINO 全局相似度选取前五张，结果为 0.882。用 MMR 进一步减少示例之间的重复，结果为 0.886。"
 ],
 [
  360,
  "body",
  "从随机选择到按相似度检索，提高了 0.036。从相似度检索到 MMR，又提高了 0.004。如果只写“多样化检索取得最佳表现”，就会略去其中更大的一段差异。<strong>在这组比较中，先找到与当前图像相关的示例，带来的改善更大。</strong>"
 ],
 [
  361,
  "body",
  "这也是我理解的“简洁”。整套方法仍然需要检索、匹配和聚类，参考池也需要标注。仅凭模型数量，很难判断实际的运行成本。我欣赏的是，作者固定了编码器，因而有条件分别检验“选哪些示例”和“怎样用这些示例”对结果的影响。"
 ],
 [
  362,
  "Heading2",
  "16.4　一个减号写出了可以检验的判断"
 ],
 [
  363,
  "body",
  "我会给算法 1 第 7 行的两个内积各加一条注释，直接借用摘要中的两个动词。"
 ],
 [
  364,
  "Featureequation",
  "<div><math><msub><mrow><mi>g</mi></mrow><mrow><mi>k</mi></mrow></msub><mo>=</mo><munder><mrow><munder><mrow><msubsup><mrow><mi>p</mi></mrow><mrow><mi>f</mi></mrow><mrow><mo>⊤</mo></mrow></msubsup><msub><mrow><mi>q</mi></mrow><mrow><mi>k</mi></mrow></msub></mrow><mo stretchy=\"true\">⏟</mo></munder></mrow><mrow><mtext>what to match</mtext></mrow></munder><mo>−</mo><mi>λ</mi><munder><mrow><munder><mrow><msubsup><mrow><mi>p</mi></mrow><mrow><mi>e</mi></mrow><mrow><mo>⊤</mo></mrow></msubsup><msub><mrow><mi>q</mi></mrow><mrow><mi>k</mi></mrow></msub></mrow><mo stretchy=\"true\">⏟</mo></munder></mrow><mrow><mtext>what to suppress</mtext></mrow></munder></math></div>"
 ],
 [
  365,
  "body",
  "令 <math><mi>λ</mi><mo>=</mo><mn>0</mn></math>，就能得到只依据前景相似度选择种子的评分。"
 ],
 [
  366,
  "Formula",
  "<div><math><msub><mrow><mi>g</mi></mrow><mrow><mi>k</mi></mrow></msub><mrow><mo>(</mo><mrow><mn>0</mn></mrow><mo>)</mo></mrow><mo>=</mo><msubsup><mrow><mi>p</mi></mrow><mrow><mi>f</mi></mrow><mrow><mo>⊤</mo></mrow></msubsup><msub><mrow><mi>q</mi></mrow><mrow><mi>k</mi></mrow></msub></math></div>"
 ],
 [
  367,
  "body",
  "还可以换个角度问。假如两个原型恰好指向同一方向，保留环境项会改变选择吗？"
 ],
 [
  368,
  "Formula",
  "<div><math><msub><mrow><mi>p</mi></mrow><mrow><mi>e</mi></mrow></msub><mo>=</mo><msub><mrow><mi>p</mi></mrow><mrow><mi>f</mi></mrow></msub><mspace width=\".35em\"/><mo>⇒</mo><mspace width=\".35em\"/><msub><mrow><mi>g</mi></mrow><mrow><mi>k</mi></mrow></msub><mo>=</mo><mrow><mo>(</mo><mrow><mn>1</mn><mo>−</mo><mi>λ</mi></mrow><mo>)</mo></mrow><mspace width=\".35em\"/><msubsup><mrow><mi>p</mi></mrow><mrow><mi>f</mi></mrow><mrow><mo>⊤</mo></mrow></msubsup><msub><mrow><mi>q</mi></mrow><mrow><mi>k</mi></mrow></msub></math></div>"
 ],
 [
  369,
  "body",
  "当 <math><mn>0</mn><mo>≤</mo><mi>λ</mi><mo>&lt;</mo><mn>1</mn></math> 时，所有候选区域的分数都乘上了同一个正数。在候选集合固定的条件下，它们的排序完全不变。再看赏析配图二中的算例，原本领先的区域与环境更相似，因而被扣掉更多分数。当这个差额超过它原来的优势，两个区域才会交换名次。"
 ],
 [
  370,
  "Booknote",
  "上式是我根据算法 1 做的推导，只讨论种子评分的排序。两个原型相同是为说明问题而设的条件。"
 ],
 [
  371,
  "body",
  "一个写得清楚的公式，能让读者说出方法在什么条件下可能有效，也能让读者亲手构造一个它无法改变选择的例子。这是我认为这条公式特别适合在报告中展开讲的原因。"
 ],
 [
  372,
  "Heading2",
  "16.5　实验怎样回答听众接下来会问的问题"
 ],
 [
  373,
  "body",
  "要检验环境信息的作用，我会先看表 4 中的两行。在其余步骤保持不变时，单用前景原型的平均 S 指标是 0.875，加入融合环境原型后为 0.886。两者相差 0.011。"
 ],
 [
  374,
  "body",
  "这里有个容易忽略的细节。算法 1 在选择种子和扩展区域时都用到了环境原型。这个差值反映了两处一起使用环境信息的效果，单凭它还无法区分第 7 行和第 17 行各自贡献了多少。"
 ],
 [
  375,
  "body",
  "听众可能还会问，如果一个数据集改善得特别多，另外三个几乎没有变化，平均值也会提高。论文里的结果属于这种情况吗？"
 ],
 [
  376,
  "body",
  "<strong>把平均值拆开看。</strong> 表 2 最后两行提供了逐个数据集的结果。A3 已经做了双向定位和区域聚合，A4 在此基础上加入环境抑制。下面按数据集列出这一变化。"
 ],
 [
  377,
  "table",
  [
   [
    "数据集",
    "A3 的 S",
    "A4 的 S",
    "S 增幅",
    "MAE 降幅"
   ],
   [
    "CHAMELEON",
    "0.880",
    "0.897",
    "0.017",
    "0.002"
   ],
   [
    "CAMO",
    "0.859",
    "0.870",
    "0.011",
    "0.002"
   ],
   [
    "COD10K",
    "0.873",
    "0.881",
    "0.008",
    "0.003"
   ],
   [
    "NC4K",
    "0.887",
    "0.896",
    "0.009",
    "0.001"
   ]
  ]
 ],
 [
  378,
  "Booknote",
  "据原论文第 7 页表 2 计算。S 越高越好，MAE 越低越好。末两列的正数都表示改善。"
 ],
 [
  379,
  "body",
  "四个数据集上的变化方向一致。还可以临时把增幅最大的 CHAMELEON 拿掉，看看剩下三个数据集的 S 指标平均提高了多少。"
 ],
 [
  380,
  "Formula",
  "<div><math><mfrac><mrow><mn>0.011</mn><mo>+</mo><mn>0.008</mn><mo>+</mo><mn>0.009</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo>≈</mo><mn>0.0093</mn></math></div>"
 ],
 [
  381,
  "body",
  "这次复算说明，平均值的提高并不依赖 CHAMELEON 这一组。它也有明确的限度。四个数据集的平均表现都改善了，仍然可能有一部分图像分得更差。"
 ],
 [
  382,
  "body",
  "<strong>再换一个比较对象。</strong> 如果听众接着问，已经有了局部环带，为什么还要加入困难背景？这时就该用表 4 中 B1 和 B3 的差值。平均 S 指标从 0.884 到 0.886，相差 0.002。"
 ],
 [
  383,
  "body",
  "我愿意把两个数同时留在报告里。<strong>0.011 回答的是使用完整环境原型比只用前景好多少。0.002 回答的是已有局部环带后，再融合困难背景好多少。</strong> 如果用前一个数字说明融合策略的优势，就会高估这一步带来的改善。"
 ],
 [
  384,
  "body",
  "论文让读者有机会换一个比较对象，再估量一次作者的主张。这种可以追问、可以复核的余地，是我看重的实验写作能力。"
 ],
 [
  385,
  "Heading2",
  "16.6　为什么这项研究尤其适合口头报告"
 ],
 [
  386,
  "body",
  "在第十四节，我把引言中的一句话改写成了报告的开场问题。接下来，我会放大图 5 的最后一行，先展示左边两幅图。"
 ],
 [
  387,
  "figure",
  "fig5"
 ],
 [
  388,
  "Caption",
  "原论文图 5 末行。从左到右为目标图、前景相似度、环境相似度和前景与环境的对比响应。"
 ],
 [
  389,
  "body",
  "<strong>第二幅图里，连鸟嘴都已经找到了。还要第三幅图做什么？</strong>"
 ],
 [
  390,
  "body",
  "红色的鸟很醒目。把目光稍微往上移，鸟背上方的地面也有明显的响应。如果把相似度足够高的地方都收进来，模型应该在哪里停下？"
 ],
 [
  391,
  "body",
  "接下来展示第三幅图。鸟身变成了深蓝色，鸟背上方的地面却是一片暖色。在给出第四幅图之前，我会请听众先判断一下，若从前景响应中扣去一部分环境响应，刚才那片地面和鸟身，哪一处的响应会减弱得更多？"
 ],
 [
  392,
  "body",
  "这时再展示第四幅图。听众可以检查自己的判断。鸟背上方的响应弱了，鸟的轮廓仍然清楚。这里看到的是对比响应图。要知道最终分割是否更准确，还得回到刚才的消融实验。"
 ],
 [
  393,
  "body",
  "我喜欢这种讲法，因为听众在看到结果之前，就有机会作出一个可以核对的预测。<strong>一位从未接触过伪装目标检测的同行，也能参与这项研究最关键的一步推理。</strong>"
 ],
 [
  394,
  "body",
  "我还会在这里留一个问题给研究图像检索的同行。假如要找一只特定品种的鸟，检索结果中恰好有几只外观相近、品种却不同的鸟。知道它们为什么容易被认错，能不能帮助系统把真正的目标排到前面？这需要在新的任务里另做实验。"
 ],
 [
  395,
  "body",
  "回到这一节开头的两个问题。听众可以凭图 5 理解作者的判断，再用表 2 和表 4 检查这个判断在多大范围内得到了实验支持。至于值得记住的思想，我会用一句话概括。"
 ],
 [
  396,
  "body",
  "<strong>一张带标注的图像，既能告诉模型该找什么，也能提醒它警惕哪些相似之处。</strong>"
 ],
 [
  397,
  "body",
  "我认为 CamoInC 值得做口头报告，正是因为听众可以在现场检验这个想法，再把它带回自己的研究中。能把一项具体的发现讲到这一步，也就回到了我最后想谈的写作能力。"
 ],
 [
  398,
  "Heading1",
  "最后，我想谈谈这篇文章真正值得作者保留的写作能力"
 ],
 [
  399,
  "body",
  "我认为 CamoInC 有几项写作能力特别值得延续。"
 ],
 [
  400,
  "table",
  [
   [
    "写作能力",
    "CamoInC 中的体现"
   ],
   [
    "从现象中提炼科学问题",
    "从伪装与模仿的关系出发"
   ],
   [
    "重新定义已有研究资源",
    "将标注样本定义为推理时的视觉示例"
   ],
   [
    "提炼具有辨识度的核心概念",
    "Foreground-Environment Contrast"
   ],
   [
    "用简单语言表达复杂思想",
    "What to match and what to suppress"
   ],
   [
    "让方法之间具有因果联系",
    "Reliable yet sparse"
   ],
   [
    "让实验回答研究问题",
    "环境原型消融与对比热力图"
   ],
   [
    "保持研究边界的严谨性",
    "明确区分免训练和无标注"
   ],
   [
    "形成首尾呼应",
    "从细微差异到环境对比可视化"
   ]
  ]
 ],
 [
  401,
  "body",
  "我尤其希望作者能够保留 CamoInC 中这种从<strong>自然现象走向科学问题，再从科学问题走向技术方法</strong>的写作习惯。"
 ],
 [
  402,
  "body",
  "写下一篇方法时，作者还可以把最关键的公式单独拿出来，依次说明每个量依据哪条观察、改变哪个符号会得到什么对照，以及哪张实验表真正回答了这个问题。"
 ],
 [
  403,
  "body",
  "如果要我用一段话来评价这篇论文的写作，我会这样写。"
 ],
 [
  404,
  "Paperexcerpt",
  "CamoInC 最值得欣赏的地方，在于作者对伪装现象本身具有细致的观察，并且能够将这种观察转化为一个清晰、自然且可以验证的科学命题。文章以目标对环境的模仿为起点，以目标与环境之间的细微差异为研究对象，以参考示例中蕴含的双重视觉证据为解决思路。全文的语言、数学表达、方法设计及实验分析始终围绕这一命题展开。读者最终记住的，是一个关于视觉识别的重要认识——<strong>要发现一个善于隐藏自己的目标，理解它所模仿的环境，同样重要。</strong>"
 ],
 [
  405,
  "body",
  "这就是我认为 CamoInC 在学术写作上最有魅力的地方。"
 ]
]
