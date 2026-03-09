"use client";

import { Question } from "@/types";
import HandwritingCanvas from "./HandwritingCanvas";

interface HandwritingQuestionProps {
  question: Question;
  currentNumber: number;
  totalQuestions: number;
  onAnswer: (answer: string) => void;
}

// 漢字手書き問題コンポーネント
// ※ MVP版では手書き入力を受け付け、自己採点方式（正解を表示して自分で判定）
export default function HandwritingQuestion({
  question,
  currentNumber,
  totalQuestions,
  onAnswer,
}: HandwritingQuestionProps) {
  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-2xl mx-auto px-4">
      {/* 進捗表示 */}
      <div className="w-full">
        <div className="flex justify-between items-center mb-2">
          <span className="text-lg text-gray-500">こくご（かきとり）</span>
          <span className="text-lg font-bold text-gray-600">
            {currentNumber} / {totalQuestions}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-purple-400 h-3 rounded-full transition-all duration-300"
            style={{ width: `${(currentNumber / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      {/* 問題文 */}
      <div className="bg-white rounded-3xl shadow-lg p-6 w-full text-center">
        <p className="text-sm text-gray-400 mb-2">もんだい {currentNumber}</p>
        {/* 例文がある場合は文脈を表示（【】部分を強調） */}
        {question.context && (
          <p className="text-xl md:text-2xl text-gray-500 mb-3 leading-relaxed">
            {question.context.split(/【|】/).map((part, i) =>
              i % 2 === 1 ? (
                <span key={i} className="text-purple-500 font-bold border-b-4 border-purple-300 px-1">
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
        {question.hint && (
          <p className="text-lg text-gray-400 mt-2">
            ヒント: {question.hint}
          </p>
        )}
      </div>

      {/* 手書き入力エリア */}
      <HandwritingCanvas
        onSubmit={(imageData) => {
          // MVP版: 手書きデータを送信後、自己採点画面を表示
          onAnswer(imageData);
        }}
      />
    </div>
  );
}
