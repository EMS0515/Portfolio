import '../styles/landingpage.css';

export default function PrivacyPolicy() {
  return (
    <div className="lp-root">
      <section className="lp-section" style={{ maxWidth: '58ch', margin: '0 auto', paddingTop: '2rem' }}>
        <header style={{ marginBottom: '1.75rem' }}>
          <p className="lp-eyebrow" style={{ fontSize: '0.8rem', marginBottom: '0.25rem' }}>
            Updated December 17, 2026
          </p>
          <h1 style={{ fontSize: '1.75rem', margin: 0 }}>Privacy Policy</h1>
        </header>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '0.95rem' }}>
          <div>
            <h2 style={{ fontSize: '1.1rem', marginBottom: '0.35rem' }}>Data Collection &amp; Use</h2>
            <p style={{ color: 'var(--text-muted)', margin: 0 }}>
              If you contact me, I only use your name, email, and message to reply.
              My hosting provider logs basic technical data (like IP address and browser type)
              for security. I do not use tracking cookies, sell data, or share info with third parties.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.1rem', marginBottom: '0.35rem' }}>External Links</h2>
            <p style={{ color: 'var(--text-muted)', margin: 0 }}>
              This site links to external websites (like GitHub and LinkedIn) that have
              their own privacy policies.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.1rem', marginBottom: '0.35rem' }}>Your Rights &amp; Contact</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
              Email me anytime to view or delete any information you’ve sent:
            </p>
            <div className="lp-contact" style={{ fontSize: '0.95rem' }}>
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
