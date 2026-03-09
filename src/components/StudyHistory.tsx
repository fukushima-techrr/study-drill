"use client";

import { useEffect, useState } from "react";
import {
  StudyRecord,
  getRecords,
  formatDate,
  subjectLabel,
  subjectColor,
  scoreBarColor,
} from "@/utils/history";

// トップ画面に表示する学習記録コンポーネント
export default function StudyHistory() {
  const [records, setRecords] = useState<StudyRecord[]>([]);

  // クライアント側でlocalStorageから読み込み
  useEffect(() => {
    setRecords(getRecords());
  }, []);

  // 記録がない場合
  if (records.length === 0) {
    return (
      <div className="w-full max-w-md mt-8">
        <h2 className="text-xl font-bold text-gray-600 mb-3 text-center">
          がくしゅうの きろく
        </h2>
        <div className="bg-white rounded-2xl shadow p-6 text-center text-gray-400">
          <p className="text-lg">まだ きろくが ありません</p>
          <p className="text-sm mt-1">もんだいを とくと ここに きろくされるよ！</p>
        </div>
      </div>
    );
  }

  // 新しい順に並べて最大20件表示
  const displayRecords = [...records].reverse().slice(0, 20);

  // 日付ごとにグルーピング
  const grouped = displayRecords.reduce<Record<string, StudyRecord[]>>(
    (acc, record) => {
      if (!acc[record.date]) {
        acc[record.date] = [];
      }
      acc[record.date].push(record);
      return acc;
    },
    {}
  );

  return (
    <div className="w-full max-w-md mt-8">
      <h2 className="text-xl font-bold text-gray-600 mb-3 text-center">
        がくしゅうの きろく
      </h2>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        {Object.entries(grouped).map(([date, dayRecords]) => (
          <div key={date} className="border-b border-gray-100 last:border-b-0">
            {/* 日付ヘッダー */}
            <div className="bg-gray-50 px-4 py-2">
              <p className="text-sm font-bold text-gray-500">
                {formatDate(date)}
              </p>
            </div>

            {/* その日の記録一覧 */}
            {dayRecords.map((record, i) => (
              <div
                key={`${date}-${i}`}
                className="px-4 py-3 flex items-center gap-3"
              >
                {/* 教科ラベル */}
                <span
                  className={`text-sm font-bold px-3 py-1 rounded-full border whitespace-nowrap ${subjectColor[record.subject]}`}
                >
                  {subjectLabel[record.subject]}
                </span>

                {/* スコアバー */}
                <div className="flex-1">
                  <div className="w-full bg-gray-100 rounded-full h-4">
                    <div
                      className={`h-4 rounded-full transition-all duration-500 ${scoreBarColor(record.score)}`}
                      style={{ width: `${record.score}%` }}
                    />
                  </div>
                </div>

                {/* スコア表示 */}
                <span
                  className={`text-lg font-bold min-w-[52px] text-right ${
                    record.score === 100
                      ? "text-yellow-500"
                      : record.score >= 80
                        ? "text-green-500"
                        : "text-gray-600"
                  }`}
                >
                  {record.score}%
                  {record.score === 100 && " 🌟"}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
