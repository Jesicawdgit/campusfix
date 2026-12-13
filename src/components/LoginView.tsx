import { FormEvent, useEffect, useState } from 'react';
import { Persona } from '../types/campusfix';

interface LoginViewProps {
  persona: Persona;
  onLoginSuccess: (enteredId: string) => void;
}

export function LoginView({ persona, onLoginSuccess }: LoginViewProps) {
  const [userId, setUserId] = useState(persona.id);
  const [password, setPassword] = useState(persona.defaultPassword);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setUserId(persona.id);
    setPassword(persona.defaultPassword);
    setShowPassword(false);
    setError(null);
  }, [persona]);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmedId = userId.trim();
    const trimmedPw = password.trim();

    if (!trimmedId || !trimmedPw) {
      setError(`Please enter both your ${persona.idLabel} and password.`);
      return;
    }

    if (
      trimmedId.toUpperCase() !== persona.id.toUpperCase() ||
      trimmedPw !== persona.defaultPassword
    ) {
      setError(
        `Invalid credentials. Use ${persona.id} and password ${persona.defaultPassword} for ${persona.name}.`
      );
      return;
    }

    setError(null);
    onLoginSuccess(trimmedId.toUpperCase());
  }

  return (
    <section
      aria-labelledby="login-heading"
      className="w-full max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-4"
    >
      <div className="flex items-center gap-3 pb-4 border-b border-light-outline-variant">
        <div className="w-11 h-11 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
            {persona.icon}
          </span>
        </div>
        <div>
          <h1
            id="login-heading"
            className="font-headline text-[20px] leading-[28px] text-light-on-surface"
          >
            {persona.loginTitle}
          </h1>
          <p className="font-body text-[14px] leading-[20px] text-light-on-surface-variant">
            {persona.loginSubtitle}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <label className="flex flex-col gap-1.5">
          <span className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-semibold text-light-on-surface">
            {persona.idLabel}
          </span>
          <input
            id="portal-user-id"
            type="text"
            value={userId}
            onChange={(e) => {
              setUserId(e.target.value);
              if (error) setError(null);
            }}
            placeholder={`Enter ${persona.idLabel}`}
            autoComplete="username"
            className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2.5 font-mono text-[13px] font-semibold text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-semibold text-light-on-surface">
            Password
          </span>
          <div className="relative flex items-center">
            <input
              id="portal-password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError(null);
              }}
              placeholder="Enter your password"
              autoComplete="current-password"
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-3 pr-10 py-2.5 text-[14px] leading-[20px] text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-2.5 p-1 text-light-on-surface-variant hover:text-light-on-surface cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {showPassword ? 'visibility_off' : 'visibility'}
              </span>
            </button>
          </div>
        </label>

        {error && (
          <div
            role="alert"
            className="rounded border border-light-error/30 bg-light-error-container px-3 py-2 text-[13px] text-light-on-error-container"
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          className="w-full py-2.5 px-4 rounded bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:opacity-90 transition-opacity duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          {persona.buttonLabel}
        </button>
      </form>
    </section>
  );
}
