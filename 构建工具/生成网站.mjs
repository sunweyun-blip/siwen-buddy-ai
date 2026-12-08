#!/usr/bin/env node
/**
 * 斯文Buddy · AI 伴学 —— 生成单页网站 (Node.js 零依赖版)
 * 读取「知识库」里的 _课程结构.json（12 大主课模块）与 _专栏结构.json（独立实战专栏），生成 斯文Buddy AI伴学.html
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const HERE = path.dirname(__filename);
const ROOT = path.dirname(HERE);
const KB_DIR = path.join(ROOT, "知识库");
const TPL_PATH = path.join(HERE, "template.html");
const OUT_PATH = path.join(ROOT, "斯文Buddy AI伴学.html");

function parseMd(filePath) {
  const raw = fs.readFileSync(filePath, "utf-8");
  const meta = {};
  let body = raw;
  const m = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n?/);
  if (m) {
    for (const line of m[1].split(/\r?\n/)) {
      const idx = line.indexOf(":");
      if (idx !== -1) {
        meta[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
      }
    }
    body = raw.slice(m[0].length);
  }
  return { meta, body: body.trim() };
}

function orderKey(meta, rel) {
  const o = meta["顺序"] || "";
  const nums = (o.match(/\d+/g) || []).map(Number);
  if (nums.length >= 3) return nums.slice(0, 3);
  const rnums = (rel.match(/\d+/g) || []).map(Number);
  while (rnums.length < 3) rnums.push(0);
  return rnums.slice(0, 3);
}

function walkMd(dir, list = [], skipUnderscore = true) {
  if (!fs.existsSync(dir)) return list;
  const entries = fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name, "zh-CN"));
  for (const ent of entries) {
    if (ent.name.startsWith(".")) continue;
    if (skipUnderscore && ent.name.startsWith("_")) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walkMd(full, list, skipUnderscore);
    else if (ent.isFile() && ent.name.endsWith(".md")) list.push(full);
  }
  return list;
}

function loadLessonsFromDir(baseDir, skipUnderscore = true) {
  const mdFiles = walkMd(baseDir, [], skipUnderscore);
  const list = [];
  for (const fp of mdFiles) {
    const { meta, body } = parseMd(fp);
    if (!meta["标题"]) continue;
    const title = meta["标题"];
    const cleanBody = body.replace(new RegExp("^\\s{0,3}#\\s+" + title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*\\r?\\n"), "").trim();
    const rel = path.relative(baseDir, fp);
    list.push({
      title,
      desc: meta["摘要"] || "",
      meta,
      md: cleanBody,
      words: cleanBody.replace(/\s+/g, "").length,
      navTitle: meta["导航标题"] || "",
      _k: orderKey(meta, rel),
    });
  }
  list.sort((a, b) => a._k[0] - b._k[0] || a._k[1] - b._k[1] || a._k[2] - b._k[2]);
  return list;
}

function main() {
  const structPath = path.join(KB_DIR, "_课程结构.json");
  const struct = fs.existsSync(structPath) ? JSON.parse(fs.readFileSync(structPath, "utf-8")) : [];
  const colStructPath = path.join(KB_DIR, "_专栏结构.json");
  const colStruct = fs.existsSync(colStructPath) ? JSON.parse(fs.readFileSync(colStructPath, "utf-8")) : [];

  // 1. Load 12 Main Modules lessons (indices 0 .. mainTotal-1)
  const mainLessons = loadLessonsFromDir(KB_DIR, true);
  const lessons = [...mainLessons];
  lessons.forEach((l, idx) => { l.i = idx; l.col = ""; });

  const parts = struct.map(s => ({
    n: s["序"],
    name: s["模块"],
    kicker: s["小标题"] || "",
    desc: s["简介"] || "",
    color: s["配色"] || "#7c5dfa",
    status: s["状态"] || "ready",
    lessons: [],
    topics: [],
    plannedTopics: (s["规划主题"] || []).map(pt => ({
      name: pt["名称"],
      lessons: pt["课节"] || []
    })),
    plannedCount: (s["规划主题"] || []).reduce((acc, pt) => acc + (pt["课节"] || []).length, 0)
  }));

  for (const l of mainLessons) {
    const pn = parseInt(l.meta["模块序号"] || "1", 10);
    let p = parts.find(x => x.n === pn);
    if (!p) {
      p = { n: pn, name: l.meta["模块"] || "", kicker: "", desc: "", color: "#7c5dfa", status: "ready", lessons: [], topics: [], plannedTopics: [], plannedCount: 0 };
      parts.push(p);
    }
    p.status = "ready";
    l.part = p.name;
    l.pn = pn;
    l.topic = l.meta["主题"] || "";
    l.tag = l.meta["标签"] || "正课";
    p.lessons.push(l.i);

    let t = p.topics.find(x => x.name === l.topic);
    if (!t) {
      t = { n: p.topics.length + 1, name: l.topic, lessons: [] };
      p.topics.push(t);
    }
    t.lessons.push(l.i);
    l.oi = p.lessons.length;
  }

  parts.sort((a, b) => a.n - b.n);

  // 2. Load Standalone Columns (appended after main lessons so localStorage indices 0..135 never shift!)
  // 学员包里故意不带未开放专栏的原稿。目录缺失时如果继续生成，会把网页里已有的专栏目录覆盖掉。
  for (const cs of colStruct) {
    const colDir = path.join(KB_DIR, cs["目录"]);
    if (!fs.existsSync(colDir)) {
      console.error(`缺少专栏目录：知识库/${cs["目录"]}`);
      console.error("已停止，没有改动现有的「斯文Buddy AI伴学.html」。");
      console.error("学员直接打开现成网页即可。若确定去掉该专栏，请先从「知识库/_专栏结构.json」删除对应项，再重新运行。");
      process.exit(1);
    }
  }

  const columns = [];
  for (const cs of colStruct) {
    const colDir = path.join(KB_DIR, cs["目录"]);
    const colList = loadLessonsFromDir(colDir, false);
    const colObj = {
      id: cs["id"],
      name: cs["名称"],
      shortName: cs["短名"] || cs["名称"],
      kicker: cs["小标题"] || "独立专栏",
      desc: cs["简介"] || "",
      color: cs["配色"] || "#d97706",
      status: colList.length > 0 ? "ready" : (cs["状态"] || "planned"),
      locked: cs["正文开放"] === false,
      lessons: [],
      topics: []
    };
    for (const l of colList) {
      l.i = lessons.length;
      l.col = colObj.id;
      l.part = "💼 " + colObj.shortName;
      l.pn = 0;
      l.topic = l.meta["主题"] || "";
      l.tag = l.meta["标签"] || "商业实战";
      lessons.push(l);
      colObj.lessons.push(l.i);

      let t = colObj.topics.find(x => x.name === l.topic);
      if (!t) {
        t = { n: colObj.topics.length + 1, name: l.topic, lessons: [] };
        colObj.topics.push(t);
      }
      t.lessons.push(l.i);
      l.oi = colObj.lessons.length;
    }
    columns.push(colObj);
  }

  // 3. Resolve [[课节标题]] internal wiki-links across all lessons
  const title2idx = {};
  for (const l of lessons) title2idx[l.title] = l.i;
  for (const l of lessons) {
    l.md = l.md.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, target, alias) => {
      const idx = title2idx[target.trim()];
      const label = (alias || target).trim();
      return idx != null ? `[${label}](#/l/${idx})` : label;
    });
  }

  // 正文未开放的专栏：标题和一句话简介留在目录里，正文不写进网站，避免查看源代码就能读到
  for (const c of columns) {
    if (!c.locked) continue;
    for (const i of c.lessons) {
      lessons[i].locked = true;
      lessons[i].md = "";
      lessons[i].words = 0;
    }
  }

  const plannedTotal = parts.reduce(
    (acc, p) => acc + (p.status === "ready" ? p.lessons.length : p.plannedCount),
    0
  );
  const colTotal = columns.reduce((acc, c) => acc + c.lessons.length, 0);

  const data = {
    total: mainLessons.length,
    plannedTotal,
    colTotal,
    allTotal: lessons.length,
    partCount: parts.length,
    words: (lessons.reduce((acc, l) => acc + (l.locked ? 0 : l.words), 0) / 10000).toFixed(1),
    parts,
    columns,
    lessons: lessons.map(({ meta, _k, ...rest }) => rest),
  };

  const tpl = fs.readFileSync(TPL_PATH, "utf-8");
  const js = JSON.stringify(data).replace(/<\/script/gi, "<\\/script");
  const html = tpl.replace("__KB_JSON__", () => js);
  fs.writeFileSync(OUT_PATH, html, "utf-8");

  console.log(`✓ 已生成：${OUT_PATH}`);
  console.log(`  主课 ${parts.length} 模块 (${mainLessons.length}/${plannedTotal} 节) + 独立专栏 ${columns.length} 个 (${colTotal} 讲) | 共 ${lessons.length} 篇 | ${data.words} 万字 | ${(fs.statSync(OUT_PATH).size / 1024).toFixed(1)} KB`);
}

main();
