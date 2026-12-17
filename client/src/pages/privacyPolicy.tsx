import '../styles/landingpage.css';

export default function PrivacyPolicy() {
  return (
    <div className="lp-root">
      <section className="lp-section" id="about">
        <p className="lp-eyebrow">Updated December 17, 2026</p>
        <h1>Privacy Policy</h1>

        <h2>Data Collection &amp; Use</h2>
        <p>
          If you contact me, I only use your name, email, and message to reply.
          My hosting provider logs basic technical data (like IP address and browser type)
          for security. I do not use tracking cookies, sell data, or share info with third parties.
        </p>

        <h2>External Links</h2>
        <p>
          This site links to external websites (like GitHub and LinkedIn) that have
          their own privacy policies.
        </p>

        <h2>Your Rights &amp; Contact</h2>
        <p>
          Email me anytime to view or delete any information you’ve sent:
        </p>
        <div className="lp-contact">
          <a href="mailto:eric.stout15@gmail.com">eric.stout15@gmail.com</a>
        </div>
      </section>

      <footer className="lp-footer">
        <p>© 2026 Eric Stout</p>
      </footer>
    </div>
  );
}
