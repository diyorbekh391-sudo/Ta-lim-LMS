import {
  Course,
  ModuleTopic,
  EBook,
  VideoLesson,
  Assignment,
  AssignmentSubmission,
  Quiz,
  StudentGroup,
  Student,
  GradebookEntry,
  ChatMessage,
  CourseAnnouncement,
  Instructor,
  Department,
  AuditLog,
  SystemConfig,
  UserAccount,
  PlatformIssue,
} from '../types/lms';

export const initialAccounts: UserAccount[] = [];

export const initialInstructors: Instructor[] = [];

export const initialDepartments: Department[] = [
  {
    id: 'dept-1',
    name: 'Dasturiy Taʼminot va Web Texnologiyalar',
    faculty: 'Kompyuter Injiniringi',
    code: 'DTT',
    headOfDepartment: 'Kafedra mudiri',
    teachersCount: 0,
    studentsCount: 0,
  },
  {
    id: 'dept-2',
    name: 'Sunʼiy Intellekt va Katta Maʼlumotlar',
    faculty: 'Amaliy Matematika va AI',
    code: 'SIK',
    headOfDepartment: 'Kafedra mudiri',
    teachersCount: 0,
    studentsCount: 0,
  },
  {
    id: 'dept-3',
    name: 'Kiberxavfsizlik va Tarmoq Maʼmuriyati',
    faculty: 'Kiberxavfsizlik',
    code: 'KTM',
    headOfDepartment: 'Kafedra mudiri',
    teachersCount: 0,
    studentsCount: 0,
  },
  {
    id: 'dept-4',
    name: 'Kompyuter Tizimlari va Arxitekturasi',
    faculty: 'Kompyuter Injiniringi',
    code: 'KTA',
    headOfDepartment: 'Kafedra mudiri',
    teachersCount: 0,
    studentsCount: 0,
  },
];

export const initialAuditLogs: AuditLog[] = [];

export const initialIssues: PlatformIssue[] = [];

export const initialSystemConfig: SystemConfig = {
  institutionName: 'Toshkent Axborot Texnologiyalari Universiteti (TATU)',
  currentSemester: '2025-2026 Bahorgi Semestr',
  gradingScale: '100_points',
  allowLateSubmissions: true,
  registrationOpen: true,
  maintenanceMode: false,
};

export const initialGroups: StudentGroup[] = [
  {
    id: 'grp-412',
    name: 'Dasturiy Injiniring 412-guruh',
    code: 'DI-412',
    faculty: 'Kompyuter Injiniringi',
    semester: 4,
    academicYear: '2025-2026',
    studentsCount: 0,
    mentorName: 'Biriktirilmagan',
    accentColor: 'indigo',
    zoomSession: {
      meetingId: '842 9104 3312',
      passcode: 'DI4120',
      joinUrl: 'https://zoom.us/j/84291043312',
      topic: 'Dasturiy Injiniring 412-guruh: Online maʼruza va amaliyot',
      scheduleText: 'Dushanba / Chorshanba · 10:00',
      hostName: 'Guruh o‘qituvchisi',
      isLive: false,
      participantCount: 0,
    },
  },
  {
    id: 'grp-201',
    name: 'Axborot Xavfsizligi 201-guruh',
    code: 'AX-201',
    faculty: 'Kiberxavfsizlik',
    semester: 2,
    academicYear: '2025-2026',
    studentsCount: 0,
    mentorName: 'Biriktirilmagan',
    accentColor: 'emerald',
    zoomSession: {
      meetingId: '791 3482 5509',
      passcode: 'AX2015',
      joinUrl: 'https://zoom.us/j/79134825509',
      topic: 'Axborot Xavfsizligi 201-guruh: Masofaviy dars xonasi',
      scheduleText: 'Seshanba / Payshanba · 14:00',
      hostName: 'Guruh o‘qituvchisi',
      isLive: false,
      participantCount: 0,
    },
  },
  {
    id: 'grp-305',
    name: 'Sunʼiy Intellekt 305-guruh',
    code: 'SI-305',
    faculty: 'Amaliy Matematika va AI',
    semester: 6,
    academicYear: '2025-2026',
    studentsCount: 0,
    mentorName: 'Biriktirilmagan',
    accentColor: 'amber',
    zoomSession: {
      meetingId: '915 6204 8841',
      passcode: 'SI3059',
      joinUrl: 'https://zoom.us/j/91562048841',
      topic: 'Sunʼiy Intellekt 305-guruh: Seminar va laboratoriya',
      scheduleText: 'Juma · 11:30',
      hostName: 'Guruh o‘qituvchisi',
      isLive: false,
      participantCount: 0,
    },
  },
];

