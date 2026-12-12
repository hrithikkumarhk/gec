import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { ClubItem } from '../data/campusData';

interface ClubModalProps {
  club: ClubItem | null;
  onClose: () => void;
}

export function ClubModal({ club, onClose }: ClubModalProps) {
  useEffect(() => {
    if (!club) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [club, onClose]);

  if (!club) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-[#0d1d3d]/60 backdrop-blur-[5px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalClubName"
    >
      <div className="w-full max-w-[640px] max-h-[85vh] overflow-y-auto p-6 sm:p-7 bg-white rounded-2xl shadow-2xl">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#e9edf3]">
          <div>
            <span className="text-[#6079a7] text-[10px] font-extrabold tracking-[0.1em]">
              CAMPUSCONNECT COMMUNITY
            </span>
            <h2 id="modalClubName" className="mt-2 text-[#14264d] text-2xl font-extrabold">
              {club.name}
            </h2>
            <p className="mt-1 text-[#7d8799] text-xs">
              {club.subtitle} — Meet the people behind this club.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 shrink-0 grid place-items-center rounded-lg bg-[#f0f3f8] text-[#536078] hover:bg-[#e4e9f2] transition-colors"
            aria-label="Close member directory"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex gap-3 my-5">
          <div className="flex-1 flex flex-col gap-1 p-4 border border-[#e9edf3] rounded-[10px] bg-[#f8faff]">
            <strong className="text-[#14264d] text-lg font-extrabold tabular-nums">
              {club.members.length}
            </strong>
            <span className="text-[#7d8799] text-[11px]">Featured Leads</span>
          </div>
          <div className="flex-1 flex flex-col gap-1 p-4 border border-[#e9edf3] rounded-[10px] bg-[#f8faff]">
            <strong className="text-[#14264d] text-lg font-extrabold tabular-nums">
              {club.activeMembers}
            </strong>
            <span className="text-[#7d8799] text-[11px]">Active Members</span>
          </div>
        </div>

        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[#26334d] text-sm font-bold">Club Members</h3>
          <span className="text-[#8a94a6] text-[11px]">Member Information</span>
        </div>

        <div className="grid gap-2.5">
          {club.members.map((member) => {
            const initials = member.name
              .split(' ')
              .map((w) => w[0])
              .slice(0, 2)
              .join('')
              .toUpperCase();

            return (
              <div
                key={member.name}
                className="flex items-center gap-3.5 p-3.5 border border-[#e9edf3] rounded-[10px] hover:bg-[#f8faff] hover:border-[#cbd7eb] transition-colors"
              >
                <div className="w-11 h-11 shrink-0 grid place-items-center rounded-full bg-[#eaf0fa] text-[#14264d] font-extrabold text-[13px]">
                  {initials}
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="text-[#26334d] text-[13px] font-bold truncate">
                    {member.name}
                  </h4>
                  <p className="mt-0.5 text-[#7d8799] text-[11px]">
                    Branch: {member.branch}
                  </p>
                </div>

                <span className="px-2.5 py-1.5 rounded-[7px] bg-[#edf2fb] text-[#3157a4] text-[10px] font-bold text-center whitespace-nowrap shrink-0">
                  {member.domain}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-5 pt-4 border-t border-[#edf0f5] text-[#8a94a6] text-[11px]">
          GECP Clubs · CampusConnect
        </div>
      </div>
    </div>
  );
}
