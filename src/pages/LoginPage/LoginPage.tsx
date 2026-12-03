import { BrandLogo } from '../../components/BrandLogo/BrandLogo';
import { LoginForm } from '../../components/LoginForm/LoginForm';
import { PerceptionVisual } from '../../components/PerceptionVisual/PerceptionVisual';
import './LoginPage.css';

export function LoginPage() {
  return (
    <main className="login-page">
      {/* LEFT SECTION (58%) – Volcanic Black Branding & Sensory Context */}
      <section className="login-page__brand-panel" aria-label="VANTA Platform Overview">
        <PerceptionVisual />

        <div className="login-page__brand-top">
          <BrandLogo size="lg" tone="dark" />
        </div>

        <div className="login-page__brand-center">
          <div className="login-page__accent-rule" aria-hidden="true" />
          <h2 className="login-page__headline">
            <span className="login-page__headline-line">See Beyond.</span>
            <span className="login-page__headline-line login-page__headline-line--accent">
              Perform Better.
            </span>
          </h2>
          <p className="login-page__description">
            A sensory performance platform designed to assess, understand and
            improve human performance.
          </p>
        </div>

        <footer className="login-page__brand-footer" aria-label="Platform Pillars">
          <span>ASSESS</span>
          <span className="login-page__footer-dot" aria-hidden="true" />
          <span>ANALYSE</span>
          <span className="login-page__footer-dot" aria-hidden="true" />
          <span>IMPROVE</span>
        </footer>
      </section>

      {/* RIGHT SECTION (42%) – Pewter Mist Login Form */}
      <section className="login-page__form-panel" aria-label="Sign In">
        <LoginForm />
      </section>
    </main>
  );
}
