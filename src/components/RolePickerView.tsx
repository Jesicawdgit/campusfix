import { PERSONAS } from '../data/store';
import { UserRole } from '../types/campusfix';

interface RolePickerViewProps {
  currentRole: UserRole;
  onSelectRole: (role: UserRole) => void;
  onCancel: () => void;
}

const ROLE_ORDER: UserRole[] = ['student', 'staff', 'admin'];

const ROLE_CARD_LABELS: Record<UserRole, string> = {
  student: 'Login as Student (Aarav)',
  staff: 'Login as Maintenance Staff (Ramesh)',
  admin: 'Login as Administrator (Priya)',
};

export function RolePickerView({
  currentRole,
  onSelectRole,
  onCancel,
}: RolePickerViewProps) {
  return (
    <section
      aria-labelledby="role-picker-heading"
      className="w-full max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-3"
    >
      <div className="flex items-center justify-between pb-2 border-b border-light-outline-variant">
        <h1
          id="role-picker-heading"
          className="font-headline text-[20px] leading-[28px] text-light-on-surface"
        >
          Select Role to Sign In
        </h1>
        <button
          type="button"
          onClick={onCancel}
          className="font-label text-[12px] font-semibold text-light-primary hover:underline whitespace-nowrap cursor-pointer"
        >
          Back
        </button>
      </div>

      <div className="flex flex-col gap-2.5">
        {ROLE_ORDER.map((roleKey) => {
          const item = PERSONAS[roleKey];
          const isCurrent = roleKey === currentRole;
          return (
            <button
              key={roleKey}
              type="button"
              onClick={() => onSelectRole(roleKey)}
              className={`w-full text-left bg-light-surface rounded-md p-4 flex items-center justify-between gap-3 border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                isCurrent
                  ? 'border-light-primary bg-light-primary-container/40'
                  : 'border-light-outline-variant hover:border-light-primary'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    {item.icon}
                  </span>
                </div>
                <div className="min-w-0">
                  <span className="font-title text-[15px] font-semibold text-light-on-surface block truncate">
                    {ROLE_CARD_LABELS[roleKey]}
                  </span>
                  <span className="font-body text-[12px] text-light-on-surface-variant block truncate">
                    <span className="font-mono">{item.id}</span> · {item.department}
                  </span>
                </div>
              </div>
              <span
                className="material-symbols-outlined text-light-primary shrink-0"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
