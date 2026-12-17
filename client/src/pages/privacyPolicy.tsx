import '../styles/landingpage.css';

export default function PrivacyPolicy() {
  return (
    <div className="lp-root">
      <nav className="lp-nav">
        <a href="/" className="lp-logo" style={{ textDecoration: 'none' }}>
          Eric Stout
        </a>
        <div className="lp-nav-links">
          <a href="/">← Back</a>
        </div>
      </nav>

      <header className="lp-hero">
        <p className="lp-eyebrow">Updated December 17, 2026</p>
        <h1>Privacy Policy</h1>
      </header>

      <section className="lp-section" style={{ maxWidth: '68ch', margin: '0 auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div>
            <h2>Data Collection &amp; Use</h2>
            <p style={{ color: 'var(--text-muted)' }}>
              If you contact me, I only use your name, email, and message to reply.
              My hosting provider logs basic technical data (like IP address and browser type)
              for security. I do not use tracking cookies, sell data, or share info with third parties.
            </p>
          </div>

          <div>
            <h2>External Links</h2>
            <p style={{ color: 'var(--text-muted)' }}>
              This site links to external websites (like GitHub and LinkedIn) that have
              their own privacy policies.
            </p>
          </div>

          <div>
            <h2>Your Rights &amp; Contact</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
              Email me anytime to view or delete any information you’ve sent:
            </p>
            <div className="lp-contact">
              <a href="mailto:eric.stout15@gmail.com">eric.stout15@gmail.com</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="lp-footer">
        <p>© 2026 Eric Stout</p>
      </footer>
    </div>
  );
}
