import CityLandingPage from '../components/CityLandingPage';

const HERO_STATS = [
  ['Same-day', 'Dispatch 90% of orders'],
  ['15–50 MPa', 'Full strength range'],
  ['9 m³', 'Per mixer load'],
  ['~30 km', 'From our Etobicoke plant'],
];

const PROJECT_TYPES = [
  ['Custom & Estate Homes', 'Foundation and structural pours for the larger custom homes common in Richmond Hill.'],
  ['Driveways & Patios', 'Air-entrained 32 MPa exterior mixes, including stamped and decorative finishes.'],
  ['Backyard & Landscape Slabs', 'Pool surrounds, patios, and landscape slabs for residential backyards.'],
  ['Commercial & Plaza Work', 'Slabs for retail plazas and commercial sites along Yonge Street and Highway 7.'],
];

const FAQS = [
  ['Is Richmond Hill within your delivery range?', 'Yes — Richmond Hill is part of our standard GTA delivery area, though as one of our longer routes, booking ahead helps lock in your pour time.'],
  ['Do you supply higher-strength mixes for custom home builds in Richmond Hill?', 'Yes. Send us the engineer\'s mix design ahead of your pour date and we\'ll confirm it against what\'s in stock at the plant.'],
];

export default function ConcreteDeliveryRichmondHill() {
  return (
    <CityLandingPage
      citySlug="concrete-delivery-richmond-hill"
      cityName="Richmond Hill"
      keywordFocus="delivery"
      metaTitle="Concrete Delivery Richmond Hill | Ready-Mix Same-Day | YYZ Concrete"
      metaDescription="Concrete delivery to Richmond Hill from our Etobicoke plant. CSA-certified ready-mix, 15–50 MPa, same-day dispatch on most orders. Order: (647) 465-1114."
      h1={<>CONCRETE<br />DELIVERY<br /><span style={{ color: '#FF6A00' }}>RICHMOND HILL.</span></>}
      heroIntro="Ready-mix concrete delivered to Richmond Hill — custom and estate homes, backyard and landscape slabs, and commercial work along Yonge Street. Dispatched from our Etobicoke plant via Hwy 404 and Hwy 407."
      heroStats={HERO_STATS}
      overviewParagraphs={[
        'Richmond Hill is one of our longer GTA routes, with a lot of demand from custom-home foundations and backyard landscape work — pool surrounds, patios, and decorative slabs.',
        'For scheduled or larger pours, book ahead so dispatch can plan the route; for smaller residential orders, same-day is usually available before the 10 AM cutoff.',
      ]}
      highways={['Hwy 404', 'Hwy 407', 'Yonge St']}
      localNote="Custom-home and landscape work in Richmond Hill often calls for stamped or decorative finishes — let us know if you need a fibre or colour-integrated mix."
      projectTypes={PROJECT_TYPES}
      cityFaqs={FAQS}
    />
  );
}
