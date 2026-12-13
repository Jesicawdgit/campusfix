import { AppView, Persona } from '../types/campusfix';

interface PortalHeaderProps {
  persona: Persona;
  view: AppView;
  onSwitchRole: () => void;
  onSignOut: () => void;
}

export function PortalHeader({
  persona,
  view,
  onSwitchRole,
  onSignOut,
}: PortalHeaderProps) {
  return (
    <header className="bg-light-surface-container-lowest border-b border-light-outline-variant px-6 py-4 flex items-center justify-between gap-6">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="w-9 h-9 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            handyman
          </span>
        </div>
        <div className="min-w-0">
          <span className="font-headline text-[18px] font-semibold text-light-primary block leading-tight whitespace-nowrap">
            CampusFix
          </span>
          <span className="font-body text-[12px] text-light-on-surface-variant block leading-tight truncate">
            {persona.portalSubtitle}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        {view === 'dashboard' && (
          <span className="hidden sm:inline-block font-body text-[13px] text-light-on-surface-variant whitespace-nowrap mr-1">
            {persona.name} · <span className="font-mono text-[12px] text-light-primary">{persona.id}</span>
          </span>
        )}
        <button
          type="button"
          onClick={onSwitchRole}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-[12px] font-semibold text-light-primary hover:bg-light-surface-container-low transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            swap_horiz
          </span>
          <span>Switch Role</span>
        </button>

        {view === 'dashboard' && (
          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-[12px] font-semibold text-light-on-surface hover:bg-light-surface-container-low transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              logout
            </span>
            <span>Sign Out</span>
          </button>
        )}
      </div>
    </header>
  );
}
