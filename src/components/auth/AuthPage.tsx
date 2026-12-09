import React, { useState } from 'react';
import { useLms } from '../../context/LmsContext';
import { UserRole } from '../../types/lms';
import {
  GraduationCap,
  Lock,
  Mail,
  User,
  Phone,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  BookOpen,
  Users2,
  Sparkles,
  School,
  Sun,
  Moon,
} from 'lucide-react';

export const AuthPage: React.FC = () => {
  const { login, registerUser, accounts, groups, departments, theme, toggleTheme } = useLms();

  const [authMode, setAuthMode] = useState<'login' | 'register'>(
    accounts.length === 0 ? 'register' : 'login'
  );

  // Login form state
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Register form state
  const [regRole, setRegRole] = useState<UserRole>('student');
  const [regFullName, setRegFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('+998 ');
  const [regGroupId, setRegGroupId] = useState(groups[0]?.id || 'grp-412');
  const [regDepartment, setRegDepartment] = useState(departments[0]?.name || 'Dasturiy Taʼminot');
  const [regDegree, setRegDegree] = useState('Katta O‘qituvchi');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [regError, setRegError] = useState<string | null>(null);

  // Password strength calculation
  const getPasswordStrength = (pass: string) => {
    if (!pass) return { score: 0, text: '', color: 'bg-slate-200' };
    if (pass.length < 6) return { score: 1, text: 'Juda qisqa (kamida 6 belgi)', color: 'bg-rose-500' };
    const hasNum = /\d/.test(pass);
    const hasLetter = /[a-zA-Z]/.test(pass);
    const hasSpecial = /[^a-zA-Z0-9]/.test(pass);
    const count = (hasNum ? 1 : 0) + (hasLetter ? 1 : 0) + (hasSpecial ? 1 : 0);

    if (pass.length >= 8 && count >= 2) return { score: 3, text: 'Kuchli parol', color: 'bg-emerald-500' };
    return { score: 2, text: 'O‘rtacha parol', color: 'bg-amber-500' };
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setIsSubmitting(true);

    setTimeout(() => {
      const res = login(loginIdentifier, loginPassword);
      setIsSubmitting(false);
      if (!res.success && res.error) {
        setLoginError(res.error);
      }
    }, 250);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError(null);

    if (regPassword !== regConfirmPassword) {
      setRegError('Kiritilgan parollar bir-biriga mos kelmadi! Iltimos, tekshiring.');
      return;
    }

    if (!agreedTerms) {
      setRegError('Universitet nizomi va platforma shartlariga rozilik bildirish lozim.');
      return;
    }

    const selectedGroup = groups.find((g) => g.id === regGroupId);

    setIsSubmitting(true);
    setTimeout(() => {
      const res = registerUser({
        fullName: regFullName,
        email: regEmail,
        phone: regPhone,
        role: regRole,
        password: regPassword,
        groupId: regRole === 'student' ? regGroupId : undefined,
        groupName: regRole === 'student' ? (selectedGroup?.code || 'DI-412') : undefined,
        department: regRole === 'teacher' ? regDepartment : undefined,
        academicDegree: regRole === 'teacher' ? regDegree : undefined,
      });

      setIsSubmitting(false);
      if (!res.success && res.error) {
        setRegError(res.error);
      }
    }, 250);
  };

  const strength = getPasswordStrength(regPassword);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 flex items-center justify-center p-4 sm:p-6 lg:p-8 transition-colors">
      <div className="max-w-4xl w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Visual Column */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-8 flex flex-col justify-between relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <span className="text-lg font-bold tracking-tight text-white block">
                  TaʼlimPro <span className="text-indigo-400 font-semibold text-xs tracking-normal px-1.5 py-0.5 rounded bg-indigo-500/20 border border-indigo-400/30">LMS</span>
                </span>
                <span className="text-[11px] text-slate-400 block">O‘quv Boshqaruv Tizimi</span>
              </div>
            </div>

            <div className="space-y-2 pt-4">
              <h2 className="text-xl font-bold text-white leading-snug">
                Xavfsiz va Markazlashgan Taʼlim Muhiti
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Kurslar, elektron darsliklar, video maʼruzalar, amaliy topshiriqlar va avtomatlashtirilgan test sinovlari bitta platformada.
              </p>
            </div>

            {/* Feature Highlights */}
            <div className="space-y-3 pt-2 text-xs">
              <div className="flex items-center gap-2.5 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>O‘qituvchi va talabalar uchun shaxsiy kabinet</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100 ballik avtomatlashtirilgan reyting jurnali</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Elektron darsliklar va onlayn kutubxona</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Nazorat testlari va natijalar monitoringi</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-6 mt-6 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
              <span>TLS 256-bit xavfsizlik</span>
            </span>
            <span>2026 versiya</span>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-white dark:bg-slate-900">
          <div>
            {/* Top Mode Segmented Switcher + Theme Toggle */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex-1 flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('login');
                    setLoginError(null);
                    setRegError(null);
                  }}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                    authMode === 'login'
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Tizimga Kirish
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('register');
                    setLoginError(null);
                    setRegError(null);
                  }}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                    authMode === 'register'
                      ? 'bg-white dark:bg-slate-700 text-indigo-700 dark:text-indigo-300 shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Ro‘yxatdan O‘tish
                </button>
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors shrink-0"
                title={theme === 'dark' ? 'Kunduzgi rejim' : 'Tungi rejim'}
                aria-label={theme === 'dark' ? 'Kunduzgi rejim' : 'Tungi rejim'}
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-indigo-600" />
                )}
              </button>
            </div>

            {/* TAB 1: LOGIN FORM */}
            {authMode === 'login' && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Platformaga Kirish</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    LMS tizimiga kirish uchun ro‘yxatdan o‘tgan email yoki telefon va parolingizni kiriting
                  </p>
                </div>

                {accounts.length === 0 && (
                  <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">Tizimda hali hisoblar mavjud emas</p>
                      <p className="text-[11px] text-amber-700 dark:text-amber-300 mt-0.5 leading-relaxed">
                        LMS platformasi endigina ishga tushirildi. Tizimga kirishdan avval "Ro‘yxatdan O‘tish" bo‘limi orqali yangi hisobingizni oching.
                      </p>
                    </div>
                  </div>
                )}

                {loginError && (
                  <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/70 text-xs text-rose-800 dark:text-rose-200 flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="font-semibold">{loginError}</p>
                      <button
                        type="button"
                        onClick={() => {
                          setAuthMode('register');
                          setLoginError(null);
                        }}
                        className="text-[11px] text-rose-700 dark:text-rose-300 font-bold underline hover:text-rose-900 dark:hover:text-rose-100 block"
                      >
                        Hali ro‘yxatdan o‘tmaganmisiz? Yangi hisob ochish →
                      </button>
                    </div>
                  </div>
                )}

                <form onSubmit={handleLoginSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Email yoki Telefon raqami *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                      <input
                        type="text"
                        required
                        placeholder="masalan: foydalanuvchi@tatu.uz yoki +998 90..."
                        value={loginIdentifier}
                        onChange={(e) => setLoginIdentifier(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Parol *</label>
                      <button
                        type="button"
                        onClick={() =>
                          setLoginError('Parolni unutgan bo‘lsangiz, tizim maʼmuriga murojaat qiling yoki yangi hisob oching.')
                        }
                        className="text-[11px] text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium"
                      >
                        Parolni unutdingizmi?
                      </button>
                    </div>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                      <input
                        type={showLoginPassword ? 'text' : 'password'}
                        required
                        placeholder="Parolingizni kiriting"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        className="w-full pl-9 pr-9 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPassword(!showLoginPassword)}
                        className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                        title={showLoginPassword ? "Parolni yashirish" : "Parolni ko'rsatish"}
                      >
                        {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="rounded text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5"
                      />
                      <span className="text-xs text-slate-600 dark:text-slate-300">Meni eslab qol</span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold shadow-xs transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    <span>{isSubmitting ? 'Tekshirilmoqda...' : 'Tizimga Kirish'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                {/* Not registered prompt */}
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs">
                  <span className="text-slate-600 dark:text-slate-300">LMS da hisobingiz yo‘qmi?</span>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('register');
                      setLoginError(null);
                    }}
                    className="font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300"
                  >
                    Ro‘yxatdan o‘tish →
                  </button>
                </div>
              </div>
            )}

            {/* TAB 2: REGISTRATION FORM */}
            {authMode === 'register' && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Yangi Hisob Ochish (Registratsiya)</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    LMS dasturidan foydalanish uchun o‘zingizning real maʼlumotlaringizni to‘ldiring
                  </p>
                </div>

                {accounts.length === 0 && (
                  <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800/70 text-xs text-indigo-900 dark:text-indigo-200 flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      <strong>Xush kelibsiz!</strong> Platforma hozircha toza holatda. Ro‘yxatdan o‘tishda faqat <strong>Talaba</strong> yoki <strong>O‘qituvchi</strong> sifatida hisob oching. Birinchi ro‘yxatdan o‘tgan o‘qituvchi avtomatik Admin paneliga kirish huquqini ham oladi.
                    </p>
                  </div>
                )}

                {regError && (
                  <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/70 text-xs text-rose-800 dark:text-rose-200 flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                    <p className="font-semibold">{regError}</p>
                  </div>
                )}

                {/* Role Selection Cards (Only Talaba & O'qituvchi) */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Tizimdagi rolingizni tanlang *
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setRegRole('student')}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        regRole === 'student'
                          ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/60 ring-1 ring-indigo-500 shadow-2xs'
                          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <Users2 className={`w-4 h-4 ${regRole === 'student' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`} />
                        <span className="text-xs font-bold text-slate-900 dark:text-slate-100">Talaba</span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
                        Darslar, topshiriq, test va Zoom mashg‘ulotlar
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setRegRole('teacher')}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        regRole === 'teacher'
                          ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/60 ring-1 ring-indigo-500 shadow-2xs'
                          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <GraduationCap className={`w-4 h-4 ${regRole === 'teacher' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`} />
                        <span className="text-xs font-bold text-slate-900 dark:text-slate-100">O‘qituvchi</span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
                        Kurs, mavzular joylash, baholash va boshqaruv
                      </p>
                    </button>
                  </div>
                </div>

                <form onSubmit={handleRegisterSubmit} className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      To‘liq F.I.Sh. (Ism va Familiyangiz) *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                      <input
                        type="text"
                        required
                        placeholder="Masalan: Sardor Rustamov"
                        value={regFullName}
                        onChange={(e) => setRegFullName(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Email manzil *
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                        <input
                          type="email"
                          required
                          placeholder="pochta@edu.uz"
                          value={regEmail}
                          onChange={(e) => setRegEmail(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Telefon raqam *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                        <input
                          type="text"
                          required
                          placeholder="+998 90 123 45 67"
                          value={regPhone}
                          onChange={(e) => setRegPhone(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Role Specific Fields */}
                  {regRole === 'student' ? (
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Akademik Guruhni Tanlang *
                      </label>
                      <div className="relative">
                        <School className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                        <select
                          value={regGroupId}
                          onChange={(e) => setRegGroupId(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                        >
                          {groups.map((g) => (
                            <option key={g.id} value={g.id}>
                              {g.code} — {g.name} ({g.semester}-semestr)
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                          Kafedra
                        </label>
                        <select
                          value={regDepartment}
                          onChange={(e) => setRegDepartment(e.target.value)}
                          className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                        >
                          {departments.map((d) => (
                            <option key={d.id} value={d.name}>
                              {d.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                          Ilmiy Daraja / Lavozim
                        </label>
                        <select
                          value={regDegree}
                          onChange={(e) => setRegDegree(e.target.value)}
                          className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                        >
                          <option value="Assistent">Assistent O‘qituvchi</option>
                          <option value="Katta O‘qituvchi">Katta O‘qituvchi</option>
                          <option value="Dotsent / PhD">Dotsent / PhD</option>
                          <option value="Professor">Professor / DSc</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {/* Password & Confirm */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Parol yarating *
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                        <input
                          type={showRegPassword ? 'text' : 'password'}
                          required
                          placeholder="Kamida 6 belgi"
                          value={regPassword}
                          onChange={(e) => setRegPassword(e.target.value)}
                          className="w-full pl-9 pr-9 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
                        />
                        <button
                          type="button"
                          onClick={() => setShowRegPassword(!showRegPassword)}
                          className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                        >
                          {showRegPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Parolni tasdiqlang *
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                        <input
                          type={showRegPassword ? 'text' : 'password'}
                          required
                          placeholder="Parolni qayta tering"
                          value={regConfirmPassword}
                          onChange={(e) => setRegConfirmPassword(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Password Strength Indicator */}
                  {regPassword && (
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
                        <span>Parol mustahkamligi:</span>
                        <span className="font-semibold">{strength.text}</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex gap-1">
                        <div
                          className={`h-full flex-1 rounded-full ${
                            strength.score >= 1 ? strength.color : 'bg-slate-200 dark:bg-slate-700'
                          }`}
                        />
                        <div
                          className={`h-full flex-1 rounded-full ${
                            strength.score >= 2 ? strength.color : 'bg-slate-200 dark:bg-slate-700'
                          }`}
                        />
                        <div
                          className={`h-full flex-1 rounded-full ${
                            strength.score >= 3 ? strength.color : 'bg-slate-200 dark:bg-slate-700'
                          }`}
                        />
                      </div>
                    </div>
                  )}

                  <div className="pt-1">
                    <label className="flex items-start gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={agreedTerms}
                        onChange={(e) => setAgreedTerms(e.target.checked)}
                        className="rounded text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5 mt-0.5"
                      />
                      <span className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug">
                        Universitet taʼlim nizomi va axborot xavfsizligi qoidalariga to‘liq roziman
                      </span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold shadow-xs transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    <span>{isSubmitting ? 'Hisob yaratilmoqda...' : 'Ro‘yxatdan O‘tish va Kirish'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                <div className="text-center pt-1">
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Akkauntingiz bormi?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('login');
                        setRegError(null);
                      }}
                      className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline"
                    >
                      Tizimga kiring
                    </button>
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
