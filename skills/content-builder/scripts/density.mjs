#!/usr/bin/env node
/**
 * 计算页面的关键词密度，使用长尾感知公式：
 *
 *   density = (occurrences x keyword_length) / total_words
 *   occurrences = total_words x target_density / keyword_length
 *
 * keyword_length 中实词记 1、虚词（介词、冠词、连词）记 0.5，
 * 所以 "PDF to Word" 的长度是 2.5。
 *
 * 零依赖。用法：
 *
 *   node density.mjs --keyword "PDF to Word" --words 1000
 *   node density.mjs --keyword "horario de clases" --text body=page.html
 *   node density.mjs --keyword "class schedule" --text body=out.html --text faq=faq.txt --json
 *
 * --text 接受文件路径、"label=path"，或 "-" 表示从 stdin 读取。可重复：
 * 每个切片单独一行报告，并给出合计。
 *
 * 其他参数：
 *   --target 0.02            目标密度（默认 2%）
 *   --band 0.01,0.03         合理区间（默认 1%–3%）
 *   --lang en|es             虚词表预设（默认 en）
 *   --function-words "a,the" 覆盖预设词表
 *   --words 1000             跳过提取，直接使用该字数
 *   --min-sample 300         低于该字数时只有原始命中数有意义，
 *                            因此不给结论
 *   --json                   输出 JSON，供程序读取
 */

import fs from "node:fs";
import path from "node:path";

const FUNCTION_WORDS = {
  en: [
    // 冠词
    "a", "an", "the",
    // 连词
    "and", "or", "but", "nor", "so", "yet", "because", "if", "while",
    // 介词
    "of", "to", "in", "on", "at", "for", "with", "by", "from", "into",
    "over", "under", "about", "after", "before", "between", "during",
    "without", "against", "through", "per", "as",
  ],
  es: [
    // 冠词
    "el", "la", "los", "las", "un", "una", "unos", "unas",
    // 连词
    "y", "e", "o", "u", "pero", "sino", "aunque", "porque", "que", "si",
    // 介词
    "de", "del", "a", "al", "en", "con", "por", "para", "sin", "sobre",
    "entre", "desde", "hasta", "hacia", "según", "contra", "durante",
  ],
};

const parseArgs = (argv) => {
  const args = { text: [] };
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (!token.startsWith("--")) throw new Error(`未知参数：${token}`);
    const key = token.slice(2);
    if (key === "json") {
      args.json = true;
      continue;
    }
    const value = argv[i + 1];
    if (value === undefined || value.startsWith("--")) {
      throw new Error(`缺少 --${key} 的参数值`);
    }
    i += 1;
    if (key === "text") args.text.push(value);
    else args[key] = value;
  }
  return args;
};

const decodeEntities = (html) =>
  html
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/gi, "'")
    .replace(/&#x2F;/gi, "/")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)));

/** 去掉标记，只统计读者（和爬虫）能看到的文本。 */
const toVisibleText = (raw) => {
  let text = raw;
  if (/<html|<body|<div|<p\b|<section/i.test(text)) {
    text = text
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<[^>]+>/g, " ");
  }
  text = text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1");
  return decodeEntities(text).replace(/\s+/g, " ").trim();
};

const countWords = (text) => (text ? text.split(/\s+/).filter(Boolean).length : 0);

const keywordLength = (keyword, functionWords) =>
  keyword
    .trim()
    .split(/\s+/)
    .reduce(
      (total, word) =>
        total + (functionWords.has(word.toLowerCase()) ? 0.5 : 1),
      0,
    );

const countOccurrences = (text, keyword) => {
  const pattern = keyword
    .trim()
    .split(/\s+/)
    .map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("\\s+");
  const regex = new RegExp(`(?<![\\p{L}\\p{N}])${pattern}(?![\\p{L}\\p{N}])`, "giu");
  return (text.match(regex) ?? []).length;
};

const pct = (value) => `${(value * 100).toFixed(2)}%`;

