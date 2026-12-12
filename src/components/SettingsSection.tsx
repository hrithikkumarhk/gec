import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Check,
  Download,
  KeyRound,
  LogOut,
  RotateCcw,
  Save,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import {
  BRANCH_OPTIONS,
  SEMESTER_OPTIONS,
  YEAR_OPTIONS,
  updateAccountPassword,
} from './LoginScreen';

export interface StudentPreferences {
  eventReminders: boolean;
  announcementAlerts: boolean;
  applicationDeadlines: boolean;
  showBranchInDirectory: boolean;
}

export const DEFAULT_PREFERENCES: StudentPreferences = {
  eventReminders: true,
  announcementAlerts: true,
  applicationDeadlines: true,
  showBranchInDirectory: true,
};

interface SettingsSectionProps {
  email: string;
  name: string;
  branch: string;
  year: string;
  semester: string;
  bio: string;
  preferences: StudentPreferences;
  onSaveProfile: (data: {
    name: string;
    branch: string;
    year: string;
    semester: string;
    bio: string;
  }) => void;
  onUpdatePreferences: (prefs: StudentPreferences) => void;
  onResetLocalActivity: () => void;
  onLogout: () => void;
  onBackToDashboard: () => void;
  onNotify: (message: string) => void;
}

export function SettingsSection({
  email,
  name,
  branch,
  year,
  semester,
  bio,
  preferences,
  onSaveProfile,
  onUpdatePreferences,
  onResetLocalActivity,
  onLogout,
  onBackToDashboard,
  onNotify,
}: SettingsSectionProps) {
  const [draftName, setDraftName] = useState(name);
  const [draftBranchChoice, setDraftBranchChoice] = useState(
    BRANCH_OPTIONS.includes(branch) && branch !== 'Other' ? branch : 'Other'
  );
  const [draftCustomBranch, setDraftCustomBranch] = useState(
    BRANCH_OPTIONS.includes(branch) && branch !== 'Other' ? '' : branch
  );
  const [draftYear, setDraftYear] = useState(year);
  const [draftSemester, setDraftSemester] = useState(semester);
  const [draftBio, setDraftBio] = useState(bio);
  const [profileSavedFlash, setProfileSavedFlash] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordFeedback, setPasswordFeedback] = useState<{
    type: 'error' | 'success';
    text: string;
  } | null>(null);

  useEffect(() => {
    setDraftName(name);
    if (BRANCH_OPTIONS.includes(branch) && branch !== 'Other') {
      setDraftBranchChoice(branch);
      setDraftCustomBranch('');
    } else {
      setDraftBranchChoice('Other');
      setDraftCustomBranch(branch);
    }
    setDraftYear(year);
    setDraftSemester(semester);
    setDraftBio(bio);
  }, [name, branch, year, semester, bio]);

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const resolvedBranch =
      draftBranchChoice === 'Other'
        ? draftCustomBranch.trim() || branch
        : draftBranchChoice;

    onSaveProfile({
      name: draftName.trim() || name,
      branch: resolvedBranch,
      year: draftYear || year,
      semester: draftSemester || semester,
      bio: draftBio.trim() || bio,
    });
    setProfileSavedFlash(true);
    window.setTimeout(() => setProfileSavedFlash(false), 2000);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordFeedback(null);

    if (!currentPassword) {
      setPasswordFeedback({
        type: 'error',
        text: 'Enter your current password.',
      });
      return;
    }
    if (newPassword.trim().length < 6) {
      setPasswordFeedback({
        type: 'error',
        text: 'New password must be at least 6 characters.',
      });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordFeedback({
        type: 'error',
        text: 'New password and confirmation do not match.',
      });
      return;
    }

    const result = updateAccountPassword(email, currentPassword, newPassword.trim());
    if (!result.ok) {
      setPasswordFeedback({
        type: 'error',
        text: result.error || 'Could not update password.',
      });
      return;
    }

    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setPasswordFeedback({
      type: 'success',
      text: 'Password updated. Use it next time you sign in.',
    });
    onNotify('Account password updated.');
  };

  const togglePreference = (key: keyof StudentPreferences) => {
    const next = { ...preferences, [key]: !preferences[key] };
    onUpdatePreferences(next);
    onNotify('Preferences saved.');
  };

  return (
    <section className="py-7 space-y-6" id="settings">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#e9edf3]">
        <div>
          <p className="mb-1.5 text-[#8d97a8] text-[10px] font-bold tracking-[0.11em]">
            ACCOUNT &amp; PREFERENCES
          </p>
          <h1 className="text-[#0d1d3d] text-[24px] sm:text-[28px] font-extrabold tracking-tight leading-tight">
            Settings
          </h1>
          <p className="mt-1 text-[#6d788d] text-xs">
            Manage your student profile, notification preferences, security, and session.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          <a
            href="/campusconnect-gecp-clubs.zip"
            download="campusconnect-gecp-clubs.zip"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onNotify('Downloading campusconnect-gecp-clubs.zip...')}
            className="min-h-[36px] inline-flex items-center gap-1.5 px-3.5 rounded-[7px] bg-[#14264d] text-white text-xs font-bold hover:bg-[#233d70] transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            Download Source (.zip)
          </a>

          <button
            type="button"
            onClick={onBackToDashboard}
            className="min-h-[36px] inline-flex items-center gap-1.5 px-3.5 rounded-[7px] border border-[#dce2ec] bg-white text-[#14264d] text-xs font-bold hover:bg-[#f8faff] transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Dashboard
          </button>
        </div>
      </div>

      {/* 1. Student Profile & Academic Details */}
      <div className="p-5 sm:p-6 border border-[#e9edf3] rounded-xl bg-white shadow-[0_5px_18px_rgba(25,42,75,0.04)]">
        <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-[#eef1f6]">
          <span className="w-8 h-8 rounded-lg grid place-items-center bg-[#edf2fb] text-[#3157a4]">
            <UserRound className="w-4 h-4" />
          </span>
          <div>
            <h2 className="text-sm font-bold text-[#14264d]">
              Student &amp; Academic Profile
            </h2>
            <p className="text-[11px] text-[#7d8799]">
              Update your full name, branch, year of college, semester, and bio.
            </p>
          </div>
        </div>

        <form onSubmit={handleProfileSubmit} className="grid gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="grid gap-1.5 text-xs font-semibold text-[#34415a]">
              College Email
              <input
                type="email"
                value={email}
                disabled
                className="px-3 h-10 rounded-lg border border-[#e5eaf2] bg-[#f5f7fb] text-xs text-[#6d788d] cursor-not-allowed"
              />
            </label>

            <label className="grid gap-1.5 text-xs font-semibold text-[#34415a]">
              Full Name
              <input
                type="text"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                required
                className="px-3 h-10 rounded-lg border border-[#dce2ec] bg-[#fbfcfe] text-xs text-[#17233d] focus:outline-none focus:border-[#3157a4] focus:bg-white"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="grid gap-1.5 text-xs font-semibold text-[#34415a]">
              Branch Name
              <select
                value={draftBranchChoice}
                onChange={(e) => setDraftBranchChoice(e.target.value)}
                className="px-3 h-10 rounded-lg border border-[#dce2ec] bg-[#fbfcfe] text-xs text-[#17233d] focus:outline-none focus:border-[#3157a4] focus:bg-white"
              >
                {BRANCH_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-1.5 text-xs font-semibold text-[#34415a]">
              Year of College
              <select
                value={draftYear}
                onChange={(e) => setDraftYear(e.target.value)}
                className="px-3 h-10 rounded-lg border border-[#dce2ec] bg-[#fbfcfe] text-xs text-[#17233d] focus:outline-none focus:border-[#3157a4] focus:bg-white"
              >
                {YEAR_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-1.5 text-xs font-semibold text-[#34415a]">
              Semester
              <select
                value={draftSemester}
                onChange={(e) => setDraftSemester(e.target.value)}
                className="px-3 h-10 rounded-lg border border-[#dce2ec] bg-[#fbfcfe] text-xs text-[#17233d] focus:outline-none focus:border-[#3157a4] focus:bg-white"
              >
                {SEMESTER_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {draftBranchChoice === 'Other' && (
            <label className="grid gap-1.5 text-xs font-semibold text-[#34415a]">
              Custom Branch Name
              <input
                type="text"
                value={draftCustomBranch}
                onChange={(e) => setDraftCustomBranch(e.target.value)}
                placeholder="Enter your branch name"
                className="px-3 h-10 rounded-lg border border-[#dce2ec] bg-[#fbfcfe] text-xs text-[#17233d] focus:outline-none focus:border-[#3157a4] focus:bg-white"
              />
            </label>
          )}

          <label className="grid gap-1.5 text-xs font-semibold text-[#34415a]">
            Student Bio
            <textarea
              rows={2}
              value={draftBio}
              onChange={(e) => setDraftBio(e.target.value)}
              className="px-3 py-2.5 rounded-lg border border-[#dce2ec] bg-[#fbfcfe] text-xs text-[#17233d] focus:outline-none focus:border-[#3157a4] focus:bg-white resize-none"
            />
          </label>

          <div className="flex justify-end">
            <button
              type="submit"
              className="min-h-[36px] inline-flex items-center gap-1.5 px-4 rounded-lg bg-[#14264d] text-white text-xs font-bold hover:bg-[#233d70] transition-colors"
            >
              {profileSavedFlash ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Saved
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" />
                  Save profile changes
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* 2. Notifications & Directory Preferences */}
      <div className="p-5 sm:p-6 border border-[#e9edf3] rounded-xl bg-white shadow-[0_5px_18px_rgba(25,42,75,0.04)]">
        <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-[#eef1f6]">
          <span className="w-8 h-8 rounded-lg grid place-items-center bg-[#edf2fb] text-[#3157a4]">
            <Bell className="w-4 h-4" />
          </span>
          <div>
            <h2 className="text-sm font-bold text-[#14264d]">
              Notifications &amp; Privacy
            </h2>
            <p className="text-[11px] text-[#7d8799]">
              Control how campus updates and directory details behave.
            </p>
          </div>
        </div>

        <div className="divide-y divide-[#eef1f6]">
          {(
            [
              {
                key: 'eventReminders',
                title: 'Upcoming event reminders',
                desc: 'Show calendar reminders for club events like CHRONOS and cultural shows.',
              },
              {
                key: 'announcementAlerts',
                title: 'Club announcement updates',
                desc: 'Keep campus news notifications enabled for clubs you follow.',
              },
              {
                key: 'applicationDeadlines',
                title: 'Application deadline alerts',
                desc: 'Highlight remaining days on your pending club applications.',
              },
              {
                key: 'showBranchInDirectory',
                title: 'Show academic branch & semester',
                desc: 'Display your branch, year, and semester across your student card.',
              },
            ] as const
          ).map((item) => {
            const enabled = preferences[item.key];
            return (
              <div
                key={item.key}
                className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="text-xs font-bold text-[#26334d]">{item.title}</p>
                  <p className="mt-0.5 text-[11px] text-[#7d8799]">{item.desc}</p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={enabled}
                  onClick={() => togglePreference(item.key)}
                  className={`relative w-10 h-5.5 rounded-full transition-colors shrink-0 ${
                    enabled ? 'bg-[#14264d]' : 'bg-[#d5dce8]'
                  }`}
                >
                  <span
                    className={`absolute top-[3px] left-[3px] w-4 h-4 rounded-full bg-white shadow-xs transition-transform ${
                      enabled ? 'translate-x-[18px]' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Password & Security */}
      <div className="p-5 sm:p-6 border border-[#e9edf3] rounded-xl bg-white shadow-[0_5px_18px_rgba(25,42,75,0.04)]">
        <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-[#eef1f6]">
          <span className="w-8 h-8 rounded-lg grid place-items-center bg-[#edf2fb] text-[#3157a4]">
            <KeyRound className="w-4 h-4" />
          </span>
          <div>
            <h2 className="text-sm font-bold text-[#14264d]">
              Password &amp; Security
            </h2>
            <p className="text-[11px] text-[#7d8799]">
              Update the password used to sign back into this account.
            </p>
          </div>
        </div>

        <form onSubmit={handlePasswordSubmit} className="grid gap-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="grid gap-1.5 text-xs font-semibold text-[#34415a]">
              Current Password
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                className="px-3 h-10 rounded-lg border border-[#dce2ec] bg-[#fbfcfe] text-xs text-[#17233d] focus:outline-none focus:border-[#3157a4] focus:bg-white"
              />
            </label>

            <label className="grid gap-1.5 text-xs font-semibold text-[#34415a]">
              New Password
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="px-3 h-10 rounded-lg border border-[#dce2ec] bg-[#fbfcfe] text-xs text-[#17233d] focus:outline-none focus:border-[#3157a4] focus:bg-white"
              />
            </label>

            <label className="grid gap-1.5 text-xs font-semibold text-[#34415a]">
              Confirm New Password
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                className="px-3 h-10 rounded-lg border border-[#dce2ec] bg-[#fbfcfe] text-xs text-[#17233d] focus:outline-none focus:border-[#3157a4] focus:bg-white"
              />
            </label>
          </div>

          {passwordFeedback && (
            <p
              role="alert"
              className={`px-3 py-2 rounded-lg text-xs font-medium border ${
                passwordFeedback.type === 'error'
                  ? 'bg-[#fff2f2] border-[#f8d0d0] text-[#b42318]'
                  : 'bg-[#effaf4] border-[#c3ead5] text-[#1f6f4c]'
              }`}
            >
              {passwordFeedback.text}
            </p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              className="min-h-[36px] inline-flex items-center gap-1.5 px-4 rounded-lg border border-[#dce2ec] bg-white text-[#14264d] text-xs font-bold hover:bg-[#f8faff] transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Update password
            </button>
          </div>
        </form>
      </div>

      {/* 4. Session & Log Out for Relogin */}
      <div className="p-5 sm:p-6 border border-[#f2d6d6] rounded-xl bg-[#fffafa]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-bold text-[#14264d]">
              Session &amp; Relogin
            </h2>
            <p className="mt-1 text-xs text-[#5d6a80]">
              Signed in as <strong>{email}</strong>. Log out to return to the login screen and sign back in or switch accounts.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onResetLocalActivity}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3.5 rounded-lg border border-[#dce2ec] bg-white text-[#536078] text-xs font-bold hover:bg-[#f8faff] whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset saved activity
            </button>

            <button
              type="button"
              onClick={onLogout}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-4 rounded-lg bg-[#b42318] text-white text-xs font-bold hover:bg-[#991b1b] transition-colors whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" />
              Log out &amp; Relogin
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
