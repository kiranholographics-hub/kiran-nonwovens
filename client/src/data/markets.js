/**
 * Export markets: one landing page per destination, at
 * /exports/<slug> (e.g. /exports/usa-nonwoven-felt-supplier).
 *
 * Same rules as the guides: nothing here claims a certification, founding
 * year, capacity, lead time, minimum order or price. Port names and the
 * industries each market commonly buys for are general knowledge; the notes
 * are phrased as what buyers "usually ask" or "commonly use", not as figures.
 *
 * Pure data, no imports — the prerender step and the smoke test import it in
 * Node. To add a market, add one entry here and rebuild: the page, the hub
 * link, the sitemap entry and the related-market links all follow.
 *
 * Fields
 *   slug      URL slug, `<short>-nonwoven-felt-supplier`
 *   name      Full name, used in headings
 *   short     Short name for the <title> (kept brief: titles are ≤ 65 chars)
 *   buyers    "United States importers" — used in the heading and description
 *   region    One of REGIONS
 *   ports     Typical discharge ports
 *   focus     Business-area slugs this market most often buys for
 *   note      One or two sentences that are specific to the market
 *   asks      What buyers there usually ask first (standard / labelling point)
 */

import remote from './remote.generated.js';

export const REGIONS = [
  'North America',
  'South America',
  'Europe',
  'Middle East',
  'Asia-Pacific',
  'Africa',
];

