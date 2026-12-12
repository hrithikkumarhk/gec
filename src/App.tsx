import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Calendar,
  Clock,
  Code2,
  Compass,
  FlaskConical,
  Heart,
  MapPin,
  Menu,
  MessageCircle,
  Mic,
  Search,
  Users,
  X,
} from 'lucide-react';
import {
  APPLICATIONS,
  CLUB_CATEGORIES,
  CLUBS,
  INITIAL_EVENTS,
  INTEREST_OPTIONS,
  NEWS_ITEMS,
  type ClubCategory,
  type ClubItem,
  type EventItem,
} from './data/campusData';
import { ClubCoverArt, EventThumbArt, NewsThumbArt } from './components/ClubArt';
import { ClubModal } from './components/ClubModal';
import {
  LoginScreen,
  upsertStoredAccount,
  type StudentSession,
} from './components/LoginScreen';
import { EventModal, ProfileModal } from './components/ProfileModal';
import { RightPanel } from './components/RightPanel';
import {
  DEFAULT_PREFERENCES,
  SettingsSection,
  type StudentPreferences,
} from './components/SettingsSection';
import { Sidebar, type NavPage } from './components/Sidebar';

const SESSION_STORAGE_KEY = 'campusconnect_active_session_v1';
const PREFS_STORAGE_KEY = 'campusconnect_preferences_v1';

function loadPreferences(): StudentPreferences {
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFERENCES;
    return { ...DEFAULT_PREFERENCES, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

function loadSession(): StudentSession | null {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.email === 'string' && typeof parsed.name === 'string') {
      return {
        email: parsed.email,
        name: parsed.name,
        branch:
          typeof parsed.branch === 'string'
            ? parsed.branch
            : 'Computer Science & Engineering',
        year: typeof parsed.year === 'string' ? parsed.year : '3rd Year',
        semester:
          typeof parsed.semester === 'string' ? parsed.semester : 'Semester 5',
        bio:
          typeof parsed.bio === 'string'
            ? parsed.bio
            : 'Curious learner, creative thinker and always looking for new campus experiences.',
        profileCompleted: Boolean(parsed.profileCompleted),
      };
    }
    return null;
  } catch {
    return null;
  }
}

