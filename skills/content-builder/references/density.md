# 密度

## 公式

```
density     = (occurrences x keyword_length) / total_words
occurrences = total_words x target_density / keyword_length
```

- `keyword_length` 的算法是**实词记 1、虚词记 0.5**。
  `PDF to Word` → 1 + 0.5 + 1 = **2.5**。`horario de clases` → 1 + 0.5 + 1 = **2.5**。
- `target_density` 默认 **2%**；**1%–3%** 是合理区间。
- 虚词 = 介词、冠词、连词——不承载话题的词。`de`、`to`、`a`、`the`、`and`、`y`、`o`。词表按语言分开，放在脚本里（可覆盖）。

以 1,000 字为例：

| 关键词 | 长度 | 2% 时的出现次数 |
|---|---|---|
| `schedules` | 1 | 20 |
| `class schedule` | 2 | 10 |
| `PDF to Word` | 2.5 | 8 |
| `horario de clases` | 2.5 | 8 |

为什么不用简单的「出现次数 / 字数」公式？它会惩罚长尾关键词。`PDF to Word` 若按 1 个单位、2% 来算，1,000 字里就得出现 20 次整条短语，读起来像垃圾信息，自然写作根本做不到。按长度加权，才能让多词关键词和单词关键词可以相互比较。

## 数字是目标，不是牢笼

这个区间是为了抓住两种失败——读者看不出页面在讲这个关键词，以及页面读起来像节拍器写的。它不是用来刷的分数。**句子通顺优先。** 如果自然的句子就需要这个短语，而你已经在区间上限，那就保留这句话，去别处删掉一处更弱的提及。

## 什么算「页面」的内容

分母是**读者和爬虫实际拿到的可见正文**：H1、导语、小节标题、段落、列表项、FAQ、HowTo。

- 排除 meta 字段（title 标签、meta description）——它们不是页面正文。
- 如果站点做了预渲染，排除只在客户端水合后才渲染的字段：预渲染输出里没有的，就是第一次抓取看不到的。去查构建产物，别凭假设。
- **页面级数字**排除导航、页脚和模板化套话，但要知道它们的存在：整篇文档计数和纯正文计数会不一样。明确你报的是哪个数，并在各页面之间保持一致。

## 切片：小样本陷阱

至少报两个切片——正文，以及问答块——再加上整页。但**约 300 字以下的切片撑不起密度结论**：40 字里出现 1 次就是「6%」，毫无意义。小切片就看**出现次数**（关键词到底在不在、分布开没有），每千字折算那套跳过。脚本用 `--min-sample` 强制这一点。

## 数字替代不了的防堆砌检查

- 不是每个小标题都要有关键词。在 H1 和少数几个小节标题里命中即可；硬塞进所有标题是最常见的破绽。
- 任何一节都不该饱和。如果一半的提及都挤在一节里，就重新分配。
- 变体很重要。精确短语出现 8 次的话，相关的自然说法（"el horario"、"tu semana"、"las clases"）至少也该出现这么多次。这条靠读，不靠脚本检查。
- 把页面读出声。如果一句话只为塞关键词存在，就删掉这句。

## 运行脚本

```bash
# budget before writing
node scripts/density.mjs --keyword "PDF to Word" --words 1000
node scripts/density.mjs --keyword "horario de clases" --lang es --words 1000

# acceptance after drafting (slices, HTML or markdown or plain text)
node scripts/density.mjs --keyword "horario de clases" --lang es \
  --text "page=dist/es/templates/example-page.html"
node scripts/density.mjs --keyword "horario de clases" --lang es \
  --text "body=body.txt" --text "faq=faq.txt" --json
```

输出：字数、命中数、密度、建议命中数及其区间，以及结论。`--min-sample N`（默认 300）调高或调低小样本阈值；`--function-words "a,the"` 替换该语言的预设词表；`--lang` 目前内置 `en` 和 `es`（加新语言就加一份词表，别跟预设较劲）。

请用户确认时，原样报出数字。「密度看着还行」不算报告；`987 words, 9 hits, 2.29%, band 4–12` 才算。
