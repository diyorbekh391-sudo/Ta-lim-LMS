import React, { useState, useEffect } from 'react';
import { useLms } from '../../context/LmsContext';
import { Quiz, QuizQuestion, QuizAttempt } from '../../types/lms';
import {
  CheckCircle2,
  Plus,
  Clock,
  Award,
  Trash2,
  Play,
  RotateCcw,
  Check,
  X,
  Sparkles,
  HelpCircle,
  FileQuestion,
} from 'lucide-react';

export const QuizManager: React.FC = () => {
  const {
    currentCourse,
    courseQuizzes,
    addQuiz,
    deleteQuiz,
    submitQuizAttempt,
    role,
    groups,
  } = useLms();

  const [isCreateQuizModalOpen, setIsCreateQuizModalOpen] = useState(false);
  const [activeQuizForTaking, setActiveQuizForTaking] = useState<Quiz | null>(null);

  // Taking quiz state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [secondsRemaining, setSecondsRemaining] = useState<number>(600);
  const [lastAttemptResult, setLastAttemptResult] = useState<QuizAttempt | null>(null);

  // New Quiz form state
  const [quizTitle, setQuizTitle] = useState('');
  const [quizTopic, setQuizTopic] = useState('Oraliq Nazorat');
  const [quizTimeLimit, setQuizTimeLimit] = useState(15);
  const [quizPassPercent, setQuizPassPercent] = useState(70);

  // Builder questions
  const [builderQuestions, setBuilderQuestions] = useState<QuizQuestion[]>([
    {
      id: 'bq-1',
      question: 'HTML5 tilida video kontentni qaysi teg orqali joylashtirish mumkin?',
      options: ['<media>', '<video>', '<movie>', '<embed-video>'],
      correctAnswerIndex: 1,
      explanation: '<video> tegi HTML5 da standart video pleyer elementidir.',
      points: 5,
    },
    {
      id: 'bq-2',
      question: 'CSS da flex konteyner ichidagi elementlarni markazlashtirish uchun qaysi juftlik ishlatiladi?',
      options: [
        'justify-content: center; align-items: center;',
        'text-align: center; float: center;',
        'margin: auto 0; position: center;',
        'display: inline; vertical-align: middle;',
      ],
      correctAnswerIndex: 0,
      explanation: 'justify-content va align-items birgalikda to‘liq markazlashni taʼminlaydi.',
      points: 5,
    },
  ]);

  if (!currentCourse) return null;

  // Timer countdown while taking quiz
  useEffect(() => {
    if (!activeQuizForTaking || lastAttemptResult) return;
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          finishQuiz();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [activeQuizForTaking, lastAttemptResult, selectedAnswers]);

  const startQuiz = (quiz: Quiz) => {
    setActiveQuizForTaking(quiz);
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setLastAttemptResult(null);
    setSecondsRemaining(quiz.timeLimitMinutes * 60);
  };

  const finishQuiz = () => {
    if (!activeQuizForTaking) return;
    const attempt = submitQuizAttempt(activeQuizForTaking.id, selectedAnswers);
    setLastAttemptResult(attempt);
  };

  const handleAddQuestionToBuilder = () => {
    const newQ: QuizQuestion = {
      id: `bq-${Date.now().toString(36)}`,
      question: '',
      options: ['', '', '', ''],
      correctAnswerIndex: 0,
      explanation: '',
      points: 5,
    };
    setBuilderQuestions([...builderQuestions, newQ]);
  };

  const handleCreateQuizSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quizTitle.trim() || builderQuestions.length === 0) return;

    const totalPts = builderQuestions.reduce((acc, q) => acc + q.points, 0);

    addQuiz({
      courseId: currentCourse.id,
      title: quizTitle,
      topicTitle: quizTopic,
      timeLimitMinutes: Number(quizTimeLimit),
      passingScorePercent: Number(quizPassPercent),
      questions: builderQuestions,
      totalPoints: totalPts,
      assignedGroupIds: groups.map((g) => g.id),
    });

    setIsCreateQuizModalOpen(false);
    setQuizTitle('');
  };

  const formatTimer = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded bg-emerald-600 text-white text-xs font-bold flex items-center justify-center">
              6
            </span>
            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">Test tashkil qilish va sinovlar</h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            "{currentCourse.title}" bo‘yicha oraliq testlar, savollar bazasi va avtomatik tekshiruv
          </p>
        </div>

        {role === 'teacher' && (
          <button
            type="button"
            onClick={() => setIsCreateQuizModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-xs transition-colors shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Yangi Test Tashkil Qilish</span>
          </button>
        )}
      </div>

      {/* Quizzes List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {courseQuizzes.map((quiz) => {
          return (
            <div
              key={quiz.id}
              className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-2xs hover:border-emerald-300 dark:hover:border-emerald-700 transition-all flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded">
                    {quiz.topicTitle}
                  </span>
                  <span className="text-xs font-mono text-slate-400 dark:text-slate-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {quiz.timeLimitMinutes} daqiqa
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-2">{quiz.title}</h3>

                <div className="grid grid-cols-3 gap-2 text-center text-xs pt-3 mt-3 border-t border-slate-100 dark:border-slate-800">
                  <div className="p-2 rounded bg-slate-50 dark:bg-slate-800/70">
                    <span className="text-slate-400 dark:text-slate-500 text-[10px] block">Savollar</span>
                    <strong className="text-slate-800 dark:text-slate-200 tabular-nums">{quiz.questions.length} ta</strong>
                  </div>
                  <div className="p-2 rounded bg-slate-50 dark:bg-slate-800/70">
                    <span className="text-slate-400 dark:text-slate-500 text-[10px] block">Jami Ball</span>
                    <strong className="text-slate-800 dark:text-slate-200 tabular-nums">{quiz.totalPoints} ball</strong>
                  </div>
                  <div className="p-2 rounded bg-slate-50 dark:bg-slate-800/70">
                    <span className="text-slate-400 dark:text-slate-500 text-[10px] block">O‘tish bali</span>
                    <strong className="text-emerald-600 dark:text-emerald-400 tabular-nums">{quiz.passingScorePercent}%</strong>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 pt-2">
                  <span>
                    Topshirganlar: <strong className="text-slate-800 dark:text-slate-200">{quiz.attemptsCount}</strong> nafar
                  </span>
                  <span>
                    O‘rtacha natija: <strong className="text-indigo-600 dark:text-indigo-400">{quiz.averageScorePercent}%</strong>
                  </span>
                </div>
              </div>

              {/* Action */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => startQuiz(quiz)}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors inline-flex items-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Testni boshlash (Sinov)</span>
                </button>

                {role === 'teacher' && courseQuizzes.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      if (confirm(`"${quiz.title}" testini o‘chirishni tasdiqlaysizmi?`)) {
                        deleteQuiz(quiz.id);
                      }
                    }}
                    className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded"
                    title="Testni o‘chirish"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Taking Quiz Interactive Modal */}
      {activeQuizForTaking && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col border border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in zoom-in-95">
            {/* Header with live timer */}
            <div className="p-4 bg-slate-900 dark:bg-slate-950 text-white flex items-center justify-between shrink-0 border-b border-slate-800">
              <div>
                <span className="text-[10px] uppercase font-bold text-emerald-400">
                  Online Nazorat Sinovi
                </span>
                <h3 className="text-sm font-bold text-white truncate">{activeQuizForTaking.title}</h3>
              </div>

              {!lastAttemptResult && (
                <div className="flex items-center gap-2 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 font-mono text-xs font-bold text-emerald-400">
                  <Clock className="w-3.5 h-3.5 animate-pulse" />
                  <span>{formatTimer(secondsRemaining)}</span>
                </div>
              )}
            </div>

            {/* Test Content: Taking or Results */}
            {!lastAttemptResult ? (
              <div className="p-5 sm:p-6 overflow-y-auto flex-1 flex flex-col justify-between">
                <div>
                  {/* Progress Indicator */}
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
                    <span>
                      Savol {currentQuestionIndex + 1} / {activeQuizForTaking.questions.length}
                    </span>
                    <span>
                      Ball: {activeQuizForTaking.questions[currentQuestionIndex].points} ball
                    </span>
                  </div>

                  {/* Question Title */}
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 leading-snug mb-5">
                    {activeQuizForTaking.questions[currentQuestionIndex].question}
                  </h4>

                  {/* Options List */}
                  <div className="space-y-2.5">
                    {activeQuizForTaking.questions[currentQuestionIndex].options.map(
                      (option, optIdx) => {
                        const qId = activeQuizForTaking.questions[currentQuestionIndex].id;
                        const isSelected = selectedAnswers[qId] === optIdx;

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() =>
                              setSelectedAnswers({ ...selectedAnswers, [qId]: optIdx })
                            }
                            className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm font-medium transition-all flex items-center gap-3 ${
                              isSelected
                                ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-950 dark:text-emerald-100 font-semibold shadow-xs ring-1 ring-emerald-500'
                                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600'
                            }`}
                          >
                            <span
                              className={`w-6 h-6 rounded-full border text-xs font-bold flex items-center justify-center shrink-0 ${
                                isSelected
                                  ? 'bg-emerald-600 text-white border-emerald-600'
                                  : 'border-slate-300 dark:border-slate-600 text-slate-500 dark:text-slate-400'
                              }`}
                            >
                              {String.fromCharCode(65 + optIdx)}
                            </span>
                            <span className="flex-1">{option}</span>
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>

                {/* Bottom navigation */}
                <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <button
                    type="button"
                    disabled={currentQuestionIndex === 0}
                    onClick={() => setCurrentQuestionIndex((prev) => Math.max(0, prev - 1))}
                    className="px-3 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    Oldingi savol
                  </button>

                  {currentQuestionIndex < activeQuizForTaking.questions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setCurrentQuestionIndex((prev) => prev + 1)}
                      className="px-4 py-2 bg-slate-900 dark:bg-indigo-600 text-white rounded-lg text-xs font-semibold hover:bg-slate-800 dark:hover:bg-indigo-500"
                    >
                      Keyingi savol →
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={finishQuiz}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold shadow-xs"
                    >
                      Testni Yakunlash
                    </button>
                  )}
                </div>
              </div>
            ) : (
              /* Attempt Result View */
              <div className="p-6 overflow-y-auto space-y-5">
                <div
                  className={`p-5 rounded-xl text-center border ${
                    lastAttemptResult.passed
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800/70 text-emerald-900 dark:text-emerald-200'
                      : 'bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800/70 text-rose-900 dark:text-rose-200'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-full mx-auto flex items-center justify-center mb-2 ${
                      lastAttemptResult.passed
                        ? 'bg-emerald-600 text-white'
                        : 'bg-rose-600 text-white'
                    }`}
                  >
                    {lastAttemptResult.passed ? (
                      <Check className="w-6 h-6 stroke-[3]" />
                    ) : (
                      <X className="w-6 h-6 stroke-[3]" />
                    )}
                  </div>

                  <h4 className="text-lg font-bold">
                    {lastAttemptResult.passed
                      ? 'Tabriklaymiz! Testdan muvaffaqiyatli o‘tdingiz'
                      : 'Afsuski, o‘tish bali to‘planmadi'}
                  </h4>

                  <div className="flex items-center justify-center gap-6 mt-3 text-sm">
                    <div>
                      <span className="text-xs opacity-75 block">To‘plangan Ball</span>
                      <strong className="text-xl tabular-nums">
                        {lastAttemptResult.score} / {lastAttemptResult.maxScore}
                      </strong>
                    </div>
                    <div>
                      <span className="text-xs opacity-75 block">Foiz Ko‘rsatkichi</span>
                      <strong className="text-xl tabular-nums">{lastAttemptResult.percentage}%</strong>
                    </div>
                    <div>
                      <span className="text-xs opacity-75 block">O‘tish chegarasi</span>
                      <strong className="text-xl tabular-nums">
                        {activeQuizForTaking.passingScorePercent}%
                      </strong>
                    </div>
                  </div>
                </div>

                {/* Question-by-question breakdown */}
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 mb-3 uppercase tracking-wider">
                    Savollar tahlili va to‘g‘ri javoblar:
                  </h4>
                  <div className="space-y-3">
                    {activeQuizForTaking.questions.map((q, idx) => {
                      const userAns = lastAttemptResult.answers[q.id];
                      const isCorrect = userAns === q.correctAnswerIndex;

                      return (
                        <div
                          key={q.id}
                          className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 space-y-2 text-xs"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-bold text-slate-900 dark:text-slate-100">
                              {idx + 1}. {q.question}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                                isCorrect
                                  ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300'
                                  : 'bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300'
                              }`}
                            >
                              {isCorrect ? 'To‘g‘ri' : 'Xato'}
                            </span>
                          </div>

                          <div className="text-slate-600 dark:text-slate-300">
                            Sizning javobingiz:{' '}
                            <strong className={isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}>
                              {userAns !== undefined ? q.options[userAns] : 'Belgilanmagan'}
                            </strong>
                          </div>

                          {!isCorrect && (
                            <div className="text-emerald-700 dark:text-emerald-400">
                              To‘g‘ri javob: <strong>{q.options[q.correctAnswerIndex]}</strong>
                            </div>
                          )}

                          <div className="p-2 rounded bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
                            <strong>Izoh:</strong> {q.explanation}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex justify-end pt-3">
                  <button
                    type="button"
                    onClick={() => setActiveQuizForTaking(null)}
                    className="px-4 py-2 bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold"
                  >
                    Yopish va Jurnalga qaytish
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal: Create Quiz Builder */}
      {isCreateQuizModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] flex flex-col border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Yangi Test Tuzuvchi (Quiz Builder)</h3>
              <button
                type="button"
                onClick={() => setIsCreateQuizModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleCreateQuizSubmit} className="p-5 overflow-y-auto space-y-4 flex-1">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Test nomi *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: 2-Modul bo‘yicha Yakuniy Nazorat"
                  value={quizTitle}
                  onChange={(e) => setQuizTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Vaqt (daqiqa)
                  </label>
                  <input
                    type="number"
                    min="5"
                    max="180"
                    value={quizTimeLimit}
                    onChange={(e) => setQuizTimeLimit(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    O‘tish bali (%)
                  </label>
                  <input
                    type="number"
                    min="40"
                    max="100"
                    value={quizPassPercent}
                    onChange={(e) => setQuizPassPercent(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Mavzu
                  </label>
                  <input
                    type="text"
                    value={quizTopic}
                    onChange={(e) => setQuizTopic(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              {/* Questions list in builder */}
              <div className="space-y-4 pt-3 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    Savollar ro‘yxati ({builderQuestions.length} ta savol)
                  </h4>
                  <button
                    type="button"
                    onClick={handleAddQuestionToBuilder}
                    className="px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 rounded text-xs font-semibold flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Savol qo‘shish
                  </button>
                </div>

                {builderQuestions.map((q, qIndex) => (
                  <div
                    key={q.id}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-200">Savol {qIndex + 1}</span>
                      {builderQuestions.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setBuilderQuestions(builderQuestions.filter((_, i) => i !== qIndex))
                          }
                          className="text-rose-500 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300 text-xs"
                        >
                          O‘chirish
                        </button>
                      )}
                    </div>

                    <input
                      type="text"
                      required
                      placeholder="Savol matnini kiriting..."
                      value={q.question}
                      onChange={(e) => {
                        const updated = [...builderQuestions];
                        updated[qIndex].question = e.target.value;
                        setBuilderQuestions(updated);
                      }}
                      className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />

                    {/* Options */}
                    <div className="space-y-2">
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                        Variantlar (To‘g‘ri javobni radio tugma orqali belgilang):
                      </p>
                      {q.options.map((opt, optIndex) => (
                        <div key={optIndex} className="flex items-center gap-2">
                          <input
                            type="radio"
                            name={`correct-${q.id}`}
                            checked={q.correctAnswerIndex === optIndex}
                            onChange={() => {
                              const updated = [...builderQuestions];
                              updated[qIndex].correctAnswerIndex = optIndex;
                              setBuilderQuestions(updated);
                            }}
                            className="text-emerald-600 focus:ring-emerald-500"
                          />
                          <input
                            type="text"
                            required
                            placeholder={`Variant ${String.fromCharCode(65 + optIndex)}`}
                            value={opt}
                            onChange={(e) => {
                              const updated = [...builderQuestions];
                              updated[qIndex].options[optIndex] = e.target.value;
                              setBuilderQuestions(updated);
                            }}
                            className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                          />
                        </div>
                      ))}
                    </div>

                    <div>
                      <input
                        type="text"
                        placeholder="Nega aynan shu javob to‘g‘ri? (Izoh)..."
                        value={q.explanation}
                        onChange={(e) => {
                          const updated = [...builderQuestions];
                          updated[qIndex].explanation = e.target.value;
                          setBuilderQuestions(updated);
                        }}
                        className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md text-xs text-slate-600 dark:text-slate-300 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsCreateQuizModalOpen(false)}
                  className="px-3 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold"
                >
                  Testni Saqlash va Eʼlon Qilish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