export const initialStudents: Student[] = [];

export const initialCourses: Course[] = [
  {
    id: 'crs-web-1',
    title: 'Zamonaviy Web Dasturlash (Frontend & Backend)',
    code: 'CS-301',
    description: 'HTML5, CSS3, TypeScript, React 19, Node.js va RESTful API arxitekturasi asoslari.',
    category: 'Dasturiy Taʼminot',
    coverGradient: 'from-blue-600 to-indigo-700',
    instructor: {
      id: '',
      name: 'Kafedra o‘qituvchisi',
      title: 'Katta O‘qituvchi',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    },
    durationWeeks: 16,
    totalHours: 72,
    enrolledStudentsCount: 0,
    groupIds: ['grp-412', 'grp-201'],
    createdAt: '2025-09-01',
    status: 'active',
  },
  {
    id: 'crs-py-2',
    title: 'Sunʼiy Intellekt va Python Asoslari',
    code: 'AI-204',
    description: 'Maʼlumotlar tahlili, NumPy, Pandas, scikit-learn va chuqur o‘rganish modellariga kirish.',
    category: 'Maʼlumotlar Tahlili',
    coverGradient: 'from-emerald-600 to-teal-800',
    instructor: {
      id: '',
      name: 'Kafedra o‘qituvchisi',
      title: 'Katta O‘qituvchi',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    },
    durationWeeks: 14,
    totalHours: 64,
    enrolledStudentsCount: 0,
    groupIds: ['grp-412', 'grp-305'],
    createdAt: '2025-09-10',
    status: 'active',
  },
  {
    id: 'crs-sql-3',
    title: 'Maʼlumotlar Bazasi va SQL Tizimlari',
    code: 'DB-102',
    description: 'Relyatsion maʼlumotlar bazasi, PostgreSQL, DDL/DML, tranzaksiyalar va indekslash.',
    category: 'Infratuzilma',
    coverGradient: 'from-violet-600 to-purple-800',
    instructor: {
      id: '',
      name: 'Kafedra o‘qituvchisi',
      title: 'Katta O‘qituvchi',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    },
    durationWeeks: 12,
    totalHours: 54,
    enrolledStudentsCount: 0,
    groupIds: ['grp-412'],
    createdAt: '2025-09-15',
    status: 'active',
  },
];

export const initialModules: ModuleTopic[] = [];

