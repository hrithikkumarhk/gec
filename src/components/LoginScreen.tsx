import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  Download,
  Eye,
  EyeOff,
  GraduationCap,
  Layers,
  Lock,
  Mail,
  Sparkles,
  User,
  Users,
} from 'lucide-react';

export interface StudentSession {
  email: string;
  name: string;
  branch: string;
  year: string;
  semester: string;
  bio: string;
  profileCompleted: boolean;
}

interface StoredAccount extends StudentSession {
  password: string;
}

interface LoginScreenProps {
  onLogin: (session: StudentSession) => void;
}

export const BRANCH_OPTIONS = [
  'Computer Science & Engineering',
  'Electronics & Communication Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Electrical Engineering',
  'Information Technology',
  'Other',
];

export const YEAR_OPTIONS = ['1st Year', '2nd Year', '3rd Year', '4th Year'];

export const SEMESTER_OPTIONS = [
  'Semester 1',
  'Semester 2',
  'Semester 3',
  'Semester 4',
  'Semester 5',
  'Semester 6',
  'Semester 7',
  'Semester 8',
];

const YEAR_DEFAULT_SEMESTER: Record<string, string> = {
  '1st Year': 'Semester 1',
  '2nd Year': 'Semester 3',
  '3rd Year': 'Semester 5',
  '4th Year': 'Semester 7',
};

const ACCOUNTS_STORAGE_KEY = 'campusconnect_local_accounts_v1';

const DEMO_ACCOUNT: StudentSession = {
  email: 'alex.morgan@gecpalamu.ac.in',
  name: 'Alex Morgan',
  branch: 'Computer Science & Engineering',
  year: '3rd Year',
  semester: 'Semester 5',
  bio: 'Curious learner, creative thinker and always looking for new campus experiences.',
  profileCompleted: true,
};

function loadAccounts(): StoredAccount[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveAccounts(accounts: StoredAccount[]) {
  try {
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts));
  } catch {
    // Ignore storage quota issues
  }
}

export function upsertStoredAccount(session: StudentSession) {
  const accounts = loadAccounts();
  const idx = accounts.findIndex((acc) => acc.email === session.email);
  if (idx >= 0) {
    accounts[idx] = { ...accounts[idx], ...session };
    saveAccounts(accounts);
  }
}

