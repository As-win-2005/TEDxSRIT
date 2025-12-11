function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <div className="brand">
            <span className="brand-mark">TEDx</span>
            <span className="brand-name">SRIT</span>
          </div>
          <p className="muted">
            Where thought meets action. Follow us for updates.
          </p>
          <div className="socials">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              FB
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              IG
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">
              X
            </a>
          </div>
        </div>
        <div className="footer-links">
          <div>
            <p className="muted">Explore</p>
            <a href="/about">About TEDx</a>
            <a href="/partners">Partners</a>
            <a href="/archive">Archive</a>
          </div>
          <div>
            <p className="muted">Get Involved</p>
            <a href="/speakers">Nominate a speaker</a>
            <a href="/contact">Contact</a>
            <a href="/tickets">Buy Tickets</a>
          </div>
        </div>
      </div>
      <p className="muted micro">© {new Date().getFullYear()} TEDx • Independently organized.</p>
    </footer>
  );
}

export default Footer;

