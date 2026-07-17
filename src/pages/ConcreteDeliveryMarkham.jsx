import CityLandingPage from '../components/CityLandingPage';

const HERO_STATS = [
  ['Same-day', 'Dispatch 90% of orders'],
  ['15–50 MPa', 'Full strength range'],
  ['9 m³', 'Per mixer load'],
  ['~35 km', 'From our Etobicoke plant'],
];

const PROJECT_TYPES = [
  ['Corporate & Tech Campuses', 'Structural and site slabs for the office and tech corridor along Highway 7.'],
  ['Residential Subdivisions', 'Driveway, garage, and foundation pours for Markham\'s ongoing residential development.'],
  ['Driveways & Patios', 'Air-entrained 32 MPa exterior mixes for existing homes.'],
  ['Municipal & Curb Work', 'City-spec mixes for curb, gutter, and sidewalk contractors.'],
];

const FAQS = [
  ['Is Markham within your same-day delivery range?', 'Yes, Markham is within our standard GTA delivery area — book before the 10 AM cutoff for same-day dispatch.'],
  ['Do you deliver to office or tech campus construction in Markham?', 'Yes. Commercial site pours typically need scheduled, multi-load deliveries — talk to dispatch about coordinating the schedule with your pump or crane if one is on site.'],
];

export default function ConcreteDeliveryMarkham() {
  return (
    <CityLandingPage
      citySlug="concrete-delivery-markham"
      cityName="Markham"
      keywordFocus="delivery"
      metaTitle="Concrete Delivery Markham | Ready-Mix Same-Day | YYZ Concrete"
      metaDescription="Concrete delivery to Markham from our Etobicoke plant. CSA-certified ready-mix, 15–50 MPa, same-day dispatch on most orders. Order: (647) 465-1114."
      h1={<>CONCRETE<br />DELIVERY<br /><span style={{ color: '#FF6A00' }}>MARKHAM.</span></>}
      heroIntro="Ready-mix concrete delivered to Markham — office and tech campus construction, residential subdivisions, and driveway work. Dispatched from our Etobicoke plant via Hwy 407 and Hwy 404."
      heroStats={HERO_STATS}
      overviewParagraphs={[
        'Markham sits at the far end of our standard GTA delivery run, so booking ahead — especially for scheduled commercial pours — helps us plan the route and truck sequencing.',
        'Every load, whether it\'s a small residential order or a multi-truck commercial pour, comes with the same CSA A23.1 delivery ticket and mix quality as our closer-in deliveries.',
      ]}
      highways={['Hwy 404', 'Hwy 407', 'Hwy 7']}
      localNote="Given the distance from our plant, confirm your pour time and mix design a day ahead where possible for Markham orders."
      projectTypes={PROJECT_TYPES}
      cityFaqs={FAQS}
    />
  );
}
