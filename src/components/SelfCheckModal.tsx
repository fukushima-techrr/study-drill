"use client";

import { playCorrectSound, playWrongSound } from "@/utils/sound";

interface SelfCheckModalProps {
  correctAnswer: string;
  onResult: (isCorrect: boolean) => void;
}

// 手書き問題の自己採点モーダル + 効果音
export default function SelfCheckModal({
  correctAnswer,
  onResult,
}: SelfCheckModalProps) {
  // 自己採点の結果に応じて効果音を鳴らす
  const handleResult = (isCorrect: boolean) => {
    if (isCorrect) {
      playCorrectSound();
    } else {
      playWrongSound();
    }
    onResult(isCorrect);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl">
        <p className="text-xl text-gray-500 mb-4">こたえは...</p>

        {/* 正解の漢字を大きく表示 */}
        <div className="text-8xl font-bold my-6 text-gray-800">
          {correctAnswer}
        </div>

        <p className="text-xl mb-8 text-gray-600">
          あなたの こたえは あっていましたか？
        </p>

        {/* 自己採点ボタン */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => handleResult(false)}
            className="px-8 py-5 text-2xl font-bold rounded-2xl bg-red-100 border-2
                       border-red-300 text-red-700 active:bg-red-200 transition-colors
                       min-h-[70px] min-w-[140px]"
          >
            ちがう
          </button>
          <button
            onClick={() => handleResult(true)}
            className="px-8 py-5 text-2xl font-bold rounded-2xl bg-blue-100 border-2
                       border-blue-300 text-blue-700 active:bg-blue-200 transition-colors
                       min-h-[70px] min-w-[140px]"
          >
            あってる！
          </button>
        </div>
      </div>
    </div>
  );
}