export const STATIC_MARKETS = [
  {
    slug: 'usa-nonwoven-felt-supplier',
    name: 'United States',
    short: 'US',
    buyers: 'United States importers',
    region: 'North America',
    ports: ['Los Angeles / Long Beach', 'New York / New Jersey', 'Savannah', 'Houston'],
    focus: ['geotextile', 'automotive', 'apparel-footwear', 'industrial'],
    note: 'US buyers source nonwovens for road and drainage works, vehicle interiors, footwear and apparel components and industrial felt, usually through importers and distributors who stock to a fixed specification.',
    asks: 'country-of-origin marking, roll labelling and consistency from one shipment to the next',
  },
  {
    slug: 'canada-nonwoven-felt-supplier',
    name: 'Canada',
    short: 'Canada',
    buyers: 'Canadian importers',
    region: 'North America',
    ports: ['Vancouver', 'Prince Rupert', 'Montréal', 'Halifax'],
    focus: ['geotextile', 'automotive', 'industrial'],
    note: 'Canadian buyers commonly specify geotextile for civil, drainage and erosion-control work across long, cold-climate projects, and felt for automotive and industrial processing.',
    asks: 'the roll width and GSM their projects specify, and whether bilingual labelling is needed',
  },
  {
    slug: 'mexico-nonwoven-felt-supplier',
    name: 'Mexico',
    short: 'Mexico',
    buyers: 'Mexican importers',
    region: 'North America',
    ports: ['Manzanillo', 'Lázaro Cárdenas', 'Veracruz'],
    focus: ['automotive', 'apparel-footwear', 'industrial'],
    note: 'Mexico combines a large automotive supply chain with a footwear and apparel industry, so buyers often look for automotive and NVH felt, shoe-lining nonwovens and industrial felt.',
    asks: 'the fibre, GSM and width their production line is set up for, and Spanish-language documentation',
  },
  {
    slug: 'south-america-nonwoven-felt-supplier',
    // A catch-all for the countries without an entry of their own. It read as
    // "South America" inside the South America region page — the region listed
    // as one of its own destinations — so it is named for what it is.
    name: 'Elsewhere in South America',
    short: 'South America',
    /** Not a country: the region page lists it last and leaves it out of the
     *  "which countries do you supply" answer. */
    catchAll: true,
    buyers: 'South American importers',
    region: 'South America',
    ports: ['Santos', 'Buenos Aires', 'Callao', 'Valparaíso'],
    focus: ['geotextile', 'apparel-footwear', 'industrial'],
    note: 'Importers across South America buy nonwovens for civil and mining works, footwear and apparel, and industrial use, often consolidating several grades into one order.',
    asks: 'which discharge port, and how several grades can be shipped together',
  },
  {
    slug: 'brazil-nonwoven-felt-supplier',
    name: 'Brazil',
    short: 'Brazil',
    buyers: 'Brazilian importers',
    region: 'South America',
    ports: ['Santos', 'Paranaguá', 'Itajaí'],
    focus: ['automotive', 'geotextile', 'apparel-footwear'],
    note: 'Brazil has a large automotive industry and major infrastructure and footwear sectors, so buyers there ask about automotive felt, geotextile for civil works and nonwoven for shoe components.',
    asks: 'import documentation and Portuguese-language product information for their customs broker',
  },
  {
    slug: 'chile-nonwoven-felt-supplier',
    name: 'Chile',
    short: 'Chile',
    buyers: 'Chilean importers',
    region: 'South America',
    ports: ['San Antonio', 'Valparaíso'],
    focus: ['geotextile', 'industrial'],
    note: 'Mining, civil works and agriculture shape demand in Chile, where heavy geotextile for protection, separation and drainage is the grade buyers raise most often.',
    asks: 'the GSM and puncture resistance a mining or civil application needs',
  },
  {
    slug: 'colombia-nonwoven-felt-supplier',
    name: 'Colombia',
    short: 'Colombia',
    buyers: 'Colombian importers',
    region: 'South America',
    ports: ['Cartagena', 'Buenaventura'],
    focus: ['geotextile', 'apparel-footwear'],
    note: 'Road and infrastructure projects drive geotextile demand in Colombia, alongside a domestic footwear and apparel industry that uses nonwoven linings and interlinings.',
    asks: 'which port serves their project and how rolls should be packed for it',
  },
  {
    slug: 'peru-nonwoven-felt-supplier',
    name: 'Peru',
    short: 'Peru',
    buyers: 'Peruvian importers',
    region: 'South America',
    ports: ['Callao'],
    focus: ['geotextile', 'industrial'],
    note: 'Mining and large civil projects are the main users of nonwoven geotextile and protective felt in Peru, where roll width and weight set how the material is handled on site.',
    asks: 'roll weight and width for site handling, and the delivery schedule for a project',
  },
  {
    slug: 'uk-nonwoven-felt-supplier',
    name: 'United Kingdom',
    short: 'UK',
    buyers: 'United Kingdom importers',
    region: 'Europe',
    ports: ['Felixstowe', 'Southampton', 'London Gateway'],
    focus: ['automotive', 'geotextile', 'industrial'],
    note: 'UK buyers source nonwovens for civil and drainage works, automotive and acoustic felt, and industrial processing, generally against a written specification.',
    asks: 'any UK conformity or project standard the material has to meet, stated before the order',
  },
  {
    slug: 'germany-nonwoven-felt-supplier',
    name: 'Germany',
    short: 'Germany',
    buyers: 'German importers',
    region: 'Europe',
    ports: ['Hamburg', 'Bremerhaven'],
    focus: ['automotive', 'industrial', 'geotextile'],
    note: 'With a large automotive and industrial base, German buyers tend to specify exactly: fibre, GSM, thickness and tolerance written down before a sample is made.',
    asks: 'the exact tolerance on GSM and thickness, and the standard the application refers to',
  },
  {
    slug: 'netherlands-nonwoven-felt-supplier',
    name: 'Netherlands',
    short: 'Netherlands',
    buyers: 'Dutch importers',
    region: 'Europe',
    ports: ['Rotterdam'],
    focus: ['geotextile', 'industrial'],
    note: 'Water management, dykes, drainage and ground works make geotextile a core grade in the Netherlands, and Rotterdam also serves buyers who redistribute across Europe.',
    asks: 'the filtration and separation function the geotextile must perform, and the project standard',
  },
  {
    slug: 'france-nonwoven-felt-supplier',
    name: 'France',
    short: 'France',
    buyers: 'French importers',
    region: 'Europe',
    ports: ['Le Havre', 'Marseille-Fos'],
    focus: ['automotive', 'geotextile', 'apparel-footwear'],
    note: 'French buyers purchase nonwovens for automotive interiors, civil and drainage works, and apparel and footwear components, usually with French-language product information.',
    asks: 'French-language documentation and the standard their application refers to',
  },
  {
    slug: 'spain-nonwoven-felt-supplier',
    name: 'Spain',
    short: 'Spain',
    buyers: 'Spanish importers',
    region: 'Europe',
    ports: ['Valencia', 'Barcelona', 'Algeciras'],
    focus: ['apparel-footwear', 'geotextile', 'industrial'],
    note: 'Spain has an established footwear and apparel industry and large civil and landscaping works, so buyers ask for shoe-lining nonwoven as well as geotextile.',
    asks: 'the fibre and finish needed for footwear, and Spanish-language product information',
  },
  {
    slug: 'italy-nonwoven-felt-supplier',
    name: 'Italy',
    short: 'Italy',
    buyers: 'Italian importers',
    region: 'Europe',
    ports: ['Genoa', 'La Spezia', 'Gioia Tauro'],
    focus: ['apparel-footwear', 'automotive', 'industrial'],
    note: 'Footwear, leather goods, apparel and automotive trim all use nonwoven in Italy, so buyers focus on hand-feel, finish and consistency between lots.',
    asks: 'colour, hand-feel and finish, and how a repeat order will match the approved sample',
  },
  {
    slug: 'sweden-nonwoven-felt-supplier',
    name: 'Sweden',
    short: 'Sweden',
    buyers: 'Swedish importers',
    region: 'Europe',
    ports: ['Gothenburg'],
    focus: ['industrial', 'geotextile'],
    note: 'Swedish buyers use nonwoven for industrial processing, filtration and civil ground works in cold-climate conditions, and expect a written specification.',
    asks: 'the written specification, and the standard or test method the project refers to',
  },
  {
    slug: 'norway-nonwoven-felt-supplier',
    name: 'Norway',
    short: 'Norway',
    buyers: 'Norwegian importers',
    region: 'Europe',
    ports: ['Oslo', 'Bergen'],
    focus: ['geotextile', 'industrial'],
    note: 'Road, tunnel, rail and coastal works in demanding terrain make geotextile the grade Norwegian buyers ask about first, followed by industrial felt.',
    asks: 'the separation, filtration or protection function and the project standard',
  },
  {
    slug: 'denmark-nonwoven-felt-supplier',
    name: 'Denmark',
    short: 'Denmark',
    buyers: 'Danish importers',
    region: 'Europe',
    ports: ['Aarhus', 'Copenhagen'],
    focus: ['geotextile', 'industrial'],
    note: 'Danish buyers source geotextile for drainage, landscaping and civil works, and nonwoven felt for industrial and packaging uses, usually in mixed orders.',
    asks: 'how several grades can be combined into one consignment',
  },
  {
    slug: 'poland-nonwoven-felt-supplier',
    name: 'Poland',
    short: 'Poland',
    buyers: 'Polish importers',
    region: 'Europe',
    ports: ['Gdańsk', 'Gdynia'],
    focus: ['automotive', 'geotextile', 'apparel-footwear'],
    note: 'Poland has a large automotive supply base and active road and infrastructure building, so buyers look at automotive felt, geotextile and apparel nonwoven.',
    asks: 'the specification a Tier-1 or project customer has set, and sample approval before bulk',
  },
  {
    slug: 'uae-nonwoven-felt-supplier',
    name: 'United Arab Emirates',
    short: 'UAE',
    buyers: 'United Arab Emirates importers',
    region: 'Middle East',
    ports: ['Jebel Ali', 'Khalifa Port (Abu Dhabi)', 'Sharjah'],
    focus: ['geotextile', 'industrial'],
    note: 'Construction, landscaping and infrastructure make geotextile and protective felt the usual grades in the UAE, and Jebel Ali also supplies buyers who re-export across the region.',
    asks: 'whether the order is for local use or re-export, and the documentation each needs',
  },
  {
    slug: 'saudi-arabia-nonwoven-felt-supplier',
    name: 'Saudi Arabia',
    short: 'Saudi Arabia',
    buyers: 'Saudi Arabian importers',
    region: 'Middle East',
    ports: ['Jeddah', 'Dammam'],
    focus: ['geotextile', 'industrial'],
    note: 'Large infrastructure and construction programmes make geotextile for separation, protection and drainage the grade Saudi buyers raise most often.',
    asks: 'any national conformity requirement for the product, stated before the order',
  },
  {
    slug: 'qatar-nonwoven-felt-supplier',
    name: 'Qatar',
    short: 'Qatar',
    buyers: 'Qatar importers',
    region: 'Middle East',
    ports: ['Hamad Port (Doha)'],
    focus: ['geotextile', 'industrial'],
    note: 'Construction and civil contractors in Qatar use geotextile and protective felt for ground works, landscaping and drainage.',
    asks: 'the project specification and the delivery date a contractor is working to',
  },
  {
    slug: 'oman-nonwoven-felt-supplier',
    name: 'Oman',
    short: 'Oman',
    buyers: 'Oman importers',
    region: 'Middle East',
    ports: ['Sohar', 'Salalah'],
    focus: ['geotextile', 'industrial'],
    note: 'Road, port and industrial-zone construction in Oman drives demand for geotextile and industrial felt, shipped through Sohar or Salalah.',
    asks: 'which port serves the project, and how rolls are packed for it',
  },
  {
    slug: 'japan-nonwoven-felt-supplier',
    name: 'Japan',
    short: 'Japan',
    buyers: 'Japanese importers',
    region: 'Asia-Pacific',
    ports: ['Yokohama', 'Kobe', 'Tokyo'],
    focus: ['automotive', 'industrial'],
    note: 'Japanese buyers are exacting on specification and consistency, so the conversation usually starts with a written specification and a sample for approval.',
    asks: 'tight consistency on GSM, thickness and appearance, and approval of a physical sample first',
  },
  {
    slug: 'south-korea-nonwoven-felt-supplier',
    name: 'South Korea',
    short: 'South Korea',
    buyers: 'South Korean importers',
    region: 'Asia-Pacific',
    ports: ['Busan', 'Incheon'],
    focus: ['automotive', 'industrial'],
    note: 'Automotive and industrial manufacturing in South Korea use nonwoven felt for trim, acoustic and filtration work, against a specification set by the end customer.',
    asks: 'the end-customer specification, and approval of a sample before bulk',
  },
  {
    slug: 'australia-nonwoven-felt-supplier',
    name: 'Australia',
    short: 'Australia',
    buyers: 'Australian importers',
    region: 'Asia-Pacific',
    ports: ['Sydney (Port Botany)', 'Melbourne', 'Brisbane', 'Fremantle'],
    focus: ['geotextile', 'industrial'],
    note: 'Road, rail, mining and large-scale civil works make geotextile the main grade for Australian buyers, who also use industrial felt for processing.',
    asks: 'the project specification, roll size for site handling, and which port is nearest the site',
  },
  {
    slug: 'new-zealand-nonwoven-felt-supplier',
    name: 'New Zealand',
    short: 'New Zealand',
    buyers: 'New Zealand importers',
    region: 'Asia-Pacific',
    ports: ['Auckland', 'Tauranga'],
    focus: ['geotextile', 'industrial'],
    note: 'Civil, roading, drainage and landscape works use geotextile in New Zealand, often in smaller consignments that benefit from combining grades.',
    asks: 'how several grades can be combined into one smaller consignment',
  },
  {
    slug: 'south-africa-nonwoven-felt-supplier',
    name: 'South Africa',
    short: 'South Africa',
    buyers: 'South African importers',
    region: 'Africa',
    ports: ['Durban', 'Cape Town', 'Gqeberha'],
    focus: ['geotextile', 'industrial'],
    note: 'Mining, roads and civil works shape demand in South Africa, where geotextile and protective felt are the grades buyers ask about most.',
    asks: 'the GSM and puncture resistance the application needs, and which port serves the site',
  },
  {
    slug: 'kenya-nonwoven-felt-supplier',
    name: 'Kenya',
    short: 'Kenya',
    buyers: 'Kenyan importers',
    region: 'Africa',
    ports: ['Mombasa'],
    focus: ['geotextile', 'industrial'],
    note: 'Road, rail and drainage projects in Kenya use geotextile, and sea cargo normally arrives through the port of Mombasa.',
    asks: 'the GSM and roll width the project specifies, and how rolls are packed for the haul inland from Mombasa',
  },
  {
    slug: 'nigeria-nonwoven-felt-supplier',
    name: 'Nigeria',
    short: 'Nigeria',
    buyers: 'Nigerian importers',
    region: 'Africa',
    ports: ['Lagos (Apapa and Tin Can)', 'Onne'],
    focus: ['geotextile', 'industrial'],
    note: 'Road, drainage and erosion-control works in Nigeria use geotextile, and most sea cargo arrives through the Lagos ports or Onne.',
    asks: 'the GSM and roll width the project specifies, and the documentation the destination port requires',
  },
  {
    slug: 'nepal-nonwoven-felt-supplier',
    name: 'Nepal',
    short: 'Nepal',
    buyers: 'Nepali importers',
    region: 'Asia-Pacific',
    ports: ['Kolkata / Haldia (transit)', 'Birgunj'],
    focus: ['geotextile', 'industrial'],
    note: 'Nepal is landlocked, so cargo from India moves overland, or by sea to Kolkata and then onward by road, which makes roll size and packing matter for the journey.',
    asks: 'the roll size and packing that suit the overland route, and the transit documents the order needs',
  },
  {
    slug: 'sri-lanka-nonwoven-felt-supplier',
    name: 'Sri Lanka',
    short: 'Sri Lanka',
    buyers: 'Sri Lankan importers',
    region: 'Asia-Pacific',
    ports: ['Colombo'],
    focus: ['geotextile', 'apparel-footwear', 'industrial'],
    note: 'Civil works and a large apparel and footwear sector in Sri Lanka use geotextile and nonwoven components, with sea cargo normally arriving at Colombo.',
    asks: 'the GSM, width and fibre the application needs, and the documentation for Colombo',
  },
  {
    slug: 'bangladesh-nonwoven-felt-supplier',
    name: 'Bangladesh',
    short: 'Bangladesh',
    buyers: 'Bangladeshi importers',
    region: 'Asia-Pacific',
    ports: ['Chattogram', 'Mongla'],
    focus: ['geotextile', 'apparel-footwear', 'industrial'],
    note: 'River, road and embankment works in Bangladesh use geotextile and its garment and footwear sector uses nonwoven components, with cargo arriving by sea at Chattogram or Mongla, or overland from India.',
    asks: 'the GSM, width and fibre the application needs, and the route and documentation for the port or land border',
  },
];

