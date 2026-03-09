"use client";

import { TestResult } from "@/types";

interface ResultScreenProps {
  result: TestResult;
  onRetry: () => void;
  onHome: () => void;
  isRetryResult: boolean;
}

// テスト結果表示コンポーネント
export default function ResultScreen({
  result,
  onRetry,
  onHome,
  isRetryResult,
}: ResultScreenProps) {
  const percentage = Math.round(
    (result.correctCount / result.totalQuestions) * 100
  );

  // スコアに応じたメッセージと絵文字
  const getMessage = () => {
    if (percentage === 100) return { text: "パーフェクト！すごい！", emoji: "🌟" };
    if (percentage >= 80) return { text: "よくできました！", emoji: "🎉" };
    if (percentage >= 60) return { text: "がんばったね！", emoji: "😊" };
    return { text: "もういちど チャレンジしよう！", emoji: "💪" };
  };

  const message = getMessage();

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-2xl mx-auto px-4 py-8">
      {/* 結果ヘッダー */}
      <div className="text-center">
        <div className="text-6xl mb-4">{message.emoji}</div>
        <h2 className="text-3xl font-bold text-gray-800">
          {isRetryResult ? "さいテストの けっか" : "けっか はっぴょう！"}
        </h2>
      </div>

      {/* スコア表示 */}
      <div className="bg-white rounded-3xl shadow-lg p-8 w-full text-center">
        <div className="text-6xl font-bold text-orange-500 mb-2">
          {result.correctCount}
          <span className="text-3xl text-gray-400">
            / {result.totalQuestions}
          </span>
        </div>
        <p className="text-xl text-gray-500">もん せいかい</p>

        {/* プログレスバー */}
        <div className="w-full bg-gray-200 rounded-full h-6 mt-4">
          <div
            className="bg-gradient-to-r from-orange-400 to-yellow-400 h-6 rounded-full transition-all duration-1000"
            style={{ width: `${percentage}%` }}
          />
        </div>

        <p className="text-3xl font-bold mt-4 text-gray-700">
          {message.text}
        </p>
      </div>

      {/* 間違えた問題の一覧 */}
      {result.wrongQuestions.length > 0 && (
        <div className="bg-white rounded-3xl shadow-lg p-6 w-full">
          <h3 className="text-xl font-bold text-red-500 mb-4">
            まちがえた もんだい
          </h3>
          <div className="space-y-3">
            {result.wrongQuestions.map((q, i) => {
              const userAnswer = result.answers.find(
                (a) => a.questionId === q.id
              );
              return (
                <div
                  key={i}
                  className="bg-red-50 rounded-xl p-4 border border-red-100"
                >
                  <p className="font-bold text-gray-700">{q.question}</p>
                  <p className="text-red-500 mt-1">
                    きみの こたえ:{" "}
                    {q.type === "handwriting"
                      ? "（手がき）"
                      : userAnswer?.userAnswer}
                  </p>
                  <p className="text-green-600 font-bold mt-1">
                    せいかい: {q.answer}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ボタン */}
      <div className="flex flex-col gap-4 w-full">
        {/* 間違えた問題がある場合のみ再テストボタンを表示 */}
        {result.wrongQuestions.length > 0 && (
          <button
            onClick={onRetry}
            className="w-full py-5 text-2xl font-bold rounded-2xl bg-orange-400
                       text-white active:bg-orange-500 transition-colors shadow-lg
                       min-h-[70px]"
          >
            まちがえた もんだいを もういちど！
          </button>
        )}
        <button
          onClick={onHome}
          className="w-full py-5 text-2xl font-bold rounded-2xl bg-gray-200
                     text-gray-700 active:bg-gray-300 transition-colors
                     min-h-[70px]"
        >
          トップに もどる
        </button>
      </div>
    </div>
  );
}
