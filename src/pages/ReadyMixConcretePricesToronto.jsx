import QuoteForm from '../components/QuoteForm';
import VolumeCalc from '../components/VolumeCalc';
import AuthorCard from '../components/AuthorCard';
import SEOHead, { makeBreadcrumb, makeService, makeFAQ } from '../components/SEOHead';
import { useIsMobile } from '../hooks/useIsMobile';
import { ACCENT, FG, BG, MUTED, BORDER, CONTACTS } from '../constants';

const FACTORS = [
  ['Mix Strength', 'Higher MPa mixes (32–50) cost more than standard 20 MPa residential mixes — the mix design is priced by cement content and admixtures, not just volume.'],
  ['Order Volume', 'Larger single-load orders are more efficient to price than small or partial loads. There\'s typically a short-load fee below a minimum volume threshold.'],
  ['Delivery Distance', 'Sites further from our Etobicoke plant, or outside standard hours, may carry a distance or scheduling factor.'],
  ['Site Access', 'Tight lanes, low wires, soft ground, or pump requirements can change which truck we send and how the job is priced.'],
  ['Additives', 'Fibre reinforcement, accelerators, colour, or air entrainment beyond standard specs are priced on top of the base mix.'],
  ['Timing', 'Same-day or after-hours orders may be priced differently than a standard scheduled delivery booked in advance.'],
];

const FAQS = [
  ['How much does ready-mix concrete cost in Toronto?', 'It depends on the mix strength, volume, delivery distance, and site access — there isn\'t one flat price per cubic metre that applies to every job. Give dispatch your project details and we\'ll quote it directly.'],
  ['Do you charge by the cubic metre or cubic yard?', 'We price and batch in cubic metres, the standard unit for ready-mix concrete in Ontario. Our calculator on this page converts to cubic yards if that\'s easier to work with.'],
  ['Is there a minimum order or short-load fee?', 'Mixers hold up to 9 m³. Partial loads under a certain volume typically carry a short-load fee — call the desk for current minimums before you order.'],
  ['Do you provide free quotes?', 'Yes. Tell us the volume (or use the calculator below), the mix strength you need, and your site address, and we\'ll get back to you with a quote — usually within 2 hours during business hours.'],
  ['Does price change for same-day delivery?', 'Standard same-day dispatch before our 10 AM cutoff is treated as a normal order. Rush requests outside that window or outside standard hours may be priced differently — ask dispatch when you call.'],
  ['Is delivery included in the price?', 'Delivery within our standard GTA service area is part of the quote. Confirm with dispatch if your site is outside our usual routes.'],
];

