import { useEffect, useState } from 'react';
import { Calendar, Clock, MapPin, X } from 'lucide-react';
import type { EventItem } from '../data/campusData';

import { BRANCH_OPTIONS, SEMESTER_OPTIONS, YEAR_OPTIONS } from './LoginScreen';

interface ProfileModalProps {
  isOpen: boolean;
  name: string;
  branch: string;
  year: string;
  semester: string;
  bio: string;
  onSave: (data: {
    name: string;
    branch: string;
    year: string;
    semester: string;
    bio: string;
  }) => void;
  onClose: () => void;
}

export function ProfileModal({
  isOpen,
  name,
  branch,
  year,
  semester,
  bio,
  onSave,
  onClose,
}: ProfileModalProps) {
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

  useEffect(() => {
    if (isOpen) {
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
    }
  }, [isOpen, name, branch, year, semester, bio]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-[#0d1d3d]/60 backdrop-blur-[5px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="editProfileHeading"
    >
      <div className="w-full max-w-[460px] max-h-[90vh] overflow-y-auto p-6 bg-white rounded-2xl shadow-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-[#e9edf3]">
          <h2 id="editProfileHeading" className="text-lg font-extrabold text-[#14264d]">
            Edit Student Profile
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 grid place-items-center rounded-lg bg-[#f0f3f8] text-[#536078] hover:bg-[#e4e9f2]"
            aria-label="Close profile editor"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            const resolvedBranch =
              draftBranchChoice === 'Other'
                ? draftCustomBranch.trim() || branch
                : draftBranchChoice;
            onSave({
              name: draftName.trim() || name,
              branch: resolvedBranch,
              year: draftYear.trim() || year,
              semester: draftSemester.trim() || semester,
              bio: draftBio.trim() || bio,
            });
          }}
          className="grid gap-4 mt-4"
        >
          <label className="grid gap-1.5 text-xs font-semibold text-[#34415a]">
            Full Name
            <input
              type="text"
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              className="px-3 py-2 rounded-lg border border-[#dce2ec] text-sm text-[#17233d] focus:outline-none focus:border-[#3157a4]"
            />
          </label>

          <label className="grid gap-1.5 text-xs font-semibold text-[#34415a]">
            Branch Name
            <select
              value={draftBranchChoice}
              onChange={(e) => setDraftBranchChoice(e.target.value)}
              className="px-3 py-2 rounded-lg border border-[#dce2ec] bg-white text-sm text-[#17233d] focus:outline-none focus:border-[#3157a4]"
            >
              {BRANCH_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>

          {draftBranchChoice === 'Other' && (
            <label className="grid gap-1.5 text-xs font-semibold text-[#34415a]">
              Custom Branch Name
              <input
                type="text"
                value={draftCustomBranch}
                onChange={(e) => setDraftCustomBranch(e.target.value)}
                className="px-3 py-2 rounded-lg border border-[#dce2ec] text-sm text-[#17233d] focus:outline-none focus:border-[#3157a4]"
              />
            </label>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="grid gap-1.5 text-xs font-semibold text-[#34415a]">
              Year of College
              <select
                value={draftYear}
                onChange={(e) => setDraftYear(e.target.value)}
                className="px-3 py-2 rounded-lg border border-[#dce2ec] bg-white text-sm text-[#17233d] focus:outline-none focus:border-[#3157a4]"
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
                className="px-3 py-2 rounded-lg border border-[#dce2ec] bg-white text-sm text-[#17233d] focus:outline-none focus:border-[#3157a4]"
              >
                {SEMESTER_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="grid gap-1.5 text-xs font-semibold text-[#34415a]">
            Bio
            <textarea
              rows={3}
              value={draftBio}
              onChange={(e) => setDraftBio(e.target.value)}
              className="px-3 py-2 rounded-lg border border-[#dce2ec] text-sm text-[#17233d] focus:outline-none focus:border-[#3157a4] resize-none"
            />
          </label>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-[#dce2ec] text-xs font-bold text-[#536078] hover:bg-[#f8faff]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#14264d] text-white text-xs font-bold hover:bg-[#233d70]"
            >
              Save changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface EventModalProps {
  event: EventItem | null;
  isAdded: boolean;
  onAddCalendar: (event: EventItem) => void;
  onClose: () => void;
}

export function EventModal({ event, isAdded, onAddCalendar, onClose }: EventModalProps) {
  if (!event) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-[#0d1d3d]/60 backdrop-blur-[5px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="eventModalHeading"
    >
      <div className="w-full max-w-[460px] p-6 bg-white rounded-2xl shadow-2xl">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#e9edf3]">
          <div>
            <span className="text-[10px] font-extrabold tracking-wider text-[#6079a7]">
              {event.category} EVENT
            </span>
            <h2 id="eventModalHeading" className="mt-1 text-xl font-extrabold text-[#14264d]">
              {event.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 grid place-items-center rounded-lg bg-[#f0f3f8] text-[#536078] hover:bg-[#e4e9f2]"
            aria-label="Close event details"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-4 text-xs text-[#5d6a80] leading-relaxed">{event.description}</p>

        <div className="grid gap-2 mt-4 p-3.5 rounded-xl bg-[#f8faff] border border-[#e9edf3] text-xs text-[#26334d]">
          <div className="flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-[#3157a4]" />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-[#3157a4]" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-[#3157a4]" />
            <span>{event.location}</span>
          </div>
        </div>

        <div className="flex justify-end gap-2 mt-5">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-[#dce2ec] text-xs font-bold text-[#536078] hover:bg-[#f8faff]"
          >
            Close
          </button>
          <button
            type="button"
            disabled={isAdded}
            onClick={() => onAddCalendar(event)}
            className="px-4 py-2 rounded-lg bg-[#14264d] text-white text-xs font-bold hover:bg-[#233d70] disabled:opacity-60"
          >
            {isAdded ? 'Added to calendar' : 'Add to calendar'}
          </button>
        </div>
      </div>
    </div>
  );
}