export const initialEBooks: EBook[] = [
  {
    id: 'bk-1',
    courseId: 'crs-web-1',
    title: 'Zamonaviy Web Dasturlash Asoslari (O‘quv Qollanma)',
    author: 'O‘quv-uslubiy bo‘lim',
    edition: '2-qayta ishlangan nashr',
    pageCount: 184,
    fileSize: '4.8 MB',
    category: 'Darslik',
    description: 'Universitet talabalari uchun tayyorlangan to‘liq kurs qo‘llanmasi. Unda HTML5, CSS3, zamonaviy JavaScript standartlari va loyiha arxitekturasi yoritilgan.',
    publishedYear: 2025,
    uploadedAt: '2025-09-02',
    chapters: [
      {
        title: '1-Bob. Butunjahon o‘rgimchak to‘ri (WWW) va Klient-Server modeli',
        pageStart: 1,
        text: `1.1. Klient-Server arxitekturasi

Zamonaviy internet klient-server modeli asosida ishlaydi. Klient — bu odatda foydalanuvchining brauzeri yoki mobil ilovasi bo‘lib, serverdan kerakli resurslarni (HTML hujjatlar, uslublar, skriptlar, multimedia fayllari) so‘raydi. Server esa ushbu so‘rovlarni qabul qilib, ularga mos javoblarni qaytaradi.

HTTP (Hypertext Transfer Protocol) protokoli bu jarayonning asosiy aloqa vositasi hisoblanadi. So‘rovlar sarlavhalar (headers), metodlar (GET, POST, PUT, DELETE) va parametrlar orqali ifodalanadi. Javob holatlari esa status kodlari (200 OK, 301 Redirect, 404 Not Found, 500 Internal Error) orqali belgilanadi.

1.2. DNS xizmati va IP manzillar

Har bir server o‘zining unikal IP manziliga ega (masalan, IPv4 da 192.168.1.1 yoki IPv6 da kengaytirilgan format). DNS (Domain Name System) serverlari inson o‘qiy oladigan domen nomlarini (masalan, google.com yoki talim.uz) tegishli IP manzillarga aylantirib beradi.`,
      },
      {
        title: '2-Bob. HTML5 Semantikasi va Hujjat Strukturasi',
        pageStart: 25,
        text: `2.1. Semantik teglarning ahamiyati

HTML5 gacha bo‘lgan davrda deyarli barcha bloklar oddiy <div> teglari orqali tuzilar edi. Bu esa qidiruv tizimlari (Google, Yandex) va ko‘zi ojiz insonlar uchun maxsus skrin-riderlar uchun sahifa strukturasini tushunishni qiyinlashtirar edi.

Semantik teglar o‘z nomidayoq o‘z maqsadi va vazifasini bildiradi:
- <header> — sayt yoki bo‘lim sarlavhasi
- <nav> — asosiy navigatsiya havolalari majmuasi
- <main> — sahifaning takrorlanmas asosiy mazmuni
- <section> — mustaqil tematik bo‘lim
- <article> — mustaqil, ko‘chirilishi mumkin bo‘lgan to‘liq maqola yoki post
- <footer> — mualliflik huquqi, aloqa va qo‘shimcha havolalar joyi`,
      },
      {
        title: '3-Bob. CSS Box Model, Flexbox va Grid tizimi',
        pageStart: 64,
        text: `3.1. CSS Box Model (Quti modeli)

Har bir HTML elementi to‘rtburchak quti sifatida tasavvur qilinadi. U to‘rt qatlamdan iborat:
1. Content — kontentning o‘zi (matn, rasm).
2. Padding — kontent va hoshiya orasidagi ichki bo‘shliq.
3. Border — element hoshiyasi.
4. Margin — element va boshqa elementlar orasidagi tashqi masofa.

Zamonaviy loyihalarda universal "box-sizing: border-box;" qoidasi qo‘llaniladi, bu hisob-kitoblarni ancha yengillashtiradi.`,
      },
    ],
  },
  {
    id: 'bk-2',
    courseId: 'crs-web-1',
    title: 'JavaScript: Chuqurlashtirilgan Amaliy Qollanma',
    author: 'Dasturiy Taʼminot Kafedrasi',
    edition: '1-nashr',
    pageCount: 220,
    fileSize: '6.2 MB',
    category: 'Qo‘llanma',
    description: 'ECMAScript so‘nggi imkoniyatlari, funksional dasturlash, Prototip va V8 dvigateli ishlash tartibi.',
    publishedYear: 2024,
    uploadedAt: '2025-09-08',
    chapters: [
      {
        title: '1-Bob. Scope, Closure va Xotirani Boshqarish',
        pageStart: 1,
        text: `1.1. Lexical Scope va Closure

JavaScriptda yopilish (closure) bu funksiya o‘zi yaratilgan muhitdagi o‘zgaruvchilarni eslab qolish va keyinroq ham ulardan foydalanish xususiyatidir.

Misol:
function createCounter() {
  let count = 0;
  return function() {
    count++;
    return count;
  };
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2

Bu yerda 'count' o‘zgaruvchisi tashqi dunyodan himoyalangan xususiy (private) maʼlumotga aylanadi.`,
      },
    ],
  },
];

export const initialVideos: VideoLesson[] = [
  {
    id: 'vid-1',
    courseId: 'crs-web-1',
    title: 'HTML5 Form Elements va Validatsiya Tizimlari',
    topicTitle: '1-Modul: Web Arxitekturasi va HTML5',
    duration: '28:45',
    durationSeconds: 1725,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    thumbnailGradient: 'from-blue-700 via-indigo-800 to-slate-900',
    description: 'Ushbu darsda biz foydalanuvchidan maʼlumot qabul qilish, forma elementlari (input, select, textarea), required va pattern atributlari orqali tekshirishni amalda ko‘ramiz.',
    transcript: 'Assalomu alaykum hurmatli talabalar. Bugungi darsimizda biz HTML formalarining zamonaviy imkoniyatlarini ko‘rib chiqamiz. Har qanday web-ilovaning foydalanuvchi bilan aloqa qiladigan asosiy bo‘g‘ini bu shakllar (formalar) hisoblanadi...',
    keyTimestamps: [
      { time: '00:00', seconds: 0, title: 'Kirish va dars maqsadi' },
      { time: '05:30', seconds: 330, title: 'Input turlari: email, date, number' },
      { time: '14:20', seconds: 860, title: 'Regex pattern bilan forma tekshiruvi' },
      { time: '22:15', seconds: 1335, title: 'Foydalanuvchi xatolarini chiroyli aks ettirish' },
    ],
    viewsCount: 142,
    createdAt: '2025-09-04',
  },
  {
    id: 'vid-2',
    courseId: 'crs-web-1',
    title: 'CSS Grid vs Flexbox: Qaysi birini qachon ishlatish kerak?',
    topicTitle: '2-Modul: Zamonaviy CSS3 va Layout',
    duration: '35:10',
    durationSeconds: 2110,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    thumbnailGradient: 'from-emerald-700 via-teal-800 to-slate-900',
    description: 'Flexbox bir o‘lchamli, Grid esa ikki o‘lchamli tartiblash uchun mo‘ljallangan. Dars davomida real interfeys misolida ikkalasining qulay jihatlarini taqqoslaymiz.',
    transcript: 'Dizaynni kodga ko‘chirishda ko‘p dasturchilar bitta savol ustida bosh qotiradi: Flexbox ishlataymi yoki CSS Grid? Javob oddiy: ikkalasini o‘z o‘rnida uyg‘un qo‘llash kerak...',
    keyTimestamps: [
      { time: '00:00', seconds: 0, title: 'Mavzuning dolzarbligi' },
      { time: '08:45', seconds: 525, title: 'Flexbox yo‘nalishlari va alignment' },
      { time: '18:10', seconds: 1090, title: 'Grid template columns va auto-fit amaliyoti' },
      { time: '29:00', seconds: 1740, title: 'Xulosa va mustaqil mashq' },
    ],
    viewsCount: 118,
    createdAt: '2025-09-11',
  },
];