/* ── Markets managed in the /hq panel ─────────────────────────────────────
 * The 27 markets above are always part of the site. The panel can pause or
 * draft one (it then disappears at the next build), change an active one's
 * region, ports or note, and add markets of its own, which get plain, honest
 * defaults. Deleting a built-in market in the panel does not remove it; pause
 * it instead. */
const SUFFIX = '-nonwoven-felt-supplier';
const ALL_AREAS = ['geotextile', 'automotive', 'apparel-footwear', 'industrial'];

const fromPanel = (r) => {
  const base = STATIC_MARKETS.find((m) => m.slug === `${r.slug}${SUFFIX}`);
  const ports = Array.isArray(r.ports) && r.ports.length ? r.ports : base?.ports ?? [];
  return {
    slug: `${r.slug}${SUFFIX}`,
    // A catch-all entry is not a country, and the panel does not know that:
    // its name and flag come from the built-in entry, so a panel record
    // cannot put "South America" back as a destination of South America.
    name: base?.catchAll ? base.name : r.name,
    catchAll: base?.catchAll ?? false,
    short: base?.short ?? r.name,
    buyers: base?.buyers ?? `${r.name} importers`,
    region: REGIONS.includes(r.region) ? r.region : base?.region ?? 'Europe',
    ports,
    focus: base?.focus ?? ALL_AREAS,
    note:
      r.note ||
      base?.note ||
      `Buyers in ${r.name} source needle punched and thermal bonded nonwoven felt and geotextile, made to specification and shipped from India.`,
    asks:
      base?.asks ??
      'the specification, destination port and documentation their order needs',
  };
};

