import CityLandingPage from '../components/CityLandingPage';

const HERO_STATS = [
  ['Same-day', 'Dispatch 90% of orders'],
  ['15–50 MPa', 'Full strength range'],
  ['9 m³', 'Per mixer load'],
  ['~20 km', 'From our Etobicoke plant'],
];

const PROJECT_TYPES = [
  ['Mid-Rise & High-Rise', 'Structural and podium slabs for the Yonge Street condo corridor.'],
  ['Laneway & Infill Housing', 'Foundation and slab pours for laneway suites and infill builds on tight urban lots.'],
  ['Driveways & Walkways', 'Air-entrained 32 MPa mixes for North York\'s established residential streets.'],
  ['Commercial & Office Slabs', 'Slabs for retail and office construction along the Yonge and Sheppard corridors.'],
];

const FAQS = [
  ['Can you deliver to tight laneway or infill sites in North York?', 'Yes — tell dispatch about narrow lanes, low overhead wires, or limited turning room and we\'ll send a truck sized for the access.'],
  ['Do you supply concrete for North York condo construction?', 'Yes, with scheduled multi-load delivery coordinated around your pump or crane. Confirm the mix design and slump for the structural spec before ordering.'],
];

export default function ConcreteDeliveryNorthYork() {
  return (
    <CityLandingPage
      citySlug="concrete-delivery-north-york"
      cityName="North York"
      keywordFocus="delivery"
      metaTitle="Concrete Delivery North York | Ready-Mix Same-Day | YYZ Concrete"
      metaDescription="Concrete delivery to North York from our Etobicoke plant. CSA-certified ready-mix, 15–50 MPa, same-day dispatch on most orders. Order: (647) 465-1114."
      h1={<>CONCRETE<br />DELIVERY<br /><span style={{ color: '#FF6A00' }}>NORTH YORK.</span></>}
      heroIntro="Ready-mix concrete delivered to North York — condo and mid-rise construction along Yonge Street, laneway and infill housing, and residential driveways. Dispatched from our Etobicoke plant via the 401 and Allen Road."
      heroStats={HERO_STATS}
      overviewParagraphs={[
        'North York ranges from dense mid-rise construction along Yonge Street to narrow infill and laneway lots — access varies a lot street to street, so tell dispatch what the site looks like when you book.',
        'We supply the same CSA A23.1-compliant mixes and delivery tickets whether it\'s a single-load driveway pour or a scheduled structural pour on a construction site.',
      ]}
      highways={['Hwy 401', 'Allen Rd', 'Don Valley Parkway']}
      localNote="Older North York streets can have tight turning room — flag narrow lanes or low wires and we\'ll match the truck to the site."
      projectTypes={PROJECT_TYPES}
      cityFaqs={FAQS}
    />
  );
}
