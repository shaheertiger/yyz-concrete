import SEOHead, { makeBreadcrumb } from '../components/SEOHead';
import { useIsMobile } from '../hooks/useIsMobile';
import { ACCENT, FG, BG, MUTED, BORDER } from '../constants';

const SECTIONS = [
  ['Quotes & pricing', 'Quotes provided by phone, email, or web form are estimates based on the information provided and are subject to confirmation after a site assessment. Firm pricing is provided in writing before work begins or product is dispatched.'],
  ['Scheduling & delivery', 'Delivery windows are estimates. Same-day dispatch is offered on the majority of ready-mix orders but is not guaranteed and may be affected by weather, traffic, or plant capacity.'],
  ['Payment terms', 'Payment terms are agreed upon at the time of order confirmation. Late payment may be subject to interest charges as outlined in your order confirmation or contract.'],
  ['Warranties', 'YYZ Concrete warrants its workmanship against defects in materials and placement for the period specified in your project contract. Normal wear, hairline shrinkage cracking, and damage from improper maintenance or third-party work are not covered.'],
  ['Cancellations', 'Ready-mix orders cancelled after batching has begun may be subject to a cancellation charge to cover material and dispatch costs already incurred.'],
  ['Site conditions & access', 'Customers are responsible for ensuring reasonable site access for delivery and placement equipment. Additional charges may apply for difficult access, standby time, or site conditions not disclosed at the time of quoting.'],
  ['Limitation of liability', 'YYZ Concrete\'s liability for any claim arising from its services is limited to the value of the services provided, except where prohibited by law.'],
  ['Governing law', 'These terms are governed by the laws of the Province of Ontario and the laws of Canada applicable therein.'],
  ['Contact', 'Questions about these terms can be directed to YYZ Concrete, 200 Rexdale Blvd, Etobicoke, ON M9W 1R2 — (647) 465-1114 — info@yyzconcrete.com.'],
];

export default function TermsOfService() {
  const mobile = useIsMobile();
  const p = mobile ? '20px' : '64px';
  const url = '/terms-of-service/';

  return (
    <>
      <SEOHead
        title="Terms of Service | YYZ Concrete"
        description="Terms governing quotes, delivery, payment, and warranties for YYZ Concrete's ready-mix and concrete contracting services in Toronto & the GTA."
        canonical={url}
        schemas={[makeBreadcrumb([{ name: 'Home', href: '/' }, { name: 'Terms of Service', href: url }])]}
      />
      <section style={{ background: '#0a0a0a', padding: `${mobile ? '60px' : '100px'} ${p}`, borderBottom: `2px solid ${ACCENT}` }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div className="va-mono" style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', color: ACCENT, marginBottom: 16 }}>◆ LEGAL</div>
          <h1 className="va-disp" style={{ fontSize: mobile ? 48 : 88, margin: '0 0 12px', color: '#f0eee9', lineHeight: 0.95 }}>Terms of Service</h1>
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
