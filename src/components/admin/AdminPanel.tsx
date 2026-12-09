import React, { useState } from 'react';
import { useLms } from '../../context/LmsContext';
import { Department, PlatformIssue, SystemConfig } from '../../types/lms';
import {
  ShieldAlert,
  Users,
  GraduationCap,
  BookOpen,
  Building,
  Activity,
  Plus,
  Search,
  Filter,
  CheckCircle,
  Trash2,
  Download,
  Settings,
  Wrench,
  Bug,
  RefreshCw,
} from 'lucide-react';

export const AdminPanel: React.FC = () => {
  const {
    currentUser,
    courses,
    modules,
    groups,
    students,
    gradebook,
    setActiveTab,
    addStudent,
    deleteStudent,
    instructors,
    addInstructor,
    updateInstructor,
    deleteInstructor,
    setTeacherAdminStatus,
    issues,
    reportIssue,
    updateIssueStatus,
    deleteIssue,
    runAutoFixDiagnostics,
    departments,
    addDepartment,
    auditLogs,
    systemConfig,
    updateSystemConfig,
    showNotification,
  } = useLms();

  const [adminTab, setAdminTab] = useState<
    'overview' | 'issues' | 'instructors' | 'students' | 'departments' | 'audit' | 'settings'
  >('issues');

  // Search & Issue states
  const [teacherSearch, setTeacherSearch] = useState('');
  const [studentSearch, setStudentSearch] = useState('');
  const [logFilter, setLogFilter] = useState<'all' | 'info' | 'warning' | 'critical'>('all');
  const [issueStatusFilter, setIssueStatusFilter] = useState<'all' | PlatformIssue['status']>('all');
  const [resolvingIssueId, setResolvingIssueId] = useState<string | null>(null);
  const [resolutionText, setResolutionText] = useState('');
  const [isNewIssueOpen, setIsNewIssueOpen] = useState(false);
  const [newIssueTitle, setNewIssueTitle] = useState('');
  const [newIssueDesc, setNewIssueDesc] = useState('');
  const [newIssueCategory, setNewIssueCategory] = useState<PlatformIssue['category']>('texnik');
  const [newIssuePriority, setNewIssuePriority] = useState<PlatformIssue['priority']>('o‘rta');
  const [pendingConfirm, setPendingConfirm] = useState<{
    type: 'admin' | 'del_teacher' | 'del_student';
    id: string;
  } | null>(null);

  // Modals
  const [isAddTeacherOpen, setIsAddTeacherOpen] = useState(false);
  const [isAddStudentOpen, setIsAddStudentOpen] = useState(false);
  const [isAddDeptOpen, setIsAddDeptOpen] = useState(false);

  // New Teacher form
  const [newTeacherName, setNewTeacherName] = useState('');
  const [newTeacherEmail, setNewTeacherEmail] = useState('');
  const [newTeacherPhone, setNewTeacherPhone] = useState('+998 90 000 00 00');
  const [newTeacherDept, setNewTeacherDept] = useState(departments[0]?.name || 'DTT');
  const [newTeacherDegree, setNewTeacherDegree] = useState('Katta O‘qituvchi');

  // New Student form
  const [newStdName, setNewStdName] = useState('');
  const [newStdEmail, setNewStdEmail] = useState('');
  const [newStdPhone, setNewStdPhone] = useState('+998 91 000 00 00');
  const [newStdGroupId, setNewStdGroupId] = useState(groups[0]?.id || 'grp-412');

  // New Department form
  const [newDeptName, setNewDeptName] = useState('');
  const [newDeptCode, setNewDeptCode] = useState('');
  const [newDeptFaculty, setNewDeptFaculty] = useState('Kompyuter Injiniringi');
  const [newDeptHead, setNewDeptHead] = useState('Dotsent A. Rahmonov');

  // Config settings form
  const [configInstitution, setConfigInstitution] = useState(systemConfig.institutionName);
  const [configSemester, setConfigSemester] = useState(systemConfig.currentSemester);
  const [configGrading, setConfigGrading] = useState(systemConfig.gradingScale);
  const [configLate, setConfigLate] = useState(systemConfig.allowLateSubmissions);
  const [configReg, setConfigReg] = useState(systemConfig.registrationOpen);

  const handleCreateTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTeacherName.trim()) return;

    addInstructor({
      fullName: newTeacherName,
      email: newTeacherEmail,
      phone: newTeacherPhone,
      department: newTeacherDept,
      academicDegree: newTeacherDegree,
      assignedCourseIds: [courses[0]?.id || 'crs-web-1'],
      status: 'active',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    });

    setIsAddTeacherOpen(false);
    setNewTeacherName('');
    setNewTeacherEmail('');
  };

  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStdName.trim()) return;

    const targetGroup = groups.find((g) => g.id === newStdGroupId);

    addStudent({
      fullName: newStdName,
      email: newStdEmail,
      phone: newStdPhone,
      groupId: newStdGroupId,
      groupName: targetGroup?.code || 'DI-412',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      enrolledCourseIds: [courses[0]?.id || 'crs-web-1'],
    });

    setIsAddStudentOpen(false);
    setNewStdName('');
    setNewStdEmail('');
  };

  const handleCreateDept = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDeptName.trim() || !newDeptCode.trim()) return;

    addDepartment({
      name: newDeptName,
      code: newDeptCode,
      faculty: newDeptFaculty,
      headOfDepartment: newDeptHead,
    });

    setIsAddDeptOpen(false);
    setNewDeptName('');
    setNewDeptCode('');
  };

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    updateSystemConfig({
      institutionName: configInstitution,
      currentSemester: configSemester,
      gradingScale: configGrading,
      allowLateSubmissions: configLate,
      registrationOpen: configReg,
    });
  };

  const handleExportBackup = () => {
    const backupData = {
      institution: systemConfig.institutionName,
      exportedAt: new Date().toISOString(),
      coursesCount: courses.length,
      studentsCount: students.length,
      instructorsCount: instructors.length,
      departmentsCount: departments.length,
      courses,
      instructors,
      students,
      groups,
      auditLogs,
    };

    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `lms_backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showNotification('Tizimning to‘liq zaxira nusxasi (JSON) yuklab olindi');
  };

  const filteredInstructors = instructors.filter(
    (i) =>
      i.fullName.toLowerCase().includes(teacherSearch.toLowerCase()) ||
      i.department.toLowerCase().includes(teacherSearch.toLowerCase())
  );

  const filteredStudents = students.filter(
    (s) =>
      s.fullName.toLowerCase().includes(studentSearch.toLowerCase()) ||
      s.groupName.toLowerCase().includes(studentSearch.toLowerCase())
  );

  const filteredIssues = issues.filter(
    (iss) => issueStatusFilter === 'all' || iss.status === issueStatusFilter
  );

  const filteredAuditLogs = auditLogs.filter(
    (l) => logFilter === 'all' || l.severity === logFilter
  );

  // Live platform diagnostics computed from real LMS state
  const coursesWithoutModules = courses.filter(
    (c) => !modules.some((m) => m.courseId === c.id)
  );
  const desyncedGroups = groups.filter(
    (g) => g.studentsCount !== students.filter((s) => s.groupId === g.id).length || !g.zoomSession
  );
  const studentsMissingGradebook = students.filter(
    (s) => !gradebook.some((g) => g.studentId === s.id)
  );
  const openIssuesCount = issues.filter((i) => i.status !== 'tuzatildi').length;

  const adminTeacher = instructors.find((i) => i.isAdmin);

  if (!currentUser?.isAdmin) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 text-center space-y-3 max-w-lg mx-auto mt-8">
        <ShieldAlert className="w-10 h-10 text-amber-500 mx-auto" />
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">Admin Paneliga Kirish Cheklangan</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          Ushbu bo‘lim faqat tizim maʼmuri etib tayinlangan o‘qituvchi uchun ochiq.
          {adminTeacher && (
            <>
              {' '}
              Hozirgi Admin o‘qituvchi:{' '}
              <strong className="text-slate-800 dark:text-slate-200">{adminTeacher.fullName}</strong>.
            </>
          )}
        </p>
        <button
          type="button"
          onClick={() => setActiveTab('overview')}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold"
        >
          Asosiy panelga qaytish
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2 text-xs text-indigo-300">
            <span className="font-semibold flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-indigo-400" />
              Admin O‘qituvchi: {currentUser.fullName}
            </span>
            <span aria-hidden="true" className="text-slate-500">·</span>
            <span className="text-slate-400">{systemConfig.institutionName}</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            LMS Administrator Paneli
          </h1>
          <p className="text-xs text-slate-300 mt-1">
            Platformada kuzatilayotgan kamchiliklarni tuzatish, o‘qituvchilar, talabalar va tizim nazorati
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleExportBackup}
            className="px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-lg border border-white/20 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Zaxira Nusxa (Backup)</span>
          </button>
        </div>
      </div>

      {/* Admin Tab Navigation */}
      <div className="flex items-center gap-1 overflow-x-auto p-1 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
        {[
          { id: 'issues', label: `Kamchiliklar (${openIssuesCount})`, icon: Wrench },
          { id: 'overview', label: 'Umumiy Holat', icon: Activity },
          { id: 'instructors', label: `O‘qituvchilar (${instructors.length})`, icon: GraduationCap },
          { id: 'students', label: `Talabalar Bazasi (${students.length})`, icon: Users },
          { id: 'departments', label: `Kafedralar (${departments.length})`, icon: Building },
          { id: 'audit', label: `Audit (${auditLogs.length})`, icon: ShieldAlert },
          { id: 'settings', label: 'Tizim Sozlamalari', icon: Settings },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = adminTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setAdminTab(tab.id as typeof adminTab)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex items-center gap-2 shrink-0 ${
                isActive
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs font-bold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <Icon
                className={`w-3.5 h-3.5 ${
                  isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'
                }`}
              />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab: Issues & Platform Fixes */}
      {adminTab === 'issues' && (
        <div className="space-y-6">
          {/* Live System Diagnostics & Auto-Fix */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <span>Platforma Kamchiliklarini Avtomatik Tekshirish va Tuzatish</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Tizim bazasidagi nomuvofiqliklar, bo‘sh mavzular va sinxronizatsiya xatoliklarini tekshirish
                </p>
              </div>
              <button
                type="button"
                onClick={() => runAutoFixDiagnostics()}
                className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Tizimni tekshirish va tuzatish</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/60 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">Mavzusiz kurslar</span>
                  <span className="font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100">
                    {coursesWithoutModules.length} ta
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {coursesWithoutModules.length === 0
                    ? 'Barcha kurslarga mavzular joylashtirilgan.'
                    : 'O‘qituvchilar tomonidan mavzular joylanishi kutilayotgan kurslar mavjud.'}
                </p>
                {coursesWithoutModules.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('curriculum')}
                    className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    Mavzular bo‘limiga o‘tish →
                  </button>
                )}
              </div>

              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/60 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">Guruh va Zoom sinxronizatsiyasi</span>
                  <span
                    className={`font-mono font-bold tabular-nums ${
                      desyncedGroups.length > 0
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-emerald-700 dark:text-emerald-400'
                    }`}
                  >
                    {desyncedGroups.length === 0 ? 'Soz' : `${desyncedGroups.length} ta farq`}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {desyncedGroups.length === 0
                    ? 'Barcha guruhlar soni va Zoom dars xonalari to‘g‘ri.'
                    : 'Talaba soni yoki Zoom xona maʼlumotlarini sinxronlash zarur.'}
                </p>
                {desyncedGroups.length > 0 && (
                  <button
                    type="button"
                    onClick={() => runAutoFixDiagnostics()}
                    className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline"
                  >
                    Darhol tuzatish →
                  </button>
                )}
              </div>

              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/60 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">Jurnalga biriktirish</span>
                  <span
                    className={`font-mono font-bold tabular-nums ${
                      studentsMissingGradebook.length > 0
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-emerald-700 dark:text-emerald-400'
                    }`}
                  >
                    {studentsMissingGradebook.length === 0
                      ? 'To‘liq'
                      : `${studentsMissingGradebook.length} talaba`}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {studentsMissingGradebook.length === 0
                    ? 'Ro‘yxatdan o‘tgan talabalar jurnalga kiritilgan.'
                    : 'Yangi ro‘yxatdan o‘tgan talabalarni baholash jurnaliga kiritish mumkin.'}
                </p>
                {studentsMissingGradebook.length > 0 && (
                  <button
                    type="button"
                    onClick={() => runAutoFixDiagnostics()}
                    className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline"
                  >
                    Jurnalga qo‘shish →
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Reported Issues List & Resolution Controls */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  Kuzatilgan Kamchiliklar va Xatoliklar Ro‘yxati
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Talabalar va o‘qituvchilar tomonidan bildirilgan platforma kamchiliklarini ko‘rib chiqish va tuzatish
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={issueStatusFilter}
                  onChange={(e) => setIssueStatusFilter(e.target.value as typeof issueStatusFilter)}
                  className="px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg text-xs bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                >
                  <option value="all">Barchasi ({issues.length})</option>
                  <option value="ochiq">Ochiq</option>
                  <option value="jarayonda">Jarayonda</option>
                  <option value="tuzatildi">Tuzatildi</option>
                </select>

                <button
                  type="button"
                  onClick={() => setIsNewIssueOpen(true)}
                  className="px-3.5 py-1.5 bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Kamchilik qayd etish</span>
                </button>
              </div>
            </div>

            {filteredIssues.length === 0 ? (
              <div className="py-10 text-center bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-dashed border-slate-200 dark:border-slate-700">
                <CheckCircle className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Hozircha hal qilinmagan kamchiliklar yo‘q
                </p>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1 max-w-md mx-auto">
                  Foydalanuvchilar yoki o‘qituvchilar chap menyudagi "Kamchilik haqida xabar berish" tugmasi orqali muammo yuborsa, shu yerda ko‘rinadi.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredIssues.map((iss) => (
                  <div
                    key={iss.id}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <strong className="text-slate-900 dark:text-slate-100">{iss.title}</strong>
                          <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
                          <span className="text-slate-500 dark:text-slate-400 capitalize">{iss.category}</span>
                          <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
                          <span
                            className={`font-semibold ${
                              iss.priority === 'kritik' || iss.priority === 'yuqori'
                                ? 'text-rose-700 dark:text-rose-400'
                                : 'text-amber-700 dark:text-amber-400'
                            }`}
                          >
                            Muhimlik: {iss.priority}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{iss.description}</p>
                        <p className="text-[11px] text-slate-400 dark:text-slate-500">
                          Yubordi: <strong className="text-slate-600 dark:text-slate-300">{iss.reportedBy}</strong> ·{' '}
                          <span className="font-mono">{iss.createdAt}</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`text-[11px] font-bold px-2.5 py-1 rounded-md ${
                            iss.status === 'tuzatildi'
                              ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300'
                              : iss.status === 'jarayonda'
                              ? 'bg-blue-100 dark:bg-blue-950/70 text-blue-800 dark:text-blue-300'
                              : 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300'
                          }`}
                        >
                          {iss.status === 'tuzatildi'
                            ? 'Tuzatildi'
                            : iss.status === 'jarayonda'
                            ? 'Jarayonda'
                            : 'Ochiq'}
                        </span>
                      </div>
                    </div>

                    {iss.resolutionNote && (
                      <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/70 text-xs text-emerald-900 dark:text-emerald-200">
                        <strong>Tuzatish izohi ({iss.resolvedBy || 'Admin'}):</strong> {iss.resolutionNote}
                      </div>
                    )}

                    {resolvingIssueId === iss.id ? (
                      <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                        <input
                          type="text"
                          placeholder="Qanday tuzatilganini yozing (ixtiyoriy)..."
                          value={resolutionText}
                          onChange={(e) => setResolutionText(e.target.value)}
                          className="flex-1 px-3 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                        />
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              updateIssueStatus(
                                iss.id,
                                'tuzatildi',
                                resolutionText.trim() || 'Admin o‘qituvchi tomonidan tekshirilib tuzatildi.'
                              );
                              setResolvingIssueId(null);
                              setResolutionText('');
                            }}
                            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold whitespace-nowrap"
                          >
                            Tuzatildi deb belgilash
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setResolvingIssueId(null);
                              setResolutionText('');
                            }}
                            className="px-3 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800"
                          >
                            Bekor qilish
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-slate-200/70 dark:border-slate-700/70">
                        {iss.status === 'ochiq' && (
                          <button
                            type="button"
                            onClick={() => updateIssueStatus(iss.id, 'jarayonda')}
                            className="px-3 py-1 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/60 text-blue-700 dark:text-blue-300 rounded-md text-xs font-semibold"
                          >
                            Jarayonga olish
                          </button>
                        )}
                        {iss.status !== 'tuzatildi' && (
                          <button
                            type="button"
                            onClick={() => {
                              setResolvingIssueId(iss.id);
                              setResolutionText('');
                            }}
                            className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md text-xs font-semibold"
                          >
                            Tuzatish va yopish
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => deleteIssue(iss.id)}
                          className="p-1 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded"
                          title="O‘chirish"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 1: Overview */}
      {adminTab === 'overview' && (
        <div className="space-y-6">
          {/* KPI metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs">
              <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1">
                <span className="text-xs font-medium">Jami Talabalar</span>
                <Users className="w-4 h-4 text-indigo-500" />
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">{students.length}</p>
              <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium mt-1">
                {groups.length} ta guruhda faol
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs">
              <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1">
                <span className="text-xs font-medium">O‘qituvchilar</span>
                <GraduationCap className="w-4 h-4 text-emerald-500" />
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                {instructors.length}
              </p>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">100% akkreditatsiyalangan</p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs">
              <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1">
                <span className="text-xs font-medium">Faol Kurslar</span>
                <BookOpen className="w-4 h-4 text-blue-500" />
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">{courses.length}</p>
              <p className="text-[11px] text-indigo-600 dark:text-indigo-400 font-medium mt-1">
                {modules.length} ta mavzu joylangan
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs">
              <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1">
                <span className="text-xs font-medium">Fakultet va Kafedralar</span>
                <Building className="w-4 h-4 text-purple-500" />
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                {departments.length}
              </p>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                {departments.length} ta kafedra faoliyatda
              </p>
            </div>
          </div>

          {/* Infrastructure Health & Recent Audit */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* System Health */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
                  Platforma Infratuzilmasi
                </h3>
                <span className="text-[10px] text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded font-bold">
                  ● Normal
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-600 dark:text-slate-400">Server Yuklamasi (CPU)</span>
                    <span className="font-mono font-bold text-slate-800 dark:text-slate-200">18%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full w-[18%]" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-600 dark:text-slate-400">Xotira Bandligi (RAM)</span>
                    <span className="font-mono font-bold text-slate-800 dark:text-slate-200">42%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 rounded-full w-[42%]" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-600 dark:text-slate-400">Maʼlumotlar Bazasi Sig‘imi</span>
                    <span className="font-mono font-bold text-slate-800 dark:text-slate-200">1.2 GB / 50 GB</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full w-[8%]" />
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs text-slate-600 dark:text-slate-400">
                <div className="flex items-center justify-between">
                  <span>Oxirgi avtomatik zaxira:</span>
                  <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">Bugun 04:00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>SSL Xavfsizlik sertifikati:</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Amal qilmoqda (TLS 1.3)</span>
                </div>
              </div>
            </div>

            {/* Recent Audit Stream */}
            <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
                    So‘nggi Audit va Tizim Harakatlari
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    O‘qituvchilar va dekanat amalga oshirgan muhim o‘zgarishlar jurnali
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setAdminTab('audit')}
                  className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300"
                >
                  Barcha loglar →
                </button>
              </div>

              <div className="space-y-2.5">
                {auditLogs.length === 0 ? (
                  <div className="py-8 text-center text-xs text-slate-400 dark:text-slate-500 bg-slate-50/50 dark:bg-slate-800/50 rounded-lg border border-dashed border-slate-200 dark:border-slate-700">
                    Hozircha tizim amallari jurnali bo‘sh. Foydalanuvchilar harakatlari shu yerda qayd etiladi.
                  </div>
                ) : (
                  auditLogs.slice(0, 4).map((log) => (
                    <div
                      key={log.id}
                      className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/60 flex items-start justify-between gap-3 text-xs"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <strong className="text-slate-900 dark:text-slate-100">{log.action}</strong>
                          <span className="text-[10px] text-slate-500 dark:text-slate-300 bg-slate-200/70 dark:bg-slate-700 px-1.5 py-0.2 rounded font-medium">
                            {log.actorName}
                          </span>
                        </div>
                        <p className="text-slate-600 dark:text-slate-300 mt-0.5">{log.details}</p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 font-mono">{log.timestamp}</p>
                      </div>

                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 ${
                          log.severity === 'warning'
                            ? 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300'
                            : log.severity === 'critical'
                            ? 'bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300'
                            : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {log.severity}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Instructors Management */}
      {adminTab === 'instructors' && (
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-4 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                O‘qituvchilar Tarkibi va Boshqaruvi
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Professor-o‘qituvchilarni ro‘yxatga olish, kurslarga biriktirish va kafedralar taqsimoti
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative w-56">
                <Search className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 absolute left-2.5 top-2.5" />
                <input
                  type="text"
                  placeholder="O‘qituvchini qidirish..."
                  value={teacherSearch}
                  onChange={(e) => setTeacherSearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <button
                type="button"
                onClick={() => setIsAddTeacherOpen(true)}
                className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold shadow-xs flex items-center gap-1.5 shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>O‘qituvchi Qo‘shish</span>
              </button>
            </div>
          </div>

          {/* Teachers Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 font-semibold border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase">
                  <th className="py-2.5 px-3">O‘qituvchi F.I.Sh.</th>
                  <th className="py-2.5 px-3">Kafedra</th>
                  <th className="py-2.5 px-3">Ilmiy Daraja</th>
                  <th className="py-2.5 px-3">Biriktirilgan fanlar</th>
                  <th className="py-2.5 px-3">Holati</th>
                  <th className="py-2.5 px-3 text-center">Amallar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredInstructors.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-xs text-slate-400 dark:text-slate-500">
                      Tizimda hali o‘qituvchilar mavjud emas. Yuqoridagi "O‘qituvchi Qo‘shish" tugmasi orqali yangi ustoz qo‘shishingiz yoki o‘qituvchi sifatida ro‘yxatdan o‘tishingiz mumkin.
                    </td>
                  </tr>
                ) : (
                  filteredInstructors.map((inst) => (
                    <tr key={inst.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={inst.avatar}
                            alt={inst.fullName}
                            className="w-8 h-8 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <strong className="text-slate-900 dark:text-slate-100 block">{inst.fullName}</strong>
                            <span className="text-[11px] text-slate-400 dark:text-slate-500">{inst.email}</span>
                          </div>
                        </div>
                      </td>

                      <td className="py-3 px-3 text-slate-700 dark:text-slate-300">{inst.department}</td>

                      <td className="py-3 px-3">
                        <span className="bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 px-2 py-0.5 rounded font-medium text-[11px]">
                          {inst.academicDegree}
                        </span>
                      </td>

                      <td className="py-3 px-3 font-mono tabular-nums text-slate-800 dark:text-slate-200">
                        {inst.assignedCourseIds.length} ta fan
                      </td>

                      <td className="py-3 px-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            inst.status === 'active'
                              ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                              : 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300'
                          }`}
                        >
                          {inst.status === 'active' ? 'Faol' : 'Taʼtilda'}
                        </span>
                      </td>

                      <td className="py-3 px-3 text-center">
                        <div className="flex items-center justify-center gap-1.5 flex-wrap">
                          {inst.isAdmin ? (
                            <span className="px-2 py-1 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 rounded text-[11px] font-bold">
                              Admin O‘qituvchi
                            </span>
                          ) : pendingConfirm?.type === 'admin' && pendingConfirm.id === inst.id ? (
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => {
                                  setTeacherAdminStatus(inst.id);
                                  setPendingConfirm(null);
                                }}
                                className="px-2 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-[11px] font-semibold"
                              >
                                Tasdiqlash
                              </button>
                              <button
                                type="button"
                                onClick={() => setPendingConfirm(null)}
                                className="px-1.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded text-[11px]"
                              >
                                Bekor
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setPendingConfirm({ type: 'admin', id: inst.id })}
                              className="px-2 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-[11px] font-semibold"
                            >
                              Admin qilish
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              updateInstructor(inst.id, {
                                status: inst.status === 'active' ? 'on_leave' : 'active',
                              })
                            }
                            className="px-2 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded text-[11px] font-medium text-slate-700 dark:text-slate-200"
                          >
                            Holatni o‘zgartirish
                          </button>
                          {instructors.length > 1 && !inst.isAdmin && (
                            pendingConfirm?.type === 'del_teacher' && pendingConfirm.id === inst.id ? (
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => {
                                    deleteInstructor(inst.id);
                                    setPendingConfirm(null);
                                  }}
                                  className="px-2 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded text-[11px] font-semibold"
                                >
                                  O‘chirish
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setPendingConfirm(null)}
                                  className="px-1.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded text-[11px]"
                                >
                                  Yo‘q
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setPendingConfirm({ type: 'del_teacher', id: inst.id })}
                                className="p-1 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded"
                                title="O‘chirish"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Students Database */}
      {adminTab === 'students' && (
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-4 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Talabalar Bazasini Boshqarish
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Universitetda ro‘yxatdan o‘tgan talabalar, ularning guruhlari va o‘zlashtirishi
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative w-56">
                <Search className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 absolute left-2.5 top-2.5" />
                <input
                  type="text"
                  placeholder="Talabani qidirish..."
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <button
                type="button"
                onClick={() => setIsAddStudentOpen(true)}
                className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold shadow-xs flex items-center gap-1.5 shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Talaba Qo‘shish</span>
              </button>
            </div>
          </div>

          {/* Students Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 font-semibold border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase">
                  <th className="py-2.5 px-3">F.I.Sh.</th>
                  <th className="py-2.5 px-3">Guruhi</th>
                  <th className="py-2.5 px-3">Email & Tel</th>
                  <th className="py-2.5 px-3 text-right">Davomat</th>
                  <th className="py-2.5 px-3 text-right">O‘rtacha Ball</th>
                  <th className="py-2.5 px-3 text-center">Amallar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-xs text-slate-400 dark:text-slate-500">
                      Tizimda hali ro‘yxatdan o‘tgan talabalar mavjud emas. Talabalar "Ro‘yxatdan O‘tish" sahifasida o‘zlarini ro‘yxatdan o‘tkazishlari yoki yuqoridagi "Talaba Qo‘shish" tugmasi orqali qo‘shilishi mumkin.
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((std) => (
                    <tr key={std.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={std.avatar}
                            alt={std.fullName}
                            className="w-8 h-8 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                            referrerPolicy="no-referrer"
                          />
                          <strong className="text-slate-900 dark:text-slate-100">{std.fullName}</strong>
                        </div>
                      </td>

                      <td className="py-3 px-3">
                        <span className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded font-medium text-[11px]">
                          {std.groupName}
                        </span>
                      </td>

                      <td className="py-3 px-3 text-slate-600 dark:text-slate-300 font-mono text-[11px]">
                        {std.email}
                        <br />
                        <span className="text-slate-400 dark:text-slate-500">{std.phone}</span>
                      </td>

                      <td className="py-3 px-3 text-right font-mono font-bold text-emerald-600 dark:text-emerald-400">
                        {std.attendanceRate}%
                      </td>

                      <td className="py-3 px-3 text-right font-mono font-bold text-indigo-600 dark:text-indigo-400">
                        {std.averageGrade} ball
                      </td>

                      <td className="py-3 px-3 text-center">
                        {students.length > 1 && (
                          pendingConfirm?.type === 'del_student' && pendingConfirm.id === std.id ? (
                            <div className="flex items-center justify-center gap-1">
                              <button
                                type="button"
                                onClick={() => {
                                  deleteStudent(std.id);
                                  setPendingConfirm(null);
                                }}
                                className="px-2 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded text-[11px] font-semibold"
                              >
                                O‘chirish
                              </button>
                              <button
                                type="button"
                                onClick={() => setPendingConfirm(null)}
                                className="px-1.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded text-[11px]"
                              >
                                Yo‘q
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setPendingConfirm({ type: 'del_student', id: std.id })}
                              className="p-1 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded"
                              title="Talabani o‘chirish"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 4: Departments */}
      {adminTab === 'departments' && (
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-4 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Fakultetlar va Kafedralar Strukturasi
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Akademik bo‘limlar, kafedra mudirlari va talabalar kontingenti
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsAddDeptOpen(true)}
              className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold shadow-xs flex items-center gap-1.5 shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Yangi Kafedra Ochish</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {departments.map((dept) => (
              <div
                key={dept.id}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 space-y-2 hover:border-indigo-300 dark:hover:border-indigo-600 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded">
                    Kafedra Kodi: {dept.code}
                  </span>
                  <span className="text-xs text-slate-400 dark:text-slate-500">{dept.faculty}</span>
                </div>

                <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{dept.name}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300">Mudiri: {dept.headOfDepartment}</p>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200 dark:border-slate-700 text-xs">
                  <div>
                    <span className="text-slate-400 dark:text-slate-500 text-[10px] block">O‘qituvchilar</span>
                    <strong className="text-slate-800 dark:text-slate-200 tabular-nums">
                      {dept.teachersCount} nafar
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-400 dark:text-slate-500 text-[10px] block">Talabalar</span>
                    <strong className="text-slate-800 dark:text-slate-200 tabular-nums">
                      {dept.studentsCount} nafar
                    </strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 5: Audit Logs */}
      {adminTab === 'audit' && (
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-4 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Xavfsizlik va Harakatlar Jurnali (Audit Logs)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Tizimda baholar, testlar, qabullar va o‘zgarishlarning to‘liq vaqt xronologiyasi
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Filter className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
              <select
                value={logFilter}
                onChange={(e) => setLogFilter(e.target.value as typeof logFilter)}
                className="px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg text-xs bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200"
              >
                <option value="all">Barcha hodisalar</option>
                <option value="info">Faqat Maʼlumot (Info)</option>
                <option value="warning">Ogohlantirish (Warning)</option>
                <option value="critical">Kritik (Critical)</option>
              </select>
            </div>
          </div>

          <div className="space-y-2.5">
            {filteredAuditLogs.length === 0 ? (
              <div className="py-12 text-center text-xs text-slate-400 dark:text-slate-500 bg-slate-50/50 dark:bg-slate-800/50 rounded-lg border border-dashed border-slate-200 dark:border-slate-700">
                Ushbu filtr bo‘yicha hech qanday harakatlar qayd etilmagan.
              </div>
            ) : (
              filteredAuditLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-3.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/60 flex items-start justify-between gap-4 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 dark:text-slate-100">{log.action}</span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-300 bg-slate-200 dark:bg-slate-700 px-1.5 py-0.2 rounded font-medium">
                        Amalga oshirdi: {log.actorName}
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{log.details}</p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">{log.timestamp}</p>
                  </div>

                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider shrink-0 ${
                      log.severity === 'warning'
                        ? 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300'
                        : log.severity === 'critical'
                        ? 'bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300'
                        : 'bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300'
                    }`}
                  >
                    {log.severity}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Tab 6: System Settings */}
      {adminTab === 'settings' && (
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 space-y-6 shadow-2xs max-w-2xl">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Umumiy Tizim va Akademik Konfiguratsiya
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              O‘quv yili semestrlari, baholash shkalasi va qoidalarini sozlash
            </p>
          </div>

          <form onSubmit={handleSaveConfig} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Muassasa / Universitet nomi
              </label>
              <input
                type="text"
                value={configInstitution}
                onChange={(e) => setConfigInstitution(e.target.value)}
                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Faol semestr
              </label>
              <input
                type="text"
                value={configSemester}
                onChange={(e) => setConfigSemester(e.target.value)}
                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Baholash shkalasi
              </label>
              <select
                value={configGrading}
                onChange={(e) =>
                  setConfigGrading(e.target.value as SystemConfig['gradingScale'])
                }
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-xs focus:outline-none focus:border-indigo-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
              >
                <option value="100_points">100 ballik akademik reyting tizimi (A, B, C, D, F)</option>
                <option value="5_points">5 ballik anʼanaviy baholash (3, 4, 5)</option>
                <option value="ects">ECTS krediti asosida baholash</option>
              </select>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={configLate}
                  onChange={(e) => setConfigLate(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-xs text-slate-700 dark:text-slate-300 font-medium">
                  Kechiktirilgan topshiriqlarni jarima bilan qabul qilishga ruxsat berish
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={configReg}
                  onChange={(e) => setConfigReg(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-xs text-slate-700 dark:text-slate-300 font-medium">
                  Yangi talabalarni onlayn ro‘yxatga olish ochiq
                </span>
              </label>
            </div>

            <div className="pt-3">
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold shadow-xs"
              >
                Sozlamalarni Saqlash
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal: Add Teacher */}
      {isAddTeacherOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl max-w-md w-full border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Yangi O‘qituvchi Qo‘shish</h3>
              <button
                type="button"
                onClick={() => setIsAddTeacherOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleCreateTeacher} className="p-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  To‘liq F.I.Sh. *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: Nodirbek Karimov"
                  value={newTeacherName}
                  onChange={(e) => setNewTeacherName(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Email *</label>
                <input
                  type="email"
                  required
                  placeholder="n.karimov@tatu.uz"
                  value={newTeacherEmail}
                  onChange={(e) => setNewTeacherEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Telefon</label>
                  <input
                    type="text"
                    value={newTeacherPhone}
                    onChange={(e) => setNewTeacherPhone(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Ilmiy Daraja
                  </label>
                  <input
                    type="text"
                    value={newTeacherDegree}
                    onChange={(e) => setNewTeacherDegree(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Kafedra</label>
                <select
                  value={newTeacherDept}
                  onChange={(e) => setNewTeacherDept(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-xs focus:outline-none focus:border-indigo-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                >
                  {departments.map((d) => (
                    <option key={d.id} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddTeacherOpen(false)}
                  className="px-3 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold"
                >
                  O‘qituvchini Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Add Student */}
      {isAddStudentOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl max-w-md w-full border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Yangi Talaba Qabul Qilish</h3>
              <button
                type="button"
                onClick={() => setIsAddStudentOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleCreateStudent} className="p-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Talaba F.I.Sh. *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: Azizbek Ergashev"
                  value={newStdName}
                  onChange={(e) => setNewStdName(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Email *</label>
                <input
                  type="email"
                  required
                  placeholder="azizbek.e@student.edu.uz"
                  value={newStdEmail}
                  onChange={(e) => setNewStdEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Telefon</label>
                  <input
                    type="text"
                    value={newStdPhone}
                    onChange={(e) => setNewStdPhone(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Guruhni Tanlang
                  </label>
                  <select
                    value={newStdGroupId}
                    onChange={(e) => setNewStdGroupId(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-xs focus:outline-none focus:border-indigo-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    {groups.map((g) => (
                      <option key={g.id} value={g.id}>
                        {g.code}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddStudentOpen(false)}
                  className="px-3 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold"
                >
                  Qabul Qilish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Add Department */}
      {isAddDeptOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl max-w-md w-full border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Yangi Kafedra Tashkil Etish</h3>
              <button
                type="button"
                onClick={() => setIsAddDeptOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleCreateDept} className="p-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Kafedra nomi *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: Raqamli Iqtisodiyot va IT Menejment"
                  value={newDeptName}
                  onChange={(e) => setNewDeptName(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Kafedra kodi *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="RIM"
                    value={newDeptCode}
                    onChange={(e) => setNewDeptCode(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Fakultet
                  </label>
                  <input
                    type="text"
                    value={newDeptFaculty}
                    onChange={(e) => setNewDeptFaculty(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Kafedra mudiri
                </label>
                <input
                  type="text"
                  placeholder="Dotsent..."
                  value={newDeptHead}
                  onChange={(e) => setNewDeptHead(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddDeptOpen(false)}
                  className="px-3 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold"
                >
                  Kafedrani Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Record Platform Issue */}
      {isNewIssueOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl max-w-md w-full border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Bug className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>Yangi Kamchilikni Qayd Etish</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsNewIssueOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold"
              >
                ×
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newIssueTitle.trim() || !newIssueDesc.trim()) return;
                reportIssue({
                  title: newIssueTitle.trim(),
                  description: newIssueDesc.trim(),
                  category: newIssueCategory,
                  priority: newIssuePriority,
                });
                setIsNewIssueOpen(false);
                setNewIssueTitle('');
                setNewIssueDesc('');
                setNewIssueCategory('texnik');
                setNewIssuePriority('o‘rta');
              }}
              className="p-4 space-y-3"
            >
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Kamchilik sarlavhasi *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: Test natijalari kechikib saqlanmoqda"
                  value={newIssueTitle}
                  onChange={(e) => setNewIssueTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Kategoriya
                  </label>
                  <select
                    value={newIssueCategory}
                    onChange={(e) =>
                      setNewIssueCategory(e.target.value as PlatformIssue['category'])
                    }
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-xs focus:outline-none focus:border-indigo-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    <option value="texnik">Texnik xatolik</option>
                    <option value="kontent">Kurs va mavzular</option>
                    <option value="zoom">Zoom dars xonasi</option>
                    <option value="baholash">Baholash / Jurnal</option>
                    <option value="boshqa">Boshqa</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Muhimlik darajasi
                  </label>
                  <select
                    value={newIssuePriority}
                    onChange={(e) =>
                      setNewIssuePriority(e.target.value as PlatformIssue['priority'])
                    }
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-xs focus:outline-none focus:border-indigo-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    <option value="past">Past</option>
                    <option value="o‘rta">O‘rta</option>
                    <option value="yuqori">Yuqori</option>
                    <option value="kritik">Kritik</option>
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
                  placeholder="Kamchilik qaysi bo‘limda va qanday holatda kuzatilganini yozing..."
                  value={newIssueDesc}
                  onChange={(e) => setNewIssueDesc(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-lg text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsNewIssueOpen(false)}
                  className="px-3 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold"
                >
                  Kamchilikni Qayd Etish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
