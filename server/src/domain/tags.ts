import { badRequest } from "./errors.js";

/** 标签词表(03 §1.7):场景、学段、学科三组;分组只用于前端展示,后端只校验在不在表里 */
export const TAGS = [
  // 场景
  "teaching",
  "learning",
  "management",
  "assessment",
  "research",
  // 学段
  "preschool",
  "primary",
  "junior",
  "senior",
  "university",
  // 学科
  "chinese",
  "math",
  "english",
  "physics",
  "chemistry",
  "biology",
  "history",
  "geography",
  "politics",
  "science",
  "it",
  "arts",
  "pe",
] as const;

const ALLOWED = new Set<string>(TAGS);

/** 解析逗号分隔的标签,去重;词表外的值 → 400 */
export function parseTags(input: string | undefined): string[] {
  const tags = [
    ...new Set(
      (input ?? "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    ),
  ];
  const unknown = tags.filter((t) => !ALLOWED.has(t));
  if (unknown.length > 0) throw badRequest(`未知标签：${unknown.join("、")}`);
  return tags;
}
