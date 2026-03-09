// 問題の種類
export type QuestionType = "choice" | "handwriting";

// 科目
export type Subject = "math" | "japanese" | "review1";

// 問題データの型
export interface Question {
  id: string;
  subject: Subject;
  unit: string;        // 単元名
  unitOrder: number;   // 単元の順番（教科書準拠）
  type: QuestionType;
  question: string;    // 問題文
  choices?: string[];  // 4択の選択肢（choice型のみ）
  answer: string;      // 正解
  hint?: string;       // ヒント（漢字の読みなど）
  context?: string;    // 例文（漢字問題の前後の文脈）
}

// テストの状態
export interface TestState {
  subject: Subject;
  questions: Question[];
  currentIndex: number;
  answers: UserAnswer[];
  isFinished: boolean;
  isRetry: boolean;
}

// ユーザーの回答
export interface UserAnswer {
  questionId: string;
  userAnswer: string;
  isCorrect: boolean;
}

// テスト結果
export interface TestResult {
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  wrongQuestions: Question[];
  answers: UserAnswer[];
}
