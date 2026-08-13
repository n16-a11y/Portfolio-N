import React, { useState, useMemo } from 'react';
import { profile } from './content/profile.js';
import { research } from './content/research.js';
import { projectsIntro, projects } from './content/projects.js';

const colors = {
  bg: '#FFFFFF',
  bgSubtle: '#F8F9F7',
  ink: '#1B1E23',
  inkSecondary: '#5B5F68',
  inkMuted: '#9296A0',
  accent: '#2C6B7C',
  accentDark: '#1F4A56',
  accentTint: '#EAF3F3',
  sage: '#7A9B7E',
  sageTint: '#EEF3EC',
  border: '#E5E4DC',
  borderStrong: '#C7CAD1',
  green: '#3D7A5C',
  amber: '#B5651D',
  red: '#B33F3F',
};

const sans = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const mono = "'JetBrains Mono', 'Courier New', monospace";

export default function App() {
  return (
    <div style={{ fontFamily: sans, background: colors.bg, color: colors.ink, minHeight: '100vh' }}>
      <GlobalStyle />
      <Nav />
      <Hero />
      <Bridge />
      <Research />
      <ProjectsIntroSection />
      <Projects />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

function GlobalStyle() {
  return (
    <style>{`
      * { box-sizing: border-box; }
      html { scroll-behavior: smooth; }
      ::selection { background: ${colors.accent}; color: #fff; }
      a { text-decoration: none; color: inherit; }
      .container { max-width: 720px; margin: 0 auto; padding: 0 32px; }
      .container-wide { max-width: 1000px; margin: 0 auto; padding: 0 32px; }
      @media (max-width: 640px) { .container, .container-wide { padding: 0 20px; } }
      input[type="range"] { accent-color: ${colors.accent}; }
      .lock-overlay { backdrop-filter: blur(5px); -webkit-backdrop-filter: blur(5px); }
      .nav-links { display: flex; gap: 28px; }
      .menu-btn { display: none; }
      @media (max-width: 720px) {
        .nav-links { display: none; }
        .menu-btn { display: flex !important; }
      }
      .rc-btn { transition: border-color 0.15s ease, background 0.15s ease; }
      @media (max-width: 640px) {
        .hero-title { font-size: 38px !important; }
        .section-title { font-size: 25px !important; }
      }
    `}</style>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: '#research', label: 'Research' },
    { href: '#projects', label: 'Projects' },
    { href: '#about', label: 'About' },
    { href: '#contact', label: 'Contact' },
  ];
  return (
    <header style={{ borderBottom: `1px solid ${colors.border}`, position: 'sticky', top: 0, background: 'rgba(255,255,255,0.94)', backdropFilter: 'blur(6px)', zIndex: 30 }}>
      <div className="container-wide" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 60 }}>
        <a href="#top" style={{ fontSize: 14, fontWeight: 600, letterSpacing: '-0.01em' }}>{profile.name}</a>
        <nav className="nav-links">
          {links.map(l => <a key={l.href} href={l.href} style={{ fontSize: 14, fontWeight: 500, color: colors.inkSecondary }}>{l.label}</a>)}
        </nav>
        <button className="menu-btn" onClick={() => setOpen(o => !o)} style={{ flexDirection: 'column', gap: 4, background: 'transparent', border: 'none', padding: 8, cursor: 'pointer' }}>
          <span style={{ width: 18, height: 1.5, background: colors.ink }} />
          <span style={{ width: 18, height: 1.5, background: colors.ink }} />
          <span style={{ width: 18, height: 1.5, background: colors.ink }} />
        </button>
      </div>
      {open && (
        <div style={{ display: 'flex', flexDirection: 'column', padding: '8px 20px 16px', borderTop: `1px solid ${colors.border}` }}>
          {links.map(l => <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ padding: '10px 0', fontSize: 15, fontWeight: 500 }}>{l.label}</a>)}
        </div>
      )}
    </header>
  );
}

function Section({ id, bg, children, style, wide }) {
  return (
    <section id={id} style={{ background: bg || colors.bg, scrollMarginTop: 60, position: 'relative', overflow: 'hidden', ...style }}>
      <div className={wide ? 'container-wide' : 'container'} style={{ position: 'relative', zIndex: 1 }}>{children}</div>
    </section>
  );
}

