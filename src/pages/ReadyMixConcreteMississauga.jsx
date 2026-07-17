import CityLandingPage from '../components/CityLandingPage';

const HERO_STATS = [
  ['Same-day', 'Dispatch 90% of orders'],
  ['15–50 MPa', 'Full strength range'],
  ['9 m³', 'Per mixer load'],
  ['~15 km', 'From our Etobicoke plant'],
];

const PROJECT_TYPES = [
  ['High-Rise & Mid-Rise', 'Structural slabs and podium pours for the condo towers around Square One and the waterfront.'],
  ['Business Park Floors', 'Warehouse and distribution-centre floors near Pearson and the Airport Corporate Centre.'],
  ['Residential Driveways', 'Air-entrained 32 MPa for the detached and townhome subdivisions across Mississauga.'],
  ['Curb & Municipal Work', 'City-spec curb, gutter, and sidewalk mixes for contractors working Mississauga road projects.'],
];

const FAQS = [
  ['Do you deliver to Mississauga construction sites near Pearson Airport?', 'Yes — the airport-adjacent business parks are a regular delivery run for us given how close Mississauga sits to our Etobicoke plant.'],
  ['Can you supply concrete for a Mississauga high-rise pour?', 'Yes, with the mix design, slump, and scheduling to match. Talk to dispatch about the placement method (pump, bucket) before ordering so we send the right truck.'],
];

export default function ReadyMixConcreteMississauga() {
  return (
    <CityLandingPage
      citySlug="ready-mix-concrete-mississauga"
      cityName="Mississauga"
      keywordFocus="ready-mix"
      metaTitle="Ready-Mix Concrete Mississauga | Same-Day Delivery | YYZ Concrete"
      metaDescription="Ready-mix concrete delivered to Mississauga from our Etobicoke plant. 15–50 MPa CSA-certified mixes, same-day dispatch. Order: (647) 465-1114."
      h1={<>READY-MIX<br />CONCRETE<br /><span style={{ color: '#FF6A00' }}>MISSISSAUGA.</span></>}
      heroIntro="CSA-certified ready-mix concrete delivered to Mississauga job sites — from Square One high-rises to Airport Corporate Centre warehouses to residential driveways. Dispatched from our Etobicoke plant, minutes down the QEW and Hwy 427."
      heroStats={HERO_STATS}
      overviewParagraphs={[
        'Mississauga is one of the closer deliveries from our Etobicoke plant, which keeps trucks moving and load times short during your pour window. We supply the same CSA A23.1-compliant mixes and delivery tickets on every load, residential or commercial.',
        'Whether it\'s a driveway pour in a Streetsville subdivision or a structural slab downtown, tell dispatch the address and access conditions and we\'ll confirm the right truck and pour time.',
      ]}
      highways={['QEW', 'Hwy 427', 'Hwy 403', 'Hwy 401']}
      localNote="Mississauga's mix of high-rise, industrial, and residential work means mix designs vary a lot — confirm strength and slump before your pour date."
      projectTypes={PROJECT_TYPES}
      cityFaqs={FAQS}
    />
  );
}
