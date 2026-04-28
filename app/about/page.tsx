import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'About' };

const skills = [
  { label: 'Frontend',  value: 'React, Next.js, Tailwind CSS'       },
  { label: 'Backend',   value: 'Python, Django, Node.js, Express'   },
  { label: 'ML / CV',   value: 'YOLOv5, OpenCV, Explainable AI'     },
  { label: 'Data',      value: 'MongoDB, PostgreSQL, Firebase'       },
  { label: 'IoT',       value: 'Raspberry Pi, telematics hardware'   },
];

const ctaCards = [
  { label: 'Read the Blog', desc: 'Articles on tech & development', href: '/blog',                    primary: true  },
  { label: 'GitHub',        desc: "See what I'm building",          href: 'https://github.com/Satyajit70',       primary: false },
  { label: 'Email Me',      desc: "Let's have a conversation",      href: 'mailto:satyajits019@gmail.com', primary: false },
];

export default function AboutPage() {
  return (
    <div className="section">
      <div className="container-narrow">

        {/* ── Header ── */}
        <div className="about-header">
          <h1 className="about-title">
            Hey, I&rsquo;m <em>Satyajit</em> 👋
          </h1>
          <p className="about-subtitle">
            Software developer & founder building telematics solutions for road safety.
            Based in Guwahati, Assam 🇮🇳
          </p>
        </div>

        <hr className="divider" style={{ marginBottom: '2.5rem' }} />

        {/* ── Bio ── */}
        <div className="prose" style={{ marginBottom: '3rem' }}>
          <p>
            I&rsquo;m building <strong>DriveStat</strong> — a transparent driver profiling and scoring
            system that uses computer vision, machine learning, and explainable AI to improve road safety
            for fleet companies, insurers, and individual drivers.
          </p>
          <p>
            I write here about software development, startup lessons, machine learning,
            and the process of turning ideas into real products.
          </p>

          <h2>What I Work With</h2>
          <ul>
            {skills.map(({ label, value }) => (
              <li key={label}>
                <strong>{label}:</strong> {value}
              </li>
            ))}
          </ul>
        </div>

        {/* ── CTA Cards ── */}
        <div className="about-cards">
          {ctaCards.map(({ label, desc, href, primary }) => (
            <Link
              key={label}
              href={href}
              className={primary ? 'about-card-primary' : 'about-card'}
              target={href.startsWith('http') || href.startsWith('mailto') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
              <span className="about-card-label">{label}</span>
              <span className="about-card-desc">{desc}</span>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}