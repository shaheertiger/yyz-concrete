import SEOHead, { makeBreadcrumb } from '../components/SEOHead';
import { useIsMobile } from '../hooks/useIsMobile';
import { ACCENT, FG, BG, MUTED, BORDER } from '../constants';

const SECTIONS = [
  ['Information we collect', 'When you request a quote, call, or email us, we collect the information you provide directly — name, phone number, email address, project address, and project details. Our website also collects standard analytics data (pages visited, device type, approximate location) through Google Analytics.'],
  ['How we use your information', 'We use your information to respond to quote requests, schedule deliveries and site visits, and communicate about your project. We do not sell your personal information to third parties.'],
  ['Cookies & analytics', 'Our site uses cookies for basic analytics (Google Analytics) to understand site traffic and improve our services. You can disable cookies in your browser settings; this will not affect your ability to request a quote by phone or email.'],
  ['Data sharing', 'We share information only with subcontractors or suppliers directly involved in fulfilling your order (e.g., dispatch, delivery drivers), and as required by law.'],
  ['Data retention', 'We retain quote requests and project records for as long as reasonably necessary for business, accounting, and warranty purposes.'],
  ['Your rights', 'Under Canadian privacy law (PIPEDA), you may request access to, correction of, or deletion of your personal information by contacting us at info@yyzconcrete.com.'],
  ['Contact', 'Questions about this policy can be directed to YYZ Concrete, 200 Rexdale Blvd, Etobicoke, ON M9W 1R2 — (647) 465-1114 — info@yyzconcrete.com.'],
];

export default function PrivacyPolicy() {
  const mobile = useIsMobile();
  const p = mobile ? '20px' : '64px';
  const url = '/privacy-policy/';

  return (
    <>
      <SEOHead
        title="Privacy Policy | YYZ Concrete"
        description="How YYZ Concrete collects, uses, and protects the personal information of customers requesting quotes or concrete services in Toronto & the GTA."
        canonical={url}
        schemas={[makeBreadcrumb([{ name: 'Home', href: '/' }, { name: 'Privacy Policy', href: url }])]}
      />
      <section style={{ background: '#0a0a0a', padding: `${mobile ? '60px' : '100px'} ${p}`, borderBottom: `2px solid ${ACCENT}` }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div className="va-mono" style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', color: ACCENT, marginBottom: 16 }}>◆ LEGAL</div>
          <h1 className="va-disp" style={{ fontSize: mobile ? 48 : 88, margin: '0 0 12px', color: '#f0eee9', lineHeight: 0.95 }}>Privacy Policy</h1>
          <p className="va-body" style={{ fontSize: 14, color: 'rgba(240,238,233,0.6)' }}>Last updated: July 2026</p>
        </div>
      </section>

      <section style={{ maxWidth: 1000, margin: '0 auto', padding: `${mobile ? '48px' : '80px'} ${p}` }}>
        {SECTIONS.map(([title, body]) => (
          <div key={title} style={{ marginBottom: 36, paddingBottom: 36, borderBottom: `1px solid ${BORDER}` }}>
            <h2 className="va-disp" style={{ fontSize: mobile ? 26 : 32, margin: '0 0 12px', color: FG }}>{title}</h2>
            <p className="va-body" style={{ fontSize: 15, color: MUTED, lineHeight: 1.7, margin: 0 }}>{body}</p>
          </div>
        ))}
      </section>
    </>
  );
}
