import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import { useIsMobile } from '../hooks/useIsMobile';
import { ACCENT, BG, MUTED } from '../constants';

const LINKS = [
  { label: 'Concrete Contractor Toronto', href: '/concrete-contractor-toronto/' },
  { label: 'Ready-Mix Concrete Delivery', href: '/ready-mix-concrete-delivery-toronto/' },
  { label: 'Concrete Driveways', href: '/concrete-driveway-toronto/' },
  { label: 'Concrete Repair', href: '/concrete-repair-toronto/' },
];

export default function NotFound() {
  const mobile = useIsMobile();
  const p = mobile ? '20px' : '64px';

  return (
    <>
      <SEOHead
        title="Page Not Found | YYZ Concrete"
        description="This page doesn't exist. Find YYZ Concrete's ready-mix delivery, driveway, repair, and contracting services across Toronto & the GTA."
        canonical="/404/"
        noindex
      />
      <section style={{ background: '#0a0a0a', minHeight: '60vh', display: 'flex', alignItems: 'center', padding: `${mobile ? '80px' : '140px'} ${p}` }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <div className="va-mono" style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', color: ACCENT, marginBottom: 16 }}>
            ◆ 404
          </div>
          <h1 className="va-disp" style={{ fontSize: mobile ? 64 : 130, margin: '0 0 24px', color: '#f0eee9', lineHeight: 0.92 }}>
            PAGE NOT<br /><span style={{ color: ACCENT }}>FOUND.</span>
          </h1>
          <p className="va-body" style={{ fontSize: mobile ? 16 : 20, color: 'rgba(240,238,233,0.75)', maxWidth: 600, lineHeight: 1.6, margin: '0 0 36px' }}>
            That page doesn't exist or has moved. Here's where you probably want to go instead.
          </p>
          <div style={{ display: 'flex', flexDirection: mobile ? 'column' : 'row', gap: 12, flexWrap: 'wrap', marginBottom: 40 }}>
            {LINKS.map(({ label, href }) => (
              <Link key={href} to={href} style={{ padding: '14px 22px', background: 'transparent', color: '#f0eee9', border: '2px solid rgba(240,238,233,0.5)', fontFamily: 'inherit', fontSize: 13, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none', display: 'inline-block' }}>
                {label}
              </Link>
            ))}
          </div>
          <Link to="/" style={{ color: ACCENT, fontSize: 14, fontWeight: 700, textDecoration: 'none' }}>← Back to homepage</Link>
        </div>
      </section>
    </>
  );
}
