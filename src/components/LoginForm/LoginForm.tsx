import { type FormEvent, useEffect, useRef, useState } from 'react';
import { authService, type AuthSession } from '../../services/authService';
import {
  type LoginValidationErrors,
  validateEmail,
  validateLoginForm,
  validatePassword,
} from '../../utils/validation';
import { FormField } from '../FormField/FormField';
import { PasswordVisibilityToggle } from '../PasswordVisibilityToggle/PasswordVisibilityToggle';
import './LoginForm.css';

type PlaceholderDialogType = 'forgot-password' | 'create-account' | null;

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [touched, setTouched] = useState<{ email: boolean; password: boolean }>({
    email: false,
    password: false,
  });
  const [fieldErrors, setFieldErrors] = useState<LoginValidationErrors>({});
  const [authError, setAuthError] = useState<string | null>(null);
  const [authenticatedSession, setAuthenticatedSession] = useState<AuthSession | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeDialog, setActiveDialog] = useState<PlaceholderDialogType>(null);

  const dialogCloseRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!activeDialog) return;

    dialogCloseRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveDialog(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDialog]);

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (authError) setAuthError(null);
    if (touched.email || fieldErrors.email) {
      setFieldErrors((prev) => ({
        ...prev,
        email: validateEmail(value),
      }));
    }
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    if (authError) setAuthError(null);
    if (touched.password || fieldErrors.password) {
      setFieldErrors((prev) => ({
        ...prev,
        password: validatePassword(value),
      }));
    }
  };

  const handleEmailBlur = () => {
    setTouched((prev) => ({ ...prev, email: true }));
    setFieldErrors((prev) => ({
      ...prev,
      email: validateEmail(email),
    }));
  };

  const handlePasswordBlur = () => {
    setTouched((prev) => ({ ...prev, password: true }));
    setFieldErrors((prev) => ({
      ...prev,
      password: validatePassword(password),
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setTouched({ email: true, password: true });
    setAuthError(null);

    const errors = validateLoginForm(email, password);
    setFieldErrors(errors);

    if (errors.email) {
      document.getElementById('vanta-email')?.focus();
      return;
    }
    if (errors.password) {
      document.getElementById('vanta-password')?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await authService.signIn({
        email: email.trim(),
        password,
      });

      if (!result.success) {
        setAuthError(
          result.errorMessage || 'Sign-in could not be completed. Please try again.'
        );
        return;
      }

      if (result.redirectUrl) {
        window.location.assign(result.redirectUrl);
        return;
      }

      if (result.session) {
        setAuthenticatedSession(result.session);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="login-form-container">
      <header className="login-form-header">
        <h1 className="login-form-header__title">Welcome Back</h1>
        <p className="login-form-header__subtitle">
          Sign in to continue your sensory performance journey.
        </p>
      </header>

      {authError && (
        <div className="login-banner login-banner--error" role="alert">
          <span className="login-banner__indicator" aria-hidden="true">!</span>
          <div className="login-banner__body">
            <strong className="login-banner__title">Sign-In Unavailable</strong>
            <p className="login-banner__text">{authError}</p>
          </div>
        </div>
      )}

      {authenticatedSession && (
        <div className="login-banner login-banner--success" role="status">
          <span className="login-banner__indicator" aria-hidden="true">✓</span>
          <div className="login-banner__body">
            <strong className="login-banner__title">Session Authenticated</strong>
            <p className="login-banner__text">
              Signed in as {authenticatedSession.email}.
            </p>
          </div>
        </div>
      )}

      <form className="login-form" onSubmit={handleSubmit} noValidate>
        <div className="login-form__fields">
          <FormField
            id="vanta-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            label="Email Address"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => handleEmailChange(e.target.value)}
            onBlur={handleEmailBlur}
            error={fieldErrors.email}
            disabled={isSubmitting}
            required
          />

          <FormField
            id="vanta-password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            label="Password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => handlePasswordChange(e.target.value)}
            onBlur={handlePasswordBlur}
            error={fieldErrors.password}
            disabled={isSubmitting}
            required
            endAdornment={
              <PasswordVisibilityToggle
                visible={showPassword}
                onToggle={() => setShowPassword((prev) => !prev)}
                disabled={isSubmitting}
              />
            }
          />
        </div>

        <div className="login-form__utility-row">
          <button
            type="button"
            className="login-text-action"
            onClick={() => setActiveDialog('forgot-password')}
            disabled={isSubmitting}
          >
            Forgot Password?
          </button>
        </div>

        <button
          type="submit"
          className={`login-submit-button ${isSubmitting ? 'login-submit-button--loading' : ''}`}
          disabled={isSubmitting}
          aria-busy={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <span className="login-submit-button__spinner" aria-hidden="true" />
              <span>Signing In...</span>
            </>
          ) : (
            <span>Sign In</span>
          )}
        </button>
      </form>

      <div className="login-divider" role="separator" aria-hidden="true">
        <span className="login-divider__line" />
        <span className="login-divider__label">OR</span>
        <span className="login-divider__line" />
      </div>

      <div className="login-signup-row">
        <span className="login-signup-row__prompt">New user?</span>
        <button
          type="button"
          className="login-signup-row__action"
          onClick={() => setActiveDialog('create-account')}
          disabled={isSubmitting}
        >
          Create an Account
        </button>
      </div>

      {activeDialog && (
        <div
          className="login-modal-backdrop"
          role="presentation"
          onClick={() => setActiveDialog(null)}
        >
          <div
            className="login-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="vanta-dialog-title"
            aria-describedby="vanta-dialog-desc"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="login-modal__badge">
              <span className="login-modal__badge-dot" aria-hidden="true" />
              <span>
                {activeDialog === 'forgot-password'
                  ? 'Recovery Placeholder'
                  : 'Next Development Phase'}
              </span>
            </div>

            <h2 id="vanta-dialog-title" className="login-modal__title">
              {activeDialog === 'forgot-password'
                ? 'Password Recovery'
                : 'Create an Account'}
            </h2>

            <p id="vanta-dialog-desc" className="login-modal__description">
              {activeDialog === 'forgot-password'
                ? 'Password recovery is not connected in this build. No recovery email was sent. Once an authentication provider is configured, credential reset instructions will be routed through that provider.'
                : 'User registration will be developed in the next phase of VANTA. Only the Sign-In interface is active in this stage.'}
            </p>

            <button
              ref={dialogCloseRef}
              type="button"
              className="login-modal__close-btn"
              onClick={() => setActiveDialog(null)}
            >
              Return to Sign In
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
