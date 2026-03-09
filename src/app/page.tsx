"use client";

import { useState } from "react";
import { Subject } from "@/types";
import TestScreen from "@/components/TestScreen";
import StudyHistory from "@/components/StudyHistory";

// トップページ：科目選択画面
export default function Home() {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);

  // テスト画面へ遷移後
  if (selectedSubject) {
    return (
      <TestScreen
        subject={selectedSubject}
        onHome={() => setSelectedSubject(null)}
      />
    );
  }

  // 科目選択画面
  return (
    <div className="min-h-screen flex flex-col items-center px-6 py-12">
      {/* アプリタイトル */}
      <div className="text-center mb-12 mt-8">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
          まなびドリル
        </h1>
        <p className="text-xl md:text-2xl text-gray-500">
          小学2年生の さんすう・こくご
        </p>
      </div>

      {/* 科目選択ボタン */}
      <div className="flex flex-col gap-6 w-full max-w-md">
        {/* 算数ボタン */}
        <button
          onClick={() => setSelectedSubject("math")}
          className="w-full py-10 rounded-3xl text-3xl md:text-4xl font-bold
                     bg-gradient-to-r from-orange-400 to-yellow-400 text-white
                     shadow-lg active:scale-95 transition-transform
                     hover:shadow-xl min-h-[120px]"
        >
          <span className="text-5xl block mb-2">🔢</span>
          さんすう
        </button>

        {/* 国語ボタン */}
        <button
          onClick={() => setSelectedSubject("japanese")}
          className="w-full py-10 rounded-3xl text-3xl md:text-4xl font-bold
                     bg-gradient-to-r from-green-400 to-teal-400 text-white
                     shadow-lg active:scale-95 transition-transform
                     hover:shadow-xl min-h-[120px]"
        >
          <span className="text-5xl block mb-2">📖</span>
          こくご
        </button>

        {/* 1年生の復習ボタン */}
        <button
          onClick={() => setSelectedSubject("review1")}
          className="w-full py-10 rounded-3xl text-3xl md:text-4xl font-bold
                     bg-gradient-to-r from-purple-400 to-pink-400 text-white
                     shadow-lg active:scale-95 transition-transform
                     hover:shadow-xl min-h-[120px]"
        >
          <span className="text-5xl block mb-2">🔄</span>
          1年生の ふくしゅう
        </button>
      </div>

      {/* 学習記録 */}
      <StudyHistory />

      {/* フッター */}
      <p className="mt-8 text-sm text-gray-400">
        桜川小学校 2年生 きょうかしょ じゅんきょ
      </p>
    </div>
  );
}
