/* 文象 AI 生成：内置规范文档与标准模板（与 write-then-publish-render Skill、futurism-fetcher 同源） */
window.WTP_AI_PRESETS = {
  "templates": {
    "xhs-cards": {
      "label": "小红书图文卡片",
      "mode": "cards",
      "file": "templates/xhs-cards.md",
      "refs": [
        "references/syntax.md",
        "references/cards-style.md"
      ],
      "body": "# 模板：小红书图文卡片（xhs-cards）\n\n## 输出契约\n\n- 输出纯 Markdown，第一行为 `# 主标题`（不超过 20 个汉字，能一眼看懂内容角度）。\n- 用 `## ` 划分每一张卡片，共 **6–9 页**；每页只承载一个信息单元。\n- 每页正文 60–120 字，最多 4 个短行或 3 条列表；不写长段落。\n- 关键判断用 `**加粗**`，金句或提醒用 `> 引用`，重要步骤用 `- ` 列表。\n- 倒数第 2 页给可执行清单，最后 1 页做一句话总结 + 明确动作。\n- 不写「震惊」「全网首发」「彻底颠覆」「普通人必看」等夸张词。\n- 不输出分页说明或页面编号（如「第 1 页」）；分页由文象自动完成。\n\n## 骨架\n\n```markdown\n# <主标题：一句话说清收益或角度>\n\n## <开场：问题 / 场景 / 反常识结论>\n\n<2–3 句点明读者为什么需要看，避免铺垫>\n\n## <要点 1：最核心的一个判断>\n\n**<关键结论>**\n\n<1–2 句解释，配 1 条例子>\n\n## <要点 2>\n\n- <动作 1>\n- <动作 2>\n- <动作 3>\n\n## <要点 3>\n\n> <可截图传播的金句或提醒>\n\n<补充 1–2 句>\n\n## <实操清单>\n\n- [ ] <可执行步骤 1>\n- [ ] <可执行步骤 2>\n- [ ] <可执行步骤 3>\n\n## <结尾>\n\n<一句话总结 + 明确动作，如「收藏这张，照着做一遍」>\n```\n\n## 质量检查\n\n- 每页是否都能独立读懂？\n- 是否删掉了所有空泛形容词与重复表达？\n- 事实、数字、来源是否有依据？无依据则不写具体数字。\n"
    },
    "xhs-ai-radar": {
      "label": "AI 技术雷达",
      "mode": "cards",
      "file": "templates/xhs-ai-radar.md",
      "refs": [
        "references/syntax.md",
        "references/cards-style.md",
        "references/xhs_ai_tech_radar/niche_signal_radar.md",
        "references/xhs_ai_tech_radar/title_engine.md"
      ],
      "body": "# 模板：AI 技术雷达图文（xhs-ai-radar）\n\n本模板必须配合 `references/xhs_ai_tech_radar/` 全部四份规范使用：信源优先级、打分门槛、标题引擎与输出上限。\n\n## 输出契约\n\n- 仅推送经过一手信源验证、评分 ≥ 7/10 的信号；不足则输出「本期无值得推送的信号」与观察列表。\n- 严格遵循数量上限：P1 ≤ 3 条、P2 ≤ 5 条、P3 ≤ 3 条观察项。\n- 标题遵循 `title_engine.md`：角度一眼可见、事实诚实，禁用夸张词。\n- 每条信号必须包含：名称、一句话价值、使用场景、来源（一手链接或出处）。\n- 输出为可直接排版的图文卡片 Markdown，使用 `## ` 分卡，6–9 页。\n\n## 骨架\n\n```markdown\n# <雷达标题：如「本周 3 个值得盯的 AI 信号」>\n\n## <本期判断>\n\n<2 句说明筛选标准与本期主线，不堆新闻>\n\n## <P1 信号 1>\n\n**<项目 / 论文 / 产品名>**\n\n<它把什么变成了几分钟的事>\n\n- 场景：<具体使用场景>\n- 来源：<一手出处>\n\n## <P1 信号 2>\n\n<同上结构>\n\n## <P2 速览>\n\n- <名称>：<一句话价值>｜<来源>\n- <名称>：<一句话价值>｜<来源>\n\n## <为什么值得盯>\n\n> <对趋势的克制判断，不夸大>\n\n## <观察列表 P3>\n\n- <名称>：<待验证点>\n\n## <结尾>\n\n<一句话收束 + 行动建议>\n```\n\n## 质量检查\n\n- 是否至少覆盖 GitHub/项目源与博客/论文源各 1 条？\n- 是否每条都标注一手来源？只有二手来源时是否已标明验证缺口？\n- 是否存在纯论文罗列或模型发布流水账？（有则删除）\n"
    },
    "article-wechat": {
      "label": "公众号长文",
      "mode": "article",
      "file": "templates/article-wechat.md",
      "refs": [
        "references/syntax.md",
        "references/article-style.md"
      ],
      "body": "# 模板：公众号长文（article-wechat）\n\n## 输出契约\n\n- 输出纯 Markdown，结构完整，适合文象「长文」模式预览与导出长图。\n- `#` 主标题 1 个，`##` 章节 3–5 个，必要时用 `###` 拆分小节。\n- 开头先讲清楚「这篇文章解决什么问题」，不写空泛背景。\n- 每段只讲一件事，段落 2–4 句；用 `> 引用` 放关键判断、金句或提醒。\n- 结尾给出明确总结与一个可执行动作。\n- 不写免责套话、不堆砌列表、不杜撰数据与案例。\n\n## 骨架\n\n```markdown\n# <主标题>\n\n<开头：读者遇到的具体问题 + 本文给出的答案，3–5 句>\n\n## <第一部分：界定问题>\n\n<短段落展开，每段只讲一件事>\n\n## <第二部分：方法 / 拆解>\n\n### <步骤或维度 1>\n\n<说明 + 一个具体例子>\n\n### <步骤或维度 2>\n\n> <关键判断或经验提醒>\n\n## <第三部分：落地清单>\n\n- <可执行动作 1>\n- <可执行动作 2>\n- <可执行动作 3>\n\n## <结尾>\n\n<总结观点 + 明确下一步>\n```\n\n## 质量检查\n\n- 删掉每一段的第一句套话后，文章是否依然成立？\n- 每个论断是否有依据或示例支撑？\n- 能否顺畅转换为图文卡片而不丢核心论点？\n"
    },
    "thread-x": {
      "label": "X 长帖",
      "mode": "cards",
      "file": "templates/thread-x.md",
      "refs": [
        "references/syntax.md",
        "references/cards-style.md"
      ],
      "body": "# 模板：X 长帖 / 知识卡片（thread-x）\n\n## 输出契约\n\n- 输出纯 Markdown，用 `## ` 划分每条推文卡片，共 **5–8 页**。\n- 第一页给出钩子 + 承诺，最后一页给出收束 + 行动（关注 / 收藏 / 转发由读者自行决定，不硬吆喝）。\n- 每页 40–90 字，一句一个意思，允许用 `- ` 列出至多 3 条。\n- 观点克制、信息密度高，避免 emoji 堆砌与营销腔。\n\n## 骨架\n\n```markdown\n# <一句话钩子>\n\n## <1/开场>\n\n<反常识观察或具体结果，2 句>\n\n## <2/背景>\n\n<必要的最小上下文，1–2 句>\n\n## <3/要点一>\n\n**<核心判断>**\n\n<解释>\n\n## <4/要点二>\n\n- <要点>\n- <要点>\n\n## <5/要点三>\n\n> <可被引用的判断>\n\n## <6/收尾>\n\n<总结 + 一个可执行的下一步>\n```\n\n## 质量检查\n\n- 单页截图后是否仍可独立传播？\n- 是否去掉了所有没有信息量的过渡句？\n"
    },
    "futurism-news": {
      "label": "Futurism 中文新闻洗稿",
      "mode": "article",
      "file": "futurism-fetcher/SKILL.md Step 3 + templates/index.md",
      "refs": [
        "references/futurism_rewrite.md",
        "references/syntax.md",
        "references/article-style.md"
      ],
      "body": "# 中文标题\n\n> 一句话摘要，直接点出最核心且可核实的事实。\n\n## 自然语言小标题（不编号）\n\n用中文新闻语言重写……保留关键事实、数字、人物与因果，不直译，不编造，每段有信息量，禁止空话套话。\n\n## 另一个小标题\n\n正文……长短句结合，文末自然收束，不加标签、不加「本文编译自」。\n"
    }
  },
  "references": {
    "references/syntax.md": "# 文象 Markdown 与样式语法速查\n\n来源：`textual-evidence` 内置说明书与 `AGENTS.md`。\n\n## 块级语法\n\n| 写法 | 效果 |\n|---|---|\n| `# 标题` | 大标题（H1） |\n| `## 小标题` | 段落标题（H2），图文模式下是主要分页锚点 |\n| `### 小标题` | 三级标题（长文模式） |\n| `**重点文字**` | 加粗 |\n| `*斜体文字*` | 斜体 |\n| `> 引用内容` | 引用块 / 金句 |\n| `- 内容` | 列表 |\n| `| col1 | col2 |` | Markdown 表格 |\n| `[[image:img_xxxxx]]` | 图片占位（由文象编辑器插入后生成，不要凭空编造 ID） |\n\n## 行内颜色与背景色\n\n- `{{color:#2563eb|文字}}` — 指定字体颜色\n- `{{bg:#fff3a3|文字}}` — 指定文字背景色\n\n颜色与背景色在图文卡片和长文之间互通；仅在确有必要强调时使用，不要整段上色。\n\n## 空行与分页\n\n- 单次回车在图文卡片内为手动换行；**空白行会原样保留为卡片留白**。\n- 图文卡片按页面容量自动切割，尽量保持标题、引用、加粗、颜色、图片不被拆散。\n- 页面太满时优先精简文字，而不是缩小字号。\n- 编辑器中的「转图文 / 转长文」只切换排版输出方式，不重写内容。\n\n## 导出注意\n\n- 必须通过 HTTP 服务访问文象（如 `npm start` → `http://127.0.0.1:5173/`），`file://` 下 Canvas `toBlob()` 会抛 `SecurityError`。\n- 图文卡片宽度固定 864px，比例 3:4（1152）或 3:5（1440，默认）。\n",
    "references/cards-style.md": "# 图文卡片排版规范\n\n来源：`textual-evidence` 内置「图文卡片说明书」。\n\n## 适合内容\n\n小红书图文、X 长帖截图、知识卡片、长文拆条、带图片的教程内容。\n\n## 写作原则\n\n1. **一页一个信息单元**：用 `## ` 明确分卡，别把两个观点塞进一页。\n2. **短句优先**：每页 60–120 字，最多 4 个短行或 3 条列表。\n3. **留白是节奏**：想留几行空白，就在编辑框里空几行；不要靠堆字填满卡片。\n4. **重点可见**：关键结论用 `**加粗**`，金句或提醒用 `> 引用`，必要时用行内颜色/背景色。\n5. **图文互转友好**：生成的 Markdown 应能直接「转长文」而不丢失结构。\n\n## 图片规则\n\n- 图片通过文象编辑器插入，正文出现 `[[image:img_xxxxx]]` 占位行。\n- 占位行可移动到任意段落之间；在预览区点击图片可调整宽度与对齐。\n- 生成文本时**不要伪造图片 ID**；如需配图，在对应位置写 `<!-- 配图：描述 -->` 提示用户手动插入。\n\n## 分页自检\n\n- 任意一页是否都能单独截图读懂？\n- 标题与紧随其后的正文是否被拆开？\n- 是否存在「太满」的页面（>120 字）？优先删字，不缩字号。\n",
    "references/article-style.md": "# 长文排版规范\n\n来源：`textual-evidence` 内置「长文说明书」。\n\n## 适合内容\n\n公众号文章草稿、Markdown 长文、方法论文章、产品介绍、图文内容沉淀。\n\n## 推荐结构\n\n```\n# 主标题\n开头先讲清楚这篇文章解决什么问题。\n\n## 第一部分\n用短段落展开观点。每段尽量只讲一件事。\n\n> 关键判断、金句或提醒。\n\n## 第二部分\n中间可插入图片，辅助说明复杂内容。\n\n## 结尾\n总结，给读者一个明确动作。\n```\n\n## 写作原则\n\n- 段落 2–4 句，每段只讲一件事。\n- 用 `#` / `##` / `###` 建立清晰层级，避免超过 5 个一级章节。\n- 引用块用于关键判断，不用于普通补充信息。\n- 列表用于可执行步骤，不用于堆砌观点。\n- 长文没写完也能转图文；图文没排完也能转长文——转换只改变排版方式，不重写内容。\n",
    "references/xhs_ai_tech_radar/niche_signal_radar.md": "# Niche AI Signal Radar\n\nThis guide defines the daily high-signal radar. The goal is not to collect more AI news. The goal is to find a small number of early, useful, content-worthy signals before they become mainstream summaries.\n\n## Source Mix\n\nUse these source classes in this order:\n\n1. Independent and company blogs/RSS\n   - AI engineering blogs, research blogs, founder blogs, product changelogs, niche newsletters.\n   - Prefer first-party sources and posts with concrete demos, technical detail, benchmarks, or product changes.\n2. GitHub AI projects\n   - New or fast-growing AI/ML/LLM/agent/multimodal repos.\n   - Prefer projects with a clear demo, unusual workflow, strong README, recent commits, and creator discussion.\n3. ArXiv and research papers\n   - Focus on papers that can become a product, workflow, explainer, benchmark, or creator-friendly story.\n   - Do not push pure paper lists. Extract the practical content angle.\n4. Builder and creator signals\n   - X posts, podcasts, YouTube, Hacker News, Show HN, Product Hunt.\n   - Use these mainly as second-order validation, not as the only source.\n5. Mainstream news\n   - Use only when it changes distribution, regulation, funding, platform access, model availability, or user behavior.\n\n## Default Queries\n\nRotate these themes instead of searching generic \"AI news\":\n\n- AI agents that changed a real workflow\n- AI coding tools with a demo or repo\n- multimodal AI products and hardware\n- robotics, embodied AI, and edge devices\n- open-source models and inference tools\n- creator tools for video, images, audio, and design\n- AI search, browser agents, and personal knowledge workflows\n- evaluation, benchmarks, reliability, security, prompt injection\n- papers with direct product implications\n\n## Scoring\n\nScore every candidate on a 10-point scale:\n\n- Novelty: 0-2\n- Practical usefulness: 0-2\n- Source quality: 0-2\n- Content potential for Xiaohongshu: 0-2\n- Risk-adjusted clarity: 0-2\n\nExclude anything below 7. Only include P3 if it is a watchlist item, not a push-worthy item.\n\nPriority:\n\n- P1: worth making content within 24 hours\n- P2: worth saving or tracking\n- P3: watch only, no push unless it develops\n\n## Output Rules\n\nKeep the digest short. The user should be able to scan it in under two minutes.\n\n### Two-layer output (avoid over-centralizing judgment)\n\nThe radar has two layers so the user can apply their own filter:\n\n- **Layer A — Included signals (>= 7.0/10)**: what the radar formally includes.\n  - P1/P2/P3 caps still apply.\n- **Layer B — Candidate pool (6.0–6.9/10)**: not included, but kept for user review.\n  - Cap: **max 10** items.\n  - Provide original links + score breakdown + 1-line why it missed 7.\n  - Do not “package” these into strong claims.\n\nDo not list anything below 6.0 unless explicitly requested.\n\nFor each included item:\n\n- Priority: P1/P2/P3\n- Signal type: blog/RSS, GitHub, paper, builder, product, funding, controversy, hardware, robotics\n- Propagation test title: a short Chinese hook for screening only\n- Core fact: one factual sentence\n- Original source link\n- Why it matters\n- Visual/material angle\n- Risk or verification gap\n- Score\n\n### Score transparency\n\nAlways provide the score breakdown using the same 5 dimensions (0–2 each):\n\n- Novelty (0–2)\n- Practical usefulness (0–2)\n- Source quality (0–2)\n- Xiaohongshu content potential (0–2)\n- Risk-adjusted clarity (0–2)\n\nDo not generate a full publishing title set unless the user later selects an item.\n\n## Persistence\n\nSave the digest using Asia/Shanghai date:\n\n- Markdown file under `outputs/niche_signal_radar/YYYY-MM-DD/YYYY-MM-DD_小众AI信号雷达.md`\n- If Obsidian is writable, also save to `/Users/iamcora/Documents/Obsidian Vault/资讯雷达/AI科技/YYYY-MM-DD/`\n- If IMA is reachable, push the same digest into the `AI资讯` folder or knowledge base.\n\nIf Obsidian or IMA fails, keep the local output and report the failure briefly.\n",
    "references/xhs_ai_tech_radar/title_engine.md": "# Propagation Test Title Engine\n\nThese titles are for radar screening only. They are not final publishing titles.\n\nGood radar titles should make the content angle obvious in one glance:\n\n- \"这个开源项目，把 XX 变成了 5 分钟的事\"\n- \"一个小团队做了个很反常识的 AI 工具\"\n- \"这篇论文不是刷榜，它可能会改变 XX 工作流\"\n- \"别只看大模型发布，这个底层工具更值得盯\"\n- \"这个 AI 产品的价值不在功能，在使用场景\"\n\nAvoid:\n\n- \"震惊\"\n- \"全网首发\"\n- \"彻底颠覆\"\n- \"普通人必看\"\n- \"AI 又杀疯了\"\n\nThe hook can be sharp, but the core fact must stay honest.\n",
    "references/futurism_rewrite.md": "# futurism-fetcher 默认 Skill 的洗稿要求（源自 SKILL.md Step 3 与 templates/index.md）\n\n## 语言与事实\n- 用中文新闻语言重写英文原文，保留关键事实、数字、人物、因果，不直译；篇幅随内容，不卡字数，每段有信息量，禁止空话套话。\n- 事实、数字、来源必须有依据；原文没有的内容不要编造。预告式帖子、正文只有一句话的，如实写「作者只挂了图/预告」，别硬编。\n- 原文站点作者简介、广告段、站内推荐、\"The post ... appeared first on ...\" 等脚手架一律丢弃。\n- 中文正文别逐词分词：词与词之间不加空格，只在 Latin/数字与中文之间按自然习惯留一个；「中文 + 空格 + 中文」应为 0。\n- 敏感题材（政治人物/丑闻/间谍/暴力）用中性概括的新闻语言、只留事实骨架，不复述露骨/色情/仇恨细节或英文原文段落；引语里的歧视词用中性描述代替，不留原词。\n\n## 结构与格式\n- 开头 `# 中文标题`，紧接着 `> 一句话摘要`（直接点出最核心且可核实的事实）。\n- `## 二级小标题`：自然语言或设问句，不编号；正文纯 Markdown，长短句结合。\n- 文末有画面感收束，不加标签、不加「本文编译自」、不加图注。\n- 若输出面向 Obsidian 笔记，封面行 `![封面图](./cover.jpg)` 固定在摘要引用框之后、第一个小标题之前；若输出面向文象编辑器则省略封面行。\n- 标题只保留中文、英文字母、数字和空格；避免 `.`、`-`、`/`、`%`、全角逗号「、」和弯引号，防止文件路径被 slug 破坏；范围写成「300 到 400」，70% 写成「70 成」，C++ 写成「C 语言」。\n"
  }
};
