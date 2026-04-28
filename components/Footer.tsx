import Link from 'next/link';

const footerLinks: [string, string][] = [
  ['/',      'Home' ],
  ['/blog',  'Blog' ],
  ['/about', 'About'],
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">

          {/* Brand */}
          <div>
            <p className="footer-brand-name">
              <span className="nav-logo-bracket">{'{ '}</span>
              devlog
              <span className="nav-logo-bracket">{' }'}</span>
            </p>
            <p className="footer-brand-tagline">
              Thoughts on tech, startups & building things.
            </p>
          </div>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <ul className="footer-nav-list">
              {footerLinks.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="footer-link">{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Copyright */}
          <p className="footer-copyright">
            © {year} DevLog. All rights reserved.
          </p>

        </div>
      </div>
    </footer>
  );
}