import CityLandingPage from '../components/CityLandingPage';

const HERO_STATS = [
  ['Same-day', 'Dispatch 90% of orders'],
  ['15–50 MPa', 'Full strength range'],
  ['9 m³', 'Per mixer load'],
  ['~20 km', 'From our Etobicoke plant'],
];

const PROJECT_TYPES = [
  ['New-Build Subdivisions', 'Foundation, garage slab, and driveway pours for Brampton\'s ongoing residential growth.'],
  ['Logistics & Warehousing', 'Industrial floor slabs for the distribution and logistics corridor along Hwy 407/410.'],
  ['Driveways & Patios', 'Air-entrained 32 MPa exterior mixes for existing homes across Brampton\'s established neighbourhoods.'],
  ['Commercial Slabs', 'Retail pads and commercial floors for plazas and business parks.'],
];

const FAQS = [
  ['Do you deliver to new-build sites in Brampton?', 'Yes — we regularly supply builders and framing crews working active subdivisions across Brampton. Confirm site access for the mixer, since some new streets aren\'t paved yet.'],
  ['How far in advance should I book a Brampton delivery?', 'Same-day is possible before the 10 AM cutoff, but for scheduled subdivision pours or multiple loads, booking a day or two ahead keeps your slot firm.'],
];

export default function ConcreteDeliveryBrampton() {
  return (
    <CityLandingPage
      citySlug="concrete-delivery-brampton"
      cityName="Brampton"
      keywordFocus="delivery"
      metaTitle="Concrete Delivery Brampton | Ready-Mix Same-Day | YYZ Concrete"
      metaDescription="Concrete delivery to Brampton from our Etobicoke plant. CSA-certified ready-mix, 15–50 MPa, same-day dispatch. Order concrete: (647) 465-1114."
      h1={<>CONCRETE<br />DELIVERY<br /><span style={{ color: '#FF6A00' }}>BRAMPTON.</span></>}
      heroIntro="Ready-mix concrete delivered across Brampton — new-build subdivisions, logistics parks, and existing residential streets. Dispatched from our Etobicoke plant via Hwy 427 and the 407/410 corridor."
      heroStats={HERO_STATS}
      overviewParagraphs={[
        'Brampton is one of the fastest-growing municipalities in the GTA, and a lot of our delivery volume there goes to active subdivisions and the logistics corridor along Highway 407. We run the same CSA A23.1-compliant tickets and quality control on every load.',
        'If you\'re ordering for a new-build street that isn\'t fully paved yet, or a tight infill lot, flag it when you book — we\'ll confirm which truck can access the site before pour day.',
      ]}
      highways={['Hwy 410', 'Hwy 407', 'Hwy 401', 'Hwy 7']}
      localNote="Brampton deliveries range from single-load driveway pours to multi-truck subdivision schedules — dispatch can coordinate either."
      projectTypes={PROJECT_TYPES}
      cityFaqs={FAQS}
    />
  );
}
