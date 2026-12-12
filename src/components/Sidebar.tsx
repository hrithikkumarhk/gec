import {
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  FilePenLine,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Megaphone,
  MessagesSquare,
  Search,
  Settings,
  Users,
  X,
} from 'lucide-react';
import { StudentAvatar } from './ClubArt';

export type NavPage =
  | 'Dashboard'
  | 'My Clubs'
  | 'Find Clubs'
  | 'Applications'
  | 'Events'
  | 'Announcements'
  | 'Settings';

interface SidebarProps {
  activePage: NavPage;
  isOpen: boolean;
  studentName: string;
  studentSubtitle: string;
  onSelectPage: (page: NavPage, href: string) => void;
  onCloseMobile: () => void;
  onOpenHelp: () => void;
  onOpenProfile: () => void;
  onLogout: () => void;
}

const NAV_ITEMS: { label: string; page: NavPage; href: string; icon: typeof LayoutDashboard }[] = [
  { label: 'Dashboard', page: 'Dashboard', href: '#dashboard', icon: LayoutDashboard },
  { label: 'Our Clubs', page: 'My Clubs', href: '#my-clubs', icon: Users },
  { label: 'Find Clubs', page: 'Find Clubs', href: '#find-clubs', icon: Search },
  { label: 'Applications', page: 'Applications', href: '#applications', icon: FilePenLine },
  { label: 'Events', page: 'Events', href: '#events', icon: CalendarDays },
  { label: 'Announcements', page: 'Announcements', href: '#announcements', icon: Megaphone },
];

export function Sidebar({
  activePage,
  isOpen,
  studentName,
  studentSubtitle,
  onSelectPage,
  onCloseMobile,
  onOpenHelp,
  onOpenProfile,
  onLogout,
}: SidebarProps) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#0d1d3d]/40 backdrop-blur-[2px] md:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed md:sticky top-0 left-0 z-50 h-screen w-[245px] md:w-[225px] bg-[#f7f8fb] border-r border-[#e9edf3] px-4 pt-6 pb-4 flex flex-col transition-transform duration-200 ease-out shrink-0 ${
          isOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex items-center justify-between px-2 mb-10">
          <a
            href="#dashboard"
            onClick={() => onSelectPage('Dashboard', '#dashboard')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0"
          >
            <span className="w-[38px] h-[38px] rounded-xl grid place-items-center text-white bg-[#14264d] shadow-[0_5px_12px_rgba(20,38,77,0.18)]">
              <GraduationCap className="w-5 h-5" />
            </span>
            <span className="text-[17px] font-extrabold tracking-tight text-[#17233d] font-display">
              GECP<span className="text-[#526b9d]">Clubs</span>
            </span>
          </a>

          <button
            type="button"
            onClick={onCloseMobile}
            className="md:hidden p-1.5 rounded-lg text-[#727e92] hover:bg-[#e9eef8]"
            aria-label="Close navigation menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="px-3 mb-3 text-[#8a94a6] text-[10px] font-bold tracking-[0.12em]">
          WORKSPACE
        </p>

        <nav className="grid gap-1.5" aria-label="Main navigation">
          {NAV_ITEMS.map(({ label, page, href, icon: Icon }) => {
            const active = activePage === page;
            return (
              <a
                key={page}
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectPage(page, href);
                }}
                className={`min-h-[42px] flex items-center gap-3 px-3 rounded-[9px] text-[12.5px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-[#14264d] bg-[#e9eef8] shadow-[inset_3px_0_#14264d]'
                    : 'text-[#626f84] hover:text-[#14264d] hover:bg-[#e9eef8]/70'
                }`}
              >
                <Icon className="w-[17px] h-[17px] shrink-0" />
                <span>{label}</span>
              </a>
            );
          })}
        </nav>

        <div className="mt-auto pt-3">
          <a
            href="#settings"
            onClick={(e) => {
              e.preventDefault();
              onSelectPage('Settings', '#settings');
            }}
            className={`min-h-[40px] flex items-center gap-3 px-3 rounded-[9px] text-[12.5px] font-semibold transition-colors whitespace-nowrap ${
              activePage === 'Settings'
                ? 'text-[#14264d] bg-[#e9eef8] shadow-[inset_3px_0_#14264d]'
                : 'text-[#626f84] hover:text-[#14264d] hover:bg-[#e9eef8]/70'
            }`}
          >
            <Settings className="w-[17px] h-[17px] shrink-0" />
            <span>Settings</span>
          </a>

          <div className="mt-4 mb-4 p-3.5 border border-[#e6eaf1] bg-white rounded-xl">
            <div className="w-8 h-8 grid place-items-center text-[#3157a4] bg-[#edf2fb] rounded-[9px] mb-2.5">
              <MessagesSquare className="w-4 h-4" />
            </div>
            <strong className="block text-[11.5px] font-bold text-[#17233d]">
              Need some help?
            </strong>
            <p className="mt-1.5 mb-3 text-[#727e92] text-[10.5px] leading-relaxed">
              We&apos;re here to help you make the most of campus life.
            </p>
            <button
              type="button"
              onClick={onOpenHelp}
              className="inline-flex items-center gap-1 text-[#3157a4] text-[11px] font-bold hover:underline whitespace-nowrap"
            >
              Get support
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenProfile}
            className="flex items-center gap-2.5 w-full pt-3 px-1 border-t border-[#e9edf3] text-left hover:opacity-90 transition-opacity"
          >
            <StudentAvatar name={studentName} size="sm" />
            <span className="flex-1 min-w-0 grid gap-0.5">
              <strong className="text-[11px] font-bold text-[#17233d] truncate">
                {studentName}
              </strong>
              <small className="text-[9.5px] text-[#7d8799] truncate">
                {studentSubtitle}
              </small>
            </span>
            <ChevronDown className="w-4 h-4 text-[#7d8799] shrink-0" />
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="mt-2.5 w-full min-h-[34px] flex items-center justify-center gap-1.5 px-3 rounded-[8px] border border-[#e3e8f0] bg-white text-[#536078] text-[11px] font-bold hover:text-[#b42318] hover:border-[#f0c7c7] hover:bg-[#fff6f6] transition-colors whitespace-nowrap"
          >
            <LogOut className="w-3.5 h-3.5 shrink-0" />
            <span>Sign out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