export function updateAccountPassword(
  email: string,
  currentPassword: string,
  newPassword: string
): { ok: boolean; error?: string } {
  const accounts = loadAccounts();
  const idx = accounts.findIndex((acc) => acc.email === email);
  if (idx < 0) {
    return { ok: false, error: 'Account record not found.' };
  }
  if (accounts[idx].password !== currentPassword) {
    return { ok: false, error: 'Current password is incorrect.' };
  }
  accounts[idx] = { ...accounts[idx], password: newPassword };
  saveAccounts(accounts);
  return { ok: true };
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [step, setStep] = useState<'auth' | 'details'>('auth');
  const [mode, setMode] = useState<'signin' | 'register'>('signin');

  // Step 1: Basic email login fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Step 2: Academic profile fields after email login
  const [pendingEmail, setPendingEmail] = useState('');
  const [pendingPassword, setPendingPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [branchChoice, setBranchChoice] = useState(BRANCH_OPTIONS[0]);
  const [customBranch, setCustomBranch] = useState('');
  const [year, setYear] = useState('3rd Year');
  const [semester, setSemester] = useState('Semester 5');

  const [error, setError] = useState<string | null>(null);

  const openDetailsStep = (
    targetEmail: string,
    targetPassword: string,
    prefill?: Partial<StudentSession>
  ) => {
    const derivedName = targetEmail
      .split('@')[0]
      .replace(/[._-]+/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());

    setPendingEmail(targetEmail);
    setPendingPassword(targetPassword);
    setFullName(prefill?.name || derivedName || '');

    const prefillBranch = prefill?.branch || BRANCH_OPTIONS[0];
    if (BRANCH_OPTIONS.includes(prefillBranch) && prefillBranch !== 'Other') {
      setBranchChoice(prefillBranch);
      setCustomBranch('');
    } else if (prefillBranch) {
      setBranchChoice('Other');
      setCustomBranch(prefillBranch);
    }

    const prefillYear = prefill?.year || '3rd Year';
    setYear(prefillYear);
    setSemester(prefill?.semester || YEAR_DEFAULT_SEMESTER[prefillYear] || 'Semester 5');
    setError(null);
    setStep('details');
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPassword = password.trim();

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid college or student email address.');
      return;
    }

    if (trimmedPassword.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    const accounts = loadAccounts();
    const existing = accounts.find((acc) => acc.email === trimmedEmail);

    if (mode === 'register') {
      if (existing) {
        setError('An account with this email already exists. Please sign in.');
        return;
      }
      openDetailsStep(trimmedEmail, trimmedPassword);
      return;
    }

    // Sign in mode
    if (existing) {
      if (existing.password !== trimmedPassword) {
        setError('Incorrect password for this student account.');
        return;
      }

      if (existing.profileCompleted && existing.branch && existing.semester) {
        onLogin({
          email: existing.email,
          name: existing.name,
          branch: existing.branch,
          year: existing.year,
          semester: existing.semester,
          bio: existing.bio,
          profileCompleted: true,
        });
        return;
      }

      openDetailsStep(trimmedEmail, trimmedPassword, existing);
      return;
    }

    // New basic email login -> proceed to enter Full Name, Branch, Year, Semester
    openDetailsStep(trimmedEmail, trimmedPassword);
  };

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = fullName.trim();
    const resolvedBranch =
      branchChoice === 'Other' ? customBranch.trim() : branchChoice;

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }

    if (!resolvedBranch || resolvedBranch.length < 2) {
      setError('Please select or enter your branch name.');
      return;
    }

    if (!year) {
      setError('Please select your year of college.');
      return;
    }

    if (!semester) {
      setError('Please select your current semester.');
      return;
    }

    const completedSession: StudentSession = {
      email: pendingEmail,
      name: trimmedName,
      branch: resolvedBranch,
      year,
      semester,
      bio: 'Curious learner, creative thinker and always looking for new campus experiences.',
      profileCompleted: true,
    };

    const accounts = loadAccounts();
    const existingIdx = accounts.findIndex((acc) => acc.email === pendingEmail);
    const storedRecord: StoredAccount = {
      ...completedSession,
      password: pendingPassword || accounts[existingIdx]?.password || 'demo123',
    };

    if (existingIdx >= 0) {
      accounts[existingIdx] = {
        ...accounts[existingIdx],
        ...storedRecord,
        bio: accounts[existingIdx].bio || storedRecord.bio,
      };
      completedSession.bio = accounts[existingIdx].bio;
      saveAccounts(accounts);
    } else {
      saveAccounts([...accounts, storedRecord]);
    }

    onLogin(completedSession);
  };

  const handleYearChange = (nextYear: string) => {
    setYear(nextYear);
    if (YEAR_DEFAULT_SEMESTER[nextYear]) {
      setSemester(YEAR_DEFAULT_SEMESTER[nextYear]);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb] flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-[980px] grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#e9edf3] rounded-2xl shadow-[0_20px_60px_rgba(18,35,67,0.08)] overflow-hidden">
        {/* Left Brand & Campus Overview */}
        <div className="lg:col-span-5 bg-[#14264d] text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-2.5">
              <span className="w-10 h-10 rounded-xl grid place-items-center bg-white/12 border border-white/15">
                <GraduationCap className="w-5 h-5 text-white" />
              </span>
              <span className="text-lg font-extrabold tracking-tight font-display">
                GECP<span className="text-[#93b4f5]">Clubs</span>
              </span>
            </div>

            <p className="mt-8 text-[10px] font-bold tracking-[0.12em] text-[#93b4f5]">
              GEC PALAMU · CAMPUSCONNECT
            </p>
            <h1 className="mt-2.5 text-2xl sm:text-[28px] font-extrabold leading-tight tracking-tight">
              {step === 'auth'
                ? 'Your campus clubs and events in one place.'
                : 'Complete your student academic profile.'}
            </h1>
            <p className="mt-3 text-xs sm:text-[13px] text-white/75 leading-relaxed">
              {step === 'auth'
                ? 'Sign in with your email to browse GEC Palamu student societies, track applications, and RSVP to campus events.'
                : 'Add your full name, branch, college year, and semester so clubs and event coordinators know who you are.'}
            </p>
          </div>

          <div className="relative z-10 grid gap-3 mt-8 pt-6 border-t border-white/15 text-xs">
            <div className="flex items-center gap-3 text-white/90">
              <Users className="w-4 h-4 text-[#93b4f5] shrink-0" />
              <span>10 active clubs across tech, culture, and sports</span>
            </div>
            <div className="flex items-center gap-3 text-white/90">
              <CalendarDays className="w-4 h-4 text-[#93b4f5] shrink-0" />
              <span>Live campus event calendar &amp; deadlines</span>
            </div>
            <div className="flex items-center gap-3 text-white/90">
              <Sparkles className="w-4 h-4 text-[#93b4f5] shrink-0" />
              <span>Member directories &amp; application tracking</span>
            </div>
          </div>

          <svg
            className="absolute -bottom-16 -right-16 w-64 h-64 opacity-10 pointer-events-none"
            viewBox="0 0 200 200"
            fill="none"
          >
            <circle cx="100" cy="100" r="85" stroke="white" strokeWidth="2" />
            <circle cx="100" cy="100" r="55" stroke="white" strokeWidth="1.5" strokeDasharray="6 6" />
          </svg>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
          {/* Step Progress Indicator */}
          <div className="flex items-center gap-2 mb-5 text-[11px] font-semibold">
            <span
              className={`px-2.5 py-1 rounded-md ${
                step === 'auth'
                  ? 'bg-[#14264d] text-white'
                  : 'bg-[#edf2fb] text-[#3157a4]'
              }`}
            >
              1. Email Login
            </span>
            <span className="text-[#9aa4b4]">/</span>
            <span
              className={`px-2.5 py-1 rounded-md ${
                step === 'details'
                  ? 'bg-[#14264d] text-white'
                  : 'bg-[#f2f5fa] text-[#7d8799]'
              }`}
            >
              2. Student Details
            </span>
          </div>

          {step === 'auth' ? (
            <>
              <div className="mb-5">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#14264d] tracking-tight">
                  {mode === 'signin' ? 'Student Sign In' : 'Create Student Account'}
                </h2>
                <p className="mt-1 text-xs text-[#7d8799]">
                  {mode === 'signin'
                    ? 'Sign in with your college email, then enter your academic details.'
                    : 'Register your email first, then fill in your branch, year, and semester.'}
                </p>
              </div>

              <div className="inline-flex p-1 rounded-lg bg-[#f2f5fa] border border-[#e5eaf2] mb-5 self-start">
                <button
                  type="button"
                  onClick={() => {
                    setMode('signin');
                    setError(null);
                  }}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition-colors ${
                    mode === 'signin'
                      ? 'bg-white text-[#14264d] shadow-xs'
                      : 'text-[#626f84] hover:text-[#14264d]'
                  }`}
                >
                  Sign in
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('register');
                    setError(null);
                  }}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition-colors ${
                    mode === 'register'
                      ? 'bg-white text-[#14264d] shadow-xs'
                      : 'text-[#626f84] hover:text-[#14264d]'
                  }`}
                >
                  Register
                </button>
              </div>

              <form onSubmit={handleAuthSubmit} className="grid gap-4" noValidate>
                <label className="grid gap-1.5 text-xs font-semibold text-[#34415a]">
                  College Email
                  <div className="flex items-center gap-2 px-3 h-10 rounded-lg border border-[#dce2ec] bg-[#fbfcfe] focus-within:border-[#3157a4] focus-within:bg-white">
                    <Mail className="w-4 h-4 text-[#8f99aa] shrink-0" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="student@gecpalamu.ac.in"
                      autoComplete="email"
                      className="w-full min-w-0 bg-transparent text-xs text-[#17233d] outline-none"
                    />
                  </div>
                </label>

                <label className="grid gap-1.5 text-xs font-semibold text-[#34415a]">
                  Password
                  <div className="flex items-center gap-2 px-3 h-10 rounded-lg border border-[#dce2ec] bg-[#fbfcfe] focus-within:border-[#3157a4] focus-within:bg-white">
                    <Lock className="w-4 h-4 text-[#8f99aa] shrink-0" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                      autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                      className="w-full min-w-0 bg-transparent text-xs text-[#17233d] outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="text-[#8f99aa] hover:text-[#14264d]"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </label>

                {error && (
                  <p
                    role="alert"
                    className="px-3 py-2 rounded-lg bg-[#fff2f2] border border-[#f8d0d0] text-[#b42318] text-xs font-medium"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-1 h-10 w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#14264d] text-white text-xs font-bold hover:bg-[#233d70] transition-colors shadow-[0_3px_10px_rgba(20,38,77,0.18)]"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <div className="relative my-5 flex items-center justify-center">
                <div className="absolute inset-x-0 border-t border-[#e9edf3]" />
                <span className="relative bg-white px-3 text-[11px] text-[#8f99aa]">
                  or
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  openDetailsStep(DEMO_ACCOUNT.email, 'demo1234', DEMO_ACCOUNT)
                }
                className="h-10 w-full inline-flex items-center justify-center gap-2 rounded-lg border border-[#dce2ec] bg-white text-[#14264d] text-xs font-bold hover:bg-[#f8faff] hover:border-[#9aaaca] transition-colors"
              >
                Continue as Alex Morgan (Demo Student)
              </button>
            </>
          ) : (
            <>
              <div className="flex items-start justify-between gap-3 mb-5">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#14264d] tracking-tight">
                    Student Academic Details
                  </h2>
                  <p className="mt-1 text-xs text-[#7d8799]">
                    Signed in as <strong className="text-[#34415a]">{pendingEmail}</strong>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setStep('auth');
                    setError(null);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#3157a4] hover:underline whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Change email
                </button>
              </div>

              <form onSubmit={handleDetailsSubmit} className="grid gap-4" noValidate>
                <label className="grid gap-1.5 text-xs font-semibold text-[#34415a]">
                  Full Name
                  <div className="flex items-center gap-2 px-3 h-10 rounded-lg border border-[#dce2ec] bg-[#fbfcfe] focus-within:border-[#3157a4] focus-within:bg-white">
                    <User className="w-4 h-4 text-[#8f99aa] shrink-0" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      autoFocus
                      className="w-full min-w-0 bg-transparent text-xs text-[#17233d] outline-none"
                    />
                  </div>
                </label>

                <label className="grid gap-1.5 text-xs font-semibold text-[#34415a]">
                  Branch Name
                  <div className="flex items-center gap-2 px-3 h-10 rounded-lg border border-[#dce2ec] bg-[#fbfcfe] focus-within:border-[#3157a4] focus-within:bg-white">
                    <BookOpen className="w-4 h-4 text-[#8f99aa] shrink-0" />
                    <select
                      value={branchChoice}
                      onChange={(e) => setBranchChoice(e.target.value)}
                      className="w-full min-w-0 bg-transparent text-xs text-[#17233d] outline-none"
                    >
                      {BRANCH_OPTIONS.map((branch) => (
                        <option key={branch} value={branch}>
                          {branch}
                        </option>
                      ))}
                    </select>
                  </div>
                </label>

                {branchChoice === 'Other' && (
                  <label className="grid gap-1.5 text-xs font-semibold text-[#34415a]">
                    Enter Custom Branch Name
                    <input
                      type="text"
                      value={customBranch}
                      onChange={(e) => setCustomBranch(e.target.value)}
                      placeholder="e.g., Mining Engineering"
                      className="px-3 h-10 rounded-lg border border-[#dce2ec] bg-[#fbfcfe] text-xs text-[#17233d] outline-none focus:border-[#3157a4] focus:bg-white"
                    />
                  </label>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="grid gap-1.5 text-xs font-semibold text-[#34415a]">
                    Year of College
                    <div className="flex items-center gap-2 px-3 h-10 rounded-lg border border-[#dce2ec] bg-[#fbfcfe] focus-within:border-[#3157a4] focus-within:bg-white">
                      <GraduationCap className="w-4 h-4 text-[#8f99aa] shrink-0" />
                      <select
                        value={year}
                        onChange={(e) => handleYearChange(e.target.value)}
                        className="w-full min-w-0 bg-transparent text-xs text-[#17233d] outline-none"
                      >
                        {YEAR_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </label>

                  <label className="grid gap-1.5 text-xs font-semibold text-[#34415a]">
                    Semester
                    <div className="flex items-center gap-2 px-3 h-10 rounded-lg border border-[#dce2ec] bg-[#fbfcfe] focus-within:border-[#3157a4] focus-within:bg-white">
                      <Layers className="w-4 h-4 text-[#8f99aa] shrink-0" />
                      <select
                        value={semester}
                        onChange={(e) => setSemester(e.target.value)}
                        className="w-full min-w-0 bg-transparent text-xs text-[#17233d] outline-none"
                      >
                        {SEMESTER_OPTIONS.map((sem) => (
                          <option key={sem} value={sem}>
                            {sem}
                          </option>
                        ))}
                      </select>
                    </div>
                  </label>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="px-3 py-2 rounded-lg bg-[#fff2f2] border border-[#f8d0d0] text-[#b42318] text-xs font-medium"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-1 h-10 w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#14264d] text-white text-xs font-bold hover:bg-[#233d70] transition-colors shadow-[0_3px_10px_rgba(20,38,77,0.18)]"
                >
                  <span>Save &amp; Enter Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </>
          )}

          <div className="mt-5 pt-4 border-t border-[#e9edf3] flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#8f99aa]">
            <span>
              Session stays saved locally in your browser.
            </span>
            <a
              href="/campusconnect-gecp-clubs.zip"
              download="campusconnect-gecp-clubs.zip"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#3157a4] font-bold hover:underline whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              Download all files (.zip)
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
