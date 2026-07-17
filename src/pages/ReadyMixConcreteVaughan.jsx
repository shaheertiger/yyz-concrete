import CityLandingPage from '../components/CityLandingPage';

const HERO_STATS = [
  ['Same-day', 'Dispatch 90% of orders'],
  ['15–50 MPa', 'Full strength range'],
  ['9 m³', 'Per mixer load'],
  ['~15 km', 'From our Etobicoke plant'],
];

const PROJECT_TYPES = [
  ['Business Park Floors', 'Warehouse and light-industrial slabs across the Concord and Woodbridge business parks.'],
  ['Custom Home Builds', 'Foundations and structural pours for the larger custom and estate homes common in Vaughan.'],
  ['Driveways & Patios', 'Air-entrained 32 MPa mixes for residential exterior work.'],
  ['Retail & Commercial', 'Slabs for the retail and mixed-use development around the Vaughan Metropolitan Centre.'],
];

const FAQS = [
  ['Do you supply concrete for Vaughan business park construction?', 'Yes — the Concord and Highway 7 business parks are a regular part of our delivery route out of Etobicoke.'],
  ['Can you handle a larger custom-home pour in Vaughan?', 'Yes. Custom homes often need higher-strength or engineered mixes — send us the spec or engineer\'s mix design ahead of time and we\'ll confirm it in stock.'],
];

export default function ReadyMixConcreteVaughan() {
  return (
    <CityLandingPage
      citySlug="ready-mix-concrete-vaughan"
      cityName="Vaughan"
      keywordFocus="ready-mix"
      metaTitle="Ready-Mix Concrete Vaughan | Same-Day Delivery | YYZ Concrete"
      metaDescription="Ready-mix concrete delivered to Vaughan from our Etobicoke plant. 15–50 MPa CSA-certified mixes, same-day dispatch. Order: (647) 465-1114."
      h1={<>READY-MIX<br />CONCRETE<br /><span style={{ color: '#FF6A00' }}>VAUGHAN.</span></>}
      heroIntro="CSA-certified ready-mix concrete delivered to Vaughan — business parks, custom homes, and commercial development around the Vaughan Metropolitan Centre. Dispatched from our Etobicoke plant via Hwy 427 and Hwy 400."
      heroStats={HERO_STATS}
      overviewParagraphs={[
        'Vaughan\'s mix of industrial business parks, custom residential builds, and dense mixed-use development around the subway extension means orders vary widely in mix design and volume. We supply all of it from the same Etobicoke plant.',
        'For larger or engineered pours common in Vaughan\'s custom-home market, send us the mix design ahead of your pour date so we can confirm batching without delay.',
      ]}
      highways={['Hwy 400', 'Hwy 407', 'Hwy 427']}
      localNote="Vaughan sites range from tight urban infill near the subway extension to wide-open estate lots — tell dispatch the access conditions when you book."
      projectTypes={PROJECT_TYPES}
      cityFaqs={FAQS}
    />
  );
}