function Eyebrow({ children }) {
  return (
    <div style={{ fontFamily: mono, fontSize: 13, letterSpacing: '0.04em', fontWeight: 500, color: colors.accent }}>
      {children}
    </div>
  );
}

/* ---------------- Subtle GIS/environmental motifs ---------------- */
function ContourMotif({ style }) {
  // faint topographic contour lines, decorative only
  return (
    <svg width="420" height="420" viewBox="0 0 420 420" style={{ position: 'absolute', pointerEvents: 'none', opacity: 0.5, ...style }} aria-hidden="true">
      {[60, 90, 120, 150, 180].map((r, i) => (
        <circle key={r} cx="210" cy="210" r={r} fill="none" stroke={colors.sage} strokeWidth="1" opacity={0.35 - i * 0.05} />
      ))}
    </svg>
  );
}

function GridMotif({ style }) {
  // faint GIS raster grid, decorative only
  return (
    <svg width="260" height="260" viewBox="0 0 260 260" style={{ position: 'absolute', pointerEvents: 'none', opacity: 0.4, ...style }} aria-hidden="true">
      {Array.from({ length: 7 }).map((_, i) => (
        <line key={'h' + i} x1="0" y1={i * 40} x2="260" y2={i * 40} stroke={colors.accent} strokeWidth="0.6" />
      ))}
      {Array.from({ length: 7 }).map((_, i) => (
        <line key={'v' + i} x1={i * 40} y1="0" x2={i * 40} y2="260" stroke={colors.accent} strokeWidth="0.6" />
      ))}
    </svg>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  return (
    <Section id="top" wide style={{ paddingTop: 120, paddingBottom: 88 }}>
      <ContourMotif style={{ top: -140, right: -140 }} />
      <div style={{ maxWidth: 680, display: 'flex', gap: 40, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 280 }}>
          <Eyebrow>{profile.eyebrow}</Eyebrow>
          <h1 className="hero-title" style={{ fontSize: 46, fontWeight: 700, marginTop: 18, marginBottom: 22, letterSpacing: '-0.025em', lineHeight: 1.12 }}>
            {profile.heroLines.map((line, i) => <React.Fragment key={i}>{line}<br /></React.Fragment>)}
            <span style={{ color: colors.accent }}>{profile.heroAccentLine}</span>
          </h1>
          <p style={{ fontSize: 16.5, color: colors.inkSecondary, lineHeight: 1.65, maxWidth: 480, marginBottom: 36 }}>
            {profile.heroIntro}
          </p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <a href="#research" style={{ background: colors.ink, color: '#fff', fontSize: 13.5, fontWeight: 600, padding: '12px 22px', borderRadius: 4 }}>Read the research</a>
            <a href="#projects" style={{ border: `1px solid ${colors.borderStrong}`, fontSize: 13.5, fontWeight: 600, padding: '12px 22px', borderRadius: 4 }}>See the tools</a>
          </div>
        </div>
        <Portrait size={128} />
      </div>
    </Section>
  );
}

function Portrait({ size = 120 }) {
  const [failed, setFailed] = useState(false);
  return (
    <div style={{ flexShrink: 0, width: size, height: size, borderRadius: '50%', overflow: 'hidden', border: `1px solid ${colors.border}`, background: colors.bgSubtle }}>
      {!failed ? (
        <img
          src={profile.photo}
          alt={profile.name}
          onError={() => setFailed(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      ) : (
        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.32, fontWeight: 600, color: colors.inkMuted }}>
          {profile.name.split(' ').map(w => w[0]).slice(0, 2).join('')}
        </div>
      )}
    </div>
  );
}

/* ---------------- BRIDGE ---------------- */
function Bridge() {
  return (
    <Section bg={colors.bgSubtle} style={{ padding: '56px 0' }}>
      <p style={{ fontSize: 19, lineHeight: 1.6, color: colors.ink, fontWeight: 400, maxWidth: 660 }}>
        {profile.bridgeText}
      </p>
    </Section>
  );
}

/* ---------------- RESEARCH (timeline) ---------------- */
function Research() {
  return (
    <Section id="research" wide style={{ paddingTop: 80, paddingBottom: 80 }}>
      <GridMotif style={{ top: 40, right: -60 }} />
      <div style={{ maxWidth: 560, marginBottom: 48 }}>
        <Eyebrow>Research</Eyebrow>
        <h2 className="section-title" style={{ fontSize: 32, fontWeight: 700, marginTop: 12, marginBottom: 0, letterSpacing: '-0.02em', lineHeight: 1.18 }}>
          Studying how water moves through Bangladesh
        </h2>
      </div>

      <div style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', left: 5, top: 8, bottom: 8, width: 1, background: colors.border }} />
        {research.map((it, i) => <TimelineItem key={it.title} {...it} isLast={i === research.length - 1} />)}
      </div>
    </Section>
  );
}

function TimelineItem({ title, status, desc, tags, isLast }) {
  return (
    <div style={{ display: 'flex', gap: 26, marginBottom: isLast ? 0 : 44, position: 'relative' }}>
      <div style={{ flexShrink: 0, width: 11, paddingTop: 7 }}>
        <div style={{ width: 11, height: 11, borderRadius: '50%', background: colors.accent, position: 'relative', zIndex: 1 }} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: mono, fontSize: 11, color: colors.inkMuted, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{status}</div>
        <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10, letterSpacing: '-0.01em', lineHeight: 1.3 }}>{title}</h3>
        <p style={{ fontSize: 14.5, color: colors.inkSecondary, lineHeight: 1.7, marginBottom: 14, maxWidth: 620 }}>{desc}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {tags.map(t => <span key={t} style={{ fontSize: 11, color: colors.accentDark, background: colors.accentTint, borderRadius: 3, padding: '3px 9px' }}>{t}</span>)}
        </div>
      </div>
    </div>
  );
}

