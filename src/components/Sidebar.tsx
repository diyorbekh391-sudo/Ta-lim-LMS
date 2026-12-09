import React, { useState } from 'react';
import { useLms, LmsNavTab } from '../context/LmsContext';
import { PlatformIssue } from '../types/lms';
import {
  LayoutDashboard,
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
  Sparkles,
  ShieldAlert,
  Bug,
  X,
} from 'lucide-react';

interface NavItem {
  id: LmsNavTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  tagNumber: number; // 1 to 10 matching user's image checklist
  badge?: string;
}

export const Sidebar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    role,
    setRole,
    currentUser,
    issues,
    reportIssue,
    courseModules,
    courseEBooks,
    courseVideos,
    courseAssignments,
    courseQuizzes,
    groups,
    courseGradebook,
    messages,
  } = useLms();

  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
  const [issueTitle, setIssueTitle] = useState('');
  const [issueDesc, setIssueDesc] = useState('');
  const [issueCat, setIssueCat] = useState<PlatformIssue['category']>('texnik');
  const [issuePriority, setIssuePriority] = useState<PlatformIssue['priority']>('o‘rta');

  const openIssuesCount = issues.filter((i) => i.status !== 'tuzatildi').length;

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!issueTitle.trim() || !issueDesc.trim()) return;
    reportIssue({
      title: issueTitle.trim(),
      description: issueDesc.trim(),
      category: issueCat,
      priority: issuePriority,
    });
    setIssueTitle('');
    setIssueDesc('');
    setIsIssueModalOpen(false);
  };

  const navItems: NavItem[] = [
    {
      id: 'courses',
      label: 'Kurs yaratish',
      icon: PlusCircle,
      tagNumber: 1,
    },
    {
      id: 'curriculum',
      label: 'Mavzularni joylashtirish',
      icon: FileText,
      tagNumber: 2,
      badge: `${courseModules.length}`,
    },
    {
      id: 'textbooks',
      label: 'Elektron darslik berish',
      icon: BookOpen,
      tagNumber: 3,
      badge: `${courseEBooks.length}`,
    },
    {
      id: 'videos',
      label: 'Video joylashtirish',
      icon: Video,
      tagNumber: 4,
      badge: `${courseVideos.length}`,
    },
    {
      id: 'assignments',
      label: 'Topshiriq berish',
      icon: FileCheck,
      tagNumber: 5,
      badge: `${courseAssignments.length}`,
    },
    {
      id: 'quizzes',
      label: 'Test tashkil qilish',
      icon: CheckCircle2,
      tagNumber: 6,
      badge: `${courseQuizzes.length}`,
    },
    {
      id: 'groups',
      label: 'Talabalarni guruhlash',
      icon: Users2,
      tagNumber: 7,
      badge: `${groups.length}`,
    },
    {
      id: 'gradebook',
      label: 'Baholash (Jurnal)',
      icon: BarChart3,
      tagNumber: 8,
      badge: `${courseGradebook.length}`,
    },
    {
      id: 'analytics',
      label: 'O‘quv natijalarini kuzatish',
      icon: Eye,
      tagNumber: 9,
    },
    {
      id: 'communication',
      label: 'Talabalar bilan muloqot',
      icon: MessageSquare,
      tagNumber: 10,
      badge: `${messages.length}`,
    },
  ];

  return (
    <aside className="w-64 lg:w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 shrink-0 flex flex-col justify-between h-[calc(100vh-4rem)] sticky top-16 select-none overflow-y-auto transition-colors">
      <div className="p-3 space-y-1.5">
        {/* Top overview button */}
        <button
          type="button"
          onClick={() => setActiveTab('overview')}
          className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'overview'
              ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-xs'
              : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <LayoutDashboard className="w-4 h-4 shrink-0" />
          <span className="truncate">Asosiy Boshqaruv Paneli</span>
        </button>

        {/* Admin Panel button (Only for designated Admin teacher) */}
        {currentUser?.isAdmin && (
          <button
            type="button"
            onClick={() => setActiveTab('admin')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'admin'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700'
            }`}
          >
            <div className="flex items-center gap-2.5 truncate">
              <ShieldAlert className={`w-4 h-4 shrink-0 ${activeTab === 'admin' ? 'text-white' : 'text-indigo-600 dark:text-indigo-400'}`} />
              <span className="truncate">Admin Paneli</span>
            </div>
            <span
              className={`text-[10px] px-1.5 py-0.2 rounded font-bold tabular-nums shrink-0 ${
                activeTab === 'admin'
                  ? 'bg-indigo-700 text-white'
                  : openIssuesCount > 0
                  ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                  : 'bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300'
              }`}
            >
              {openIssuesCount > 0 ? `${openIssuesCount} kamchilik` : 'Admin'}
            </span>
          </button>
        )}

        {/* Section title matching user prompt */}
        <div className="px-3 pt-2 pb-1.5 flex items-center justify-between">
          <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            O‘qituvchi Imkoniyatlari
          </p>
          <span className="text-[10px] text-indigo-600 dark:text-indigo-300 font-bold bg-indigo-50 dark:bg-indigo-950/70 px-1.5 py-0.5 rounded">
            10/10 tayyor
          </span>
        </div>

        {/* Nav items list */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all group ${
                  isActive
                    ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-900 dark:text-indigo-200 font-semibold border border-indigo-200 dark:border-indigo-800/70'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-5 h-5 rounded-md text-[10px] flex items-center justify-center font-bold tabular-nums shrink-0 transition-colors ${
                      isActive
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:bg-slate-200 dark:group-hover:bg-slate-700'
                    }`}
                  >
                    {item.tagNumber}
                  </span>
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-colors ${
                      isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200'
                    }`}
                  />
                  <span className="truncate text-left">{item.label}</span>
                </div>

                {item.badge && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums font-semibold shrink-0 ml-1.5 ${
                      isActive
                        ? 'bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-200'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:bg-slate-200 dark:group-hover:bg-slate-700'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Role Notice & Report Issue Footer */}
      <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/80 space-y-2">
        <div className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 text-xs">
          <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200 font-medium mb-1">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>
              Rejim:{' '}
              {currentUser?.isAdmin && activeTab === 'admin'
                ? 'Admin O‘qituvchi'
                : role === 'teacher' || role === 'admin'
                ? 'O‘qituvchi'
                : 'Talaba'}
            </span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
            {role === 'teacher' || role === 'admin'
              ? 'Siz kurs yaratish, o‘z mavzularingizni joylash va talabalarni baholash huquqiga egasiz.'
              : 'Siz talaba sifatida darsliklarni o‘qishingiz, test yechishingiz va topshiriq yuklashingiz mumkin.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsIssueModalOpen(true)}
          className="w-full py-2 px-3 bg-white dark:bg-slate-800 hover:bg-amber-50 dark:hover:bg-amber-950/50 text-slate-700 dark:text-slate-200 hover:text-amber-800 dark:hover:text-amber-300 border border-slate-200 dark:border-slate-700 hover:border-amber-200 dark:hover:border-amber-800 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
        >
          <Bug className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
          <span>Kamchilik haqida xabar berish</span>
        </button>
      </div>

      {/* Modal: Report Platform Issue to Admin Teacher */}
      {isIssueModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 dark:bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl max-w-md w-full border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bug className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Platforma kamchiligini yuborish</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsIssueModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleReportSubmit} className="p-4 space-y-3">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Kuzatilgan xatolik yoki taklif Admin o‘qituvchi paneliga yuboriladi va tuzatiladi.
              </p>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Kamchilik sarlavhasi *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: Zoom havolasi ochilmadi yoki test vaqti kam"
                  value={issueTitle}
                  onChange={(e) => setIssueTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Bo‘lim</label>
                  <select
                    value={issueCat}
                    onChange={(e) => setIssueCat(e.target.value as PlatformIssue['category'])}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    <option value="texnik">Texnik nosozlik</option>
                    <option value="kontent">Mavzular / Kontent</option>
                    <option value="zoom">Zoom dars xonasi</option>
                    <option value="baholash">Baholash / Testlar</option>
                    <option value="foydalanuvchi">Hisob / Guruhlar</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Muhimligi</label>
                  <select
                    value={issuePriority}
                    onChange={(e) => setIssuePriority(e.target.value as PlatformIssue['priority'])}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    <option value="past">Past</option>
                    <option value="o‘rta">O‘rta</option>
                    <option value="yuqori">Yuqori</option>
                    <option value="kritik">Kritik (Shoshilinch)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Batafsil tavsif *
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Qaysi bo‘limda va qanday holatda muammo kuzatilganini yozing..."
                  value={issueDesc}
                  onChange={(e) => setIssueDesc(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsIssueModalOpen(false)}
                  className="px-3 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold"
                >
                  Adminga yuborish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </aside>
  );
};
