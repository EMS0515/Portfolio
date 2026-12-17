import React from 'react';
import '../styles/landingpage.css';

export default function PrivacyPolicy() {
  return (
    <div className="lp-root">
      {/* Top Navigation */}
      <nav className="lp-nav">
        <a href="/" className="lp-logo" style={{ textDecoration: 'none' }}>
          [Your Name / Logo]
        </a>
        <div className="lp-nav-links">
          <a href="/">← Back to Portfolio</a>
        </div>
      </nav>

      {/* Header */}
      <header className="lp-hero">
        <p className="lp-eyebrow">Last Updated: December 17, 2026</p>
        <h1>Privacy Policy</h1>
        <p className="lp-role">
          This Privacy Policy describes how your information is handled when you
          visit this website.
        </p>
      </header>

      {/* Section 1 */}
      <section className="lp-section">
        <h2>1. Information We Collect</h2>
        <div className="lp-projects">
          <div className="lp-card">
            <h3>Voluntary Information</h3>
            <p>
              If you use a contact form or email link on this site, we collect
              your name, email address, and any message you choose to send.
            </p>
          </div>
          <div className="lp-card">
            <h3>Automatic Information</h3>
            <p>
              Like most websites, our hosting provider may automatically collect
              basic technical logs (such as your IP address, browser type, and
              pages visited) to keep the site secure and running properly. We do
              not use invasive tracking cookies or sell your data.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2 (Alternating Surface Background) */}
      <section className="lp-section lp-alt">
        <div>
          <h2>2. How We Use Your Information</h2>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
            We use the information you provide strictly to respond to your
            inquiries and communicate with you about potential work or projects.
            We do not share, sell, or rent your personal information to third
            parties.
          </p>
        </div>
      </section>

      {/* Section 3 */}
      <section className="lp-section">
        <h2>3. Third-Party Links</h2>
        <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
          This portfolio may contain links to external sites (such as LinkedIn,
          GitHub, or client websites). We are not responsible for the privacy
          practices of those external sites.
        </p>
      </section>

      {/* Section 4 (Contact styling) */}
      <section className="lp-section" id="contact">
        <h2>4. Your Rights &amp; Contact</h2>
        <p>
          You can ask to see, update, or delete any personal information you
          have sent us at any time. To make a request or ask questions about
          this policy, please contact:
        </p>
        <div className="lp-contact">
          <span>Eric Stout</span>
          <a href="mailto:[Your Email Address]">eric.stout15@gmail.com</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="lp-footer">
        <p>© 2026 [Your Name]. All rights reserved.</p>
      </footer>
    </div>
  );
}
