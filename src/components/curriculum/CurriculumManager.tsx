import React, { useState } from 'react';
import { useLms } from '../../context/LmsContext';
import { ModuleTopic, Lesson } from '../../types/lms';
import {
  Plus,
  FileText,
  Video,
  BookOpen,
  FileCheck,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Trash2,
  Edit2,
  Clock,
  Check,
  Layers,
  Sparkles,
} from 'lucide-react';

export const CurriculumManager: React.FC = () => {
  const {
    currentCourse,
    courseModules,
    addModule,
    updateModule,
    deleteModule,
    addLesson,
    deleteLesson,
    toggleLessonCompleted,
    role,
    setActiveTab,
    setActiveBookForReading,
    eBooks,
    setActiveVideoForWatching,
    videos,
  } = useLms();

  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    'mod-1': true,
    'mod-2': true,
    'mod-3': true,
  });

  const [isAddModuleOpen, setIsAddModuleOpen] = useState(false);
  const [moduleTitle, setModuleTitle] = useState('');
  const [moduleDesc, setModuleDesc] = useState('');

  // Add lesson modal state
  const [activeModuleForLesson, setActiveModuleForLesson] = useState<string | null>(null);
  const [lessonTitle, setLessonTitle] = useState('');
  const [lessonType, setLessonType] = useState<Lesson['type']>('lecture');
  const [lessonDuration, setLessonDuration] = useState(30);
  const [lessonContent, setLessonContent] = useState('');

  // Preview lesson modal
  const [selectedLessonForPreview, setSelectedLessonForPreview] = useState<Lesson | null>(null);

  // Edit module modal
  const [editingModule, setEditingModule] = useState<ModuleTopic | null>(null);
  const [editModTitle, setEditModTitle] = useState('');
  const [editModDesc, setEditModDesc] = useState('');

  const canManage = role === 'teacher' || role === 'admin';

  if (!currentCourse) return null;

  const toggleExpand = (modId: string) => {
    setExpandedModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  };

  const handleCreateModule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!moduleTitle.trim()) return;
    addModule(currentCourse.id, moduleTitle, moduleDesc);
    setModuleTitle('');
    setModuleDesc('');
    setIsAddModuleOpen(false);
  };

  const handleCreateLesson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeModuleForLesson || !lessonTitle.trim()) return;

    addLesson(activeModuleForLesson, {
      title: lessonTitle,
      type: lessonType,
      durationMinutes: Number(lessonDuration),
      content: lessonContent,
    });

    setLessonTitle('');
    setLessonContent('');
    setActiveModuleForLesson(null);
  };

  const getLessonIcon = (type: Lesson['type']) => {
    switch (type) {
      case 'video':
        return <Video className="w-4 h-4 text-rose-600" />;
      case 'reading':
        return <BookOpen className="w-4 h-4 text-purple-600" />;
      case 'assignment':
        return <FileCheck className="w-4 h-4 text-amber-600" />;
      case 'quiz':
        return <CheckCircle2 className="w-4 h-4 text-emerald-600" />;
      default:
        return <FileText className="w-4 h-4 text-blue-600" />;
    }
  };

  const getLessonTypeLabel = (type: Lesson['type']) => {
    switch (type) {
      case 'video':
        return 'Video Dars';
      case 'reading':
        return 'Darslik Mutolaasi';
      case 'assignment':
        return 'Amaliy Topshiriq';
      case 'quiz':
        return 'Nazorat Testi';
      default:
        return 'Maʼruza Matni';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
              2
            </span>
            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">Mavzularni joylashtirish (Sillabus)</h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            "{currentCourse.title}" kursi bo‘yicha o‘quv modullari, maʼruzalar va dars rejasi
          </p>
        </div>

        {canManage && (
          <button
            type="button"
            onClick={() => setIsAddModuleOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-xs transition-colors shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Yangi Mavzu (Modul) Qo‘shish</span>
          </button>
        )}
      </div>

      {/* Course Info Summary Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800/70 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-900 dark:text-slate-100 block">{currentCourse.title}</span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Jami {courseModules.length} ta mavzu moduli ·{' '}
              {courseModules.reduce((acc, m) => acc + m.lessons.length, 0)} ta o‘quv mashg‘uloti
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
          <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
            <Check className="w-3.5 h-3.5" /> Sillabus tasdiqlangan
          </span>
        </div>
      </div>

      {/* Modules List */}
      <div className="space-y-4">
        {courseModules.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center space-y-3">
            <Layers className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto" />
            <div>
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Ushbu kursga hali mavzular joylanmagan
              </p>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1 max-w-md mx-auto">
                Har bir o‘qituvchi o‘z fanining mavzulari va dars rejalarini mustaqil ravishda joylashtiradi.
              </p>
            </div>
            {canManage && (
              <button
                type="button"
                onClick={() => setIsAddModuleOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>O‘z mavzungizni joylash</span>
              </button>
            )}
          </div>
        ) : (
          courseModules.map((module) => {
            const isExpanded = expandedModules[module.id] ?? true;
            return (
              <div
                key={module.id}
                className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xs transition-all"
              >
                {/* Module Header Bar */}
                <div className="p-4 bg-slate-50/80 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                  <div
                    onClick={() => toggleExpand(module.id)}
                    className="flex items-center gap-3 cursor-pointer flex-1 select-none"
                  >
                    <button type="button" className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronRight className="w-4 h-4" />
                      )}
                    </button>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold text-slate-900 dark:text-slate-100">{module.title}</span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400">
                          · {module.lessons.length} ta dars
                        </span>
                        {module.createdBy && (
                          <span className="text-[10px] text-indigo-700 dark:text-indigo-400 font-medium">
                            · Joyladi: {module.createdBy}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                        {module.description}
                      </p>
                    </div>
                  </div>

                  {canManage && (
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setActiveModuleForLesson(module.id)}
                        className="px-2.5 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 hover:border-indigo-200 dark:hover:border-indigo-700 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors inline-flex items-center gap-1.5"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Dars qo‘shish</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingModule(module);
                          setEditModTitle(module.title);
                          setEditModDesc(module.description);
                        }}
                        className="p-1.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                        title="Mavzuni tahrirlash"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm(`"${module.title}" modulini o‘chirishni xohlaysizmi?`)) {
                            deleteModule(module.id);
                          }
                        }}
                        className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                        title="Modulni o‘chirish"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Lessons inside Module */}
                {isExpanded && (
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {module.lessons.length === 0 ? (
                      <div className="p-4 text-center text-xs text-slate-400 dark:text-slate-500">
                        Ushbu modulda hozircha darslar mavjud emas. "Dars qo‘shish" tugmasini bosing.
                      </div>
                    ) : (
                      module.lessons.map((lesson, lIdx) => (
                        <div
                          key={lesson.id}
                          className="p-3.5 sm:px-5 flex items-center justify-between gap-3 hover:bg-slate-50/60 dark:hover:bg-slate-800/50 transition-colors"
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <button
                              type="button"
                              onClick={() => toggleLessonCompleted(lesson.id)}
                              className={`w-5 h-5 rounded-md border flex items-center justify-center mt-0.5 transition-colors shrink-0 ${
                                lesson.completed
                                  ? 'bg-emerald-600 border-emerald-600 text-white'
                                  : 'border-slate-300 dark:border-slate-600 hover:border-slate-400 dark:hover:border-slate-500 text-transparent'
                              }`}
                              title={lesson.completed ? 'O‘zlashtirildi' : 'O‘zlashtirilmagan'}
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>

                            <div className="min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="p-1 rounded bg-slate-100 dark:bg-slate-800">{getLessonIcon(lesson.type)}</span>
                                <span
                                  onClick={() => setSelectedLessonForPreview(lesson)}
                                  className={`text-xs font-semibold cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors ${
                                    lesson.completed ? 'text-slate-500 dark:text-slate-400 line-through' : 'text-slate-900 dark:text-slate-100'
                                  }`}
                                >
                                  {lesson.title}
                                </span>
                                <span className="text-[10px] text-slate-400 dark:text-slate-500">
                                  {getLessonTypeLabel(lesson.type)}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                                {lesson.content}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <span className="text-[11px] text-slate-400 dark:text-slate-500 flex items-center gap-1 font-mono">
                              <Clock className="w-3 h-3" />
                              {lesson.durationMinutes} daq
                            </span>

                            {/* Direct Action based on type */}
                            {lesson.type === 'reading' && (
                              <button
                                type="button"
                                onClick={() => {
                                  const bk = eBooks.find((b) => b.id === lesson.resourceId) || eBooks[0];
                                  setActiveBookForReading(bk);
                                  setActiveTab('textbooks');
                                }}
                                className="px-2.5 py-1 text-[11px] font-semibold bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 hover:bg-purple-100 dark:hover:bg-purple-900/60 rounded-md"
                              >
                                Mutolaa qilish
                              </button>
                            )}

                            {lesson.type === 'video' && (
                              <button
                                type="button"
                                onClick={() => {
                                  const vid = videos.find((v) => v.id === lesson.resourceId) || videos[0];
                                  setActiveVideoForWatching(vid);
                                  setActiveTab('videos');
                                }}
                                className="px-2.5 py-1 text-[11px] font-semibold bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/60 rounded-md"
                              >
                                Videoni ko‘rish
                              </button>
                            )}

                            {lesson.type === 'assignment' && (
                              <button
                                type="button"
                                onClick={() => setActiveTab('assignments')}
                                className="px-2.5 py-1 text-[11px] font-semibold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/60 rounded-md"
                              >
                                Vazifani ko‘rish
                              </button>
                            )}

                            {lesson.type === 'quiz' && (
                              <button
                                type="button"
                                onClick={() => setActiveTab('quizzes')}
                                className="px-2.5 py-1 text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 rounded-md"
                              >
                                Testga o‘tish
                              </button>
                            )}

                            {canManage && (
                              <button
                                type="button"
                                onClick={() => deleteLesson(module.id, lesson.id)}
                                className="p-1 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded"
                                title="Darsni o‘chirish"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Modal: Add Module */}
      {isAddModuleOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl max-w-md w-full border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Yangi Mavzu Moduli Qo‘shish</h3>
              <button
                type="button"
                onClick={() => setIsAddModuleOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleCreateModule} className="p-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Mavzu sarlavhasi *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: 4-Modul: React State Management va Hooks"
                  value={moduleTitle}
                  onChange={(e) => setModuleTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Qisqacha taʼrif / Mazmuni
                </label>
                <textarea
                  rows={3}
                  placeholder="Ushbu modulda o‘rganiladigan asosiy tushunchalar..."
                  value={moduleDesc}
                  onChange={(e) => setModuleDesc(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModuleOpen(false)}
                  className="px-3 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold"
                >
                  Qo‘shish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Add Lesson */}
      {activeModuleForLesson && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl max-w-md w-full border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Modulga Dars Qo‘shish</h3>
              <button
                type="button"
                onClick={() => setActiveModuleForLesson(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleCreateLesson} className="p-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Dars mavzusi / Nomi *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: useState va useEffect hooklari bilan ishlash"
                  value={lessonTitle}
                  onChange={(e) => setLessonTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Dars turi
                  </label>
                  <select
                    value={lessonType}
                    onChange={(e) => setLessonType(e.target.value as Lesson['type'])}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="lecture">Maʼruza Matni</option>
                    <option value="video">Video Dars</option>
                    <option value="reading">Darslik Mutolaasi</option>
                    <option value="assignment">Amaliy Topshiriq</option>
                    <option value="quiz">Nazorat Testi</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Vaqti (daqiqa)
                  </label>
                  <input
                    type="number"
                    min="5"
                    max="180"
                    value={lessonDuration}
                    onChange={(e) => setLessonDuration(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Dars maʼlumoti / Ko‘rsatma
                </label>
                <textarea
                  rows={3}
                  placeholder="Darsning qisqacha mazmuni va talaba nimalarni bajarishi lozimligi..."
                  value={lessonContent}
                  onChange={(e) => setLessonContent(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveModuleForLesson(null)}
                  className="px-3 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold"
                >
                  Darsni Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Lesson Details Preview Modal */}
      {selectedLessonForPreview && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl max-w-lg w-full border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {getLessonIcon(selectedLessonForPreview.type)}
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{selectedLessonForPreview.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLessonForPreview(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold"
              >
                ×
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 pb-2 border-b border-slate-100 dark:border-slate-800">
                <span>Turi: {getLessonTypeLabel(selectedLessonForPreview.type)}</span>
                <span>·</span>
                <span>Davomiyligi: {selectedLessonForPreview.durationMinutes} daqiqa</span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {selectedLessonForPreview.content}
              </p>
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedLessonForPreview(null)}
                  className="px-4 py-1.5 bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold"
                >
                  Yopish
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Edit Module */}
      {editingModule && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl max-w-md w-full border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Mavzu Modulini Tahrirlash</h3>
              <button
                type="button"
                onClick={() => setEditingModule(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold"
              >
                ×
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!editModTitle.trim()) return;
                updateModule(editingModule.id, editModTitle.trim(), editModDesc.trim());
                setEditingModule(null);
              }}
              className="p-4 space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Modul / Mavzu nomi *
                </label>
                <input
                  type="text"
                  required
                  value={editModTitle}
                  onChange={(e) => setEditModTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Qisqacha tavsif
                </label>
                <textarea
                  rows={3}
                  value={editModDesc}
                  onChange={(e) => setEditModDesc(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingModule(null)}
                  className="px-3 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold"
                >
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