export const initialAssignments: Assignment[] = [
  {
    id: 'asg-1',
    courseId: 'crs-web-1',
    title: 'Topshiriq 1: Responsiv Landing Page maketini yaratish',
    topicId: 'mod-2',
    topicTitle: '2-Modul: Zamonaviy CSS3, Flexbox va Grid',
    description: 'Figma dizaynida berilgan taʼlim markazi bosh sahifasini to‘liq mobil va kompyuter ekranlariga moslashtirib yasang.',
    instructions: [
      'Semantik HTML5 teglaridan (header, main, section, footer) to‘liq foydalaning.',
      'Mobil ekranlar (375px) va keng ekranlar (1440px) uchun to‘liq moslashuvchan bo‘lishi shart.',
      'Loyihani GitHub repozitoriyasiga yuklab, havola (URL) va skrinshotni biriktiring.',
      'W3C validator orqali HTML kodingiz xatosiz ekanligiga ishonch hosil qiling.',
    ],
    dueDate: '2026-10-15',
    maxPoints: 30,
    assignedGroupIds: ['grp-412', 'grp-201'],
    submissionsCount: 0,
    gradedCount: 0,
    createdAt: '2025-09-12',
  },
  {
    id: 'asg-2',
    courseId: 'crs-web-1',
    title: 'Topshiriq 2: API bilan ishlovchi Valyuta Konverteri yaratish',
    topicId: 'mod-3',
    topicTitle: '3-Modul: JavaScript ES6+ va Asinxron Dasturlash',
    description: 'O‘zbekiston Markaziy Banki ochiq API sidan foydalanib jonli kurslarni hisoblovchi interfeys yarating.',
    instructions: [
      'Async/await va Fetch API orqali so‘rov yuborilsin.',
      'Xatoliklar (offline holat, server javob bermasligi) chiroyli ogohlantirish bilan ushlansin.',
      'LocalStorage orqali so‘nggi hisoblashlar tarixini saqlab qo‘ying.',
    ],
    dueDate: '2026-10-25',
    maxPoints: 30,
    assignedGroupIds: ['grp-412'],
    submissionsCount: 0,
    gradedCount: 0,
    createdAt: '2025-09-20',
  },
];

export const initialSubmissions: AssignmentSubmission[] = [];