export default function App() {
  const [session, setSession] = useState<StudentSession | null>(() => loadSession());
  const [activePage, setActivePage] = useState<NavPage>('Dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ClubCategory>('All');

  const [selectedClub, setSelectedClub] = useState<ClubItem | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const [studentProfile, setStudentProfile] = useState(() => ({
    name: session?.name ?? 'Alex Morgan',
    branch: session?.branch ?? 'Computer Science & Engineering',
    year: session?.year ?? '3rd Year',
    semester: session?.semester ?? 'Semester 5',
    bio:
      session?.bio ??
      'Curious learner, creative thinker and always looking for new campus experiences.',
  }));

  useEffect(() => {
    if (session) {
      setStudentProfile({
        name: session.name,
        branch: session.branch,
        year: session.year,
        semester: session.semester,
        bio: session.bio,
      });
    }
  }, [session]);

  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    'Technology',
    'Sports',
  ]);
  const [preferences, setPreferences] = useState<StudentPreferences>(() =>
    loadPreferences()
  );
  const [addedEventIds, setAddedEventIds] = useState<string[]>([]);
  const [likedNewsIds, setLikedNewsIds] = useState<string[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const clubSearchInputRef = useRef<HTMLInputElement>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const normalizedQuery = searchTerm.trim().toLowerCase();

  const filteredClubs = useMemo(() => {
    return CLUBS.filter((club) => {
      const matchesCategory =
        selectedCategory === 'All' || club.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const matchesClubText =
        club.name.toLowerCase().includes(normalizedQuery) ||
        club.subtitle.toLowerCase().includes(normalizedQuery) ||
        club.category.toLowerCase().includes(normalizedQuery);

      const matchesMember = club.members.some(
        (m) =>
          m.name.toLowerCase().includes(normalizedQuery) ||
          m.branch.toLowerCase().includes(normalizedQuery) ||
          m.domain.toLowerCase().includes(normalizedQuery)
      );

      return matchesClubText || matchesMember;
    });
  }, [normalizedQuery, selectedCategory]);

  const filteredEvents = useMemo(() => {
    if (!normalizedQuery) return INITIAL_EVENTS;
    return INITIAL_EVENTS.filter(
      (ev) =>
        ev.title.toLowerCase().includes(normalizedQuery) ||
        ev.category.toLowerCase().includes(normalizedQuery) ||
        ev.location.toLowerCase().includes(normalizedQuery) ||
        ev.date.toLowerCase().includes(normalizedQuery) ||
        ev.description.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredNews = useMemo(() => {
    if (!normalizedQuery) return NEWS_ITEMS;
    return NEWS_ITEMS.filter(
      (item) =>
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.author.toLowerCase().includes(normalizedQuery) ||
        item.summary.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredApps = useMemo(() => {
    if (!normalizedQuery) return APPLICATIONS;
    return APPLICATIONS.filter(
      (app) =>
        app.title.toLowerCase().includes(normalizedQuery) ||
        app.track.toLowerCase().includes(normalizedQuery) ||
        app.statusText.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const hasAnySearchResults =
    filteredClubs.length > 0 ||
    filteredEvents.length > 0 ||
    filteredNews.length > 0 ||
    filteredApps.length > 0;

  const isFiltering = normalizedQuery.length > 0 || selectedCategory !== 'All';

  const addedEventDates = useMemo(
    () =>
      INITIAL_EVENTS.filter((ev) => addedEventIds.includes(ev.id)).map(
        (ev) => ev.dateKey
      ),
    [addedEventIds]
  );

  const clearAllFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
  };

  const handleSelectNav = (page: NavPage, href: string) => {
    const wasInSettings = activePage === 'Settings';
    setActivePage(page);
    setMobileMenuOpen(false);

    if (page === 'Settings') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const scrollToSection = () => {
      if (page === 'Find Clubs') {
        const clubsSection = document.getElementById('my-clubs');
        clubsSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.setTimeout(() => {
          clubSearchInputRef.current?.focus();
        }, 250);
        showToast('Search clubs by name, member, branch, or category.');
        return;
      }

      if (page !== 'Dashboard') {
        showToast(`${page} section selected.`);
      }

      const targetId = href.replace('#', '');
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (wasInSettings) {
      window.requestAnimationFrame(() => {
        window.setTimeout(scrollToSection, 40);
      });
    } else {
      scrollToSection();
    }
  };

  const handleAddEventToCalendar = (ev: EventItem) => {
    if (addedEventIds.includes(ev.id)) return;
    setAddedEventIds((prev) => [...prev, ev.id]);
    showToast(`${ev.title} added to your calendar.`);
  };

  const handleToggleLike = (id: string) => {
    const alreadyLiked = likedNewsIds.includes(id);
    setLikedNewsIds((prev) =>
      alreadyLiked ? prev.filter((item) => item !== id) : [...prev, id]
    );
    showToast(alreadyLiked ? 'Like removed.' : 'Announcement liked.');
  };

  const handleToggleInterest = (interest: string) => {
    const exists = selectedInterests.includes(interest);
    setSelectedInterests((prev) =>
      exists ? prev.filter((i) => i !== interest) : [...prev, interest]
    );
    showToast(
      `${interest} ${exists ? 'removed from' : 'added to'} your interests.`
    );
  };

  const handleLogin = (newSession: StudentSession) => {
    try {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(newSession));
    } catch {
      // Ignore storage errors
    }
    setSession(newSession);
    setActivePage('Dashboard');
    showToast(`Welcome back, ${newSession.name}!`);
  };

  const handleSaveProfile = (updated: {
    name: string;
    branch: string;
    year: string;
    semester: string;
    bio: string;
  }) => {
    setStudentProfile(updated);
    if (session) {
      const updatedSession: StudentSession = {
        ...session,
        name: updated.name,
        branch: updated.branch,
        year: updated.year,
        semester: updated.semester,
        bio: updated.bio,
        profileCompleted: true,
      };
      setSession(updatedSession);
      upsertStoredAccount(updatedSession);
      try {
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(updatedSession));
      } catch {
        // Ignore storage errors
      }
    }
    showToast('Student profile updated.');
  };

  const handleUpdatePreferences = (next: StudentPreferences) => {
    setPreferences(next);
    try {
      localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const handleResetLocalActivity = () => {
    setAddedEventIds([]);
    setLikedNewsIds([]);
    setSelectedInterests(['Technology', 'Sports']);
    handleUpdatePreferences(DEFAULT_PREFERENCES);
    showToast('Saved calendar events, likes, and preferences reset.');
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setSession(null);
    setActivePage('Dashboard');
    setMobileMenuOpen(false);
    setSearchTerm('');
    setSelectedCategory('All');
    setSelectedClub(null);
    setSelectedEvent(null);
    setProfileModalOpen(false);
  };

  if (!session) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#f5f7fb]">
      <div className="w-full max-w-[1600px] min-h-screen mx-auto flex bg-white shadow-[0_0_45px_rgba(18,35,67,0.05)]">
        {/* LEFT SIDEBAR */}
        <Sidebar
          activePage={activePage}
          isOpen={mobileMenuOpen}
          studentName={studentProfile.name}
          studentSubtitle={
            preferences.showBranchInDirectory
              ? `${studentProfile.year} · ${studentProfile.semester}`
              : 'Student account'
          }
          onSelectPage={handleSelectNav}
          onCloseMobile={() => setMobileMenuOpen(false)}
          onOpenHelp={() => showToast('Support centre selected.')}
          onOpenProfile={() => setProfileModalOpen(true)}
          onLogout={handleLogout}
        />

        {/* MAIN CONTENT */}
        <main className="flex-1 min-w-0 px-4 sm:px-7 pb-6" id="dashboard">
          {/* TOPBAR */}
          <header className="sticky top-0 z-30 h-[72px] flex items-center justify-between gap-4 border-b border-[#e9edf3] bg-white/95 backdrop-blur-sm">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="md:hidden w-9 h-9 grid place-items-center border border-[#e9edf3] rounded-[9px] text-[#64718a] bg-white shrink-0"
                aria-label="Open navigation menu"
              >
                <Menu className="w-4 h-4" />
              </button>

              <div className="text-[#8f99aa] text-xs truncate">
                Campus / <strong className="text-[#34415a] font-semibold">{activePage}</strong>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="w-[180px] sm:w-[255px] h-9 px-2.5 flex items-center gap-2 border border-[#e9edf3] rounded-lg bg-[#fbfcfe] focus-within:border-[#3157a4] focus-within:bg-white transition-colors">
                <Search className="w-3.5 h-3.5 text-[#9aa4b4] shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search clubs, members, events..."
                  aria-label="Search clubs, members, events, and news"
                  className="w-full min-w-0 border-0 outline-none bg-transparent text-[#17233d] text-xs placeholder:text-[#9aa4b4]"
                />
                {searchTerm ? (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm('');
                      searchInputRef.current?.focus();
                    }}
                    className="p-0.5 rounded text-[#7d8799] hover:text-[#14264d] hover:bg-[#e9eef8]"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <kbd className="hidden sm:inline text-[#9aa4b4] whitespace-nowrap text-[10px]">
                    Ctrl K
                  </kbd>
                )}
              </div>

              <button
                type="button"
                onClick={() =>
                  showToast("You're all caught up! No new notifications.")
                }
                className="relative w-9 h-9 grid place-items-center border border-[#e9edf3] rounded-[9px] text-[#64718a] bg-white hover:bg-[#f8faff]"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-[7px] right-[8px] w-1.5 h-1.5 rounded-full border border-white bg-[#ed6d70]" />
              </button>
            </div>
          </header>

          {activePage === 'Settings' ? (
            <SettingsSection
              email={session.email}
              name={studentProfile.name}
              branch={studentProfile.branch}
              year={studentProfile.year}
              semester={studentProfile.semester}
              bio={studentProfile.bio}
              preferences={preferences}
              onSaveProfile={handleSaveProfile}
              onUpdatePreferences={handleUpdatePreferences}
              onResetLocalActivity={handleResetLocalActivity}
              onLogout={handleLogout}
              onBackToDashboard={() => handleSelectNav('Dashboard', '#dashboard')}
              onNotify={showToast}
            />
          ) : (
            <>
              {/* WELCOME SECTION */}
          <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 py-7">
            <div>
              <p className="mb-2 text-[#8d97a8] text-[10px] font-bold tracking-[0.11em]">
                GEC PALAMU · CAMPUS COMMUNITY
              </p>
              <h1 className="text-[#0d1d3d] text-[26px] sm:text-[31px] font-extrabold tracking-tight leading-tight">
                GEC-PALAMU CLUBS <span className="text-[#e6ad53] text-2xl">✦</span>
              </h1>
              <p className="mt-1.5 text-[#6d788d] text-xs">
                Let&apos;s take a look at your club activity and upcoming events.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                document
                  .getElementById('my-clubs')
                  ?.scrollIntoView({ behavior: 'smooth' });
                showToast('Explore your campus communities.');
              }}
              className="min-h-[38px] inline-flex items-center justify-center gap-2 px-4 rounded-[7px] text-white text-xs font-bold bg-[#14264d] hover:bg-[#233d70] transition-colors shadow-[0_3px_7px_rgba(20,38,77,0.13)] whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <Compass className="w-4 h-4" />
              Explore clubs
            </button>
          </section>

          {normalizedQuery && (
            <div className="mb-6 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-[#dce4f2] bg-[#f6f9fe] text-xs">
              <div className="flex flex-wrap items-center gap-2 text-[#26334d] tabular-nums">
                <Search className="w-3.5 h-3.5 text-[#3157a4]" />
                <span>
                  Results for <strong>&ldquo;{searchTerm}&rdquo;</strong>:
                </span>
                <span className="text-[#5c729c]">
                  {filteredClubs.length} clubs · {filteredEvents.length} events ·{' '}
                  {filteredNews.length} news · {filteredApps.length} applications
                </span>
              </div>
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-[#3157a4] font-bold hover:underline whitespace-nowrap"
              >
                Clear search
              </button>
            </div>
          )}

          {isFiltering && !hasAnySearchResults && (
            <div className="mb-8 p-8 text-center rounded-xl border border-[#e9edf3] bg-[#fafbfd]">
              <p className="text-sm font-semibold text-[#26334d]">
                No matches found{searchTerm ? ` for "${searchTerm}"` : ''}
              </p>
              <p className="mt-1 text-xs text-[#7d8799]">
                Try searching for a club (SIC, Code Hack, E-Cell), member name (Aarav, Priya), domain (Robotics), or event.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-4 px-4 py-2 rounded-lg border border-[#dce2ec] bg-white text-xs font-bold text-[#14264d] hover:bg-[#f1f5fb]"
              >
                Reset filters
              </button>
            </div>
          )}

          {/* OUR CLUBS / FIND CLUBS SEARCH SECTION */}
          {(filteredClubs.length > 0 || !normalizedQuery) && (
            <section className="mb-8 scroll-mt-20" id="my-clubs">
              <div className="flex items-center justify-between gap-3 mb-3.5">
                <div>
                  <h2 className="text-[#1c2a46] text-[16px] font-bold tracking-tight">
                    Our Clubs
                  </h2>
                  <p className="mt-0.5 text-[#7d8799] text-[11px]">
                    Your communities, all in one place.
                  </p>
                </div>

                <a
                  href="#find-clubs"
                  onClick={(e) => {
                    e.preventDefault();
                    clearAllFilters();
                    clubSearchInputRef.current?.focus();
                  }}
                  className="inline-flex items-center gap-1 text-[#506a9c] text-[11px] font-bold hover:underline whitespace-nowrap shrink-0"
                >
                  View all clubs
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Search & Filter Toolbar */}
              <div
                className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 mb-4 p-2.5 rounded-[10px] border border-[#e9edf3] bg-[#f8fafd]"
                id="find-clubs"
              >
                <div className="flex items-center gap-1.5 flex-wrap">
                  {CLUB_CATEGORIES.map((category) => {
                    const active = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setSelectedCategory(category)}
                        className={`px-3 py-1.5 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-[#14264d] text-white shadow-xs'
                            : 'bg-white text-[#5d6a80] border border-[#e5eaf2] hover:text-[#14264d]'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2 min-w-0 sm:w-[250px] h-8 px-2.5 rounded-md border border-[#e2e7f0] bg-white focus-within:border-[#3157a4]">
                  <Search className="w-3.5 h-3.5 text-[#8f99aa] shrink-0" />
                  <input
                    ref={clubSearchInputRef}
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Filter clubs or members..."
                    aria-label="Filter clubs or members"
                    className="w-full min-w-0 bg-transparent text-xs text-[#17233d] placeholder:text-[#9aa4b4] outline-none"
                  />
                  {searchTerm && (
                    <button
                      type="button"
                      onClick={() => setSearchTerm('')}
                      className="text-[#8f99aa] hover:text-[#14264d]"
                      aria-label="Clear club search"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {filteredClubs.length === 0 ? (
                <div className="p-6 text-center rounded-xl border border-[#e9edf3] bg-[#fafbfd]">
                  <p className="text-xs font-semibold text-[#26334d]">
                    No clubs match this filter.
                  </p>
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="mt-2.5 px-3 py-1.5 rounded-md border border-[#dce2ec] bg-white text-[11px] font-bold text-[#14264d] hover:bg-[#f1f5fb]"
                  >
                    Show all clubs
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {filteredClubs.map((club) => {
                    const matchedMember = normalizedQuery
                      ? club.members.find(
                          (m) =>
                            m.name.toLowerCase().includes(normalizedQuery) ||
                            m.branch.toLowerCase().includes(normalizedQuery) ||
                            m.domain.toLowerCase().includes(normalizedQuery)
                        )
                      : undefined;

                    return (
                      <article
                        key={club.id}
                        className="min-w-0 p-2 border border-[#e9edf3] rounded-[11px] bg-white shadow-[0_5px_18px_rgba(25,42,75,0.05)] hover:-translate-y-0.5 hover:shadow-[0_9px_25px_rgba(25,42,75,0.09)] transition-all duration-150"
                      >
                        <ClubCoverArt variant={club.coverVariant} title={club.name} />

                        <div className="flex items-center gap-2.5 px-1 pt-2.5 pb-2">
                          <div
                            className="w-[30px] h-[30px] shrink-0 grid place-items-center rounded-lg text-white font-extrabold text-xs"
                            style={{ backgroundColor: club.avatarBg }}
                          >
                            {club.initial}
                          </div>

                          <div className="min-w-0 flex-1">
                            <h3 className="text-[#26334d] text-[12px] font-bold truncate">
                              {club.name}
                            </h3>
                            <p className="flex items-center gap-1 mt-0.5 text-[#7d8799] text-[10px] tabular-nums whitespace-nowrap">
                              <Users className="w-3 h-3 shrink-0" />
                              {club.activeMembers} active members
                            </p>
                          </div>
                        </div>

                        {matchedMember && (
                          <p className="px-1 pb-2 text-[10px] text-[#3157a4] font-medium truncate">
                            Member match: {matchedMember.name} · {matchedMember.domain}
                          </p>
                        )}

                        <button
                          type="button"
                          onClick={() => setSelectedClub(club)}
                          className="w-full min-h-[32px] inline-flex items-center justify-center gap-1.5 px-3 rounded-[7px] border border-[#e1e6ee] bg-white text-[#14264d] text-[10.5px] font-bold hover:border-[#9aaaca] hover:bg-[#f8faff] transition-colors"
                        >
                          More info
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* UPCOMING EVENTS */}
          {filteredEvents.length > 0 && (
            <section className="mb-8 scroll-mt-5" id="events">
              <div className="flex items-center justify-between gap-3 mb-3.5">
                <div>
                  <h2 className="text-[#1c2a46] text-[16px] font-bold tracking-tight">
                    Upcoming Events
                  </h2>
                  <p className="mt-0.5 text-[#7d8799] text-[11px]">
                    Don&apos;t miss what&apos;s happening around campus.
                  </p>
                </div>

                <a
                  href="#calendar"
                  onClick={(e) => {
                    e.preventDefault();
                    const cal = document.getElementById('calendar');
                    if (cal && cal.offsetParent !== null) {
                      cal.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      showToast('Calendar is visible on wider desktop screens.');
                    }
                  }}
                  className="inline-flex items-center gap-1 text-[#506a9c] text-[11px] font-bold hover:underline whitespace-nowrap shrink-0"
                >
                  Open calendar
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                {filteredEvents.map((ev) => {
                  const isAdded = addedEventIds.includes(ev.id);
                  return (
                    <article
                      key={ev.id}
                      className="min-w-0 flex items-center gap-3 p-2.5 border border-[#e9edf3] rounded-[11px] bg-white shadow-[0_5px_18px_rgba(25,42,75,0.05)]"
                    >
                      <EventThumbArt variant={ev.variant} title={ev.title} />

                      <div className="min-w-0 flex-1">
                        <span className="text-[#5c729c] text-[9.5px] font-extrabold tracking-wider">
                          {ev.category}
                        </span>
                        <h3 className="mt-0.5 mb-1.5 text-[#26334d] text-xs font-bold leading-snug truncate">
                          {ev.title}
                        </h3>
                        <p className="flex items-center gap-1 text-[#7d8799] text-[10px] whitespace-nowrap">
                          <Calendar className="w-3 h-3 shrink-0" />
                          {ev.date}
                        </p>
                        <p className="flex items-center gap-1 mt-0.5 text-[#7d8799] text-[10px] whitespace-nowrap">
                          <Clock className="w-3 h-3 shrink-0" />
                          {ev.time}
                        </p>
                        <p className="flex items-center gap-1 mt-0.5 text-[#7d8799] text-[10px] whitespace-nowrap truncate">
                          <MapPin className="w-3 h-3 shrink-0" />
                          {ev.location}
                        </p>
                      </div>

                      <div className="grid gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => setSelectedEvent(ev)}
                          className="min-h-[30px] px-2.5 rounded-[7px] border border-[#e1e6ee] bg-white text-[#14264d] text-[10px] font-bold hover:border-[#9aaaca] hover:bg-[#f8faff] whitespace-nowrap"
                        >
                          More info
                        </button>
                        <button
                          type="button"
                          disabled={isAdded}
                          onClick={() => handleAddEventToCalendar(ev)}
                          className="min-h-[30px] px-2.5 rounded-[7px] bg-[#14264d] text-white text-[10px] font-bold hover:bg-[#233d70] disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
                        >
                          {isAdded ? 'Added ✓' : 'Add to calendar'}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* CAMPUS NEWS */}
          {filteredNews.length > 0 && (
            <section className="mb-8 scroll-mt-5" id="announcements">
              <div className="flex items-center justify-between gap-3 mb-3.5">
                <div>
                  <h2 className="text-[#1c2a46] text-[16px] font-bold tracking-tight">
                    Campus News
                  </h2>
                  <p className="mt-0.5 text-[#7d8799] text-[11px]">
                    Updates from the communities you follow.
                  </p>
                </div>

                <a
                  href="#announcements"
                  onClick={(e) => {
                    e.preventDefault();
                    showToast('Showing latest campus announcements.');
                  }}
                  className="inline-flex items-center gap-1 text-[#506a9c] text-[11px] font-bold hover:underline whitespace-nowrap shrink-0"
                >
                  All announcements
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                {filteredNews.map((item) => {
                  const liked = likedNewsIds.includes(item.id);
                  return (
                    <article
                      key={item.id}
                      className="flex gap-2.5 min-w-0 p-2.5 border border-[#e9edf3] rounded-[10px] bg-white shadow-[0_5px_18px_rgba(25,42,75,0.05)]"
                    >
                      <NewsThumbArt variant={item.variant} />

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2 text-[10px]">
                          <strong className="text-[#26334d] font-bold truncate">
                            {item.author}
                          </strong>
                          <span className="text-[#8f99aa] whitespace-nowrap">
                            {item.timeAgo}
                          </span>
                        </div>

                        <h3 className="mt-1 mb-1 text-[#293650] text-[11px] font-bold leading-snug">
                          {item.title}
                        </h3>

                        <p className="text-[#7d8799] text-[10px] leading-relaxed line-clamp-3">
                          {item.summary}
                        </p>

                        <div className="flex gap-1.5 mt-2">
                          <button
                            type="button"
                            onClick={() => handleToggleLike(item.id)}
                            aria-label="Like announcement"
                            className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[10px] transition-colors ${
                              liked
                                ? 'text-[#e15e70] bg-[#fff0f2]'
                                : 'text-[#727e92] bg-[#f4f6fa] hover:bg-[#eaeff7]'
                            }`}
                          >
                            <Heart className={`w-3 h-3 ${liked ? 'fill-current' : ''}`} />
                            {liked ? '1' : ''}
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              showToast(
                                `${item.comments} comments on "${item.title}".`
                              )
                            }
                            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#f4f6fa] text-[#727e92] text-[10px] tabular-nums hover:bg-[#eaeff7]"
                          >
                            <MessageCircle className="w-3 h-3" />
                            {item.comments}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* MY APPLICATIONS */}
          {filteredApps.length > 0 && (
            <section className="mb-8 scroll-mt-5" id="applications">
              <div className="flex items-center justify-between gap-3 mb-3.5">
                <div>
                  <h2 className="text-[#1c2a46] text-[16px] font-bold tracking-tight">
                    My Applications
                  </h2>
                  <p className="mt-0.5 text-[#7d8799] text-[11px]">
                    Pick up where you left off.
                  </p>
                </div>

                <a
                  href="#applications"
                  onClick={(e) => {
                    e.preventDefault();
                    showToast('Viewing your club applications.');
                  }}
                  className="inline-flex items-center gap-1 text-[#506a9c] text-[11px] font-bold hover:underline whitespace-nowrap shrink-0"
                >
                  View applications
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {filteredApps.map((app) => (
                  <article
                    key={app.id}
                    className="p-3.5 border border-[#e9edf3] rounded-[10px] bg-white shadow-[0_5px_18px_rgba(25,42,75,0.05)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="w-8 h-8 grid place-items-center rounded-lg bg-[#f0f3fa] text-[#3157a4]">
                        {app.icon === 'science' && <FlaskConical className="w-4 h-4" />}
                        {app.icon === 'code' && <Code2 className="w-4 h-4" />}
                        {app.icon === 'literary' && <Mic className="w-4 h-4" />}
                      </span>
                      <span className="text-[#a16c2b] text-[10px] font-medium tabular-nums">
                        {app.daysLeft}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-[#26334d] text-xs font-bold">
                      {app.title}
                    </h3>
                    <p className="mt-0.5 text-[#7d8799] text-[10.5px]">{app.track}</p>

                    <div className="h-1 overflow-hidden my-3 rounded-full bg-[#edf0f5]">
                      <span
                        className="block h-full rounded-full bg-[#506b9f]"
                        style={{ width: `${app.progress}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2 text-[10px]">
                      <span
                        className={
                          app.submitted ? 'text-[#287f5f] font-semibold' : 'text-[#7d8799]'
                        }
                      >
                        {app.statusText}
                      </span>

                      <button
                        type="button"
                        disabled={app.submitted}
                        onClick={() =>
                          showToast(
                            `Your ${app.title} application is ready to continue.`
                          )
                        }
                        className={`min-h-[28px] px-3 rounded-md border text-[10px] font-bold whitespace-nowrap ${
                          app.submitted
                            ? 'border-[#e2e7ef] bg-[#f6f8fa] text-[#8b96a6] cursor-default'
                            : 'border-[#e2e7ef] bg-white text-[#14264d] hover:bg-[#f8faff]'
                        }`}
                      >
                        {app.submitted ? 'Submitted' : 'Continue'}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* FOOTER */}
          <footer className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-4 border-t border-[#e9edf3] text-[#8f99aa] text-[11px]">
            <span>© 2026 CampusConnect</span>
            <span className="inline-flex items-center gap-1.5">
              Made for a more connected campus
              <Heart className="w-3 h-3 text-[#d77883] fill-current" />
            </span>
          </footer>
            </>
          )}
        </main>

        {/* RIGHT PROFILE PANEL */}
        <RightPanel
          studentName={studentProfile.name}
          studentBranch={studentProfile.branch}
          studentYear={studentProfile.year}
          studentSemester={studentProfile.semester}
          studentBio={studentProfile.bio}
          selectedInterests={selectedInterests}
          interestOptions={INTEREST_OPTIONS}
          addedEventDates={addedEventDates}
          onEditProfile={() => setProfileModalOpen(true)}
          onToggleInterest={handleToggleInterest}
          onEditInterestsHint={() =>
            showToast('Select or deselect your interests below.')
          }
          onSelectDate={(msg) => showToast(msg)}
          onOpenAssistant={() =>
            showToast('Campus AI Assistant will be connected in the next phase.')
          }
          onMoreProfile={() => setProfileModalOpen(true)}
        />
      </div>

      {/* MODALS */}
      <ClubModal club={selectedClub} onClose={() => setSelectedClub(null)} />

      <EventModal
        event={selectedEvent}
        isAdded={selectedEvent ? addedEventIds.includes(selectedEvent.id) : false}
        onAddCalendar={handleAddEventToCalendar}
        onClose={() => setSelectedEvent(null)}
      />

      <ProfileModal
        isOpen={profileModalOpen}
        name={studentProfile.name}
        branch={studentProfile.branch}
        year={studentProfile.year}
        semester={studentProfile.semester}
        bio={studentProfile.bio}
        onSave={(updated) => {
          handleSaveProfile(updated);
          setProfileModalOpen(false);
        }}
        onClose={() => setProfileModalOpen(false)}
      />

      {/* TOAST NOTIFICATION */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed right-6 bottom-6 z-50 max-w-[340px] px-4 py-3 rounded-[9px] text-white bg-[#0d1d3d] shadow-[0_8px_25px_rgba(13,29,61,0.25)] text-xs font-medium transition-all duration-200 pointer-events-none ${
          toastMessage
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-2.5'
        }`}
      >
        {toastMessage}
      </div>
    </div>
  );
}
