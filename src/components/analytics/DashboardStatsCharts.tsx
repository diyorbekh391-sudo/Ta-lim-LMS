import React, { useState } from 'react';
import { useLms } from '../../context/LmsContext';
import { BarChart3, Activity, BookOpen, Users } from 'lucide-react';

export const DashboardStatsCharts: React.FC = () => {
  const {
    courses,
    modules,
    eBooks,
    videos,
    assignments,
    quizzes,
    students,
    submissions,
    quizAttempts,
    messages,
    gradebook,
    setSelectedCourseId,
    setActiveTab,
  } = useLms();

  const [courseChartMode, setCourseChartMode] = useState<'resources' | 'students'>('resources');
  const [hoveredCourseId, setHoveredCourseId] = useState<string | null>(null);
  const [hoveredActivityIdx, setHoveredActivityIdx] = useState<number | null>(null);

  // 1. Courses data calculation
  const courseMetrics = courses.map((course) => {
    const modCount = modules.filter((m) => m.courseId === course.id).length;
    const bookCount = eBooks.filter((b) => b.courseId === course.id).length;
    const vidCount = videos.filter((v) => v.courseId === course.id).length;
    const asgCount = assignments.filter((a) => a.courseId === course.id).length;
    const quizCount = quizzes.filter((q) => q.courseId === course.id).length;
    const enrolledCount = students.filter(
      (s) => s.enrolledCourseIds.includes(course.id) || course.groupIds.includes(s.groupId)
    ).length;

    const totalResources = modCount + bookCount + vidCount + asgCount + quizCount;

    return {
      id: course.id,
      code: course.code,
      title: course.title,
      status: course.status,
      modCount,
      bookCount,
      vidCount,
      asgCount,
      quizCount,
      totalResources,
      enrolledCount: Math.max(enrolledCount, course.enrolledStudentsCount),
    };
  });

  const maxCourseValue = Math.max(
    1,
    ...courseMetrics.map((c) =>
      courseChartMode === 'resources' ? c.totalResources : c.enrolledCount
    )
  );

  const activeCoursesCount = courses.filter((c) => c.status === 'active').length;

  // 2. Student activity metrics (real state)
  const completedLessonsCount = modules.reduce(
    (sum, mod) => sum + mod.lessons.filter((l) => l.completed).length,
    0
  );
  const totalLessonsCount = modules.reduce((sum, mod) => sum + mod.lessons.length, 0);

  const activitySeries = [
    {
      label: 'Talabalar',
      fullLabel: 'Ro‘yxatdan o‘tgan talabalar',
      value: students.length,
      color: '#4f46e5', // indigo-600
      bg: 'bg-indigo-50 text-indigo-700',
    },
    {
      label: 'Darslar',
      fullLabel: 'O‘zlashtirilgan darslar',
      value: completedLessonsCount,
      color: '#0d9488', // teal-600
      bg: 'bg-teal-50 text-teal-700',
    },
    {
      label: 'Topshiriqlar',
      fullLabel: 'Yuborilgan topshiriq ishlari',
      value: submissions.length,
      color: '#d97706', // amber-600
      bg: 'bg-amber-50 text-amber-700',
    },
    {
      label: 'Testlar',
      fullLabel: 'Topshirilgan test urinishlari',
      value: quizAttempts.length,
      color: '#16a34a', // emerald-600
      bg: 'bg-emerald-50 text-emerald-700',
    },
    {
      label: 'Muloqot',
      fullLabel: 'Guruh chati va xabarlar',
      value: messages.length,
      color: '#2563eb', // blue-600
      bg: 'bg-blue-50 text-blue-700',
    },
  ];

  const totalActivityEvents =
    students.length + submissions.length + quizAttempts.length + messages.length;
  const maxActivityVal = Math.max(4, ...activitySeries.map((a) => a.value));

  const avgAttendance =
    gradebook.length > 0
      ? Math.round(
          gradebook.reduce((acc, g) => acc + g.attendancePercent, 0) / gradebook.length
        )
      : students.length > 0
      ? Math.round(students.reduce((acc, s) => acc + s.attendanceRate, 0) / students.length)
      : 0;

  // SVG Donut math
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference - (avgAttendance / 100) * circumference;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Chart 1: Courses Count & Per-Course Breakdown */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-indigo-600 shrink-0" />
              <h2 className="text-sm font-bold text-slate-900">
                Kurslar Statistikasi ({courses.length} ta kurs)
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Faol kurslar: <span className="font-semibold text-slate-700 tabular-nums">{activeCoursesCount}</span>
              {' · '}
              Jami mavzular: <span className="font-semibold text-slate-700 tabular-nums">{modules.length}</span>
            </p>
          </div>

          {/* Segmented control */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setCourseChartMode('resources')}
              className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                courseChartMode === 'resources'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Resurslar
            </button>
            <button
              type="button"
              onClick={() => setCourseChartMode('students')}
              className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                courseChartMode === 'students'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Talabalar
            </button>
          </div>
        </div>

        {/* Visual Bar Chart (SVG + Interactive Labels) */}
        {courses.length === 0 ? (
          <div className="py-10 text-center bg-slate-50 rounded-lg border border-dashed border-slate-200">
            <BookOpen className="w-7 h-7 text-slate-300 mx-auto mb-2" />
            <p className="text-xs font-semibold text-slate-600">Hozircha kurslar mavjud emas</p>
            <button
              type="button"
              onClick={() => setActiveTab('courses')}
              className="mt-2 text-xs font-semibold text-indigo-600 hover:underline"
            >
              Birinchi kursni yaratish →
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {/* SVG Column Chart */}
            <div className="relative pt-2">
              <svg
                viewBox="0 0 420 155"
                className="w-full h-40 overflow-visible"
                role="img"
                aria-label="Kurslar statistikasi grafigi"
              >
                {/* Horizontal reference gridlines */}
                {[0, 0.25, 0.5, 0.75, 1].map((step, i) => {
                  const y = 125 - step * 105;
                  const val = Math.round(maxCourseValue * step);
                  return (
                    <g key={i}>
                      <line
                        x1="28"
                        y1={y}
                        x2="410"
                        y2={y}
                        stroke="#e2e8f0"
                        strokeDasharray={step === 0 ? undefined : '3 3'}
                        strokeWidth="1"
                      />
                      <text
                        x="22"
                        y={y + 3}
                        textAnchor="end"
                        className="fill-slate-400 text-[9px] font-mono tabular-nums"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}

                {/* Bars */}
                {courseMetrics.slice(0, 6).map((course, idx) => {
                  const count = Math.min(courseMetrics.length, 6);
                  const slotWidth = 372 / count;
                  const barWidth = Math.min(44, slotWidth * 0.52);
                  const xCenter = 34 + idx * slotWidth + slotWidth / 2;
                  const x = xCenter - barWidth / 2;

                  const value =
                    courseChartMode === 'resources' ? course.totalResources : course.enrolledCount;
                  const barHeight = Math.max(4, (value / maxCourseValue) * 105);
                  const y = 125 - barHeight;
                  const isHovered = hoveredCourseId === course.id;

                  return (
                    <g
                      key={course.id}
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredCourseId(course.id)}
                      onMouseLeave={() => setHoveredCourseId(null)}
                      onClick={() => {
                        setSelectedCourseId(course.id);
                        setActiveTab('curriculum');
                      }}
                    >
                      {/* Stacked visual bar for resources mode, solid for students mode */}
                      {courseChartMode === 'resources' ? (
                        <>
                          <rect
                            x={x}
                            y={y}
                            width={barWidth}
                            height={barHeight}
                            rx="5"
                            fill={isHovered ? '#4338ca' : '#4f46e5'}
                            className="transition-colors duration-150"
                          />
                          {/* Top highlight segment representing videos + books */}
                          {course.totalResources > 0 && (
                            <rect
                              x={x}
                              y={y}
                              width={barWidth}
                              height={Math.max(
                                3,
                                ((course.vidCount + course.bookCount) / course.totalResources) *
                                  barHeight
                              )}
                              rx="5"
                              fill={isHovered ? '#6366f1' : '#818cf8'}
                            />
                          )}
                        </>
                      ) : (
                        <rect
                          x={x}
                          y={y}
                          width={barWidth}
                          height={barHeight}
                          rx="5"
                          fill={isHovered ? '#0f766e' : '#0d9488'}
                          className="transition-colors duration-150"
                        />
                      )}

                      {/* Value above bar */}
                      <text
                        x={xCenter}
                        y={y - 6}
                        textAnchor="middle"
                        className="fill-slate-700 text-[10px] font-bold font-mono tabular-nums"
                      >
                        {value}
                      </text>

                      {/* Course code label */}
                      <text
                        x={xCenter}
                        y={142}
                        textAnchor="middle"
                        className="fill-slate-600 text-[10px] font-semibold"
                      >
                        {course.code}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Interactive Hover Summary or Legend */}
            <div className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
              {hoveredCourseId ? (
                (() => {
                  const hc = courseMetrics.find((c) => c.id === hoveredCourseId);
                  if (!hc) return null;
                  return (
                    <div className="flex flex-wrap items-center justify-between w-full gap-2">
                      <span className="font-semibold text-slate-900 truncate max-w-[220px]">
                        {hc.code}: {hc.title}
                      </span>
                      <span className="font-mono tabular-nums text-slate-600">
                        {hc.modCount} modul · {hc.vidCount} video · {hc.bookCount} darslik ·{' '}
                        {hc.enrolledCount} talaba
                      </span>
                    </div>
                  );
                })()
              ) : (
                <div className="flex flex-wrap items-center justify-between w-full gap-2">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-xs bg-indigo-600 inline-block" />
                      {courseChartMode === 'resources'
                        ? 'Modullar, topshiriq va testlar'
                        : 'Kursga biriktirilgan talabalar'}
                    </span>
                    {courseChartMode === 'resources' && (
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-xs bg-indigo-400 inline-block" />
                        Video va darsliklar
                      </span>
                    )}
                  </div>
                  <span className="text-slate-400">Kurs ustiga bosing</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Chart 2: Student Activity & Engagement */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-teal-600 shrink-0" />
              <h2 className="text-sm font-bold text-slate-900">
                O‘quvchilar Faolligi Monitoringi
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Jami faollik amallari:{' '}
              <span className="font-semibold text-slate-700 tabular-nums">{totalActivityEvents}</span>
              {' · '}
              Darslar:{' '}
              <span className="font-semibold text-slate-700 tabular-nums">
                {completedLessonsCount}/{totalLessonsCount}
              </span>
            </p>
          </div>

          {/* Mini Donut Ring Gauge for Attendance / Progress */}
          <div className="flex items-center gap-2.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
            <svg width="36" height="36" viewBox="0 0 80 80" className="-rotate-90 shrink-0">
              <circle
                cx="40"
                cy="40"
                r={radius}
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="8"
              />
              <circle
                cx="40"
                cy="40"
                r={radius}
                fill="none"
                stroke="#0d9488"
                strokeWidth="8"
                strokeDasharray={circumference}
                strokeDashoffset={strokeOffset}
                strokeLinecap="round"
              />
            </svg>
            <div className="leading-tight">
              <span className="text-xs font-bold text-slate-900 font-mono tabular-nums block">
                {avgAttendance}%
              </span>
              <span className="text-[10px] text-slate-500">O‘rtacha davomat</span>
            </div>
          </div>
        </div>

        {/* SVG Activity Breakdown Chart */}
        <div className="space-y-3">
          <div className="relative pt-2">
            <svg
              viewBox="0 0 420 155"
              className="w-full h-40 overflow-visible"
              role="img"
              aria-label="O'quvchilar faolligi grafigi"
            >
              {/* Gridlines */}
              {[0, 0.25, 0.5, 0.75, 1].map((step, i) => {
                const y = 125 - step * 105;
                const val = Math.round(maxActivityVal * step);
                return (
                  <g key={i}>
                    <line
                      x1="28"
                      y1={y}
                      x2="410"
                      y2={y}
                      stroke="#e2e8f0"
                      strokeDasharray={step === 0 ? undefined : '3 3'}
                      strokeWidth="1"
                    />
                    <text
                      x="22"
                      y={y + 3}
                      textAnchor="end"
                      className="fill-slate-400 text-[9px] font-mono tabular-nums"
                    >
                      {val}
                    </text>
                  </g>
                );
              })}

              {/* Activity trend polyline connecting bar tops */}
              <polyline
                fill="none"
                stroke="#94a3b8"
                strokeWidth="1.5"
                strokeDasharray="3 3"
                points={activitySeries
                  .map((item, idx) => {
                    const slotWidth = 372 / activitySeries.length;
                    const xCenter = 34 + idx * slotWidth + slotWidth / 2;
                    const h = item.value === 0 ? 4 : Math.max(6, (item.value / maxActivityVal) * 105);
                    return `${xCenter},${125 - h}`;
                  })
                  .join(' ')}
              />

              {/* Bars */}
              {activitySeries.map((item, idx) => {
                const slotWidth = 372 / activitySeries.length;
                const barWidth = 38;
                const xCenter = 34 + idx * slotWidth + slotWidth / 2;
                const x = xCenter - barWidth / 2;
                const barHeight =
                  item.value === 0 ? 4 : Math.max(8, (item.value / maxActivityVal) * 105);
                const y = 125 - barHeight;
                const isHovered = hoveredActivityIdx === idx;

                return (
                  <g
                    key={item.label}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredActivityIdx(idx)}
                    onMouseLeave={() => setHoveredActivityIdx(null)}
                  >
                    <rect
                      x={x}
                      y={y}
                      width={barWidth}
                      height={barHeight}
                      rx="5"
                      fill={item.value === 0 ? '#cbd5e1' : item.color}
                      opacity={isHovered ? 1 : 0.88}
                    />
                    <circle
                      cx={xCenter}
                      cy={y}
                      r={isHovered ? 4 : 2.5}
                      fill={item.value === 0 ? '#94a3b8' : item.color}
                    />
                    <text
                      x={xCenter}
                      y={y - 7}
                      textAnchor="middle"
                      className="fill-slate-700 text-[10px] font-bold font-mono tabular-nums"
                    >
                      {item.value}
                    </text>
                    <text
                      x={xCenter}
                      y={142}
                      textAnchor="middle"
                      className="fill-slate-600 text-[10px] font-medium"
                    >
                      {item.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
            {hoveredActivityIdx !== null ? (
              <div className="flex items-center justify-between w-full">
                <span className="font-semibold text-slate-900">
                  {activitySeries[hoveredActivityIdx].fullLabel}
                </span>
                <span className="font-mono font-bold tabular-nums text-slate-800">
                  {activitySeries[hoveredActivityIdx].value} ta qayd
                </span>
              </div>
            ) : students.length === 0 ? (
              <div className="flex items-center justify-between w-full gap-2">
                <span className="inline-flex items-center gap-1.5 text-slate-500">
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  Talabalar ro‘yxatdan o‘tib, test va topshiriqlarni bajargach faollik o‘sadi
                </span>
              </div>
            ) : (
              <div className="flex items-center justify-between w-full">
                <span>
                  Faol talabalar: <strong className="tabular-nums">{students.length}</strong> nafar
                </span>
                <button
                  type="button"
                  onClick={() => setActiveTab('analytics')}
                  className="font-semibold text-teal-700 hover:underline"
                >
                  Batafsil monitoring →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
