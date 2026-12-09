import React from 'react';
import { useLms, LmsNavTab } from '../context/LmsContext';
import {
  PlusCircle,
  FileText,
  BookOpen,
  Video,
  FileCheck,
  CheckCircle2,
  Users2,
  BarChart3,
  Eye,
  MessageSquare,
  ArrowRight,
  Clock,
  Check,
  TrendingUp,
  AlertCircle,
} from 'lucide-react';
import { DashboardStatsCharts } from './analytics/DashboardStatsCharts';

export const OverviewDashboard: React.FC = () => {
  const {
    courses,
    students,
    currentCourse,
    setActiveTab,
    setActiveZoomGroupId,
    courseModules,
    courseEBooks,
    courseVideos,
    courseAssignments,
    submissions,
    courseQuizzes,
    groups,
    courseGradebook,
    role,
  } = useLms();

  if (!currentCourse) return null;

  const pendingSubmissions = submissions.filter((s) => s.status === 'submitted');
  const gradedSubmissions = submissions.filter((s) => s.status === 'graded');

  const averageGrade =
    courseGradebook.length > 0
      ? Math.round(
          courseGradebook.reduce((acc, curr) => acc + curr.totalScore, 0) / courseGradebook.length
        )
      : 0;

  const quickCapabilities: {
    number: number;
    title: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
    tab: LmsNavTab;
    accent: string;
    stat: string;
  }[] = [
    {
      number: 1,
      title: 'Kurs yaratish',
      description: 'Yangi fanlar, o‘quv rejasi va kurs parametrlarini sozlash',
      icon: PlusCircle,
      tab: 'courses',
      accent: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800/70',
      stat: `${courses.length} ta faol kurs`,
    },
    {
      number: 2,
      title: 'Mavzularni joylashtirish',
      description: 'Modullar, o‘quv mavzulari, maʼruzalar va sillabus',
      icon: FileText,
      tab: 'curriculum',
      accent: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-800/70',
      stat: `${courseModules.length} ta modul`,
    },
    {
      number: 3,
      title: 'Elektron darslik berish',
      description: 'Raqamli o‘quv qo‘llanmalar, PDF darsliklar va o‘qish zali',
      icon: BookOpen,
      tab: 'textbooks',
      accent: 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/60 border-purple-200 dark:border-purple-800/70',
      stat: `${courseEBooks.length} ta darslik`,
    },
    {
      number: 4,
      title: 'Video joylashtirish',
      description: 'Mavzuli video darslar, vaqt kodlari va transkriptlar',
      icon: Video,
      tab: 'videos',
      accent: 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800/70',
      stat: `${courseVideos.length} ta video`,
    },
    {
      number: 5,
      title: 'Topshiriq berish',
      description: 'Amaliy vazifalar, muddatlar va talaba ishlarini tekshirish',
      icon: FileCheck,
      tab: 'assignments',
      accent: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800/70',
      stat: `${courseAssignments.length} ta topshiriq`,
    },
    {
      number: 6,
      title: 'Test tashkil qilish',
      description: 'Oraliq va yakuniy testlar, avtomatik baholash tizimi',
      icon: CheckCircle2,
      tab: 'quizzes',
      accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800/70',
      stat: `${courseQuizzes.length} ta test sinovi`,
    },
    {
      number: 7,
      title: 'Talabalarni guruhlash',
      description: 'Akademik guruhlar, oqimlar va talabalar ro‘yxati',
      icon: Users2,
      tab: 'groups',
      accent: 'text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/60 border-cyan-200 dark:border-cyan-800/70',
      stat: `${groups.length} ta guruh`,
    },
    {
      number: 8,
      title: 'Baholash',
      description: 'Elektron jurnal, ballar, davomat va reyting hisoboti',
      icon: BarChart3,
      tab: 'gradebook',
      accent: 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/60 border-orange-200 dark:border-orange-800/70',
      stat: `${courseGradebook.length} talaba jurnalda`,
    },
    {
      number: 9,
      title: 'O‘quv natijalarini kuzatish',
      description: 'O‘zlashtirish tahlili, reytinglar va monitoring grafiklari',
      icon: Eye,
      tab: 'analytics',
      accent: 'text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60 border-teal-200 dark:border-teal-800/70',
      stat: `${averageGrade}% o‘rtacha ball`,
    },
    {
      number: 10,
      title: 'Talabalar bilan muloqot',
      description: 'Jonli chat, kurs eʼlonlari va savol-javob maydoni',
      icon: MessageSquare,
      tab: 'communication',
      accent: 'text-pink-600 dark:text-pink-400 bg-pink-50 dark:bg-pink-950/60 border-pink-200 dark:border-pink-800/70',
      stat: 'Faol forum',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Course Banner */}
      <div className="relative rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 sm:p-8 text-white overflow-hidden shadow-sm">
        <div className="relative z-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-indigo-300 font-medium mb-2">
            <span className="bg-indigo-500/20 px-2.5 py-0.5 rounded-full border border-indigo-400/30">
              {currentCourse.code}
            </span>
            <span>{currentCourse.category}</span>
            <span>·</span>
            <span>{currentCourse.durationWeeks} hafta ({currentCourse.totalHours} soat)</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
            {currentCourse.title}
          </h1>

          <p className="text-sm text-slate-300 leading-relaxed mb-6">
            {currentCourse.description}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveTab('curriculum')}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition-all inline-flex items-center gap-2"
            >
              <span>Mavzularni ko‘rish va boshqarish</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('gradebook')}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-semibold transition-all"
            >
              Jurnal va Baholar
            </button>
          </div>
        </div>
      </div>

      {/* 4 Stat Overview Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Jami Talabalar</p>
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
              {currentCourse.enrolledStudentsCount}
            </span>
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" />
              Faol
            </span>
          </div>
          <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">{groups.length} ta guruh biriktirilgan</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Tekshirilishi kerak bo‘lgan ishlar</p>
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-2xl font-bold text-amber-600 dark:text-amber-400 tabular-nums">
              {pendingSubmissions.length}
            </span>
            <span className="text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded font-medium">
              Kutilmoqda
            </span>
          </div>
          <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">{gradedSubmissions.length} ta tekshirildi</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">O‘rtacha O‘zlashtirish</p>
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 tabular-nums">
              {averageGrade} / 100
            </span>
            <span className="text-xs text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded font-medium">
              {courseGradebook.length > 0 ? (averageGrade >= 86 ? 'A Reyting' : 'B Reyting') : 'Yangi kurs'}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
            {courseGradebook.length > 0
              ? `Davomat: ${Math.round(courseGradebook.reduce((a, b) => a + b.attendancePercent, 0) / courseGradebook.length)}%`
              : 'O‘quv yili boshlanishi'}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">O‘quv Materiallari</p>
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
              {courseModules.length + courseEBooks.length + courseVideos.length}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Jami resurs</span>
          </div>
          <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
            {courseVideos.length} video · {courseEBooks.length} darslik
          </p>
        </div>
      </div>

      {/* Visual Statistics Charts: Courses Count & Student Activity */}
      <DashboardStatsCharts />

      {/* Grid of the 10 LMS Teacher Capabilities */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              LMS da O‘qituvchi Imkoniyatlari (10 ta yo‘nalish)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Rasm talablaridagi barcha o‘quv jarayonlari to‘liq integratsiya qilingan
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {quickCapabilities.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.number}
                type="button"
                onClick={() => setActiveTab(item.tab)}
                className="text-left bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-xs transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center justify-center">
                      {item.number}
                    </span>
                    <div className={`p-1.5 rounded-lg border ${item.accent}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">{item.stat}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-transform group-hover:translate-x-0.5" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Two Column Section: Recent Student Submissions & Course Quick Access */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Pending Submissions needing Teacher's Grade */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Topshiriqlar: Tekshirish Kutilayotgan Ishlar
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Talabalar yuborgan oxirgi yechimlar</p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('assignments')}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300"
            >
              Barchasini ko‘rish →
            </button>
          </div>

          {submissions.length === 0 ? (
            <div className="py-8 text-center bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-dashed border-slate-200 dark:border-slate-700">
              <FileCheck className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">Tekshirilishi kerak bo‘lgan ishlar yo‘q</p>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                Talabalar topshiriq topshirganda ushbu qutida tekshirish uchun ko‘rinadi.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {submissions.map((sub) => {
                const asg = courseAssignments.find((a) => a.id === sub.assignmentId);
                return (
                  <div
                    key={sub.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                        {sub.studentName.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-bold text-slate-900 dark:text-slate-100">{sub.studentName}</span>
                          <span className="text-[10px] text-slate-500 dark:text-slate-300 bg-slate-200/70 dark:bg-slate-700 px-1.5 py-0.2 rounded font-medium">
                            {sub.studentGroup}
                          </span>
                          {sub.status === 'graded' ? (
                            <span className="text-[10px] text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.2 rounded font-medium flex items-center gap-0.5">
                              <Check className="w-3 h-3" /> Baholandi: {sub.score}/{sub.maxScore}
                            </span>
                          ) : (
                            <span className="text-[10px] text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 px-1.5 py-0.2 rounded font-medium flex items-center gap-0.5">
                              <Clock className="w-3 h-3" /> Tekshirilmagan
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{asg?.title || 'Topshiriq'}</p>
                        <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">{sub.submittedAt}</p>
                      </div>
                    </div>

                    <div className="shrink-0 flex items-center gap-2 self-end sm:self-center">
                      <button
                        type="button"
                        onClick={() => setActiveTab('assignments')}
                        className="px-3 py-1.5 bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 rounded-lg text-xs font-semibold transition-colors"
                      >
                        {sub.status === 'graded' ? 'Qayta ko‘rish' : 'Baholash'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Active Groups & Quick Links */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Biriktirilgan Guruhlar</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Ushbu kursda tahsil olayotgan talabalar</p>
          </div>

          <div className="space-y-2">
            {groups.map((grp) => {
              const memberCount = students.filter((s) => s.groupId === grp.id).length;
              return (
                <div
                  key={grp.id}
                  className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/50 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-slate-100">{grp.code}</span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400">{grp.semester}-semestr</span>
                      {grp.zoomSession?.isLive && (
                        <span className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">· Jonli Zoom</span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-[160px]">{grp.name}</p>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <div className="text-right">
                      <span className="text-xs font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                        {memberCount} ta
                      </span>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500">talaba</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveZoomGroupId(grp.id)}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors ${
                        grp.zoomSession?.isLive
                          ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                          : 'bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/60 text-blue-700 dark:text-blue-300'
                      }`}
                      title={`${grp.code} guruhining Zoom dars xonasi`}
                    >
                      <Video className="w-3 h-3" />
                      <span>Zoom</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => setActiveTab('groups')}
              className="w-full py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-semibold transition-colors"
            >
              Guruhlarni boshqarish →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