const panelMarkets = Array.isArray(remote.markets) ? remote.markets : [];
const hidden = new Set(
  (Array.isArray(remote.hiddenMarkets) ? remote.hiddenMarkets : []).map(
    (slug) => `${slug}${SUFFIX}`
  )
);

/** The 27 built-in markets always stay, unless the panel has paused or drafted
 *  one. A market the panel has active replaces the built-in entry's ports,
 *  region and note; a market that is only in the panel is added. */
export const markets = [
  ...STATIC_MARKETS.filter(
    (m) =>
      !hidden.has(m.slug) &&
      !panelMarkets.some((r) => `${r.slug}${SUFFIX}` === m.slug)
  ),
  ...panelMarkets.map(fromPanel),
].sort((a, b) => a.name.localeCompare(b.name));

export const marketBySlug = (slug) => markets.find((m) => m.slug === slug);

export const marketsIn = (region) => markets.filter((m) => m.region === region);

/**
 * Region landing pages. These replaced 32 near-identical per-country pages:
 * measured against each other, the country pages shared 63.7% of their main
 * content and 394 five-word phrases were identical across all 32 — the
 * pattern Google calls a doorway. The country data below is not thrown away;
 * it is what gives each region page its substance, as a real table of
 * destinations, ports and what buyers there ask first.
 *
 * Old country URLs 301 to their region page (REDIRECTS in server/site.js).
 */
