import CityLandingPage from '../components/CityLandingPage';

const HERO_STATS = [
  ['Same-day', 'Dispatch 90% of orders'],
  ['15–50 MPa', 'Full strength range'],
  ['9 m³', 'Per mixer load'],
  ['~30 km', 'From our Etobicoke plant'],
];

const PROJECT_TYPES = [
  ['Driveway & Walkway Replacement', 'A steady stream of aging driveways and walkways across Scarborough\'s established neighbourhoods.'],
  ['Infill & Additions', 'Foundation and slab pours for infill builds and home additions.'],
  ['Retaining & Grade Work', 'Concrete for retaining walls, steps, and grade changes common on Scarborough\'s sloped lots.'],
  ['Commercial & Plaza Slabs', 'Retail pad and plaza slabs along the Kingston Road and Eglinton corridors.'],
];

const FAQS = [
  ['Do you deliver to Scarborough via the 401 or Kingston Road?', 'Both — dispatch routes each Scarborough delivery based on the site address and time of day traffic on the 401.'],
  ['Can you match new concrete to an older Scarborough driveway or walkway?', 'We can match mix design and finish reasonably closely, though weathered existing concrete will always look different from a fresh pour.'],
];

export default function ReadyMixConcreteScarborough() {
  return (
    <CityLandingPage
      citySlug="ready-mix-concrete-scarborough"
      cityName="Scarborough"
      keywordFocus="ready-mix"
      metaTitle="Ready-Mix Concrete Scarborough | Same-Day Delivery | YYZ Concrete"
      metaDescription="Ready-mix concrete delivered to Scarborough from our Etobicoke plant. 15–50 MPa CSA-certified mixes, same-day dispatch on most orders. Order: (647) 465-1114."
      h1={<>READY-MIX<br />CONCRETE<br /><span style={{ color: '#FF6A00' }}>SCARBOROUGH.</span></>}
      heroIntro="CSA-certified ready-mix concrete delivered to Scarborough — driveway replacements, infill builds, and commercial slabs. Dispatched from our Etobicoke plant via the 401 and Don Valley Parkway."
      heroStats={HERO_STATS}
      overviewParagraphs={[
        'A lot of Scarborough demand is driveway and walkway replacement in established neighbourhoods, alongside infill builds and additions. We batch the same mixes for those small orders as we do for larger commercial pours.',
        'Scarborough sits across the city from our Etobicoke plant, so for tight pour windows, order early in the day and confirm your address is clear of the 401 rush-hour routing dispatch may need to plan around.',
      ]}
      highways={['Hwy 401', 'Don Valley Parkway', 'Kingston Rd']}
      localNote="Sloped and older lots are common in Scarborough — mention retaining walls, steps, or grade changes when you book so we send the right mix."
      projectTypes={PROJECT_TYPES}
      cityFaqs={FAQS}
    />
  );
}
