import React from 'react';
import { useLms } from '../context/LmsContext';
import {
  GraduationCap,
  Bell,
  BookOpen,
  UserCheck,
  ChevronDown,
  Layers,
  Sparkles,
  LogOut,
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    role,
    setRole,
    activeTab,
    setActiveTab,
    courses,
    selectedCourseId,
    setSelectedCourseId,
    currentCourse,
    notification,
    currentUser,
    logout,
  } = useLms();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      {/* Toast notification banner */}
      {notification && (
        <div className="bg-indigo-600 text-white text-xs py-1.5 px-4 text-center font-medium flex items-center justify-center gap-2 transition-all">
          <Sparkles className="w-3.5 h-3.5 animate-spin" />
          <span>{notification}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-sm shadow-indigo-200">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <span className="text-base font-bold tracking-tight text-slate-900 block leading-tight">
              TaʼlimPro <span className="text-indigo-600 font-semibold text-xs tracking-normal px-1 py-0.5 rounded bg-indigo-50 border border-indigo-100 ml-1">LMS</span>
            </span>
            <span className="text-[11px] text-slate-500 hidden sm:block">O‘qituvchi va Talabalar Platformasi</span>
          </div>
        </div>

        {/* Zone 2: Course Selector & Quick Navigation */}
        <div className="flex items-center gap-2 flex-1 max-w-md mx-2">
          <div className="relative w-full">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50/80 text-xs text-slate-700 hover:border-slate-300 transition-colors">
              <Layers className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span className="text-slate-500 shrink-0 font-medium">Faol kurs:</span>
              <select
                value={selectedCourseId}
                onChange={(e) => setSelectedCourseId(e.target.value)}
                className="bg-transparent font-semibold text-slate-900 border-none outline-none cursor-pointer w-full truncate pr-4 text-xs"
              >
                {courses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.code} — {course.title}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3 h-3 text-slate-400 absolute right-2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Zone 3: Role Controls & User Profile */}
        <div className="flex items-center gap-3 shrink-0">
          {currentUser?.role === 'teacher' ? (
            <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs">
              {currentUser.isAdmin && (
                <button
                  type="button"
                  onClick={() => setActiveTab('admin')}
                  className={`px-2.5 py-1.5 rounded-md font-medium transition-all whitespace-nowrap shrink-0 ${
                    activeTab === 'admin'
                      ? 'bg-slate-900 text-white shadow-xs font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                  title="Admin O‘qituvchi Paneli (Kamchiliklarni tuzatish va boshqarish)"
                >
                  Admin Paneli
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setRole('teacher');
                  if (activeTab === 'admin') setActiveTab('overview');
                }}
                className={`px-2.5 py-1.5 rounded-md font-medium transition-all whitespace-nowrap shrink-0 ${
                  role === 'teacher' && activeTab !== 'admin'
                    ? 'bg-white text-indigo-700 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="O‘qituvchi boshqaruv rejimi"
              >
                O‘qituvchi
              </button>
              <button
                type="button"
                onClick={() => {
                  setRole('student');
                  if (activeTab === 'admin') setActiveTab('overview');
                }}
                className={`px-2.5 py-1.5 rounded-md font-medium transition-all whitespace-nowrap shrink-0 ${
                  role === 'student'
                    ? 'bg-white text-emerald-700 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Talaba ko‘rinishi sinovi"
              >
                Talaba ko‘rinishi
              </button>
            </div>
          ) : (
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1.5 rounded-lg border border-emerald-200 whitespace-nowrap shrink-0">
              Talaba kabineti
            </span>
          )}

          {/* Profile and logout */}
          <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
              <img
                src={
                  currentUser?.avatar ||
                  (role === 'teacher'
                    ? (currentCourse?.instructor.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150')
                    : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150')
                }
                alt="Avatar"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="hidden lg:block text-left max-w-[140px]">
              <p className="text-xs font-semibold text-slate-900 leading-tight truncate">
                {currentUser?.fullName || (role === 'teacher' ? 'O‘qituvchi' : 'Talaba')}
              </p>
              <p className="text-[10px] text-slate-500 leading-tight truncate">
                {currentUser?.isAdmin
                  ? 'Admin O‘qituvchi'
                  : currentUser?.groupName
                  ? `${currentUser.groupName} guruhi`
                  : currentUser?.department
                  ? currentUser.department
                  : role === 'teacher'
                  ? 'O‘qituvchi'
                  : 'Talaba'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                if (confirm('LMS tizimidan chiqishni (logout) tasdiqlaysizmi? Qayta kirish uchun parol so‘raladi.')) {
                  logout();
                }
              }}
              className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors ml-1"
              title="Tizimdan chiqish (Logout)"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
