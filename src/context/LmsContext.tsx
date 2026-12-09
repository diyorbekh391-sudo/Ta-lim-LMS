import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Course,
  ModuleTopic,
  Lesson,
  EBook,
  VideoLesson,
  Assignment,
  AssignmentSubmission,
  Quiz,
  QuizAttempt,
  StudentGroup,
  Student,
  GradebookEntry,
  ChatMessage,
  CourseAnnouncement,
  UserRole,
  Instructor,
  Department,
  AuditLog,
  SystemConfig,
  UserAccount,
  RegisterPayload,
  ZoomSession,
  PlatformIssue,
} from '../types/lms';
import {
  initialCourses,
  initialModules,
  initialEBooks,
  initialVideos,
  initialAssignments,
  initialSubmissions,
  initialQuizzes,
  initialGroups,
  initialStudents,
  initialGradebook,
  initialMessages,
  initialAnnouncements,
  initialInstructors,
  initialDepartments,
  initialAuditLogs,
  initialIssues,
  initialSystemConfig,
  initialAccounts,
} from '../data/mockData';

export type LmsNavTab =
  | 'overview'
  | 'courses' // 1. Kurs yaratish
  | 'curriculum' // 2. Mavzularni joylashtirish
  | 'textbooks' // 3. Elektron darslik berish
  | 'videos' // 4. Video joylashtirish
  | 'assignments' // 5. Topshiriq berish
  | 'quizzes' // 6. Test tashkil qilish
  | 'groups' // 7. Talabalarni guruhlash
  | 'gradebook' // 8. Baholash
  | 'analytics' // 9. O'quv natijalarini kuzatish
  | 'communication' // 10. Talabalar bilan muloqot qilish
  | 'admin'; // Administrator Boshqaruv Paneli

interface LmsContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  activeTab: LmsNavTab;
  setActiveTab: (tab: LmsNavTab) => void;
  selectedCourseId: string;
  setSelectedCourseId: (id: string) => void;
  currentCourse: Course | undefined;

  // Authentication & User Accounts
  currentUser: UserAccount | null;
  accounts: UserAccount[];
  login: (loginId: string, password: string) => { success: boolean; error?: string };
  registerUser: (payload: RegisterPayload) => { success: boolean; error?: string };
  logout: () => void;
  quickDemoLogin: (role: UserRole) => void;

  // Admin Management (Teacher-Admin)
  instructors: Instructor[];
  addInstructor: (data: Omit<Instructor, 'id' | 'joinedDate'>) => void;
  updateInstructor: (id: string, updates: Partial<Instructor>) => void;
  deleteInstructor: (id: string) => void;
  setTeacherAdminStatus: (instructorId: string) => void;

  issues: PlatformIssue[];
  reportIssue: (
    data: Omit<PlatformIssue, 'id' | 'status' | 'reportedBy' | 'reportedByRole' | 'createdAt'>
  ) => void;
  updateIssueStatus: (
    id: string,
    status: PlatformIssue['status'],
    resolutionNote?: string
  ) => void;
  deleteIssue: (id: string) => void;
  runAutoFixDiagnostics: () => number;

  addStudent: (data: Omit<Student, 'id' | 'attendanceRate' | 'averageGrade' | 'lastActive'>) => void;
  updateStudent: (id: string, updates: Partial<Student>) => void;
  deleteStudent: (id: string) => void;

  departments: Department[];
  addDepartment: (data: Omit<Department, 'id' | 'teachersCount' | 'studentsCount'>) => void;

  auditLogs: AuditLog[];
  addAuditLog: (action: string, target: string, details: string, severity?: AuditLog['severity']) => void;

  systemConfig: SystemConfig;
  updateSystemConfig: (updates: Partial<SystemConfig>) => void;

  // 1. Courses
  courses: Course[];
  addCourse: (course: Omit<Course, 'id' | 'createdAt' | 'enrolledStudentsCount'>) => void;
  updateCourse: (id: string, updates: Partial<Course>) => void;
  deleteCourse: (id: string) => void;

  // 2. Modules & Topics
  modules: ModuleTopic[];
  courseModules: ModuleTopic[];
  addModule: (courseId: string, title: string, description: string) => void;
  updateModule: (id: string, title: string, description: string) => void;
  deleteModule: (id: string) => void;
  addLesson: (moduleId: string, lesson: Omit<Lesson, 'id' | 'moduleId' | 'order'>) => void;
  updateLesson: (moduleId: string, lessonId: string, updates: Partial<Lesson>) => void;
  deleteLesson: (moduleId: string, lessonId: string) => void;
  toggleLessonCompleted: (lessonId: string) => void;

  // 3. E-books
  eBooks: EBook[];
  courseEBooks: EBook[];
  activeBookForReading: EBook | null;
  setActiveBookForReading: (book: EBook | null) => void;
  addEBook: (book: Omit<EBook, 'id' | 'uploadedAt'>) => void;
  deleteEBook: (id: string) => void;

  // 4. Videos
  videos: VideoLesson[];
  courseVideos: VideoLesson[];
  activeVideoForWatching: VideoLesson | null;
  setActiveVideoForWatching: (video: VideoLesson | null) => void;
  addVideo: (video: Omit<VideoLesson, 'id' | 'createdAt' | 'viewsCount'>) => void;
  deleteVideo: (id: string) => void;

  // 5. Assignments & Submissions
  assignments: Assignment[];
  courseAssignments: Assignment[];
  submissions: AssignmentSubmission[];
  addAssignment: (assignment: Omit<Assignment, 'id' | 'createdAt' | 'submissionsCount' | 'gradedCount'>) => void;
  deleteAssignment: (id: string) => void;
  gradeSubmission: (submissionId: string, score: number, feedback: string) => void;
  submitStudentWork: (assignmentId: string, notes: string, fileName?: string) => void;

  // 6. Quizzes
  quizzes: Quiz[];
  courseQuizzes: Quiz[];
  quizAttempts: QuizAttempt[];
  addQuiz: (quiz: Omit<Quiz, 'id' | 'createdAt' | 'attemptsCount' | 'averageScorePercent'>) => void;
  deleteQuiz: (id: string) => void;
  submitQuizAttempt: (quizId: string, answers: Record<string, number>) => QuizAttempt;

  // 7. Groups & Students & Zoom Lessons
  groups: StudentGroup[];
  students: Student[];
  addGroup: (group: Omit<StudentGroup, 'id' | 'studentsCount'>) => void;
  updateGroup: (id: string, updates: Partial<StudentGroup>) => void;
  deleteGroup: (id: string) => void;
  assignStudentToGroup: (studentId: string, newGroupId: string) => void;
  activeZoomGroupId: string | null;
  setActiveZoomGroupId: (groupId: string | null) => void;
  updateGroupZoom: (groupId: string, zoomUpdates: Partial<ZoomSession>) => void;
  startGroupZoomLesson: (groupId: string, topic?: string) => void;
  endGroupZoomLesson: (groupId: string) => void;

  // 8. Gradebook (Journal)
  gradebook: GradebookEntry[];
  courseGradebook: GradebookEntry[];
  updateGradeEntry: (id: string, updates: Partial<GradebookEntry>) => void;

  // 9. Analytics
  // 10. Communication & Announcements
  messages: ChatMessage[];
  announcements: CourseAnnouncement[];
  sendMessage: (text: string, recipientId?: string, groupId?: string) => void;
  addAnnouncement: (title: string, content: string, isPinned?: boolean) => void;
  addAnnouncementReply: (announcementId: string, text: string) => void;

  // Notifications
  notification: string | null;
  showNotification: (msg: string) => void;

  // Theme (Light / Dark mode)
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;
}

