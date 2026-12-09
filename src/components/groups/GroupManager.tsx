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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded bg-cyan-600 text-white text-xs font-bold flex items-center justify-center">
              7
            </span>
            <h1 className="text-xl font-bold text-slate-900">Talabalarni guruhlash va taqsimlash</h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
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
        <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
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
                      ? 'bg-indigo-50/80 border-indigo-400 shadow-2xs ring-1 ring-indigo-400'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900">{grp.code}</span>
                      <span className="text-[10px] text-slate-500 bg-white px-1.5 py-0.2 rounded border border-slate-200">
                        {grp.semester}-semestr
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">{grp.name}</p>
                    <div className="flex items-center gap-1.5 text-[11px] mt-1">
                      <span className="text-slate-400">Murabbiy: {grp.mentorName}</span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span
                        className={`font-medium inline-flex items-center gap-1 ${
                          grp.zoomSession?.isLive ? 'text-emerald-600' : 'text-blue-600'
                        }`}
                      >
                        <Video className="w-3 h-3" />
                        {grp.zoomSession?.isLive ? 'Zoom jonli' : 'Zoom tayyor'}
                      </span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs font-bold text-slate-900 tabular-nums">
                      {count} nafar
                    </span>
                    <span className="text-[10px] text-slate-400 block">talaba</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Students & Zoom Lesson inside Selected Group */}
        <div className="lg:col-span-2 min-w-0 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-bold text-slate-900">{selectedGroup?.name}</h3>
                <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded shrink-0">
                  {selectedGroup?.code}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Fakultet: {selectedGroup?.faculty} · {selectedGroup?.academicYear}
              </p>
            </div>

            <div className="relative w-full sm:w-60 shrink-0">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                placeholder="Talabani qidirish..."
                value={searchStudent}
                onChange={(e) => setSearchStudent(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 border border-slate-200 rounded-lg text-xs placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Group Zoom Lesson Control Bar */}
          {selectedGroup?.zoomSession && (
            <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/50 flex flex-col gap-3.5 min-w-0">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                  <Video className="w-4 h-4 text-blue-600 shrink-0" />
                  <span className="font-bold text-slate-900">Zoom Online Dars Xonasi</span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span
                    className={`font-semibold ${
                      selectedGroup.zoomSession.isLive ? 'text-emerald-700' : 'text-slate-600'
                    }`}
                  >
                    {selectedGroup.zoomSession.isLive
                      ? `Jonli dars (${selectedGroup.zoomSession.hostName})`
                      : 'Dars kutish rejimida'}
                  </span>
                </div>

                {selectedGroup.zoomSession.topic && (
                  <p className="text-xs text-slate-700 break-words">
                    {selectedGroup.zoomSession.topic}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-500">
                  <span className="whitespace-nowrap">
                    Meeting ID:{' '}
                    <strong className="font-mono tabular-nums text-slate-800">
                      {selectedGroup.zoomSession.meetingId}
                    </strong>
                  </span>
                  <span className="whitespace-nowrap">
                    Parol:{' '}
                    <strong className="font-mono text-slate-800">
                      {selectedGroup.zoomSession.passcode}
                    </strong>
                  </span>
                  <span className="inline-flex items-center gap-1 whitespace-nowrap">
                    <CalendarClock className="w-3 h-3 text-slate-400 shrink-0" />
                    {selectedGroup.zoomSession.scheduleText}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-blue-200/70 flex flex-wrap items-center gap-2 min-w-0">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(selectedGroup.zoomSession!.joinUrl);
                    setCopiedZoomId(selectedGroup.id);
                    setTimeout(() => setCopiedZoomId(null), 1800);
                  }}
                  className="px-3 py-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                >
                  {copiedZoomId === selectedGroup.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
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
                  className="px-2.5 py-1.5 bg-white hover:bg-slate-50 text-blue-700 border border-blue-200 rounded-lg text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors"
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
              <div className="p-8 text-center text-xs text-slate-400 border border-dashed rounded-lg">
                Ushbu guruhda hozircha talabalar mavjud emas yoki qidiruv bo‘yicha topilmadi.
              </div>
            ) : (
              filteredStudents.map((std) => (
                <div
                  key={std.id}
                  className="p-3.5 rounded-lg border border-slate-100 bg-slate-50/60 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={std.avatar}
                      alt={std.fullName}
                      className="w-9 h-9 rounded-full object-cover border border-slate-200"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{std.fullName}</h4>
                      <div className="flex items-center gap-3 text-[11px] text-slate-500 mt-0.5 flex-wrap">
                        <span className="flex items-center gap-1">
                          <Mail className="w-3 h-3 text-slate-400" />
                          {std.email}
                        </span>
                        <span className="flex items-center gap-1 font-mono">
                          <Phone className="w-3 h-3 text-slate-400" />
                          {std.phone}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 self-end sm:self-center shrink-0">
                    <div className="text-right text-[11px]">
                      <span className="text-slate-500">Davomat: </span>
                      <strong className="text-emerald-600 font-mono">{std.attendanceRate}%</strong>
                      <span className="mx-1">·</span>
                      <span className="text-slate-500">O‘rtacha: </span>
                      <strong className="text-indigo-600 font-mono">{std.averageGrade}%</strong>
                    </div>

                    {role === 'teacher' && (
                      <button
                        type="button"
                        onClick={() => {
                          setStudentToReassign(std);
                          setTargetGroupId(groups.find((g) => g.id !== std.groupId)?.id || '');
                        }}
                        className="p-1.5 text-slate-500 hover:text-indigo-600 hover:bg-white rounded-md border border-slate-200 text-xs font-medium flex items-center gap-1 shadow-2xs"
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
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-sm w-full border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">Guruhga qayta biriktirish</h3>
              <button
                type="button"
                onClick={() => setStudentToReassign(null)}
                className="text-slate-400 hover:text-slate-600 font-bold"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleReassignSubmit} className="p-4 space-y-4">
              <p className="text-xs text-slate-600">
                Talaba: <strong>{studentToReassign.fullName}</strong>
                <br />
                Hozirgi guruhi: <span className="font-semibold">{studentToReassign.groupName}</span>
              </p>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Yangi guruhni tanlang:
                </label>
                <select
                  value={targetGroupId}
                  onChange={(e) => setTargetGroupId(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs bg-white focus:outline-none focus:border-indigo-500"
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
                  className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-600"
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
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">Yangi Akademik Guruh Ochish</h3>
              <button
                type="button"
                onClick={() => setIsAddGroupModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 font-bold"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleCreateGroup} className="p-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Guruh nomi *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: Kiberxavfsizlik 302-guruh"
                  value={newGroupName}
                  onChange={(e) => setNewGroupName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Guruh kodi *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="KX-302"
                    value={newGroupCode}
                    onChange={(e) => setNewGroupCode(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Semestr
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={newSemester}
                    onChange={(e) => setNewSemester(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Fakultet / Yo‘nalish
                </label>
                <input
                  type="text"
                  placeholder="Axborot Texnologiyalari Fakulteti"
                  value={newFaculty}
                  onChange={(e) => setNewFaculty(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Guruh murabbiyi (Kafedra ustozi)
                </label>
                <input
                  type="text"
                  placeholder="Dotsent M. Sharipov"
                  value={newMentor}
                  onChange={(e) => setNewMentor(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddGroupModalOpen(false)}
                  className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-600"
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
