import { useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Ellipsis,
  Sparkles,
  UserRoundPen,
} from 'lucide-react';
import { CALENDAR_MARKERS } from '../data/campusData';
import { StudentAvatar } from './ClubArt';

interface RightPanelProps {
  studentName: string;
  studentBranch: string;
  studentYear: string;
  studentSemester: string;
  studentBio: string;
  selectedInterests: string[];
  interestOptions: string[];
  addedEventDates: string[];
  onEditProfile: () => void;
  onToggleInterest: (interest: string) => void;
  onEditInterestsHint: () => void;
  onSelectDate: (message: string) => void;
  onOpenAssistant: () => void;
  onMoreProfile: () => void;
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export function RightPanel({
  studentName,
  studentBranch,
  studentYear,
  studentSemester,
  studentBio,
  selectedInterests,
  interestOptions,
  addedEventDates,
  onEditProfile,
  onToggleInterest,
  onEditInterestsHint,
  onSelectDate,
  onOpenAssistant,
  onMoreProfile,
}: RightPanelProps) {
  const [displayedMonth, setDisplayedMonth] = useState(() => new Date(2026, 11, 1));
  const today = new Date(2026, 11, 11);

  const year = displayedMonth.getFullYear();
  const month = displayedMonth.getMonth();

  const monthLabel = displayedMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const handlePrevMonth = () => setDisplayedMonth(new Date(year, month - 1, 1));
  const handleNextMonth = () => setDisplayedMonth(new Date(year, month + 1, 1));

  return (
    <aside className="hidden xl:block w-[290px] shrink-0 px-4 py-6 border-l border-[#e9edf3] bg-[#fcfcfe]">
      {/* Profile card */}
      <div className="relative px-2 pt-2 pb-5 text-center border-b border-[#e9edf3]">
        <button
          type="button"
          onClick={onMoreProfile}
          className="absolute top-0 right-0 p-1 rounded-md text-[#8e99aa] hover:bg-[#edf1f8]"
          aria-label="Profile options"
        >
          <Ellipsis className="w-4 h-4" />
        </button>

        <div className="flex justify-center mt-1 mb-2.5">
          <StudentAvatar name={studentName} size="lg" />
        </div>

        <h2 className="text-[14px] font-bold text-[#26334d]">{studentName}</h2>
        <p className="mt-1 text-[#5c729c] text-[10.5px] font-semibold">
          {studentYear} · {studentSemester}
        </p>
        <p className="mt-0.5 text-[#7d8799] text-[10px] leading-snug">
          {studentBranch}
        </p>
        <p className="max-w-[215px] mx-auto mt-2.5 mb-3.5 text-[#7d8799] text-[10px] leading-relaxed">
          {studentBio}
        </p>

        <button
          type="button"
          onClick={onEditProfile}
          className="w-full min-h-[34px] inline-flex items-center justify-center gap-1.5 px-3 rounded-[7px] text-white text-[11px] font-bold bg-[#14264d] hover:bg-[#233d70] transition-colors shadow-[0_3px_7px_rgba(20,38,77,0.12)] whitespace-nowrap"
        >
          <UserRoundPen className="w-3.5 h-3.5" />
          Edit profile
        </button>
      </div>

      {/* Calendar */}
      <section className="py-5 px-0.5 border-b border-[#e9edf3]" id="calendar">
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <h3 className="text-[12.5px] font-bold text-[#26334d]">{monthLabel}</h3>
          <div className="flex gap-1">
            <button
              type="button"
              onClick={handlePrevMonth}
              className="w-6 h-6 grid place-items-center border border-[#e9edf3] rounded-md text-[#77849a] bg-white hover:bg-[#f1f4fa]"
              aria-label="Previous month"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleNextMonth}
              className="w-6 h-6 grid place-items-center border border-[#e9edf3] rounded-md text-[#77849a] bg-white hover:bg-[#f1f4fa]"
              aria-label="Next month"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-y-1 gap-x-0.5 text-center tabular-nums">
          {WEEKDAYS.map((day) => (
            <span key={day} className="pb-1 text-[#8f99aa] text-[9px] font-semibold">
              {day}
            </span>
          ))}

          {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
            <span key={`blank-${idx}`} />
          ))}

          {Array.from({ length: daysInMonth }).map((_, idx) => {
            const day = idx + 1;
            const date = new Date(year, month, day);
            const key = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const isToday =
              year === today.getFullYear() &&
              month === today.getMonth() &&
              day === today.getDate();
            const marker = CALENDAR_MARKERS[key];
            const isAddedEvent = addedEventDates.includes(key);
            const hasEvent = Boolean(marker) || isAddedEvent;

            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  const formatted = date.toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  });
                  if (marker) {
                    onSelectDate(`${formatted}: ${marker.label}`);
                  } else if (isAddedEvent) {
                    onSelectDate(`${formatted}: Saved campus event`);
                  } else {
                    onSelectDate(`${formatted} selected.`);
                  }
                }}
                aria-label={date.toDateString()}
                className={`relative aspect-square grid place-items-center rounded-md text-[10px] font-medium transition-colors ${
                  isToday
                    ? 'text-white bg-[#14264d] font-bold'
                    : 'text-[#5a677e] hover:bg-[#edf1f8]'
                }`}
              >
                {day}
                {hasEvent && (
                  <span
                    className={`absolute bottom-[3px] w-1 h-1 rounded-full ${
                      isToday
                        ? 'bg-white'
                        : marker?.type === 'deadline'
                        ? 'bg-[#e47778]'
                        : 'bg-[#3157a4]'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex gap-4 mt-3 text-[#7d8799] text-[9.5px]">
          <span className="flex items-center gap-1.5">
            <i className="w-1.5 h-1.5 rounded-full bg-[#14264d] inline-block" />
            Events
          </span>
          <span className="flex items-center gap-1.5">
            <i className="w-1.5 h-1.5 rounded-full bg-[#e47778] inline-block" />
            Deadlines
          </span>
        </div>
      </section>

      {/* Interests */}
      <section className="py-5 px-0.5 border-b border-[#e9edf3]">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h3 className="text-[12.5px] font-bold text-[#26334d]">My Interests</h3>
          <button
            type="button"
            onClick={onEditInterestsHint}
            className="text-[#536e9e] text-[10px] font-bold hover:underline"
          >
            Edit
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {interestOptions.map((interest) => {
            const selected = selectedInterests.includes(interest);
            return (
              <button
                key={interest}
                type="button"
                onClick={() => onToggleInterest(interest)}
                className={`px-2.5 py-1.5 rounded-[7px] border text-[10px] transition-colors whitespace-nowrap ${
                  selected
                    ? 'border-[#c5d4ee] text-[#14264d] bg-[#edf2fb] font-bold'
                    : 'border-[#e7ebf2] text-[#6a778d] bg-white hover:border-[#cfd8e7]'
                }`}
              >
                {interest}
              </button>
            );
          })}
        </div>
      </section>

      {/* Campus AI Assistant */}
      <div className="flex items-center gap-2.5 mt-4 p-3 border border-[#e5eaf3] rounded-[10px] bg-white">
        <div className="w-8 h-8 shrink-0 grid place-items-center rounded-lg text-[#526ca0] bg-[#edf2fb]">
          <Sparkles className="w-4 h-4" />
        </div>
        <div className="min-w-0 flex-1">
          <strong className="block text-[10.5px] font-bold text-[#26334d]">
            Campus AI Assistant
          </strong>
          <p className="mt-0.5 text-[#8a94a6] text-[9.5px] leading-snug">
            Have a question about campus life?
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenAssistant}
          className="w-7 h-7 shrink-0 grid place-items-center rounded-md text-white bg-[#14264d] hover:bg-[#233d70] transition-colors"
          aria-label="Open Campus AI Assistant"
        >
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
}