const main = () => {
  const args = parseArgs(process.argv.slice(2));
  if (!args.keyword) throw new Error("--keyword 必填");

  const lang = args.lang ?? "en";
  const preset = FUNCTION_WORDS[lang];
  if (!preset) throw new Error(`未知的 --lang "${lang}"（已知：${Object.keys(FUNCTION_WORDS).join("、")}）`);
  const functionWords = new Set(
    args["function-words"]
      ? args["function-words"].split(",").map((w) => w.trim().toLowerCase()).filter(Boolean)
      : preset,
  );

  const target = args.target ? Number(args.target) : 0.02;
  const [bandLow, bandHigh] = args.band
    ? args.band.split(",").map(Number)
    : [0.01, 0.03];
  const minSample = args["min-sample"] ? Number(args["min-sample"]) : 300;
  const length = keywordLength(args.keyword, functionWords);

  const slices = [];
  if (args.text.length === 0) {
    if (!args.words) throw new Error("请传 --words N，或至少一个 --text");
    slices.push({ label: "整页", words: Number(args.words), occurrences: null });
  } else {
    for (const entry of args.text) {
      const [label, file] = entry.includes("=")
        ? [entry.slice(0, entry.indexOf("=")), entry.slice(entry.indexOf("=") + 1)]
        : [path.basename(entry), entry];
      const raw = file === "-" ? fs.readFileSync(0, "utf-8") : fs.readFileSync(file, "utf-8");
      const text = toVisibleText(raw);
      slices.push({
        label,
        words: countWords(text),
        occurrences: countOccurrences(text, args.keyword),
      });
    }
  }

  const suggest = (words) => Math.round((words * target) / length);
  const bounds = (words) => {
    const low = Math.max(1, Math.ceil((words * bandLow) / length));
    const high = Math.floor((words * bandHigh) / length);
    return [low, high];
  };

  // 短切片上的密度没有意义：26 个词里命中两次不能叫「19% 偏高」，
  // 那只是样本太小。低于阈值时按设计只报原始命中数、不给结论。
  const isSmallSample = (words) => words < minSample;

  const verdictFor = (words, occurrences) => {
    if (occurrences === null) return "n/a";
    if (isSmallSample(words)) return "small sample";
    const density = (occurrences * length) / words;
    if (density < bandLow) return "TOO LOW";
    if (density > bandHigh) return "TOO HIGH";
    return "ok";
  };

  const VERDICT_LABEL = {
    "n/a": "不适用",
    "small sample": "样本太小",
    "TOO LOW": "偏低",
    "TOO HIGH": "偏高",
    "ok": "正常",
  };

  const totalWords = slices.reduce((sum, slice) => sum + slice.words, 0);
  const hasOccurrences = slices.some((slice) => slice.occurrences !== null);
  const totalOccurrences = hasOccurrences
    ? slices.reduce((sum, slice) => sum + (slice.occurrences ?? 0), 0)
    : null;

  if (args.json) {
    process.stdout.write(
      `${JSON.stringify(
        {
          keyword: args.keyword,
          keywordLength: length,
          target,
          band: [bandLow, bandHigh],
          slices: slices.map((slice) => ({
            ...slice,
            density: slice.occurrences === null ? null : (slice.occurrences * length) / slice.words,
            size: isSmallSample(slice.words) ? "small" : "ok",
            suggestedOccurrences: isSmallSample(slice.words) ? null : suggest(slice.words),
            bounds: isSmallSample(slice.words) ? null : bounds(slice.words),
            verdict: verdictFor(slice.words, slice.occurrences),
          })),
          total: {
            words: totalWords,
            occurrences: totalOccurrences,
            density: totalOccurrences === null ? null : (totalOccurrences * length) / totalWords,
            size: isSmallSample(totalWords) ? "small" : "ok",
            suggestedOccurrences: isSmallSample(totalWords) ? null : suggest(totalWords),
            bounds: isSmallSample(totalWords) ? null : bounds(totalWords),
            verdict: verdictFor(totalWords, totalOccurrences),
          },
        },
        null,
        2,
      )}\n`,
    );
    return;
  }

  const displayWidth = (text) =>
    [...text].reduce((width, ch) => width + (ch.codePointAt(0) > 0x2e7f ? 2 : 1), 0);
  const padRight = (text, width) => text + " ".repeat(Math.max(0, width - displayWidth(text)));
  const padLeft = (text, width) => " ".repeat(Math.max(0, width - displayWidth(text))) + text;

  const lines = [
    `关键词："${args.keyword}"`,
    `长度：${length}（${args.keyword.trim().split(/\s+/).length} 个词，虚词按 0.5 计）`,
    `目标：${pct(target)}   区间：${pct(bandLow)}-${pct(bandHigh)}`,
    "",
    `${padRight("切片", 27)}${padLeft("字数", 6)}${padLeft("命中", 6)}${padLeft("密度", 9)}${padLeft("建议命中（区间）", 17)}  结论`,
  ];
  for (const slice of slices) {
    const small = isSmallSample(slice.words);
    const [low, high] = bounds(slice.words);
    lines.push(
      [
        padRight(`  ${slice.label}`, 27),
        padLeft(String(slice.words), 6),
        padLeft(String(slice.occurrences ?? "-"), 6),
        padLeft(slice.occurrences === null ? "-" : pct((slice.occurrences * length) / slice.words), 9),
        padLeft(small ? "样本太小" : `${suggest(slice.words)} (${low}-${high})`, 17),
        `  ${VERDICT_LABEL[verdictFor(slice.words, slice.occurrences)]}`,
      ].join(""),
    );
  }
  if (slices.length > 1) {
    const small = isSmallSample(totalWords);
    const [low, high] = bounds(totalWords);
    lines.push(
      [
        padRight("  合计", 27),
        padLeft(String(totalWords), 6),
        padLeft(String(totalOccurrences ?? "-"), 6),
        padLeft(totalOccurrences === null ? "-" : pct((totalOccurrences * length) / totalWords), 9),
        padLeft(small ? "样本太小" : `${suggest(totalWords)} (${low}-${high})`, 17),
        `  ${VERDICT_LABEL[verdictFor(totalWords, totalOccurrences)]}`,
      ].join(""),
    );
  }
  lines.push("", "以目标为中心；区间只是护栏，句子通顺优先。");
  process.stdout.write(`${lines.join("\n")}\n`);
};

try {
  main();
} catch (error) {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exit(1);
}
