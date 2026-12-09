import React, { useState } from 'react';
import { useLms } from '../../context/LmsContext';
import { Assignment, AssignmentSubmission } from '../../types/lms';
import {
  FileCheck,
  Plus,
  Calendar,
  Award,
  CheckCircle,
  Clock,
  Trash2,
  Send,
  MessageSquare,
  File,
  Check,
  Search,
  Sparkles,
} from 'lucide-react';

export const AssignmentsManager: React.FC = () => {
  const {
    currentCourse,
    courseAssignments,
    submissions,
    addAssignment,
    deleteAssignment,
    gradeSubmission,
    submitStudentWork,
    groups,
    role,
  } = useLms();

  const [activeTabSub, setActiveTabSub] = useState<'assignments' | 'submissions'>('assignments');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedSubForGrading, setSelectedSubForGrading] = useState<AssignmentSubmission | null>(
    null
  );
  const [gradeInput, setGradeInput] = useState<number>(30);
  const [feedbackInput, setFeedbackInput] = useState<string>('');

  // Student submission form state
  const [activeAsgForStudentSubmit, setActiveAsgForStudentSubmit] = useState<Assignment | null>(
    null
  );
  const [studentNotes, setStudentNotes] = useState('');
  const [studentFileName, setStudentFileName] = useState('vazifa_yechimi.zip');

  // New assignment form state
  const [asgTitle, setAsgTitle] = useState('');
  const [asgTopic, setAsgTopic] = useState('2-Modul: Zamonaviy CSS3 va Layout');
  const [asgDesc, setAsgDesc] = useState('');
  const [asgInstructions, setAsgInstructions] = useState(
    'Figma dizayniga to‘liq mos kelishi kerak.\nSemantik HTML5 teglari qo‘llansin.\nGitHub havolasini yuboring.'
  );
  const [asgDueDate, setAsgDueDate] = useState('2026-10-20');
  const [asgMaxPoints, setAsgMaxPoints] = useState(30);

  if (!currentCourse) return null;

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!asgTitle.trim()) return;

    addAssignment({
      courseId: currentCourse.id,
      title: asgTitle,
      topicId: 'mod-2',
      topicTitle: asgTopic,
      description: asgDesc,
      instructions: asgInstructions
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      dueDate: asgDueDate,
      maxPoints: Number(asgMaxPoints),
      assignedGroupIds: groups.map((g) => g.id),
    });

    setIsAddModalOpen(false);
    setAsgTitle('');
    setAsgDesc('');
  };

  const handleOpenGradeModal = (sub: AssignmentSubmission) => {
    setSelectedSubForGrading(sub);
    setGradeInput(sub.score ?? sub.maxScore);
    setFeedbackInput(sub.teacherFeedback ?? 'Vazifa tekshirildi, aʼlo darajada bajarilgan.');
  };

  const handleSaveGrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSubForGrading) return;
    gradeSubmission(selectedSubForGrading.id, Number(gradeInput), feedbackInput);
    setSelectedSubForGrading(null);
  };

  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeAsgForStudentSubmit) return;
    submitStudentWork(activeAsgForStudentSubmit.id, studentNotes, studentFileName);
    setActiveAsgForStudentSubmit(null);
    setStudentNotes('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded bg-amber-600 text-white text-xs font-bold flex items-center justify-center">
              5
            </span>
            <h1 className="text-xl font-bold text-slate-900">Topshiriq berish va tekshirish</h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            "{currentCourse.title}" bo‘yicha amaliy vazifalar, muddatlar va talabalar ishlarini baholash
          </p>
        </div>

        {role === 'teacher' && (
          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-xs transition-colors shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Yangi Topshiriq Berish</span>
          </button>
        )}
      </div>

      {/* Tabs: Assignments list vs Submissions inbox */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          type="button"
          onClick={() => setActiveTabSub('assignments')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            activeTabSub === 'assignments'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          Topshiriqlar Ro‘yxati ({courseAssignments.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTabSub('submissions')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            activeTabSub === 'submissions'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          Talabalar Yuborgan Ishlar ({submissions.length})
        </button>
      </div>

      {/* View 1: Assignments list */}
      {activeTabSub === 'assignments' && (
        <div className="space-y-4">
          {courseAssignments.map((asg) => {
            const asgSubs = submissions.filter((s) => s.assignmentId === asg.id);
            const gradedCount = asgSubs.filter((s) => s.status === 'graded').length;

            return (
              <div
                key={asg.id}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs hover:border-slate-300 transition-all space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                        {asg.topicTitle}
                      </span>
                      <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> Muddat: {asg.dueDate}
                      </span>
                      <span className="text-xs text-indigo-600 font-semibold flex items-center gap-1">
                        <Award className="w-3 h-3" /> Maksimal ball: {asg.maxPoints}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 mt-2">{asg.title}</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{asg.description}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {role === 'student' ? (
                      <button
                        type="button"
                        onClick={() => setActiveAsgForStudentSubmit(asg)}
                        className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold shadow-xs"
                      >
                        Ishni topshirish
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveTabSub('submissions')}
                        className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-semibold transition-colors"
                      >
                        Natijalarni ko‘rish ({asgSubs.length})
                      </button>
                    )}

                    {role === 'teacher' && courseAssignments.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm(`"${asg.title}" topshirig‘ini o‘chirishni tasdiqlaysizmi?`)) {
                            deleteAssignment(asg.id);
                          }
                        }}
                        className="p-1.5 text-slate-400 hover:text-rose-600 rounded"
                        title="Topshiriqni o‘chirish"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Instructions list */}
                {asg.instructions && asg.instructions.length > 0 && (
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                    <p className="text-[11px] font-bold text-slate-700 mb-1.5">
                      Topshiriq talablari va ko‘rsatmalari:
                    </p>
                    <ul className="space-y-1">
                      {asg.instructions.map((inst, idx) => (
                        <li
                          key={idx}
                          className="text-xs text-slate-600 flex items-start gap-2 leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                          <span>{inst}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Submission progress */}
                <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <span>
                    Topshirgan talabalar:{' '}
                    <strong className="text-slate-800 tabular-nums">{asgSubs.length}</strong> nafar
                  </span>
                  <span>
                    Tekshirilgan:{' '}
                    <strong className="text-emerald-600 tabular-nums">{gradedCount}</strong> ta
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* View 2: Submissions inbox */}
      {activeTabSub === 'submissions' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Kelib tushgan yechimlar ro‘yxati
              </h3>
              <p className="text-[11px] text-slate-500">
                Talabalar yuklagan fayllar va o‘qituvchi taqrizi
              </p>
            </div>
            <span className="text-xs text-slate-500 font-medium">
              Jami: {submissions.length} ta yechim
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {submissions.length === 0 ? (
              <div className="p-12 text-center text-xs text-slate-400">
                Hozircha hech qaysi talaba vazifa yechimini topshirmagan. Talabalar o‘z shaxsiy kabineti orqali ishlarini yuklagach, ular ushbu ro‘yxatda tekshirish uchun ko‘rinadi.
              </div>
            ) : (
              submissions.map((sub) => {
                const asg = courseAssignments.find((a) => a.id === sub.assignmentId);
                return (
                  <div
                    key={sub.id}
                    className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-bold text-slate-900">{sub.studentName}</span>
                        <span className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                          {sub.studentGroup}
                        </span>
                        <span className="text-xs text-slate-500">· {asg?.title}</span>
                        {sub.status === 'graded' ? (
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded flex items-center gap-1">
                            <Check className="w-3 h-3" /> Baholangan: {sub.score} / {sub.maxScore}
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded flex items-center gap-1">
                            <Clock className="w-3 h-3" /> Tekshirilishi kerak
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-600 italic">"{sub.studentNotes}"</p>

                      <div className="flex items-center gap-3 text-[11px] text-slate-400">
                        <span className="flex items-center gap-1 font-mono">
                          <File className="w-3 h-3 text-slate-400" />
                          {sub.fileName}
                        </span>
                        <span>·</span>
                        <span>Topshirildi: {sub.submittedAt}</span>
                      </div>

                      {sub.teacherFeedback && (
                        <div className="p-2 rounded bg-indigo-50/60 border border-indigo-100 text-[11px] text-indigo-900 mt-1">
                          <strong>Ustoz fikri:</strong> {sub.teacherFeedback}
                        </div>
                      )}
                    </div>

                    <div className="shrink-0">
                      <button
                        type="button"
                        onClick={() => handleOpenGradeModal(sub)}
                        className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                          sub.status === 'graded'
                            ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                            : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-xs'
                        }`}
                      >
                        {sub.status === 'graded' ? 'Ballni yangilash' : 'Baholash'}
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Modal: Grade Submission */}
      {selectedSubForGrading && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Talaba ishini baholash</h3>
                <p className="text-xs text-slate-500">
                  {selectedSubForGrading.studentName} ({selectedSubForGrading.studentGroup})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSubForGrading(null)}
                className="text-slate-400 hover:text-slate-600 font-bold"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSaveGrade} className="p-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Qo‘yiladigan ball (Maksimal: {selectedSubForGrading.maxScore}) *
                </label>
                <input
                  type="number"
                  min="0"
                  max={selectedSubForGrading.maxScore}
                  required
                  value={gradeInput}
                  onChange={(e) => setGradeInput(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-bold font-mono text-slate-900 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  O‘qituvchi taqrizi va tavsiyalari (Feedback)
                </label>
                <textarea
                  rows={3}
                  value={feedbackInput}
                  onChange={(e) => setFeedbackInput(e.target.value)}
                  placeholder="Talabaga tavsiyalar, kamchiliklar va ijobiy jihatlar..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedSubForGrading(null)}
                  className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-600"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold"
                >
                  Bahoni Jurnalga Yozish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Student Submit Assignment */}
      {activeAsgForStudentSubmit && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Vazifa yechimini topshirish</h3>
                <p className="text-xs text-slate-500">{activeAsgForStudentSubmit.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveAsgForStudentSubmit(null)}
                className="text-slate-400 hover:text-slate-600 font-bold"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleStudentSubmit} className="p-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Izoh yoki GitHub havolasi *
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Loyiha tavsifi, GitHub repozitoriya havolasi yoki izoh..."
                  value={studentNotes}
                  onChange={(e) => setStudentNotes(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Yuklanadigan fayl nomi (arxiv yoki kod)
                </label>
                <input
                  type="text"
                  value={studentFileName}
                  onChange={(e) => setStudentFileName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveAsgForStudentSubmit(null)}
                  className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-600"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold"
                >
                  Topshirish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Create Assignment */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-lg w-full border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">Yangi Topshiriq Berish</h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 font-bold"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleCreateAssignment} className="p-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Topshiriq nomi *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: 3-Topshiriq: REST API Integratsiyasi"
                  value={asgTitle}
                  onChange={(e) => setAsgTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Topshirish muddati (Dedlayn)
                  </label>
                  <input
                    type="date"
                    required
                    value={asgDueDate}
                    onChange={(e) => setAsgDueDate(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Maksimal ball
                  </label>
                  <input
                    type="number"
                    value={asgMaxPoints}
                    onChange={(e) => setAsgMaxPoints(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Topshiriq maqsadi
                </label>
                <textarea
                  rows={2}
                  placeholder="Ushbu vazifani bajarish orqali talaba nimalarni mustahkamlaydi..."
                  value={asgDesc}
                  onChange={(e) => setAsgDesc(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Qo‘shimcha talablar (Har bir satrda bittadan ko‘rsatma)
                </label>
                <textarea
                  rows={3}
                  value={asgInstructions}
                  onChange={(e) => setAsgInstructions(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-indigo-500 font-mono"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-600"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold"
                >
                  Topshiriqni Eʼlon Qilish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