export const initialQuizzes: Quiz[] = [
  {
    id: 'qz-1',
    courseId: 'crs-web-1',
    title: 'Oraliq Test: Web Asoslari va HTML5/CSS3 Nazorati',
    topicTitle: '3-Modul: Oraliq Sinov',
    timeLimitMinutes: 20,
    passingScorePercent: 70,
    totalPoints: 20,
    assignedGroupIds: ['grp-412', 'grp-201'],
    attemptsCount: 0,
    averageScorePercent: 0,
    createdAt: '2025-09-18',
    questions: [
      {
        id: 'q-1',
        question: 'Quyidagi qaysi HTTP status kodi so‘rov muvaffaqiyatli bajarilganini bildiradi?',
        options: ['404 Not Found', '200 OK', '500 Internal Server Error', '301 Moved Permanently'],
        correctAnswerIndex: 1,
        explanation: '200 OK kodi klient so‘rovi server tomonidan to‘liq va muvaffaqiyatli qabul qilinganini ko‘rsatadi.',
        points: 4,
      },
      {
        id: 'q-2',
        question: 'HTML5 da mustaqil maʼnoga ega bo‘lgan va alohida tarqatilishi mumkin bo‘lgan kontent qaysi tegda saqlanadi?',
        options: ['<section>', '<article>', '<div>', '<aside>'],
        correctAnswerIndex: 1,
        explanation: '<article> tegi yangiliklar, blog postlari yoki forum xabarlari kabi mustaqil kontentlar uchun mo‘ljallangan.',
        points: 4,
      },
      {
        id: 'q-3',
        question: 'CSS Box Model tarkibida element hoshiyasi va uning tashqarisidagi boshqa bloklar orasidagi masofa nima deyiladi?',
        options: ['Padding', 'Border', 'Margin', 'Outline'],
        correctAnswerIndex: 2,
        explanation: 'Margin — bu blokning tashqi bo‘shlig‘i bo‘lib, uni qo‘shni elementlardan ajratib turadi.',
        points: 4,
      },
      {
        id: 'q-4',
        question: 'CSS Flexbox tizimida elementlarni asosiy o‘q (main axis) bo‘yicha tekislash uchun qaysi xususiyat ishlatiladi?',
        options: ['align-items', 'justify-content', 'align-content', 'flex-direction'],
        correctAnswerIndex: 1,
        explanation: 'justify-content asosiy o‘q (main axis) bo‘ylab, align-items esa perpendikulyar o‘q bo‘ylab elementlarni joylashtiradi.',
        points: 4,
      },
      {
        id: 'q-5',
        question: 'JavaScriptda "=== " (qattiq tenglik) operatorining "==" dan asosiy farqi nimada?',
        options: [
          'U faqat raqamlarni solishtiradi',
          'U maʼlumot turini (type) avtomatik o‘zgartirmasdan solishtiradi',
          'U faqat massivlarni solishtirishda qo‘llaniladi',
          'Hech qanday farqi yo‘q',
        ],
        correctAnswerIndex: 1,
        explanation: 'Qattiq tenglik (===) qiymat bilan birga turlarning (type) ham bir xilligini tekshiradi, tur konversiyasini amalga oshirmaydi.',
        points: 4,
      },
    ],
  },
  {
    id: 'qz-2',
    courseId: 'crs-web-1',
    title: 'Kichik Viktorina: JavaScript Funksiyalari va Scope',
    topicTitle: '3-Modul: JavaScript ES6+',
    timeLimitMinutes: 10,
    passingScorePercent: 60,
    totalPoints: 10,
    assignedGroupIds: ['grp-412'],
    attemptsCount: 0,
    averageScorePercent: 0,
    createdAt: '2025-09-22',
    questions: [
      {
        id: 'q-2-1',
        question: 'Qaysi kalit so‘z orqali eʼlon qilingan o‘zgaruvchi blok (block scope) chegarasida amal qiladi?',
        options: ['var', 'let va const', 'faqat function', 'global'],
        correctAnswerIndex: 1,
        explanation: 'let va const ES6 standartida kiritilgan bo‘lib, jingalak qavslar { } bilan chegaralangan blok doirasida ishlaydi.',
        points: 5,
      },
      {
        id: 'q-2-2',
        question: 'Arrow function larda "this" konteksti qanday aniqlanadi?',
        options: [
          'O‘zi chaqirilgan obyektga bog‘lanadi',
          'O‘rab turuvchi tashqi leksik kontekstdan olinadi',
          'Har doim window yoki global obyekt bo‘ladi',
          'Har safar yangi instansiya yaratadi',
        ],
        correctAnswerIndex: 1,
        explanation: 'Arrow function o‘zining shaxsiy "this"iga ega emas, balki uni o‘zi yaratilgan leksik muhitdan meros qilib oladi.',
        points: 5,
      },
    ],
  },
];

export const initialGradebook: GradebookEntry[] = [];

export const initialMessages: ChatMessage[] = [];

export const initialAnnouncements: CourseAnnouncement[] = [
  {
    id: 'anc-1',
    courseId: 'crs-web-1',
    title: 'Kursga xush kelibsiz! O‘quv jarayoni va qoidalar',
    content: 'Hurmatli talabalar! Ushbu LMS platformasi orqali maʼruza matnlari, elektron darsliklar, video qo‘llanmalar bilan tanishishingiz hamda amaliy topshiriqlar va test sinovlarini topshirishingiz mumkin.',
    authorName: 'O‘quv bo‘limi',
    date: '2025-09-01',
    isPinned: true,
    replies: [],
  },
];
