import React from 'react';
import { useLms } from '../../context/LmsContext';
import {
  Eye,
  TrendingUp,
  Award,
  AlertTriangle,
  Users,
  CheckCircle,
  BarChart,
  MessageSquare,
  Sparkles,
} from 'lucide-react';

export const AnalyticsDashboard: React.FC = () => {
  const { currentCourse, courseGradebook, students, setActiveTab } = useLms();

  if (!currentCourse) return null;

  const totalStudents = courseGradebook.length;
  const passedStudents = courseGradebook.filter((g) => g.totalScore >= 60).length;
  const passRate = totalStudents > 0 ? Math.round((passedStudents / totalStudents) * 100) : 0;

  const averageTotal =
    totalStudents > 0
      ? Math.round(courseGradebook.reduce((acc, curr) => acc + curr.totalScore, 0) / totalStudents)
      : 0;

  const averageAttendance =
    totalStudents > 0
      ? Math.round(
          courseGradebook.reduce((acc, curr) => acc + curr.attendancePercent, 0) / totalStudents
        )
      : 0;

  // Grade distributions
  const gradeCounts = {
    A: courseGradebook.filter((g) => g.letterGrade === 'A').length,
    B: courseGradebook.filter((g) => g.letterGrade === 'B').length,
    C: courseGradebook.filter((g) => g.letterGrade === 'C').length,
    D: courseGradebook.filter((g) => g.letterGrade === 'D').length,
    F: courseGradebook.filter((g) => g.letterGrade === 'F').length,
  };

  // Top performers
  const topStudents = [...courseGradebook].sort((a, b) => b.totalScore - a.totalScore).slice(0, 3);

  // At risk students (totalScore < 70 or attendance < 85%)
  const atRiskStudents = courseGradebook.filter(
    (g) => g.totalScore < 70 || g.attendancePercent < 85
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded bg-teal-600 text-white text-xs font-bold flex items-center justify-center">
              9
            </span>
            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              O‘quv natijalarini kuzatish (Monitoring)
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            "{currentCourse.title}" kursi bo‘yicha talabalar o‘zlashtirishi, dinamika va xavf guruhlari tahlili
          </p>
        </div>
      </div>

      {/* 4 Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Umumiy O‘zlashtirish</p>
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">{passRate}%</span>
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> Yuqori
            </span>
          </div>
          <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
            {passedStudents} / {totalStudents} talaba ijobiy
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">O‘rtacha Kurs Bali</p>
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 tabular-nums">
              {averageTotal} / 100
            </span>
            <span className="text-xs text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded font-medium">
              {totalStudents > 0
                ? averageTotal >= 86
                  ? 'A Reyting'
                  : averageTotal >= 71
                  ? 'B Reyting'
                  : 'C Reyting'
                : 'Yangi kurs'}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
            {totalStudents > 0
              ? `Maksimal: ${Math.max(...courseGradebook.map((g) => g.totalScore))} ball`
              : 'Hali baholanmagan'}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">O‘rtacha Davomat</p>
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-2xl font-bold text-teal-600 dark:text-teal-400 tabular-nums">
              {averageAttendance}%
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              {totalStudents > 0 ? 'Normada' : 'Kutilmoqda'}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
            {totalStudents > 0 ? `Qoldirilgan: ${100 - averageAttendance}%` : 'Darslar boshlanishi bilan hisoblanadi'}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Eʼtibor Talab Talabalar</p>
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-2xl font-bold text-amber-600 dark:text-amber-400 tabular-nums">
              {atRiskStudents.length}
            </span>
            <span className="text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded font-medium">
              Monitoring
            </span>
          </div>
          <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
            {atRiskStudents.length > 0 ? 'Ko‘mak zarur' : 'Xavf aniqlanmadi'}
          </p>
        </div>
      </div>

      {/* Two Column: Grade Distribution & Top Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Grade Distribution Bars */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Baholar Taqsimoti (Gistogramma)</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Talabalarning fan bo‘yicha to‘plagan yakuniy reyting natijalari
            </p>
          </div>

          <div className="space-y-3 pt-2">
            {[
              {
                letter: 'A',
                label: 'Aʼlo (90–100 ball)',
                count: gradeCounts.A,
                color: 'bg-emerald-500',
              },
              {
                letter: 'B',
                label: 'Yaxshi (80–89 ball)',
                count: gradeCounts.B,
                color: 'bg-blue-500',
              },
              {
                letter: 'C',
                label: 'Qoniqarli (70–79 ball)',
                count: gradeCounts.C,
                color: 'bg-amber-500',
              },
              {
                letter: 'D',
                label: 'Yetarli (60–69 ball)',
                count: gradeCounts.D,
                color: 'bg-orange-500',
              },
              {
                letter: 'F',
                label: 'Qoniqarsiz (<60 ball)',
                count: gradeCounts.F,
                color: 'bg-rose-500',
              },
            ].map((item) => {
              const percent = totalStudents > 0 ? Math.round((item.count / totalStudents) * 100) : 0;
              return (
                <div key={item.letter} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      <strong className="text-slate-900 dark:text-slate-100">{item.letter}</strong> — {item.label}
                    </span>
                    <span className="tabular-nums font-mono text-slate-500 dark:text-slate-400">
                      {item.count} nafar ({percent}%)
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} rounded-full transition-all duration-500`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Top Performing Leaderboard */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Kursning Yetakchi Talabalari</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Muntazam faol va eng yuqori ball to‘plaganlar</p>
          </div>

          {topStudents.length === 0 ? (
            <div className="py-8 text-center bg-slate-50/70 dark:bg-slate-800/50 rounded-lg border border-dashed border-slate-200 dark:border-slate-700">
              <Award className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Hozircha baholangan talabalar yo‘q
              </p>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1 max-w-xs mx-auto">
                Haqiqiy talabalar test topshirishi yoki topshiriqlari tekshirilishi bilan yetakchilar ro‘yxati bu yerda shakllanadi.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {topStudents.map((std, idx) => (
                <div
                  key={std.id}
                  className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/60 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                        idx === 0
                          ? 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300'
                          : idx === 1
                          ? 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200'
                          : 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'
                      }`}
                    >
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">{std.studentName}</h4>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-1.5 py-0.2 rounded font-medium">
                        {std.studentGroup}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-sm font-bold text-indigo-700 dark:text-indigo-300 tabular-nums">
                      {std.totalScore} ball
                    </span>
                    <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                      Baho: {std.letterGrade}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="pt-2">
            <button
              type="button"
              onClick={() => setActiveTab('gradebook')}
              className="w-full py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-semibold transition-colors"
            >
              To‘liq reyting jurnalini ko‘rish →
            </button>
          </div>
        </div>
      </div>

      {/* At-Risk Students Alerts Section */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Monitoring: Qo‘shimcha Ko‘mak Talab Qiluvchi Talabalar
            </h3>
          </div>
          <span className="text-xs text-slate-400 dark:text-slate-500">{atRiskStudents.length} nafar talaba</span>
        </div>

        {atRiskStudents.length === 0 ? (
          <p className="text-xs p-4 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/60 dark:border-emerald-800/60 rounded-lg text-emerald-800 dark:text-emerald-300">
            Barcha talabalar o‘quv dasturini meʼyorida o‘zlashtirmoqda, qarzdorliklar mavjud emas.
          </p>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {atRiskStudents.map((std) => (
              <div
                key={std.id}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-100">{std.studentName}</span>
                    <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-1.5 py-0.2 rounded font-medium">
                      {std.studentGroup}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Davomat: <span className="text-amber-600 dark:text-amber-400 font-bold">{std.attendancePercent}%</span> ·
                    Jami ball: <span className="text-amber-600 dark:text-amber-400 font-bold">{std.totalScore} ball</span> (Baho: {std.letterGrade})
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveTab('communication')}
                    className="px-3 py-1.5 bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Xabar yuborish</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
