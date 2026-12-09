import React, { useState } from 'react';
import { useLms } from '../../context/LmsContext';
import { StudentGroup, Student } from '../../types/lms';
import {
  Users2,
  Plus,
  Search,
  UserCheck,
  Mail,
  Phone,
  ArrowRightLeft,
  Trash2,
  Edit2,
  Check,
  Building,
  Video,
  ExternalLink,
  Copy,
  Play,
  Square,
  CalendarClock,
} from 'lucide-react';

export const GroupManager: React.FC = () => {
  const {
    groups,
    students,
    addGroup,
    deleteGroup,
    assignStudentToGroup,
    setActiveZoomGroupId,
    startGroupZoomLesson,
    endGroupZoomLesson,
    role,
  } = useLms();

  const [copiedZoomId, setCopiedZoomId] = useState<string | null>(null);

  const [selectedGroupId, setSelectedGroupId] = useState<string>(groups[0]?.id || 'grp-412');
  const [isAddGroupModalOpen, setIsAddGroupModalOpen] = useState(false);
  const [searchStudent, setSearchStudent] = useState('');

  // Reassign modal state
  const [studentToReassign, setStudentToReassign] = useState<Student | null>(null);
  const [targetGroupId, setTargetGroupId] = useState<string>('');

  // Form state
  const [newGroupName, setNewGroupName] = useState('');
  const [newGroupCode, setNewGroupCode] = useState('');
  const [newFaculty, setNewFaculty] = useState('Kompyuter Injiniringi');
  const [newSemester, setNewSemester] = useState(4);
  const [newMentor, setNewMentor] = useState('Assistent O‘qituvchi');

  const selectedGroup = groups.find((g) => g.id === selectedGroupId) || groups[0];

  const groupStudents = students.filter((s) => s.groupId === selectedGroupId);

  const filteredStudents = groupStudents.filter(
    (s) =>
      s.fullName.toLowerCase().includes(searchStudent.toLowerCase()) ||
      s.email.toLowerCase().includes(searchStudent.toLowerCase())
  );

  const handleCreateGroup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGroupName.trim() || !newGroupCode.trim()) return;

    addGroup({
      name: newGroupName,
      code: newGroupCode,
      faculty: newFaculty,
      semester: Number(newSemester),
      academicYear: '2025-2026',
      mentorName: newMentor,
      accentColor: 'indigo',
    });

    setIsAddGroupModalOpen(false);
    setNewGroupName('');
    setNewGroupCode('');
  };

  const handleReassignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentToReassign || !targetGroupId) return;
    assignStudentToGroup(studentToReassign.id, targetGroupId);
    setStudentToReassign(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded bg-cyan-600 text-white text-xs font-bold flex items-center justify-center">
              7
            </span>
            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Talabalarni guruhlash va taqsimlash
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Akademik guruhlar, oqimlar, guruh murabbiylari va talabalar ro‘yxati
          </p>
        </div>

        {(role === 'teacher' || role === 'admin') && (
          <button
            type="button"
            onClick={() => setIsAddGroupModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-xs transition-colors shrink-0 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Yangi Guruh Yaratish</span>
          </button>
        )}
      </div>

      {/* Two Column Layout: Groups on Left, Students on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Groups list */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
              Akademik Guruhlar ({groups.length})
            </h3>
          </div>

          <div className="space-y-2">
            {groups.map((grp) => {
              const isSelected = grp.id === selectedGroupId;
              const count = students.filter((s) => s.groupId === grp.id).length;

              return (
                <div
                  key={grp.id}
                  onClick={() => setSelectedGroupId(grp.id)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-indigo-50/80 dark:bg-indigo-950/50 border-indigo-400 dark:border-indigo-500 shadow-2xs ring-1 ring-indigo-400 dark:ring-indigo-500'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-slate-100">{grp.code}</span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800 px-1.5 py-0.2 rounded border border-slate-200 dark:border-slate-700">
                        {grp.semester}-semestr
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{grp.name}</p>
                    <div className="flex items-center gap-1.5 text-[11px] mt-1">
                      <span className="text-slate-400 dark:text-slate-500">Murabbiy: {grp.mentorName}</span>
                      <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
                      <span
                        className={`font-medium inline-flex items-center gap-1 ${
                          grp.zoomSession?.isLive
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-blue-600 dark:text-blue-400'
                        }`}
                      >
                        <Video className="w-3 h-3" />
                        {grp.zoomSession?.isLive ? 'Zoom jonli' : 'Zoom tayyor'}
                      </span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                      {count} nafar
                    </span>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 block">talaba</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Students & Zoom Lesson inside Selected Group */}
        <div className="lg:col-span-2 min-w-0 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{selectedGroup?.name}</h3>
                <span className="text-xs font-semibold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded shrink-0">
                  {selectedGroup?.code}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Fakultet: {selectedGroup?.faculty} · {selectedGroup?.academicYear}
              </p>
            </div>

            <div className="relative w-full sm:w-60 shrink-0">
              <Search className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 absolute left-2.5 top-2.5" />
              <input
                type="text"
                placeholder="Talabani qidirish..."
                value={searchStudent}
                onChange={(e) => setSearchStudent(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg text-xs placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Group Zoom Lesson Control Bar */}
          {selectedGroup?.zoomSession && (
            <div className="p-4 rounded-xl border border-blue-200 dark:border-blue-800/70 bg-blue-50/50 dark:bg-blue-950/40 flex flex-col gap-3.5 min-w-0">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                  <Video className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                  <span className="font-bold text-slate-900 dark:text-slate-100">Zoom Online Dars Xonasi</span>
                  <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
                  <span
                    className={`font-semibold ${
                      selectedGroup.zoomSession.isLive
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {selectedGroup.zoomSession.isLive
                      ? `Jonli dars (${selectedGroup.zoomSession.hostName})`
                      : 'Dars kutish rejimida'}
                  </span>
                </div>

                {selectedGroup.zoomSession.topic && (
                  <p className="text-xs text-slate-700 dark:text-slate-300 break-words">
                    {selectedGroup.zoomSession.topic}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="whitespace-nowrap">
                    Meeting ID:{' '}
                    <strong className="font-mono tabular-nums text-slate-800 dark:text-slate-200">
                      {selectedGroup.zoomSession.meetingId}
                    </strong>
                  </span>
                  <span className="whitespace-nowrap">
                    Parol:{' '}
                    <strong className="font-mono text-slate-800 dark:text-slate-200">
                      {selectedGroup.zoomSession.passcode}
                    </strong>
                  </span>
                  <span className="inline-flex items-center gap-1 whitespace-nowrap">
                    <CalendarClock className="w-3 h-3 text-slate-400 dark:text-slate-500 shrink-0" />
                    {selectedGroup.zoomSession.scheduleText}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-blue-200/70 dark:border-blue-800/60 flex flex-wrap items-center gap-2 min-w-0">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(selectedGroup.zoomSession!.joinUrl);
                    setCopiedZoomId(selectedGroup.id);
                    setTimeout(() => setCopiedZoomId(null), 1800);
                  }}
                  className="px-3 py-1.5 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                >
                  {copiedZoomId === selectedGroup.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>Nusxalandi</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Havolani olish</span>
                    </>
                  )}
                </button>

                {(role === 'teacher' || role === 'admin') &&
                  (selectedGroup.zoomSession.isLive ? (
                    <button
                      type="button"
                      onClick={() => endGroupZoomLesson(selectedGroup.id)}
                      className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                    >
                      <Square className="w-3.5 h-3.5" />
                      <span>Yakunlash</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => startGroupZoomLesson(selectedGroup.id)}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Zoom darsni boshlash</span>
                    </button>
                  ))}

                <button
                  type="button"
                  onClick={() => setActiveZoomGroupId(selectedGroup.id)}
                  className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>Zoom xonasiga kirish</span>
                </button>

                <a
                  href={selectedGroup.zoomSession.joinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1.5 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 rounded-lg text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors"
                  title="Tashqi Zoom ilovasida ochish"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Zoom App</span>
                </a>
              </div>
            </div>
          )}

          {/* Students List */}
          <div className="space-y-2.5">
            {filteredStudents.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400 dark:text-slate-500 border border-dashed border-slate-200 dark:border-slate-700 rounded-lg">
                Ushbu guruhda hozircha talabalar mavjud emas yoki qidiruv bo‘yicha topilmadi.
              </div>
            ) : (
              filteredStudents.map((std) => (
                <div
                  key={std.id}
                  className="p-3.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={std.avatar}
                      alt={std.fullName}
                      className="w-9 h-9 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">{std.fullName}</h4>
                      <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 flex-wrap">
                        <span className="flex items-center gap-1">
                          <Mail className="w-3 h-3 text-slate-400 dark:text-slate-500" />
                          {std.email}
                        </span>
                        <span className="flex items-center gap-1 font-mono">
                          <Phone className="w-3 h-3 text-slate-400 dark:text-slate-500" />
                          {std.phone}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 self-end sm:self-center shrink-0">
                    <div className="text-right text-[11px]">
                      <span className="text-slate-500 dark:text-slate-400">Davomat: </span>
                      <strong className="text-emerald-600 dark:text-emerald-400 font-mono">
                        {std.attendanceRate}%
                      </strong>
                      <span className="mx-1 text-slate-300 dark:text-slate-600">·</span>
                      <span className="text-slate-500 dark:text-slate-400">O‘rtacha: </span>
                      <strong className="text-indigo-600 dark:text-indigo-400 font-mono">
                        {std.averageGrade}%
                      </strong>
                    </div>

                    {role === 'teacher' && (
                      <button
                        type="button"
                        onClick={() => {
                          setStudentToReassign(std);
                          setTargetGroupId(groups.find((g) => g.id !== std.groupId)?.id || '');
                        }}
                        className="p-1.5 text-slate-500 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-white dark:hover:bg-slate-700 rounded-md border border-slate-200 dark:border-slate-700 text-xs font-medium flex items-center gap-1 shadow-2xs transition-colors"
                        title="Boshqa guruhga ko‘chirish"
                      >
                        <ArrowRightLeft className="w-3.5 h-3.5" />
                        <span className="text-[11px]">Ko‘chirish</span>
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Modal: Reassign Student */}
      {studentToReassign && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl max-w-sm w-full border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Guruhga qayta biriktirish</h3>
              <button
                type="button"
                onClick={() => setStudentToReassign(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleReassignSubmit} className="p-4 space-y-4">
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Talaba: <strong className="text-slate-900 dark:text-slate-100">{studentToReassign.fullName}</strong>
                <br />
                Hozirgi guruhi:{' '}
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  {studentToReassign.groupName}
                </span>
              </p>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Yangi guruhni tanlang:
                </label>
                <select
                  value={targetGroupId}
                  onChange={(e) => setTargetGroupId(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                >
                  {groups.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.code} — {g.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setStudentToReassign(null)}
                  className="px-3 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold"
                >
                  Ko‘chirishni tasdiqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Create Group */}
      {isAddGroupModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl max-w-md w-full border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Yangi Akademik Guruh Ochish</h3>
              <button
                type="button"
                onClick={() => setIsAddGroupModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleCreateGroup} className="p-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Guruh nomi *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: Kiberxavfsizlik 302-guruh"
                  value={newGroupName}
                  onChange={(e) => setNewGroupName(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Guruh kodi *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="KX-302"
                    value={newGroupCode}
                    onChange={(e) => setNewGroupCode(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Semestr
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={newSemester}
                    onChange={(e) => setNewSemester(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Fakultet / Yo‘nalish
                </label>
                <input
                  type="text"
                  placeholder="Axborot Texnologiyalari Fakulteti"
                  value={newFaculty}
                  onChange={(e) => setNewFaculty(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Guruh murabbiyi (Kafedra ustozi)
                </label>
                <input
                  type="text"
                  placeholder="Dotsent M. Sharipov"
                  value={newMentor}
                  onChange={(e) => setNewMentor(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddGroupModalOpen(false)}
                  className="px-3 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold"
                >
                  Guruhni Yaratish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
