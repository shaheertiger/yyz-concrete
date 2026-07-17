import CityLandingPage from '../components/CityLandingPage';

const HERO_STATS = [
  ['Same-day', 'Dispatch 90% of orders'],
  ['15–50 MPa', 'Full strength range'],
  ['9 m³', 'Per mixer load'],
  ['Local', 'Plant is in Etobicoke'],
];

const PROJECT_TYPES = [
  ['Rexdale Industrial', 'Warehouse and light-industrial slabs for the Rexdale and Highway 27 industrial area — right around our plant.'],
  ['Residential Driveways', 'Air-entrained 32 MPa mixes for the detached homes across Etobicoke.'],
  ['Waterfront & Mid-Rise', 'Structural pours for the condo and mixed-use development along the Etobicoke waterfront.'],
  ['Municipal & Curb Work', 'City-spec mixes for curb, gutter, and sidewalk contractors working Etobicoke road projects.'],
];

const FAQS = [
  ['Since the plant is in Etobicoke, can I get faster delivery here?', 'Etobicoke is our shortest route — local orders typically have the most flexibility on pour time and last-minute scheduling.'],
  ['Can I pick up concrete directly from the Etobicoke plant?', 'Our trucks deliver to site rather than offering will-call pickup. Call dispatch to confirm delivery options for your address.'],
];

export default function ReadyMixConcreteEtobicoke() {
  return (
    <CityLandingPage
      citySlug="ready-mix-concrete-etobicoke"
      cityName="Etobicoke"
      keywordFocus="ready-mix"
      metaTitle="Ready-Mix Concrete Etobicoke | Local Same-Day Delivery | YYZ Concrete"
      metaDescription="Ready-mix concrete delivered locally in Etobicoke — our plant is at 200 Rexdale Blvd. 15–50 MPa CSA-certified mixes, same-day dispatch. Order: (647) 465-1114."
      h1={<>READY-MIX<br />CONCRETE<br /><span style={{ color: '#FF6A00' }}>ETOBICOKE.</span></>}
      heroIntro="CSA-certified ready-mix concrete supplied right from home — our plant sits at 200 Rexdale Blvd in Etobicoke. Rexdale industrial, waterfront mid-rise, and residential driveways across the city, delivered fastest of anywhere in the GTA."
      heroStats={HERO_STATS}
      overviewParagraphs={[
        'Etobicoke is where we\'re based, so local deliveries have the shortest route and the most scheduling flexibility of anywhere we serve — from Rexdale warehouse floors to driveway pours a few streets from the plant.',
        'Being close doesn\'t change the mix or the process: every load still gets a CSA A23.1-compliant delivery ticket, and slump tests are available onsite on request.',
      ]}
      highways={['Hwy 427', 'QEW', 'Hwy 401', 'Gardiner Expwy']}
      localNote="Local Etobicoke orders are often our easiest to fit into a tight schedule — call dispatch directly if you need a same-morning slot."
      projectTypes={PROJECT_TYPES}
      cityFaqs={FAQS}
    />
  );
}
