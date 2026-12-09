export type UserRole = 'admin' | 'teacher' | 'student';

export interface UserAccount {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  password: string; // Plain/hash for client mock
  avatar: string;
  groupId?: string; // Talabalar uchun
  groupName?: string;
  department?: string; // O'qituvchilar uchun
  academicDegree?: string;
  studentIdNumber?: string;
  isAdmin?: boolean; // O'qituvchilardan biri admin bo'lganda true
  createdAt: string;
  lastLoginAt?: string;
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  password: string;
  groupId?: string;
  groupName?: string;
  department?: string;
  academicDegree?: string;
}

export interface Instructor {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  department: string;
  academicDegree: string; // Masalan: "Dotsent / PhD", "Professor", "Katta O‘qituvchi"
  assignedCourseIds: string[];
  status: 'active' | 'on_leave' | 'inactive';
  isAdmin?: boolean;
  avatar: string;
  joinedDate: string;
}

export interface Department {
  id: string;
  name: string;
  faculty: string;
  code: string;
  headOfDepartment: string; // Kafedra mudiri
  teachersCount: number;
  studentsCount: number;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actorName: string;
  actorRole: UserRole;
  action: string;
  target: string;
  severity: 'info' | 'warning' | 'critical';
  details: string;
}

export interface PlatformIssue {
  id: string;
  title: string;
  description: string;
  category: 'texnik' | 'kontent' | 'foydalanuvchi' | 'zoom' | 'baholash';
  priority: 'past' | 'o‘rta' | 'yuqori' | 'kritik';
  status: 'ochiq' | 'jarayonda' | 'tuzatildi';
  reportedBy: string;
  reportedByRole: UserRole;
  createdAt: string;
  resolvedBy?: string;
  resolutionNote?: string;
  resolvedAt?: string;
}

export interface SystemConfig {
  institutionName: string;
  currentSemester: string; // Masalan: "2025-2026 Bahorgi semestr"
  gradingScale: '100_points' | '5_points' | 'ects';
  allowLateSubmissions: boolean;
  registrationOpen: boolean;
  maintenanceMode: boolean;
}

export interface Course {
  id: string;
  title: string;
  code: string;
  description: string;
  category: string;
  coverGradient: string;
  instructor: {
    id: string;
    name: string;
    title: string;
    avatar: string;
  };
  durationWeeks: number;
  totalHours: number;
  enrolledStudentsCount: number;
  groupIds: string[];
  createdAt: string;
  status: 'active' | 'draft' | 'archived';
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  type: 'lecture' | 'video' | 'reading' | 'assignment' | 'quiz';
  durationMinutes: number;
  content: string;
  completed?: boolean;
  order: number;
  resourceId?: string; // Links to EBook, Video, Assignment, or Quiz
}

export interface ModuleTopic {
  id: string;
  courseId: string;
  order: number;
  title: string;
  description: string;
  createdBy?: string;
  lessons: Lesson[];
}

export interface EBook {
  id: string;
  courseId: string;
  title: string;
  author: string;
  edition: string;
  pageCount: number;
  fileSize: string;
  category: string;
  description: string;
  chapters: {
    title: string;
    pageStart: number;
    text: string;
  }[];
  publishedYear: number;
  uploadedAt: string;
}

export interface VideoLesson {
  id: string;
  courseId: string;
  title: string;
  topicTitle: string;
  duration: string;
  durationSeconds: number;
  videoUrl: string;
  thumbnailGradient: string;
  description: string;
  transcript: string;
  keyTimestamps: {
    time: string;
    seconds: number;
    title: string;
  }[];
  viewsCount: number;
  createdAt: string;
}

export interface AssignmentSubmission {
  id: string;
  assignmentId: string;
  studentId: string;
  studentName: string;
  studentGroup: string;
  submittedAt: string;
  fileUrl?: string;
  fileName?: string;
  studentNotes: string;
  score?: number;
  maxScore: number;
  teacherFeedback?: string;
  gradedAt?: string;
  status: 'submitted' | 'graded' | 'late';
}

export interface Assignment {
  id: string;
  courseId: string;
  title: string;
  topicId: string;
  topicTitle: string;
  description: string;
  instructions: string[];
  dueDate: string;
  maxPoints: number;
  assignedGroupIds: string[];
  submissionsCount: number;
  gradedCount: number;
  createdAt: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  points: number;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  studentId: string;
  studentName: string;
  studentGroup: string;
  score: number;
  maxScore: number;
  percentage: number;
  passed: boolean;
  completedAt: string;
  answers: Record<string, number>;
}

export interface Quiz {
  id: string;
  courseId: string;
  title: string;
  topicTitle: string;
  timeLimitMinutes: number;
  passingScorePercent: number;
  questions: QuizQuestion[];
  totalPoints: number;
  assignedGroupIds: string[];
  attemptsCount: number;
  averageScorePercent: number;
  createdAt: string;
}

export interface ZoomSession {
  meetingId: string;
  passcode: string;
  joinUrl: string;
  topic: string;
  scheduleText: string;
  hostName: string;
  isLive: boolean;
  startedAt?: string;
  participantCount: number;
}

export interface StudentGroup {
  id: string;
  name: string;
  code: string;
  faculty: string;
  semester: number;
  academicYear: string;
  studentsCount: number;
  mentorName: string;
  accentColor: string;
  zoomSession?: ZoomSession;
}

export interface Student {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  groupId: string;
  groupName: string;
  avatar: string;
  enrolledCourseIds: string[];
  attendanceRate: number; // 0 - 100
  averageGrade: number; // 0 - 100
  lastActive: string;
}

export interface GradebookEntry {
  id: string;
  studentId: string;
  courseId: string;
  studentName: string;
  studentGroup: string;
  attendancePercent: number;
  assignmentsScore: number; // Max 30
  quizzesScore: number; // Max 20
  midtermExamScore: number; // Max 20
  finalExamScore: number; // Max 30
  totalScore: number; // Max 100
  letterGrade: 'A' | 'B' | 'C' | 'D' | 'F';
  updatedAt: string;
}

export interface ChatMessage {
  id: string;
  courseId?: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  senderAvatar: string;
  recipientId?: string; // Direct message or group message if empty
  groupId?: string;
  text: string;
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
}

export interface CourseAnnouncement {
  id: string;
  courseId: string;
  title: string;
  content: string;
  authorName: string;
  date: string;
  isPinned: boolean;
  replies: {
    id: string;
    authorName: string;
    authorRole: UserRole;
    text: string;
    date: string;
  }[];
}