/* ---------------- PROJECTS INTRO ---------------- */
function ProjectsIntroSection() {
  return (
    <Section bg={colors.bgSubtle} style={{ padding: '56px 0 44px' }}>
      <div style={{ maxWidth: 600 }}>
        <Eyebrow>{projectsIntro.eyebrow}</Eyebrow>
        <h2 className="section-title" style={{ fontSize: 30, fontWeight: 700, marginTop: 12, marginBottom: 16, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
          {projectsIntro.title}
        </h2>
        <p style={{ fontSize: 15, color: colors.inkSecondary, lineHeight: 1.7 }}>{projectsIntro.desc}</p>
      </div>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" bg={colors.bgSubtle} style={{ paddingTop: 8, paddingBottom: 88 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 64 }}>
        <DrainagePreview />
        <WaterNetworkPreview />
        <NbSPreview />
        <CulvertPreview />
        <ESIAPreview />
      </div>
    </Section>
  );
}

function ProjectFrame({ meta, children }) {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginBottom: 10 }}>
        <span style={{ fontFamily: mono, fontSize: 13, fontWeight: 700, color: colors.accent }}>{meta.num}</span>
        <h3 style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.01em' }}>{meta.title}</h3>
      </div>
      <p style={{ fontSize: 14, color: colors.inkSecondary, lineHeight: 1.65, maxWidth: 600, marginBottom: 12 }}>{meta.desc}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
        {meta.tags.map(t => <span key={t} style={{ fontSize: 11, color: colors.inkMuted, border: `1px solid ${colors.border}`, borderRadius: 3, padding: '3px 9px', background: colors.bg }}>{t}</span>)}
      </div>
      <div style={{ border: `1px solid ${colors.border}`, borderRadius: 8, overflow: 'hidden', background: '#fff' }}>
        {children}
      </div>
    </div>
  );
}

function LockIcon({ size = 22, color = colors.inkMuted }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="5" y="11" width="14" height="9" rx="2" stroke={color} strokeWidth="1.8" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="15.5" r="1.3" fill={color} />
    </svg>
  );
}

function LockedOverlay({ label = 'Full results available on request' }) {
  return (
    <div className="lock-overlay" style={{
      position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.55)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, zIndex: 5,
    }}>
      <div style={{ background: '#fff', border: `1px solid ${colors.border}`, borderRadius: 6, padding: '13px 18px', display: 'flex', alignItems: 'center', gap: 10, boxShadow: '0 4px 14px rgba(0,0,0,0.06)' }}>
        <LockIcon size={15} />
        <span style={{ fontSize: 12, fontWeight: 600, color: colors.ink }}>{label}</span>
      </div>
    </div>
  );
}

function MiniReadout({ label, value, locked }) {
  return (
    <div style={{ border: `1px solid ${colors.border}`, borderRadius: 5, padding: '10px 12px', background: colors.bgSubtle }}>
      <div style={{ fontSize: 10.5, color: colors.inkSecondary, marginBottom: 3 }}>{label}</div>
      <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: locked ? colors.inkMuted : colors.ink }}>{value}</div>
    </div>
  );
}

