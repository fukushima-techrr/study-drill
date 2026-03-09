import { Subject } from "@/types";

// 学習記録1件の型
export interface StudyRecord {
  date: string;       // "2026-03-09" 形式
  subject: Subject;
  totalQuestions: number;
  correctCount: number;
  score: number;       // 正答率（0〜100）
}

const STORAGE_KEY = "manabi-drill-history";

// 科目の表示名
export const subjectLabel: Record<Subject, string> = {
  math: "さんすう",
  japanese: "こくご",
  review1: "1年生ふくしゅう",
};

// 科目ごとの色（テーマカラー）
export const subjectColor: Record<Subject, string> = {
  math: "bg-orange-100 text-orange-700 border-orange-200",
  japanese: "bg-green-100 text-green-700 border-green-200",
  review1: "bg-purple-100 text-purple-700 border-purple-200",
};

// スコアに応じたバーの色
export function scoreBarColor(score: number): string {
  if (score === 100) return "bg-yellow-400";
  if (score >= 80) return "bg-green-400";
  if (score >= 60) return "bg-blue-400";
  return "bg-red-400";
}

// 学習記録を保存
export function saveRecord(
  subject: Subject,
  totalQuestions: number,
  correctCount: number
): void {
  const records = getRecords();
  const today = new Date();
  const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const score = Math.round((correctCount / totalQuestions) * 100);

  records.push({
    date: dateStr,
    subject,
    totalQuestions,
    correctCount,
    score,
  });

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    // localStorage容量超過時は古い記録を削除して再試行
    const trimmed = records.slice(-50);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  }
}

// 全記録を取得（新しい順）
export function getRecords(): StudyRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as StudyRecord[];
  } catch {
    return [];
  }
}

// 日付を「○月○日」形式にフォーマット
export function formatDate(dateStr: string): string {
  const parts = dateStr.split("-");
  const month = parseInt(parts[1], 10);
  const day = parseInt(parts[2], 10);
  return `${month}月${day}日`;
}
