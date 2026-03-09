"use client";

import { useState, useCallback } from "react";
import { Question, Subject, UserAnswer, TestResult } from "@/types";
import { mathQuestions } from "@/data/math";
import { japaneseQuestions } from "@/data/japanese";
import { review1Questions } from "@/data/review1";
import { saveRecord } from "@/utils/history";
import ChoiceQuestion from "./ChoiceQuestion";
import HandwritingQuestion from "./HandwritingQuestion";
import SelfCheckModal from "./SelfCheckModal";
import AnswerFeedback from "./AnswerFeedback";
import ResultScreen from "./ResultScreen";

// 配列をシャッフルするユーティリティ
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// 10問をランダムに選出する（教科書の単元順序を考慮）
function selectQuestions(subject: Subject): Question[] {
  const questionMap: Record<Subject, Question[]> = {
    math: mathQuestions,
    japanese: japaneseQuestions,
    review1: review1Questions,
  };
  const allQuestions = questionMap[subject];
  const shuffled = shuffleArray(allQuestions);
  return shuffled.slice(0, Math.min(10, shuffled.length));
}

interface TestScreenProps {
  subject: Subject;
  onHome: () => void;
}

type Phase = "question" | "feedback" | "selfCheck" | "result";

export default function TestScreen({ subject, onHome }: TestScreenProps) {
  // テストの問題セット
  const [questions, setQuestions] = useState<Question[]>(() =>
    selectQuestions(subject)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const [phase, setPhase] = useState<Phase>("question");
  const [isRetry, setIsRetry] = useState(false);

  // フィードバック用の一時状態
  const [lastIsCorrect, setLastIsCorrect] = useState(false);
  const [lastCorrectAnswer, setLastCorrectAnswer] = useState("");

  // 手書き問題の自己採点用
  const [pendingHandwritingQuestion, setPendingHandwritingQuestion] =
    useState<Question | null>(null);

  // 現在の問題
  const currentQuestion = questions[currentIndex];

  // テスト結果を算出
  const getResult = useCallback(
    (finalAnswers: UserAnswer[]): TestResult => {
      const correctCount = finalAnswers.filter((a) => a.isCorrect).length;
      const wrongAnswers = finalAnswers.filter((a) => !a.isCorrect);
      const wrongQuestions = wrongAnswers
        .map((wa) => questions.find((q) => q.id === wa.questionId)!)
        .filter(Boolean);

      return {
        totalQuestions: questions.length,
        correctCount,
        wrongCount: finalAnswers.length - correctCount,
        wrongQuestions,
        answers: finalAnswers,
      };
    },
    [questions]
  );

  // 回答の記録と次の問題への遷移
  const recordAnswer = useCallback(
    (questionId: string, userAnswer: string, isCorrect: boolean) => {
      const newAnswer: UserAnswer = { questionId, userAnswer, isCorrect };
      const newAnswers = [...answers, newAnswer];
      setAnswers(newAnswers);

      // フィードバック表示
      setLastIsCorrect(isCorrect);
      setLastCorrectAnswer(
        questions.find((q) => q.id === questionId)?.answer || ""
      );
      setPhase("feedback");
    },
    [answers, questions]
  );

  // 次の問題へ進む
  const goToNext = useCallback(() => {
    // answersの最新状態を使うため、currentIndex + 1で判定
    if (currentIndex + 1 >= questions.length) {
      // 全問終了 → 学習記録を保存（再テストは保存しない）
      if (!isRetry) {
        const correctCount = answers.filter((a) => a.isCorrect).length;
        saveRecord(subject, questions.length, correctCount);
      }
      // 結果表示
      setPhase("result");
    } else {
      setCurrentIndex(currentIndex + 1);
      setPhase("question");
    }
  }, [currentIndex, questions.length, answers, isRetry, subject]);

  // 4択問題の回答処理
  const handleChoiceAnswer = useCallback(
    (answer: string) => {
      const isCorrect = answer === currentQuestion.answer;
      recordAnswer(currentQuestion.id, answer, isCorrect);
    },
    [currentQuestion, recordAnswer]
  );

  // 手書き問題の回答処理
  const handleHandwritingAnswer = useCallback(
    (_imageData: string) => {
      // 手書き入力後、自己採点モーダルを表示
      setPendingHandwritingQuestion(currentQuestion);
      setPhase("selfCheck");
    },
    [currentQuestion]
  );

  // 自己採点の結果処理
  const handleSelfCheckResult = useCallback(
    (isCorrect: boolean) => {
      if (!pendingHandwritingQuestion) return;
      setPendingHandwritingQuestion(null);
      recordAnswer(
        pendingHandwritingQuestion.id,
        "(手がき)",
        isCorrect
      );
    },
    [pendingHandwritingQuestion, recordAnswer]
  );

  // 再テスト（間違えた問題のみ）
  const handleRetry = useCallback(() => {
    const result = getResult(answers);
    // 間違えた問題をシャッフルして再出題
    const retryQuestions = shuffleArray(result.wrongQuestions);
    setQuestions(retryQuestions);
    setCurrentIndex(0);
    setAnswers([]);
    setPhase("question");
    setIsRetry(true);
  }, [answers, getResult]);

  // 結果画面
  if (phase === "result") {
    return (
      <ResultScreen
        result={getResult(answers)}
        onRetry={handleRetry}
        onHome={onHome}
        isRetryResult={isRetry}
      />
    );
  }

  // 自己採点モーダル
  if (phase === "selfCheck" && pendingHandwritingQuestion) {
    return (
      <>
        <HandwritingQuestion
          question={pendingHandwritingQuestion}
          currentNumber={currentIndex + 1}
          totalQuestions={questions.length}
          onAnswer={() => {}}
        />
        <SelfCheckModal
          correctAnswer={pendingHandwritingQuestion.answer}
          onResult={handleSelfCheckResult}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-8">
      {/* 問題表示 */}
      {currentQuestion?.type === "handwriting" ? (
        <HandwritingQuestion
          question={currentQuestion}
          currentNumber={currentIndex + 1}
          totalQuestions={questions.length}
          onAnswer={handleHandwritingAnswer}
        />
      ) : (
        <ChoiceQuestion
          question={currentQuestion}
          currentNumber={currentIndex + 1}
          totalQuestions={questions.length}
          onAnswer={handleChoiceAnswer}
        />
      )}

      {/* フィードバックモーダル */}
      {phase === "feedback" && (
        <AnswerFeedback
          isCorrect={lastIsCorrect}
          correctAnswer={lastCorrectAnswer}
          onNext={goToNext}
        />
      )}
    </div>
  );
}
