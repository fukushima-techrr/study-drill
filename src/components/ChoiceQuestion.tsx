"use client";

import { Question } from "@/types";

interface ChoiceQuestionProps {
  question: Question;
  currentNumber: number;
  totalQuestions: number;
  onAnswer: (answer: string) => void;
}

// 4択問題コンポーネント
export default function ChoiceQuestion({
  question,
  currentNumber,
  totalQuestions,
  onAnswer,
}: ChoiceQuestionProps) {
  // 選択肢のラベル（①②③④）
  const labels = ["①", "②", "③", "④"];

  // 選択肢の色（視覚的に分かりやすく）
  const colors = [
    "bg-red-100 border-red-300 active:bg-red-200",
    "bg-blue-100 border-blue-300 active:bg-blue-200",
    "bg-green-100 border-green-300 active:bg-green-200",
    "bg-yellow-100 border-yellow-300 active:bg-yellow-200",
  ];

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-2xl mx-auto px-4">
      {/* 進捗表示 */}
      <div className="w-full">
        <div className="flex justify-between items-center mb-2">
          <span className="text-lg text-gray-500">
            {question.subject === "math"
              ? "さんすう"
              : question.subject === "review1"
                ? "1年生のふくしゅう"
                : "こくご"}
          </span>
          <span className="text-lg font-bold text-gray-600">
            {currentNumber} / {totalQuestions}
          </span>
        </div>
        {/* プログレスバー */}
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-orange-400 h-3 rounded-full transition-all duration-300"
            style={{ width: `${(currentNumber / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      {/* 問題文 */}
      <div className="bg-white rounded-3xl shadow-lg p-8 w-full text-center">
        <p className="text-sm text-gray-400 mb-2">もんだい {currentNumber}</p>
        {/* 例文がある場合は文脈を表示（【】部分を強調） */}
        {question.context && (
          <p className="text-xl md:text-2xl text-gray-500 mb-3 leading-relaxed">
            {question.context.split(/【|】/).map((part, i) =>
              i % 2 === 1 ? (
                <span key={i} className="text-orange-500 font-bold border-b-4 border-orange-300 px-1">
                  {part}
                </span>
              ) : (
                <span key={i}>{part}</span>
              )
            )}
          </p>
        )}
        <p className="text-2xl md:text-3xl font-bold leading-relaxed">
          {question.question}
        </p>
      </div>

      {/* 選択肢（2×2グリッド） */}
      <div className="grid grid-cols-2 gap-4 w-full">
        {question.choices?.map((choice, index) => (
          <button
            key={index}
            onClick={() => onAnswer(choice)}
            className={`${colors[index]} border-2 rounded-2xl p-5 text-xl md:text-2xl
                       font-bold transition-transform active:scale-95 min-h-[90px]
                       flex items-center justify-center gap-2 shadow-md`}
          >
            <span className="text-2xl">{labels[index]}</span>
            <span>{choice}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
