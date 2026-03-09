"use client";

import { useEffect } from "react";
import { playCorrectSound, playWrongSound } from "@/utils/sound";

interface AnswerFeedbackProps {
  isCorrect: boolean;
  correctAnswer: string;
  onNext: () => void;
}

// 回答後のフィードバック表示（正解/不正解）+ 効果音
export default function AnswerFeedback({
  isCorrect,
  correctAnswer,
  onNext,
}: AnswerFeedbackProps) {
  // 表示時に効果音を再生
  useEffect(() => {
    if (isCorrect) {
      playCorrectSound();
    } else {
      playWrongSound();
    }
  }, [isCorrect]);

  // 正解の場合は自動で次の問題へ
  useEffect(() => {
    if (isCorrect) {
      const timer = setTimeout(onNext, 1200);
      return () => clearTimeout(timer);
    }
  }, [isCorrect, onNext]);

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div
        className={`rounded-3xl p-10 max-w-md w-full text-center shadow-2xl ${
          isCorrect ? "bg-green-50" : "bg-red-50"
        }`}
      >
        {isCorrect ? (
          <>
            <div className="text-7xl mb-4">⭕</div>
            <p className="text-3xl font-bold text-green-600">せいかい！</p>
          </>
        ) : (
          <>
            <div className="text-7xl mb-4">❌</div>
            <p className="text-3xl font-bold text-red-600 mb-4">ざんねん...</p>
            <p className="text-xl text-gray-600">
              こたえは{" "}
              <span className="text-2xl font-bold text-green-600">
                {correctAnswer}
              </span>
            </p>
            <button
              onClick={onNext}
              className="mt-6 px-10 py-4 text-xl font-bold rounded-2xl bg-blue-400
                         text-white active:bg-blue-500 transition-colors min-h-[60px]"
            >
              つぎへ
            </button>
          </>
        )}
      </div>
    </div>
  );
}