/* ---------------- Drainage preview ---------------- */
function DrainagePreview() {
  const [diameterMM, setDiameterMM] = useState(750);
  const capacity = useMemo(() => {
    const D = diameterMM / 1000;
    const slope = 0.0129, n = 0.013, fillRatio = 0.75;
    const theta = 2 * Math.acos(1 - 2 * fillRatio);
    const A = (D * D / 8) * (theta - Math.sin(theta));
    const P = (D / 2) * theta;
    const R = A / P;
    return (1 / n) * A * Math.pow(R, 2 / 3) * Math.pow(slope, 0.5);
  }, [diameterMM]);
  const demand = 1.263;
  const ratio = capacity / demand;
  const status = ratio >= 1.15 ? 'ok' : ratio >= 1 ? 'warn' : 'bad';
  const statusColor = status === 'ok' ? colors.green : status === 'warn' ? colors.amber : colors.red;

  return (
    <ProjectFrame meta={projects.drainage}>
      <div style={{ padding: 24 }}>
        <div style={{ marginBottom: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 6 }}>
            <span style={{ fontWeight: 600 }}>Pipe diameter</span>
            <span style={{ fontFamily: mono, color: colors.accent, fontWeight: 700 }}>{diameterMM}mm</span>
          </div>
          <input type="range" min={450} max={1500} step={50} value={diameterMM} onChange={e => setDiameterMM(parseFloat(e.target.value))} style={{ width: '100%' }} />
        </div>

        <svg viewBox="0 0 700 120" style={{ width: '100%', height: 'auto', marginBottom: 16 }}>
          <line x1="90" y1="65" x2="610" y2="65" stroke={colors.border} strokeWidth="3" />
          <g transform="translate(20,35)">
            <rect width="100" height="60" rx="3" fill="#fff" stroke={colors.ink} strokeWidth="1.3" />
            <text x="50" y="20" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={colors.inkSecondary} fontFamily={mono}>catchment</text>
            <text x="50" y="40" textAnchor="middle" fontSize="12" fontWeight="800">8.0 ha</text>
          </g>
          <path d="M 130 65 L 145 60 L 145 70 Z" fill={colors.ink} />
          <g transform="translate(260,27)">
            <rect width="180" height="76" rx="3" fill="#fff" stroke={statusColor} strokeWidth="2" />
            <text x="90" y="18" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={colors.inkSecondary} fontFamily={mono}>drain</text>
            <text x="90" y="40" textAnchor="middle" fontSize="15" fontWeight="800" fill={statusColor}>{capacity.toFixed(2)} m3/s</text>
            <text x="90" y="62" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={statusColor}>{status === 'ok' ? 'adequate' : status === 'warn' ? 'near capacity' : 'insufficient'}</text>
          </g>
          <path d="M 470 65 L 485 60 L 485 70 Z" fill={colors.ink} />
          <g transform="translate(560,35)">
            <circle cx="30" cy="30" r="28" fill="#fff" stroke={colors.ink} strokeWidth="1.3" />
            <text x="30" y="27" textAnchor="middle" fontSize="8" fontWeight="700" fill={colors.inkSecondary} fontFamily={mono}>outfall</text>
            <text x="30" y="40" textAnchor="middle" fontSize="10" fontWeight="700">2.0m</text>
          </g>
        </svg>

        <div style={{ position: 'relative' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
            <MiniReadout label="Weighted C" value="0.66" />
            <MiniReadout label="Capacity / demand" value={ratio.toFixed(2)} />
            <MiniReadout label="Velocity, freeboard, full breakdown" value="..." locked />
          </div>
          <LockedOverlay />
        </div>
      </div>
    </ProjectFrame>
  );
}

/* ---------------- Water Supply Network preview (simple) ---------------- */
function WaterNetworkPreview() {
  const [households, setHouseholds] = useState(50);

  const result = useMemo(() => {
    const peoplePerHH = 4.5;
    const demandLpcd = 130;
    const peakFactor = 1.8;
    const population = households * peoplePerHH;
    const avgDemandM3d = (population * demandLpcd) / 1000;
    const peakLps = (avgDemandM3d * peakFactor * 1000) / 86400;

    const diameterMM = 100, lengthM = 300, C = 150;
    const D = diameterMM / 1000;
    const Q = peakLps / 1000;
    const A = Math.PI * D * D / 4;
    const V = Q / A;
    const hf = (10.67 * lengthM * Math.pow(Q, 1.852)) / (Math.pow(C, 1.852) * Math.pow(D, 4.87));
    const pressureDropM = hf;
    return { population, peakLps, V, pressureDropM };
  }, [households]);

  const velocityOK = result.V >= 0.3 && result.V <= 2.5;

  return (
    <ProjectFrame meta={projects.water}>
      <div style={{ padding: 24 }}>
        <div style={{ marginBottom: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 6 }}>
            <span style={{ fontWeight: 600 }}>Households served</span>
            <span style={{ fontFamily: mono, color: colors.accent, fontWeight: 700 }}>{households}</span>
          </div>
          <input type="range" min={10} max={150} step={5} value={households} onChange={e => setHouseholds(parseFloat(e.target.value))} style={{ width: '100%' }} />
        </div>

        <svg viewBox="0 0 700 110" style={{ width: '100%', height: 'auto', marginBottom: 16 }}>
          <line x1="80" y1="55" x2="620" y2="55" stroke={colors.border} strokeWidth="3" />
          <g transform="translate(20,25)">
            <rect width="90" height="60" rx="3" fill="#fff" stroke={colors.ink} strokeWidth="1.3" />
            <text x="45" y="20" textAnchor="middle" fontSize="8" fontWeight="700" fill={colors.inkSecondary} fontFamily={mono}>reservoir</text>
            <text x="45" y="42" textAnchor="middle" fontSize="10" fontWeight="700">source</text>
          </g>
          <path d="M 120 55 L 135 50 L 135 60 Z" fill={colors.ink} />
          <g transform="translate(280,20)">
            <rect width="140" height="70" rx="3" fill="#fff" stroke={colors.accent} strokeWidth="2" />
            <text x="70" y="18" textAnchor="middle" fontSize="8" fontWeight="700" fill={colors.inkSecondary} fontFamily={mono}>main + junction</text>
            <text x="70" y="38" textAnchor="middle" fontSize="13" fontWeight="800" fill={colors.accent}>{result.peakLps.toFixed(2)} L/s</text>
            <text x="70" y="56" textAnchor="middle" fontSize="9.5" fill={colors.inkSecondary}>V {result.V.toFixed(2)} m/s</text>
          </g>
          <path d="M 460 55 L 475 50 L 475 60 Z" fill={colors.ink} />
          <g transform="translate(560,25)">
            <rect width="90" height="60" rx="3" fill="#fff" stroke={colors.ink} strokeWidth="1.3" />
            <text x="45" y="20" textAnchor="middle" fontSize="8" fontWeight="700" fill={colors.inkSecondary} fontFamily={mono}>households</text>
            <text x="45" y="42" textAnchor="middle" fontSize="12" fontWeight="800">{households}</text>
          </g>
        </svg>

        <div style={{ position: 'relative' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
            <MiniReadout label="Population served" value={Math.round(result.population)} />
            <MiniReadout label="Velocity" value={result.V.toFixed(2) + ' m/s'} locked={!velocityOK} />
            <MiniReadout label="Headloss, full network breakdown" value="..." locked />
          </div>
          <LockedOverlay />
        </div>
      </div>
    </ProjectFrame>
  );
}

/* ---------------- NbS preview ---------------- */
function NbSPreview() {
  const facilities = [
    { key: 'conventional', label: 'Conventional', color: colors.inkMuted },
    { key: 'permeable', label: 'Permeable pavement', color: '#7A6A4F' },
    { key: 'rain_garden', label: 'Rain garden', color: colors.green },
    { key: 'bioswale', label: 'Bioswale', color: '#4A7C59' },
  ];
  const [selected, setSelected] = useState('permeable');

  return (
    <ProjectFrame meta={projects.nbs}>
      <div style={{ padding: 24 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
          {facilities.map(f => (
            <button key={f.key} onClick={() => setSelected(f.key)} className="rc-btn" style={{
              padding: '8px 14px', fontSize: 11.5, fontWeight: 700, borderRadius: 4, cursor: 'pointer',
              border: `1.5px solid ${selected === f.key ? f.color : colors.border}`,
              background: selected === f.key ? f.color : '#fff',
              color: selected === f.key ? '#fff' : colors.ink,
            }}>{f.label}</button>
          ))}
        </div>

        <div style={{ position: 'relative' }}>
          <table style={{ borderCollapse: 'collapse', width: '100%' }}>
            <thead>
              <tr style={{ borderBottom: `2px solid ${colors.ink}` }}>
                <th style={{ textAlign: 'left', padding: '8px 10px', fontSize: 11 }}>Scenario</th>
                <th style={{ textAlign: 'right', padding: '8px 10px', fontSize: 11 }}>Peak reduction</th>
                <th style={{ textAlign: 'right', padding: '8px 10px', fontSize: 11 }}>Storage</th>
                <th style={{ textAlign: 'right', padding: '8px 10px', fontSize: 11 }}>Infiltration</th>
                <th style={{ textAlign: 'right', padding: '8px 10px', fontSize: 11 }}>To conventional drain</th>
              </tr>
            </thead>
            <tbody>
              {facilities.map(f => (
                <tr key={f.key} style={{ borderBottom: `1px solid ${colors.border}`, background: f.key === selected ? colors.accentTint : 'transparent' }}>
                  <td style={{ padding: '9px 10px', fontSize: 12, fontWeight: 700 }}>
                    <span style={{ display: 'inline-block', width: 7, height: 7, borderRadius: '50%', background: f.color, marginRight: 7 }} />
                    {f.label}
                  </td>
                  <td style={{ padding: '9px 10px', fontSize: 12, textAlign: 'right', fontFamily: mono }}>...</td>
                  <td style={{ padding: '9px 10px', fontSize: 12, textAlign: 'right', fontFamily: mono }}>...</td>
                  <td style={{ padding: '9px 10px', fontSize: 12, textAlign: 'right', fontFamily: mono }}>...</td>
                  <td style={{ padding: '9px 10px', fontSize: 12, textAlign: 'right', fontFamily: mono }}>...</td>
                </tr>
              ))}
            </tbody>
          </table>
          <LockedOverlay label="Full comparison table available on request" />
        </div>
      </div>
    </ProjectFrame>
  );
}

/* ---------------- Culvert preview ---------------- */
function CulvertPreview() {
  const sizes = [900, 1200, 1500];
  const [selected, setSelected] = useState(1200);
  const verdicts = {
    900: { label: 'Insufficient', color: colors.red },
    1200: { label: 'Optimal', color: colors.green },
    1500: { label: 'Adequate, oversized', color: colors.amber },
  };

  return (
    <ProjectFrame meta={projects.culvert}>
      <div style={{ padding: 24 }}>
        <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
          {sizes.map(s => (
            <button key={s} onClick={() => setSelected(s)} className="rc-btn" style={{
              flex: 1, padding: '14px 10px', borderRadius: 5, cursor: 'pointer', textAlign: 'center',
              border: `1.5px solid ${selected === s ? verdicts[s].color : colors.border}`,
              background: selected === s ? `${verdicts[s].color}14` : '#fff',
            }}>
              <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700 }}>{s}mm</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: verdicts[s].color, marginTop: 6 }}>{verdicts[s].label}</div>
            </button>
          ))}
        </div>
        <div style={{ position: 'relative' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
            <MiniReadout label="Capacity" value="..." locked />
            <MiniReadout label="Headwater" value="..." locked />
            <MiniReadout label="Relative cost, scour, freeboard" value="..." locked />
          </div>
          <LockedOverlay label="Full hydraulic breakdown available on request" />
        </div>
      </div>
    </ProjectFrame>
  );
}

/* ---------------- ESIA preview ---------------- */
function ESIAPreview() {
  const factors = [
    { id: 'protected', label: 'Protected area / mangrove proximity', lik: 3, sev: 4 },
    { id: 'resettlement', label: 'Involuntary resettlement', lik: 3, sev: 4 },
    { id: 'water', label: 'Alters natural water body', lik: 3, sev: 3 },
    { id: 'air', label: 'Construction air emissions', lik: 3, sev: 2 },
  ];
  const [checked, setChecked] = useState({ protected: true, resettlement: true });
  const toggle = (id) => setChecked(c => ({ ...c, [id]: !c[id] }));
  const active = factors.filter(f => checked[f.id]);
  const maxScore = active.length ? Math.max(...active.map(f => f.lik * f.sev)) : 0;
  const level = maxScore === 0 ? null : maxScore <= 2 ? { label: 'Low', color: colors.green } : maxScore <= 6 ? { label: 'Moderate', color: colors.amber } : maxScore <= 10 ? { label: 'Substantial', color: colors.amber } : { label: 'High', color: colors.red };

  return (
    <ProjectFrame meta={projects.esia}>
      <div style={{ padding: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 1, marginBottom: 20 }}>
          {factors.map(f => (
            <label key={f.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 4px', cursor: 'pointer', borderBottom: `1px solid ${colors.border}` }}>
              <input type="checkbox" checked={!!checked[f.id]} onChange={() => toggle(f.id)} />
              <span style={{ fontSize: 12.5, flex: 1 }}>{f.label}</span>
            </label>
          ))}
        </div>

        <div style={{ textAlign: 'center', padding: '18px 0', border: `1px solid ${colors.border}`, borderRadius: 6, marginBottom: 16, background: colors.bgSubtle }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: level ? level.color : colors.inkMuted }}>{level ? level.label : 'Select factors above'}</div>
        </div>

        <div style={{ position: 'relative' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: colors.inkSecondary, marginBottom: 8 }}>Mitigation & monitoring register</div>
          <div style={{ height: 70, border: `1px solid ${colors.border}`, borderRadius: 5, background: '#fff' }} />
          <LockedOverlay label="Full risk matrix & mitigation register available on request" />
        </div>
      </div>
    </ProjectFrame>
  );
}

/* ---------------- ABOUT ---------------- */
function About() {
  return (
    <Section id="about" style={{ paddingTop: 80, paddingBottom: 80 }}>
      <div style={{ maxWidth: 620, marginBottom: 36 }}>
        <Eyebrow>About</Eyebrow>
        <h2 className="section-title" style={{ fontSize: 30, fontWeight: 700, marginTop: 12, marginBottom: 18, letterSpacing: '-0.02em' }}>Background</h2>
        {profile.aboutParagraphs.map((p, i) => (
          <p key={i} style={{ fontSize: 15, color: colors.inkSecondary, lineHeight: 1.75, marginBottom: i < profile.aboutParagraphs.length - 1 ? 16 : 0 }}>{p}</p>
        ))}
      </div>
      <div>
        <div style={{ marginBottom: 16, fontSize: 13, fontWeight: 700 }}>Applied skills</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 24 }}>
          {profile.skills.map(s => <SkillGroup key={s.label} {...s} />)}
        </div>
      </div>
    </Section>
  );
}

function SkillGroup({ label, items }) {
  return (
    <div>
      <div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 10, color: colors.inkSecondary }}>{label}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
        {items.map(it => <span key={it} style={{ fontSize: 12, border: `1px solid ${colors.border}`, borderRadius: 4, padding: '5px 10px' }}>{it}</span>)}
      </div>
    </div>
  );
}