export const REGION_PAGES = [
  {
    slug: 'middle-east-nonwoven-felt-supplier',
    region: 'Middle East',
    name: 'the Middle East',
    short: 'the Middle East',
    buyers: 'Middle East importers',
    // Region-specific section and questions, so this page is more than the
    // shared template. Site conditions are general engineering knowledge;
    // nothing here is a test figure or a certification.
    context: {
      h: 'Geotextile and felt on Gulf sites.',
      p: [
        '**Heat and sunlight.** Polypropylene is sensitive to prolonged UV exposure, and on Gulf sites the sun is strong all year. Rolls are best kept in their wrap, off the ground and out of direct sun until they are laid, and the geotextile covered with fill soon after. Polyester also holds its properties to a higher temperature than polypropylene — see [polyester vs polypropylene](/guides/polyester-vs-polypropylene-nonwoven).',
        '**Sand and sabkha ground.** Loose sand and soft, saline sabkha soils are common under Gulf roads, yards and platforms. A needle punched geotextile laid between the ground and the fill keeps the two apart; the GSM follows the fill and the traffic on top, as set out in [geotextile GSM for road construction](/guides/geotextile-gsm-for-road-construction-india).',
        '**Buildings, HVAC and plant rooms.** Large building and district-cooling projects use needle punched felt for acoustic and thermal insulation in ducts, plant rooms, generator enclosures and partitions. Near hot equipment polyester is usually chosen, and any facing is laminated by the insulation maker; see [acoustic and thermal insulation felt](/products/automotive/acoustic-thermal-insulation-felt). Fire performance is set by the building code for the complete assembly, so test the finished build-up.',
        '**Local use or re-export.** Many orders landing at Jebel Ali move on to other Gulf countries. Say which it is when you enquire, so the documents match the final destination; the [HS code guide](/guides/hs-code-nonwoven-felt-geotextile) covers how nonwoven felt and geotextile are classified.',
      ],
    },
    faqs: [
      {
        q: 'How should geotextile rolls be stored on a Gulf site?',
        a: 'In their wrap, off the ground and out of direct sun until they are laid, then covered with fill soon after. Polypropylene is sensitive to prolonged UV exposure, so follow your project’s installation details for exposure limits.',
      },
      {
        q: 'Which geotextile is used over sabkha or loose sand?',
        a: 'A needle punched nonwoven geotextile, laid between the ground and the fill as a separation and filtration layer. The GSM depends on the fill and the traffic; send the project specification and we will quote against it.',
      },
      {
        q: 'Do you supply insulation felt for HVAC and building projects in the Gulf?',
        a: 'Yes, needle punched acoustic and thermal felt in rolls, usually polyester near heat. Facings and fire testing of the finished assembly are done by the insulation maker or contractor; tell us the thickness and density the design needs.',
      },
    ],
  },
  {
    slug: 'asia-pacific-nonwoven-felt-supplier',
    region: 'Asia-Pacific',
    name: 'Asia-Pacific',
    short: 'Asia-Pacific',
    buyers: 'Asia-Pacific importers',
    // Region-specific section and questions. General shipping and site
    // knowledge only; no certification, price or test figure is claimed.
    context: {
      h: 'One region, very different buyers.',
      p: [
        '**Nepal and Bangladesh: river, hill and overland.** Monsoon floods, river erosion and hill-road slips drive much of the geotextile demand here. Geobags of nonwoven geotextile are used for riverbank protection, and slopes on hill roads need a filter behind stone or gabions; see the [geobag fabric guide](/guides/geobag-fabric-nonwoven-geotextile-india) and [hill slope protection](/guides/geotextile-hill-slope-protection-india). Goods for Nepal move by road from India, through Kolkata or Haldia when they come by sea, and to the Birgunj side when they come overland; Bangladesh is served by sea through Chattogram or Mongla, or across the land border. Say which route your importer uses, because the documents differ.',
        '**Sri Lanka and Bangladesh: garment and footwear makers.** Apparel and footwear factories here buy nonwoven for shoulder pads, linings and shoe components, usually against a sample from the brand. See [shoulder pad nonwoven](/guides/shoulder-pad-nonwoven-fabric-india) and [nonwoven for footwear and apparel](/guides/nonwoven-fabric-for-footwear-and-apparel).',
        '**Australia and New Zealand: their own test series and strict biosecurity.** Projects often cite the Australian AS 3706 series of geotextile test methods alongside ISO; tell us which methods your specification names. Imports are checked for biosecurity, and timber packing must meet the ISPM 15 treatment rule. Our standard packing, poly bag on a paper core or HDPE wrap, uses no timber; if your receiver needs pallets, say so and they will be ISPM 15 marked. Our [test methods guide](/guides/geotextile-test-methods-explained) explains the common tests.',
        '**Japan and South Korea: component makers.** Automotive and industrial buyers usually approve a sample against a written specification for weight, thickness and finish, then expect bulk to match it. Expect a sample round before the first order; see [how to test a nonwoven felt sample](/guides/how-to-test-a-nonwoven-felt-sample).',
      ],
    },
    faqs: [
      {
        q: 'Can you deliver geotextile to Nepal by road?',
        a: 'Yes, goods for Nepal travel by road from India. Tell us whether your importer clears at the Birgunj side or another border point, and which documents they need, before production.',
      },
      {
        q: 'Does your packing meet Australian biosecurity rules?',
        a: 'Our standard packing is a poly bag on a paper core or HDPE wrap, with no timber. If pallets are needed they must carry the ISPM 15 treatment mark; tell us and we will arrange it. Your customs broker confirms any other import conditions.',
      },
      {
        q: 'Which geotextile is used for geobags in Bangladesh river works?',
        a: 'A needle punched nonwoven geotextile, set by the project design for bag size, fill and river conditions. Send the design values and we quote against them; see our [geobag fabric guide](/guides/geobag-fabric-nonwoven-geotextile-india).',
      },
    ],
  },
  {
    slug: 'europe-nonwoven-felt-supplier',
    region: 'Europe',
    name: 'Europe',
    short: 'Europe',
    buyers: 'European importers',
    // Region-specific section and questions. Standards and conditions are
    // general knowledge; nothing here claims a certification or a test result.
    context: {
      h: 'Buying for European projects and plants.',
      p: [
        '**Standards and test values.** European civil-engineering contracts usually name the geotextile standard and the values it must meet. The EN 13249 to EN 13257 series covers geotextiles part by part, by application: roads, railways, earthworks, drainage, erosion control, reservoirs, canals, tunnels and landfill. Confirm with your engineer which part applies and which test values and conformity paperwork the contract asks for, and tell us before production. We cannot quote a figure from a test nobody has run on the material you are buying; see [how to test a nonwoven felt sample](/guides/how-to-test-a-nonwoven-felt-sample) and [export documents](/guides/export-documents-nonwoven-geotextile-india).',
        '**UK and EU are separate markets.** Conformity requirements and paperwork can differ between the United Kingdom and the EU. Say which one the goods are for when you enquire, so the documents match the destination.',
        '**Cold ground.** In Nordic and Alpine projects a spring thaw leaves a soft, wet subgrade, which is where a separation layer earns its place. The GSM follows the fill and the traffic above it; see [geotextile GSM for road construction](/guides/geotextile-gsm-for-road-construction-india).',
        '**Component makers.** Automotive, footwear and industrial buyers in Germany, Poland, Italy and Spain typically write down fibre, GSM, thickness tolerance and colour, and approve a sample before an order. Agree the tolerance in writing before production, as set out in the [sample guide](/guides/how-to-test-a-nonwoven-felt-sample), and read how weight and thickness relate in [GSM in nonwoven fabric](/guides/gsm-in-nonwoven-fabric).',
      ],
    },
    faqs: [
      {
        q: 'Which standard do European geotextile tenders refer to?',
        a: 'Usually the EN 13249 to EN 13257 series, one part for each application such as roads, railways, drainage or landfill. Confirm the part and the current edition with your project engineer, and send us the values the contract requires.',
      },
      {
        q: 'Is the paperwork the same for the UK and the EU?',
        a: 'Not necessarily. Requirements can differ, so tell us the destination country when you enquire and which documents your customs broker or the contract asks for.',
      },
      {
        q: 'Can you hold a tight tolerance on GSM and thickness?',
        a: 'No nonwoven is identical from roll to roll, so agree the tolerance you will accept in numbers before production and approve a sample as the reference. Tell us the tolerance your process needs and we will confirm what can be supplied.',
      },
    ],
  },
  {
    slug: 'africa-nonwoven-felt-supplier',
    region: 'Africa',
    name: 'Africa',
    short: 'Africa',
    buyers: 'African importers',
    // Region-specific section and questions. General project and shipping
    // knowledge only; no certification, price or test figure is claimed.
    context: {
      h: 'Shipping geotextile and felt to African projects.',
      p: [
        '**Long inland hauls.** Much sea cargo lands at a coastal port and then travels a long way by road or rail to the site. Rolls should arrive intact, so say how far the site is from the port when you enquire. We pack rolls in poly bag on a paper core or in HDPE wrap; tell us if the route or the storage calls for more protection, and see [export documents](/guides/export-documents-nonwoven-geotextile-india).',
        '**Rains and erosion.** Road, drainage and embankment works often run through a wet season, when a soft subgrade and washed-out slopes are the usual problems. A needle punched geotextile separates the ground from the fill and filters water; the GSM follows the fill and the traffic, as set out in [geotextile GSM for road construction](/guides/geotextile-gsm-for-road-construction-india). Keep rolls wrapped and off the ground until they are laid.',
        '**Mining and heavy plant.** Mining and haul-road work puts angular stone and heavy axles on the fabric, which usually points to heavier grades and a puncture value the design states. Send the specification and we quote against it; we do not quote a figure from a test that has not been run on the material you are buying.',
        '**Paperwork by destination.** Import rules differ from one African country to the next, and some ask for inspection or conformity papers before shipment. Ask your importer or clearing agent which documents the destination port needs and tell us before production; the [HS code guide](/guides/hs-code-nonwoven-felt-geotextile) covers how nonwoven felt and geotextile are classified.',
      ],
    },
    faqs: [
      {
        q: 'How are rolls packed for shipment to Africa?',
        a: 'In poly bag on a paper core or in HDPE wrap, as standard. If the route to site is long or storage is outdoors, tell us and we will agree extra protection before dispatch.',
      },
      {
        q: 'Which geotextile is used on soft or wet ground in African road projects?',
        a: 'A needle punched nonwoven geotextile laid between the ground and the fill as a separation and filtration layer. The GSM depends on the fill and the traffic; send the project specification and we will quote against it.',
      },
      {
        q: 'Do you know which documents my country needs?',
        a: 'Import rules differ by country, so ask your importer or clearing agent which documents the destination asks for and send us the list. We then prepare the shipping documents to match.',
      },
    ],
  },
  {
    slug: 'north-america-nonwoven-felt-supplier',
    region: 'North America',
    name: 'North America',
    short: 'North America',
    buyers: 'North American importers',
    // Region-specific section and questions. General knowledge of US and
    // Canadian practice, hedged; no certification or compliance is claimed.
    context: {
      h: 'Specifications, units and domestic-content rules.',
      p: [
        '**Specifications are written in MARVs and ASTM methods.** US highway work commonly follows AASHTO M288 and state DOT specifications, which give minimum average roll values (MARVs) measured by ASTM methods such as grab tensile, CBR puncture, AOS and permittivity. Many state agencies also keep an approved-products list. A datasheet of typical values does not answer a MARV specification, so send the exact values and methods; our [geotextile test methods guide](/guides/geotextile-test-methods-explained) explains each one. Canadian work follows provincial and municipal specifications; send the one your contract names.',
        '**Weights in ounces, widths in feet.** US buyers often state geotextile weight in ounces per square yard. 1 oz/yd² is about 33.9 g/m², so an 8 oz fabric is roughly 271 GSM ([GSM to oz/yd² converter](/guides/gsm-to-oz-geotextile-conversion)). Our 5.0–5.2 m roll width is about 16.4–17.1 ft, and the standard 50 m roll is about 164 ft. Tell us which units your drawing uses and we quote in both.',
        '**Domestic-content rules on public projects.** Federally funded US infrastructure can carry Buy America requirements that limit imported construction materials, and some state and provincial projects have similar rules. Check with the contractor whether the project allows imported geotextile before you ask for a quote; private, commercial and industrial work is usually not affected.',
        '**Automotive and industrial buyers in Mexico and the US.** Component makers in the vehicle supply chain buy felt for carpets, trunk liners and insulation against a part drawing and an approved sample. See [automotive felt for OEM interiors](/guides/automotive-felt-oem-interiors-india) and [automotive NVH felt](/guides/automotive-nvh-felt-guide).',
      ],
    },
    faqs: [
      {
        q: 'What is 8 oz geotextile in GSM?',
        a: 'About 271 GSM. One ounce per square yard is about 33.9 g/m², so 4 oz is about 136 GSM, 6 oz about 203 GSM and 10 oz about 339 GSM. The [GSM to oz converter](/guides/gsm-to-oz-geotextile-conversion) does any value. Always check the strength and puncture values the specification asks for as well, because weight alone does not set performance.',
      },
      {
        q: 'Can imported geotextile be used on US government projects?',
        a: 'It depends on the project. Federally funded infrastructure can carry Buy America requirements that limit imported materials. Ask the contractor or the agency before quoting; private and industrial projects are usually not restricted in this way.',
      },
      {
        q: 'Can you meet an AASHTO M288 class?',
        a: 'Send the class, application and the MARVs your contract lists. We will tell you which grade to consider and what test evidence can be provided for your order; we do not claim compliance for material that has not been tested to that specification.',
      },
    ],
  },
  {
    slug: 'south-america-nonwoven-felt-supplier',
    region: 'South America',
    name: 'South America',
    short: 'South America',
    buyers: 'South American importers',
    // Region-specific section and questions. General project and shipping
    // knowledge only; no certification, price or test figure is claimed.
    context: {
      h: 'Mines, mountains and two coasts.',
      p: [
        '**Mining in Chile and Peru.** Heap leach pads, tailings facilities and process ponds are lined with geomembrane, and a needle punched geotextile cushions the liner against angular stone above and below. These are designed systems: the design sets the cushion grade, often by a puncture or protection value. See [geotextile vs geomembrane](/guides/geotextile-vs-geomembrane) and [geotextile for landfill and mining](/guides/geotextile-landfill-mining-india).',
        '**Andes roads and tropical rain.** Mountain roads in Peru, Colombia and Chile, and heavy rain in Colombia and Brazil, make slope failures and washouts common. A nonwoven geotextile works as the filter behind stone, gabions and drains; see [hill slope protection](/guides/geotextile-hill-slope-protection-india) and [gabions and stone pitching](/guides/geotextile-gabion-stone-pitching-india).',
        '**Pacific or Atlantic port.** Cargo for Chile and Peru lands at Pacific ports such as San Antonio, Valparaíso and Callao; Brazil is served through Atlantic ports such as Santos, Paranaguá and Itajaí; Colombia has both, Cartagena on the Caribbean and Buenaventura on the Pacific. Name the port nearest the site, since the routing and transit time differ.',
        '**The importer drives the paperwork.** Import processes in the region usually depend on the importer\'s registration and its customs broker, and some countries check classification closely. Ask your broker which documents and HS classification they want and send us the list before production; see [export documents](/guides/export-documents-nonwoven-geotextile-india) and the [HS code guide](/guides/hs-code-nonwoven-felt-geotextile).',
      ],
    },
    faqs: [
      {
        q: 'Do you supply geotextile for heap leach pads and tailings ponds?',
        a: 'We supply the needle punched nonwoven used as the cushion and protection layer with the geomembrane, to the grade the design sets. We do not supply the geomembrane. Send the liner design and protection values and we quote against them.',
      },
      {
        q: 'Which port should I name for a South American order?',
        a: 'The one nearest your site that your importer uses: for example San Antonio or Valparaíso for central Chile, Callao for Peru, Santos or Paranaguá for southern Brazil, Cartagena or Buenaventura for Colombia.',
      },
      {
        q: 'Who prepares the import documents in Brazil or Chile?',
        a: 'Your importer and its customs broker decide what is needed; we prepare the export documents to match. Send their list before production so the invoice, packing list and HS code agree with what they will declare.',
      },
    ],
  },
];