const LmsContext = createContext<LmsContextType | undefined>(undefined);

const STORAGE_KEY = 'talimpro_lms_v6_clean_state';

export const LmsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Accounts and Auth session
  const [accounts, setAccounts] = useState<UserAccount[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_accounts`);
    return saved ? JSON.parse(saved) : initialAccounts;
  });

  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_current_user`);
    return saved ? JSON.parse(saved) : null;
  });

  const [role, setRoleState] = useState<UserRole>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_current_user`);
    if (saved) {
      try {
        const u = JSON.parse(saved);
        if (u?.role) return u.role;
      } catch {}
    }
    return 'teacher';
  });

  const setRole = (newRole: UserRole) => {
    if (currentUser?.role === 'student') {
      setRoleState('student');
      return;
    }
    if (newRole === 'admin' && !currentUser?.isAdmin) {
      return;
    }
    setRoleState(newRole);
  };

  const [activeTab, setActiveTab] = useState<LmsNavTab>('overview');
  const [selectedCourseId, setSelectedCourseId] = useState<string>('crs-web-1');
  const [activeBookForReading, setActiveBookForReading] = useState<EBook | null>(null);
  const [activeVideoForWatching, setActiveVideoForWatching] = useState<VideoLesson | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('talimpro_theme_v1');
    return saved === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('talimpro_theme_v1', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // States
  const [courses, setCourses] = useState<Course[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_courses`);
    return saved ? JSON.parse(saved) : initialCourses;
  });

  const [modules, setModules] = useState<ModuleTopic[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_modules`);
    return saved ? JSON.parse(saved) : initialModules;
  });

  const [eBooks, setEBooks] = useState<EBook[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_ebooks`);
    return saved ? JSON.parse(saved) : initialEBooks;
  });

  const [videos, setVideos] = useState<VideoLesson[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_videos`);
    return saved ? JSON.parse(saved) : initialVideos;
  });

  const [assignments, setAssignments] = useState<Assignment[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_assignments`);
    return saved ? JSON.parse(saved) : initialAssignments;
  });

  const [submissions, setSubmissions] = useState<AssignmentSubmission[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_submissions`);
    return saved ? JSON.parse(saved) : initialSubmissions;
  });

  const [quizzes, setQuizzes] = useState<Quiz[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_quizzes`);
    return saved ? JSON.parse(saved) : initialQuizzes;
  });

  const [quizAttempts, setQuizAttempts] = useState<QuizAttempt[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_quiz_attempts`);
    return saved ? JSON.parse(saved) : [];
  });

  const [activeZoomGroupId, setActiveZoomGroupId] = useState<string | null>(null);

  const [groups, setGroups] = useState<StudentGroup[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_groups`);
    const parsed: StudentGroup[] = saved ? JSON.parse(saved) : initialGroups;
    return parsed.map((g, idx) =>
      g.zoomSession
        ? g
        : {
            ...g,
            zoomSession: {
              meetingId: `8${10 + idx} 4920 ${1100 + idx * 137}`,
              passcode: `${g.code.replace(/[^A-Z0-9]/gi, '').slice(0, 4).toUpperCase() || 'ZOOM'}26`,
              joinUrl: `https://zoom.us/j/8${10 + idx}4920${1100 + idx * 137}`,
              topic: `${g.name}: Online Zoom darsi`,
              scheduleText: 'Kelishilgan jadval asosida',
              hostName: g.mentorName || 'Guruh o‘qituvchisi',
              isLive: false,
              participantCount: 0,
            },
          }
    );
  });

  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_students`);
    return saved ? JSON.parse(saved) : initialStudents;
  });

  const [gradebook, setGradebook] = useState<GradebookEntry[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_gradebook`);
    return saved ? JSON.parse(saved) : initialGradebook;
  });

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_messages`);
    return saved ? JSON.parse(saved) : initialMessages;
  });

  const [announcements, setAnnouncements] = useState<CourseAnnouncement[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_announcements`);
    return saved ? JSON.parse(saved) : initialAnnouncements;
  });

  const [instructors, setInstructors] = useState<Instructor[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_instructors`);
    return saved ? JSON.parse(saved) : initialInstructors;
  });

  const [departments, setDepartments] = useState<Department[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_departments`);
    return saved ? JSON.parse(saved) : initialDepartments;
  });

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_audit_logs`);
    return saved ? JSON.parse(saved) : initialAuditLogs;
  });

  const [issues, setIssues] = useState<PlatformIssue[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_issues`);
    return saved ? JSON.parse(saved) : initialIssues;
  });

  const [systemConfig, setSystemConfig] = useState<SystemConfig>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_system_config`);
    return saved ? JSON.parse(saved) : initialSystemConfig;
  });

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_KEY}_courses`, JSON.stringify(courses));
      localStorage.setItem(`${STORAGE_KEY}_modules`, JSON.stringify(modules));
      localStorage.setItem(`${STORAGE_KEY}_ebooks`, JSON.stringify(eBooks));
      localStorage.setItem(`${STORAGE_KEY}_videos`, JSON.stringify(videos));
      localStorage.setItem(`${STORAGE_KEY}_assignments`, JSON.stringify(assignments));
      localStorage.setItem(`${STORAGE_KEY}_submissions`, JSON.stringify(submissions));
      localStorage.setItem(`${STORAGE_KEY}_quizzes`, JSON.stringify(quizzes));
      localStorage.setItem(`${STORAGE_KEY}_quiz_attempts`, JSON.stringify(quizAttempts));
      localStorage.setItem(`${STORAGE_KEY}_groups`, JSON.stringify(groups));
      localStorage.setItem(`${STORAGE_KEY}_students`, JSON.stringify(students));
      localStorage.setItem(`${STORAGE_KEY}_gradebook`, JSON.stringify(gradebook));
      localStorage.setItem(`${STORAGE_KEY}_messages`, JSON.stringify(messages));
      localStorage.setItem(`${STORAGE_KEY}_announcements`, JSON.stringify(announcements));
      localStorage.setItem(`${STORAGE_KEY}_instructors`, JSON.stringify(instructors));
      localStorage.setItem(`${STORAGE_KEY}_departments`, JSON.stringify(departments));
      localStorage.setItem(`${STORAGE_KEY}_audit_logs`, JSON.stringify(auditLogs));
      localStorage.setItem(`${STORAGE_KEY}_issues`, JSON.stringify(issues));
      localStorage.setItem(`${STORAGE_KEY}_system_config`, JSON.stringify(systemConfig));
      localStorage.setItem(`${STORAGE_KEY}_accounts`, JSON.stringify(accounts));
      if (currentUser) {
        localStorage.setItem(`${STORAGE_KEY}_current_user`, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(`${STORAGE_KEY}_current_user`);
      }
    } catch {
      // LocalStorage quota safety
    }
  }, [
    courses,
    modules,
    eBooks,
    videos,
    assignments,
    submissions,
    quizzes,
    quizAttempts,
    groups,
    students,
    gradebook,
    messages,
    announcements,
    instructors,
    departments,
    auditLogs,
    issues,
    systemConfig,
    accounts,
    currentUser,
  ]);

  const login = (loginId: string, password: string): { success: boolean; error?: string } => {
    const cleanId = loginId.trim().toLowerCase();
    const cleanPass = password.trim();

    if (!cleanId || !cleanPass) {
      return { success: false, error: 'Iltimos, login (email yoki telefon) va parolni kiriting!' };
    }

    const matched = accounts.find(
      (a) =>
        a.email.toLowerCase() === cleanId ||
        a.phone.replace(/[\s()-]/g, '') === cleanId.replace(/[\s()-]/g, '')
    );

    if (!matched) {
      return {
        success: false,
        error: 'Ushbu login yoki email bilan hisob topilmadi. Agar hali ro‘yxatdan o‘tmagan bo‘lsangiz, quyida ro‘yxatdan o‘ting!',
      };
    }

    if (matched.password !== cleanPass) {
      return {
        success: false,
        error: 'Kiritilgan parol noto‘g‘ri! Iltimos, tekshirib qaytadan kiriting.',
      };
    }

    const updated: UserAccount = {
      ...matched,
      lastLoginAt: 'Hozirgina',
    };

    setCurrentUser(updated);
    setRoleState(updated.role);
    setAccounts((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));
    localStorage.setItem(`${STORAGE_KEY}_current_user`, JSON.stringify(updated));

    addAuditLog(
      'Tizimga kirish',
      updated.fullName,
      `${updated.role.toUpperCase()} roli bilan muvaffaqiyatli autentifikatsiyadan o‘tildi.`
    );
    showNotification(`Xush kelibsiz, ${updated.fullName}!`);
    return { success: true };
  };

  const registerUser = (payload: RegisterPayload): { success: boolean; error?: string } => {
    const cleanEmail = payload.email.trim().toLowerCase();
    const cleanPhone = payload.phone.trim();
    const cleanPass = payload.password.trim();

    if (!payload.fullName.trim() || !cleanEmail || !cleanPass) {
      return { success: false, error: 'Iltimos, barcha majburiy maydonlarni to‘ldiring!' };
    }

    if (cleanPass.length < 6) {
      return { success: false, error: 'Xavfsizlik uchun parol kamida 6 ta belgidan iborat bo‘lishi shart!' };
    }

    const exists = accounts.some((a) => a.email.toLowerCase() === cleanEmail);
    if (exists) {
      return {
        success: false,
        error: 'Ushbu elektron pochta manzili bilan foydalanuvchi allaqachon mavjud! Iltimos, kirish oynasidan foydalaning.',
      };
    }

    const normalizedRole: UserRole = payload.role === 'teacher' ? 'teacher' : 'student';
    const hasExistingAdminTeacher = accounts.some((a) => a.isAdmin) || instructors.some((i) => i.isAdmin);
    const shouldBeAdminTeacher = normalizedRole === 'teacher' && !hasExistingAdminTeacher;

    const newAccount: UserAccount = {
      id: `usr-${Date.now().toString(36)}`,
      fullName: payload.fullName.trim(),
      email: cleanEmail,
      phone: cleanPhone || '+998 90 000 00 00',
      role: normalizedRole,
      isAdmin: shouldBeAdminTeacher,
      password: cleanPass,
      avatar:
        normalizedRole === 'teacher'
          ? 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'
          : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      groupId: payload.groupId,
      groupName: payload.groupName,
      department: payload.department,
      academicDegree: payload.academicDegree,
      studentIdNumber:
        normalizedRole === 'student' ? `TAL-${Math.floor(1000 + Math.random() * 9000)}` : undefined,
      createdAt: new Date().toISOString().split('T')[0],
      lastLoginAt: 'Hozirgina',
    };

    setAccounts((prev) => [newAccount, ...prev]);
    setCurrentUser(newAccount);
    setRoleState(newAccount.role);
    localStorage.setItem(`${STORAGE_KEY}_current_user`, JSON.stringify(newAccount));

    if (normalizedRole === 'student') {
      const targetGroupId = payload.groupId || 'grp-412';
      const newStd: Student = {
        id: `std-${Date.now().toString(36)}`,
        fullName: newAccount.fullName,
        email: newAccount.email,
        phone: newAccount.phone,
        groupId: targetGroupId,
        groupName: payload.groupName || 'DI-412',
        avatar: newAccount.avatar,
        enrolledCourseIds: [selectedCourseId || 'crs-web-1'],
        attendanceRate: 100,
        averageGrade: 0,
        lastActive: 'Hozirgina',
      };
      setStudents((prev) => [newStd, ...prev]);
      setGroups((prev) =>
        prev.map((g) => (g.id === targetGroupId ? { ...g, studentsCount: g.studentsCount + 1 } : g))
      );
    } else if (normalizedRole === 'teacher') {
      const newInst: Instructor = {
        id: `inst-${Date.now().toString(36)}`,
        fullName: newAccount.fullName,
        email: newAccount.email,
        phone: newAccount.phone,
        department: payload.department || 'Dasturiy Taʼminot',
        academicDegree: payload.academicDegree || 'Katta O‘qituvchi',
        assignedCourseIds: [selectedCourseId || 'crs-web-1'],
        status: 'active',
        isAdmin: shouldBeAdminTeacher,
        avatar: newAccount.avatar,
        joinedDate: new Date().toISOString().split('T')[0],
      };
      setInstructors((prev) => [newInst, ...prev]);
    }

    addAuditLog(
      'Yangi foydalanuvchi ro‘yxatdan o‘tdi',
      newAccount.fullName,
      `${normalizedRole === 'teacher' ? 'O‘qituvchi' : 'Talaba'} sifatida ro‘yxatdan o‘tdi${
        shouldBeAdminTeacher ? ' (Tizim Admini huquqi berildi)' : ''
      }.`
    );
    showNotification(
      shouldBeAdminTeacher
        ? `Xush kelibsiz, ${newAccount.fullName}! Siz birinchi o‘qituvchi sifatida Admin Paneli huquqini ham oldingiz.`
        : `Ro‘yxatdan o‘tish muvaffaqiyatli yakunlandi! Xush kelibsiz, ${newAccount.fullName}!`
    );
    return { success: true };
  };

  const logout = () => {
    const name = currentUser?.fullName || 'Foydalanuvchi';
    setCurrentUser(null);
    localStorage.removeItem(`${STORAGE_KEY}_current_user`);
    addAuditLog('Tizimdan chiqish', name, 'Sessiya xavfsiz yakunlandi.');
    showNotification('Tizimdan muvaffaqiyatli chiqildi. Qayta kirish uchun parolingizni kiriting.');
  };

  const quickDemoLogin = (demoRole: UserRole) => {
    const match = accounts.find((a) => a.role === demoRole) || accounts[0];
    if (match) {
      const updated = { ...match, lastLoginAt: 'Hozirgina' };
      setCurrentUser(updated);
      setRoleState(demoRole);
      localStorage.setItem(`${STORAGE_KEY}_current_user`, JSON.stringify(updated));
      showNotification(`${updated.fullName} sifatida kirdingiz`);
    }
  };

  const addAuditLog = (
    action: string,
    target: string,
    details: string,
    severity: AuditLog['severity'] = 'info'
  ) => {
    const newLog: AuditLog = {
      id: `log-${Date.now().toString(36)}`,
      timestamp: 'Hozirgina',
      actorName:
        currentUser?.fullName ||
        (role === 'admin'
          ? 'Administrator'
          : role === 'teacher'
          ? 'O‘qituvchi'
          : 'Talaba'),
      actorRole: role,
      action,
      target,
      details,
      severity,
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  const addInstructor = (data: Omit<Instructor, 'id' | 'joinedDate'>) => {
    const newInst: Instructor = {
      ...data,
      id: `inst-${Date.now().toString(36)}`,
      joinedDate: new Date().toISOString().split('T')[0],
    };
    setInstructors((prev) => [newInst, ...prev]);
    addAuditLog('Yangi o‘qituvchi qo‘shildi', newInst.fullName, `${newInst.department} kafedrasiga yangi o‘qituvchi tayinlandi.`);
    showNotification(`"${newInst.fullName}" o‘qituvchilar safiga qo‘shildi`);
  };

  const updateInstructor = (id: string, updates: Partial<Instructor>) => {
    setInstructors((prev) =>
      prev.map((inst) => (inst.id === id ? { ...inst, ...updates } : inst))
    );
    addAuditLog('O‘qituvchi maʼlumotlari yangilandi', id, 'Profil yoki holat o‘zgartirildi');
    showNotification('O‘qituvchi maʼlumotlari yangilandi');
  };

  const deleteInstructor = (id: string) => {
    const target = instructors.find((i) => i.id === id);
    setInstructors((prev) => prev.filter((i) => i.id !== id));
    addAuditLog('O‘qituvchi tizimdan o‘chirildi', target?.fullName || id, 'Hisob va ruxsatlar bekor qilindi', 'warning');
    showNotification('O‘qituvchi o‘chirildi');
  };

  const setTeacherAdminStatus = (instructorId: string) => {
    const target = instructors.find((i) => i.id === instructorId);
    if (!target) return;

    setInstructors((prev) =>
      prev.map((i) => ({ ...i, isAdmin: i.id === instructorId }))
    );

    setAccounts((prev) =>
      prev.map((acc) => {
        if (acc.role !== 'teacher') return acc;
        return {
          ...acc,
          isAdmin: acc.email.toLowerCase() === target.email.toLowerCase(),
        };
      })
    );

    if (currentUser && currentUser.role === 'teacher') {
      const isNowAdmin = currentUser.email.toLowerCase() === target.email.toLowerCase();
      setCurrentUser({ ...currentUser, isAdmin: isNowAdmin });
    }

    addAuditLog(
      'Admin huquqi tayinlandi',
      target.fullName,
      `${target.fullName} platformaning Admin o‘qituvchisi etib tayinlandi.`,
      'warning'
    );
    showNotification(`"${target.fullName}" Admin o‘qituvchi etib tayinlandi`);
  };

  const reportIssue = (
    data: Omit<PlatformIssue, 'id' | 'status' | 'reportedBy' | 'reportedByRole' | 'createdAt'>
  ) => {
    const newIssue: PlatformIssue = {
      ...data,
      id: `iss-${Date.now().toString(36)}`,
      status: 'ochiq',
      reportedBy: currentUser?.fullName || 'Foydalanuvchi',
      reportedByRole: currentUser?.role || role,
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    };
    setIssues((prev) => [newIssue, ...prev]);
    addAuditLog(
      'Platforma kamchiligi qayd etildi',
      newIssue.title,
      `${newIssue.reportedBy} tomonidan "${newIssue.category}" bo‘yicha kamchilik yuborildi.`,
      newIssue.priority === 'kritik' ? 'critical' : 'warning'
    );
    showNotification('Kamchilik haqida xabar Admin panelga yuborildi!');
  };

  const updateIssueStatus = (
    id: string,
    status: PlatformIssue['status'],
    resolutionNote?: string
  ) => {
    const target = issues.find((iss) => iss.id === id);
    setIssues((prev) =>
      prev.map((iss) => {
        if (iss.id !== id) return iss;
        return {
          ...iss,
          status,
          resolutionNote: resolutionNote !== undefined ? resolutionNote : iss.resolutionNote,
          resolvedBy: status === 'tuzatildi' ? currentUser?.fullName || 'Admin O‘qituvchi' : iss.resolvedBy,
          resolvedAt:
            status === 'tuzatildi'
              ? new Date().toISOString().slice(0, 16).replace('T', ' ')
              : iss.resolvedAt,
        };
      })
    );
    if (target) {
      addAuditLog(
        `Kamchilik holati yangilandi (${status})`,
        target.title,
        resolutionNote || `Admin tomonidan holat "${status}" qilib belgilandi.`
      );
    }
    showNotification(
      status === 'tuzatildi' ? 'Kamchilik muvaffaqiyatli tuzatildi!' : 'Kamchilik holati yangilandi'
    );
  };

  const deleteIssue = (id: string) => {
    setIssues((prev) => prev.filter((i) => i.id !== id));
    showNotification('Kamchilik yozuvi o‘chirildi');
  };

  const runAutoFixDiagnostics = (): number => {
    let fixedCount = 0;

    // 1. Fix group student counts
    setGroups((prev) =>
      prev.map((g, idx) => {
        const realCount = students.filter((s) => s.groupId === g.id).length;
        const needsZoom = !g.zoomSession;
        if (g.studentsCount !== realCount || needsZoom) fixedCount++;
        return {
          ...g,
          studentsCount: realCount,
          zoomSession: g.zoomSession || {
            meetingId: `8${10 + idx} 4920 ${1100 + idx * 137}`,
            passcode: `${g.code.replace(/[^A-Z0-9]/gi, '').slice(0, 4).toUpperCase() || 'ZOOM'}26`,
            joinUrl: `https://zoom.us/j/8${10 + idx}4920${1100 + idx * 137}`,
            topic: `${g.name}: Online Zoom darsi`,
            scheduleText: 'Kelishilgan jadval asosida',
            hostName: g.mentorName || 'Guruh o‘qituvchisi',
            isLive: false,
            participantCount: 0,
          },
        };
      })
    );

    // 2. Ensure every registered student has a gradebook entry for active course
    setGradebook((prev) => {
      const additions: GradebookEntry[] = [];
      students.forEach((std) => {
        const hasEntry = prev.some(
          (g) => g.studentId === std.id && g.courseId === selectedCourseId
        );
        if (!hasEntry) {
          fixedCount++;
          additions.push({
            id: `gb-fix-${Date.now().toString(36)}-${std.id}`,
            studentId: std.id,
            courseId: selectedCourseId,
            studentName: std.fullName,
            studentGroup: std.groupName,
            attendancePercent: std.attendanceRate || 100,
            assignmentsScore: 0,
            quizzesScore: 0,
            midtermExamScore: 0,
            finalExamScore: 0,
            totalScore: 0,
            letterGrade: 'F',
            updatedAt: new Date().toISOString().split('T')[0],
          });
        }
      });
      return [...prev, ...additions];
    });

    addAuditLog(
      'Avtomatik diagnostika va tuzatish',
      'LMS Maʼlumotlar Bazasi',
      `Guruhlar tarkibi, Zoom xonalari va baholash jurnali tekshirilib sinxronlashtirildi.`
    );
    showNotification('Tizim tekshirildi va texnik nomuvofiqliklar tuzatildi!');
    return fixedCount;
  };

  const addStudent = (
    data: Omit<Student, 'id' | 'attendanceRate' | 'averageGrade' | 'lastActive'>
  ) => {
    const newStd: Student = {
      ...data,
      id: `std-${Date.now().toString(36)}`,
      attendanceRate: 100,
      averageGrade: 85,
      lastActive: 'Hozirgina',
    };
    setStudents((prev) => [newStd, ...prev]);
    // update group count
    setGroups((prev) =>
      prev.map((g) => (g.id === newStd.groupId ? { ...g, studentsCount: g.studentsCount + 1 } : g))
    );
    addAuditLog('Yangi talaba qabul qilindi', newStd.fullName, `${newStd.groupName} guruhiga yangi talaba biriktirildi.`);
    showNotification(`"${newStd.fullName}" talabalar bazasiga kiritildi`);
  };

  const updateStudent = (id: string, updates: Partial<Student>) => {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates } : s)));
    showNotification('Talaba maʼlumotlari yangilandi');
  };

  const deleteStudent = (id: string) => {
    const target = students.find((s) => s.id === id);
    setStudents((prev) => prev.filter((s) => s.id !== id));
    addAuditLog('Talaba tizimdan o‘chirildi', target?.fullName || id, 'Guruh va kurslardan chiqarildi', 'warning');
    showNotification('Talaba o‘chirildi');
  };

  const addDepartment = (data: Omit<Department, 'id' | 'teachersCount' | 'studentsCount'>) => {
    const newDept: Department = {
      ...data,
      id: `dept-${Date.now().toString(36)}`,
      teachersCount: 5,
      studentsCount: 120,
    };
    setDepartments((prev) => [...prev, newDept]);
    addAuditLog('Yangi kafedra tashkil etildi', newDept.name, `${newDept.faculty} fakulteti tarkibida.`);
    showNotification(`"${newDept.name}" kafedrasi yaratildi`);
  };

  const updateSystemConfig = (updates: Partial<SystemConfig>) => {
    setSystemConfig((prev) => ({ ...prev, ...updates }));
    addAuditLog('Tizim sozlamalari yangilandi', 'Global Konfiguratsiya', 'Akademik semestr yoki tizim sozlamalari o‘zgartirildi');
    showNotification('Tizim sozlamalari saqlandi');
  };

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification((curr) => (curr === msg ? null : curr));
    }, 3500);
  };

  const currentCourse = courses.find((c) => c.id === selectedCourseId) || courses[0];
  const courseModules = modules.filter((m) => m.courseId === selectedCourseId);
  const courseEBooks = eBooks.filter((b) => b.courseId === selectedCourseId);
  const courseVideos = videos.filter((v) => v.courseId === selectedCourseId);
  const courseAssignments = assignments.filter((a) => a.courseId === selectedCourseId);
  const courseQuizzes = quizzes.filter((q) => q.courseId === selectedCourseId);
  const courseGradebook = gradebook.filter((g) => g.courseId === selectedCourseId);

  // 1. Courses CRUD
  const addCourse = (data: Omit<Course, 'id' | 'createdAt' | 'enrolledStudentsCount'>) => {
    const newCourse: Course = {
      ...data,
      id: `crs-${Date.now().toString(36)}`,
      createdAt: new Date().toISOString().split('T')[0],
      enrolledStudentsCount: 20,
    };
    setCourses((prev) => [newCourse, ...prev]);
    setSelectedCourseId(newCourse.id);
    showNotification(`"${newCourse.title}" kursi muvaffaqiyatli yaratildi!`);
  };

  const updateCourse = (id: string, updates: Partial<Course>) => {
    setCourses((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
    showNotification('Kurs maʼlumotlari yangilandi');
  };

  const deleteCourse = (id: string) => {
    setCourses((prev) => prev.filter((c) => c.id !== id));
    if (selectedCourseId === id) {
      const remaining = courses.filter((c) => c.id !== id);
      if (remaining.length > 0) setSelectedCourseId(remaining[0].id);
    }
    showNotification('Kurs o‘chirildi');
  };

  // 2. Modules & Lessons
  const addModule = (courseId: string, title: string, description: string) => {
    const newMod: ModuleTopic = {
      id: `mod-${Date.now().toString(36)}`,
      courseId,
      order: courseModules.length + 1,
      title,
      description,
      createdBy: currentUser?.fullName || 'O‘qituvchi',
      lessons: [],
    };
    setModules((prev) => [...prev, newMod]);
    showNotification(`"${title}" yangi mavzu moduli qo‘shildi`);
  };

  const updateModule = (id: string, title: string, description: string) => {
    setModules((prev) => prev.map((m) => (m.id === id ? { ...m, title, description } : m)));
    showNotification('Modul maʼlumotlari yangilandi');
  };

  const deleteModule = (id: string) => {
    setModules((prev) => prev.filter((m) => m.id !== id));
    showNotification('Modul o‘chirildi');
  };

  const addLesson = (moduleId: string, lessonData: Omit<Lesson, 'id' | 'moduleId' | 'order'>) => {
    setModules((prev) =>
      prev.map((mod) => {
        if (mod.id === moduleId) {
          const newLesson: Lesson = {
            ...lessonData,
            id: `lsn-${Date.now().toString(36)}`,
            moduleId,
            order: mod.lessons.length + 1,
            completed: false,
          };
          return {
            ...mod,
            lessons: [...mod.lessons, newLesson],
          };
        }
        return mod;
      })
    );
    showNotification('Yangi dars mavzusi muvaffaqiyatli qo‘shildi');
  };

  const updateLesson = (moduleId: string, lessonId: string, updates: Partial<Lesson>) => {
    setModules((prev) =>
      prev.map((mod) => {
        if (mod.id === moduleId) {
          return {
            ...mod,
            lessons: mod.lessons.map((l) => (l.id === lessonId ? { ...l, ...updates } : l)),
          };
        }
        return mod;
      })
    );
    showNotification('Dars o‘zgartirildi');
  };

  const deleteLesson = (moduleId: string, lessonId: string) => {
    setModules((prev) =>
      prev.map((mod) => {
        if (mod.id === moduleId) {
          return {
            ...mod,
            lessons: mod.lessons.filter((l) => l.id !== lessonId),
          };
        }
        return mod;
      })
    );
    showNotification('Dars o‘chirildi');
  };

  const toggleLessonCompleted = (lessonId: string) => {
    setModules((prev) =>
      prev.map((mod) => ({
        ...mod,
        lessons: mod.lessons.map((l) => (l.id === lessonId ? { ...l, completed: !l.completed } : l)),
      }))
    );
  };

  // 3. E-books
  const addEBook = (bookData: Omit<EBook, 'id' | 'uploadedAt'>) => {
    const newBook: EBook = {
      ...bookData,
      id: `bk-${Date.now().toString(36)}`,
      uploadedAt: new Date().toISOString().split('T')[0],
    };
    setEBooks((prev) => [newBook, ...prev]);
    showNotification(`"${newBook.title}" elektron darsligi kutubxonaga joylandi`);
  };

  const deleteEBook = (id: string) => {
    setEBooks((prev) => prev.filter((b) => b.id !== id));
    showNotification('Elektron darslik o‘chirildi');
  };

  // 4. Videos
  const addVideo = (videoData: Omit<VideoLesson, 'id' | 'createdAt' | 'viewsCount'>) => {
    const newVid: VideoLesson = {
      ...videoData,
      id: `vid-${Date.now().toString(36)}`,
      viewsCount: 0,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setVideos((prev) => [newVid, ...prev]);
    showNotification(`"${newVid.title}" video darsi muvaffaqiyatli joylashtirildi`);
  };

  const deleteVideo = (id: string) => {
    setVideos((prev) => prev.filter((v) => v.id !== id));
    showNotification('Video dars o‘chirildi');
  };

  // 5. Assignments
  const addAssignment = (data: Omit<Assignment, 'id' | 'createdAt' | 'submissionsCount' | 'gradedCount'>) => {
    const newAsg: Assignment = {
      ...data,
      id: `asg-${Date.now().toString(36)}`,
      submissionsCount: 0,
      gradedCount: 0,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setAssignments((prev) => [newAsg, ...prev]);
    showNotification(`"${newAsg.title}" yangi topshirig‘i eʼlon qilindi`);
  };

  const deleteAssignment = (id: string) => {
    setAssignments((prev) => prev.filter((a) => a.id !== id));
    showNotification('Topshiriq o‘chirildi');
  };

  const gradeSubmission = (submissionId: string, score: number, feedback: string) => {
    const targetSub = submissions.find((s) => s.id === submissionId);
    if (!targetSub) return;

    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === submissionId
          ? {
              ...s,
              score,
              teacherFeedback: feedback,
              status: 'graded',
              gradedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
            }
          : s
      )
    );

    // Update assignment gradedCount
    setAssignments((prev) =>
      prev.map((a) =>
        a.id === targetSub.assignmentId ? { ...a, gradedCount: Math.min(a.submissionsCount, a.gradedCount + 1) } : a
      )
    );

    // Update gradebook automatically
    setGradebook((prev) =>
      prev.map((entry) => {
        if (entry.studentId === targetSub.studentId && entry.courseId === selectedCourseId) {
          const newAssignmentScore = Math.min(30, Math.round((score / targetSub.maxScore) * 30));
          const total =
            newAssignmentScore + entry.quizzesScore + entry.midtermExamScore + entry.finalExamScore;
          let letter: GradebookEntry['letterGrade'] = 'F';
          if (total >= 90) letter = 'A';
          else if (total >= 80) letter = 'B';
          else if (total >= 70) letter = 'C';
          else if (total >= 60) letter = 'D';

          return {
            ...entry,
            assignmentsScore: newAssignmentScore,
            totalScore: total,
            letterGrade: letter,
            updatedAt: new Date().toISOString().split('T')[0],
          };
        }
        return entry;
      })
    );

    showNotification(`Talaba ishi baholandi: ${score} ball qo‘yildi`);
  };

  const submitStudentWork = (assignmentId: string, notes: string, fileName = 'vazifa_yechimi.zip') => {
    const studentId = currentUser?.id || (students[0]?.id || `std-${Date.now().toString(36)}`);
    const studentName = currentUser?.fullName || (students[0]?.fullName || 'Talaba');
    const studentGroup = currentUser?.groupName || (students[0]?.groupName || (groups[0]?.code || 'DI-412'));

    const newSub: AssignmentSubmission = {
      id: `sub-${Date.now().toString(36)}`,
      assignmentId,
      studentId,
      studentName,
      studentGroup,
      submittedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      fileName,
      studentNotes: notes,
      maxScore: 30,
      status: 'submitted',
    };
    setSubmissions((prev) => [newSub, ...prev]);
    setAssignments((prev) =>
      prev.map((a) => (a.id === assignmentId ? { ...a, submissionsCount: a.submissionsCount + 1 } : a))
    );

    // Ensure student exists in gradebook
    setGradebook((prev) => {
      const exists = prev.some((g) => g.studentId === studentId && g.courseId === selectedCourseId);
      if (exists) return prev;
      const newEntry: GradebookEntry = {
        id: `gb-${Date.now().toString(36)}`,
        studentId,
        courseId: selectedCourseId,
        studentName,
        studentGroup,
        attendancePercent: 100,
        assignmentsScore: 0,
        quizzesScore: 0,
        midtermExamScore: 0,
        finalExamScore: 0,
        totalScore: 0,
        letterGrade: 'F',
        updatedAt: new Date().toISOString().split('T')[0],
      };
      return [...prev, newEntry];
    });

    showNotification('Topshirig‘ingiz muvaffaqiyatli yuklandi va o‘qituvchiga yuborildi!');
  };

  // 6. Quizzes
  const addQuiz = (data: Omit<Quiz, 'id' | 'createdAt' | 'attemptsCount' | 'averageScorePercent'>) => {
    const newQuiz: Quiz = {
      ...data,
      id: `qz-${Date.now().toString(36)}`,
      attemptsCount: 0,
      averageScorePercent: 0,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setQuizzes((prev) => [newQuiz, ...prev]);
    showNotification(`"${newQuiz.title}" testi muvaffaqiyatli yaratildi`);
  };

  const deleteQuiz = (id: string) => {
    setQuizzes((prev) => prev.filter((q) => q.id !== id));
    showNotification('Test o‘chirildi');
  };

  const submitQuizAttempt = (quizId: string, answers: Record<string, number>): QuizAttempt => {
    const targetQuiz = quizzes.find((q) => q.id === quizId);
    if (!targetQuiz) throw new Error('Test topilmadi');

    const studentId = currentUser?.id || (students[0]?.id || `std-${Date.now().toString(36)}`);
    const studentName = currentUser?.fullName || (students[0]?.fullName || 'Talaba');
    const studentGroup = currentUser?.groupName || (students[0]?.groupName || (groups[0]?.code || 'DI-412'));

    let totalPoints = 0;
    targetQuiz.questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswerIndex) {
        totalPoints += q.points;
      }
    });

    const percentage = Math.round((totalPoints / targetQuiz.totalPoints) * 100);
    const passed = percentage >= targetQuiz.passingScorePercent;

    const attempt: QuizAttempt = {
      id: `att-${Date.now().toString(36)}`,
      quizId,
      studentId,
      studentName,
      studentGroup,
      score: totalPoints,
      maxScore: targetQuiz.totalPoints,
      percentage,
      passed,
      completedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      answers,
    };

    setQuizAttempts((prev) => [attempt, ...prev]);
    setQuizzes((prev) =>
      prev.map((q) => {
        if (q.id === quizId) {
          const newCount = q.attemptsCount + 1;
          const newAvg = Math.round((q.averageScorePercent * q.attemptsCount + percentage) / newCount);
          return {
            ...q,
            attemptsCount: newCount,
            averageScorePercent: newAvg,
          };
        }
        return q;
      })
    );

    // Update or insert gradebook entry for quizzes
    setGradebook((prev) => {
      const exists = prev.some((g) => g.studentId === studentId && g.courseId === selectedCourseId);
      const newQuizScore = Math.min(20, Math.round((totalPoints / targetQuiz.totalPoints) * 20));

      if (!exists) {
        let letter: GradebookEntry['letterGrade'] = 'F';
        if (newQuizScore >= 18) letter = 'A';
        else if (newQuizScore >= 16) letter = 'B';
        else if (newQuizScore >= 14) letter = 'C';
        return [
          ...prev,
          {
            id: `gb-${Date.now().toString(36)}`,
            studentId,
            courseId: selectedCourseId,
            studentName,
            studentGroup,
            attendancePercent: 100,
            assignmentsScore: 0,
            quizzesScore: newQuizScore,
            midtermExamScore: 0,
            finalExamScore: 0,
            totalScore: newQuizScore,
            letterGrade: letter,
            updatedAt: new Date().toISOString().split('T')[0],
          },
        ];
      }

      return prev.map((entry) => {
        if (entry.studentId === studentId && entry.courseId === selectedCourseId) {
          const total =
            entry.assignmentsScore + newQuizScore + entry.midtermExamScore + entry.finalExamScore;
          let letter: GradebookEntry['letterGrade'] = 'F';
          if (total >= 90) letter = 'A';
          else if (total >= 80) letter = 'B';
          else if (total >= 70) letter = 'C';
          else if (total >= 60) letter = 'D';
          return {
            ...entry,
            quizzesScore: newQuizScore,
            totalScore: total,
            letterGrade: letter,
            updatedAt: new Date().toISOString().split('T')[0],
          };
        }
        return entry;
      });
    });

    showNotification(`Test topshirildi: ${percentage}% (${passed ? "Muvaffaqiyatli o'tdingiz" : "O'ta olmadingiz"})`);
    return attempt;
  };

  // 7. Groups & Zoom Lessons
  const generateDefaultZoom = (name: string, code: string, mentorName: string): ZoomSession => {
    const numA = Math.floor(700 + Math.random() * 299);
    const numB = Math.floor(1000 + Math.random() * 8999);
    const numC = Math.floor(1000 + Math.random() * 8999);
    const cleanCode = code.replace(/[^A-Z0-9]/gi, '').slice(0, 4).toUpperCase() || 'LMS';
    return {
      meetingId: `${numA} ${numB} ${numC}`,
      passcode: `${cleanCode}26`,
      joinUrl: `https://zoom.us/j/${numA}${numB}${numC}`,
      topic: `${name}: Online Zoom darsi`,
      scheduleText: 'Jadval bo‘yicha online dars',
      hostName: mentorName || 'Guruh o‘qituvchisi',
      isLive: false,
      participantCount: 0,
    };
  };

  const addGroup = (data: Omit<StudentGroup, 'id' | 'studentsCount'>) => {
    const newGrp: StudentGroup = {
      ...data,
      id: `grp-${Date.now().toString(36)}`,
      studentsCount: 0,
      zoomSession: data.zoomSession || generateDefaultZoom(data.name, data.code, data.mentorName),
    };
    setGroups((prev) => [...prev, newGrp]);
    showNotification(`"${newGrp.name}" yangi akademik guruhi yaratildi (Zoom xonasi biriktirildi)`);
  };

  const updateGroup = (id: string, updates: Partial<StudentGroup>) => {
    setGroups((prev) => prev.map((g) => (g.id === id ? { ...g, ...updates } : g)));
    showNotification('Guruh maʼlumotlari yangilandi');
  };

  const deleteGroup = (id: string) => {
    setGroups((prev) => prev.filter((g) => g.id !== id));
    showNotification('Guruh o‘chirildi');
  };

  const assignStudentToGroup = (studentId: string, newGroupId: string) => {
    const targetGroup = groups.find((g) => g.id === newGroupId);
    if (!targetGroup) return;

    setStudents((prev) =>
      prev.map((std) =>
        std.id === studentId ? { ...std, groupId: newGroupId, groupName: targetGroup.code } : std
      )
    );

    // Recalculate studentsCount in groups
    setGroups((prev) =>
      prev.map((g) => {
        const count = students.filter((s) => (s.id === studentId ? newGroupId === g.id : s.groupId === g.id)).length;
        return { ...g, studentsCount: count };
      })
    );

    showNotification('Talaba yangi guruhga muvaffaqiyatli biriktirildi');
  };

  const updateGroupZoom = (groupId: string, zoomUpdates: Partial<ZoomSession>) => {
    setGroups((prev) =>
      prev.map((g) => {
        if (g.id !== groupId) return g;
        const base = g.zoomSession || generateDefaultZoom(g.name, g.code, g.mentorName);
        return {
          ...g,
          zoomSession: {
            ...base,
            ...zoomUpdates,
          },
        };
      })
    );
    showNotification('Guruhning Zoom dars sozlamalari saqlandi');
  };

  const startGroupZoomLesson = (groupId: string, topic?: string) => {
    const target = groups.find((g) => g.id === groupId);
    if (!target) return;
    const hostName = currentUser?.fullName || 'O‘qituvchi';
    setGroups((prev) =>
      prev.map((g) => {
        if (g.id !== groupId) return g;
        const base = g.zoomSession || generateDefaultZoom(g.name, g.code, g.mentorName);
        return {
          ...g,
          zoomSession: {
            ...base,
            topic: topic?.trim() ? topic.trim() : base.topic,
            hostName,
            isLive: true,
            startedAt: 'Hozirgina',
            participantCount: Math.max(1, base.participantCount),
          },
        };
      })
    );
    setActiveZoomGroupId(groupId);
    addAuditLog(
      'Zoom darsi boshlandi',
      target.code,
      `${hostName} tomonidan ${target.name} guruhi uchun jonli Zoom darsi ochildi.`
    );
    showNotification(`${target.code} guruhi uchun Zoom darsi boshlandi!`);
  };

  const endGroupZoomLesson = (groupId: string) => {
    const target = groups.find((g) => g.id === groupId);
    if (!target) return;
    setGroups((prev) =>
      prev.map((g) => {
        if (g.id !== groupId || !g.zoomSession) return g;
        return {
          ...g,
          zoomSession: {
            ...g.zoomSession,
            isLive: false,
            participantCount: 0,
            startedAt: undefined,
          },
        };
      })
    );
    if (activeZoomGroupId === groupId) {
      setActiveZoomGroupId(null);
    }
    addAuditLog(
      'Zoom darsi yakunlandi',
      target.code,
      `${target.name} guruhi uchun Zoom darsi yakunlandi.`
    );
    showNotification(`${target.code} guruhining Zoom darsi yakunlandi`);
  };

  // 8. Gradebook
  const updateGradeEntry = (id: string, updates: Partial<GradebookEntry>) => {
    setGradebook((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const updated = { ...item, ...updates, updatedAt: new Date().toISOString().split('T')[0] };
          const total =
            (updated.assignmentsScore ?? 0) +
            (updated.quizzesScore ?? 0) +
            (updated.midtermExamScore ?? 0) +
            (updated.finalExamScore ?? 0);
          let letter: GradebookEntry['letterGrade'] = 'F';
          if (total >= 90) letter = 'A';
          else if (total >= 80) letter = 'B';
          else if (total >= 70) letter = 'C';
          else if (total >= 60) letter = 'D';

          return { ...updated, totalScore: total, letterGrade: letter };
        }
        return item;
      })
    );
    showNotification('Baholash jurnali yangilandi');
  };

  // 10. Communication
  const sendMessage = (text: string, recipientId?: string, groupId?: string) => {
    const isTeacher = role === 'teacher';
    const senderName =
      currentUser?.fullName || (role === 'admin' ? 'Administrator' : isTeacher ? 'O‘qituvchi' : 'Talaba');
    const senderAvatar =
      currentUser?.avatar ||
      (isTeacher
        ? 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'
        : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150');

    const newMsg: ChatMessage = {
      id: `msg-${Date.now().toString(36)}`,
      courseId: selectedCourseId,
      senderId: currentUser?.id || (isTeacher ? 'inst-me' : 'std-me'),
      senderName,
      senderRole: role,
      senderAvatar,
      recipientId,
      groupId: groupId || (currentUser?.groupId || 'grp-412'),
      text,
      timestamp: 'Hozirgina',
      status: 'sent',
    };
    setMessages((prev) => [...prev, newMsg]);
  };

  const addAnnouncement = (title: string, content: string, isPinned = false) => {
    const newAnc: CourseAnnouncement = {
      id: `anc-${Date.now().toString(36)}`,
      courseId: selectedCourseId,
      title,
      content,
      authorName: currentUser?.fullName || (role === 'admin' ? 'Administrator' : 'O‘qituvchi'),
      date: new Date().toISOString().split('T')[0],
      isPinned,
      replies: [],
    };
    setAnnouncements((prev) => [newAnc, ...prev]);
    showNotification('Yangi eʼlon muvaffaqiyatli joylashtirildi');
  };

  const addAnnouncementReply = (announcementId: string, text: string) => {
    const isTeacher = role === 'teacher';
    const reply = {
      id: `rep-${Date.now().toString(36)}`,
      authorName: currentUser?.fullName || (role === 'admin' ? 'Administrator' : isTeacher ? 'O‘qituvchi' : 'Talaba'),
      authorRole: role,
      text,
      date: 'Hozirgina',
    };
    setAnnouncements((prev) =>
      prev.map((a) => (a.id === announcementId ? { ...a, replies: [...a.replies, reply] } : a))
    );
    showNotification('Fikr-mulohazangiz qo‘shildi');
  };

  return (
    <LmsContext.Provider
      value={{
        role,
        setRole,
        activeTab,
        setActiveTab,
        selectedCourseId,
        setSelectedCourseId,
        currentCourse,
        currentUser,
        accounts,
        login,
        registerUser,
        logout,
        quickDemoLogin,
        courses,
        addCourse,
        updateCourse,
        deleteCourse,
        modules,
        courseModules,
        addModule,
        updateModule,
        deleteModule,
        addLesson,
        updateLesson,
        deleteLesson,
        toggleLessonCompleted,
        eBooks,
        courseEBooks,
        activeBookForReading,
        setActiveBookForReading,
        addEBook,
        deleteEBook,
        videos,
        courseVideos,
        activeVideoForWatching,
        setActiveVideoForWatching,
        addVideo,
        deleteVideo,
        assignments,
        courseAssignments,
        submissions,
        addAssignment,
        deleteAssignment,
        gradeSubmission,
        submitStudentWork,
        quizzes,
        courseQuizzes,
        quizAttempts,
        addQuiz,
        deleteQuiz,
        submitQuizAttempt,
        groups,
        students,
        addGroup,
        updateGroup,
        deleteGroup,
        assignStudentToGroup,
        activeZoomGroupId,
        setActiveZoomGroupId,
        updateGroupZoom,
        startGroupZoomLesson,
        endGroupZoomLesson,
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
        addStudent,
        updateStudent,
        deleteStudent,
        departments,
        addDepartment,
        auditLogs,
        addAuditLog,
        systemConfig,
        updateSystemConfig,
        gradebook,
        courseGradebook,
        updateGradeEntry,
        messages,
        announcements,
        sendMessage,
        addAnnouncement,
        addAnnouncementReply,
        notification,
        showNotification,
        theme,
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </LmsContext.Provider>
  );
};

export const useLms = () => {
  const context = useContext(LmsContext);
  if (!context) throw new Error('useLms must be used within LmsProvider');
  return context;
};