/* ---------------- CONTACT ---------------- */
function Contact() {
  return (
    <Section id="contact" bg={colors.sageTint} style={{ paddingTop: 72, paddingBottom: 88 }}>
      <ContourMotif style={{ bottom: -160, left: -160 }} />
      <div style={{ maxWidth: 540 }}>
        <Eyebrow>Contact</Eyebrow>
        <h2 className="section-title" style={{ fontSize: 30, fontWeight: 700, marginTop: 12, marginBottom: 18, letterSpacing: '-0.02em' }}>Get in touch</h2>
        <p style={{ fontSize: 15, color: colors.inkSecondary, lineHeight: 1.7, marginBottom: 22 }}>
          For full access to the dashboards, research collaboration, or consulting inquiries,
          reach out directly.
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          <a href={`mailto:${profile.email}`} style={{ fontSize: 16.5, fontWeight: 600, color: colors.accentDark }}>{profile.email}</a>
          <span style={{ color: colors.inkMuted }}>&middot;</span>
          <span style={{ fontSize: 16.5, fontWeight: 600, color: colors.accentDark }}>{profile.location}</span>
        </div>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer style={{ borderTop: `1px solid ${colors.border}`, padding: '24px 0' }}>
      <div className="container-wide" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <span style={{ fontSize: 12, color: colors.inkMuted }}>{profile.name}</span>
        <span style={{ fontSize: 12, color: colors.inkMuted }}>{profile.location}</span>
      </div>
    </footer>
  );
}