export const regionBySlug = (slug) =>
  REGION_PAGES.find((r) => r.slug === slug) || null;

/** The region page an old country slug now points at. */
export const regionForMarketSlug = (slug) => {
  const m = markets.find((x) => x.slug === slug);
  return m ? REGION_PAGES.find((r) => r.region === m.region) || null : null;
};

/** Every business area bought anywhere in the region, in catalogue order. */
export const regionFocus = (region) => [
  ...new Set(marketsIn(region).flatMap((m) => m.focus)),
];

/** Title stays under the 65-character limit once the brand is appended. */
export const regionSeo = (r) => ({
  title: `Nonwoven Felt from India: ${r.short === 'the Middle East' ? 'Middle East' : r.short}`,
  description:
    `Needle punched and thermal bonded nonwoven felt and geotextile shipped from India to ${marketsIn(r.region).length} markets in ${r.name}. Ports, grades and what buyers ask first.`,
});

/** Page title (before the brand is appended) and meta description. */
/** Overseas buyers search "<product> supplier from India" and "<product> supplier <country>",
 *  so the title carries both. The long form is used only when it fits the 65-character limit
 *  once the brand suffix is added. */
export const marketSeo = (m) => {
  const long = `Nonwoven Felt Supplier from India to ${m.short}`;
  const head = `Nonwoven felt and geotextile supplier from India for ${m.buyers}.`;
  const tails = [
    ' Needle punched, thermal bonded, 100–1200 GSM, made to specification. Samples on request.',
    ' 100–1200 GSM, made to specification. Samples on request.',
  ];
  return {
    title: long.length <= 47 ? long : `Nonwoven Felt from India to ${m.short}`,
    description: head + (tails.find((t) => (head + t).length <= 160) || tails[1]),
  };
};

export const EXPORT_SEO = {
  title: 'Exports: Nonwoven Felt from India',
  description:
    `Exports of needle punched and thermal bonded nonwoven felt and geotextile from India to ${markets.length} markets. Specification, sampling, production, packing and shipping.`,
};

/** The export process, shown on the hub and on every market page. */
export const EXPORT_STEPS = [
  {
    title: 'Specification',
    text: 'We confirm the fibre, GSM, thickness, width, colour, quantity and destination requirements with you.',
  },
  {
    title: 'Sampling',
    text: 'Samples are available on request, so the material can be tried in your own process before bulk.',
  },
  {
    title: 'Production',
    text: 'Bulk production is made against the specification agreed with you, at our manufacturing partner’s factory in Jaipur.',
  },
  {
    title: 'Packing & documentation',
    text: 'Export packing and the documentation your destination and customs broker ask for, agreed with each order.',
  },
  {
    title: 'Shipping',
    text: 'Dispatch is coordinated to your port, with status communication through to delivery.',
  },
];