export default function ReadyMixConcretePricesToronto() {
  const mobile = useIsMobile();
  const p = mobile ? '20px' : '64px';
  const url = '/ready-mix-concrete-prices-toronto/';

  return (
    <>
      <SEOHead
        title="Ready-Mix Concrete Prices Toronto | Get a Quote | YYZ Concrete"
        description="What determines ready-mix concrete pricing in Toronto — mix strength, volume, distance, and access. Use our calculator and get a firm quote: (647) 465-1114."
        canonical={url}
        schemas={[
          makeService('Ready-Mix Concrete Pricing Toronto', 'Guidance on what determines ready-mix concrete pricing in Toronto and the GTA, with a volume calculator and quote request.', url),
          makeBreadcrumb([{ name: 'Home', href: '/' }, { name: 'Ready-Mix Concrete Prices Toronto', href: url }]),
          makeFAQ(FAQS),
        ]}
      />

      {/* ── Hero ── */}
      <section style={{ position: 'relative', background: '#0a0a0a', padding: `${mobile ? '60px' : '100px'} ${p}`, borderBottom: `2px solid ${ACCENT}` }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <div className="va-mono" style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', color: ACCENT, marginBottom: 16 }}>
            ◆ YYZ CONCRETE · PRICING
          </div>
          <h1 className="va-disp" style={{ fontSize: mobile ? 52 : 108, margin: '0 0 24px', color: '#f0eee9', lineHeight: 0.94 }}>
            READY-MIX<br />CONCRETE<br /><span style={{ color: ACCENT }}>PRICING.</span>
          </h1>
          <p className="va-body" style={{ fontSize: mobile ? 16 : 20, color: 'rgba(240,238,233,0.75)', maxWidth: 620, lineHeight: 1.6, margin: '0 0 36px' }}>
            Ready-mix concrete pricing depends on your mix strength, volume, delivery distance, and site access — not one flat rate per load. Use the calculator below to work out your volume, then get a firm quote from dispatch.
          </p>
          <div style={{ display: 'flex', flexDirection: mobile ? 'column' : 'row', gap: 12 }}>
            <a href="#quote" style={{ padding: '16px 28px', background: ACCENT, color: '#0a0a0a', fontFamily: 'inherit', fontSize: 13, fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', textDecoration: 'none', display: 'inline-block', textAlign: 'center' }}>
              Get a Quote →
            </a>
            <a href="tel:6474651114" style={{ padding: '16px 28px', background: 'transparent', color: '#f0eee9', border: '2px solid rgba(240,238,233,0.5)', fontFamily: 'inherit', fontSize: 13, fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', textDecoration: 'none', display: 'inline-block', textAlign: 'center' }}>
              Call Dispatch: (647) 465-1114
            </a>
          </div>
        </div>
      </section>

      <AuthorCard topic="ready-mix concrete pricing, batch plant operations & concrete supply" />

      {/* ── What Affects Price ── */}
      <section style={{ maxWidth: 1400, margin: '0 auto', padding: `${mobile ? '60px' : '100px'} ${p}` }}>
        <div className="va-mono" style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', color: ACCENT, marginBottom: 14 }}>◆ 01 / WHAT AFFECTS PRICE</div>
        <h2 className="va-disp" style={{ fontSize: mobile ? 44 : 76, margin: '0 0 20px' }}>No flat rate.<br />Six factors.</h2>
        <p className="va-body" style={{ fontSize: 15, color: MUTED, lineHeight: 1.7, maxWidth: 680, marginBottom: 40 }}>
          Every quote is put together from your project specifics. Here's what we factor in before giving you a number.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : 'repeat(2, 1fr)', gap: 0, border: `1px solid ${BORDER}` }}>
          {FACTORS.map(([title, desc], i) => (
            <div key={title} style={{
              padding: mobile ? '24px 20px' : '28px 32px',
              borderRight: (!mobile && i % 2 === 0) ? `1px solid ${BORDER}` : 'none',
              borderBottom: (i < FACTORS.length - (mobile ? 1 : 2)) ? `1px solid ${BORDER}` : 'none',
            }}>
              <h3 className="va-disp" style={{ fontSize: mobile ? 24 : 28, margin: '0 0 8px' }}>{title}</h3>
              <p className="va-body" style={{ fontSize: 14, color: MUTED, lineHeight: 1.6, margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Calculator ── */}
      <section style={{ background: '#0a0a0a', color: '#f0eee9' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', padding: `${mobile ? '60px' : '100px'} ${p}` }}>
          <div className="va-mono" style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', color: ACCENT, marginBottom: 14 }}>◆ 02 / WORK OUT YOUR VOLUME</div>
          <h2 className="va-disp" style={{ fontSize: mobile ? 44 : 76, margin: '0 0 20px', color: '#f0eee9' }}>Start with<br />volume.</h2>
          <p className="va-body" style={{ fontSize: 15, color: 'rgba(240,238,233,0.65)', lineHeight: 1.6, marginBottom: 32 }}>
            Volume is the biggest input into any quote. Enter your dimensions below — waste is factored in — then send the result to dispatch with your mix requirement.
          </p>
          <VolumeCalc accent={ACCENT} dark />
        </div>
      </section>

      {/* ── How Quoting Works ── */}
      <section style={{ maxWidth: 1400, margin: '0 auto', padding: `${mobile ? '60px' : '100px'} ${p}` }}>
        <div className="va-mono" style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', color: ACCENT, marginBottom: 14 }}>◆ 03 / HOW QUOTING WORKS</div>
        <h2 className="va-disp" style={{ fontSize: mobile ? 44 : 76, margin: '0 0 40px' }}>Three steps<br />to a quote.</h2>
        <div style={{ border: `1px solid ${BORDER}` }}>
          {[
            ['01', 'Tell us the job', 'Volume, mix strength (or the application — driveway, slab, footing), and your site address.'],
            ['02', 'We confirm access', 'Tight lanes, low wires, soft ground, or a pump requirement all factor into which truck we send and the final number.'],
            ['03', 'You get a firm quote', 'Usually within 2 hours during business hours, with the price tied to your specific job, not a generic rate.'],
          ].map(([num, title, desc], i, arr) => (
            <div key={num} style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '80px 280px 1fr', gap: mobile ? 8 : 0, padding: mobile ? '24px 20px' : '28px 36px', borderBottom: i < arr.length - 1 ? `1px solid ${BORDER}` : 'none', alignItems: 'start' }}>
              <div className="va-disp" style={{ fontSize: 40, color: ACCENT, lineHeight: 1 }}>{num}</div>
              <h3 className="va-disp" style={{ fontSize: mobile ? 22 : 28, margin: 0, paddingRight: mobile ? 0 : 24 }}>{title}</h3>
              <p className="va-body" style={{ fontSize: 14, color: MUTED, lineHeight: 1.6, margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FAQs ── */}
      <section style={{ background: BG, borderTop: `1px solid ${BORDER}`, borderBottom: `1px solid ${BORDER}` }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', padding: `${mobile ? '60px' : '100px'} ${p}` }}>
          <div className="va-mono" style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', color: ACCENT, marginBottom: 14 }}>◆ 04 / FAQ</div>
          <h2 className="va-disp" style={{ fontSize: mobile ? 44 : 76, margin: '0 0 40px' }}>Pricing questions.</h2>
          <div style={{ border: `1px solid ${BORDER}`, background: '#fff' }}>
            {FAQS.map(([q, a], i) => (
              <div key={i} style={{ padding: mobile ? '24px 20px' : '28px 36px', borderBottom: i < FAQS.length - 1 ? `1px solid ${BORDER}` : 'none' }}>
                <h3 className="va-disp" style={{ fontSize: mobile ? 20 : 26, margin: '0 0 10px' }}>{q}</h3>
                <p className="va-body" style={{ fontSize: 14, color: MUTED, lineHeight: 1.7, margin: 0 }}>{a}</p>
              </div>
            ))}
          </div>
          <p className="va-body" style={{ fontSize: 14, color: MUTED, marginTop: 24, lineHeight: 1.6 }}>
            Ordering for a specific project? See <a href="/ready-mix-concrete-delivery-toronto/" style={{ color: ACCENT }}>ready-mix delivery</a> or our full-service <a href="/concrete-contractor-toronto/" style={{ color: ACCENT }}>concrete contracting</a>.
          </p>
        </div>
      </section>

      {/* ── Quote Form ── */}
      <section id="quote">
        <div style={{ maxWidth: 1400, margin: '0 auto', padding: `${mobile ? '60px' : '100px'} ${p}`, display: 'grid', gridTemplateColumns: mobile ? '1fr' : '0.9fr 1.1fr', gap: mobile ? 40 : 80, alignItems: 'start' }}>
          <div>
            <div className="va-mono" style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', color: ACCENT, marginBottom: 14 }}>◆ GET A QUOTE</div>
            <h2 className="va-disp" style={{ fontSize: mobile ? 44 : 68, margin: '0 0 20px' }}>Get your<br />firm price.</h2>
            <p className="va-body" style={{ fontSize: 15, color: MUTED, lineHeight: 1.6, marginBottom: 28 }}>
              Volume, mix, address, and pour time. We'll come back with a price tied to your job — usually within 2 hours during business hours.
            </p>
            <div className="va-body" style={{ borderTop: `1px solid ${BORDER}`, paddingTop: 20 }}>
              {CONTACTS.map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '11px 0', borderBottom: `1px solid ${BORDER}`, gap: 12 }}>
                  <span className="va-mono" style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: MUTED }}>{k}</span>
                  <span style={{ fontSize: mobile ? 13 : 15, fontWeight: 600 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: BG, border: `1px solid ${BORDER}`, padding: mobile ? '28px 20px' : '40px 44px' }}>
            <QuoteForm accent={ACCENT} />
          </div>
        </div>
      </section>
    </>
  );
}
