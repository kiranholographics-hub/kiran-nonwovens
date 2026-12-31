/**
 * Buyer's guides — the long-form, informational pages that answer what an
 * importer, specifier or product developer types into a search box *before*
 * they know which supplier they want.
 *
 * Written from two sources only: (1) what the company's own catalogue already
 * says about its plant and products (100–1200 GSM, roll widths 5.0–5.2 m,
 * needle punched + thermal bonded, PP / polyester / viscose / blends, made to
 * order, samples on request), and (2) well-established, general nonwoven
 * knowledge. Nothing claims a certification, founding year, capacity, lead
 * time, minimum order or price — those are pending from the company.
 *
 * Markup inside strings: [text](/path) becomes an internal link.
 * Pure data, no imports — the prerender step and the smoke test import it in
 * Node.
 */

export const GUIDES_PUBLISHED = '2026-10-07';

export const guides = [
  {
    slug: 'needle-punched-vs-thermal-bonded-nonwoven',
    title: 'Needle punched vs thermal bonded nonwoven: how to choose',
    seoTitle: 'Needle Punched vs Thermal Bonded Nonwoven',
    description:
      'How needle punched and thermal bonded nonwovens are made, how they differ in density, loft and finish, and which one suits your application.',
    readMins: 5,
    intro:
      'Both processes turn loose fibre into a fabric without weaving or knitting, but they hold the fibre together in different ways — and that changes how the finished roll behaves. This guide explains how each works and how to choose between them.',
    keyPoints: [
      'Needle punching tangles fibres mechanically with barbed needles; thermal bonding fuses low-melt fibre with heat. Neither needs glue.',
      'Needle punched felt is usually denser, firmer and more stable, so it is the usual choice for geotextile, automotive and filter felt.',
      'Thermal bonded material is usually lighter, loftier and softer, and suits padding and linings; it needs low-melt fibre in the blend.',
      'A web can be needle punched and then heat-set to combine both.',
    ],
    sections: [
      {
        h: 'How needle punching works',
        p: [
          'Fibres are first carded into a web. The web then passes under boards of barbed needles that punch through it many times. Each stroke drags fibres from the surface down into the body of the web, tangling them mechanically. No adhesive and no heat are needed to hold the fabric together.',
          'Because the needling can be set lightly or heavily, density and thickness are controlled directly by the process. That is why needle punching is the usual route to dense, dimensionally stable felts.',
        ],
      },
      {
        h: 'How thermal bonding works',
        p: [
          'In thermal bonding the web includes low-melt fibre. When the web passes through heat, the low-melt fibre softens and fuses where fibres cross, then locks the structure as it cools. The bond comes from the fibre itself, so no chemical binder is needed.',
          'The result is generally a lighter, loftier and softer material with a clean surface, which is why it is chosen where feel and resilience matter.',
        ],
      },
      {
        h: 'The two processes side by side',
        table: {
          head: ['', 'Needle punched', 'Thermal bonded'],
          rows: [
            ['How fibres are held', 'Mechanically entangled by barbed needles', 'Low-melt fibre fused by heat'],
            ['Typical character', 'Dense, firm, dimensionally stable', 'Lighter, loftier, softer'],
            ['Density and thickness set by', 'How heavily the web is needled', 'Web weight and how it is heated'],
            ['Fibre choice', 'Wide — most fibres can be needled', 'Needs low-melt fibre in the blend'],
            ['Common uses', 'Geotextiles, automotive and NVH felt, filter felt, carpet backing, packaging felt', 'Padding, linings and products that need a soft, resilient, clean surface'],
          ],
        },
      },
      {
        h: 'Which one should you choose?',
        p: [
          'Start from the job the material has to do. If it will carry load, resist abrasion or hold its shape — under a road, in a vehicle floor, in a filter bag — a needle punched felt is the usual choice. If softness, loft and a clean face are the priority, thermal bonding is worth considering.',
          'Fibre matters too. Thermal bonding depends on low-melt fibre being in the blend, which narrows the fibre options; needle punching works with a wider range. If you are unsure, describe the application in an [enquiry](/contact#enquiry) and we will recommend a material — samples are available on request.',
        ],
      },
      {
        h: 'What Kiran Nonwovens makes',
        p: [
          'Kiran Nonwovens produces both needle punched and thermal bonded nonwovens, from 100 to 1200 GSM in roll widths of 5.0–5.2 m. Needle punching is the process behind our [geotextiles](/products/geotextile), automotive felt and most of the range; see [how it is made](/manufacturing) for the manufacturing capability.',
          'Seen "airlay" listed next to "needle punched"? Airlay is a way of forming the web before it is bonded, not a rival to needle punching; our [airlay vs needle punch guide](/guides/airlay-vs-needle-punch-nonwoven) explains.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is needle punched nonwoven stronger than thermal bonded?',
        a: 'It depends on the fibre, the weight and the construction, so there is no single answer. Needle punched felts are typically dense and dimensionally stable, which is why they are the usual choice for geotextiles and automotive felt. Tell us the strength or stability your application needs and we will confirm what suits it.',
      },
      {
        q: 'Do these fabrics use glue or chemical binder?',
        a: 'Neither process needs a chemical adhesive to hold the web together. Needle punching entangles the fibres mechanically; thermal bonding fuses low-melt fibre with heat. A fabric can still be laminated or bonded to another layer as a separate step.',
      },
      {
        q: 'Does Kiran Nonwovens offer both processes?',
        a: 'Yes. We supply needle punched and thermal bonded nonwovens in polyester, PP (virgin and recycled), viscose and custom blends, and develop custom materials where no standard product fits.',
      },
      {
        q: 'Which is better for insulation and padding?',
        a: 'Thermal bonded nonwoven is often chosen for lofty, resilient padding and wadding, because heat-set low-melt fibre holds an open, springy structure. Needle punched felt is denser, so it is common where a firmer insulation layer is needed, such as automotive felt. The thickness and density your part needs decide.',
      },
      {
        q: 'Which one is used for geotextile?',
        a: 'Nonwoven geotextiles for roads, drains and liner protection are usually needle punched, because the entangled structure is tough, permeable and stays stable under load. See our [nonwoven geotextile guide](/guides/nonwoven-geotextile-guide) for the uses.',
      },
      {
        q: 'Can a fabric be both needle punched and thermal bonded?',
        a: 'Yes. A web can be needle punched and then heat-set, combining mechanical entanglement with thermal bonding to adjust stiffness, surface and stability. Tell us the property you need and we will suggest a construction to sample.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'automotive/automotive-needle-punched-felt',
      'industrial/customised-nonwoven-solutions',
    ],
    relatedGuides: [
      'nonwoven-manufacturers-in-india',
      'gsm-in-nonwoven-fabric',
      'nonwoven-fabric-for-footwear-and-apparel',
      'non-woven-felt-meaning-and-uses',
      'airlay-vs-needle-punch-nonwoven',
    ],
  },

  {
    slug: 'gsm-in-nonwoven-fabric',
    title: 'GSM in nonwoven fabric: what it means and how to choose',
    seoTitle: 'What Is GSM in Nonwoven Fabric?',
    description:
      'GSM means grams per square metre. What it tells you about nonwoven felt and geotextile, why it is not thickness, and how to pick the right GSM.',
    readMins: 4,
    intro:
      'GSM is the first number on almost every nonwoven enquiry, and the one most often misunderstood. Here is what it measures, what it does not, and how to specify it so the quote you receive matches the material you need.',
    keyPoints: [
      'GSM is grams per square metre: the weight of the fabric, not its thickness.',
      'Two fabrics with the same GSM can differ in thickness and density, so specify GSM and thickness together.',
      'Heavier is not automatically better: choose the lightest weight that reliably does the job.',
      'Agree a GSM tolerance with the supplier when you order.',
    ],
    sections: [
      {
        h: 'What GSM means',
        p: [
          'GSM stands for grams per square metre: the weight of one square metre of the fabric. A 200 GSM felt weighs 200 grams for every square metre of roll. It is a measure of weight, not of thickness. In US units that is about 5.9 oz per square yard; see [GSM to oz/yd²](/guides/gsm-to-oz-geotextile-conversion).',
          'Kiran Nonwovens makes nonwovens across a 100–1200 GSM range, so the same production range covers light linings and padding as well as heavy felt and geotextile.',
        ],
      },
      {
        h: 'GSM, thickness and density are three different numbers',
        p: [
          'Thickness is measured in millimetres. Density is how much fibre is packed into that thickness. Two fabrics with the same GSM can have different thicknesses depending on the fibre, the needling or bonding, and how much loft is left in the web. The arithmetic that links the three, with a calculator, is in [felt thickness vs GSM](/guides/felt-thickness-vs-gsm).',
          'That is why a good specification gives GSM and thickness together — and, where it matters, the density or the feel you are after (soft and lofty, or firm and dense).',
        ],
      },
      {
        h: 'Heavier is not automatically better',
        p: [
          'More GSM usually means more fibre, so more cost per square metre, and often a stiffer fabric that is harder to cut, stitch or mould. The right weight is the lightest one that reliably does the job: enough to cushion, filter, insulate or protect, without adding cost or bulk you do not need.',
          'As a rough guide, light weights suit linings and padding, mid-range weights suit many interior felts and geotextiles, and heavy weights suit applications that need cushioning, abrasion resistance or long service under load. The real number comes from your requirement, not a rule of thumb.',
        ],
      },
      {
        h: 'Agree a tolerance',
        p: [
          'Nonwovens vary slightly in weight across the width and along the roll. Agree the tolerance you can accept — for example a plus-or-minus percentage on GSM — when you place the order, so both sides measure against the same target.',
        ],
      },
      {
        h: 'What to tell your supplier',
        list: [
          'The application — what the material will be used for',
          'Target GSM and the tolerance you can accept',
          'Thickness, and how you want it measured',
          'Fibre — polyester, PP (virgin or recycled), viscose or a blend',
          'Roll width, roll length and colour',
          'Quantity per order or per month',
        ],
        p: [
          'If you do not know the GSM yet, describe the application and send a sample of what you use today; we can work back from it. You can start on the [contact page](/contact#enquiry) or try the [Spec Finder](/#spec-finder) on the home page.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What GSM range does Kiran Nonwovens make?',
        a: 'Our nonwovens are made across a 100–1200 GSM range, in roll widths of 5.0–5.2 m. GSM, thickness, width, density, fibre blend, colour and roll length are set for each order.',
      },
      {
        q: 'Does a higher GSM mean a stronger fabric?',
        a: 'Not always. Strength depends on the fibre, the process and the construction as well as the weight. Two fabrics at the same GSM can perform differently, so give us the property you need — cushioning, filtration, tear resistance, insulation — and not only the number.',
      },
      {
        q: 'Can I get a nonwoven made to a specific GSM?',
        a: 'Yes. Every material is produced to the buyer’s specification. Send your target GSM, thickness and width in an enquiry and we will confirm exact figures with the quote.',
      },
    ],
    relatedProducts: [
      'industrial/customised-nonwoven-solutions',
      'industrial/packaging-protective-felt',
      'apparel-footwear/shoulder-pad-nonwoven-fabric',
    ],
    relatedGuides: ['floor-protection-felt-roll-india', 'hs-code-nonwoven-felt-geotextile', 'needle-punched-vs-thermal-bonded-nonwoven', 'carpet-backing-and-underlay-felt', 'geotextile-roll-weight-and-coverage', 'felt-ka-gsm-kaise-nikale', 'airlay-vs-needle-punch-nonwoven'],
  },

  {
    slug: 'nonwoven-geotextile-guide',
    title: 'Nonwoven geotextile: functions, uses and how to specify',
    seoTitle: 'Non Woven Geotextile Uses and Functions',
    description:
      'Uses of non woven geotextile in roads, railways, drains, walls, canals and landfills, the five jobs it does, how to choose the grade, and what to specify.',
    readMins: 9,
    updated: '2026-11-07',
    intro:
      'A nonwoven geotextile is a permeable fabric laid in or on the ground to make a structure work better and last longer. This guide covers the jobs it does, where it is used, and the details to settle before you order.',
    keyPoints: [
      'A nonwoven geotextile is a permeable, felt-like fabric laid in or on the ground; most are needle punched from polypropylene or polyester fibre.',
      'It does five jobs: separation, filtration, drainage, protection and erosion control.',
      'Typical uses: under roads and railway ballast, around drains and pipes, behind retaining walls, on slopes, and under canal, pond and landfill liners.',
      'To order, give the function, fibre, GSM and thickness, roll size and any strength or permeability values your design requires.',
    ],
    sections: [
      {
        h: 'What a nonwoven geotextile is',
        p: [
          'Needle punched geotextiles are made from polypropylene or polyester fibre that is carded into a web and mechanically entangled with barbed needles. The result is a thick, felt-like fabric that lets water pass through while holding soil in place.',
          'That felt-like structure is what suits it to the jobs below. It is permeable, it cushions, and it has a wide, consistent surface that fine soil cannot easily wash through.',
        ],
      },
      {
        h: 'The jobs a geotextile does',
        list: [
          'Separation — keeps a soft subgrade and the aggregate above it from mixing, so the road or platform keeps its designed thickness.',
          'Filtration — lets water pass while retaining soil particles, so a drain does not clog with fines.',
          'Drainage — carries water through and, in thicker grades, along the plane of the fabric.',
          'Protection — cushions a membrane, pipe or cable against stones, backfill and abrasion.',
          'Erosion control — holds soil under rock or on a slope while water flows through.',
        ],
        p: [
          'Where a project also needs the fabric to add tensile strength, confirm the required strength against the project design before choosing a grade.',
        ],
      },
      {
        h: 'Uses of non woven geotextile',
        table: {
          head: ['Use', 'Main job', 'Read more'],
          rows: [
            ['Roads and pavements', 'Separation, filtration', '[Road construction](/guides/geotextile-for-road-construction) and [road GSM](/guides/geotextile-gsm-for-road-construction-india)'],
            ['Railway track', 'Separation under ballast', '[Railway track guide](/guides/nonwoven-geotextile-for-railway-track-india)'],
            ['Embankments on soft soil', 'Separation, drainage', '[Embankments guide](/guides/geotextile-embankment-soft-soil-india)'],
            ['Drains and pipe wrapping', 'Filtration', '[Drainage and erosion control](/guides/geotextile-for-drainage-and-erosion-control)'],
            ['Behind retaining walls', 'Filtration, drainage', '[Retaining wall drainage](/guides/geotextile-retaining-wall-drainage-india)'],
            ['Gabions and stone pitching', 'Filtration behind stone', '[Gabions and stone pitching](/guides/geotextile-gabion-stone-pitching-india)'],
            ['Hill slopes and landslide repair', 'Filtration, separation', '[Hill slope protection](/guides/geotextile-hill-slope-protection-india)'],
            ['Paver blocks and interlocking tiles', 'Separation under the bedding sand', '[Under paver blocks](/guides/geotextile-under-paver-blocks-india)'],
            ['Sports fields and turf', 'Filtration in drains, separation', '[Sports field drainage](/guides/geotextile-sports-field-turf-drainage-india)'],
            ['Green roofs and terrace gardens', 'Filtration, protection', '[Green roofs](/guides/geotextile-green-roof-terrace-garden-india)'],
            ['Canals and ponds', 'Protecting the liner', '[Canal and pond lining](/guides/geotextile-canal-pond-lining-india)'],
            ['Landfills and mines', 'Protection, filtration', '[Landfill and mining](/guides/geotextile-landfill-mining-india)'],
            ['Geobags for river and coast', 'Containment, filtration', '[Geobag fabric](/guides/geobag-fabric-nonwoven-geotextile-india)'],
            ['Buried pipes and cables', 'Protection', '[Pipeline and cable protection geotextile](/products/geotextile/pipeline-cable-protection-geotextile)'],
          ],
        },
        p: [
          'For laying it on site, see [how to install nonwoven geotextile](/guides/how-to-install-nonwoven-geotextile). A Hindi version of the basics is in our [Hindi geotextile guide](/guides/non-woven-geotextile-hindi).',
          'Our products for these uses: [PP geotextile for civil works](/products/geotextile/pp-geotextile-fabric-for-civil-works) for separation and filtration under roads, railways and embankments; [drainage and erosion control geotextile](/products/geotextile/drainage-soil-erosion-control-geotextile) for drains, walls and slopes; and [pipeline and cable protection geotextile](/products/geotextile/pipeline-cable-protection-geotextile) for buried services.',
        ],
      },
      {
        h: 'Nonwoven geotextile and the other geosynthetics',
        p: [
          'Several products are laid in the ground alongside a nonwoven, and specifications sometimes mix up their names. A short way to tell them apart:',
        ],
        table: {
          head: ['Product', 'What it does', 'Compared with a nonwoven geotextile'],
          rows: [
            ['Woven geotextile', 'Tensile strength at low stretch: stabilisation, reinforcement, silt fences', '[Woven vs nonwoven geotextile](/guides/woven-vs-nonwoven-geotextile)'],
            ['Geomembrane', 'Waterproof barrier in ponds, canals, landfills', '[Geotextile vs geomembrane](/guides/geotextile-vs-geomembrane)'],
            ['Geogrid and geocell', 'Reinforce and confine soil or aggregate', 'Different job; often used with a nonwoven as the separator'],
            ['Geocomposite drain', 'A drainage core with filter fabric, for heavy drainage duty', 'A thick nonwoven drains lighter flows on its own'],
          ],
        },
      },
      {
        h: 'How to choose the grade',
        p: [
          'GSM tells you how much fibre is in the fabric, not what it will do. Designs set the grade from the job and the site: how soft and wet the ground is, how sharp the stone placed on it is, what soil the fabric must hold back, and how much water must pass. They express that as test values such as tensile strength, CBR puncture, opening size and permeability. Our [geotextile test methods guide](/guides/geotextile-test-methods-explained) explains each of them and how to read a test report.',
          'Where a design gives only a GSM, ask the engineer what the fabric has to do; the [road GSM guide](/guides/geotextile-gsm-for-road-construction-india) shows how the usual bands move with site conditions. To work out how many rolls an area needs and what each weighs, use the [roll weight and coverage guide](/guides/geotextile-roll-weight-and-coverage).',
        ],
      },
      {
        h: 'Polypropylene or polyester?',
        p: [
          'Both are used for needle punched geotextiles. The choice depends on the soil chemistry, temperature and exposure on your site — see our comparison of [polyester and polypropylene nonwoven](/guides/polyester-vs-polypropylene-nonwoven). How each one ages, in sunlight and underground, is set out in [how long geotextile lasts](/guides/how-long-does-geotextile-last).',
        ],
      },
      {
        h: 'What to specify when you order',
        list: [
          'Function — separation, filtration, drainage, protection or a combination',
          'Fibre — PP (virgin or recycled) or polyester',
          'GSM and thickness, as set by your project design',
          'Roll width and roll length — we supply widths of 5.0–5.2 m',
          'Any strength or permeability figures your design requires',
          'How long the fabric will be exposed before it is covered',
        ],
        p: [
          'To turn the area into rolls and weight, use the [geotextile roll calculator](/guides/geotextile-roll-weight-and-coverage); for shipping, the [rolls per container calculator](/guides/rolls-per-container-nonwoven-felt-india).',
          'Follow the project engineer’s installation details for overlaps and cover. Polypropylene is sensitive to prolonged sunlight, so geotextiles are normally covered soon after they are laid; follow the exposure limit in your specification. The [installation guide](/guides/how-to-install-nonwoven-geotextile) covers overlaps, anchoring and cover.',
          'Choosing a supplier? Our [non woven geotextile manufacturer in India](/non-woven-geotextile-manufacturer-india) page covers the range, testing and how project orders run.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is nonwoven geotextile used for?',
        a: 'Mainly separation, filtration, drainage, protection and erosion control: under roads and railways, around drainage pipes, on slopes and canals, and around buried pipelines and cables.',
      },
      {
        q: 'What roll widths do you supply?',
        a: 'Roll widths of 5.0–5.2 m, a standard roll length of 50 m (other lengths on request), and GSM and thickness set to the project’s requirement.',
      },
      {
        q: 'Should a geotextile be covered after installation?',
        a: 'Normally yes, soon after it is laid. Polypropylene is sensitive to prolonged UV exposure, so follow the exposure limit in your project’s specification.',
      },
      {
        q: 'What GSM of geotextile should I use?',
        a: 'The project design sets it, from the job, the ground and the stone placed on the fabric, usually together with strength, puncture and permeability values. We supply 100 to 1200 GSM. See the [road GSM guide](/guides/geotextile-gsm-for-road-construction-india) and the [test methods guide](/guides/geotextile-test-methods-explained).',
      },
      {
        q: 'Is nonwoven geotextile waterproof?',
        a: 'No. It is permeable by design. Waterproofing needs a geomembrane; the nonwoven then protects it. See [geotextile vs geomembrane](/guides/geotextile-vs-geomembrane).',
      },
      {
        q: 'What is the difference between woven and nonwoven geotextile?',
        a: 'Woven is thin and strong in tension, for stabilisation and reinforcement. Nonwoven is thick and felt-like, for separation, filtration, drainage and protection. See [woven vs nonwoven geotextile](/guides/woven-vs-nonwoven-geotextile).',
      },
      {
        q: 'Can I get a geotextile sample before ordering?',
        a: 'Yes, samples are free. Send the application and the GSM and width you have in mind through the enquiry form.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/drainage-soil-erosion-control-geotextile',
      'geotextile/pipeline-cable-protection-geotextile',
    ],
    relatedGuides: ['geotextile-for-road-construction', 'geotextile-for-drainage-and-erosion-control', 'polyester-vs-polypropylene-nonwoven', 'gsm-in-nonwoven-fabric', 'geotextile-roll-weight-and-coverage', 'geotextile-retaining-wall-drainage-india', 'woven-vs-nonwoven-geotextile'],
  },

  {
    slug: 'polyester-vs-polypropylene-nonwoven',
    title: 'Polyester vs polypropylene nonwoven felt: which fibre to use',
    seoTitle: 'Polypropylene vs Polyester Felt Compared',
    description:
      'PP or polyester felt? A side-by-side table on weight, heat, chemicals and recycled fibre, and a simple way to pick the right one for your job.',
    readMins: 7,
    updated: '2026-11-06',
    intro:
      'Two fibres cover most nonwoven felt and geotextile: polyester and polypropylene. They look similar on a roll but behave differently in heat, chemicals and sunlight. Here is how they compare, and where viscose and blends fit.',
    keyPoints: [
      'Polypropylene (PP) is lighter, absorbs very little water and resists many acids, alkalis and salts, so it is common in geotextile and filtration.',
      'Polyester (PET) tolerates more heat and sunlight, so it is common in automotive felt and near warm areas; it is weak in strongly alkaline conditions.',
      'Viscose is soft and absorbent and is usually used in blends for feel and comfort.',
      'Choose from the environment first: temperature, chemistry and how long the fabric sees sunlight.',
    ],
    sections: [
      {
        h: 'Polypropylene (PP)',
        p: [
          'Polypropylene is one of the lightest common fibres — lighter than water — so a roll covers more area per kilogram. It absorbs very little moisture and resists many acids, alkalis and salts, which is why it is widely used in geotextiles and in filtration.',
          'Its limits are heat and sunlight. It softens at a lower temperature than polyester, and unprotected polypropylene degrades in prolonged UV exposure, so it is normally covered soon after installation or supplied stabilised.',
        ],
      },
      {
        h: 'Polyester (PET)',
        p: [
          'Polyester is denser and stiffer, with a higher melting point, so it tolerates more heat and generally holds its shape and resilience well. It is a common choice for automotive felt, where components sit near warm areas, and for products that need a firm, springy hand.',
          'It is less suited to strongly alkaline environments, where the fibre can break down over time. Polyester also takes colour readily, which helps where a coloured felt is needed.',
        ],
      },
      {
        h: 'Viscose and blends',
        p: [
          'Viscose is a soft, absorbent cellulosic fibre, usually used in a blend to improve feel and comfort. Blends let a felt combine properties — for example resilience from polyester with the lightness of polypropylene — and are developed to the application.',
        ],
      },
      {
        h: 'Comparison at a glance',
        table: {
          head: ['', 'Polypropylene', 'Polyester', 'Viscose'],
          rows: [
            ['Weight', 'Very light', 'Heavier than PP', 'Soft, medium'],
            ['Density (approx.)', 'About 0.91 g/cm³, floats on water', 'About 1.38 g/cm³', 'About 1.5 g/cm³'],
            ['Melting point (approx.)', 'About 160–170 °C', 'About 250–260 °C', 'Does not melt; chars'],
            ['Heat tolerance', 'Lower', 'Higher', 'Not chosen for heat'],
            ['Chemical resistance', 'Good against many acids and alkalis', 'Good, but weak in strong alkali', 'Limited'],
            ['Moisture', 'Absorbs very little', 'Absorbs little', 'Absorbent'],
            ['Sunlight', 'Needs protection or stabiliser', 'Better UV resistance', '—'],
            ['Typical uses', 'Geotextile, filtration, packaging felt', 'Automotive felt, footwear, garment padding', 'Soft-touch blends'],
          ],
        },
      },
      {
        h: 'PP vs polyester in geotextile',
        p: [
          'In geotextiles the choice is mostly about the ground, not the feel. Because polypropylene is so much lighter (about 0.91 against about 1.38 g/cm³), a kilogram of PP fibre fills roughly half as much volume again as a kilogram of polyester. At the same GSM a PP nonwoven therefore has more fibre in it, which is one reason it is the usual first choice for needle punched geotextile and often does well in puncture tests at a given weight.',
          'Soil chemistry is the second point. Polyester can lose strength over time in strongly alkaline conditions, such as against fresh concrete, cement-stabilised or lime-treated soil. Polypropylene resists alkalis and most soil chemicals well. Where a geotextile sits in such ground, PP is the safer default; your designer may set the polymer.',
          'Polyester has its own strengths: a higher melting point, which gives more margin where hot bitumen or hot mix meets the fabric (follow the design there), and lower creep under long-term load, which is why high-tenacity polyester is used in reinforcement products. Reinforcement is usually a woven or geogrid job; see [woven vs nonwoven geotextile](/guides/woven-vs-nonwoven-geotextile).',
          'Both polymers lose strength in prolonged sunlight, so store rolls covered and cover laid fabric within the time the specification allows. Compare the two on the test values the design asks for; our [geotextile test methods guide](/guides/geotextile-test-methods-explained) explains them.',
        ],
        table: {
          head: ['Site condition', 'Usual first choice', 'Why'],
          rows: [
            ['General separation and drainage (roads, drains, walls)', 'PP', 'More fibre per GSM, resists soil chemicals, cost'],
            ['Against concrete, lime or cement-treated soil', 'PP', 'Polyester can weaken in strong alkali'],
            ['Hot bitumen or hot mix meets the fabric', 'As the design states', 'Polyester has more heat margin; PP paving fabrics are also made for this'],
            ['Long-term load carried by the fabric', 'Usually woven polyester or geogrid', 'Low creep; not a nonwoven job'],
            ['Cushion under a geomembrane', 'PP or polyester, as specified', 'Puncture protection value decides'],
          ],
        },
      },
      {
        h: 'Recycled fibre',
        p: [
          'We supply PP in both virgin and recycled grades. Recycled fibre suits applications where cost and sustainability matter and a uniform appearance is secondary — packaging, underlay and many industrial felts. Where colour consistency or a controlled specification is critical, virgin fibre is usually specified. Tell us the requirement and we will advise.',
        ],
      },
      {
        h: 'How to choose',
        p: [
          'Work from the environment first: the temperature the material will see, the chemistry it will touch and how long it is exposed to sunlight. Then decide weight, thickness and finish. If the answer is not obvious, describe the application in an [enquiry](/contact#enquiry) — fibre selection is part of how we quote, and samples are free.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which fibre is better for geotextile — PP or polyester?',
        a: 'Polypropylene is common in geotextile because it resists many soil chemicals and absorbs little water. Polyester is used where temperature or UV resistance matters more. The right choice depends on your site’s soil chemistry, temperature and exposure, so confirm it against the project design.',
      },
      {
        q: 'Why is polypropylene geotextile more common than polyester?',
        a: 'PP is lighter, so a geotextile of the same GSM contains more fibre; it resists alkalis and most soil chemicals; and it usually costs less. Polyester is chosen where heat or long-term load matters more, or where the design names it.',
      },
      {
        q: 'Can polyester geotextile be used against concrete or lime-treated soil?',
        a: 'Polyester can lose strength over time in strongly alkaline conditions, so PP is the usual choice against fresh concrete, cement or lime-stabilised soil. Follow the polymer your design specifies.',
      },
      {
        q: 'Which fibre handles heat better?',
        a: 'Polyester generally tolerates higher temperatures than polypropylene, so heat-exposed areas often call for polyester. Tell us the operating temperature and we will recommend a fibre.',
      },
      {
        q: 'Can you supply recycled or blended fibre?',
        a: 'Yes. Our fibre range is polyester, PP (virgin and recycled), viscose and custom blends.',
      },
    ],
    relatedProducts: [
      'geotextile/filter-geo-bag-felt',
      'apparel-footwear/shoe-lining-nonwoven-fabric',
      'industrial/multi-colour-needle-punched-felt',
    ],
    relatedGuides: ['shoulder-pad-nonwoven-fabric-india', 
      'nonwoven-geotextile-guide',
      'automotive-nvh-felt-guide',
      'dust-collector-filter-bag-felt',
    ],
  },

  {
    slug: 'automotive-nvh-felt-guide',
    title: 'Automotive NVH felt: how nonwoven felt reduces noise and heat',
    seoTitle: 'Automotive NVH Felt for Noise and Heat',
    description:
      'How needle punched nonwoven felt controls noise, vibration and heat in vehicle interiors, where it is used and what to specify.',
    readMins: 5,
    intro:
      'Quiet, comfortable vehicle interiors depend on layers of material most drivers never see. Needle punched nonwoven felt is one of the most widely used of them. This guide explains what NVH means, how felt helps, and what to specify.',
    keyPoints: [
      'NVH means noise, vibration and harshness; needle punched felt reduces it by absorbing sound and slowing heat in the air trapped between its fibres.',
      'It is used in carpet backing, door panels, headliners, boot and wheel-arch liners, and dashboard and engine-bay insulation.',
      'Performance depends on thickness, density, fibre and finish, so felt is specified per component; polyester is generally chosen near heat.',
      'Trial a sample in your own component, because moulding, laminating or stitching changes how felt behaves.',
    ],
    sections: [
      {
        h: 'What NVH means',
        p: [
          'NVH stands for noise, vibration and harshness: the sound and feel that reach the people in a vehicle from the road, the engine and the body. Controlling it is a matter of absorbing sound, damping vibration and blocking heat before they reach the cabin.',
        ],
      },
      {
        h: 'How nonwoven felt helps',
        p: [
          'A needle punched felt is a dense network of fibres with air trapped between them. As sound passes through, the moving air rubs against the fibres and part of its energy is lost as heat, so less sound is reflected back or passed on. The same trapped air slows the flow of heat, which is why the felt also works as thermal insulation.',
          'Performance is set by thickness, density, fibre and surface finish, which is why the felt is specified per component rather than off a shelf. Felt is also resilient and lightweight, which helps a vehicle keep weight down.',
        ],
      },
      {
        h: 'Where it is used in a vehicle',
        list: [
          'Carpet backing, floor mats and parcel trays',
          'Door panels, headliners and roof liners',
          'Boot liners and wheel-arch liners',
          'Dashboard and engine-bay insulation',
          'Seat padding and NVH control layers',
        ],
        p: [
          'Our range is set out on the [automotive products page](/products/automotive): general [needle punched interior felt](/products/automotive/automotive-needle-punched-felt), [acoustic and thermal insulation felt](/products/automotive/acoustic-thermal-insulation-felt), and [NVH and sound insulation fabric](/products/automotive/nvh-sound-insulation-fabric).',
        ],
      },
      {
        h: 'Choosing between the three materials',
        p: [
          'General interior felt is the starting point for backing, liners and trays where the job is cushioning, shape and light insulation. Acoustic and thermal insulation felt is the choice where both sound and heat need managing — engine compartments, roof liners and interior panels.',
          'NVH and sound insulation fabric is for assemblies where controlling noise, vibration and harshness is the main requirement, in automotive, industrial and appliance builds. Where a component sits between these, describe it and we will suggest a construction.',
        ],
      },
      {
        h: 'Test it in your own component',
        p: [
          'Felt behaves differently once it is moulded, laminated or stitched into a part, so trial a sample in the real component: check how it forms, how it fits, and how it performs against your own acoustic and thermal tests. Samples are available on request, and GSM, thickness and density can be adjusted after you have tested.',
        ],
      },
      {
        h: 'What to specify',
        list: [
          'The component — floor, door panel, headliner, engine bay — and how the felt is used',
          'GSM, thickness and density, or the acoustic or thermal target',
          'Fibre — polyester or PP; polyester is generally the choice near heat',
          'Operating temperature the felt will see',
          'Colour and surface finish',
          'Roll width — we supply 5.0–5.2 m — and how it will be cut or moulded',
        ],
        p: [
          'The felts are easy to cut, mould, laminate, stitch and die-cut, so they move straight into component production.',
          'OEMs and tier suppliers can see how we work on the [automotive felt manufacturer in India](/automotive-felt-manufacturer-india) page.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the difference between NVH fabric and acoustic and thermal insulation felt?',
        a: 'NVH fabric is designed specifically to reduce noise, vibration and harshness, and is tuned for sound absorption, density and weight. Acoustic and thermal insulation felt combines sound absorption with heat insulation for interiors, engine compartments and roof liners.',
      },
      {
        q: 'Can automotive felt be moulded to shape?',
        a: 'Yes. Our felts can be cut, moulded, laminated, stitched and die-cut, so they can be formed to a component.',
      },
      {
        q: 'Which fibre should I choose for an engine bay?',
        a: 'Polyester generally tolerates higher temperatures than polypropylene, so heat-exposed areas often call for polyester. Send us the operating temperature and we will recommend a fibre and construction.',
      },
    ],
    relatedProducts: [
      'automotive/nvh-sound-insulation-fabric',
      'automotive/acoustic-thermal-insulation-felt',
      'automotive/automotive-needle-punched-felt',
    ],
    relatedGuides: [
      'needle-punched-vs-thermal-bonded-nonwoven',
      'polyester-vs-polypropylene-nonwoven',
      'carpet-backing-and-underlay-felt',
    ],
  },

  {
    slug: 'how-to-request-a-nonwoven-felt-quote',
    title: 'How to request a quote for nonwoven felt or geotextile from India',
    seoTitle: 'Nonwoven Felt RFQ Checklist for Buyers',
    description:
      'What importers should include when requesting a quote for nonwoven felt or geotextile: application, fibre, GSM, width, quantity, destination and samples.',
    readMins: 4,
    updated: '2026-10-27',
    intro:
      'Nonwoven felt and geotextile are made to order, so a price cannot be given without a specification. The more of the details below you send, the faster and more accurate the reply. Use this as a checklist for your first enquiry.',
    sections: [
      {
        h: 'Why the details matter',
        p: [
          'At Kiran Nonwovens, GSM, thickness, width, density, fibre blend, colour and roll length are set for each order. Two enquiries that both say “needle punched felt” can end up as very different materials. A complete request lets us quote the right one the first time.',
        ],
      },
      {
        h: 'The checklist',
        list: [
          'Application — what the material will be used for, and what it has to do',
          'Fibre preference — polyester, PP (virgin or recycled), viscose or a blend',
          'GSM, thickness and roll width',
          'Colour and roll length',
          'Quantity — per order or per month',
          'Destination country, and any standard or test the material must meet',
          'Packaging and delivery terms you prefer',
        ],
        p: [
          'You can send all of this through the [enquiry form](/contact#enquiry), or use the spec-based form on any product page.',
        ],
      },
      {
        h: 'If you do not know the specification',
        p: [
          'You do not need the full specification to start. Describe the application — what the material becomes, and what it must withstand — and send a sample of what you use today if you have one. We will recommend a material and confirm exact figures with the quote.',
        ],
      },
      {
        h: 'Try a sample before a bulk order',
        p: [
          'Samples are free, so you can test the material in your own process — cutting, stitching, laminating, moulding, embossing, die-cutting or bonding — before you commit to a volume. [How to test a nonwoven felt sample](/guides/how-to-test-a-nonwoven-felt-sample) covers what to check and what to write down before bulk.',
        ],
      },
      {
        h: 'What happens after you send an enquiry',
        p: [
          'Our export team reads the specification and replies with specifications and pricing. If something is missing — a width, a tolerance, the fibre — we ask before we quote, rather than guess. Exact figures are confirmed with each quote, because the material is made to your requirement.',
          'If you asked for a sample, you can test it and then confirm the specification for a bulk order. Tell us what you found so the material can be adjusted.',
        ],
      },
      {
        h: 'Common mistakes that slow a quote down',
        list: [
          'Asking for “nonwoven felt” without a GSM or thickness',
          'Leaving out the roll width or the roll length',
          'Not saying what the material is used for, so the fibre cannot be checked against the job',
          'Omitting the destination country, which affects packing and paperwork',
          'Sending a quantity with no indication of whether it is per order or per month',
        ],
        p: [
          'None of these stop us replying — but each one costs a round of questions. Send what you have; we will ask for the rest.',
        ],
      },
      {
        h: 'Paperwork and classification',
        p: [
          'Felt and nonwovens fall under chapter 56 of the Harmonized System, and the exact code depends on the construction. Confirm the code you need with your customs broker. Tell us early which documents and test reports your market requires, so they can be discussed before you order — see [export documents](/guides/export-documents-nonwoven-geotextile-india) for the usual set, and [EXW, FOB or CIF](/guides/incoterms-nonwoven-felt-india) for what the term decides.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What information gets the fastest quote?',
        a: 'The application, fibre preference, GSM, thickness, roll width, colour, roll length, quantity and destination country. If you are missing some of these, send what you have and describe the application.',
      },
      {
        q: 'Do you supply samples?',
        a: 'Yes, samples are free, sent to any location, so you can try the material in your own process before a bulk order.',
      },
      {
        q: 'Can you make nonwoven felt to my GSM and width?',
        a: 'Yes. Every material is produced to the buyer’s specification, across a 100–1200 GSM range and roll widths of 5.0–5.2 m.',
      },
      {
        q: 'Do you export?',
        a: 'Yes. Kiran Nonwovens supplies export buyers from India. Include your destination country in the enquiry so we can quote correctly.',
      },
    ],
    relatedProducts: [
      'industrial/customised-nonwoven-solutions',
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'automotive/automotive-needle-punched-felt',
    ],
    relatedGuides: ['shoulder-pad-nonwoven-fabric-india', 'hs-code-nonwoven-felt-geotextile', 'gsm-in-nonwoven-fabric', 'polyester-vs-polypropylene-nonwoven'],
  },

  {
    slug: 'needle-punched-nonwoven-manufacturer-india',
    title: 'Buying needle punched nonwoven from India: what to check in a manufacturer',
    seoTitle: 'Nonwoven Felt Manufacturer India: Checklist',
    description:
      'How importers can evaluate a needle punched nonwoven felt or geotextile maker in India: range, made-to-order, samples, testing and export paperwork.',
    readMins: 5,
    intro:
      'India has many needle punched nonwoven makers, from small mills to large plants. For an importer, the useful question is not who is biggest but who can make your specification, repeatably, and ship it with the right paperwork. This checklist covers what to ask before you place a first order.',
    sections: [
      {
        h: 'Start with the range, not the brochure',
        p: [
          'Check that the maker produces the construction you need: needle punched or thermal bonded, the fibre (polyester, polypropylene, viscose or a blend), and the GSM and width range. At Kiran Nonwovens the range runs from 100 to 1200 GSM in roll widths of 5.0–5.2 m — see [needle punched vs thermal bonded](/guides/needle-punched-vs-thermal-bonded-nonwoven) if you are still choosing a construction.',
        ],
      },
      {
        h: 'Can they make to your specification?',
        p: [
          'Standard grades suit many buyers, but automotive, filtration, geotextile and footwear applications often need a custom GSM, thickness or fibre blend. Ask whether the plant produces to order, and what they need from you to quote — our [quote checklist](/guides/how-to-request-a-nonwoven-felt-quote) shows the details that matter.',
        ],
      },
      {
        h: 'Ask for samples and test your own process',
        p: [
          'A sample run through your own cutting, laminating, moulding or installation tells you more than a datasheet. Ask whether samples are available and what they cover, then see [how to test a nonwoven felt sample](/guides/how-to-test-a-nonwoven-felt-sample) for what to check.',
        ],
      },
      {
        h: 'Understand who actually makes the material',
        p: [
          'Some exporters trade, some manufacture, and some work with a manufacturing partner. All can be valid, but you should know which applies. Kiran Nonwovens exports material made at the plant of its manufacturing partner, Miracle Nonwoven Industries — details are on our [manufacturing page](/manufacturing).',
        ],
      },
      {
        h: 'Test reports and standards',
        p: [
          'Tell the supplier early which tests or standards your market requires, for example GSM, thickness, tensile, permeability or flammability figures. Ask which reports can be provided with a shipment, and confirm anything that matters for your tender.',
        ],
      },
      {
        h: 'Export paperwork and packing',
        p: [
          'Confirm the documents you need, how rolls are packed for sea or air freight, and the delivery terms you prefer. Felt and nonwovens fall under chapter 56 of the Harmonized System; confirm the exact code with your customs broker.',
        ],
      },
      {
        h: 'A short list to take into your first call',
        list: [
          'Which constructions and fibres can you make?',
          'What GSM and width range, and can it be customised?',
          'Do you supply samples before a bulk order?',
          'Who manufactures the material, and where?',
          'Which test reports can you provide?',
          'What export documents and packing do you provide?',
        ],
        p: [
          'To start, send your specification through the [enquiry form](/contact#enquiry) and our export team will reply with specifications and pricing. Buying from within India? Our [India page](/india) has the Jaipur office and plant details. Ready to see the range and ordering terms? Read our [needle punched felt page](/needle-punched-felt-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'What should I check before buying nonwoven felt from India?',
        a: 'The construction and fibre range, whether the plant makes to your specification, sample availability, test reports for your market, who manufactures the material, and export paperwork and packing.',
      },
      {
        q: 'Does Kiran Nonwovens make to order?',
        a: 'Yes. Material is produced to the buyer’s specification across 100–1200 GSM and roll widths of 5.0–5.2 m.',
      },
      {
        q: 'Who manufactures the material?',
        a: 'Kiran Nonwovens exports material made at the plant of its manufacturing partner, Miracle Nonwoven Industries.',
      },
      {
        q: 'Can I get a sample first?',
        a: 'Samples are available on request so you can test the material in your own process before a bulk order.',
      },
    ],
    relatedProducts: [
      'industrial/customised-nonwoven-solutions',
      'automotive/automotive-needle-punched-felt',
      'geotextile/pp-geotextile-fabric-for-civil-works',
    ],
    relatedGuides: ['polyester-felt-vs-wool-felt', 'nonwoven-manufacturers-in-india', 'how-to-request-a-nonwoven-felt-quote', 'gsm-in-nonwoven-fabric'],
  },

  {
    slug: 'hs-code-nonwoven-felt-geotextile',
    title: 'HS code for nonwoven felt and geotextile: a guide for importers',
    seoTitle: 'HS / HSN Code for Nonwoven Felt and Geotextile',
    description:
      'How nonwoven fabric, needle punched felt and geotextile are classified under HS (HSN) chapter 56, and what to tell your supplier and customs broker before you order.',
    readMins: 4,
    intro:
      'Importers often start by searching for an HS code. Nonwovens and felt sit in chapter 56 of the Harmonized System, and the right code depends on how the fabric is made and how it is finished. This guide explains the logic so you can brief your supplier and your customs broker correctly.',
    sections: [
      {
        h: 'Where nonwovens sit in the HS',
        p: [
          'Felt is classified in heading 5602 and nonwovens in heading 5603, both in chapter 56. Which heading applies depends mainly on how the fabric is bonded and on whether it is coated, covered or laminated.',
          'Geotextiles do not have a heading of their own. A nonwoven geotextile is normally classified by its construction, in the same chapter. Needle punched polypropylene geotextile is often treated as needleloom felt under 5602.10, and US customs has issued rulings of that kind, while other constructions such as spunbond fall under 5603. The final code for your shipment is decided by your customs authority, so confirm it with your customs broker before you order.',
        ],
      },
      {
        h: 'What decides the code',
        list: [
          'Construction — needle punched, thermal bonded, spunbond or other',
          'Fibre — polyester, polypropylene, viscose or a blend',
          'Weight — GSM can move a product between sub-headings',
          'Finish — whether it is plain, impregnated, coated or laminated',
          'End use — only where the tariff text of your country specifies it',
        ],
        p: [
          'See [needle punched vs thermal bonded](/guides/needle-punched-vs-thermal-bonded-nonwoven) for how the constructions differ, and [GSM in nonwoven fabric](/guides/gsm-in-nonwoven-fabric) for the weight.',
        ],
      },
      {
        h: 'Codes differ by country',
        p: [
          'The first six digits are shared worldwide. Beyond that, each country adds its own digits, duty rates and rules, so the code on a shipment to the UAE can differ from one to Germany or the USA. Always check the tariff of your own country.',
        ],
      },
      {
        h: 'What to tell your supplier',
        list: [
          'The HS code you intend to use, if you already have one',
          'The construction, fibre, GSM and width you need',
          'Whether the fabric is plain or coated',
          'Any test reports or documents your customs office asks for',
        ],
        p: [
          'Our [quote checklist](/guides/how-to-request-a-nonwoven-felt-quote) lists every detail that helps. Send your specification through the [enquiry form](/contact#enquiry) and our export team replies with specifications and pricing.',
        ],
      },
      {
        h: 'Do not rely on a code alone',
        p: [
          'Two products under the same code can be very different. A code tells customs what to charge, not whether the material suits your job. Specify the fabric by construction, fibre, GSM, width and application, and use the code for paperwork. Range, ordering and samples are on our [geotextile manufacturer and supplier page](/non-woven-geotextile-manufacturer-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the HS code for needle punched nonwoven felt?',
        a: 'Felt falls under heading 5602 and nonwovens under heading 5603 of chapter 56. The exact code depends on the construction and finish, so confirm it with your customs broker.',
      },
      {
        q: 'Is there a separate HS code for geotextile?',
        a: 'Geotextile has no heading of its own. A needle punched geotextile is often classified as needleloom felt (5602.10) and other constructions as nonwovens (5603), both in chapter 56. Confirm the code for your country with your customs broker.',
      },
      {
        q: 'Do HS codes differ between countries?',
        a: 'The first six digits are common worldwide. Each country adds its own digits and duty rates, so check your national tariff.',
      },
      {
        q: 'Can you tell me which code to use?',
        a: 'The final classification is decided by your customs authority. We supply the specification of the material, and you confirm the code with your customs broker.',
      },
    ],
    relatedProducts: [
      'industrial/customised-nonwoven-solutions',
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'automotive/automotive-needle-punched-felt',
    ],
    relatedGuides: ['nonwoven-manufacturers-in-india', 'how-to-request-a-nonwoven-felt-quote', 'needle-punched-nonwoven-manufacturer-india'],
  },

  {
    slug: 'geotextile-for-road-construction',
    title: 'Geotextile for road construction in India: where it goes and what it does',
    seoTitle: 'Geotextile for Road Construction in India',
    description:
      'How nonwoven geotextile is used under roads in India: separation, filtration and drainage over soft subgrade and monsoon water, and what to specify.',
    readMins: 5,
    intro:
      'On a soft or wet subgrade, stone and soil mix under traffic and the road loses its thickness. A nonwoven geotextile placed between them keeps the layers apart and lets water through. This guide covers where it goes in a road, what it does, and what to settle before you order.',
    sections: [
      {
        h: 'The problem it solves',
        p: [
          'Without a barrier, the fine soil of a weak subgrade works up into the aggregate while stone presses down into the soil. Over time the base thins, water collects, and the surface rutts or cracks.',
        ],
      },
      {
        h: 'Where geotextile goes in a road',
        list: [
          'Between the subgrade and the aggregate base — separation and filtration',
          'Around edge and subsurface drains — filtration, so drains do not clog with fines',
          'Under embankments and on slopes — separation and erosion control',
          'Beneath railway ballast and haul roads — keeping the layers apart under heavy loads',
        ],
        p: [
          'These jobs are described in more detail in our [nonwoven geotextile guide](/guides/nonwoven-geotextile-guide). For track, see [nonwoven geotextile for railway track](/guides/nonwoven-geotextile-for-railway-track-india); for how to choose the weight, see [geotextile GSM for road construction](/guides/geotextile-gsm-for-road-construction-india).',
        ],
      },
      {
        h: 'Geotextile in Indian road projects',
        p: [
          'Soft or expansive subgrades, such as black cotton soil, and heavy monsoon rain make separation and drainage the main jobs a geotextile does on Indian roads, from rural access roads to highways and embankments.',
          'On public works, the use of geosynthetics is normally set by the project’s technical specification, which commonly refers to the MoRTH specifications and IRC guidance on geosynthetics in pavements. Your project engineer decides which clauses and test values apply; confirm the current edition and send us the figures your specification requires.',
        ],
      },
      {
        h: 'Separation, filtration and drainage',
        p: [
          'Needle punched geotextile is a thick, felt-like fabric. It separates two soil layers, lets water pass while holding fine soil back, and carries some water along its plane. Our [PP geotextile for civil works](/products/geotextile/pp-geotextile-fabric-for-civil-works) is made for this role, and [drainage and erosion control geotextile](/products/geotextile/drainage-soil-erosion-control-geotextile) suits drains and slopes.',
        ],
      },
      {
        h: 'What to specify when you order',
        list: [
          'Function — separation, filtration, drainage or a combination',
          'Fibre — PP (virgin or recycled) or polyester; see [polyester vs polypropylene](/guides/polyester-vs-polypropylene-nonwoven)',
          'GSM and thickness, as set by your project design',
          'Roll width and length, so overlaps and waste fit your layout',
          'Any strength or permeability figure your project design requires',
        ],
        p: [
          'Follow the project engineer’s installation details for overlaps and cover. Geotextile is normally covered soon after it is laid; confirm exposure limits with the supplier.',
        ],
      },
      {
        h: 'Ordering for a road project',
        p: [
          'Material is made to order across a 100–1200 GSM range and roll widths of 5.0–5.2 m. Share your application, GSM, quantity and destination port through the [enquiry form](/contact#enquiry), or read our [quote checklist](/guides/how-to-request-a-nonwoven-felt-quote) first. Samples are available on request.',
          'For roll sizes, grades and delivery to site, see our [non woven geotextile manufacturer in India](/non-woven-geotextile-manufacturer-india) page.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is geotextile used in road construction in India?',
        a: 'Yes. It is used under pavements, behind drains, on embankments and on rural and haul roads, mainly for separation, filtration and drainage over soft subgrade. Your project specification sets the grade and test values.',
      },
      {
        q: 'Why use geotextile under a road?',
        a: 'It keeps a soft subgrade and the aggregate above it from mixing, lets water drain through, and helps the road keep its designed thickness.',
      },
      {
        q: 'Which geotextile is used for roads?',
        a: 'Needle punched nonwoven geotextile made from polypropylene or polyester is commonly used. The GSM and fibre depend on the project design.',
      },
      {
        q: 'What roll width do you supply?',
        a: 'Roll widths of 5.0–5.2 m, with GSM, thickness and roll length set to the project requirement.',
      },
      {
        q: 'Can I get a sample first?',
        a: 'Yes. Samples are available on request, so you can check the material before a bulk order.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/drainage-soil-erosion-control-geotextile',
      'geotextile/pipeline-cable-protection-geotextile',
    ],
    relatedGuides: [
      'geotextile-gsm-for-road-construction-india',
      'nonwoven-geotextile-for-railway-track-india',
      'geotextile-for-drainage-and-erosion-control',
      'nonwoven-geotextile-guide',
      'woven-vs-nonwoven-geotextile',
    ],
  },
  {
    slug: 'dust-collector-filter-bag-felt',
    title: 'Filter felt for dust collector bags: how to choose the material',
    seoTitle: 'Dust Collector Filter Bag Felt Guide',
    description:
      'How needle punched filter felt works in a baghouse, which fibre suits your gas temperature and dust, and what to settle before you order filter media.',
    readMins: 6,
    published: '2026-10-10',
    intro:
      'A dust collector only performs as well as the media inside it. This guide explains what a filter bag has to do, why needle punched felt is the usual media for pulse-jet and reverse-air collectors, and which decisions — fibre, weight, permeability, finish — have to be made before the felt is ordered.',
    sections: [
      {
        h: 'What a filter bag actually has to do',
        p: [
          'Dust-laden gas is drawn through the fabric. Dust collects on the upstream face as a cake, the cleaned gas passes on, and the cake is knocked off periodically by a pulse of compressed air, by shaking or by reversing the flow. The fabric has to hold that cake, release it cleanly when cleaned, and survive the cycle thousands of times.',
          'So the media is judged on four things at once: how much dust it stops, how freely air passes through it, how readily the cake releases, and how long it lasts at the operating temperature. Pushing one of those up usually pushes another down, which is why filter felt is specified rather than picked off a shelf.',
        ],
      },
      {
        h: 'Why needle punched felt is used as filter media',
        p: [
          'Needle punching entangles the fibres mechanically, with no binder and no weave. That gives a thick, three-dimensional structure with fibres running in every direction, so particles are captured through the depth of the fabric and not only at the surface. A woven cloth of the same weight has a far more open, regular pore structure.',
          'The same process controls density directly: how heavily the web is needled sets how tight the felt is. For the difference between this and the other main bonding route, see [needle punched vs thermal bonded](/guides/needle-punched-vs-thermal-bonded-nonwoven).',
        ],
      },
      {
        h: 'Operating temperature decides the fibre first',
        p: [
          'Before weight or finish, settle the temperature of the gas stream — continuous and at peaks. Fibre choice follows from it, and a fibre run above its limit will fail whatever else is specified correctly.',
        ],
        table: {
          head: ['Fibre', 'Commonly quoted continuous service range', 'Usually chosen for'],
          rows: [
            ['Polypropylene', 'Up to roughly 90 °C', 'Cold, wet and chemically aggressive gas streams'],
            ['Polyester', 'Up to roughly 130–150 °C', 'General industrial dust collection — the most common choice'],
            ['Acrylic (homopolymer)', 'Up to roughly 125 °C', 'Moist streams with acid present'],
            ['Aramid', 'Up to roughly 200 °C', 'Hot gas, asphalt and foundry work'],
            ['PPS', 'Up to roughly 190 °C', 'Hot gas with acid and moisture'],
            ['PTFE and fibreglass', 'Roughly 250 °C and above', 'Incinerators, kilns and other high-temperature plant'],
          ],
        },
      },
      {
        h: 'Reading that table honestly',
        p: [
          'The figures above are general industry reference points, not a product specification, and they move with moisture, acid and oxygen content in the gas. Confirm the limit for your own system against the collector manufacturer’s data before committing.',
          'Kiran Nonwovens makes filter felt in polyester, PP (virgin and recycled), viscose and custom blends — which covers the cold and moderate-temperature range that most dust collection falls into. The high-temperature fibres are listed so you can see where the boundary lies; if your gas sits above the polyester range, say so in the enquiry rather than ordering to the limit.',
        ],
      },
      {
        h: 'Weight, density and air permeability',
        p: [
          'Media weight is quoted in GSM and sets the body of the felt. Industrial needle felt for dust collection is commonly supplied in the region of 400–550 GSM, with lighter and heavier constructions used where the duty calls for it. Our range runs from 100 to 1200 GSM, so the weight is a choice rather than a constraint — see [GSM in nonwoven fabric](/guides/gsm-in-nonwoven-fabric) for how weight relates to thickness and density.',
          'Air permeability — how much air passes through a given area at a given pressure — matters as much as weight. Too high, and fine dust drives into the felt and blinds it; too low, and the pressure drop across the collector climbs and the fan works harder. The target comes from the dust and the air-to-cloth ratio of your collector, so quote both when you ask for media.',
        ],
      },
      {
        h: 'Surface finishes and after-treatments',
        list: [
          'Singeing — burning off surface fibre so the cake releases more cleanly',
          'Calendering and glazing — pressing the face to close it and smooth it',
          'Heat setting — stabilising the felt so the bag holds its dimensions in service',
          'Membrane lamination — a microporous film on the face for very fine dust',
          'Water and oil repellent treatment — for damp or oily dust',
          'Antistatic construction — where combustible dust is handled',
        ],
        p: [
          'Not every finish suits every fibre or every duty, and some are a specialist conversion step rather than part of making the felt. Tell us the finish your system needs and we will confirm what can be supplied against your specification.',
        ],
      },
      {
        h: 'From roll stock to a finished bag',
        p: [
          'Kiran Nonwovens supplies the felt as roll stock, made to be cut, stitched and fabricated into bags and filtration components. If you convert media yourself, the practical questions are the ones your sewing line asks: bag diameter and length, top construction — snap band, flange or raw edge — bottom construction, seam type, and how the finished bag sits on the cage.',
          'Width matters here too, because it decides how many bag blanks come off a roll and how much offcut you carry. Our rolls are produced at 5.0–5.2 m width, which can be cut down to the width your layout needs.',
        ],
      },
      {
        h: 'What to send with your enquiry',
        list: [
          'Gas temperature — continuous and peak',
          'Dust type, particle size and whether it is damp, oily, abrasive or combustible',
          'Cleaning method — pulse jet, reverse air or shaker',
          'Air-to-cloth ratio, or the collector make and model',
          'Target GSM, thickness and air permeability, if your specification sets them',
          'Finish required, and the roll width that suits your cutting layout',
        ],
        p: [
          'If some of that is unknown, describe the plant and the dust and send a swatch of the media you use today. Send it through the [enquiry form](/contact#enquiry) and our team will recommend a construction; samples of [filter geo bag felt](/products/geotextile/filter-geo-bag-felt) are available on request so you can trial it before a bulk order.',
          'Plants buying filter media can see what we supply on our [filter felt manufacturer in India](/filter-felt-manufacturer-india) page.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What fabric is used for dust collector bags?',
        a: 'Needle punched nonwoven felt is the usual media for pulse-jet and reverse-air collectors, because its depth structure captures dust through the fabric and releases the cake when cleaned. Polyester is the most common fibre for general industrial dust; polypropylene is used for cold, wet or chemically aggressive streams.',
      },
      {
        q: 'What GSM is used for filter bag felt?',
        a: 'Industrial filter felt is commonly supplied in the region of 400–550 GSM, but the right weight depends on the dust, the cleaning method and the pressure drop you can accept. We supply from 100 to 1200 GSM, so the construction is set to your duty rather than to a standard weight.',
      },
      {
        q: 'Can polyester filter felt handle hot gas?',
        a: 'Polyester is generally used up to roughly 130–150 °C continuous, and the real limit drops when the gas carries moisture or acid. Above that range a high-temperature fibre is needed. Tell us your continuous and peak temperatures and we will confirm whether the material we supply suits the duty.',
      },
      {
        q: 'Do you supply finished filter bags?',
        a: 'We supply the felt as roll stock, suitable for further processing into filter bags and filtration components. It is made to be cut, stitched and fabricated, and can be cut to the width your conversion line needs.',
      },
      {
        q: 'Can I test the media before ordering?',
        a: 'Yes. Samples are available on request, so you can check permeability, handling and stitching in your own process first.',
      },
    ],
    relatedProducts: [
      'geotextile/filter-geo-bag-felt',
      'industrial/customised-nonwoven-solutions',
      'geotextile/drainage-soil-erosion-control-geotextile',
    ],
    relatedGuides: ['bag-filter-felt-cement-steel-power-india', 'polyester-vs-polypropylene-nonwoven', 'gsm-in-nonwoven-fabric', 'pp-felt-filter-bag-polypropylene'],
  },

  {
    slug: 'carpet-backing-and-underlay-felt',
    title: 'Carpet backing and flooring underlay felt: a buyer’s guide',
    seoTitle: 'Carpet Backing & Underlay Felt Guide',
    description:
      'The difference between carpet backing felt and flooring underlay, what each contributes to a floor, and how to specify weight, fibre and width when you order.',
    readMins: 5,
    published: '2026-10-10',
    intro:
      'Two of the largest uses for needle punched felt sit inside a floor, where nobody sees them: the backing laminated to a carpet, and the underlay rolled out beneath it. They are different jobs. This guide separates them and sets out what to specify for each.',
    sections: [
      {
        h: 'Two jobs, one family of material',
        p: [
          'Carpet backing is part of the carpet. It is bonded to the carpet during manufacture and travels with it, giving the finished product stability, body and a consistent base for the adhesive or the fitting method.',
          'Underlay is laid loose on the subfloor before the floor covering goes down. It is not part of the carpet, it can be replaced independently, and it is chosen for comfort, impact sound and for levelling out minor irregularities in the floor beneath.',
        ],
      },
      {
        h: 'Primary and secondary backing',
        table: {
          head: ['', 'Primary backing', 'Secondary backing'],
          rows: [
            ['Where it sits', 'The sheet the pile is tufted through', 'Laminated to the back of the tufted carpet'],
            ['Main job', 'Carrying and holding the tufts in place', 'Dimensional stability, body and a fitting surface'],
            ['What it must have', 'Consistent structure that needles and tufts cleanly', 'Strength, stability and a surface that bonds reliably'],
            ['Typical nonwoven role', 'Light to medium weight felt', 'Medium to heavy weight felt'],
          ],
        },
      },
      {
        h: 'What the felt contributes to a carpet',
        list: [
          'Dimensional stability, so the carpet keeps its shape and does not creep or curl',
          'Body underfoot, which changes how the carpet feels in use',
          'A uniform base that takes adhesive consistently across the roll',
          'Help with sound absorption and impact noise within the floor build-up',
          'Some thermal insulation, which makes a hard floor feel warmer',
          'Protection for the pile from grit pressed up from the subfloor',
        ],
        p: [
          'Our [carpet backing felt](/products/industrial/carpet-backing-felt) is made in polyester and PP for exactly this role, in wall-to-wall carpet, rugs, exhibition carpet, automotive carpet and floor mats.',
        ],
      },
      {
        h: 'Underlay: under carpet, laminate, vinyl and wood',
        p: [
          'An underlay has to do three unglamorous things well: cushion the step, take the edge off impact noise, and present a smooth, stable surface so small subfloor imperfections do not read through the finished floor. A needle punched felt does all three because the structure is compressible but recovers, and because the sheet is uniform across its width.',
          'The same material suits carpet, laminate, vinyl and wooden flooring, in residential rooms, offices, hotels and exhibition spaces. Our [flooring underlay felt](/products/industrial/flooring-underlay-felt) is supplied in rolls that cut and lay flat.',
        ],
      },
      {
        h: 'A word about acoustic and thermal numbers',
        p: [
          'Felt helps reduce impact noise and adds thermal resistance, but a rating belongs to a whole floor assembly, not to a fabric. Impact sound performance depends on the subfloor, the fixing method, the floor covering and the detailing at the edges. If your project needs a stated figure, it has to come from a test on the assembly you are actually building.',
          'What we can do is make the material to the weight, thickness and density your specifier asks for, and supply samples so the build-up can be tested as designed.',
        ],
      },
      {
        h: 'Choosing weight and fibre',
        p: [
          'Weight drives almost everything you feel in a floor: a heavier felt is firmer and more stable, a lighter one is softer and cheaper to ship. Backing for a commercial carpet and underlay for a hotel corridor sit at different points, and both are made to order across our 100–1200 GSM range. [GSM in nonwoven fabric](/guides/gsm-in-nonwoven-fabric) explains how weight, thickness and density relate.',
          'On fibre, polyester gives better resilience and recovery, which matters where a floor is walked on constantly; PP — virgin or recycled — is the economical choice and handles damp well. [Polyester vs polypropylene](/guides/polyester-vs-polypropylene-nonwoven) sets out the trade-off in full. Where the felt is visible, as in exhibition flooring, [multi-colour needle punched felt](/products/industrial/multi-colour-needle-punched-felt) is made to a colour.',
        ],
      },
      {
        h: 'What to settle before you order',
        list: [
          'Whether the felt is a carpet backing, an underlay, or both',
          'GSM, thickness and density, or the performance the floor has to deliver',
          'Fibre — polyester, PP (virgin or recycled) or a blend',
          'Roll width and roll length, matched to your laminating line or to the room',
          'Colour, where the material will be seen',
          'How it will be processed — laminated, bonded, cut to size or supplied in full rolls',
        ],
        p: [
          'Rolls are produced at 5.0–5.2 m width and can be cut down. Send the application and the figures you have through the [enquiry form](/contact#enquiry); samples are available on request so the material can be trialled in your own lamination or fitting process.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is carpet backing felt made of?',
        a: 'Needle punched carpet backing felt is usually made from polyester, polypropylene or a blend of the two. Polyester gives better resilience and recovery; PP is the more economical option and handles damp well. We supply both, and blends.',
      },
      {
        q: 'What is the difference between carpet backing and underlay?',
        a: 'Backing is bonded to the carpet during manufacture and is part of the finished product. Underlay is laid separately on the subfloor before the covering goes down, and can be replaced on its own. Backing is specified for stability and bonding; underlay for comfort, impact sound and a smooth base.',
      },
      {
        q: 'What GSM should I use for carpet backing or underlay?',
        a: 'There is no single figure — a secondary backing for a commercial carpet and an underlay for a residential room sit at very different weights. Material is made to order from 100 to 1200 GSM, so tell us the application and the feel or stability you need and we will recommend a weight.',
      },
      {
        q: 'Can nonwoven underlay go under laminate and vinyl?',
        a: 'Yes. The same felt is used under carpet, laminate, vinyl and wooden flooring. Confirm thickness against the floor covering manufacturer’s installation instructions, since some systems set a limit on underlay thickness or compressibility.',
      },
      {
        q: 'Can the felt be supplied in a colour or a cut width?',
        a: 'Colour, GSM, thickness, width and roll length are all made to requirement. Rolls are produced at 5.0–5.2 m and can be cut down to the width your line or your layout needs.',
      },
    ],
    relatedProducts: [
      'industrial/carpet-backing-felt',
      'industrial/flooring-underlay-felt',
      'industrial/multi-colour-needle-punched-felt',
    ],
    relatedGuides: ['gsm-in-nonwoven-fabric', 'polyester-vs-polypropylene-nonwoven', 'exhibition-carpet-needle-punched-nonwoven-india', 'floor-protection-felt-roll-india'],
  },

  {
    slug: 'nonwoven-fabric-for-footwear-and-apparel',
    title: 'Nonwoven fabric for footwear and apparel: where it is used',
    seoTitle: 'Nonwoven Fabric for Footwear & Apparel',
    description:
      'Where needle punched nonwoven goes in a shoe and in a garment — linings, insoles, toe puffs, heel counters and shoulder pads — and how to specify it.',
    readMins: 5,
    published: '2026-10-10',
    intro:
      'Most of the nonwoven in a shoe or a jacket is hidden. It lines, cushions, stiffens and holds a shape, and it has to survive cutting, stitching and lamination on the way there. This guide covers where the material sits in each product and what a buyer needs to settle before ordering.',
    sections: [
      {
        h: 'Why nonwoven rather than woven',
        p: [
          'A nonwoven has no warp and weft, so it has no grain to line up and it does not fray at a cut edge. That makes it cheap to nest and cut, and it means a die-cut component holds its outline without an overlocked edge.',
          'Needle punching also lets thickness and firmness be set by the process rather than by the yarn, so one fibre can produce a soft lining or a firm support simply by being needled differently. For how that compares with the other main route, see [needle punched vs thermal bonded](/guides/needle-punched-vs-thermal-bonded-nonwoven).',
        ],
      },
      {
        h: 'Inside a shoe: where the nonwoven goes',
        list: [
          'Inner lining — the face that sits against the foot, where softness and abrasion resistance matter',
          'Shoe uppers — as a backing layer behind the visible material',
          'Insoles — cushioning under the foot',
          'Heel counters — holding the back of the shoe in shape',
          'Toe-puff support — keeping the toe box from collapsing',
          'Slipper lining — soft, light and inexpensive to cut',
        ],
        p: [
          'The same material runs across sports, safety and casual footwear. Our [nonwoven shoe lining fabric](/products/apparel-footwear/shoe-lining-nonwoven-fabric) is a polyester needle punched felt made for these components.',
        ],
      },
      {
        h: 'What a footwear lining has to deliver',
        p: [
          'A lining fails in service in predictable ways: it wears through where the foot moves against it, it holds damp, or it packs down and loses its cushioning. So three properties get checked first — abrasion resistance at the contact face, breathability through the fabric, and recovery after repeated compression.',
          'Polyester is the usual fibre here because it recovers well and resists abrasion, and because it is stable when laminated. Weight and thickness then tune the balance between a thin lining that keeps the shoe’s internal volume and a thicker one that cushions.',
        ],
      },
      {
        h: 'Inside a garment: shoulder pads and structure',
        p: [
          'A shoulder pad has the opposite problem to a lining. It is not hidden from the eye — its shape is the garment’s shape — so it has to hold a smooth, defined form through wear and cleaning without reading as bulk from the outside.',
          'That calls for resilience rather than softness alone: the fabric must come back after being compressed, and it must not crease into a line that shows through the cloth. Our [shoulder pad nonwoven fabric](/products/apparel-footwear/shoulder-pad-nonwoven-fabric) is a lightweight polyester felt made for blazers, suits, coats, jackets, uniforms and ladies’ fashion garments.',
        ],
      },
      {
        h: 'Weight, thickness and colour',
        p: [
          'Footwear and apparel components live at the light end of the nonwoven range, where small changes in weight are felt immediately — in how a lining breathes, how a pad sits, how a stack of blanks cuts. Material is made to order, so weight and thickness are specified for the component rather than chosen from a stock list; [GSM in nonwoven fabric](/guides/gsm-in-nonwoven-fabric) explains how the two relate.',
          'Colour is a real consideration in these products, because a lining can be visible at the shoe’s opening and a pad can shadow through a pale garment. Colour, like weight and width, is set to requirement.',
        ],
      },
      {
        h: 'Processing: cutting, stitching, laminating, bonding',
        p: [
          'These components are rarely used as supplied. They are die-cut or cut on a cutter, stitched, laminated to foam or to a face fabric, and sometimes moulded or bonded into an assembly. A felt that behaves well in the roll can still misbehave on the line — fraying at a die edge, shifting under a laminating head, or shrinking with heat.',
          'That is the strongest argument for sampling. Samples are available on request, and the useful test is not a handfeel but a short run through your own cutting, stitching and lamination steps.',
        ],
      },
      {
        h: 'What to send with your enquiry',
        list: [
          'The component — lining, insole, heel counter, toe puff, upper backing, shoulder pad or interlining',
          'GSM and thickness, or a sample of the material you use today',
          'Colour, and whether the component is visible in the finished product',
          'Roll width, and whether you need it cut to a narrower width for your line',
          'The processing it must survive — die cutting, stitching, lamination, moulding, bonding',
          'Quantity per order or per month, and your destination country',
        ],
        p: [
          'An existing swatch is worth more than a paragraph of description, so send one if you have it. Use the [enquiry form](/contact#enquiry), or read the [quote checklist](/guides/how-to-request-a-nonwoven-felt-quote) first. Where no standard product fits, [customised nonwoven fabric](/products/industrial/customised-nonwoven-solutions) is developed to the application.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What fabric is used for shoe lining?',
        a: 'Needle punched polyester nonwoven is widely used for shoe linings, insoles, heel counters and toe-puff support, because it is soft at the contact face, resists abrasion, and cuts and stitches without fraying. GSM, thickness and colour are made to the component.',
      },
      {
        q: 'Is nonwoven shoe lining breathable?',
        a: 'A needle punched felt is a porous structure, so air and moisture vapour pass through it. How freely depends on the weight and how heavily the web is needled — a lighter, more open felt breathes more than a dense one. Tell us what the component needs and we will set the construction accordingly.',
      },
      {
        q: 'What GSM is used for shoulder pads?',
        a: 'It depends on the garment and the shape being built — a soft summer jacket and a structured blazer need different material. Shoulder pad fabric sits at the lighter end of our 100–1200 GSM range and is produced to the weight and thickness your pattern requires.',
      },
      {
        q: 'Can the fabric be laminated or bonded to other materials?',
        a: 'Yes. These felts are made to be cut, stitched, laminated and bonded with other footwear and garment materials. Lamination behaviour depends on the fibre and the adhesive system, so trial a sample through your own process before committing.',
      },
      {
        q: 'Can you supply it in our colour and cut width?',
        a: 'Colour, GSM, thickness, width and roll length are all made to requirement. Rolls are produced at 5.0–5.2 m width and can be cut down for your cutting or lamination line.',
      },
    ],
    relatedProducts: [
      'apparel-footwear/shoe-lining-nonwoven-fabric',
      'apparel-footwear/shoulder-pad-nonwoven-fabric',
      'industrial/luggage-bag-support-felt',
    ],
    relatedGuides: ['gsm-in-nonwoven-fabric', 'needle-punched-vs-thermal-bonded-nonwoven'],
  },

  {
    slug: 'geotextile-for-drainage-and-erosion-control',
    title: 'Geotextile for drainage and erosion control: how to specify it',
    seoTitle: 'Geotextile for Drainage & Erosion Control',
    description:
      'How nonwoven geotextile filters and drains in French drains, pipe wrapping, slopes and embankments — and what to settle before you order the fabric.',
    readMins: 6,
    published: '2026-10-10',
    intro:
      'Under a road, a geotextile mostly keeps two layers apart. In a drain or on a slope its job is different: water has to pass through it freely for years while the soil behind it stays put. This guide covers that filtration role, where the fabric goes, and what to specify.',
    sections: [
      {
        h: 'Filtration and drainage, not just separation',
        p: [
          'A drainage geotextile does two things at once that pull against each other. It must be open enough that water moves through it without building pressure, and tight enough that fine soil particles do not wash through and silt up the drain behind it.',
          'A needle punched nonwoven suits this because it is thick and three-dimensional. Water passes through the plane of the fabric and can also move along it, while the tangled fibre structure holds back fines. Separation is covered more broadly in our [nonwoven geotextile guide](/guides/nonwoven-geotextile-guide); this page is about the filtering jobs.',
        ],
      },
      {
        h: 'Where drainage geotextile is used',
        list: [
          'French drains — lining the trench so the stone stays clean',
          'Subsurface and trench drains under roads, yards and sports fields',
          'Wrapping perforated pipe, so the perforations do not block with fines',
          'Behind retaining walls, where water has to escape instead of loading the wall',
          'Slope and embankment protection, under rock or soil cover',
          'Canal, pond and reservoir banks',
          'Rainwater-harvesting structures and landscaping and garden drainage',
        ],
        p: [
          'Our [drainage and soil erosion control geotextile](/products/geotextile/drainage-soil-erosion-control-geotextile) is made for these applications, and [pipeline and cable protection geotextile](/products/geotextile/pipeline-cable-protection-geotextile) covers the related job of cushioning buried utilities against sharp backfill.',
        ],
      },
      {
        h: 'The filtration balance: retain soil, pass water',
        p: [
          'Two properties describe the balance. Permeability, usually expressed for geotextiles as permittivity, says how readily water crosses the fabric. Opening size — reported as apparent opening size or as O90 depending on the standard — says how large a particle can pass. How each is tested is explained in our [geotextile test methods guide](/guides/geotextile-test-methods-explained). A good filter has an opening size small enough to retain the soil it faces and a permeability comfortably higher than the soil’s own.',
          'The numbers that matter follow from the soil, not from the fabric. Fine silts and clays need a tighter filter than a sandy gravel, and a project design will normally state the required values. Send those values with your enquiry; where a design has not set them, describe the soil and the drain and we will discuss what suits.',
        ],
      },
      {
        h: 'Wrapping a drain or a perforated pipe',
        list: [
          'Line the trench before the stone goes in, with enough fabric to fold over the top of the backfill',
          'Lap joints generously — figures in the region of 300 mm are commonly specified, but the project detail governs',
          'Keep soil, mud and site traffic off the fabric face while it is open',
          'Lay it to the trench profile without stretching it taut across voids',
          'Cover it soon after laying, rather than leaving the drain open for days',
        ],
        p: [
          'Installation details are the engineer’s to set, and the figures above are general practice rather than a specification. Follow the drawings for your project.',
        ],
      },
      {
        h: 'Slopes, embankments and erosion control',
        p: [
          'On a slope the failure to prevent is washout: rainwater runs over or through the surface and carries soil with it. A geotextile placed under rock armour, gabions or a soil cover holds the ground surface together, lets water pass without pressure building behind the cover, and keeps the cover material from sinking into the soil.',
          'The same reasoning applies on canal and pond banks, and behind retaining walls, where water that cannot escape becomes a load on the structure. The fabric has to survive placement — stone dropped on it, plant tracking over it — so weight is chosen for the installation as much as for the filtration.',
        ],
      },
      {
        h: 'Durability underground, and exposure above it',
        p: [
          'Polypropylene and polyester nonwovens are resistant to moisture, rot, biological attack and most soil chemistry, which is why they last in a buried drain. [Polyester vs polypropylene](/guides/polyester-vs-polypropylene-nonwoven) sets out how the two differ.',
          'Sunlight is the one real weakness. Geotextiles lose strength with prolonged UV exposure, which is why they are specified to be covered soon after they are laid. [How long geotextile lasts](/guides/how-long-does-geotextile-last) sets out every factor. If your programme means fabric will stay open for an extended period, say so when you enquire so it can be factored into the material and the handling.',
        ],
      },
      {
        h: 'What to settle before you order',
        list: [
          'The function — filtration, drainage, erosion control, or a combination',
          'Soil type at the interface, and the water flow you expect',
          'Any permeability, permittivity, opening size or strength value the design requires',
          'GSM and thickness, as set by that design',
          'Roll width and roll length, matched to the trench or slope layout so overlaps and waste work out',
          'Fibre — PP (virgin or recycled) or polyester',
          'Quantity, destination port and any test certificate your market requires',
        ],
        p: [
          'Material is made to order from 100 to 1200 GSM in roll widths of 5.0–5.2 m. Send the application, the design values and the quantity through the [enquiry form](/contact#enquiry); samples are available on request. If you are also laying fabric under a carriageway, read [geotextile for road construction](/guides/geotextile-for-road-construction).',
          'Buying in volume? The [non woven geotextile manufacturer in India](/non-woven-geotextile-manufacturer-india) page explains our range and supply.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which geotextile is used for a French drain?',
        a: 'A needle punched nonwoven geotextile, because water passes through its thickness while the fibre structure holds fine soil back. The weight and opening size depend on the soil at the trench face and on the project design.',
      },
      {
        q: 'Woven or nonwoven geotextile for drainage?',
        a: 'Nonwoven, for drainage and filtration. A thick needle punched fabric lets water move through and along it, which is what a drain needs. Woven geotextiles are generally chosen where tensile strength and reinforcement matter more than flow. See [woven vs nonwoven geotextile](/guides/woven-vs-nonwoven-geotextile).',
      },
      {
        q: 'What GSM is needed for drainage geotextile?',
        a: 'It follows from the soil, the flow and the installation conditions rather than from a standard figure, and a project design will usually state it. We supply from 100 to 1200 GSM to the specification you send, and can discuss a weight if the design has not set one.',
      },
      {
        q: 'Can geotextile be left exposed to sunlight?',
        a: 'Only briefly. Prolonged UV exposure weakens the fabric, so geotextiles are normally specified to be covered soon after laying. If the fabric has to stay open for longer on your site, tell us when you enquire.',
      },
      {
        q: 'How much overlap is needed at a joint?',
        a: 'That is set by the project design. Figures in the region of 300 mm are commonly specified for drains, with more where the ground is soft or uneven, but follow the engineer’s detail for your site.',
      },
    ],
    relatedProducts: [
      'geotextile/drainage-soil-erosion-control-geotextile',
      'geotextile/pipeline-cable-protection-geotextile',
      'geotextile/pp-geotextile-fabric-for-civil-works',
    ],
    relatedGuides: ['geotextile-for-road-construction', 'nonwoven-geotextile-guide', 'geotextile-retaining-wall-drainage-india'],
  },

  {
    slug: 'geotextile-gsm-for-road-construction-india',
    title: 'Which GSM of nonwoven geotextile for road construction in India?',
    seoTitle: 'Which GSM Geotextile for Roads in India?',
    description:
      'Which GSM nonwoven geotextile for road work in India: indicative ranges, why heavier is not always better, and what else goes in the specification.',
    readMins: 6,
    published: '2026-10-16',
    updated: '2026-12-14',
    intro:
      'Buyers often ask for “150 GSM geotextile” as if the number settles the choice. GSM is the weight of the fabric per square metre, and it is a useful starting point, but the right grade for a road depends on the subgrade, the aggregate, the traffic and the specification your engineer works to. This guide explains what GSM does and does not tell you.',
    keyPoints: [
      'There is no single right GSM for a road: the subgrade, aggregate, traffic and the project specification decide it.',
      'As a rough guide, about 100–200 GSM is common for separation over firm ground, 200–400 GSM on softer or wetter ground, and 400 GSM and above under angular stone or heavy traffic.',
      'GSM alone is not a specification: add function, fibre, strength and puncture values, permeability and roll size.',
      'On Indian public works the specification usually refers to MoRTH and IRC; confirm the current edition with your engineer.',
    ],
    sections: [
      {
        h: 'What GSM tells you',
        p: [
          'GSM is grams per square metre. In a needle punched nonwoven, more weight means more fibre, so a heavier fabric is generally thicker, stronger against puncture and better at carrying water along its own plane. Our [GSM guide](/guides/gsm-in-nonwoven-fabric) explains how it is measured.',
          'It does not tell you the strength, the pore size or the permeability of the fabric. Two fabrics of the same GSM, made from different fibre or with different needling, can behave differently.',
        ],
      },
      {
        h: 'Indicative ranges, not a specification',
        list: [
          'Lighter grades, roughly 100–200 GSM — commonly seen for separation and filtration over a reasonably firm subgrade with fine, rounded aggregate',
          'Mid grades, roughly 200–400 GSM — common where the subgrade is softer or wetter, or where drainage along the fabric matters',
          'Heavier grades, 400 GSM and above — used where angular stone, heavy traffic or a risk of puncture and installation damage calls for a thicker, tougher fabric',
        ],
        p: [
          'Treat these as the bands people usually discuss, not as design values. The grade for your road is set by the project design and the specification it cites.',
        ],
      },
      {
        h: 'Where common road situations tend to sit',
        table: {
          head: ['Situation', 'Band people usually discuss (indicative)', 'What pushes it higher'],
          rows: [
            ['Village or access road on firm, well-drained ground, rounded aggregate', 'About 100–200 GSM', 'Wet-season soft patches, heavier construction traffic'],
            ['Road or embankment over soft clay or wet ground, such as black cotton soil', 'About 200–400 GSM', 'A very weak subgrade, heavy axle loads'],
            ['Haul road, heavy traffic or angular stone', '400 GSM and above', 'Risk of puncture and installation damage'],
            ['Wrap around an edge drain or filter layer behind a wall', 'Light to mid grades, set by what the soil needs to be filtered', 'Coarse, angular stone against the fabric'],
            ['Railway ballast separation', 'Heavier grades, set by the owner’s specification', 'Ballast load and angular stone'],
          ],
        },
        p: [
          'These are the bands buyers usually discuss, not design values. They are here so you can tell whether a quote is in a sensible range, not to replace the project design.',
        ],
      },
      {
        h: 'Four questions to settle the grade',
        list: [
          'What is under the fabric? The soil and its strength, from the site investigation, not from appearance',
          'What goes on top? Stone size and shape, layer thickness, and whether construction traffic runs on it',
          'What will drive over it, and when? Include the heavy plant during construction, not only the finished road',
          'What does the tender or drawing already say? If it names a grade or test values, that settles it',
        ],
        p: [
          'Answer these and your engineer can pick the grade in minutes. Send the answers with your enquiry and we will quote against them.',
        ],
      },
      {
        h: 'What else belongs in the specification',
        list: [
          'Function — separation, filtration, drainage, protection or a combination',
          'Fibre — PP (virgin or recycled) or polyester; see [polyester vs polypropylene](/guides/polyester-vs-polypropylene-nonwoven)',
          'Strength and puncture figures your design requires',
          'Permeability and pore size, so the fabric passes water but holds the soil',
          'Thickness, roll width and roll length',
        ],
        p: [
          'On Indian public works, the technical specification commonly refers to the MoRTH specifications and IRC guidance on geosynthetics. Your project engineer decides which clauses and test values apply; confirm the current edition and send us the figures your specification asks for.',
        ],
      },
      {
        h: 'Indian documents a road specification may cite',
        table: {
          head: ['Document', 'What it covers', 'What to check'],
          rows: [
            ['IRC:SP:59-2019', 'Indian Roads Congress guidelines for using geosynthetics in road pavements and associated works', 'Which function and grade the design takes from it'],
            ['IS 16362', 'BIS specification for geotextiles in road work. The 2020 edition covers subgrade stabilisation in pavements; the 2024 revision also covers subsurface drainage, separation, filtration and erosion control', 'Which edition the contract names; the requirement tables are by function'],
            ['MoRTH Specifications for Road and Bridge Works', 'The national road specification; geosynthetics have their own section', 'Which clauses and test values the tender applies'],
          ],
        },
        p: [
          'These documents set requirements by function and by property, such as strength, puncture resistance, opening size and permeability, not by GSM alone. Read the clause your tender cites and send us the property values; the GSM follows from them. Our [test methods guide](/guides/geotextile-test-methods-explained) explains what each property means.',
        ],
      },
      {
        h: 'Higher GSM is not always better',
        p: [
          'A heavier fabric costs more per square metre and can be harder to handle. On a firm subgrade with fine aggregate, a very heavy fabric adds cost without adding performance. Match the grade to the job instead of defaulting to the heaviest.',
        ],
      },
      {
        h: 'What we can supply',
        p: [
          'Needle punched nonwoven geotextile is made to order across a 100–1200 GSM range in roll widths of 5.0–5.2 m, in PP (virgin or recycled) or polyester. See our [PP geotextile for civil works](/products/geotextile/pp-geotextile-fabric-for-civil-works), and the wider guide to [geotextile for road construction in India](/guides/geotextile-for-road-construction).',
          'Send the GSM and the test values your specification requires through the [enquiry form](/contact#enquiry), or read the [quote checklist](/guides/how-to-request-a-nonwoven-felt-quote) first. Samples are available on request.',
          'To turn the road area into rolls and tonnes, use the [geotextile roll calculator](/guides/geotextile-roll-weight-and-coverage).',
          'Tender buyers can find our range, test reports and dispatch details on the [non woven geotextile manufacturer in India](/non-woven-geotextile-manufacturer-india) page.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What GSM geotextile is used for roads?',
        a: 'It depends on the subgrade, aggregate and traffic. Lighter grades of roughly 100–200 GSM are common for separation over firmer ground, and heavier grades are used on soft or wet subgrades or with angular stone. The project design and specification set the value.',
      },
      {
        q: 'What GSM geotextile is used for rural or village roads?',
        a: 'Lighter grades of roughly 100–200 GSM are commonly discussed over firm, well-drained ground, and heavier grades where the ground is soft or wet. The project design and specification set the value for your road.',
      },
      {
        q: 'Does a government road scheme or MoRTH fix the GSM?',
        a: 'Public-works specifications can name the grade and the test values. Read the tender and ask your project engineer which clauses apply, and confirm the current edition. We cannot say what a particular scheme requires; send us the values it names and we will quote against them.',
      },
      {
        q: 'Which Indian standard covers geotextile for roads?',
        a: 'Road work in India commonly refers to IRC:SP:59-2019 (guidelines on geosynthetics in road pavements), IS 16362 (the BIS specification; check whether the contract names the 2020 edition or the 2024 revision) and the geosynthetics section of the MoRTH specifications. The tender says which applies.',
      },
      {
        q: 'Is a higher GSM geotextile always better?',
        a: 'No. A heavier fabric costs more and may add nothing on a firm subgrade. Choose the grade the design requires.',
      },
      {
        q: 'Is GSM enough to specify a geotextile?',
        a: 'No. Also give the function, fibre, strength and puncture figures, permeability, thickness and roll size your design requires.',
      },
      {
        q: 'What GSM range can you supply?',
        a: 'Needle punched nonwoven geotextile is made to order across 100–1200 GSM in roll widths of 5.0–5.2 m.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/drainage-soil-erosion-control-geotextile',
      'geotextile/pipeline-cable-protection-geotextile',
    ],
    relatedGuides: ['geotextile-pipeline-cable-protection-india', 'geotextile-for-road-construction', 'gsm-in-nonwoven-fabric', 'geotextile-roll-weight-and-coverage'],
  },

  {
    slug: 'nonwoven-geotextile-for-railway-track-india',
    title: 'Nonwoven geotextile for railway track in India: separation under ballast',
    seoTitle: 'Nonwoven Geotextile for Railway Track India',
    description:
      'How a needle punched nonwoven geotextile separates ballast from subgrade on railway track in India, where it is laid, and what to specify before you order.',
    readMins: 5,
    published: '2026-10-16',
    intro:
      'Under a railway track, ballast sits on a formation of soil that is often softer and wetter than the stone above it. Without a barrier, fine soil is pumped up into the ballast under every passing train. A nonwoven geotextile keeps the layers apart and lets water drain. This guide covers where it is used and what to settle before you order.',
    sections: [
      {
        h: 'The problem under the ballast',
        p: [
          'Trains load the track thousands of times a day. Where the formation is soft or wet, fine soil works up into the ballast as slurry, and the ballast works down into the soil. The ballast becomes fouled, drains poorly and loses the support it was laid to give, so the track needs more frequent attention.',
        ],
      },
      {
        h: 'What the geotextile does',
        list: [
          'Separation — keeps ballast or blanket stone from mixing with the subgrade',
          'Filtration — lets water pass while holding fine soil back',
          'Drainage — carries water out from under the track',
          'Protection — cushions the formation against sharp stone',
        ],
        p: [
          'These functions are described in our [nonwoven geotextile guide](/guides/nonwoven-geotextile-guide).',
        ],
      },
      {
        h: 'Where it is used',
        list: [
          'Between the formation and the ballast or blanket layer on new track',
          'In formation rehabilitation, where soft spots and mud pumping have developed',
          'At level crossings, yards and sidings',
          'Under industrial and port rail sidings',
        ],
      },
      {
        h: 'Why a thick, needle punched fabric',
        p: [
          'Stone ballast is angular and heavy, and it is placed with machinery. A thick needle punched nonwoven resists puncture and abrasion better than a thin fabric, and its felt-like structure drains well. Heavier grades are normally chosen for this duty; see our [GSM guide for road geotextile](/guides/geotextile-gsm-for-road-construction-india) for how weight relates to performance.',
        ],
      },
      {
        h: 'Specifications on Indian rail projects',
        p: [
          'Railway works are normally tendered against the owner’s specification. RDSO has issued a specification for nonwoven geotextile used as a separator and filter in track, and tenders may cite it or the project’s own technical requirements. The engineer decides which test values apply; confirm the current edition and send us the figures your tender asks for.',
        ],
      },
      {
        h: 'What to specify when you order',
        list: [
          'Function — separation, filtration, drainage or a combination',
          'Fibre — PP (virgin or recycled) or polyester',
          'GSM, thickness, and the strength and puncture values your specification requires',
          'Roll width and length — we supply widths of 5.0–5.2 m',
          'Overlap and cover, as set by the engineer; PP is sensitive to prolonged sunlight, so it is normally covered soon after it is laid',
        ],
        p: [
          'Send your requirement through the [enquiry form](/contact#enquiry) or use the [quote checklist](/guides/how-to-request-a-nonwoven-felt-quote). Samples are available on request. For the grades we supply and how an order works, see our [geotextile fabric supplier page for India](/non-woven-geotextile-manufacturer-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why use geotextile under railway ballast?',
        a: 'It keeps ballast and the soft formation below from mixing, lets water drain, and helps the track hold its alignment between maintenance visits.',
      },
      {
        q: 'Which geotextile is used under railway track?',
        a: 'Thick needle punched nonwoven geotextile of polypropylene or polyester is commonly used. The grade is set by the project specification.',
      },
      {
        q: 'Is there an Indian railway specification for nonwoven geotextile?',
        a: 'RDSO has issued a specification for nonwoven geotextile used as a separator and filter in track. Confirm the current edition and the values your tender requires.',
      },
      {
        q: 'What roll width do you supply?',
        a: 'Roll widths of 5.0–5.2 m, with GSM, thickness and roll length set to the project requirement.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/drainage-soil-erosion-control-geotextile',
      'geotextile/pipeline-cable-protection-geotextile',
    ],
    relatedGuides: ['geotextile-airport-runway-taxiway-apron-india', 'geotextile-for-road-construction', 'nonwoven-geotextile-guide'],
  },

  {
    slug: 'nonwoven-manufacturers-in-india',
    title: 'Nonwoven manufacturers in India: types, uses and how to choose one',
    seoTitle: 'Nonwoven Manufacturers in India: Buyer Guide',
    description:
      'Indian nonwoven manufacturers differ by process: spunbond, spunlace, meltblown, needle punched, thermal bonded. See which suits your use and how to choose one.',
    readMins: 7,
    published: '2026-10-17',
    intro:
      'Searching for “nonwoven manufacturers in India” returns very different companies: some make light spunbond for bags and hygiene, others make thick needle punched felt for geotextile, automotive and filtration. They are not interchangeable. This guide explains the main processes, what each is used for, and how to pick the right manufacturer for your product.',
    sections: [
      {
        h: 'The main nonwoven processes',
        list: [
          'Spunbond — continuous filaments laid into a web and bonded; light, strong fabrics for bags, agriculture, hygiene and medical covers',
          'Spunlace — fibres entangled with water jets; soft, drapable fabric used for wipes and medical products',
          'Meltblown — very fine fibres; used where fine filtration is needed, for example in masks and filter layers',
          'Needle punched — fibres entangled mechanically with barbed needles; thick, dense felt for geotextile, automotive, filtration and industrial use',
          'Thermal bonded — a web of fibres with a low-melt component fused by heat; lighter, loftier material for insulation, linings and padding',
        ],
        p: [
          'Most Indian manufacturers specialise in one or two of these. A company that is excellent at spunbond for carry bags is not necessarily the right source for a 600 GSM geotextile.',
        ],
      },
      {
        h: 'Match the process to your product',
        list: [
          'Thin, light, smooth fabric for bags, covers or hygiene — look for spunbond or spunlace producers',
          'Fine filtration layers — look for meltblown producers',
          'Thick felt, geotextile, automotive felt, filter felt or padding — look for needle punched producers',
          'Light, lofty insulation or lining material — look for thermal bonded producers',
        ],
        p: [
          'Kiran Nonwovens works in the last two groups: needle punched and thermal bonded felt and geotextile, in a 100–1200 GSM range and roll widths of 5.0–5.2 m. We do not supply spunbond, spunlace or meltblown fabric, and we would rather say so than quote on something we cannot supply well.',
        ],
      },
      {
        h: 'What to check in any manufacturer',
        list: [
          'Does the plant make the construction you need, in your GSM and width?',
          'Will it make to your specification, or only sell standard grades?',
          'Can you get a sample to test in your own process?',
          'Who actually makes the material, and where?',
          'Which test reports can it provide for your market?',
          'What export documents and packing does it provide?',
        ],
        p: [
          'Our [buyer checklist for nonwoven manufacturers](/guides/needle-punched-nonwoven-manufacturer-india) goes through each point, and our [quote checklist](/guides/how-to-request-a-nonwoven-felt-quote) lists what to send so you get an accurate price the first time.',
        ],
      },
      {
        h: 'Where our material is made',
        p: [
          'Kiran Nonwovens exports material made at the plant of its manufacturing partner, Miracle Nonwoven Industries, in Phagi, Jaipur. You agree the specification with us, approve a sample, and the order is produced and shipped against it. See the [manufacturing page](/manufacturing) for the processes, and the [needle punched felt page](/needle-punched-felt-india) for the range and how an order works.',
        ],
      },
      {
        h: 'Where needle punched nonwoven is used',
        p: [
          'The main uses of the material we supply are geotextile for roads, railways and drainage (see [geotextile for road construction in India](/guides/geotextile-for-road-construction)), automotive felt (see the [NVH felt guide](/guides/automotive-nvh-felt-guide)), filter felt (see the [dust collector felt guide](/guides/dust-collector-filter-bag-felt)), footwear and apparel components, flooring, packaging and medical padding.',
        ],
      },
      {
        h: 'Buying from within India',
        p: [
          'Our office is in Adarsh Nagar, Jaipur, and the material is made at our partner\u2019s plant in Phagi, Jaipur. Where we are, which processes we run and what to send for a domestic order are on our [India page](/india).',
        ],
      },
      {
        h: 'Buying from India as an overseas importer',
        p: [
          'Confirm the construction, fibre, GSM and width first, then the paperwork: the HS code (see our [HS code guide](/guides/hs-code-nonwoven-felt-geotextile)), test reports your market asks for, and how the rolls are packed for sea or air freight. Send your specification through the [enquiry form](/contact#enquiry) and our export team replies with specifications and pricing. Samples are available on request.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What types of nonwoven fabric are made in India?',
        a: 'Spunbond, spunlace, meltblown, needle punched and thermal bonded nonwovens are all made in India. Each suits different uses, and most manufacturers specialise in one or two processes.',
      },
      {
        q: 'Which Indian manufacturer is the best for nonwoven fabric?',
        a: 'There is no single best. The right one depends on the process, GSM, width and application you need. Check that the plant makes your construction, will make to your specification and can provide samples and test reports.',
      },
      {
        q: 'What does Kiran Nonwovens make?',
        a: 'Needle punched and thermal bonded nonwoven felt and geotextile, in a 100–1200 GSM range and roll widths of 5.0–5.2 m, made to the buyer’s specification. We do not supply spunbond, spunlace or meltblown fabric.',
      },
      {
        q: 'Do you export?',
        a: 'Yes. Kiran Nonwovens supplies export buyers from India. Include your destination country in the enquiry so we can quote correctly.',
      },
    ],
    relatedProducts: [
      'industrial/customised-nonwoven-solutions',
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'automotive/automotive-needle-punched-felt',
    ],
    relatedGuides: ['needle-punched-nonwoven-manufacturer-india', 'needle-punched-vs-thermal-bonded-nonwoven', 'non-woven-felt-meaning-and-uses'],
  },

  {
    slug: 'orthopaedic-cast-padding-nonwoven-india',
    title: 'Nonwoven orthopaedic cast padding from India: what to specify',
    seoTitle: 'Nonwoven Orthopaedic Cast Padding India Guide',
    description:
      'What converters and importers should specify when buying nonwoven undercast padding from India: fibre, GSM, thickness, tearability, width and roll length.',
    readMins: 5,
    published: '2026-10-16',
    intro:
      'Undercast padding sits between the skin and a plaster or synthetic cast. It is a simple material, but small differences in fibre, weight and tearability decide whether it wraps smoothly and feels comfortable. This guide covers what to specify when you buy nonwoven cast padding as roll stock from an Indian supplier.',
    sections: [
      {
        h: 'What cast padding has to do',
        list: [
          'Cushion the skin and bony points against the cast',
          'Spread pressure evenly so the cast does not rub',
          'Wrap and conform easily around a limb',
          'Tear cleanly by hand when the clinician needs to cut a length',
          'Stay in place while the cast material is applied over it',
        ],
        p: [
          'A needle punched or thermal bonded nonwoven suits this job because it is soft, uniform and does not fray at the edge.',
        ],
      },
      {
        h: 'Fibre: viscose, polyester or a blend',
        list: [
          'Viscose — soft and absorbent, often chosen where comfort and moisture handling matter most',
          'Polyester — resilient and quick to recover its loft; does not absorb moisture',
          'Blends — balance softness, loft and cost',
        ],
        p: [
          'Which one is right depends on your product and your market. See [polyester vs polypropylene nonwoven](/guides/polyester-vs-polypropylene-nonwoven) for how the synthetic fibres differ.',
        ],
      },
      {
        h: 'What to put in the specification',
        list: [
          'Fibre or blend',
          'GSM and thickness — these set the cushioning',
          'Tearability and softness, which you can judge on a sample',
          'Colour — usually white',
          'Roll width and length, so your slitting and rewinding line runs efficiently',
          'The finished bandage widths you plan to cut, because they decide the slit width',
        ],
        p: [
          'Our [GSM guide](/guides/gsm-in-nonwoven-fabric) explains how weight relates to thickness and feel.',
        ],
      },
      {
        h: 'Roll stock for converters',
        p: [
          'Most buyers convert the roll into finished padding rolls themselves: slitting, rewinding and packing. Ask for a roll width and length that match your equipment. Our [orthopaedic cast padding](/products/industrial/orthopaedic-cast-padding) is made to order in customised widths, thicknesses, GSM and roll lengths.',
        ],
      },
      {
        h: 'Medical-use requirements',
        p: [
          'We supply the nonwoven material. The requirements for the finished medical product, such as cleanliness, packaging and the regulatory status in your market, are for the converter and the market to settle. Tell us what you need early, and we will discuss what can be supplied before you order.',
        ],
      },
      {
        h: 'Sample first, then order',
        p: [
          'Padding is judged by hand, so test a sample before committing. Samples are available on request. Send your specification through the [enquiry form](/contact#enquiry), or use the [quote checklist](/guides/how-to-request-a-nonwoven-felt-quote) so we can quote accurately the first time. For the wider picture of buying from India, see [nonwoven manufacturers in India](/guides/nonwoven-manufacturers-in-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is nonwoven cast padding made from?',
        a: 'Viscose, polyester or a blend of the two, formed into a soft nonwoven by needle punching or thermal bonding. The fibre is chosen for softness, loft and moisture handling.',
      },
      {
        q: 'What should I check in a cast padding sample?',
        a: 'Softness, how cleanly it tears by hand, how it wraps around a limb, and whether it holds its thickness.',
      },
      {
        q: 'Can you supply cast padding in custom widths and GSM?',
        a: 'Yes. It is made to order in customised widths, thicknesses, GSM and roll lengths.',
      },
      {
        q: 'Is the material sold as a finished medical product?',
        a: 'We supply the nonwoven material as roll stock. Requirements for the finished product are for the converter and the destination market, and we will discuss them before you order.',
      },
    ],
    relatedProducts: [
      'industrial/orthopaedic-cast-padding',
      'industrial/customised-nonwoven-solutions',
      'industrial/packaging-protective-felt',
    ],
    relatedGuides: ['gsm-in-nonwoven-fabric', 'nonwoven-manufacturers-in-india'],
  },
  {
    slug: 'shoulder-pad-nonwoven-fabric-india',
    title: 'Shoulder pad nonwoven fabric from India: how to specify it',
    seoTitle: 'Shoulder Pad Nonwoven Fabric India Guide',
    description:
      'What garment makers and pad converters should specify when buying shoulder pad nonwoven fabric from India: fibre, weight, loft, colour and roll width.',
    readMins: 5,
    published: '2026-10-17',
    intro:
      'A shoulder pad is a small component that decides how a whole garment reads. Get the material wrong and the shoulder collapses after a season, or worse, shows a ridge through the cloth. This guide covers what the nonwoven has to do, and what to settle before you buy it as roll stock from India.',
    sections: [
      {
        h: 'What the pad has to do',
        list: [
          'Build the shoulder line the pattern was cut for',
          'Hold that shape through wear, pressing and cleaning',
          'Stay invisible from outside — no ridge, no shadow, no crease line',
          'Add as little weight and bulk as the look allows',
          'Cut, stitch and laminate cleanly on a production line',
        ],
        p: [
          'The last point matters more than it sounds. A fabric that feels right by hand can still fray at a die edge or shift under a laminating head, and that only shows up in a production run.',
        ],
      },
      {
        h: 'Nonwoven wadding, moulded foam and cut-and-sewn pads',
        table: {
          head: ['', 'Nonwoven wadding', 'Moulded foam', 'Cut-and-sewn layers'],
          rows: [
            ['How the pad is built', 'Layers of needle punched fabric cut to shape', 'Foam moulded to a shoulder form', 'Several fabric layers stitched together'],
            ['Shape control', 'From the layering and the stitching', 'Built into the mould', 'From the pattern of each layer'],
            ['Feel', 'Softer, more textile', 'Firmer, more uniform', 'Varies with the layers chosen'],
            ['Breathability', 'Open fibre structure lets air through', 'Depends on the foam', 'Open, like the fabrics used'],
            ['Usual fit', 'Tailoring, formal wear, uniforms', 'Structured and sportswear shapes', 'Tailoring where a specific profile is wanted'],
          ],
        },
        p: [
          'We supply the nonwoven fabric for the first and third routes. The finished pad is assembled by the garment maker or a pad converter.',
        ],
      },
      {
        h: 'Why polyester needle punched fabric',
        p: [
          'Polyester recovers its loft after being compressed, which is what keeps a shoulder from going flat after a few wearings. It does not absorb moisture, so it is stable through pressing and cleaning, and it holds up to lamination.',
          'Needle punching sets the firmness through the process rather than the yarn, so the same fibre can give a soft, light wadding or a firmer support simply by being needled differently. See [needle punched vs thermal bonded](/guides/needle-punched-vs-thermal-bonded-nonwoven) for how the two main routes compare.',
        ],
      },
      {
        h: 'Weight, thickness and loft',
        p: [
          'Shoulder pad fabric sits at the light end of the nonwoven range, and small changes are felt immediately — in how the pad sits, how it presses, and how a stack of blanks cuts. A soft summer jacket and a structured blazer want different material, so weight and thickness are specified for the garment rather than picked from a stock list.',
          'Material is made to order from 100 to 1200 GSM, which covers this end comfortably. [GSM in nonwoven fabric](/guides/gsm-in-nonwoven-fabric) explains how weight, thickness and density relate.',
        ],
      },
      {
        h: 'Colour, and what shows through a pale cloth',
        p: [
          'White and ecru cover most work, but a pad under a pale or lightweight shell can shadow through, so the fabric is sometimes matched closer to the garment. Colour is made to requirement along with weight, thickness and width.',
        ],
      },
      {
        h: 'Cutting, stitching, laminating and pressing',
        p: [
          'Pads are die-cut or cut on a cutter, stitched, often laminated to foam or to a face fabric, and pressed. Each of those steps can expose a problem the roll does not show: a frayed die edge, slippage under the laminating head, or loss of loft under heat.',
          'That is the argument for sampling. Samples are available on request, and the test worth doing is a short run through your own cutting, stitching, lamination and pressing — not a handfeel. Confirm your pressing conditions against the sample rather than against a figure on paper.',
        ],
      },
      {
        h: 'Buying the fabric from India',
        p: [
          'India has a deep garment manufacturing base, so most buyers for this material are garment factories and pad converters sourcing roll stock, not finished pads. What you are buying is the fabric; the pad is made on your line or your converter’s.',
          'Kiran Nonwovens exports material made at the plant of its manufacturing partner, Miracle Nonwoven Industries — see the [manufacturing page](/manufacturing) for the processes. For the wider picture of sourcing nonwovens from India, read [nonwoven manufacturers in India](/guides/nonwoven-manufacturers-in-india).',
        ],
      },
      {
        h: 'What to send with your enquiry',
        list: [
          'The garment — blazer, suit, coat, jacket, uniform or fashion piece — and the shoulder shape you are building',
          'GSM and thickness, or a swatch of the material you use today',
          'Colour, and whether the shell fabric is pale or lightweight',
          'Roll width, and whether you need it cut narrower for your line',
          'The processing it must survive — die cutting, stitching, lamination, pressing',
          'Quantity per order or per month, and your destination country',
        ],
        p: [
          'A swatch is worth more than a paragraph of description, so send one if you have it. Use the [enquiry form](/contact#enquiry), or read the [quote checklist](/guides/how-to-request-a-nonwoven-felt-quote) first. Our [shoulder pad nonwoven fabric](/products/apparel-footwear/shoulder-pad-nonwoven-fabric) page lists the standard range, and where nothing standard fits, [customised nonwoven fabric](/products/industrial/customised-nonwoven-solutions) is developed to the application.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What fabric is used for shoulder pads?',
        a: 'Needle punched polyester nonwoven is widely used, because it recovers its loft after compression, stays stable through pressing and cleaning, and cuts without fraying. GSM, thickness and colour are made to the garment.',
      },
      {
        q: 'What GSM is used for shoulder pad fabric?',
        a: 'It depends on the garment and the shape being built — a soft summer jacket and a structured blazer need different material. The fabric sits at the lighter end of our 100–1200 GSM range and is produced to the weight and thickness your pattern requires.',
      },
      {
        q: 'What is the difference between nonwoven wadding and foam shoulder pads?',
        a: 'Wadding pads are built from layers of nonwoven fabric cut to shape, so the shape comes from the layering and stitching, and the pad feels more textile. Foam pads are moulded to a form, so the shape is built into the mould and the feel is firmer. We supply the nonwoven fabric, not moulded foam.',
      },
      {
        q: 'Do you supply finished shoulder pads?',
        a: 'We supply the fabric as roll stock, made to be cut, stitched and laminated. The finished pad is assembled by the garment maker or a pad converter.',
      },
      {
        q: 'Can you supply it in our colour and cut width?',
        a: 'Colour, GSM, thickness, width and roll length are all made to requirement. Rolls are produced at 5.0–5.2 m width and can be cut down for your cutting or lamination line. Samples are available on request.',
      },
    ],
    relatedProducts: [
      'apparel-footwear/shoulder-pad-nonwoven-fabric',
      'apparel-footwear/shoe-lining-nonwoven-fabric',
      'industrial/customised-nonwoven-solutions',
    ],
    relatedGuides: ['nonwoven-fabric-for-footwear-and-apparel', 'gsm-in-nonwoven-fabric', 'nonwoven-manufacturers-in-india'],
  },
  {
    slug: 'bag-filter-felt-cement-steel-power-india',
    title: 'Bag filter felt for cement, steel and power plants in India',
    seoTitle: 'Bag Filter Felt: Cement, Steel, Power Plants',
    description:
      'Which bag filter points in Indian cement, steel and power plants run cool enough for polyester or PP felt, and which need a high-temperature fibre instead.',
    readMins: 6,
    published: '2026-10-20',
    intro:
      'Cement, steel and power plants in India run some of the largest baghouses in the country, but the dust streams inside one plant are not alike. A kiln runs far hotter than a packing plant; an ash hopper is not a crusher. Temperature decides the media before anything else does, so this guide goes point by point through each plant and says plainly where a polyester or PP needle punched felt fits and where it does not.',
    sections: [
      {
        h: 'One plant, many different dust streams',
        p: [
          'It is tempting to talk about “cement plant filter bags” as one thing. In practice a single works has collection points separated by a hundred degrees or more, and media chosen for the hottest point is wasted money on the coolest one — while the reverse destroys bags in weeks.',
          'So the first job is not to pick a fabric. It is to list your collection points and write the continuous and peak gas temperature against each one. Everything else follows from that list.',
        ],
      },
      {
        h: 'Cement plants, point by point',
        table: {
          head: ['Collection point', 'Typically runs', 'Media usually needed'],
          rows: [
            ['Crusher and raw material handling', 'Near ambient', 'Polyester or PP needle felt'],
            ['Packing plant and bag house on dispatch', 'Near ambient', 'Polyester needle felt'],
            ['Cement mill and separator vents', 'Warm', 'Polyester, where the temperature stays inside its range'],
            ['Raw mill and kiln exhaust', 'Hot', 'High-temperature fibre, not polyester or PP'],
            ['Clinker cooler', 'Hot', 'High-temperature fibre'],
          ],
        },
        p: [
          'The cool end of a cement works — crushing, raw material handling, packing and dispatch — is squarely the kind of duty our felt is made for. The kiln and clinker cooler are not, and no amount of finishing changes that.',
        ],
      },
      {
        h: 'Steel plants: heat, fume and sparks',
        p: [
          'Steel making concentrates the hardest filtration duties in the country: furnace fume, sinter plant gas, and streams that carry hot particles capable of burning a hole through a bag. Those points call for high-temperature media, and often for spark protection designed into the system rather than into the fabric.',
          'The parts of a steel works that do suit a polyester or PP felt are the cooler, drier ones away from the furnace — raw material handling, screening, transfer points, storage and bagging. If your enquiry is for one of those, we can quote; if it is for furnace or sinter gas, we will say so rather than supply something that will not last.',
        ],
      },
      {
        h: 'Power plants: fly ash, moisture and acid',
        p: [
          'On a coal-fired unit, flue gas bag filters sit in a stream that is hot and can carry acid and moisture, which is why that duty is normally met with a high-temperature fibre rather than polyester. Polyester also loses strength when hot gas carries moisture, so the number on a datasheet is not the whole story.',
          'The plant’s material handling side is different. Coal handling, ash handling at ambient conditions, transfer towers and silo vents are cooler, dustier and abrasive rather than hot — and those are duties a dense needle punched felt is well suited to.',
        ],
      },
      {
        h: 'Where we are the right source, and where we are not',
        p: [
          'We supply needle punched and thermal bonded nonwovens in polyester, PP (virgin and recycled), viscose and blends. That covers the cool and moderate-temperature collection points described above, which in most plants are the majority of the bags by count even when they are not the most talked-about.',
          'We do not supply aramid, PPS, PTFE or fibreglass media, so for kiln exhaust, clinker coolers, furnace fume or flue gas we are not your supplier. Telling you that at the enquiry stage costs us an order and saves you a bag change. Our [dust collector filter felt guide](/guides/dust-collector-filter-bag-felt) carries the general fibre and temperature picture, with the figures labelled as industry reference rather than a product specification.',
        ],
      },
      {
        h: 'Past temperature: abrasion, moisture and acid',
        list: [
          'Abrasive dust — cement, clinker, ash and ore wear the face of a bag; a denser felt lasts longer against it',
          'Damp or sticky dust — material that cakes rather than releases changes how the collector has to be cleaned',
          'Acid and moisture together — these shorten fibre life well below the dry temperature limit',
          'Combustible dust — handled through the system design and an antistatic construction, not by the fabric alone',
          'Cleaning method — pulse jet, reverse air or shaker, which sets how hard the media is worked',
        ],
        p: [
          'These are the questions that separate two bags of the same weight and fibre, and they are worth answering in the enquiry rather than after the first change.',
        ],
      },
      {
        h: 'Roll stock, not finished bags',
        p: [
          'We supply the felt as roll stock, made to be cut, stitched and fabricated into bags and filtration components by your own line or your converter. Rolls are produced at 5.0–5.2 m width and can be cut to the width your layout needs, from 100 to 1200 GSM. Our [needle punched filter geo bag felt](/products/geotextile/filter-geo-bag-felt) is the product made for this duty.',
        ],
      },
      {
        h: 'What to send with your enquiry',
        list: [
          'The plant and the specific collection point — not just “cement plant”',
          'Continuous and peak gas temperature at that point',
          'Dust type, and whether it is abrasive, damp, sticky or combustible',
          'Cleaning method, and the collector make and model if you have it',
          'Target GSM, thickness and air permeability, if your specification sets them',
          'Roll width that suits your cutting layout, and quantity per order or per month',
        ],
        p: [
          'If the temperature at a point is unknown, say so — it is the one figure worth measuring before ordering. Send the details through the [enquiry form](/contact#enquiry); samples are available on request so you can trial the media before a bulk order. For sourcing background, see [nonwoven manufacturers in India](/guides/nonwoven-manufacturers-in-india).',
          'Our [filter felt manufacturer in India](/filter-felt-manufacturer-india) page sets out the media we supply and how orders run.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which filter bag material is used in cement plants?',
        a: 'It depends on the collection point. Crushing, raw material handling, packing and dispatch run near ambient and commonly use polyester or PP needle punched felt. Kiln exhaust and clinker coolers run far hotter and need a high-temperature fibre, which we do not supply.',
      },
      {
        q: 'Can polyester filter felt be used in a power plant?',
        a: 'On the material handling side — coal handling, ambient ash handling, transfer towers, silo vents — yes. For flue gas from a boiler, no: that stream is hot and can carry acid and moisture, which calls for a high-temperature fibre.',
      },
      {
        q: 'Do you supply aramid, PPS or PTFE filter media?',
        a: 'No. We supply needle punched and thermal bonded nonwovens in polyester, PP, viscose and blends. For high-temperature media we are not the right source, and we would rather say that than supply something that fails early.',
      },
      {
        q: 'Do you supply finished filter bags?',
        a: 'We supply the felt as roll stock, suitable for cutting, stitching and fabrication into bags. It can be cut to the width your conversion line needs.',
      },
      {
        q: 'What GSM is used for bag filter felt?',
        a: 'Industrial filter felt is commonly supplied in the region of 400–550 GSM, but the right weight depends on the dust, the cleaning method and the pressure drop you can accept. We supply from 100 to 1200 GSM to the duty rather than to a standard weight.',
      },
    ],
    relatedProducts: [
      'geotextile/filter-geo-bag-felt',
      'industrial/customised-nonwoven-solutions',
      'geotextile/drainage-soil-erosion-control-geotextile',
    ],
    relatedGuides: ['dust-collector-filter-bag-felt', 'polyester-vs-polypropylene-nonwoven', 'nonwoven-manufacturers-in-india', 'pp-felt-filter-bag-polypropylene'],
  },
  {
    slug: 'geobag-fabric-nonwoven-geotextile-india',
    title: 'Geobag fabric: nonwoven geotextile for river and coastal works',
    seoTitle: 'Geobag Fabric: Nonwoven Geotextile India',
    description:
      'What a geobag has to survive — filling, dropping, abrasion and years underwater — and how to specify the nonwoven geotextile fabric it is stitched from.',
    readMins: 6,
    published: '2026-10-21',
    intro:
      'A geobag is a sand-filled bag stitched from geotextile and placed to hold a river bank or a coastline in place. It sounds simple, and the fabric is the whole product: once the bag is dropped into flowing water there is nothing else protecting the sand inside it. This guide covers what the fabric has to survive and how the specification is settled.',
    sections: [
      {
        h: 'What a geobag is, and what it replaces',
        p: [
          'A geobag is filled with locally available sand, closed by stitching, and placed as armour on a slope, a bank or a scour hole. Because the fill comes from site, the material moving to site is fabric rather than stone — which is why geobags are used on rivers where quarried rock is far away or the ground is too soft to carry it.',
          'In India they are most associated with river training and bank protection on large alluvial rivers, and with coastal protection and scour repair around structures.',
        ],
      },
      {
        h: 'Where geobags are used',
        list: [
          'River bank protection and anti-erosion works on alluvial rivers',
          'Launching aprons, where bags settle into a scour hole as the bed erodes',
          'Scour protection around bridge piers, guide bunds and spurs',
          'Coastal protection, groynes and temporary sea defences',
          'Emergency and flood-season repairs, where speed matters more than permanence',
          'Embankment and slope protection on canals and ponds',
        ],
        p: [
          'The filtering role in all of these is the same one described in our [drainage and erosion control guide](/guides/geotextile-for-drainage-and-erosion-control): water passes, soil stays.',
        ],
      },
      {
        h: 'What the fabric has to survive',
        p: [
          'A geobag fails at the fabric, not at the sand. Four things attack it, usually in this order:',
        ],
        list: [
          'Filling — the bag is loaded fast, and a weak fabric splits at the seam or the corner',
          'Placing — bags are dropped or rolled into water from a height, which is an impact and a puncture load at once',
          'Abrasion — sand-laden water works at the surface continuously once the bag is in place',
          'Sunlight — bags stacked on a bank before placement lose strength the longer they sit exposed',
        ],
      },
      {
        h: 'Why a needle punched nonwoven suits the job',
        p: [
          'A needle punched geotextile is thick and three-dimensional, with fibres running in every direction rather than in a regular weave. That structure absorbs a puncture load instead of letting a tear run, holds fine sand back while letting water through, and keeps working when the surface has been abraded.',
          'Woven geotextiles are also used for geobags, and the choice between them belongs to the project design rather than to a supplier. What we supply is the needle punched kind — see our [nonwoven geotextile guide](/guides/nonwoven-geotextile-guide) for how the material behaves.',
        ],
      },
      {
        h: 'The specification comes from the project, not from us',
        p: [
          'Geobag works for river training are designed, and the design sets the numbers: bag size and filled weight, fabric mass per unit area, tensile and seam strength, puncture and tear resistance, opening size against the local sand, and permeability. Those values follow from the river, the velocity, the bed material and the depth of expected scour.',
          'Where your project cites a standard or a code of practice, confirm the current edition with your engineer and send us the clauses that apply to the fabric. We supply to a specification; we do not set the design values and would be guessing if we offered them.',
        ],
      },
      {
        h: 'Fabric, not finished bags',
        p: [
          'We supply the geotextile as roll stock, made to be cut and stitched into bags by a fabricator or on site. Rolls are produced at 5.0–5.2 m width, from 100 to 1200 GSM, and can be cut to the width that suits your bag size and cutting layout.',
          'Seam strength is usually the weak point of a finished geobag, and it depends on the stitching — thread, stitch type and seam construction — as much as on the fabric. That is the fabricator’s part of the job, so agree it with whoever is sewing the bags. Our [PP geotextile for civil works](/products/geotextile/pp-geotextile-fabric-for-civil-works) is the material made for this duty.',
        ],
      },
      {
        h: 'Fibre, and time in the sun',
        p: [
          'Polypropylene and polyester both resist moisture, rot and most soil chemistry, which is what matters once a bag is underwater; [polyester vs polypropylene](/guides/polyester-vs-polypropylene-nonwoven) sets out how the two differ. Recycled PP is available where the project allows it.',
          'Sunlight is the real enemy before placement. Bags filled and stacked on a bank through a season lose strength, so plan the work so that bags are placed rather than stored, and tell us if your programme means long exposure.',
        ],
      },
      {
        h: 'What to send with your enquiry',
        list: [
          'The work — bank protection, launching apron, scour repair or coastal defence',
          'Bag size and filled weight, and how the bags will be placed',
          'The design values the project sets: mass per unit area, tensile and seam strength, puncture, opening size, permeability',
          'The sand at site, if its grading is known, since it decides the opening size',
          'Fibre preference — PP (virgin or recycled) or polyester',
          'Roll width suited to your bag layout, quantity, and the delivery location',
        ],
        p: [
          'Send it through the [enquiry form](/contact#enquiry); samples are available on request so the fabric can be stitched and tested before a bulk order. For background on buying from an Indian supplier, see [nonwoven manufacturers in India](/guides/nonwoven-manufacturers-in-india). What we supply, and what we do not, is set out on the [non woven geotextile manufacturer page](/non-woven-geotextile-manufacturer-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'What fabric are geobags made from?',
        a: 'Geotextile — needle punched nonwoven or woven, depending on the project design. A needle punched nonwoven is thick and absorbs puncture and abrasion while letting water through and holding sand back. We supply the needle punched kind.',
      },
      {
        q: 'What GSM is used for geobag fabric?',
        a: 'It is set by the project design, from the bag size, how the bags are placed and the river conditions — not by a standard figure. We supply from 100 to 1200 GSM to the specification you send.',
      },
      {
        q: 'Do you supply filled or stitched geobags?',
        a: 'No. We supply the geotextile as roll stock, cut to the width that suits your bag size. The bags are cut, stitched and filled by a fabricator or on site, and seam strength depends on that stitching as much as on the fabric.',
      },
      {
        q: 'Can geobags be left in the sun before placing?',
        a: 'Only briefly. Prolonged UV exposure weakens geotextile, so bags are best placed rather than stored filled on a bank. If your programme means long exposure, say so when you enquire.',
      },
      {
        q: 'Which fibre is better for geobags, PP or polyester?',
        a: 'Both resist moisture, rot and most soil chemistry. The choice usually comes from the project design and the conditions at site rather than from a general rule, and we supply PP (virgin or recycled), polyester and blends.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/drainage-soil-erosion-control-geotextile',
      'geotextile/pipeline-cable-protection-geotextile',
    ],
    relatedGuides: ['geotextile-airport-runway-taxiway-apron-india', 'geotextile-for-drainage-and-erosion-control', 'nonwoven-geotextile-guide', 'nonwoven-manufacturers-in-india'],
  },
  {
    slug: 'geotextile-canal-pond-lining-india',
    title: 'Geotextile for canal and pond lining: the layer under the liner',
    seoTitle: 'Geotextile for Canal & Pond Lining India',
    description:
      'In a lined canal the waterproofing is a geomembrane; the geotextile protects it. What each layer does, and what to specify for the protection layer.',
    readMins: 6,
    published: '2026-10-22',
    intro:
      'Buyers searching for canal lining usually want two different materials without realising it. The layer that stops water is a geomembrane. The layer that stops the geomembrane getting punctured is a geotextile. They are made by different processes and they are not interchangeable. This guide separates them and covers the one we supply.',
    sections: [
      {
        h: 'Two layers, two different materials',
        table: {
          head: ['', 'Geomembrane', 'Nonwoven geotextile'],
          rows: [
            ['What it is', 'An impermeable plastic sheet, commonly HDPE or LDPE', 'A permeable needle punched fabric'],
            ['Its job', 'Holding water in — the lining itself', 'Cushioning and protecting the membrane; filtering'],
            ['Water', 'Must not pass through', 'Must pass through'],
            ['Made by', 'Extruding and sheeting polymer', 'Mechanically entangling fibres'],
            ['Do we supply it?', 'No — we do not supply geomembrane', 'Yes'],
          ],
        },
        p: [
          'If what you need is the waterproof sheet, we are not your supplier and will say so on the first reply rather than after an enquiry has gone back and forth. The general difference, beyond canals, is in our [geotextile vs geomembrane guide](/guides/geotextile-vs-geomembrane).',
        ],
      },
      {
        h: 'Where the geotextile sits in a lined canal',
        list: [
          'Under the membrane, as a cushion between it and the prepared subgrade',
          'Over the membrane, where soil or concrete cover is placed on top',
          'In the anchor trench at the top of the slope',
          'Around any subsoil drainage laid to relieve pressure beneath the lining',
        ],
        p: [
          'The filtration role in that last one is the same job covered in our [drainage and erosion control guide](/guides/geotextile-for-drainage-and-erosion-control).',
        ],
      },
      {
        h: 'Why the cushion layer earns its place',
        p: [
          'A geomembrane is only as good as the surface it rests on. Subgrades hold stones, roots and clods however well they are trimmed, and a membrane pressed onto them under a head of water will find the sharp points. The same happens from above when cover material is tipped and spread, or when plant tracks across the lining during construction.',
          'A thick needle punched felt spreads those point loads so the membrane is not pressed onto a single stone. That is why protection layers are specified by the engineer rather than left out to save a line in the bill.',
        ],
      },
      {
        h: 'Earthen canals and ponds with no membrane',
        p: [
          'Not every canal is lined with a membrane. On an earthen channel the geotextile works on its own, as a filter and separator: water passes, the bank soil stays put, and the stone or block pitching above it does not sink into the ground.',
          'On pond and reservoir banks the duty is similar, with wave action at the waterline doing the work that flow does in a canal. Our [drainage and soil erosion control geotextile](/products/geotextile/drainage-soil-erosion-control-geotextile) is made for these applications, and [geobag fabric](/guides/geobag-fabric-nonwoven-geotextile-india) covers the sand-filled bags often used alongside them.',
        ],
      },
      {
        h: 'The numbers come from the design',
        p: [
          'A protection layer is specified on mass per unit area, thickness, puncture and tear resistance, and permeability — and those values follow from the membrane thickness, the subgrade, the head of water and the cover material. The project design sets them.',
          'Where your specification cites a standard or a code of practice, confirm the current edition with your engineer and send us the clauses that apply to the fabric. We supply to a specification; we would be guessing if we offered the design values ourselves.',
        ],
      },
      {
        h: 'What we supply, plainly',
        p: [
          'Needle punched and thermal bonded nonwovens in polyester, PP (virgin and recycled), viscose and blends, from 100 to 1200 GSM, in roll widths of 5.0–5.2 m that can be cut narrower. That covers the protection, cushion, separation and filtration layers in a canal or pond.',
          'It does not cover geomembrane, and it does not cover woven geotextile or geogrid. Where a project needs those alongside ours, they come from elsewhere — tell us what the full build-up is and we will quote only our part of it.',
        ],
      },
      {
        h: 'What to send with your enquiry',
        list: [
          'The work — lined canal, earthen canal, pond, reservoir or farm pond',
          'Whether a geomembrane is used, and its thickness if known',
          'Where the geotextile sits: under the membrane, over it, or on its own',
          'The design values: mass per unit area, thickness, puncture, permeability',
          'The subgrade, and what cover material goes on top',
          'Roll width suited to your laying plan, quantity, and the delivery location',
        ],
        p: [
          'Send it through the [enquiry form](/contact#enquiry); samples are available on request. For the wider picture of buying nonwovens from an Indian supplier, see [nonwoven manufacturers in India](/guides/nonwoven-manufacturers-in-india). Buyers comparing geotextile suppliers in India can find our range and terms on the [geotextile manufacturer page](/non-woven-geotextile-manufacturer-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do you supply canal lining material?',
        a: 'We supply the nonwoven geotextile used as the protection, cushion, separation and filtration layer. The waterproof lining itself is a geomembrane, usually HDPE or LDPE, which is a different process and not something we supply.',
      },
      {
        q: 'Why is a geotextile needed under a canal liner?',
        a: 'The subgrade holds stones, roots and clods even after trimming, and a membrane pressed onto them under a head of water can puncture. A thick needle punched felt spreads those point loads. The same protection is needed above the membrane where cover material is placed.',
      },
      {
        q: 'What GSM is used for a geomembrane protection layer?',
        a: 'It follows from the membrane thickness, the subgrade, the head of water and the cover material, so the project design sets it. We supply from 100 to 1200 GSM to the specification you send.',
      },
      {
        q: 'Can geotextile line a pond on its own, without a membrane?',
        a: 'It can separate and filter on its own — holding bank soil in place and keeping pitching from sinking — but it is permeable, so it does not hold water. If the pond has to retain water, that needs an impermeable liner.',
      },
      {
        q: 'Do you supply woven geotextile or geogrid?',
        a: 'No. We supply needle punched and thermal bonded nonwovens. Where a project needs woven geotextile or geogrid alongside ours, those come from elsewhere and we quote only our part.',
      },
    ],
    relatedProducts: [
      'geotextile/drainage-soil-erosion-control-geotextile',
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/pipeline-cable-protection-geotextile',
    ],
    relatedGuides: ['does-water-pass-through-geotextile', 'geotextile-for-drainage-and-erosion-control', 'geobag-fabric-nonwoven-geotextile-india', 'nonwoven-geotextile-guide'],
  },
  {
    slug: 'geotextile-landfill-mining-india',
    title: 'Geotextile for landfill and mining: where the nonwoven layer goes',
    seoTitle: 'Geotextile for Landfill & Mining India',
    description:
      'Where nonwoven geotextile sits in a landfill liner, cap and mine site, why PP is often chosen around leachate, and what to send for a quote.',
    readMins: 7,
    published: '2026-10-23',
    intro:
      'Landfills and mines are hard on fabric. The loads are heavy, the stone is coarse, the liquids can be aggressive and nobody wants to dig the layer up again. A nonwoven geotextile does several different jobs on these sites, and each one is specified differently. This guide maps them out so an enquiry names the right one.',
    sections: [
      {
        h: 'The jobs a nonwoven does on these sites',
        table: {
          head: ['Job', 'Where', 'What the fabric does'],
          rows: [
            ['Protection', 'Over and under a geomembrane liner', 'Spreads point loads from stone and waste so the liner is not punctured'],
            ['Filtration', 'Around leachate and groundwater drains', 'Lets liquid through while holding back fines that would clog the drain'],
            ['Separation', 'Between soil layers, under haul roads', 'Keeps aggregate and soft subgrade from mixing'],
            ['Erosion control', 'Cap slopes, spoil heaps, mine benches', 'Holds soil while vegetation establishes'],
          ],
        },
        p: [
          'One site can need all four. They are rarely the same grade, so a single figure for "landfill geotextile" is usually the first thing that goes wrong in a bill of quantities.',
        ],
      },
      {
        h: 'Inside an engineered landfill',
        p: [
          'An engineered landfill cell is a build-up of layers. At the base sits a liner system, typically a geomembrane, often with a compacted clay or geosynthetic clay liner beneath it. Above the liner is a drainage layer of gravel with pipes that collect leachate, and above that the waste.',
          'The geotextile has two places in that stack. Directly on the geomembrane, a heavy needle punched felt protects it from the drainage gravel and from the weight of waste on top. Above the gravel, a lighter filter fabric stops fine particles from the waste washing down and clogging the drainage layer.',
          'When the cell is full, the capping system repeats the idea in reverse: a barrier to keep rainwater out, a drainage layer above it, and soil on top. Protection, filtration and erosion-control fabrics all have a place there too.',
        ],
      },
      {
        h: 'Why the protection layer is often heavy',
        p: [
          'The geomembrane is the part that keeps leachate out of groundwater, and a single puncture defeats it. Drainage gravel is coarse and angular, and a landfill cell can carry many metres of waste above it, so the protection fabric under that load is usually much heavier than the grades used under a road.',
          'How heavy depends on the stone size, the waste height and the membrane, and the designer usually checks it with a puncture test against the actual gravel. Our range runs from 100 to 1200 GSM, which covers the heavy protection grades as well as the lighter filter fabrics. The canal-lining version of the same idea is covered in our [canal and pond lining guide](/guides/geotextile-canal-pond-lining-india).',
        ],
      },
      {
        h: 'PP or polyester around leachate',
        p: [
          'Leachate and some mine waters can be strongly alkaline or acidic. Polypropylene is generally regarded as resistant across a wide pH range, while polyester can lose strength over time in strongly alkaline conditions, for example in contact with lime or fresh concrete. For that reason PP is often preferred where the fabric sits in leachate or in alkaline water.',
          'That is a general rule, not a substitute for the design. The project engineer decides the polymer from the chemistry of the site, and we supply both. For the wider comparison, see our [nonwoven geotextile guide](/guides/nonwoven-geotextile-guide).',
        ],
      },
      {
        h: 'On mine sites',
        list: [
          'Haul and access roads over soft ground, where a separation layer keeps aggregate from sinking into the subgrade',
          'Liners for process, tailings and water ponds, where the geotextile protects the geomembrane as it does in a landfill',
          'Drains around pits, dumps and benches, wrapped in filter fabric',
          'Spoil heaps and reclaimed slopes, where the fabric holds soil while vegetation takes',
        ],
        p: [
          'The road case is the same separation job described in our [geotextile for road construction guide](/guides/geotextile-for-road-construction), only with heavier trucks. Sand-filled bags for bunds and toe protection are covered in the [geobag fabric guide](/guides/geobag-fabric-nonwoven-geotextile-india).',
        ],
      },
      {
        h: 'The specification belongs to the design',
        p: [
          'Landfill and mine works are usually designed to rules on waste management, pollution control and mine closure, and the fabric values follow from that design: mass per unit area, thickness, puncture and tear resistance, permeability, apparent opening size and polymer. Where your specification cites a standard, a guideline or a code of practice, confirm the current edition with your engineer and send us the clauses that apply to the geotextile.',
          'We supply to a specification and can share test data for the grade you order. We do not set design values ourselves, and we do not supply geomembrane, geosynthetic clay liner, woven geotextile or geogrid. How the geotextile and the geomembrane split the work is explained in our [geotextile vs geomembrane guide](/guides/geotextile-vs-geomembrane).',
        ],
      },
      {
        h: 'What to send with your enquiry',
        list: [
          'The site — landfill base liner, landfill cap, tailings or process pond, haul road, spoil slope',
          'The job for each layer: protection, filtration, separation or erosion control',
          'The design values for each layer: GSM, thickness, puncture, permeability, opening size',
          'Polymer if the design fixes it, or the leachate or water chemistry if it does not',
          'Roll width for your laying plan, quantity per grade, and the delivery location',
        ],
        p: [
          'Send it through the [enquiry form](/contact#enquiry); samples are available on request. For buying nonwovens from India more generally, see [nonwoven manufacturers in India](/guides/nonwoven-manufacturers-in-india). Range, ordering and samples are on our [geotextile manufacturer and supplier page](/non-woven-geotextile-manufacturer-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is geotextile used for in a landfill?',
        a: 'Mainly to protect the geomembrane liner from puncture by drainage gravel and waste, and to filter fines out of the leachate drainage layer so it does not clog. It is also used for separation and erosion control in the capping system.',
      },
      {
        q: 'What GSM geotextile is used to protect a landfill liner?',
        a: 'It depends on the drainage stone size, the waste height and the membrane, and the designer usually confirms it with a puncture test. Protection layers are typically much heavier than road grades. We supply from 100 to 1200 GSM to the specification you send.',
      },
      {
        q: 'Is PP or polyester geotextile better for landfill?',
        a: 'PP is often preferred where the fabric is in contact with leachate or alkaline water, because polypropylene is generally resistant across a wide pH range while polyester can weaken in strongly alkaline conditions. The project engineer decides from the site chemistry; we supply both.',
      },
      {
        q: 'Where is geotextile used in mining?',
        a: 'Under haul and access roads on soft ground, as a protection layer under pond and tailings liners, around drains, and on spoil heaps and reclaimed slopes to hold soil while vegetation establishes.',
      },
      {
        q: 'Do you supply geomembrane or GCL for landfills?',
        a: 'No. We supply needle punched and thermal bonded nonwoven geotextile. Geomembrane, geosynthetic clay liner, woven geotextile and geogrid come from other suppliers, and we quote only our part of the build-up.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/drainage-soil-erosion-control-geotextile',
      'geotextile/pipeline-cable-protection-geotextile',
    ],
    relatedGuides: ['geotextile-pipeline-cable-protection-india', 'geotextile-canal-pond-lining-india', 'nonwoven-geotextile-guide', 'geotextile-for-drainage-and-erosion-control'],
  },
  {
    slug: 'automotive-felt-oem-interiors-india',
    title: 'Automotive felt for OEM interiors: headliner, hood insulator and carpet underlay',
    seoTitle: 'Automotive Felt for OEM Interiors India',
    description:
      'What each interior part asks of its felt: headliner, hood insulator, dash insulator, carpet underlay, boot and wheel-arch liners. For component makers.',
    readMins: 7,
    published: '2026-10-23',
    intro:
      'A component maker does not buy "automotive felt". It buys a felt for a headliner, another for a hood insulator and another for the carpet underlay, and each one is judged on different properties. This guide goes part by part, for moulders, laminators and Tier-1 suppliers sourcing felt from India.',
    sections: [
      {
        h: 'Part by part: what the felt has to do',
        table: {
          head: ['Part', 'Main job of the felt', 'What usually matters most'],
          rows: [
            ['Headliner', 'Substrate or backing layer under the face fabric', 'Light weight, holding a moulded shape, sag resistance'],
            ['Hood (bonnet) insulator', 'Absorbing engine noise and shielding heat', 'Heat resistance, sound absorption, thickness'],
            ['Dash insulator (firewall)', 'Blocking engine-bay noise from the cabin', 'Density and thickness, mouldability around openings'],
            ['Carpet underlay', 'Cushioning and absorbing road noise under the carpet', 'Thickness, resilience, weight per square metre'],
            ['Boot (trunk) liner', 'Lining and finishing the load area', 'Abrasion resistance, appearance, mouldability'],
            ['Wheel-arch liner', 'Damping tyre and stone noise', 'Durability, resistance to water and grit'],
          ],
        },
        p: [
          'The values behind each column come from your drawing and your test plan. The table only shows why one GSM figure for "car felt" does not work across a vehicle.',
        ],
      },
      {
        h: 'Moulded parts and thermal bonding',
        p: [
          'Many interior parts are moulded to shape in a heated press. Felts made for this usually carry a share of low-melt fibre: when heated, that fibre softens and bonds, and when the part cools it holds the moulded shape. Thermal bonding is one of the two processes we run, so a felt can be built for moulding rather than adapted to it.',
          'For flat parts that are only cut, stitched or laminated, a plain needle punched felt is often enough. Tell us which route the part takes, and at what temperature and time it is pressed, and the construction follows from that.',
        ],
      },
      {
        h: 'Fibre: polyester, PP or blends',
        p: [
          'Polyester generally tolerates higher temperatures than polypropylene, so it is the usual choice near the engine. PP is lighter and is often used in cabin parts away from heat. Blends and recycled fibre are also used, depending on the part and the programme. The [polyester vs polypropylene guide](/guides/polyester-vs-polypropylene-nonwoven) sets out the trade-offs in more detail.',
          'Interior materials are usually tested for flammability, odour and fogging to the vehicle maker\'s own specification. Tell us which tests your programme runs and ask what data we can share for the grade you are sampling; we will not claim a result we have not tested.',
        ],
      },
      {
        h: 'From sample to production',
        list: [
          'Send the drawing or part description, the target GSM and thickness, and your process (moulded, laminated, die-cut or stitched)',
          'Trial the sample in your own press and against your own acoustic, thermal and flammability tests',
          'Adjust GSM, thickness, density or fibre mix after the trial; the felt is made to order, so it can change',
          'Agree the roll width and length that suit your cutting layout; we supply up to 5.0–5.2 m wide and can slit narrower',
        ],
        p: [
          'If your programme needs particular documentation from a supplier, ask at the start, so the answer comes before the trials rather than after them.',
        ],
      },
      {
        h: 'Where our range fits',
        p: [
          'General interior felt is on the [automotive needle punched felt](/products/automotive/automotive-needle-punched-felt) page; heat and sound together on [acoustic and thermal insulation felt](/products/automotive/acoustic-thermal-insulation-felt); and noise-first parts on [NVH and sound insulation fabric](/products/automotive/nvh-sound-insulation-fabric). If you are new to NVH, start with our [automotive NVH felt guide](/guides/automotive-nvh-felt-guide), which explains how felt absorbs sound and heat.',
          'We supply the felt. We do not mould or assemble finished parts, and we do not supply the face fabrics, foams or films that are laminated to it.',
        ],
      },
      {
        h: 'What to send with your enquiry',
        list: [
          'The part, the vehicle segment, and whether it is moulded, laminated, die-cut or stitched',
          'GSM, thickness and density, or the acoustic and thermal target',
          'Fibre preference, and any recycled-content requirement',
          'The heat the part sees, and the flammability, odour and fogging tests it must pass',
          'Colour, surface finish, roll width and length, and annual or batch quantity',
          'Delivery location: your plant in India or a port abroad',
        ],
        p: [
          'Send it through the [enquiry form](/contact#enquiry); samples are available on request. For buying from an Indian supplier more generally, see [nonwoven manufacturers in India](/guides/nonwoven-manufacturers-in-india).',
          'How sampling, approval and series supply run is set out on our [automotive felt manufacturer in India](/automotive-felt-manufacturer-india) page.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What felt is used in a car headliner?',
        a: 'A light needle punched or thermal bonded felt is commonly used as the substrate or backing under the face fabric. It needs to hold its moulded shape and resist sagging, so moulded headliner felts often include low-melt fibre that bonds when the part is pressed.',
      },
      {
        q: 'What material is a hood insulator made of?',
        a: 'Hood insulators are commonly made from a heat-tolerant nonwoven felt, often polyester-based, sometimes with a facing layer. The felt absorbs engine noise and shields the bonnet from heat. We supply the felt; the facing and the moulding are done by the component maker.',
      },
      {
        q: 'Can you make mouldable felt for automotive parts?',
        a: 'Yes. We run thermal bonding as well as needle punching, so the felt can be built with low-melt fibre to bond and hold its shape when pressed. Send your press temperature and cycle time and we will suggest a construction to trial.',
      },
      {
        q: 'Do you supply finished moulded parts?',
        a: 'No. We supply felt in rolls, which can be slit to width. Moulding, lamination and assembly into finished parts are done by the component maker.',
      },
      {
        q: 'Is polyester or PP felt better for car interiors?',
        a: 'Polyester generally handles heat better, so it is the usual choice near the engine. PP is lighter and is often used in cabin parts away from heat. The part, its temperature and the vehicle maker\'s specification decide.',
      },
    ],
    relatedProducts: [
      'automotive/automotive-needle-punched-felt',
      'automotive/acoustic-thermal-insulation-felt',
      'automotive/nvh-sound-insulation-fabric',
    ],
    relatedGuides: ['automotive-nvh-felt-guide', 'polyester-vs-polypropylene-nonwoven', 'needle-punched-vs-thermal-bonded-nonwoven'],
  },
  {
    slug: 'needle-punched-felt-price-factors-india',
    title: 'What decides the price of needle punched felt: why two quotes for the same GSM can differ',
    seoTitle: 'Needle Punched Felt Price: What Decides It',
    description:
      'Why needle punched felt quotes differ in India: fibre, GSM, width, colour and quoting basis. How to turn a per kg quote into per m² and compare quotes fairly.',
    readMins: 6,
    published: '2026-11-11',
    intro:
      'Ask three suppliers for the same needle punched felt and you may get three very different prices. Part of the gap is real: the fibre, the weight and the finish all cost something. Part of it is only the way the quote is written, per kilogram, per square metre or per roll. This guide lists what decides the price and shows the arithmetic for comparing quotes. It gives no prices: felt is made to order, so a price follows a specification, and any figure on a web page is for someone else’s felt.',
    sections: [
      {
        h: 'What moves the price',
        table: {
          head: ['Factor', 'How it moves the price', 'What to tell the supplier'],
          rows: [
            ['Fibre', 'Virgin and recycled fibre, and polyester, PP and viscose, cost different amounts, and fibre prices change over time', 'The fibre your job needs, and whether recycled is acceptable'],
            ['GSM (weight)', 'More weight means more fibre in every square metre', 'The GSM you need, and the tolerance you accept'],
            ['Thickness and density', 'A denser, more heavily needled felt takes more processing', 'The thickness, or how the felt must feel and behave'],
            ['Width and roll length', 'Width and length change waste and handling', 'The width and roll length your line takes'],
            ['Colour', 'A matched or multi-colour felt can cost more than a natural or standard colour', 'The colour, and how closely it must match'],
            ['Quantity', 'Order size affects how a run is planned and packed', 'The quantity, once, and any repeat volume'],
            ['Packing and shipping', 'The packing and the delivery term change the total', 'Destination and the delivery term you want'],
          ],
        },
        p: [
          'Minimum order, lead time and packing follow the ordering terms on the [needle punched felt page](/needle-punched-felt-india). The price follows the specification, so the quickest way to a number is a complete enquiry: see the [quote checklist](/guides/how-to-request-a-nonwoven-felt-quote).',
        ],
      },
      {
        h: 'Per kilogram and per square metre are not the same thing',
        p: [
          'Many felt quotes are per kilogram. Many buyers think per square metre. The link between them is the weight of the felt: a square metre of 200 GSM felt weighs 200 grams, so it carries 0.2 kg of felt. At the same rate per kilogram, a heavier felt costs more per square metre in direct proportion.',
        ],
      },
      {
        h: 'The arithmetic: the same rate per kg at different weights',
        table: {
          head: ['GSM', 'Weight of one m²', 'Cost per m² compared with 100 GSM, at the same rate per kg'],
          rows: [
            ['100', '0.1 kg', '1×'],
            ['200', '0.2 kg', '2×'],
            ['400', '0.4 kg', '4×'],
            ['800', '0.8 kg', '8×'],
          ],
        },
        p: [
          'So cost per m² = rate per kg × GSM ÷ 1000. Two quotes at the same rate per kg are only the same price if they are for the same weight. For how many square metres a roll covers, see [roll weight and coverage](/guides/geotextile-roll-weight-and-coverage); the same method works for any felt.',
        ],
      },
      {
        h: 'Why the same GSM can still price differently',
        list: [
          'The GSM is nominal on one quote and measured on another. A felt sold as 300 GSM that weighs 270 contains less fibre, and costs less to make',
          'The fibre differs: virgin, recycled or a blend, which can look alike by eye',
          'The tolerance differs: a tight tolerance on weight and thickness takes more control than a loose one',
          'The quote includes different things: packing, loading, freight, or none of them',
          'The width or roll length differs, so waste and handling differ',
        ],
        p: [
          'Check the weight yourself on the sample: [how to test a nonwoven felt sample](/guides/how-to-test-a-nonwoven-felt-sample) shows how, with a ruler and a small scale.',
        ],
      },
      {
        h: 'How to compare quotes fairly',
        list: [
          'Ask every supplier to quote the same specification: fibre, GSM, thickness, width, roll length and colour',
          'Ask for the same basis, per kg, per m² or per roll, and convert them to one with the arithmetic above',
          'Ask what the price includes: packing, loading, freight, insurance. See [EXW, FOB or CIF](/guides/incoterms-nonwoven-felt-india) for how the term changes the total',
          'Ask for a sample of the specification and weigh it before you compare',
          'Write the tolerance you accept into the order',
        ],
      },
      {
        h: 'Why we do not publish a price list',
        p: [
          'Our felt is made to order, so one list price would not mean anything: it would depend on the fibre, weight, width and colour that you choose. We quote after we read your specification. Send it through the [enquiry form](/contact#enquiry). Samples are free, to any location.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What decides the price of needle punched felt?',
        a: 'Mainly the fibre and its cost, the GSM (more weight means more fibre per m²), the thickness and density, the width and roll length, the colour, the order quantity, and the packing and delivery term.',
      },
      {
        q: 'Why do two suppliers quote very different prices for the same GSM?',
        a: 'Often because the GSM is nominal in one case and measured in another, the fibre differs (virgin, recycled or blend), the tolerance differs, or one quote includes packing and freight and the other does not. Compare on the same specification and basis.',
      },
      {
        q: 'How do I convert a price per kg to a price per square metre?',
        a: 'Multiply the rate per kg by the GSM and divide by 1000. A 200 GSM felt weighs 0.2 kg per square metre, so at the same rate per kg it costs twice as much per square metre as a 100 GSM felt.',
      },
      {
        q: 'Do you publish a price list?',
        a: 'No. The felt is made to order, so the price depends on the specification. We quote after reading it. Use the enquiry form, and see the quote checklist for what to send.',
      },
      {
        q: 'Does recycled fibre make the felt cheaper?',
        a: 'Recycled fibre can lower the fibre cost where the job allows it, but it may not suit every application. Say whether recycled is acceptable and we will advise.',
      },
      {
        q: 'Are samples free?',
        a: 'Yes, free, to any location. How long a sample takes to reach you depends on where you are.',
      },
    ],
    relatedProducts: [
      'industrial/multi-colour-needle-punched-felt',
      'industrial/customised-nonwoven-solutions',
    ],
    relatedGuides: ['felt-grow-bag-fabric-nonwoven-india', 
      'how-to-request-a-nonwoven-felt-quote',
      'gsm-in-nonwoven-fabric',
      'incoterms-nonwoven-felt-india',
    ],
  },

  {
    slug: 'geotextile-roll-weight-and-coverage',
    updated: '2026-11-16',
    title: 'Geotextile roll weight calculator: coverage from GSM, width and length',
    seoTitle: 'Geotextile Roll Size and Weight Calculator',
    description:
      'Free geotextile roll calculator: roll size (width and length) and GSM to roll weight and area, square metres per tonne, rolls needed, and container loading notes.',
    readMins: 5,
    published: '2026-10-25',
    intro:
      'Buyers of geotextile ask the same practical questions before they order: how heavy is one roll, how much ground does a tonne cover, and how many rolls will a container take? All three come from one formula. This guide shows it, works through examples for the wide rolls we supply, and explains what the answer does and does not tell you.',
    sections: [
      {
        h: 'Roll calculator',
        tool: 'roll-calculator',
        p: [
          'Enter the GSM, the roll width and length, and the area you need to cover. The figures update as you type. The formula behind them is set out below, with worked examples for 5.0 m and 5.2 m wide rolls. To see how many of these rolls fit in a 20 ft or 40 ft container, use the [rolls per container calculator](/guides/rolls-per-container-nonwoven-felt-india).',
        ],
      },
      {
        h: 'The formula',
        p: [
          'GSM is grams per square metre, so the nominal weight of a roll is its area multiplied by its GSM.',
        ],
        list: [
          'Area in m² = width in metres × length in metres',
          'Weight in kg = GSM × area in m² ÷ 1,000',
          'Example: 200 GSM × 5.2 m × 100 m ÷ 1,000 = 104 kg',
        ],
      },
      {
        h: 'Worked examples: 100 m rolls',
        p: [
          'These are nominal fabric weights for a roll 100 m long. Our rolls are 5.0–5.2 m wide and can be cut narrower. Our standard roll is 50 m long (other lengths on request); the next section works it out for 50 m.',
        ],
        list: [
          '100 GSM: 50 kg at 5.0 m wide, 52 kg at 5.2 m wide',
          '150 GSM: 75 kg at 5.0 m wide, 78 kg at 5.2 m wide',
          '200 GSM: 100 kg at 5.0 m wide, 104 kg at 5.2 m wide',
          '300 GSM: 150 kg at 5.0 m wide, 156 kg at 5.2 m wide',
          '400 GSM: 200 kg at 5.0 m wide, 208 kg at 5.2 m wide',
          '600 GSM: 300 kg at 5.0 m wide, 312 kg at 5.2 m wide',
        ],
      },
      {
        h: 'Our standard 50 m roll',
        p: [
          'A 50 m roll covers 250 m² at 5.0 m wide and 260 m² at 5.2 m wide, before overlaps. Its nominal fabric weight is half the 100 m figure above:',
        ],
        list: [
          '100 GSM: 25 kg at 5.0 m wide, 26 kg at 5.2 m wide',
          '200 GSM: 50 kg at 5.0 m wide, 52 kg at 5.2 m wide',
          '300 GSM: 75 kg at 5.0 m wide, 78 kg at 5.2 m wide',
          '400 GSM: 100 kg at 5.0 m wide, 104 kg at 5.2 m wide',
          '600 GSM: 150 kg at 5.0 m wide, 156 kg at 5.2 m wide',
        ],
      },
      {
        h: 'How much does one tonne cover?',
        p: [
          'Turn the formula round: area in m² = 1,000,000 ÷ GSM for each tonne of fabric. A heavier fabric covers less ground per tonne, so compare price per square metre, not price per kilogram.',
        ],
        list: [
          '100 GSM: 10,000 m² per tonne',
          '150 GSM: about 6,667 m² per tonne',
          '200 GSM: 5,000 m² per tonne',
          '300 GSM: about 3,333 m² per tonne',
          '400 GSM: 2,500 m² per tonne',
        ],

      },
      {
        h: 'Finding the length you need',
        p: [
          'If you know the area to cover, divide it by the roll width to get the length. A 2,600 m² area with 5.2 m rolls needs 500 m of fabric before overlaps, so allow for overlap and waste in the design, which your engineer sets.',
        ],
      },
      {
        h: 'What the calculation does not include',
        list: [
          'The core and the packaging, which add to the shipping weight',
          'The manufacturing tolerance on GSM, so a roll can run slightly above or below nominal',
          'Overlaps, anchor trenches and cutting waste on site',
        ],
        p: [
          'Treat the figure as a nominal fabric weight. Packed and shipped weights are confirmed with your order.',
        ],
      },
      {
        h: 'Wide rolls and container loading',
        p: [
          'Rolls 5.0–5.2 m wide are longer than the width of a shipping container, so they are loaded lying lengthwise. A 20 ft container is about 5.9 m long inside, which leaves little spare room beside a 5.2 m roll. Confirm the loading plan and the container weight limit with your freight forwarder before you fix the roll length.',
          'If your site handling or your container plan prefers a narrower roll, rolls can be cut narrower than 5.0 m.',
        ],
      },
      {
        h: 'Ordering by weight or by area',
        p: [
          'Tell us the GSM, the width, the length per roll and the number of rolls, or the area in m². Our export team will confirm the roll count and the shipped weight with your quote. Read how GSM works in our [GSM guide](/guides/gsm-in-nonwoven-fabric), how to choose it for roads in the [road geotextile GSM guide](/guides/geotextile-gsm-for-road-construction-india), and what to include in an enquiry in the [quote checklist](/guides/how-to-request-a-nonwoven-felt-quote). Samples are available on request.',
          'Roll sizes, grades and supply are on our [non woven geotextile manufacturer in India](/non-woven-geotextile-manufacturer-india) page.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I calculate the weight of a geotextile roll?',
        a: 'Multiply GSM by the width in metres and the length in metres, then divide by 1,000 to get kilograms. A 200 GSM roll 5.2 m wide and 100 m long weighs about 104 kg of fabric.',
      },
      {
        q: 'How much area and weight is in a standard 50 m roll?',
        a: 'A 50 m roll covers 250 m² at 5.0 m wide or 260 m² at 5.2 m wide. At 200 GSM that is about 50–52 kg of fabric. Other roll lengths are available on request.',
      },
      {
        q: 'How many square metres does one tonne of geotextile cover?',
        a: 'Divide 1,000,000 by the GSM. A 200 GSM fabric covers 5,000 m² per tonne, and a 300 GSM fabric covers about 3,333 m².',
      },
      {
        q: 'Is the calculated weight the shipping weight?',
        a: 'No. It is the nominal fabric weight. The core, the packaging and the GSM tolerance change the real figure, so confirm packed weights with your order.',
      },
      {
        q: 'What roll width and GSM can you supply?',
        a: 'Roll widths of 5.0–5.2 m, which can be cut narrower, across a 100–1200 GSM range, with a standard roll length of 50 m (other lengths on request).',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/drainage-soil-erosion-control-geotextile',
      'industrial/customised-nonwoven-solutions',
    ],
    relatedGuides: ['geotextile-vs-weed-barrier-fabric', 'gsm-in-nonwoven-fabric', 'geotextile-gsm-for-road-construction-india', 'how-to-request-a-nonwoven-felt-quote'],
  },

  {
    slug: 'geotextile-retaining-wall-drainage-india',
    title: 'Geotextile behind retaining walls in India: the filter that keeps drainage working',
    seoTitle: 'Geotextile for Retaining Walls India',
    description:
      'Where nonwoven geotextile goes behind a retaining wall in India, why it stops the drainage layer clogging in monsoon, common mistakes, and what to specify.',
    readMins: 6,
    updated: '2026-10-27',
    published: '2026-10-25',
    intro:
      'A retaining wall holds back soil, and the wall can only do that safely if water does not build up behind it. A drainage layer of stone or a drainage board carries the water out through weep holes, and a nonwoven geotextile keeps the soil from washing into that layer. This guide covers where the fabric goes, what goes wrong when it is left out or chosen badly, and what to specify.',
    sections: [
      {
        h: 'Why water behind a wall matters',
        p: [
          'Water that cannot escape adds pressure on the wall on top of the push from the soil itself. In a monsoon, soil behind a wall can be saturated for weeks. Walls fail far more often from trapped water than from the soil alone, which is why nearly every retaining wall design includes drainage.',
        ],
      },
      {
        h: 'What the geotextile does',
        p: [
          'The drainage layer works only while it stays open. If fine soil washes into the stone, the voids fill, flow slows and pressure builds. A needle punched nonwoven geotextile is placed between the retained soil and the drainage layer as a filter: water passes through it, soil stays behind it.',
        ],
        list: [
          'Filtration — lets water into the drainage layer and holds soil particles back',
          'Separation — stops the drainage stone from mixing into the soil',
          'Protection — cushions a membrane or pipe against sharp stone, where one is used',
        ],
      },
      {
        h: 'Where it goes',
        list: [
          'On the soil side of the drainage stone or drainage board, wrapped so the stone is enclosed',
          'Around the perforated pipe at the toe or base of the wall, with the pipe inside a stone surround',
          'In front of weep holes, so soil is not carried out through the opening',
          'Under the base stone of some walls, as a separator over soft ground',
        ],
        p: [
          'The exact arrangement is shown on the design drawing. Follow it, and ask the project engineer if the drawing does not name the fabric.',
        ],
      },
      {
        h: 'Common mistakes',
        list: [
          'Leaving the fabric out, so fines clog the stone within a few seasons',
          'Using an impermeable plastic sheet instead of a permeable geotextile, which blocks the very water the drain is meant to carry',
          'Choosing a fabric by appearance, not by the weight and filtration figures the soil needs',
          'Not overlapping or wrapping the stone properly, which leaves a path for soil to reach it',
          'Leaving the fabric uncovered in sunlight; polypropylene is sensitive to prolonged UV exposure',
        ],
      },
      {
        h: 'Roads in the hills and on slopes',
        p: [
          'Retaining walls on hill roads, ghat sections and embankments face steep slopes and heavy runoff, and many walls are built from stone masonry or gabions with weep holes through the face. The same rule applies: water has to leave, and the soil has to stay. A geotextile filter between the fill and the drainage stone does that on both stone and concrete walls. See our guide on [geotextile for drainage and erosion control](/guides/geotextile-for-drainage-and-erosion-control).',
        ],
      },
      {
        h: 'What to specify when you order',
        list: [
          'Function — filtration and separation behind the wall',
          'Fibre — PP (virgin or recycled) or polyester',
          'GSM and thickness, set by the design; heavier grades where angular stone could puncture the fabric',
          'The filtration figures your design requires for the soil, such as pore size and permeability',
          'Roll width and length, so overlaps and waste fit the wall',
        ],
        p: [
          'On public works, the technical specification decides the grade and test values; confirm the current edition with your project engineer and send us the figures it asks for. Needle punched geotextile is made to order across 100–1200 GSM in rolls 5.0–5.2 m wide, and samples are available on request. Our [drainage and erosion control geotextile](/products/geotextile/drainage-soil-erosion-control-geotextile) is made for this role; send the requirement through the [enquiry form](/contact#enquiry). For the grades we supply and how an order works, see our [geotextile fabric supplier page for India](/non-woven-geotextile-manufacturer-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is geotextile needed behind a retaining wall?',
        a: 'Almost always where there is a drainage layer. The geotextile filters the retained soil so the stone or drainage board behind the wall does not clog, and the wall keeps draining.',
      },
      {
        q: 'Which geotextile is used behind retaining walls?',
        a: 'A permeable needle punched nonwoven geotextile of polypropylene or polyester is commonly used as the filter. The grade is set by the design and the soil.',
      },
      {
        q: 'Can I use plastic sheet instead of geotextile?',
        a: 'No, not as the filter. An impermeable sheet blocks the water the drain is meant to carry. The filter must let water through and hold the soil back.',
      },
      {
        q: 'What roll width and GSM can you supply?',
        a: 'Roll widths of 5.0–5.2 m, which can be cut narrower, across a 100–1200 GSM range, with a standard roll length of 50 m (other lengths on request).',
      },
    ],
    relatedProducts: [
      'geotextile/drainage-soil-erosion-control-geotextile',
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/pipeline-cable-protection-geotextile',
    ],
    relatedGuides: ['does-water-pass-through-geotextile', 'geotextile-for-drainage-and-erosion-control', 'nonwoven-geotextile-guide', 'geotextile-roll-weight-and-coverage'],
  },

  {
    slug: 'felt-grow-bag-fabric-nonwoven-india',
    title: 'Felt grow bag fabric from India: what to specify in a nonwoven for grow bags',
    seoTitle: 'Felt Grow Bag Fabric: Nonwoven Guide India',
    description:
      'What bag makers should specify when buying nonwoven felt for grow bags and root bags: GSM, thickness, fibre, colour, UV exposure and roll width.',
    readMins: 5,
    published: '2026-10-25',
    intro:
      'Grow bags made from nonwoven felt let air reach the roots and let excess water drain, which is why nurseries and balcony gardeners choose them over plastic pots. The bag is only as good as the fabric it is stitched from. This guide is for bag makers and importers who buy the felt as roll stock and need to know what to specify.',
    sections: [
      {
        h: 'Why felt works for plants',
        list: [
          'Air passes through the fabric, so roots near the wall are pruned by the air instead of circling',
          'Water drains through the wall, which reduces waterlogging',
          'The fabric is flexible and light, and it folds flat for shipping and storage',
          'A thick felt insulates the root zone from sudden heat',
        ],
        p: [
          'These effects depend on the weight and thickness of the felt, which is why they belong in the specification.',
        ],
      },
      {
        h: 'GSM and thickness',
        p: [
          'A heavier, thicker felt keeps its shape when the bag is full of wet soil and lasts through more seasons. A lighter felt costs less per bag but sags and tears sooner, particularly in larger bags. Match the weight to the bag size and the number of seasons you want it to last. Our [GSM guide](/guides/gsm-in-nonwoven-fabric) explains how weight relates to thickness and feel.',
        ],
      },
      {
        h: 'Fibre: polypropylene, polyester or recycled',
        list: [
          'Polypropylene — light, does not absorb water and resists rot; sensitive to long, direct sunlight',
          'Polyester — stable, with good recovery; a common choice for durable felt',
          'Recycled fibre — available as recycled PP or recycled PET in some grades; confirm the colour and consistency with a sample',
        ],
        p: [
          'See [polyester vs polypropylene](/guides/polyester-vs-polypropylene-nonwoven) for how the fibres compare. If the bags will sit in full sun for years, tell us before you order and ask what can be supplied for outdoor exposure.',
        ],
      },
      {
        h: 'Colour',
        p: [
          'Grey and black are common for grow bags. Darker colours absorb more heat in direct sun, so the colour affects the root zone as well as the look. Colour is set to order, and an approved sample fixes the shade for repeat orders.',
        ],
      },
      {
        h: 'Roll width and cutting',
        p: [
          'Our rolls are 5.0–5.2 m wide and can be cut narrower, which lets a bag maker choose the width that wastes the least fabric when cutting panels. Give us your bag dimensions and we can discuss a roll width and length that suit.',
        ],
      },
      {
        h: 'What we supply, and what the bag maker does',
        p: [
          'We supply the nonwoven felt in rolls. Cutting, stitching, handles and finished bags are made by the bag maker. Samples are available on request, so you can test stitching and a filled bag before you order in volume. Send your specification through the [enquiry form](/contact#enquiry), or use the [quote checklist](/guides/how-to-request-a-nonwoven-felt-quote). See our [multi-colour needle punched felt](/products/industrial/multi-colour-needle-punched-felt) for colour options.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What fabric are felt grow bags made from?',
        a: 'Needle punched nonwoven felt, usually polypropylene, polyester or recycled fibre. It is permeable to air and water, flexible and light.',
      },
      {
        q: 'What GSM is used for felt grow bags?',
        a: 'It depends on the bag size and the life you want. Heavier felt holds its shape and lasts longer, and lighter felt is cheaper but sags sooner. Send your bag size and we will suggest a weight to sample.',
      },
      {
        q: 'Do you make finished grow bags?',
        a: 'We supply the felt in rolls. Cutting, stitching and finished bags are made by the bag maker.',
      },
      {
        q: 'What colours are available?',
        a: 'Colour is set to order, and grey and black are common for grow bags. An approved sample fixes the shade for repeat orders.',
      },
    ],
    relatedProducts: [
      'industrial/multi-colour-needle-punched-felt',
      'industrial/customised-nonwoven-solutions',
      'industrial/packaging-protective-felt',
    ],
    relatedGuides: ['gsm-in-nonwoven-fabric', 'polyester-vs-polypropylene-nonwoven', 'nonwoven-manufacturers-in-india'],
  },

  {
    slug: 'exhibition-carpet-needle-punched-nonwoven-india',
    title: 'Needle punched exhibition carpet roll from India: what to specify',
    seoTitle: 'Needle Punched Exhibition Carpet Roll India',
    description:
      'What event and exhibition carpet makers and importers should specify in a needle punched nonwoven roll: fibre, GSM, colour consistency, width and roll length.',
    readMins: 5,
    updated: '2026-10-27',
    published: '2026-10-25',
    intro:
      'Exhibition and event carpet is laid for days, walked on by crowds, rolled up and laid again. A needle punched nonwoven suits it because it is dense, hard-wearing and cheap enough to be treated as consumable. This guide is for carpet makers, converters and importers who buy the nonwoven as roll stock and need to know what to specify.',
    sections: [
      {
        h: 'What the carpet has to do',
        list: [
          'Lie flat and stay flat when walked on, wheeled over and rolled',
          'Hold its colour evenly across the whole roll, so panels match on the stand',
          'Resist crushing and pilling under foot traffic',
          'Roll and unroll without cracking or shedding fibre',
          'Be wide enough that few seams are needed',
        ],
      },
      {
        h: 'Fibre',
        list: [
          'Polyester (PET) — hard-wearing with good recovery; widely used for exhibition carpet',
          'Polypropylene — light and does not absorb water; a lower-cost option for short-term use',
          'Recycled fibre — available as recycled PP or PET in some grades; confirm the colour range with a sample',
        ],
        p: [
          'See [polyester vs polypropylene](/guides/polyester-vs-polypropylene-nonwoven) for how they compare.',
        ],
      },
      {
        h: 'GSM and thickness',
        p: [
          'A heavier, thicker carpet feels more solid underfoot and survives more events, but costs more and is heavier to ship and handle. A lighter carpet suits a short stand with light traffic. Our weights span 100–1200 GSM, so the weight can be matched to the job instead of defaulting to a standard grade. The [GSM guide](/guides/gsm-in-nonwoven-fabric) explains how weight relates to thickness and feel.',
        ],
      },
      {
        h: 'Colour consistency',
        p: [
          'On a show floor, a visible difference in shade between two panels is the commonest complaint. Approve a sample first, and ask that repeat orders are matched to it. Our [multi-colour needle punched felt](/products/industrial/multi-colour-needle-punched-felt) is made in a range of colours, set to order.',
        ],
      },
      {
        h: 'Roll width and length',
        p: [
          'Our rolls are 5.0–5.2 m wide and can be cut narrower to the widths you lay, with a standard roll length of 50 m (other lengths on request). A wide roll means fewer seams on a large hall. Tell us your standard widths and roll lengths so we can quote against them.',
        ],
      },
      {
        h: 'Roll stock, and what is finished elsewhere',
        p: [
          'We supply the needle punched nonwoven in rolls. Surface finishing such as ribbing, backing or printing is a separate step; if you need any of it, say so in your enquiry so we can confirm what can be arranged before you order. Samples are available on request. Send your specification through the [enquiry form](/contact#enquiry) or use the [quote checklist](/guides/how-to-request-a-nonwoven-felt-quote). Related: [carpet backing and flooring underlay felt](/guides/carpet-backing-and-underlay-felt).',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is exhibition carpet made of?',
        a: 'Usually a needle punched nonwoven made from polyester or polypropylene fibre. It is dense, hard-wearing and economical for short-term use.',
      },
      {
        q: 'What weight of carpet is best for an exhibition?',
        a: 'It depends on traffic and how many events the carpet must survive. Heavier carpet feels more solid and lasts longer, and lighter carpet suits short, light-use stands.',
      },
      {
        q: 'How do I keep the colour even between panels?',
        a: 'Approve a sample and ask that repeat orders are matched to it. Order enough from one batch for the whole hall where you can.',
      },
      {
        q: 'What roll width can you supply?',
        a: 'Roll widths of 5.0–5.2 m, which can be cut narrower, with a standard roll length of 50 m (other lengths on request).',
      },
    ],
    relatedProducts: [
      'industrial/multi-colour-needle-punched-felt',
      'industrial/carpet-backing-felt',
      'industrial/flooring-underlay-felt',
    ],
    relatedGuides: ['carpet-backing-and-underlay-felt', 'gsm-in-nonwoven-fabric', 'polyester-vs-polypropylene-nonwoven', 'floor-protection-felt-roll-india'],
  },
  {
    slug: 'luggage-bag-support-felt-india',
    title: 'Luggage and bag support felt: giving a bag its shape',
    seoTitle: 'Luggage & Bag Support Felt India',
    description:
      'Where support felt goes in a bag, case or backpack, how it compares with foam and board, and what to tell a felt supplier about stiffness and finish.',
    readMins: 6,
    published: '2026-10-24',
    intro:
      'A soft-sided bag holds its shape because of layers the buyer never sees. Needle punched felt is one of the most common of them: it sits between the outer fabric and the lining, gives the panel body, and takes some of the knocks. This guide is for bag, luggage and case makers choosing that layer.',
    sections: [
      {
        h: 'Where the felt goes',
        table: {
          head: ['Part of the bag', 'What the felt does'],
          rows: [
            ['Front, back and side panels', 'Gives the panel body so it stands up rather than collapses'],
            ['Base', 'Adds firmness and cushioning where the bag is set down'],
            ['Laptop and tablet sleeves', 'Cushions the device against knocks'],
            ['Organiser pockets and dividers', 'Keeps compartments upright and separate'],
            ['Straps and handles', 'Pads and spreads the load across a wider area'],
            ['Cases and pouches', 'Lines and protects the contents from scratches'],
          ],
        },
      },
      {
        h: 'Felt, foam or board',
        table: {
          head: ['', 'Needle punched felt', 'Foam', 'Rigid board'],
          rows: [
            ['Shape', 'Firm but flexible', 'Soft, springs back', 'Stiff, holds a flat shape'],
            ['Sewing', 'Stitches cleanly, holds the seam', 'Can tear at the needle line', 'Hard to stitch through'],
            ['Bonding and lamination', 'Takes adhesive and heat lamination well', 'Depends on the foam', 'Usually glued, not laminated'],
            ['Where it suits', 'Panels, bases, dividers, sleeves', 'Padding where softness matters most', 'Hard-wearing bases and frames'],
          ],
        },
        p: [
          'Many bags use more than one: board in the base, felt in the panels, foam in the laptop sleeve. The table is about where felt earns its place, not a claim that it replaces the others everywhere.',
        ],
      },
      {
        h: 'How stiffness is set',
        p: [
          'A felt gets stiffer as its weight, thickness and density go up, and the fibre and process matter too. Thermal bonded felt, where low-melt fibre is heat-set through the web, is generally firmer for the same weight than a felt that is only needle punched. Both are processes we run, so the felt can be built to the stiffness the panel needs.',
          'There is no single right GSM for a bag. A small pouch and a cabin case ask for very different panels, so start from a sample of the material you use today, or from the feel you want, and we will match or adjust it. The [GSM guide](/guides/gsm-in-nonwoven-fabric) explains what the number does and does not tell you.',
        ],
      },
      {
        h: 'Converting it in your factory',
        list: [
          'Cut by knife, die or press to your pattern',
          'Stitched into the panel with the outer fabric and lining',
          'Laminated or bonded to fabric, PU, PVC or leather',
          'Embossed where a surface pattern is wanted',
        ],
        p: [
          'Tell us how the felt is cut and joined in your line. A felt that will be heat-laminated, for example, is built differently from one that is only stitched. Our [luggage and bag support felt](/products/industrial/luggage-bag-support-felt) page lists the material in more detail.',
        ],
      },
      {
        h: 'What we supply, and what we do not',
        p: [
          'We supply the felt in rolls, slit to the width you need, in polyester, PP or blends, from 100 to 1200 GSM, with thickness and colour set per order. We do not supply bags, cut components, or the fabrics, foams and boards used alongside the felt.',
        ],
      },
      {
        h: 'What to send with your enquiry',
        list: [
          'The product: backpack, luggage, laptop bag, case, pouch or organiser',
          'Which part the felt goes in, and how stiff or soft it should feel',
          'A sample of the material you use today, if you have one',
          'GSM and thickness if you know them, and the colour',
          'How it is converted: cut, stitched, laminated, bonded or embossed',
          'Roll width, quantity, and the delivery location',
        ],
        p: [
          'Send it through the [enquiry form](/contact#enquiry); samples are available on request. The [quote checklist](/guides/how-to-request-a-nonwoven-felt-quote) covers the general details we ask for.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What material is used inside bags to give them shape?',
        a: 'Needle punched nonwoven felt is commonly used between the outer fabric and the lining to give panels body and structure. Bags often combine it with foam for padding and rigid board for the base.',
      },
      {
        q: 'What GSM felt is used for bags and luggage?',
        a: 'It depends on the product and the part. A pouch and a cabin case need very different panels. Send a sample of the material you use or describe the feel you want, and we will match it from our 100 to 1200 GSM range.',
      },
      {
        q: 'Is felt or foam better for a laptop bag?',
        a: 'Many laptop bags use both: foam where softness matters most, felt where the panel needs body and clean stitching. The design decides; we supply the felt.',
      },
      {
        q: 'Can bag support felt be laminated to fabric?',
        a: 'Yes. It can be laminated or bonded to fabric, PU, PVC or leather, as well as stitched. Tell us the method so the felt is built for it.',
      },
      {
        q: 'Do you supply cut components or finished bags?',
        a: 'No. We supply felt in rolls, slit to width. Cutting, stitching and assembly are done by the bag maker.',
      },
    ],
    relatedProducts: [
      'industrial/luggage-bag-support-felt',
      'industrial/packaging-protective-felt',
      'industrial/customised-nonwoven-solutions',
    ],
    relatedGuides: ['orthopaedic-cast-padding-nonwoven-india', 'gsm-in-nonwoven-fabric', 'needle-punched-vs-thermal-bonded-nonwoven', 'how-to-request-a-nonwoven-felt-quote'],
  },
  {
    slug: 'packaging-protective-felt-india',
    title: 'Packaging and protective felt: keeping finished surfaces unmarked',
    seoTitle: 'Packaging & Protective Felt India',
    description:
      'Where protective felt is used in packing and transit, how it compares with bubble wrap and foam, and what to specify for the goods you ship.',
    readMins: 6,
    published: '2026-10-24',
    intro:
      'A painted panel, a polished casting or a sheet of glass can reach a customer intact but scratched, and a scratch is a reject. Protective felt is the soft layer that sits against a finished surface during storage, handling and transport. This guide is for manufacturers and packers choosing it.',
    sections: [
      {
        h: 'Where protective felt is used',
        list: [
          'Interleaving between stacked sheets, panels and glass',
          'Lining crates, trays, bins and returnable packaging',
          'Wrapping furniture, appliances and machined parts',
          'Pads on racks, fixtures and trolleys so parts do not rub on metal',
          'Separators between parts packed in the same box',
        ],
        p: [
          'In most of these the felt is not the whole pack. It is the layer that touches the product, inside a box, crate or stillage that takes the heavier loads.',
        ],
      },
      {
        h: 'Felt, bubble wrap or foam',
        table: {
          head: ['', 'Needle punched felt', 'Bubble wrap', 'Foam sheet (e.g. EPE)'],
          rows: [
            ['Contact surface', 'Soft fibres, no plastic film on the product', 'Plastic film', 'Smooth foam'],
            ['Use', 'Reusable over many trips if kept clean', 'Usually single use', 'Reusable to a point'],
            ['Converting', 'Cut, stitched, laminated or glued to a tray', 'Cut and taped', 'Cut, glued or moulded'],
            ['Suits best', 'Scratch and scuff protection, returnable packs', 'Light, one-way shipments', 'Cushioning against impact'],
          ],
        },
        p: [
          'Felt is mainly about protecting the surface. Where a part is heavy or fragile and needs real shock absorption, the pack usually adds foam or a moulded insert as well.',
        ],
      },
      {
        h: 'What to choose: weight, thickness, fibre and colour',
        p: [
          'A thin, light felt is enough to stop scuffs between flat sheets. A thicker, heavier felt gives more cushioning where parts are heavier or are moved around more. Polyester and PP are both used; the right one depends on the goods, the temperature in storage, and whether the felt is laminated or glued to something else. The [polyester vs polypropylene guide](/guides/polyester-vs-polypropylene-nonwoven) sets out the differences.',
          'Colour is worth deciding on purpose. Some packers want a light felt that shows dirt so it is changed in time; others want a dark one that looks clean for longer. Both can be made to order.',
        ],
      },
      {
        h: 'Test it against your own surface',
        p: [
          'Finishes differ. Before ordering in volume, put a sample against your actual product, stack and move it the way it travels, and check the surface afterwards. If the result is not right, the GSM, thickness or fibre can change before production; the felt is made to order.',
        ],
      },
      {
        h: 'What we supply, and what we do not',
        p: [
          'We supply protective felt in rolls, slit to width, from 100 to 1200 GSM, with thickness and colour set per order. We do not supply boxes, crates, foam inserts or finished packaging; packers and converters build those with our felt. Details are on the [packaging and protective felt](/products/industrial/packaging-protective-felt) product page.',
        ],
      },
      {
        h: 'What to send with your enquiry',
        list: [
          'The goods and their surface finish: painted, polished, glass, wood, plastic',
          'How the felt is used: interleaving, lining, wrapping or padding',
          'Single-use or returnable packaging',
          'GSM and thickness if you know them, otherwise the weight and size of the parts',
          'Colour, roll width, quantity, and the delivery location',
        ],
        p: [
          'Send it through the [enquiry form](/contact#enquiry); samples are available on request. The [quote checklist](/guides/how-to-request-a-nonwoven-felt-quote) covers the general details.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is protective felt used for in packaging?',
        a: 'It is the soft layer that touches a finished surface, used for interleaving stacked sheets and panels, lining crates and trays, wrapping furniture and machined parts, and padding racks and trolleys so parts do not scratch.',
      },
      {
        q: 'Is felt better than bubble wrap?',
        a: 'For scratch and scuff protection, and for returnable packaging used over many trips, felt is often preferred because it is soft against the surface and reusable. For light one-way shipments, bubble wrap is common. Heavy or fragile parts often need foam as well.',
      },
      {
        q: 'Can packaging felt be reused?',
        a: 'Yes. Needle punched felt can be reused over many trips if it is kept clean and dry, which is why it is common in returnable crates and trays.',
      },
      {
        q: 'What GSM felt should I use for packaging?',
        a: 'A light felt is often enough to stop scuffs between flat sheets; heavier felt gives more cushioning for heavier parts. Test a sample against your own product. We supply from 100 to 1200 GSM.',
      },
      {
        q: 'Do you make finished packaging?',
        a: 'No. We supply felt in rolls, slit to width. Packers and converters make the crates, trays and inserts.',
      },
    ],
    relatedProducts: [
      'industrial/packaging-protective-felt',
      'industrial/luggage-bag-support-felt',
      'industrial/customised-nonwoven-solutions',
    ],
    relatedGuides: ['orthopaedic-cast-padding-nonwoven-india', 'polyester-vs-polypropylene-nonwoven', 'gsm-in-nonwoven-fabric', 'how-to-request-a-nonwoven-felt-quote', 'floor-protection-felt-roll-india'],
  },
  {
    slug: 'non-woven-geotextile-hindi',
    lang: 'hi',
    title: 'नॉन वोवन जियोटेक्सटाइल: क्या है, कहाँ लगता है और कैसे चुनें',
    seoTitle: 'Geotextile Kya Hota Hai? जियोटेक्सटाइल गाइड',
    description:
      'Geotextile kya hota hai? नॉन वोवन जियोटेक्सटाइल (geotextile kapda) सड़क, रेलवे, नाली और नहर में क्या काम करता है, PP या पॉलिएस्टर कैसे चुनें। आसान हिंदी में।',
    readMins: 6,
    published: '2026-10-25',
    intro:
      'सड़क, रेलवे, नाली या नहर के काम में "जियोटेक्सटाइल" शब्द अक्सर सुनने को मिलता है। यह गाइड आसान हिंदी में बताती है कि नॉन वोवन जियोटेक्सटाइल क्या होता है, ज़मीन के नीचे यह क्या काम करता है, और इसे खरीदते समय सप्लायर को क्या जानकारी देनी चाहिए।',
    sections: [
      {
        h: 'नॉन वोवन जियोटेक्सटाइल क्या है',
        p: [
          'यह सिंथेटिक रेशों (फाइबर) से बना एक मोटा, कपड़े जैसा रोल होता है। इसे धागों से बुना नहीं जाता। रेशों की परत को हज़ारों सुइयों से बार-बार पंच किया जाता है, जिससे रेशे आपस में उलझकर एक मज़बूत शीट बना लेते हैं। इसी प्रक्रिया को नीडल पंचिंग कहते हैं।',
          'बुने हुए (वोवन) कपड़े में धागों के बीच सीधे छेद होते हैं, जबकि नॉन वोवन में रेशे हर दिशा में फैले रहते हैं। इसलिए पानी इसमें से आसानी से निकल जाता है, पर मिट्टी के बारीक कण रुक जाते हैं। यही इसकी सबसे बड़ी खूबी है।',
        ],
      },
      {
        h: 'ज़मीन के नीचे यह क्या काम करता है',
        table: {
          head: ['काम', 'मतलब', 'कहाँ'],
          rows: [
            ['अलग रखना (Separation)', 'गिट्टी और नीचे की नरम मिट्टी को आपस में मिलने नहीं देता', 'सड़क, रेलवे ट्रैक, पार्किंग'],
            ['छानना (Filtration)', 'पानी को निकलने देता है, मिट्टी को रोकता है', 'नाली, ड्रेनेज पाइप, दीवार के पीछे'],
            ['पानी निकालना (Drainage)', 'अपनी मोटाई में से पानी को बहने देता है', 'ढलान, दीवार के पीछे'],
            ['सुरक्षा (Protection)', 'प्लास्टिक लाइनर (जियोमेम्ब्रेन) को पत्थरों से फटने से बचाता है', 'नहर, तालाब, लैंडफिल'],
          ],
        },
      },
      {
        h: 'कहाँ-कहाँ इस्तेमाल होता है',
        list: [
          'सड़क निर्माण: नरम मिट्टी के ऊपर गिट्टी डालने से पहले। देखें: [geotextile for road construction](/guides/geotextile-for-road-construction)',
          'रेलवे ट्रैक: बैलास्ट और नीचे की मिट्टी के बीच। देखें: [railway track guide](/guides/nonwoven-geotextile-for-railway-track-india)',
          'नाली और ड्रेनेज: पाइप और गिट्टी को मिट्टी से भरने से बचाने के लिए',
          'नहर और तालाब: लाइनिंग के नीचे और ऊपर सुरक्षा परत। देखें: [canal and pond lining guide](/guides/geotextile-canal-pond-lining-india)',
          'किनारों और ढलानों पर कटाव रोकने के लिए, और जियोबैग बनाने में',
        ],
      },
      {
        h: 'PP या पॉलिएस्टर: कौन सा लें',
        p: [
          'दोनों तरह के जियोटेक्सटाइल इस्तेमाल होते हैं। PP (पॉलीप्रोपाइलीन) हल्का होता है और आम तौर पर क्षारीय (alkaline) पानी, जैसे ताज़ा कंक्रीट या चूने के पास, बेहतर टिकता है। पॉलिएस्टर ज़्यादा गर्मी सह लेता है। कौन सा लेना है, यह प्रोजेक्ट का डिज़ाइन और साइट की मिट्टी-पानी तय करते हैं। हम दोनों बनाते हैं।',
        ],
      },
      {
        h: 'GSM कैसे तय होता है',
        p: [
          'GSM का मतलब है एक वर्ग मीटर कपड़े का वज़न ग्राम में। ज़्यादा GSM वाला कपड़ा आम तौर पर ज़्यादा मोटा और मज़बूत होता है। पर सही GSM मिट्टी, ऊपर पड़ने वाली गिट्टी के आकार, ट्रैफ़िक या लोड, और बिछाने के तरीके पर निर्भर करता है। इसलिए यह प्रोजेक्ट के डिज़ाइन से तय होता है, अंदाज़े से नहीं।',
          'अगर आपके टेंडर या स्पेसिफिकेशन में किसी स्टैंडर्ड या नियम का हवाला है, तो उसका मौजूदा संस्करण अपने इंजीनियर से कन्फ़र्म करें और कपड़े से जुड़ी शर्तें हमें भेजें। हम 100 से 1200 GSM तक, 5.0–5.2 मीटर चौड़े रोल में, आपके स्पेसिफिकेशन के अनुसार बनाते हैं। विस्तार से: [GSM guide for road geotextile](/guides/geotextile-gsm-for-road-construction-india)।',
        ],
      },
      {
        h: 'ऑर्डर या कोटेशन के लिए क्या बताएं',
        list: [
          'काम का प्रकार: सड़क, रेलवे, नाली, नहर, तालाब, ढलान या लैंडफिल',
          'जियोटेक्सटाइल किस काम के लिए है: अलग रखना, छानना या सुरक्षा',
          'डिज़ाइन की वैल्यू: GSM, मोटाई, पंक्चर ताकत, पानी निकलने की क्षमता',
          'PP या पॉलिएस्टर, अगर डिज़ाइन में तय है',
          'रोल की चौड़ाई, कुल मात्रा, और डिलीवरी की जगह',
        ],
        p: [
          'यह जानकारी [enquiry form](/contact#enquiry) से भेजें। सैंपल मांगने पर मिलता है। हमारे उत्पाद: [PP geotextile for civil works](/products/geotextile/pp-geotextile-fabric-for-civil-works) और [drainage and erosion control geotextile](/products/geotextile/drainage-soil-erosion-control-geotextile)। अंग्रेज़ी में पूरी गाइड: [nonwoven geotextile guide](/guides/nonwoven-geotextile-guide)। हमारी रेंज, सैंपल और ऑर्डर की जानकारी [नॉन वोवन जियोटेक्सटाइल मैन्युफैक्चरर पेज](/non-woven-geotextile-manufacturer-india) पर है।',
        ],
      },
    ],
    faqs: [
      {
        q: 'नॉन वोवन जियोटेक्सटाइल क्या होता है?',
        a: 'यह सिंथेटिक रेशों से नीडल पंचिंग करके बना मोटा कपड़ा है, जिसे बुना नहीं जाता। इसमें से पानी निकल जाता है पर मिट्टी के बारीक कण रुक जाते हैं, इसलिए इसे सड़क, रेलवे, नाली और नहर के काम में इस्तेमाल किया जाता है।',
      },
      {
        q: 'वोवन और नॉन वोवन जियोटेक्सटाइल में क्या फ़र्क है?',
        a: 'वोवन धागों से बुना होता है और ज़्यादातर मज़बूती (reinforcement) के लिए इस्तेमाल होता है। नॉन वोवन में रेशे हर दिशा में फैले होते हैं, इसलिए यह छानने, पानी निकालने, अलग रखने और सुरक्षा के लिए बेहतर माना जाता है। हम सिर्फ़ नॉन वोवन बनाते हैं।',
      },
      {
        q: 'सड़क के लिए कितने GSM का जियोटेक्सटाइल चाहिए?',
        a: 'यह मिट्टी, गिट्टी, ट्रैफ़िक और प्रोजेक्ट के डिज़ाइन पर निर्भर करता है, इसलिए इंजीनियर इसे तय करते हैं। हम 100 से 1200 GSM तक आपके स्पेसिफिकेशन के अनुसार बनाते हैं।',
      },
      {
        q: 'क्या आप जियोमेम्ब्रेन या जियोग्रिड भी देते हैं?',
        a: 'नहीं। हम नीडल पंच्ड और थर्मल बॉन्डेड नॉन वोवन जियोटेक्सटाइल बनाते हैं। जियोमेम्ब्रेन, जियोग्रिड और वोवन जियोटेक्सटाइल दूसरे सप्लायर से आते हैं।',
      },
      {
        q: 'सैंपल कैसे मिलेगा?',
        a: 'Enquiry form में अपना काम, GSM, चौड़ाई और मात्रा लिखकर भेजें। सैंपल मांगने पर मिलता है।',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/drainage-soil-erosion-control-geotextile',
      'geotextile/filter-geo-bag-felt',
    ],
    relatedGuides: ['nonwoven-geotextile-guide', 'geotextile-for-road-construction', 'geotextile-gsm-for-road-construction-india', 'felt-ka-gsm-kaise-nikale'],
  },
  {
    slug: 'geotextile-embankment-soft-soil-india',
    title: 'Geotextile for embankments on soft soil: what the nonwoven layer does',
    seoTitle: 'Geotextile for Embankments on Soft Soil India',
    description:
      'On soft clay, an embankment needs separation, drainage and sometimes reinforcement. Which of those a nonwoven geotextile does, and which it does not.',
    readMins: 6,
    published: '2026-10-26',
    intro:
      'Highways, rail lines and bunds often have to cross soft clay, marshy ground or black cotton soil. Building an embankment there raises three different problems: fill sinking into the ground, water that has to get out of the ground, and the risk of the bank sliding. Geosynthetics help with all three, but not the same geosynthetic. This guide sets out where a nonwoven fits.',
    sections: [
      {
        h: 'Three problems, three jobs',
        table: {
          head: ['Problem', 'What is needed', 'Typical material'],
          rows: [
            ['Fill mixing into soft ground', 'Separation between the ground and the first layer of fill', 'Nonwoven geotextile'],
            ['Water squeezed out of the clay as it settles', 'A drainage path, kept free of silt', 'Granular blanket wrapped in nonwoven, vertical drains'],
            ['The bank sliding or spreading', 'Tensile reinforcement at the base', 'High-strength woven geotextile or geogrid'],
          ],
        },
        p: [
          'We supply the first and the filter part of the second. Basal reinforcement is a structural design using high-strength woven fabric or geogrid, which we do not supply. A bill of quantities that keeps these apart avoids a separation fabric being asked to hold up a bank.',
        ],
      },
      {
        h: 'Separation at the base',
        p: [
          'The first layer of fill is pushed into soft ground by its own weight and by the plant working on it. Without a barrier, stone and soil mix, the fill loses thickness, and more fill is needed to reach level. A nonwoven laid on the prepared ground keeps the two apart, so the fill placed stays where it is put.',
          'This is the same separation job described in our [geotextile for road construction guide](/guides/geotextile-for-road-construction), only under a deeper fill and often on wetter ground.',
        ],
      },
      {
        h: 'Drainage while the ground settles',
        p: [
          'As fill goes on, soft clay slowly squeezes out water and settles. Designers often speed this up with a sand or gravel drainage blanket at the base, sometimes with vertical drains pushed into the clay below. That water has to escape without carrying fine soil into the blanket and clogging it.',
          'A nonwoven geotextile around or under the blanket does the filtering: water passes, silt stays back. The opening size and permeability are chosen against the soil, as in our [drainage and erosion control guide](/guides/geotextile-for-drainage-and-erosion-control).',
        ],
      },
      {
        h: 'Side slopes and toe',
        p: [
          'On the side slopes, the nonwoven is used under stone pitching or turfing to stop rain and floodwater washing the fill out. At the toe, it wraps drains that take water away from the bank. On river and coastal bunds, sand-filled bags made from the same fabric are used for toe protection; see our [geobag fabric guide](/guides/geobag-fabric-nonwoven-geotextile-india).',
        ],
      },
      {
        h: 'What decides the specification',
        list: [
          'The soil: how soft it is, its fines content, and the water table',
          'The fill and the size of the first stone placed on the fabric',
          'Construction plant working directly over the fabric',
          'Whether the fabric also filters, and against which soil',
        ],
        p: [
          'Mass per unit area, puncture strength, opening size and permeability follow from these, so the design sets them. Where your specification cites a standard or code of practice, confirm the current edition with your engineer and send us the clauses that apply to the fabric. We supply to the specification rather than setting design values ourselves.',
        ],
      },
      {
        h: 'What to send with your enquiry',
        list: [
          'The work: highway, rail, bund, approach embankment, platform',
          'The job of the fabric: separation, filtration around a blanket, slope protection',
          'Design values: GSM, puncture strength, opening size, permeability, polymer',
          'Roll width suited to the embankment width, total area, and delivery location',
        ],
        p: [
          'Send it through the [enquiry form](/contact#enquiry); samples are available on request. For roll quantities from an area, see [geotextile roll weight and coverage](/guides/geotextile-roll-weight-and-coverage). What we supply, and what we do not, is set out on the [non woven geotextile manufacturer page](/non-woven-geotextile-manufacturer-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why is geotextile used under an embankment on soft soil?',
        a: 'Mainly to separate the fill from the soft ground so the two do not mix, and to filter water leaving the ground through a drainage blanket. Where the bank also needs reinforcement against sliding, that is done with high-strength woven geotextile or geogrid.',
      },
      {
        q: 'Is nonwoven geotextile strong enough to reinforce an embankment?',
        a: 'Nonwoven geotextile is used for separation, filtration and drainage, not as the main reinforcement of a high embankment on soft clay. Basal reinforcement is designed separately and uses high-strength woven fabric or geogrid.',
      },
      {
        q: 'Can geotextile be used on black cotton soil?',
        a: 'Yes. It is commonly used as a separation and drainage layer over expansive soils such as black cotton soil, under roads and embankments. The project design sets the grade.',
      },
      {
        q: 'What GSM geotextile is used for embankments?',
        a: 'It depends on the soil, the fill, the stone size and the plant working on it, so the design decides. We supply from 100 to 1200 GSM to the specification you send.',
      },
      {
        q: 'Do you supply geogrid or high-strength woven geotextile?',
        a: 'No. We supply needle punched and thermal bonded nonwoven geotextile. Reinforcement materials come from other suppliers, and we quote only our part.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/drainage-soil-erosion-control-geotextile',
      'geotextile/filter-geo-bag-felt',
    ],
    relatedGuides: ['geotextile-solar-plant-access-roads-india', 'geotextile-for-road-construction', 'geotextile-for-drainage-and-erosion-control', 'geotextile-roll-weight-and-coverage'],
  },
  {
    slug: 'geotextile-green-roof-terrace-garden-india',
    title: 'Geotextile on green roofs and terrace gardens in India: the two layers it forms',
    seoTitle: 'Geotextile for Green Roofs and Terrace Gardens',
    description:
      'Where nonwoven felt goes in a terrace garden or green roof in India: the protection layer over the waterproofing and the filter under the soil. What is not supplied.',
    readMins: 6,
    published: '2026-11-02',
    intro:
      'A terrace garden is a stack of layers on a slab, and a nonwoven fabric appears in it twice. Under the soil it keeps the growing medium from washing into the drainage layer. Over the waterproofing it protects the membrane from whatever is placed on top. The two jobs need different fabrics, and neither replaces the waterproofing itself. This guide explains where each goes, what to ask for, and what we do not supply. It is general practice; the roof designer and the waterproofing system supplier decide.',
    sections: [
      {
        h: 'The layers, bottom to top',
        table: {
          head: ['Layer', 'What it is', 'Where nonwoven felt comes in'],
          rows: [
            ['Structural slab', 'The roof or terrace slab, with its slope to the outlets', 'Not applicable'],
            ['Waterproofing', 'The membrane or coating that keeps water out of the building', 'Not supplied by us'],
            ['Protection layer', 'A layer that guards the waterproofing from stone, tools and roots of the layers above', 'A heavier nonwoven felt is commonly used here'],
            ['Drainage layer', 'Gravel, a drainage board or cells, which carry excess water to the outlets', 'Not supplied by us'],
            ['Filter layer', 'A fabric between the drainage layer and the soil', 'A nonwoven geotextile'],
            ['Growing medium and plants', 'The soil or substrate and the planting', 'Not applicable'],
          ],
        },
        p: [
          'Not every terrace garden has every layer. A light planter-based garden may use fewer, and a heavy roof garden more. The designer sets the build-up.',
        ],
      },
      {
        h: 'The filter layer under the soil',
        p: [
          'Watering and monsoon rain move fine particles down through the soil. Without a filter, they settle into the drainage layer and clog it, and the water that should drain away stays in the roots. A nonwoven geotextile lets water pass and holds the fine soil back. That is the filtration role described in the [nonwoven geotextile guide](/guides/nonwoven-geotextile-guide), here applied at a small scale on a roof.',
        ],
      },
      {
        h: 'The protection layer over the waterproofing',
        p: [
          'Waterproofing on a terrace can be damaged by a dropped tool, a stone in the drainage layer or the edge of a drainage cell. A needle punched felt laid over the waterproofing, under the drainage layer, spreads the point loads and cushions the membrane. How heavy it should be depends on what sits on top of it. Some waterproofing systems specify their own protection layer; where yours does, follow the system supplier rather than this page.',
        ],
      },
      {
        h: 'Why monsoon changes the choice',
        list: [
          'Heavy monsoon rain sends a lot of water through the build-up in a short time, so the filter has to pass water freely and not clog',
          'Standing water on a roof is a leak risk, so the drainage path to the outlets has to stay open',
          'Dry summer months mean the soil is watered by hand or by drip, which also carries fines down',
          'A fabric that is too fine can clog; one that is too open lets soil through. The right balance comes from the soil and the drainage layer, so confirm against a sample',
        ],
        p: [
          'We do not give a single weight or opening size for all roofs. Use the value in your specification.',
        ],
      },
      {
        h: 'Laying it',
        list: [
          'Keep the slab, waterproofing and any testing finished and signed off before the felt goes on',
          'Lay the protection felt flat and loose over the waterproofing, with the overlap the specification sets',
          'Place the drainage layer, then the filter fabric over it, running the filter up the edges so soil cannot wash around it',
          'Bring the soil in without dragging heavy plant over bare fabric',
          'Keep the fabric away from open edges and outlets, so that the drainage path is not blocked by folded fabric',
        ],
        p: [
          'Check roof load limits and the weight of wet soil with the structural engineer; that is a structural question this page does not answer. Site steps for laying are in [how to install nonwoven geotextile](/guides/how-to-install-nonwoven-geotextile).',
        ],
      },
      {
        h: 'What to ask for',
        list: [
          'Which layer the fabric is for: protection, filter, or both in separate rolls',
          'Fibre: polyester or polypropylene, as the specification calls for',
          'Weight (GSM) for each layer, set by the designer; confirm against a sample',
          'Roll width and length to suit the terrace; see [roll weight and coverage](/guides/geotextile-roll-weight-and-coverage) for working out the quantity',
        ],
        p: [
          'Send the application, the weight and the quantity through the [enquiry form](/contact#enquiry). Samples are free, to any location.',
        ],
      },
      {
        h: 'What we supply, and what we do not',
        p: [
          'We supply needle punched and thermal bonded nonwoven fabric, which is what goes in the protection and filter layers. We do not supply waterproofing membranes or coatings, root barriers, drainage boards or cells, soil or planters, and we do not supply woven geotextile, geogrid or geomembrane. For those you will buy from the relevant supplier. We also do not offer installation. Buyers comparing geotextile suppliers in India can find our range and terms on the [geotextile manufacturer page](/non-woven-geotextile-manufacturer-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is geotextile used on terrace gardens?',
        a: 'Yes, commonly as a filter layer between the drainage layer and the soil, and sometimes as a protection layer over the waterproofing. The roof designer sets which layers are used.',
      },
      {
        q: 'What does the filter fabric do in a green roof?',
        a: 'It lets water pass down to the drainage layer while holding the fine soil back, so the drainage layer does not clog.',
      },
      {
        q: 'Can geotextile replace waterproofing on a terrace?',
        a: 'No. A nonwoven felt is permeable and is not a waterproofing layer. It protects or filters; the waterproofing is a separate membrane or coating.',
      },
      {
        q: 'Does geotextile stop roots damaging the waterproofing?',
        a: 'Do not rely on it for that. Root protection is a separate product, usually a root-resistant barrier or a root-resistant waterproofing, which we do not supply.',
      },
      {
        q: 'Which GSM should I use on a terrace garden?',
        a: 'It depends on the layer, the soil and the drainage build-up, so we do not give a number here. Use the value in your specification and confirm against a sample.',
      },
      {
        q: 'Do you supply drainage boards or waterproofing for terrace gardens?',
        a: 'No. We supply needle punched and thermal bonded nonwoven fabric only.',
      },
    ],
    relatedProducts: [
      'geotextile/drainage-soil-erosion-control-geotextile',
      'geotextile/pp-geotextile-fabric-for-civil-works',
    ],
    relatedGuides: [
      'geotextile-for-drainage-and-erosion-control',
      'how-to-install-nonwoven-geotextile',
      'geotextile-roll-weight-and-coverage',
    ],
  },
  {
    slug: 'how-to-install-nonwoven-geotextile',
    title: 'How to install nonwoven geotextile on site: laying, overlaps and cover',
    seoTitle: 'How to Install Geotextile: Laying and Overlap',
    description:
      'Site steps for laying nonwoven geotextile: preparing the ground, rolling out, overlaps, pinning, placing fill and avoiding damage. General practice, not a spec.',
    readMins: 6,
    published: '2026-10-26',
    intro:
      'A geotextile that is right on paper can still fail on site: laid over sharp stones, left in the sun for weeks, or opened at the joints when fill is pushed over it. This guide covers the common site steps for nonwoven geotextile. It is general practice; where your project has its own installation specification, that one decides.',
    sections: [
      {
        h: 'Before the rolls arrive',
        list: [
          'Check the drawing: where the fabric goes, which way the rolls run, and the overlap or seam the specification asks for',
          'Plan roll layout against the area, so joints fall where they are easiest to make and waste is low',
          'Have a dry, flat place to store rolls off the ground, under cover',
        ],
        p: [
          'To work out how many rolls an area needs, see [geotextile roll weight and coverage](/guides/geotextile-roll-weight-and-coverage).',
        ],
      },
      {
        h: 'Prepare the ground',
        p: [
          'Clear roots, large stones and debris, fill holes and ruts, and trim the surface to the level shown on the drawing. Sharp objects left on the ground press into the fabric once fill goes on top. On very soft ground, the engineer may accept some unevenness rather than disturb the soil; follow their instruction.',
        ],
      },
      {
        h: 'Roll out and overlap',
        list: [
          'Unroll the fabric loose and flat, in full contact with the ground, without wrinkles or folds; do not stretch it tight unless the specification says so',
          'Overlap adjacent rolls by the width the specification sets; softer ground usually calls for wider overlaps, and some projects sew joints instead',
          'Lap the upstream or uphill roll over the downstream one, so water and fill run over the joint rather than into it',
          'Lap in the direction the fill will be pushed, so the leading edge is not lifted open',
        ],
      },
      {
        h: 'Hold it in place',
        p: [
          'Wind lifts loose fabric easily. Pins, U-shaped staples, sandbags or a little fill are used to hold edges and overlaps until cover is placed. On slopes, the top edge is usually buried in an anchor trench so the fabric cannot slide down; the trench size comes from the drawing.',
        ],
      },
      {
        h: 'Place fill without damaging the fabric',
        list: [
          'Tip fill onto fill already placed and push it forward over the fabric, rather than tipping directly onto the fabric',
          'Do not drive vehicles or tracked plant directly on uncovered fabric',
          'Place the first layer at the thickness the specification sets before compacting',
          'Do not drop large stone from height onto the fabric',
        ],
        p: [
          'If the fabric is torn or punctured during placing, cover the damaged area with a patch of the same fabric, overlapping it on all sides as for a normal joint, or as the specification sets out.',
        ],
      },
      {
        h: 'Sunlight and storage',
        p: [
          'Synthetic geotextiles weaken under long exposure to sunlight, and polypropylene in particular ([what decides geotextile life](/guides/how-long-does-geotextile-last)). Keep rolls wrapped until they are used, unroll only what can be covered soon, and cover laid fabric within the time the specification allows. The [nonwoven geotextile guide](/guides/nonwoven-geotextile-guide) covers how PP and polyester compare.',
        ],
      },
      {
        h: 'Ordering to suit the site',
        p: [
          'Tell us the roll width and length that suit your crew and your layout; we supply rolls up to 5.0–5.2 m wide and can slit narrower. Send the application, GSM and quantity through the [enquiry form](/contact#enquiry); samples are available on request. Range, ordering and samples are on our [geotextile manufacturer and supplier page](/non-woven-geotextile-manufacturer-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much should geotextile rolls overlap?',
        a: 'Your project specification sets it. Overlaps are generally wider on soft ground and where the fabric is not otherwise fixed, and some projects sew joints instead of overlapping. Lap the uphill or upstream roll over the downstream one.',
      },
      {
        q: 'Should geotextile be pulled tight when laying?',
        a: 'For separation and filtration work it is normally laid flat and loose, in full contact with the ground, without wrinkles. Follow the specification where it says otherwise.',
      },
      {
        q: 'Can trucks drive on geotextile?',
        a: 'Not directly on uncovered fabric. Fill is usually pushed forward over the fabric from fill already placed, and vehicles run on the fill once it is at the specified thickness.',
      },
      {
        q: 'How long can geotextile be left in the sun?',
        a: 'As short a time as possible. Synthetic geotextile, especially polypropylene, weakens under long sun exposure, so the project specification normally limits how long it can stay uncovered. Keep rolls wrapped until use.',
      },
      {
        q: 'How is a torn geotextile repaired on site?',
        a: 'Usually by laying a patch of the same fabric over the damage, overlapping it on all sides as for a normal joint, unless the specification sets another method.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/drainage-soil-erosion-control-geotextile',
      'geotextile/pipeline-cable-protection-geotextile',
    ],
    relatedGuides: ['geotextile-vs-weed-barrier-fabric', 'geotextile-roll-weight-and-coverage', 'nonwoven-geotextile-guide', 'geotextile-for-road-construction'],
  },
  {
    slug: 'geotextile-under-paver-blocks-india',
    title: 'Geotextile under paver blocks: what it does in the base, and when it is not needed',
    seoTitle: 'Geotextile Under Paver Blocks: Base Layer Guide',
    description:
      'Where a nonwoven geotextile sits under interlocking paver blocks, what it keeps apart, when a base does not need one, and what to check before you order.',
    readMins: 6,
    published: '2026-10-30',
    intro:
      'Paver blocks look after themselves until the base under them moves. Then a lane of blocks sinks, a joint opens, or a soft patch shows after the first monsoon. A nonwoven geotextile is one of the tools used to stop that, but it is not needed on every job, and it can do harm if it is put in the wrong layer. This guide explains what the fabric does in a paver base, where it goes, and when to leave it out. It is general practice; your drawing and your engineer decide.',
    sections: [
      {
        h: 'What a paver base is made of',
        list: [
          'Subgrade: the natural or filled soil, trimmed and compacted to level',
          'Base: compacted aggregate, which carries the load and spreads it over the soil',
          'Bedding layer: a thin screeded layer of sand that the blocks are set into',
          'Blocks and joint sand: the visible surface, locked together by the sand in the joints',
        ],
        p: [
          'The geotextile, where it is used, goes between the subgrade and the base. It is not part of the bedding layer and it does not replace the aggregate.',
        ],
      },
      {
        h: 'What the fabric does there',
        p: [
          'Under load, and especially when the ground is wet, soft soil works its way up into the open spaces of an aggregate base, and the aggregate presses down into the soil. Over time the base gets thinner, the soil gets into the stone, and the surface follows. A nonwoven geotextile laid between the two keeps the layers apart. This is separation. On wet or clayey ground it also lets water pass while holding the fine soil back, which is the filtration role covered in the [nonwoven geotextile guide](/guides/nonwoven-geotextile-guide).',
          'It does not make a weak subgrade strong. If the soil is soft enough to need stabilising, that is a design question for the engineer, and the answer may be a thicker base, treatment of the soil or a different product.',
        ],
      },
      {
        h: 'Where paver bases usually meet this problem',
        table: {
          head: ['Site', 'What goes wrong without separation', 'What to ask your engineer'],
          rows: [
            ['Parking and driveways on clayey or black cotton soil', 'Base presses into soft soil, wheel tracks sink', 'Whether a separator is called for under the base'],
            ['Footpaths and plazas on filled ground', 'Uneven settlement as fill and stone mix', 'Fill type and how it was compacted'],
            ['Industrial yards and godown aprons', 'Heavy wheel loads punch the base down', 'Load class and base thickness'],
            ['Low-lying or waterlogged sites', 'Water softens the soil, fines pump up into the stone', 'Drainage of the base and whether the fabric must also filter'],
            ['Residential paths on firm, well-drained soil', 'Often nothing, if the soil is firm and the base is sound', 'Whether the fabric is needed at all'],
          ],
        },
        p: [
          'The right-hand column is a question, not a rule. The same soil can behave differently from one season to the next, so the decision should rest on the site investigation rather than on this table.',
        ],
      },
      {
        h: 'When you may not need it',
        p: [
          'On firm, free-draining ground with a properly compacted base, a separator may add cost without adding much. Some contractors also avoid placing fabric under the sand bedding layer, because a fabric there can trap water or let the bedding sand slide. Others use it only on the soft sections of a job. Whether to use it is a design call, and it is reasonable to leave it out where the engineer says so.',
        ],
      },
      {
        h: 'Laying it',
        list: [
          'Trim and compact the subgrade first, and remove sharp stones or roots that could press through',
          'Roll the fabric out flat and loose over the subgrade, in contact with the ground and without folds',
          'Overlap rolls by the width your specification asks for, and bring the fabric up the sides where the base is edged by kerbs or retaining edges, if the drawing shows it',
          'Place the aggregate over the fabric from the edge, rather than tipping onto it or driving plant over it bare',
          'Compact the base in layers as specified, then screed the bedding sand and lay the blocks',
        ],
        p: [
          'The general site steps are in [how to install nonwoven geotextile](/guides/how-to-install-nonwoven-geotextile).',
        ],
      },
      {
        h: 'What to ask for when you order',
        list: [
          'Nonwoven needle punched geotextile, in the fibre your project calls for (polyester or polypropylene)',
          'The GSM and any test values your specification sets; we do not quote a figure for you, because the right weight depends on the soil and load',
          'Roll width and length to suit your layout; to work out how many rolls an area needs, see [roll weight and coverage](/guides/geotextile-roll-weight-and-coverage)',
        ],
        p: [
          'Tell us the application, the weight and the quantity through the [enquiry form](/contact#enquiry). Samples are free, to any location, so you can check the fabric before you order.',
        ],
      },
      {
        h: 'What we do not supply',
        p: [
          'We supply needle punched and thermal bonded nonwovens. We do not supply woven geotextile, geogrid or geocell, which are the products usually specified for stabilising a soft subgrade. If your drawing asks for one of those, we are not the right supplier for that item. The [woven vs nonwoven comparison](/guides/woven-vs-nonwoven-geotextile) explains how to tell which one a job needs. For the grades we supply and how an order works, see our [geotextile fabric supplier page for India](/non-woven-geotextile-manufacturer-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I need geotextile under paver blocks?',
        a: 'Not always. It is most useful where the soil is soft, clayey or wet and the base is likely to mix with it. On firm, well-drained soil with a properly compacted base it may not be needed. Your engineer or site investigation should decide.',
      },
      {
        q: 'Where does the geotextile go in a paver base?',
        a: 'Normally between the subgrade and the compacted aggregate base. It is not usually placed under the bedding sand, where it can trap water or let the sand move.',
      },
      {
        q: 'Does geotextile stop weeds growing through paver joints?',
        a: 'Not reliably. Weeds mostly grow from seeds that land in the joint sand from above, so a fabric under the base does little to stop them. It is there for separation, not weed control.',
      },
      {
        q: 'Will geotextile strengthen a weak subgrade under pavers?',
        a: 'No. A nonwoven keeps the base and the soil apart and lets water through. A weak subgrade needs a design answer from the engineer, such as a thicker base or soil treatment.',
      },
      {
        q: 'Which GSM should I use under pavers?',
        a: 'It depends on the soil and the load, so we do not give a number here. Use the value in your specification, or ask your engineer, and confirm against a sample before bulk.',
      },
      {
        q: 'Do you supply woven geotextile or geogrid for paver bases?',
        a: 'No. We supply needle punched and thermal bonded nonwoven fabric only.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/drainage-soil-erosion-control-geotextile',
    ],
    relatedGuides: ['geotextile-solar-plant-access-roads-india', 
      'how-to-install-nonwoven-geotextile',
      'geotextile-roll-weight-and-coverage',
      'woven-vs-nonwoven-geotextile',
    ],
  },
  {
    slug: 'geotextile-sports-field-turf-drainage-india',
    title: 'Geotextile in sports field and turf drainage in India: where the fabric goes and where it should not',
    seoTitle: 'Geotextile for Sports Field Drainage India',
    description:
      'Where nonwoven geotextile goes in football, cricket and school ground drains and under artificial turf in India: drain trenches, base separation, one layer to avoid.',
    readMins: 7,
    published: '2026-11-04',
    intro:
      'A sports field has to drain after monsoon rain or it cannot be played on. The drainage is a set of layers and trenches under the turf, and a nonwoven geotextile appears in some of them. It does not appear in all of them: one common place for fabric is also one that many designs avoid. This guide goes through a natural turf field and an artificial turf field, says where the fabric belongs, and flags that layer. It is general practice; the sports field designer decides.',
    sections: [
      {
        h: 'Two kinds of field, two builds',
        table: {
          head: ['Field', 'What drains it', 'Where nonwoven geotextile is used'],
          rows: [
            ['Natural turf (football, cricket outfield, school ground)', 'A rootzone over a gravel layer, with drain pipes or stone-filled trenches below', 'Wrapping the drain trenches and pipes; sometimes separating the subgrade from the stone'],
            ['Artificial turf (football, hockey, multi-sport)', 'A compacted stone base under the turf carpet, with drains at the edges and below', 'Between the subgrade and the stone base, as a separator and filter'],
            ['Play areas and school grounds', 'A simple graded base, often with edge drains', 'Under the base on soft or clayey ground; around edge drains'],
          ],
        },
        p: [
          'These are typical builds. The designer sets the real one, which depends on the soil, the rainfall and the level of play.',
        ],
      },
      {
        h: 'Wrapping a drain trench',
        p: [
          'Lines of stone-filled trench or perforated pipe carry water out from under the field. Without a filter, fine soil washes into the stone and the pipe, and the drain clogs within a few seasons. A nonwoven geotextile lining the trench, folded over the top of the stone, lets water in and holds the soil out. This is the same filter job described in [geotextile for drainage and erosion control](/guides/geotextile-for-drainage-and-erosion-control), applied across the whole field. Lay it to the trench profile without stretching it, with the overlap the specification sets, and cover it soon after laying.',
        ],
      },
      {
        h: 'Under an artificial turf base',
        p: [
          'Artificial turf sits on a compacted stone base. Where that base sits on soft or clayey ground, the stone works down into the soil and soil works up into the stone, and the surface follows with dips and soft patches. A nonwoven laid between the subgrade and the stone keeps the two apart and lets water through, much as under a paver base (see [geotextile under paver blocks](/guides/geotextile-under-paver-blocks-india)). On firm, free-draining ground the designer may leave it out.',
        ],
      },
      {
        h: 'The layer to be careful with',
        p: [
          'On a natural turf field, the rootzone is usually a sand-based mix laid over a gravel layer. Some designs lay a fabric directly between the two, and some deliberately do not, because fine particles from the rootzone can collect on the fabric and slow drainage over time. Practice varies and depends on how the rootzone and gravel are graded. This is the sports field designer’s call. We do not recommend either way here, and a supplier should not push you to buy a fabric for that layer without the designer’s drawing saying so.',
        ],
      },
      {
        h: 'Why monsoon matters on a field',
        list: [
          'A large flat area takes a lot of rain at once, so the drains have to pass water freely and stay open',
          'A field that stays waterlogged after rain cannot be used and the turf suffers',
          'Fine soil and silt arrive with the water, so the filter has to hold the fines without clogging',
          'Black cotton and clayey soils hold water, so the base matters more on them',
        ],
        p: [
          'We do not give one weight or opening size for all fields. Use the value in your specification, and confirm against a sample.',
        ],
      },
      {
        h: 'Laying it',
        list: [
          'Trim and compact the subgrade, and remove sharp stone or roots that could press through',
          'Line trenches before the stone goes in, with enough fabric to fold over the top of the fill',
          'Overlap rolls by the width the specification sets, with the upstream roll over the downstream one',
          'Place stone from the edge or from stone already placed, and do not drive plant over bare fabric',
          'Cover the fabric soon after laying, because sunlight weakens synthetic fibre, polypropylene in particular',
        ],
        p: [
          'The general site steps are in [how to install nonwoven geotextile](/guides/how-to-install-nonwoven-geotextile).',
        ],
      },
      {
        h: 'What to settle with the designer',
        list: [
          'Which layers get fabric, and which do not, from the drawing',
          'Fibre: polyester or polypropylene, as the specification calls for',
          'Weight (GSM) and any test values the specification sets',
          'Overlap width and how the fabric wraps at trench tops and edges',
          'Roll width and length to suit the trench lengths and field size; see [roll weight and coverage](/guides/geotextile-roll-weight-and-coverage)',
        ],
        p: [
          'If your project follows a BIS, IRC or other agency or federation specification for sports surfaces, confirm the current edition with your engineer; we do not quote a standard on this page.',
        ],
      },
      {
        h: 'What we supply, and what we do not',
        p: [
          'We supply needle punched and thermal bonded nonwoven fabric, which is what lines the trenches and separates the base. We do not supply drain pipes, geocomposite drains, woven separation fabric, geogrid, geomembrane, artificial turf, infill, shock pads or the sand and gravel layers, and we do not install. Send the application, the weight and the quantity through the [enquiry form](/contact#enquiry). Samples are free, to any location. What we supply, and what we do not, is set out on the [non woven geotextile manufacturer page](/non-woven-geotextile-manufacturer-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is geotextile used in football field drainage?',
        a: 'Yes, mainly as a filter around drain trenches and pipes, and as a separator between the subgrade and stone in some designs. Which layers get fabric is the sports field designer’s decision.',
      },
      {
        q: 'Do you need geotextile under artificial turf?',
        a: 'It is commonly used between the subgrade and the stone base on soft or clayey ground, to keep soil and stone apart and let water through. On firm, free-draining ground the designer may leave it out.',
      },
      {
        q: 'Should geotextile go between the sand rootzone and the gravel layer?',
        a: 'Practice varies. Some designs include it and some avoid it because fine particles can collect on it and slow drainage. The designer’s drawing should decide, not the supplier.',
      },
      {
        q: 'How do you stop a field drain clogging?',
        a: 'Line the trench with a nonwoven geotextile filter so water enters and soil stays out, and cover it soon after laying. A clogged drain is usually a missing or damaged filter.',
      },
      {
        q: 'Which GSM should I use for a sports field drain?',
        a: 'It depends on the soil, the stone and the load, so we do not give a number here. Use the value in your specification and confirm against a sample before bulk.',
      },
      {
        q: 'Do you supply drain pipes, turf or shock pads?',
        a: 'No. We supply needle punched and thermal bonded nonwoven fabric only.',
      },
    ],
    relatedProducts: [
      'geotextile/drainage-soil-erosion-control-geotextile',
      'geotextile/pp-geotextile-fabric-for-civil-works',
    ],
    relatedGuides: [
      'geotextile-for-drainage-and-erosion-control',
      'geotextile-under-paver-blocks-india',
      'how-to-install-nonwoven-geotextile',
    ],
  },
  {
    slug: 'geotextile-tunnel-waterproofing-protection-india',
    title: 'Nonwoven geotextile in tunnel waterproofing in India: the protection layer behind the membrane',
    seoTitle: 'Geotextile for Tunnel Waterproofing India',
    description:
      'What a needle punched nonwoven does in a tunnel waterproofing system in India: the protection layer between rock or shotcrete and the membrane, and its limits.',
    readMins: 6,
    published: '2026-11-09',
    intro:
      'A tunnel lining is kept dry by a waterproofing membrane, and the membrane is thin. Shotcrete and rock are rough, and a sharp point can puncture the membrane before the final lining is cast. A needle punched nonwoven laid behind the membrane cushions it and lets water drain down behind it. This page covers that one job: where the nonwoven sits, what it does, and what to settle before you order. The waterproofing itself is a separate product, and the design belongs to the tunnel engineer and the waterproofing system supplier.',
    sections: [
      {
        h: 'The layers, from the rock inwards',
        table: {
          head: ['Layer', 'What it is', 'Where nonwoven felt comes in'],
          rows: [
            ['Rock or primary lining', 'Excavated rock, usually sprayed with shotcrete', 'Not applicable'],
            ['Protection and drainage layer', 'A fabric laid against the rough surface', 'A needle punched nonwoven goes here'],
            ['Waterproofing membrane', 'The sheet that keeps water out of the tunnel', 'Not supplied by us'],
            ['Final lining', 'The cast concrete ring inside the membrane', 'Not applicable'],
          ],
        },
        p: [
          'Some systems use fabric on both sides of the membrane. Which one a tunnel uses, and how it is fixed, is set by the waterproofing design.',
        ],
      },
      {
        h: 'What the nonwoven does behind the membrane',
        list: [
          'Cushions: spreads the point loads from shotcrete, rock edges and bolt heads so they do not punch the membrane',
          'Drains: lets water that seeps through the rock move down and out, instead of building pressure behind the lining',
          'Separates: keeps the membrane from touching the rough surface directly',
        ],
        p: [
          'The cushion matters most, which is why a heavier felt is usually chosen than for a filter. How heavy depends on the surface behind it, so we do not give one weight for all tunnels. Use the value in your specification and confirm against a sample.',
        ],
      },
      {
        h: 'What it does not do',
        p: [
          'A nonwoven is permeable. It does not keep water out of the tunnel; the membrane does. It also does not repair a leaking lining, and it does not remove the need for a smooth enough shotcrete surface. If the surface is too rough, the engineer will specify smoothing, not just a thicker fabric.',
        ],
      },
      {
        h: 'What the system specifier decides',
        list: [
          'Fibre: polyester or polypropylene, as the specification calls for',
          'Weight (GSM) and any test values the specification sets, such as puncture or compression behaviour',
          'Whether the fabric is bonded or fixed to the membrane, and how it is held to the rock',
          'Fire performance: tunnels often set requirements for materials. Ask your engineer what applies; we make no fire claim on this page',
          'Roll width and length to suit the tunnel profile; see [roll weight and coverage](/guides/geotextile-roll-weight-and-coverage)',
        ],
        p: [
          'If the project follows a client, agency or standard specification, confirm the current edition with your engineer; we do not quote a standard on this page.',
        ],
      },
      {
        h: 'Where this shows up in India',
        p: [
          'Tunnels in India run through hill roads and ghats, rail and metro routes, and hydro and water-transfer projects. Each has its own groundwater, rock and lining design, so the fabric and the system are chosen project by project. A tunnel waterproofing supplier usually specifies the whole system, protection layer included, and a nonwoven felt manufacturer is asked to match the fabric part of it.',
        ],
      },
      {
        h: 'Laying it',
        p: [
          'Fixing the fabric to rock or shotcrete overhead is a specialist job for the waterproofing contractor. The fabric has to be fixed so it does not sag, with overlaps as the system sets, and kept clean and dry until the membrane goes over it. The general principles of laying, overlaps and keeping fabric clear of damage are in [how to install nonwoven geotextile](/guides/how-to-install-nonwoven-geotextile).',
        ],
      },
      {
        h: 'What we supply, and what we do not',
        p: [
          'We supply needle punched and thermal bonded nonwoven fabric, which is what goes behind the membrane. We do not supply waterproofing membranes, geomembrane, drainage composites, woven geotextile or geogrid, and we do not install. The [geotextile vs geomembrane guide](/guides/geotextile-vs-geomembrane) explains how the two differ. Send the application, the weight and the quantity through the [enquiry form](/contact#enquiry). Samples are free, to any location. Buyers comparing geotextile suppliers in India can find our range and terms on the [geotextile manufacturer page](/non-woven-geotextile-manufacturer-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the geotextile used for in tunnel waterproofing?',
        a: 'As a protection and drainage layer behind the waterproofing membrane. It cushions the membrane against rough shotcrete and rock and lets seepage drain. The membrane is what keeps water out.',
      },
      {
        q: 'Does geotextile waterproof a tunnel?',
        a: 'No. A nonwoven is permeable. Waterproofing is the membrane; the nonwoven protects it and drains behind it.',
      },
      {
        q: 'Which geotextile weight is used in tunnels?',
        a: 'It depends on the surface behind it and the system design, and is usually heavier than a filter fabric. We do not give a number here. Use the value in your specification and confirm against a sample.',
      },
      {
        q: 'Do you supply the waterproofing membrane?',
        a: 'No. We supply needle punched and thermal bonded nonwoven fabric only, not membrane, geomembrane or drainage composites.',
      },
      {
        q: 'Do you give a fire rating for tunnel use?',
        a: 'No. Tunnels often set fire requirements for materials. Ask your engineer what applies; we make no fire claim for the fabric.',
      },
      {
        q: 'Can you install the fabric in a tunnel?',
        a: 'No. We supply the fabric only. Installation is a specialist job for the waterproofing contractor.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/pipeline-cable-protection-geotextile',
    ],
    relatedGuides: [
      'geotextile-vs-geomembrane',
      'how-to-install-nonwoven-geotextile',
      'geotextile-roll-weight-and-coverage',
    ],
  },
  {
    slug: 'airlay-vs-needle-punch-nonwoven',
    title: 'Airlay vs needle punch: two different steps, not two rival fabrics',
    seoTitle: 'Airlay vs Needle Punch Nonwoven',
    description:
      'Airlay is how a fibre web is formed; needle punching is how it is bonded. What each step does, how airlay compares with carding, and what to ask a supplier.',
    readMins: 5,
    published: '2026-10-26',
    intro:
      'Buyers often see "airlay" and "needle punched" listed as if they were competing products. They are not. Making a nonwoven takes two main steps: forming fibres into a web, then bonding that web into fabric. Airlay is a way of doing the first step. Needle punching is a way of doing the second. This guide untangles the two.',
    sections: [
      {
        h: 'Step one forms the web, step two bonds it',
        table: {
          head: ['Step', 'What happens', 'Common methods'],
          rows: [
            ['Web forming', 'Loose fibres are laid into an even sheet, or batt', 'Carding with cross-lapping, airlay'],
            ['Bonding', 'The batt is locked into a fabric', 'Needle punching, thermal bonding'],
          ],
        },
        p: [
          'So an "airlay" fabric still has to be bonded, often by needle punching or thermal bonding, and a "needle punched" fabric still had to be formed, often by carding or airlay. The better comparison is airlay against carding, and needle punching against thermal bonding.',
        ],
      },
      {
        h: 'Airlay and carding compared',
        table: {
          head: ['', 'Carding and cross-lapping', 'Airlay'],
          rows: [
            ['How fibres are laid', 'Combed into thin webs, then layered back and forth', 'Blown by air onto a moving screen'],
            ['Fibre direction', 'Mostly along and across the line, set by the lapping', 'More random, so properties are more even in all directions'],
            ['Batt it suits', 'A wide range of weights and fine, uniform webs', 'Thick, high-loft batts'],
            ['Fibre it handles', 'Staple fibre of suitable length for the card', 'Often tolerant of shorter and mixed fibre'],
          ],
        },
        p: [
          'These are general tendencies of the two methods; actual results depend on the line and the fibre. Airlay should also not be confused with "airlaid", a different product, usually made from cellulose pulp with binders, used mainly in hygiene goods.',
        ],
      },
      {
        h: 'Needle punching and thermal bonding compared',
        p: [
          'Needle punching locks fibres together by driving barbed needles through the batt many times, so the fibres tangle mechanically. Thermal bonding uses low-melt fibre in the blend and heat, so fibres fuse where they cross. Needle punching tends to give a denser, tougher felt; thermal bonding is often used for lofty, resilient wadding and for felts that are moulded.',
          'Our [needle punched vs thermal bonded guide](/guides/needle-punched-vs-thermal-bonded-nonwoven) goes through the difference in detail.',
        ],
      },
      {
        h: 'Which matters for your product',
        list: [
          'Thick, high-loft insulation or padding: ask how the web is formed as well as how it is bonded',
          'Dense, tough felt for geotextile, filtration or industrial use: the bonding step and the needling density usually matter most',
          'Moulded parts: whether the felt carries low-melt fibre for thermal bonding',
          'Recycled or mixed fibre: whether the line can process it evenly',
        ],
        p: [
          'In every case, the properties you need (GSM, thickness, density, strength, loft) are what to specify. The process is how a supplier gets there; judge it on a sample.',
        ],
      },
      {
        h: 'What we supply',
        p: [
          'We supply needle punched and thermal bonded nonwovens, from carded webs, in polyester, PP and blends, from 100 to 1200 GSM and up to 5.0–5.2 m wide. We do not run airlay lines and do not make airlaid pulp products. If your product needs a property you associate with airlay, send the target values and a sample, and we will tell you plainly whether our route can match it.',
          'Send it through the [enquiry form](/contact#enquiry). For the different nonwoven processes made in India, see [nonwoven manufacturers in India](/guides/nonwoven-manufacturers-in-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the difference between airlay and needle punch?',
        a: 'Airlay is a web-forming method: fibres are blown by air into a batt. Needle punching is a bonding method: barbed needles tangle the fibres of a batt into a fabric. A fabric can be airlaid and then needle punched, so they are steps, not alternatives.',
      },
      {
        q: 'Is airlay the same as airlaid?',
        a: 'No. Airlay usually refers to forming a batt of staple fibre by air, which is then needle punched or thermally bonded. Airlaid usually refers to a pulp-based product with binders, used mainly in hygiene goods.',
      },
      {
        q: 'Is airlay better than carding?',
        a: 'Neither is better in general. Airlay tends to suit thick, high-loft batts with more even properties in all directions; carding with cross-lapping suits a wide range of weights and fine, uniform webs. The product decides.',
      },
      {
        q: 'Do you make airlay nonwovens?',
        a: 'No. We supply needle punched and thermal bonded nonwovens from carded webs. Send your target properties and a sample, and we will say plainly whether our route can match them.',
      },
    ],
    relatedProducts: [
      'industrial/customised-nonwoven-solutions',
      'automotive/acoustic-thermal-insulation-felt',
      'geotextile/pp-geotextile-fabric-for-civil-works',
    ],
    relatedGuides: ['needle-punched-vs-thermal-bonded-nonwoven', 'nonwoven-manufacturers-in-india', 'gsm-in-nonwoven-fabric'],
  },
  {
    slug: 'geotextile-hill-slope-protection-india',
    title: 'Geotextile on hill slopes and landslide repair in India: what a nonwoven can and cannot do',
    seoTitle: 'Geotextile for Hill Slope Protection India',
    description:
      'What a nonwoven geotextile does on a hill slope or a landslide scar in India: filter, separator, erosion control under cover. And what it cannot hold back.',
    readMins: 7,
    published: '2026-11-01',
    intro:
      'Hill roads, ghat sections and cut slopes in India fail in two different ways, and a geotextile helps with only one of them. The first is surface washout: monsoon rain runs down a bare slope and carries the soil away. The second is a slope that moves as a mass, which is a geotechnical problem. A nonwoven can protect against the first and help drainage with the second, but it does not hold a moving slope back. This guide says which is which, so that the fabric is specified for a job it can do.',
    sections: [
      {
        h: 'Two problems, two different answers',
        table: {
          head: ['Problem', 'What is happening', 'Where a nonwoven geotextile helps'],
          rows: [
            ['Surface erosion', 'Rain and runoff strip soil from a bare slope, leaving gullies', 'Under rock, gabion or soil cover, as a filter and separator that keeps the soil in place'],
            ['Washout behind or under structures', 'Water carries fines out through drains, walls and stone work', 'As a filter around drains and behind walls, so drainage keeps working'],
            ['Shallow slip on a wet slope', 'The surface layer saturates and slides off the deeper soil', 'Only as part of a drained cover designed by the engineer'],
            ['Deep-seated slope movement', 'A large mass moves along a failure plane well below the surface', 'It does not hold this back; the fix is geotechnical design'],
          ],
        },
        p: [
          'The last row is the important one. A geotextile is thin and has little strength against a deep landslide. If a slope is moving as a mass, the engineer will look at drainage, regrading, retaining structures and reinforcement. A nonwoven may appear in that design as a filter, not as the thing that holds the slope.',
        ],
      },
      {
        h: 'What the fabric does on a hill slope',
        list: [
          'Filter: lets water out of the slope while holding the soil back, so drains and weep paths do not clog',
          'Separator: keeps stone and soil apart, so cover stone does not sink into the slope',
          'Surface protection under cover: holds the ground surface beneath rock armour, gabions or a soil layer, while the cover takes the rain and flow',
        ],
        p: [
          'These are the same roles described in the [nonwoven geotextile guide](/guides/nonwoven-geotextile-guide). On a hill the difference is the setting: steeper ground, heavy runoff, and sites that are hard to reach.',
        ],
      },
      {
        h: 'Where it is usually used',
        list: [
          'Under stone pitching, gabions or rock cover on cut and fill slopes',
          'Around drains cut into the slope, such as side drains and cascade drains, to keep them from silting',
          'Behind retaining walls on hill roads, see [geotextile behind retaining walls](/guides/geotextile-retaining-wall-drainage-india)',
          'Under a soil and planting layer, where the plants will take over the surface protection in time',
          'At culvert inlets and outlets, where flow concentrates',
        ],
        p: [
          'For the wider picture of filtration and drainage see [geotextile for drainage and erosion control](/guides/geotextile-for-drainage-and-erosion-control).',
        ],
      },
      {
        h: 'Why a bare fabric on its own is not enough',
        p: [
          'A fabric laid on a steep slope and left open does not stop erosion for long. Rain runs along the surface and under the edges, and sunlight weakens the fibre. The fabric works because something covers it: stone, gabions, a soil layer with roots. The cover takes the rain and the flow, and the fabric stops the soil underneath from moving into it. Without the cover, the fabric is only a temporary layer.',
        ],
      },
      {
        h: 'Laying on a slope',
        list: [
          'Trim the slope and remove loose stone and roots before the fabric goes on',
          'Start from the top, with the upper end set in an anchor trench so the fabric cannot slide down; the trench size comes from the drawing',
          'Lap the upper roll over the lower one, so water runs over the joint rather than into it',
          'Pin or anchor the fabric as the drawing shows, because wind and runoff lift loose edges',
          'Place the cover from the bottom up where the drawing allows, and keep plant and stone off the fabric until it is covered',
          'Cover soon after laying, because sunlight weakens synthetic fibre, polypropylene in particular',
        ],
        p: [
          'The general site steps are in [how to install nonwoven geotextile](/guides/how-to-install-nonwoven-geotextile). On steep ground, where people work on the slope, safety on the slope itself is the contractor’s to plan.',
        ],
      },
      {
        h: 'What to settle with your engineer',
        list: [
          'Whether the slope has a surface problem, a movement problem or both',
          'What cover goes over the fabric, and how soon after laying',
          'Fibre (polyester or polypropylene) and weight, as the specification sets; we do not quote one weight for all slopes, so confirm against a sample',
          'Overlap width, anchor trench size and pinning',
          'Roll width and length to suit the slope; see [roll weight and coverage](/guides/geotextile-roll-weight-and-coverage) to work out quantity',
        ],
        p: [
          'If your project follows an IRC, BIS or road-agency specification for slope work, confirm the current edition with your engineer; we do not quote a standard on this page.',
        ],
      },
      {
        h: 'What we supply, and what we do not',
        p: [
          'We supply needle punched and thermal bonded nonwoven fabric. We do not supply geogrid, geocell, woven geotextile, erosion-control mats, jute or coir netting, or gabion mesh. Those are the products usually specified for reinforcing a slope or for open-surface erosion control, and if your drawing asks for them you will buy them elsewhere. Send the application, the weight and the quantity through the [enquiry form](/contact#enquiry). Samples are free, to any location. Range, ordering and samples are on our [geotextile manufacturer and supplier page](/non-woven-geotextile-manufacturer-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can geotextile stop a landslide?',
        a: 'No. A nonwoven geotextile does not hold back a moving slope. It can act as a filter and separator in the drainage and cover of a repair, but stopping a landslide is a geotechnical design question for the engineer.',
      },
      {
        q: 'Is geotextile used on hill slopes in India?',
        a: 'Yes, mainly as a filter and separator under stone pitching, gabions and soil cover, and around slope drains. Whether it is needed on a given slope is the engineer’s decision.',
      },
      {
        q: 'Does geotextile prevent erosion on steep slopes?',
        a: 'Not on its own. It works together with a cover such as stone, gabions or a soil and planting layer. The cover takes the rain and flow, and the fabric keeps the soil underneath in place.',
      },
      {
        q: 'How is geotextile fixed on a slope?',
        a: 'Usually with the upper edge set in an anchor trench, rolls overlapped with the upper one over the lower, and pins or anchors as the drawing shows. The drawing sets the details.',
      },
      {
        q: 'Which geotextile weight should be used on a hill slope?',
        a: 'It depends on the slope, the cover and how it is placed, so we do not give a number here. Use the value in your specification, and confirm against a sample before bulk.',
      },
      {
        q: 'Do you supply geogrid, geocell or erosion-control mats?',
        a: 'No. We supply needle punched and thermal bonded nonwoven fabric only.',
      },
    ],
    relatedProducts: [
      'geotextile/drainage-soil-erosion-control-geotextile',
      'geotextile/pp-geotextile-fabric-for-civil-works',
    ],
    relatedGuides: [
      'geotextile-for-drainage-and-erosion-control',
      'geotextile-retaining-wall-drainage-india',
      'how-to-install-nonwoven-geotextile',
    ],
  },
  {
    slug: 'woven-vs-nonwoven-geotextile',
    title: 'Woven vs nonwoven geotextile: which one does your project need?',
    seoTitle: 'Woven vs Nonwoven Geotextile: Which to Use',
    description:
      'Woven and nonwoven geotextiles do different jobs. How each is made, a side-by-side table, which suits roads, drains, slopes and liners, and what to specify.',
    readMins: 6,
    published: '2026-10-28',
    intro:
      'Woven and nonwoven geotextiles are both permeable fabrics laid in the ground, and tenders sometimes treat them as interchangeable. They are not. A woven geotextile is built for tensile strength; a nonwoven is built for water flow, filtration and cushioning. This guide explains the difference and how to match each to the job. We supply nonwoven geotextile only, and say plainly below where a woven fabric is the better choice.',
    keyPoints: [
      'Woven geotextile is thin and strong in tension; nonwoven (needle punched) is thick and felt-like and lets water pass through and along it.',
      'Use nonwoven for drainage, filtration, liner protection and separation on wet ground; use woven or geogrid for reinforcement over very soft ground.',
      'The same GSM does not make them equal: compare the strength, puncture, opening size and permeability the design needs.',
      'Kiran Nonwovens makes nonwoven geotextile only.',
    ],
    sections: [
      {
        h: 'How each one is made',
        p: [
          'A woven geotextile is made on a loom. Flat polypropylene tapes (slit film) or round monofilament yarns are interlaced at right angles, like a coarse sack fabric. The result is a thin, stiff sheet with regular openings.',
          'A nonwoven geotextile is made without weaving. Staple fibres are formed into a thick web and bonded, most often by needle punching, which tangles the fibres with barbed needles. The result is a soft, felt-like fabric with many small, irregular pores through its thickness. Our [needle punched vs thermal bonded guide](/guides/needle-punched-vs-thermal-bonded-nonwoven) explains the bonding step.',
          'You can tell them apart by eye: a woven shows a criss-cross grid of tapes or yarns; a nonwoven looks and feels like felt.',
        ],
      },
      {
        h: 'Side by side',
        table: {
          head: ['', 'Woven geotextile', 'Nonwoven geotextile (needle punched)'],
          rows: [
            ['Structure', 'Interlaced tapes or yarns, thin', 'Entangled fibres, thick and felt-like'],
            ['Strength', 'High tensile strength at low stretch', 'Lower tensile strength, stretches more before breaking'],
            ['Water through the fabric', 'Usually lower for slit film; higher for monofilament', 'High, through many small pores'],
            ['Water along the fabric', 'Very little', 'Yes, a thick nonwoven can carry water in its own plane'],
            ['Filtration of fine soil', 'Depends on the opening size; slit film can blind', 'Good: the depth of the felt holds soil while water passes'],
            ['Cushioning and puncture protection', 'Limited, the sheet is thin', 'Good, from its thickness'],
            ['Fit to uneven ground', 'Stiffer', 'Drapes and conforms'],
            ['Typical first choice for', 'Reinforcement and stabilisation, where strength matters most', 'Drainage, filtration, separation and protection'],
          ],
        },
        p: [
          'These are general tendencies. Within each type, the grade, the polymer and the design values decide the actual performance.',
        ],
      },
      {
        h: 'Which one for which job',
        list: [
          'French drains, pipe wrapping, drainage layers behind walls: nonwoven, because water has to pass through and along the fabric while soil stays out',
          'Separation under roads, yards and railway ballast: both are used; nonwoven where the subgrade is wet or drainage matters, woven where the design needs more strength',
          'Reinforcement and stabilisation over very soft ground: woven (or geogrid), because it takes load at low stretch',
          'Protection of a geomembrane in canals, ponds and landfills: nonwoven, because the thick felt cushions the liner against stones',
          'Slope and bank protection under stone or riprap: nonwoven or a monofilament woven, as the designer specifies; slit-film woven is generally avoided where filtration matters',
          'Silt fences on construction sites: usually woven',
        ],
        p: [
          'The guides for each use go into more detail: [roads](/guides/geotextile-for-road-construction), [drainage and erosion control](/guides/geotextile-for-drainage-and-erosion-control), [railway track](/guides/nonwoven-geotextile-for-railway-track-india), [canal and pond lining](/guides/geotextile-canal-pond-lining-india) and [retaining walls](/guides/geotextile-retaining-wall-drainage-india).',
        ],
      },
      {
        h: 'Why "the same GSM" does not make them equal',
        p: [
          'A woven and a nonwoven of the same GSM behave very differently. A light woven can be stronger in tension than a much heavier nonwoven, while the nonwoven drains and filters far better. Comparing the two by weight or by price per kilogram misleads.',
          'Compare them on the properties the design asks for: tensile strength and elongation, puncture resistance, opening size, permeability, and for drainage layers the flow along the fabric. Our [GSM guide](/guides/gsm-in-nonwoven-fabric) explains what weight does and does not tell you.',
        ],
      },
      {
        h: 'What to put in your specification',
        list: [
          'The function: separation, filtration, drainage, reinforcement or protection',
          'Woven or nonwoven, if the design fixes it',
          'The test values the design requires (strength, puncture, opening size, permeability), with the test standard named; our [geotextile test methods guide](/guides/geotextile-test-methods-explained) explains each one',
          'Roll width and length, and the area to cover',
          'For public works, the clause of the tender or standard specification; confirm the current edition with your project engineer',
        ],
        p: [
          'If you are unsure which type the job needs, ask the designer before ordering. A wrong type is not fixed by a heavier grade.',
        ],
      },
      {
        h: 'What we supply',
        p: [
          'We supply needle punched nonwoven geotextile in PP (virgin or recycled) and polyester, from 100 to 1200 GSM, in rolls 5.0–5.2 m wide, with a standard roll length of 50 m and other lengths on request. We do not supply woven geotextile. If your design calls for a woven, we will say so rather than offer a nonwoven in its place.',
          'See [PP geotextile fabric for civil works](/products/geotextile/pp-geotextile-fabric-for-civil-works) and [drainage and erosion control geotextile](/products/geotextile/drainage-soil-erosion-control-geotextile), or send your specification through the [enquiry form](/contact#enquiry). Samples are free. For the grades we supply and how an order works, see our [geotextile fabric supplier page for India](/non-woven-geotextile-manufacturer-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the difference between woven and nonwoven geotextile?',
        a: 'A woven geotextile is made by interlacing tapes or yarns on a loom; it is thin and strong in tension. A nonwoven is made by bonding a web of fibres, usually by needle punching; it is thick and felt-like, and lets water pass through and along it while holding soil back.',
      },
      {
        q: 'Which is better, woven or nonwoven geotextile?',
        a: 'Neither in general; they do different jobs. Woven suits reinforcement and stabilisation, where strength at low stretch matters. Nonwoven suits drainage, filtration, separation on wet ground and protection of liners.',
      },
      {
        q: 'Which geotextile is used for drainage?',
        a: 'Nonwoven, usually needle punched. Its thick, porous structure lets water flow through and along the fabric while it filters fine soil. See our [drainage and erosion control guide](/guides/geotextile-for-drainage-and-erosion-control).',
      },
      {
        q: 'Which geotextile is used under roads?',
        a: 'Both are used for separation under roads. Nonwoven is common where the subgrade is wet or soft and drainage matters; woven is chosen where the design needs more tensile strength. The project engineer sets the type and grade. See our [road construction guide](/guides/geotextile-for-road-construction).',
      },
      {
        q: 'Do you make woven geotextile?',
        a: 'No. We supply needle punched nonwoven geotextile only. If your design needs a woven fabric, we will tell you so.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/drainage-soil-erosion-control-geotextile',
      'geotextile/pipeline-cable-protection-geotextile',
    ],
    relatedGuides: ['geotextile-tunnel-waterproofing-protection-india', 'nonwoven-geotextile-guide', 'geotextile-for-road-construction', 'geotextile-for-drainage-and-erosion-control', 'geotextile-gsm-for-road-construction-india'],
  },
  {
    slug: 'geotextile-gabion-stone-pitching-india',
    title: 'Geotextile behind gabions and stone pitching: the filter between the soil and the stone',
    seoTitle: 'Geotextile for Gabions and Stone Pitching',
    description:
      'Why gabion walls and stone pitching on slopes and river banks need a nonwoven filter behind the stone, where it goes, common mistakes, and what to specify.',
    readMins: 6,
    published: '2026-10-31',
    intro:
      'Gabion baskets and stone pitching are built from stone, and stone is open. Water passes through the gaps easily, which is the point, but the soil behind and under the stone can pass through them too. Rain and river water carry it out grain by grain until the slope sinks or the wall leans. A nonwoven geotextile is the usual filter placed to stop that. This guide covers where it goes, what it has to do, and what to settle with your engineer before you order. It is general practice; your drawing decides.',
    sections: [
      {
        h: 'Why stone work needs a filter',
        p: [
          'A gabion wall or a pitched slope is permeable by design, so water never builds up behind it. The risk is not the water but what it carries. Fine soil moves through the voids between stones, a little at each storm, and leaves a cavity behind. The stone then settles into the cavity, the slope or the wall moves, and the repair costs more than the fabric would have. The geotextile lets the water through and holds the soil back, which is the filtration role described in the [nonwoven geotextile guide](/guides/nonwoven-geotextile-guide).',
        ],
      },
      {
        h: 'Where the fabric goes',
        table: {
          head: ['Structure', 'Where the fabric sits', 'What it does there'],
          rows: [
            ['Gabion retaining wall', 'Against the soil behind the baskets, and under the base', 'Stops backfill washing into the stone; separates base from soil'],
            ['Gabion mattress on a river bank or canal slope', 'Under the mattress, between it and the bank soil', 'Filters seepage and wave wash, keeps bank soil in place'],
            ['Stone pitching on an embankment or dam slope', 'Between the prepared slope and the stone', 'Lets water drain out, stops fines moving up through the pitching'],
            ['Riprap at a culvert outlet or bridge abutment', 'Under the stone, and at the toe', 'Filter against scour; stops stone sinking into the soil'],
          ],
        },
        p: [
          'On a gabion wall the fabric is normally taken up the back of the baskets and across the top of the fill, so soil from above cannot wash down into the stone. The exact laps and wraps come from the drawing.',
        ],
      },
      {
        h: 'Why a nonwoven is used',
        list: [
          'It passes water freely and holds fine soil back, which is the filter job',
          'It separates the stone from the soil, so the stone does not push down into soft ground',
          'It has some thickness, which gives a little cushion against sharp stone, and a heavier weight gives more of it',
          'It conforms to an uneven slope and a stone-filled face better than a stiff sheet',
        ],
        p: [
          'How heavy the fabric should be depends on the stone size, how it is placed and the soil behind it. We do not quote one weight for all jobs. Use the value in your specification, and confirm against a sample before bulk.',
        ],
      },
      {
        h: 'Mistakes that cause failures',
        list: [
          'Overlaps left open or too short, so soil escapes through the joint instead of the fabric',
          'Stone dropped from height on bare fabric, which punches or tears it',
          'Fabric left uncovered in the sun for weeks before the stone goes on',
          'The top edge left loose, so soil washes down behind the fabric',
          'Fabric stretched tight over a rough slope, so it tears when the stone settles',
          'Weep paths or drains blocked by folded fabric',
        ],
        p: [
          'Most of these are laying problems, not fabric problems. The general site steps are in [how to install nonwoven geotextile](/guides/how-to-install-nonwoven-geotextile).',
        ],
      },
      {
        h: 'Gabion wall or retaining wall drainage?',
        p: [
          'A gabion wall holds soil back by its own weight and drains through itself. A drained retaining wall of concrete or masonry has a separate drainage layer behind it. The filter idea is the same, but the layers are different, so see [geotextile behind retaining walls](/guides/geotextile-retaining-wall-drainage-india) if that is your structure.',
        ],
      },
      {
        h: 'What to settle with your engineer',
        list: [
          'Fibre: polyester or polypropylene, as your specification calls for',
          'Weight (GSM) and any test values the specification sets',
          'Overlap width and how the fabric wraps at the top and toe',
          'How long the fabric may stay uncovered before the stone is placed',
          'Roll width and length to suit the structure; for working out how many rolls an area needs, see [roll weight and coverage](/guides/geotextile-roll-weight-and-coverage)',
        ],
        p: [
          'If your project follows a BIS, IRC or other agency specification for gabions, confirm the current edition with your engineer; we do not quote a standard on this page.',
        ],
      },
      {
        h: 'What we supply, and what we do not',
        p: [
          'We supply needle punched and thermal bonded nonwoven fabric, which is what goes behind and under the stone. We do not supply gabion wire mesh or baskets, woven geotextile, geogrid or geomembrane. If your drawing needs one of those, you will buy it elsewhere. Send the application, the weight and the quantity through the [enquiry form](/contact#enquiry). Samples are free, to any location. What we supply, and what we do not, is set out on the [non woven geotextile manufacturer page](/non-woven-geotextile-manufacturer-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do gabions need geotextile?',
        a: 'In most designs yes, as a filter between the soil and the stone, so that soil does not wash through the voids. Whether and how heavy is a design decision; your engineer or specification sets it.',
      },
      {
        q: 'Which geotextile is used behind gabion walls?',
        a: 'A nonwoven geotextile is commonly used as the filter. Polyester or polypropylene, and the weight, depend on your specification and the soil.',
      },
      {
        q: 'Is geotextile needed under stone pitching?',
        a: 'It is commonly placed between the prepared slope and the stone to stop fine soil washing out through the pitching. Your drawing shows whether and where.',
      },
      {
        q: 'Where does the fabric go on a gabion wall?',
        a: 'Against the soil behind the baskets and under the base, usually taken up the back of the wall and across the top of the fill. The laps and wraps come from the drawing.',
      },
      {
        q: 'Can I drop stone directly on the geotextile?',
        a: 'Not from height. Dropped stone can punch or tear bare fabric. Place the stone as the specification sets out, and cover the fabric soon after laying.',
      },
      {
        q: 'Do you supply gabion baskets or wire mesh?',
        a: 'No. We supply needle punched and thermal bonded nonwoven fabric only, not gabion mesh, woven geotextile, geogrid or geomembrane.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/drainage-soil-erosion-control-geotextile',
    ],
    relatedGuides: ['geotextile-warehouse-floor-industrial-yard-india', 
      'geotextile-retaining-wall-drainage-india',
      'how-to-install-nonwoven-geotextile',
      'geotextile-for-drainage-and-erosion-control',
    ],
  },
  {
    slug: 'geotextile-solar-plant-access-roads-india',
    title: 'Geotextile under solar plant access roads in India: what it does for the road, and what it does not',
    seoTitle: 'Geotextile for Solar Plant Access Roads India',
    description:
      'How a nonwoven geotextile is used under access roads, cable trenches and drains at solar plants in India: separation on soft ground, monsoon and its limits.',
    readMins: 7,
    published: '2026-11-06',
    intro:
      'A solar plant in India is built on a large open site, often on flat dry land that turns to mud in the monsoon. Piling rigs, cranes, delivery trucks and module trailers all need to reach the rows, and the access roads that carry them are usually unpaved. A nonwoven geotextile is one of the things used under those roads so the stone stays on top of the soil instead of sinking into it. This page sets out where it helps at a solar site, what it cannot do, and what to settle before you order. It is general practice; the road designer and the site engineer decide.',
    sections: [
      {
        h: 'What goes wrong on an unpaved site road',
        p: [
          'The stone layer is placed on soil that looks firm when dry. In the first rains the soil softens, the heavy plant presses the stone down into it, and soil works up into the stone. Ruts form, the road needs topping up again and again, and trucks start to get stuck. The cost is not only the stone, but the delay to the construction programme. A geotextile between the soil and the stone keeps the two apart, which is the separation role described in the [geotextile for road construction guide](/guides/geotextile-for-road-construction).',
        ],
      },
      {
        h: 'Where a nonwoven is used at a solar plant',
        table: {
          head: ['Where', 'What the fabric does', 'Typical concern'],
          rows: [
            ['Main access road from the gate', 'Separates the stone from the subgrade; lets water out', 'Heavy trucks and plant, repeated passes'],
            ['Internal roads between blocks', 'Same, under a thinner stone layer', 'Black cotton or clayey soil that softens when wet'],
            ['Crane and piling platforms', 'Separates the working platform stone from the soil', 'Concentrated loads in one place'],
            ['Cable trenches and drains', 'Filters around stone-filled trenches so they do not clog with fines', 'Silt washing in during monsoon'],
            ['Stormwater channels and culvert ends', 'Filter under stone lining', 'Scour where water speeds up'],
          ],
        },
        p: [
          'Not every road at every plant needs a fabric. On firm, well-drained soil it may add cost without much benefit. The soil investigation and the designer decide.',
        ],
      },
      {
        h: 'What it does not do',
        p: [
          'A nonwoven separates and filters. It does not make soft ground strong. On very soft ground, designs often call for a thicker stone layer, soil treatment, or a different product, such as a woven geotextile or geogrid, that is specified for stabilising a weak subgrade. We supply none of those. If your road design needs reinforcement, say so to the engineer, and use a nonwoven only where the drawing asks for separation or filtration. The [woven vs nonwoven guide](/guides/woven-vs-nonwoven-geotextile) explains how the two differ.',
        ],
      },
      {
        h: 'Why monsoon decides the specification',
        list: [
          'Soil strength can drop sharply once it is wet, so the road has to be designed for the wettest condition, not the dry one',
          'Construction traffic is heaviest during the build, often before any permanent surface goes on',
          'Water has to leave the road, so the fabric must pass water freely and not clog',
          'Silt from unpaved areas washes into drains and trenches, so filter fabric around them matters',
        ],
        p: [
          'We do not give one weight for every site. Use the value in your specification, and confirm against a sample before bulk.',
        ],
      },
      {
        h: 'Laying it on a large site',
        list: [
          'Trim and compact the subgrade, and remove sharp stones, roots and debris',
          'Roll out the fabric flat and loose, in contact with the ground, without folds',
          'Overlap rolls by the width the specification sets, with the lead roll over the next in the direction the stone will be tipped',
          'Tip stone onto stone already placed and push it forward over the fabric; do not drive plant over bare fabric',
          'Keep to the stone layer thickness the drawing sets before compacting',
          'Cover the fabric soon after laying, because sunlight weakens synthetic fibre, polypropylene in particular',
        ],
        p: [
          'The general site steps are in [how to install nonwoven geotextile](/guides/how-to-install-nonwoven-geotextile). On a large plant the quantity is big, so work out the rolls from the road lengths: see [roll weight and coverage](/guides/geotextile-roll-weight-and-coverage).',
        ],
      },
      {
        h: 'What to settle before you order',
        list: [
          'The road areas that get fabric, from the drawing, with lengths and widths',
          'Fibre: polyester or polypropylene, as the specification calls for',
          'Weight (GSM) and any test values the specification sets',
          'Roll width and length to suit the road widths, so overlaps and waste work out',
          'Delivery location and timing against the construction programme; tell us when sending the enquiry',
        ],
        p: [
          'If the project follows a client, EPC or agency specification, confirm the current edition of any standard it names with your engineer; we do not quote a standard on this page.',
        ],
      },
      {
        h: 'What we supply, and what we do not',
        p: [
          'We supply needle punched and thermal bonded nonwoven fabric, which is what goes under the road and around the trenches. We do not supply woven geotextile, geogrid, geocell, geomembrane or drainage pipe, and we do not install. Send the application, the weight and the quantity through the [enquiry form](/contact#enquiry). Samples are free, to any location. Buyers comparing geotextile suppliers in India can find our range and terms on the [geotextile manufacturer page](/non-woven-geotextile-manufacturer-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is geotextile used for solar plant roads in India?',
        a: 'Yes, commonly as a separation layer under unpaved access roads and working platforms, and as a filter around cable trenches and drains. Whether it is needed on a given road is the designer’s decision.',
      },
      {
        q: 'What does geotextile do under an unpaved road?',
        a: 'It keeps the stone and the soil apart so the stone does not sink into soft ground and soil does not work up into it. It also lets water pass. It does not strengthen the soil.',
      },
      {
        q: 'Can geotextile be used on black cotton soil at a solar site?',
        a: 'It is commonly used as a separation and drainage layer over expansive soils. How the road is built on such soil is a design question for the engineer.',
      },
      {
        q: 'Is a nonwoven enough for very soft ground?',
        a: 'Not always. Very soft ground may need a thicker stone layer, soil treatment or a different product such as woven geotextile or geogrid, which we do not supply. The engineer decides.',
      },
      {
        q: 'Which GSM should be used for a solar plant road?',
        a: 'It depends on the soil, the traffic and the stone, so we do not give a number here. Use the value in your specification and confirm against a sample before bulk.',
      },
      {
        q: 'Do you supply geogrid or woven geotextile for solar roads?',
        a: 'No. We supply needle punched and thermal bonded nonwoven fabric only.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/drainage-soil-erosion-control-geotextile',
    ],
    relatedGuides: [
      'geotextile-for-road-construction',
      'how-to-install-nonwoven-geotextile',
      'geotextile-roll-weight-and-coverage',
    ],
  },
  {
    slug: 'geotextile-pipeline-cable-protection-india',
    title: 'Geotextile for pipeline and cable protection in India: cushioning the trench, and what it cannot do',
    seoTitle: 'Geotextile for Pipeline and Cable Protection',
    description:
      'How a needle punched nonwoven protects buried pipes and cables in India: cushion against stones, bedding, wrap or bed and cover. And what it does not replace.',
    readMins: 6,
    published: '2026-11-18',
    intro:
      'A buried pipe or cable is usually damaged in the trench, not in service. A sharp stone in the backfill, rock at the bottom of the trench, a spade dropped on the coating: any of them can mark a pipe or cut a cable long before it carries anything. A needle punched nonwoven laid around or over the line cushions it against those contacts. This page covers where the fabric goes, what it does, and what it does not replace. It is general practice; the pipeline owner, the specification and the engineer decide.',
    sections: [
      {
        h: 'Where it is used',
        table: {
          head: ['Line', 'What the fabric does', 'Typical concern'],
          rows: [
            ['Oil and gas pipelines', 'Cushions the coating against stones and rock in the backfill', 'Coating damage during backfilling'],
            ['Water-supply pipelines', 'Cushions and separates the pipe from stony backfill', 'Rocky or mixed ground'],
            ['Sewer lines and drainage pipes', 'Separates bedding stone from soil, and filters around perforated pipe', 'Soil migrating into the bedding'],
            ['Electrical, telecom and fibre-optic cables', 'Protection layer over and under the cable or duct bank', 'Rock, stones and later digging'],
            ['Utility corridors', 'Separates and protects where several services share a trench', 'Different services, one trench'],
          ],
        },
        p: [
          'The drawing decides which of these apply. Not every trench needs a fabric: a sand bed with sieved backfill may need little protection.',
        ],
      },
      {
        h: 'What the fabric does',
        list: [
          'Cushions: spreads the point load from a stone in the backfill so the coating or sheath is not marked',
          'Separates: keeps bedding stone and native soil from mixing',
          'Filters: lets water pass while holding the soil back, around drainage and perforated pipe',
        ],
        p: [
          'The cushion is the main job on a pipe or cable, which is why a thicker, heavier felt is normally chosen than for a filter. How heavy depends on the trench and the backfill, so we do not give one weight for all lines. Use the value in your specification and confirm against a sample.',
        ],
      },
      {
        h: 'Matching the felt to the trench',
        table: {
          head: ['Trench condition', 'Typical approach'],
          rows: [
            ['Sand bed and sieved backfill', 'Light protection, or a separator only'],
            ['Mixed soil with some stones', 'Wrap, or bed and cover, in a medium weight'],
            ['Rocky trench with crushed backfill', 'A heavier, thicker felt; the design may set a puncture value'],
            ['Cable or duct bank', 'A protection layer over and under, as the drawing shows'],
          ],
        },
        p: [
          'These are typical approaches, not rules. Where the pipeline owner sets a protection specification, follow it.',
        ],
      },
      {
        h: 'Wrap, or bed and cover',
        p: [
          'Two layouts are common. In a wrap, the felt goes round the pipe with an overlap, so it is protected on all sides before backfill. In bed and cover, the felt lies in the trench bottom under the pipe and is folded over the top, or a second layer is laid over. Either way the overlap and the fixing are set by the method statement. Rolls are 5.0–5.2 m wide as standard and can be slit narrower, so one width can wrap the pipe with the overlap the method needs.',
        ],
      },
      {
        h: 'What it does not do',
        list: [
          'It is not a corrosion coating and does not replace one',
          'It does not stop damage from an excavator or a deliberate strike',
          'It is not a substitute for the right bedding and backfill material unless the design says so',
          'It is not rated for fire or rodent damage here; where a project needs either, the specification sets the test',
        ],
        p: [
          'Sometimes a felt is used to reduce imported sand, but that is a design decision, not a default. The pipe specification or the engineer decides whether fabric replaces bedding or only adds to it.',
        ],
      },
      {
        h: 'Laying it',
        list: [
          'Trim the trench bottom and remove sharp stones before the felt goes down',
          'Wrap or lay with the overlap the method sets, and hold it so it does not slide while the pipe is lowered',
          'Backfill with the material the design allows, placed gently at first, so the first layer does not tear the felt',
          'Keep the fabric out of the sun until it is buried, because sunlight weakens synthetic fibre, polypropylene in particular',
          'Do not drag the pipe or the cable across torn fabric',
        ],
        p: [
          'The general site steps are in [how to install nonwoven geotextile](/guides/how-to-install-nonwoven-geotextile). For drain pipe wrapped as a filter, see [geotextile for drainage and erosion control](/guides/geotextile-for-drainage-and-erosion-control).',
        ],
      },
      {
        h: 'What to settle before you order',
        list: [
          'Pipe or cable diameter and coating type',
          'Trench bottom and backfill: sand, soil, or stone, and the stone size',
          'Wrap, bed and cover, or both, and the roll width that suits it',
          'Fibre: polyester or polypropylene, as the specification calls for',
          'Weight (GSM) and any puncture or protection value the specification sets; see [geotextile test methods explained](/guides/geotextile-test-methods-explained)',
          'Roll length and quantity: see [roll weight and coverage](/guides/geotextile-roll-weight-and-coverage)',
        ],
        p: [
          'If the project follows a client, agency or standard specification, confirm the current edition with your engineer; we do not quote a standard on this page.',
        ],
      },
      {
        h: 'What we supply, and what we do not',
        p: [
          'We supply needle punched and thermal bonded nonwoven fabric, which is what protects and separates in the trench. We do not supply pipes, ducts, pipe coatings or wrapping tape, warning tape, drainage composites, woven geotextile or geogrid, and we do not install. See the [pipeline and cable protection geotextile](/products/geotextile/pipeline-cable-protection-geotextile) page for the range. Send the application, the weight and the quantity through the [enquiry form](/contact#enquiry). Samples are free, to any location. Range, ordering and samples are on our [geotextile manufacturer and supplier page](/non-woven-geotextile-manufacturer-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'What does geotextile do around a buried pipeline?',
        a: 'It cushions the pipe or its coating against sharp stones and rock in the backfill, separates bedding from soil, and filters around drain pipe. It does not replace a coating.',
      },
      {
        q: 'Can geotextile replace sand bedding around a pipe?',
        a: 'Sometimes it is used to reduce imported sand, but that is a design decision. The pipe specification or the engineer decides whether the fabric replaces bedding or only adds to it.',
      },
      {
        q: 'Can rolls be cut narrower to wrap a pipe?',
        a: 'Yes. Rolls are 5.0–5.2 m wide and can be slit narrower so one width wraps the pipe with the overlap your method needs. Tell us the pipe diameter and the overlap.',
      },
      {
        q: 'Does geotextile protect cables from digging?',
        a: 'No. It cushions against stones and backfill. It does not stop an excavator or a deliberate strike, and it does not replace warning tape or ducting.',
      },
      {
        q: 'Which GSM is used for pipeline protection?',
        a: 'It depends on the trench and the backfill, and is usually heavier for rocky ground. We do not give a number here. Use the value in your specification and confirm against a sample.',
      },
      {
        q: 'Do you supply pipe coating or wrapping tape?',
        a: 'No. We supply needle punched and thermal bonded nonwoven fabric only, not coatings, tapes, pipes or ducts.',
      },
    ],
    relatedProducts: [
      'geotextile/pipeline-cable-protection-geotextile',
      'geotextile/drainage-soil-erosion-control-geotextile',
    ],
    relatedGuides: [
      'geotextile-for-drainage-and-erosion-control',
      'how-to-install-nonwoven-geotextile',
      'geotextile-roll-weight-and-coverage',
    ],
  },
  {
    slug: 'floor-protection-felt-roll-india',
    title: 'Floor protection felt: what contractors and suppliers should specify',
    seoTitle: 'Floor Protection Felt Roll: Buyer Guide',
    description:
      'Floor protection felt (painter\'s fleece) for builders and interior contractors: where it is used, plain vs backed felt, GSM, fibre, colour and roll size to specify.',
    readMins: 6,
    published: '2026-12-25',
    intro:
      'A new marble, tile or wooden floor is often laid before the painting, carpentry and fit-out are finished, and every drip, dropped tool and dragged ladder after that is a repair. Floor protection felt, also sold as painter\'s fleece, protection fleece or floor guard, is the roll laid over the finished floor until handover. This guide is for contractors who buy it in bulk and for the suppliers and converters who sell it on.',
    sections: [
      {
        h: 'Where floor protection felt is used',
        list: [
          'Over new marble, granite, tile and wooden floors during painting and POP work',
          'Under carpentry, tile cutting and fit-out work in flats, offices and showrooms',
          'On stairs, lift lobbies and corridors that carry workers and material every day',
          'While moving furniture, appliances and stock into a finished building',
          'Over floors in occupied buildings during repair and renovation',
        ],
        p: [
          'In each case the felt is a temporary layer: it is laid at the start of the work and lifted at the end. The job decides how heavy it needs to be and whether it needs a backing.',
        ],
      },
      {
        h: 'Plain felt or felt with a backing',
        table: {
          head: ['', 'Plain needle punched felt', 'Felt with a film or anti-slip backing'],
          rows: [
            ['What it is', 'Felt only, fibres on both faces', 'Felt laminated or coated on one side'],
            ['Spills', 'The fibre face catches drips; a large spill can soak through', 'The backing stops liquid reaching the floor'],
            ['Staying in place', 'Held with tape at joints and edges', 'The backing helps it grip the floor'],
            ['Converting', 'Cut, slit and rewound easily', 'An extra lamination or coating step'],
            ['Suits best', 'Dust, dry work, light foot traffic', 'Painting, plastering and wet work'],
          ],
        },
        p: [
          'Many suppliers sell both. The felt is the same base material; the backing is added by lamination or coating afterwards.',
        ],
      },
      {
        h: 'What to specify: GSM, thickness, fibre and colour',
        list: [
          'GSM and thickness: a lighter felt for dust and light traffic, a heavier one where tools drop and trolleys roll',
          'Fibre: PP (virgin or recycled), polyester or a blend; recycled PP is often chosen for a temporary layer',
          'Colour: grey and other darker shades hide dirt; a light felt shows exactly where paint landed',
          'Roll width and length: what one worker can lay and tape, and what fits your rewinding line',
        ],
        p: [
          'There is no single right GSM. Compare two or three weights on your own site work before fixing one for bulk, and confirm the thickness you need against a sample.',
        ],
      },
      {
        h: 'Check it on the real floor first',
        p: [
          'Floors differ. Polished stone, fresh grout and some wooden finishes can mark under a damp layer or under tape. Before a bulk order, lay a sample on the actual floor for a few days of normal work, lift it, and check the surface, the tape line and any colour transfer. If something is wrong, the GSM, fibre or colour can change before production, because the felt is made to order.',
        ],
      },
      {
        h: 'What we supply, and what we do not',
        p: [
          'Kiran Nonwovens exports material made at the plant of its manufacturing partner, Miracle Nonwoven Industries, in Phagi, Jaipur. We supply needle punched felt in rolls, from 100 to 1200 GSM, produced at 5.0–5.2 m width and slit narrower for your line, with a 50 m standard roll length and colour made to order. We do not supply tapes, corrugated plastic sheets or hardboard, and we do not sell small retail packs; contractors, distributors and converters cut and pack our felt for site use. If you need a film or anti-slip backing, say so in the enquiry and we will tell you what can be done for your order.',
        ],
      },
      {
        h: 'What to send with your enquiry',
        list: [
          'The work: painting, fit-out, moving, renovation, and the floor finish it protects',
          'Plain felt, or felt with a backing',
          'GSM or thickness if you know them, otherwise a sample of what you use today',
          'Fibre and colour, roll width and length, and the quantity',
          'Whether you resell or convert it, and the delivery location',
        ],
        p: [
          'Send it through the [enquiry form](/contact#enquiry). Samples are free, to any location. The [quote checklist](/guides/how-to-request-a-nonwoven-felt-quote) covers the general details, and the [packaging and protective felt guide](/guides/packaging-protective-felt-india) covers felt that protects products in transit rather than floors on site.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is floor protection felt?',
        a: 'A needle punched felt laid over a finished floor during painting, carpentry, fit-out and moving, so drips, dust and dropped tools do not damage it. It is also sold as painter\'s fleece, protection fleece or floor guard.',
      },
      {
        q: 'Is painter\'s fleece the same as floor protection felt?',
        a: 'Usually, yes. Painter\'s fleece is the name common in Europe for the same kind of product: a felt, often with a film or anti-slip backing on one side, laid over floors while painters work.',
      },
      {
        q: 'Does floor protection felt need a backing?',
        a: 'For dry work and light traffic, plain felt taped at the joints is often enough. For painting, plastering and other wet work, a film backing stops liquid soaking through to the floor.',
      },
      {
        q: 'What GSM should floor protection felt be?',
        a: 'It depends on the work: lighter for dust and foot traffic, heavier where tools drop and trolleys roll. Compare a few weights on your own site and confirm against a sample. We supply from 100 to 1200 GSM.',
      },
      {
        q: 'Do you supply floor protection felt in small rolls?',
        a: 'We supply felt in rolls for contractors, distributors and converters, slit to the width you need. We do not sell retail packs.',
      },
    ],
    relatedProducts: [
      'industrial/packaging-protective-felt',
      'industrial/customised-nonwoven-solutions',
    ],
    relatedGuides: ['packaging-protective-felt-india', 'felt-thickness-vs-gsm', 'how-to-test-a-nonwoven-felt-sample'],
  },
  {
    slug: 'pp-felt-filter-bag-polypropylene',
    title: 'PP felt for filter bags: where polypropylene needle felt works, and where it does not',
    seoTitle: 'PP Felt for Filter Bags: Polypropylene Guide',
    description:
      'Polypropylene (PP) needle felt for liquid and dust filter bags: where it works, its temperature and chemical limits, PP vs polyester, and what to tell a supplier.',
    readMins: 5,
    published: '2026-12-22',
    intro:
      'PP felt, also called polypropylene needle felt, is one of the two most common filter felts, with polyester. It is light, takes up almost no water and stands up to many acids and alkalis, so it is widely used in liquid filter bags and in dust collectors that handle cool, damp or chemical-laden air. Its weak point is heat. This guide sets out where PP felt fits, where it does not, and what to settle with your supplier before an order.',
    sections: [
      {
        h: 'PP felt vs polyester felt for filtration',
        table: {
          head: ['', 'PP (polypropylene) felt', 'Polyester felt'],
          rows: [
            ['Heat', 'Up to roughly 90 °C', 'Up to roughly 130–150 °C'],
            ['Water', 'Absorbs almost none', 'Absorbs little; weakens in hot, wet conditions'],
            ['Acids and alkalis', 'Resists most', 'Resists acids fairly well; weak in strong alkali'],
            ['Weight', 'Lightest common fibre; floats on water', 'Heavier for the same volume'],
            ['Typical use', 'Liquid filter bags; cool, damp or chemical dust', 'General industrial dust collection'],
          ],
        },
        p: [
          'The temperature figures are general industry reference points, not a product specification. They fall when the gas or liquid carries moisture, acid or oxidising chemicals, so confirm the limit for your own system with the equipment maker.',
        ],
      },
      {
        h: 'Where PP felt is a good choice',
        list: [
          'Liquid filter bags for water, chemicals, paints, inks, oils and process liquids at moderate temperature',
          'Dust collectors on cool, damp air, where polyester would take up moisture',
          'Dust or fume with acid or alkali in it, at low temperature',
          'Wet scrubber and effluent filtration, where the media sits in water',
        ],
      },
      {
        h: 'Where PP felt is the wrong choice',
        list: [
          'Hot gas: above roughly 90 °C it softens, and above that range polyester or a high-temperature fibre is needed',
          'Strong oxidising chemicals and some solvents, which can attack polypropylene; check a chemical compatibility chart for your liquid',
          'Sparks or hot particles, which can melt holes in the felt',
        ],
      },
      {
        h: 'How the felt is set up for filtration',
        p: [
          'Filter felt is needle punched to an even, dense structure so the particles are caught in the depth of the felt. The surface that faces the dirty side is often singed or calendered (pressed smooth with heat) so the dust cake releases more easily and loose fibres do not shed into the filtered liquid. Weight, thickness and air permeability are set to the job. For liquid bags, the bag maker rates each grade by the particle size it holds back; that rating comes from their own tests on the finished bag, so confirm it against a sample rather than from the felt weight alone.',
        ],
      },
      {
        h: 'What to tell your supplier',
        list: [
          'Liquid or air, and what is in it',
          'Normal and peak temperature',
          'Any acid, alkali, solvent or oxidising chemical, and its strength',
          'The particle size you need to hold back, or the grade you use now',
          'Weight in GSM, roll width and finish, if you already have a spec',
          'Roll stock for your own bag making, or finished bags',
        ],
      },
      {
        h: 'What we supply',
        p: [
          'We supply needle punched filter felt in PP and polyester as roll stock, from 100 to 1200 GSM, in 5.0–5.2 m wide rolls of 50 m. We do not stitch finished filter bags, and we do not supply high-temperature fibres such as aramid, PPS or PTFE. Samples are free to any location, so your bag maker can test the felt before you order. For hot gas and plant-by-plant choices, see the [dust collector filter bag felt guide](/guides/dust-collector-filter-bag-felt) and the [bag filter felt guide for cement, steel and power](/guides/bag-filter-felt-cement-steel-power-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is PP felt used for?',
        a: 'Mostly filtration: liquid filter bags and dust collectors on cool, damp or chemical-laden air. It is also used where a light felt that does not take up water is wanted.',
      },
      {
        q: 'What temperature can PP filter felt take?',
        a: 'Up to roughly 90 °C as a general reference, lower with moisture or aggressive chemicals. Above that, polyester or a high-temperature fibre is used.',
      },
      {
        q: 'Is PP or polyester better for filter bags?',
        a: 'PP for liquids and for cool, wet or chemical dust; polyester for general dust collection up to roughly 130–150 °C. The temperature and chemistry of your stream decide.',
      },
      {
        q: 'Do you supply finished filter bags?',
        a: 'No. We supply PP and polyester filter felt as roll stock to bag makers.',
      },
      {
        q: 'Do you send samples?',
        a: 'Yes, free, to any location. How long a sample takes to reach you depends on where you are.',
      },
    ],
    relatedProducts: [
      'industrial/customised-nonwoven-solutions',
    ],
    relatedGuides: [
      'dust-collector-filter-bag-felt',
      'bag-filter-felt-cement-steel-power-india',
      'polyester-vs-polypropylene-nonwoven',
    ],
  },
  {
    slug: 'non-woven-felt-meaning-and-uses',
    title: 'Non woven felt: what it means, how it is made, and where it is used',
    seoTitle: 'Non Woven Felt: Meaning and Uses',
    description:
      'What non woven felt means, how it differs from woven cloth, how needle punched and thermal bonded felt are made, and the everyday and industrial uses of each.',
    readMins: 5,
    published: '2026-12-22',
    intro:
      'Non woven felt is a fabric made straight from fibres, without spinning them into yarn and without weaving or knitting. The fibres are laid into a web and then locked together, by needles, by heat or by a binder. The result is a flat, even sheet that can be thin and firm or thick and soft, and that does not unravel when it is cut. This page explains the word, how the felt is made, and where it is used, with links to our more detailed guides for each use.',
    sections: [
      {
        h: 'Non woven vs woven: the basic difference',
        table: {
          head: ['', 'Woven fabric', 'Non woven felt'],
          rows: [
            ['Starting point', 'Fibre is spun into yarn first', 'Fibre goes straight into a web'],
            ['How it holds together', 'Yarns cross over and under each other', 'Fibres are tangled or bonded to each other'],
            ['Cut edge', 'Frays unless hemmed', 'Does not unravel'],
            ['Structure', 'A grid of yarns, with a grain', 'A random mat of fibres'],
            ['Thickness range', 'Mostly thin', 'From thin sheets to thick, soft pads'],
          ],
        },
        p: [
          '"Felt" originally meant wool pressed together with heat and moisture. Today most felt in industry is non woven felt made from synthetic fibres such as polyester and polypropylene, and the two words are often used together.',
        ],
      },
      {
        h: 'How non woven felt is made',
        p: [
          'Before any of these, the fibre is opened and blended, then carded or air-laid into a thin web, and layers of web are built up to the weight needed, measured in GSM (grams per square metre). Bonding is the last step that turns this loose web into felt.',
        ],
        list: [
          'Needle punching: thousands of barbed needles push through the web and tangle the fibres together. This gives a strong, dense felt and is the most common way to make industrial felt and geotextile.',
          'Thermal bonding: a share of low-melt fibre is mixed in, and heat softens it so it glues the other fibres where they touch. This gives a lighter, springy felt.',
          'Other methods, such as water jets or chemical binders, are used for other kinds of nonwoven.',
        ],
      },
      {
        h: 'What decides how a felt behaves',
        list: [
          'Fibre: polyester, PP, viscose or a blend, chosen for heat, moisture and chemicals',
          'Weight (GSM): how much fibre is in each square metre',
          'Thickness and density: the same weight can be made thin and firm or thick and soft',
          'Bonding: needle punched, thermal bonded, or both',
          'Finish: plain, calendered smooth, heat set or coloured',
        ],
        p: [
          'Our guides on [GSM](/guides/gsm-in-nonwoven-fabric), [thickness vs GSM](/guides/felt-thickness-vs-gsm) and [polyester vs PP](/guides/polyester-vs-polypropylene-nonwoven) go into each of these.',
        ],
      },
      {
        h: 'Where non woven felt is used',
        list: [
          'Roads, drains and walls, as [nonwoven geotextile](/guides/nonwoven-geotextile-guide) that separates soil and stone and lets water through',
          'Cars, as boot liners, parcel shelves and [sound and heat insulation felt](/guides/automotive-nvh-felt-guide)',
          'Floors, as [carpet backing and underlay](/guides/carpet-backing-and-underlay-felt) and [exhibition carpet](/guides/exhibition-carpet-needle-punched-nonwoven-india)',
          'Factories, as [dust collector filter bag felt](/guides/dust-collector-filter-bag-felt)',
          'Shoes and clothes, as [linings, interlinings and shoulder pads](/guides/nonwoven-fabric-for-footwear-and-apparel)',
          'Bags and packing, as [luggage support felt](/guides/luggage-bag-support-felt-india) and [protective packaging felt](/guides/packaging-protective-felt-india)',
          'Medical padding, such as [orthopaedic cast padding](/guides/orthopaedic-cast-padding-nonwoven-india)',
          'Gardening, as [felt grow bag fabric](/guides/felt-grow-bag-fabric-nonwoven-india)',
        ],
      },
      {
        h: 'Strengths and limits',
        p: [
          'Non woven felt is quick to make in wide rolls, cuts cleanly without fraying, and can be built to a wide range of weights and thicknesses. It filters, cushions, insulates and separates well because of its open, random structure.',
          'It is generally less strong along its length than a woven fabric of the same weight, so where a job needs high tensile strength, such as reinforcing soil, a woven fabric or a geogrid is used instead. A felt surface can also fuzz or pill with heavy rubbing unless it is finished for that.',
        ],
      },
      {
        h: 'What we supply',
        p: [
          'We supply needle punched and thermal bonded non woven felt and geotextile in polyester, PP, viscose and custom blends, from 100 to 1200 GSM, in 5.0–5.2 m wide rolls of 50 m. We do not supply spunbond, spunlace, meltblown or woven fabric. Samples are free to any location.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the meaning of non woven felt?',
        a: 'A fabric made directly from fibres that are tangled or bonded together, without spinning yarn or weaving. It is cut and used like cloth but has no yarns and does not fray.',
      },
      {
        q: 'What is non woven felt made of?',
        a: 'Most industrial felt is made of polyester or polypropylene fibre, sometimes with viscose or a blend. Wool felt also exists but is a separate product.',
      },
      {
        q: 'Is non woven felt the same as non woven fabric?',
        a: 'Felt is one kind of nonwoven. The word usually means a thicker, needle punched or thermal bonded material. Thin nonwovens such as spunbond carry bags are nonwoven fabric but are not usually called felt.',
      },
      {
        q: 'Is non woven felt washable?',
        a: 'Polyester and PP felt are not damaged by water, but washing can change the feel and thickness of a felt. Whether a product can be washed depends on its finish; test a piece first.',
      },
      {
        q: 'Do you send samples?',
        a: 'Yes, free, to any location. How long a sample takes to reach you depends on where you are.',
      },
    ],
    relatedProducts: [
      'industrial/multi-colour-needle-punched-felt',
      'automotive/automotive-needle-punched-felt',
      'industrial/customised-nonwoven-solutions',
    ],
    relatedGuides: ['felt-grow-bag-fabric-nonwoven-india', 
      'needle-punched-vs-thermal-bonded-nonwoven',
      'gsm-in-nonwoven-fabric',
      'polyester-felt-vs-wool-felt',
    ],
  },
  {
    slug: 'polyester-felt-vs-wool-felt',
    title: 'Polyester felt vs wool felt: how the two compare, and where each one is used',
    seoTitle: 'Polyester Felt vs Wool Felt Compared',
    description:
      'Polyester felt vs wool felt: how they compare on moisture, heat, fire, moths and consistency, where each one is used, and what to ask for in a polyester felt roll.',
    readMins: 5,
    published: '2026-12-21',
    intro:
      'Felt was first made from wool, and many buyers still picture wool when they hear the word. Most industrial felt today is made from synthetic fibres, and polyester is the most common of them. The two look alike on a roll and can be made to the same weight, but they behave differently with water, heat, fire and insects. This guide compares them so you can pick the fibre for your job, and explains what to specify when you order polyester felt.',
    sections: [
      {
        h: 'Side by side',
        table: {
          head: ['', 'Polyester felt', 'Wool felt'],
          rows: [
            ['Fibre', 'Synthetic (PET)', 'Natural animal fibre'],
            ['How it is made', 'Usually needle punched, sometimes thermal bonded', 'Pressed with heat, moisture and pressure, or needle punched'],
            ['Moisture', 'Absorbs little water and dries quickly', 'Takes up a lot of moisture and stays warm when damp'],
            ['Heat', 'Softens and melts at high temperature', 'Does not melt; scorches and chars'],
            ['Fire', 'Melts and can drip as it burns', 'Harder to ignite and tends to char'],
            ['Moths and beetles', 'Not attacked', 'Can be attacked in storage unless treated'],
            ['Batch to batch', 'Consistent fibre, so easier to repeat a spec', 'Varies with the wool grade'],
            ['Cost', 'Usually the lower-cost fibre', 'Usually costs more for the same weight'],
          ],
        },
        p: [
          'Neither fibre is better in every way. Polyester wins on consistency, moisture and insect resistance; wool wins where the felt must not melt, or where a natural fibre is asked for.',
        ],
      },
      {
        h: 'Where polyester felt is the usual choice',
        list: [
          'Automotive interiors: boot liners, parcel shelves, under-carpet and sound insulation felt',
          'Carpet backing and flooring underlay',
          'Footwear and garment padding, shoulder pads and linings',
          'Dust collector filter bags at cool to moderate temperatures',
          'Luggage and bag support, and protective packaging felt',
        ],
        p: [
          'In these uses the felt is bought by the roll, cut by machine and expected to behave the same from one order to the next. A synthetic fibre with a steady supply suits that better than a natural one.',
        ],
      },
      {
        h: 'Where wool felt is still chosen',
        list: [
          'Parts that sit against hot surfaces, where a melting fibre would stick or smear',
          'Polishing and buffing, and some seals and wicks, where wool’s feel and oil take-up are wanted',
          'Products sold on being a natural fibre',
        ],
        p: [
          'If your current part is wool felt and you want to try polyester, check the temperature the part sees first. Below that limit a polyester felt of the right density often does the job; near hot metal it may not.',
        ],
      },
      {
        h: 'Polyester felt roll or sheet: what to specify',
        list: [
          'Weight in GSM, and the tolerance you can accept',
          'Thickness, measured under a stated pressure, or the density you need',
          'Width and roll length, or the cut size',
          'Colour, if it shows in the finished product',
          'Finish: plain, calendered (pressed smooth) or heat set on one side',
          'The use, so the fibre fineness and needling can be set to it',
        ],
        p: [
          'GSM and thickness are not the same thing: two felts of equal weight can differ in thickness because of density. The [felt thickness vs GSM guide](/guides/felt-thickness-vs-gsm) explains how they relate, and you can check the weight of a sample yourself with the method in [felt ka GSM kaise nikale](/guides/felt-ka-gsm-kaise-nikale).',
        ],
      },
      {
        h: 'Fire and heat: check before you switch',
        p: [
          'Because polyester melts and wool chars, the change from one to the other matters most where there is heat or a fire rule. Vehicle interiors, buildings and public spaces often have their own fire tests. Test the polyester felt you plan to use against the rule that applies to your product; do not assume a result from the fibre name alone.',
        ],
      },
      {
        h: 'What we supply',
        p: [
          'We supply needle punched and thermal bonded felt in polyester, PP, viscose and custom blends, from 100 to 1200 GSM, in 5.0–5.2 m wide rolls of 50 m. We do not supply wool felt. Samples are free to any location, so you can compare a polyester felt against your current material before you decide.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is polyester felt as good as wool felt?',
        a: 'For most industrial uses it does the job at a lower cost and is more consistent from order to order. Wool is still the better choice where the felt touches hot surfaces or a natural fibre is required.',
      },
      {
        q: 'Does polyester felt absorb water?',
        a: 'Very little, and it dries quickly. Wool takes up much more moisture, which can be useful in clothing but is a drawback in many industrial parts.',
      },
      {
        q: 'Is polyester felt fire resistant?',
        a: 'Plain polyester felt melts and burns; it is not fire resistant by itself. Where a fire rule applies, test the actual felt against that rule.',
      },
      {
        q: 'Can I replace wool felt with polyester felt in my part?',
        a: 'Often, if the part stays below the temperature where polyester softens. Ask for a sample at the weight and thickness of your current felt and test it in the part.',
      },
      {
        q: 'Do you send samples?',
        a: 'Yes, free, to any location. How long a sample takes to reach you depends on where you are.',
      },
    ],
    relatedProducts: [
      'industrial/multi-colour-needle-punched-felt',
      'automotive/automotive-needle-punched-felt',
      'industrial/customised-nonwoven-solutions',
    ],
    relatedGuides: [
      'polyester-vs-polypropylene-nonwoven',
      'felt-thickness-vs-gsm',
      'needle-punched-felt-price-factors-india',
      'non-woven-felt-meaning-and-uses',
    ],
  },
  {
    slug: 'felt-ka-gsm-kaise-nikale',
    lang: 'hi',
    title: 'Felt ka GSM kaise nikale: scale aur ruler se do minute mein',
    seoTitle: 'Felt Ka GSM Kaise Nikale? Aasan Tarika',
    description:
      'Felt ya non woven fabric ka GSM kaise nikale: 10 x 10 cm ka tukda kaato, tolo, 100 se guna karo. Roll ke weight se GSM aur aam galtiyan, aasan Hinglish mein.',
    readMins: 5,
    published: '2026-12-16',
    intro:
      'GSM ka matlab hai grams per square metre, yaani ek square metre kapde ka weight gram mein. Felt, non woven fabric aur geotextile ka sauda aksar GSM par hi hota hai, isliye sample aane par sabse pehle GSM khud check karna chahiye. Iske liye lab ki zaroorat nahi: ek ruler, kainchi aur 0.1 gram tak padhne wala chhota scale kaafi hai. Is page par tarika, hisaab aur aam galtiyan hain.',
    sections: [
      {
        h: 'Seedha tarika: 10 x 10 cm ka tukda',
        list: [
          'Sample mein se 10 cm x 10 cm ka seedha, chaukor tukda kaato',
          'Use scale par tolo, gram mein',
          'Jitne gram aaye, use 100 se guna karo. Wahi GSM hai',
        ],
        p: [
          'Kyun 100 se guna? 10 cm x 10 cm = 0.01 square metre hai, yaani ek square metre ka sauvaan hissa. Is tukde ka weight 100 guna karo to poore square metre ka weight mil jaata hai.',
        ],
      },
      {
        h: 'Hisaab, udaharan ke saath',
        table: {
          head: ['Tukde ka size', 'Area', 'Weight', 'GSM'],
          rows: [
            ['10 cm x 10 cm', '0.01 m²', '1.5 g', '150 GSM'],
            ['10 cm x 10 cm', '0.01 m²', '2.0 g', '200 GSM'],
            ['10 cm x 10 cm', '0.01 m²', '3.0 g', '300 GSM'],
            ['20 cm x 20 cm', '0.04 m²', '12.0 g', '300 GSM'],
          ],
        },
        p: [
          'Formula: GSM = weight (gram) ÷ area (square metre). 20 cm x 20 cm ka tukda 0.04 m² hai, isliye uske weight ko 25 se guna karo. Bada tukda tolna aasaan hota hai aur galti kam hoti hai.',
        ],
      },
      {
        h: 'Sahi result ke liye',
        list: [
          'Scale aisa ho jo 0.1 gram tak padhe; kitchen scale aksar kaafi nahi hota',
          'Ek tukde par bharosa mat karo. Roll ki chaudai mein alag-alag jagah se 3 se 5 tukde kaato aur average lo',
          'Kinare se thoda andar se kaato, kyunki kinara baaki kapde jaisa nahi bhi ho sakta',
          'Tukda seedha aur sahi naap ka ho; tedha kata tukda galat GSM dega',
          'Sample sookha ho. Geela ya seela felt zyada tolega',
        ],
      },
      {
        h: 'Poore roll ke weight se GSM',
        p: [
          'Agar poora roll tola ja sakta hai: GSM = roll ka weight (kg) x 1000 ÷ (chaudai m x lambai m). Jaise 5.2 m chauda, 50 m lamba roll jiska kapda 52 kg ka hai: 52 x 1000 ÷ 260 = 200 GSM. Dhyan rahe, core aur packing ka weight pehle ghata do, warna GSM zyada aayega. Har GSM ke roll weight ke liye [roll size aur weight calculator](/guides/geotextile-roll-weight-and-coverage) dekho.',
        ],
      },
      {
        h: 'GSM aur motai (thickness) alag hain',
        p: [
          'Ek hi GSM ke do felt ki motai alag ho sakti hai, fibre aur needling ke hisaab se. Isliye order mein GSM aur thickness dono likhwao. Teeno ka rishta [felt thickness vs GSM](/guides/felt-thickness-vs-gsm) mein calculator ke saath samjhaya hai. English mein poora tarika [how to test a nonwoven felt sample](/guides/how-to-test-a-nonwoven-felt-sample) mein hai.',
        ],
      },
      {
        h: 'Tolerance pehle tay karo',
        p: [
          'Koi bhi felt har jagah ek jaisa nahi hota, isliye GSM thoda upar-neeche aana normal hai. Kitna upar-neeche chalega, yeh order se pehle likhit mein tay karo, aur approved sample ko sambhal kar rakho. Pehla roll aaye to usi tarike se tolo aur sample se milao.',
        ],
      },
      {
        h: 'Hum kya banate hain',
        p: [
          'Hum needle punched aur thermal bonded felt aur geotextile banate hain: polyester, PP aur viscose mein, 100 se 1200 GSM tak, 5.0 se 5.2 m chaude roll mein. Sample free hai, kisi bhi jagah. Apna GSM, fibre aur kaam [enquiry form](/contact#enquiry) se bhejo. Geotextile ke baare mein Hindi mein [geotextile kya hota hai](/guides/non-woven-geotextile-hindi) bhi padho.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Felt ka GSM kaise nikale?',
        a: '10 cm x 10 cm ka tukda kaato, 0.1 gram wale scale par tolo, aur weight ko 100 se guna karo. 2.0 gram aaye to 200 GSM. Alag jagah se kai tukde tolkar average lo.',
      },
      {
        q: 'GSM ka matlab kya hai?',
        a: 'Grams per square metre, yaani ek square metre kapde ka weight gram mein. 300 GSM ka matlab hai ek square metre ka weight 300 gram.',
      },
      {
        q: 'Roll ke weight se GSM kaise nikale?',
        a: 'Kapde ka weight (kg) x 1000 ko chaudai x lambai (metre) se bhaag do. Core aur packing ka weight pehle ghatao.',
      },
      {
        q: 'Kya zyada GSM matlab zyada mota felt?',
        a: 'Zaroori nahi. Ek hi GSM ke felt ki motai fibre aur needling se badal sakti hai. Isliye GSM aur thickness dono alag se dekho.',
      },
      {
        q: 'Kya sample free hai?',
        a: 'Haan, sample free hai, kisi bhi jagah. Pahunchne ka samay aapki jagah par nirbhar hai.',
      },
    ],
    relatedProducts: [
      'industrial/multi-colour-needle-punched-felt',
      'geotextile/pp-geotextile-fabric-for-civil-works',
    ],
    relatedGuides: [
      'gsm-in-nonwoven-fabric',
      'how-to-test-a-nonwoven-felt-sample',
      'non-woven-geotextile-hindi',
    ],
  },
  {
    slug: 'geotextile-vs-weed-barrier-fabric',
    title: 'Geotextile vs weed barrier fabric: what each one is made for, and which a garden or path needs',
    seoTitle: 'Geotextile vs Weed Barrier Fabric',
    description:
      'Non woven geotextile vs weed barrier (landscape fabric): one separates and drains under stone, the other blocks light in planting beds. Which one a job needs.',
    readMins: 5,
    published: '2026-12-18',
    intro:
      'Geotextile, weed mat, weed barrier, landscape fabric and weed membrane are often sold side by side and used as if they were the same thing. They overlap, but they are made for different jobs. A weed barrier is made to keep light off the soil so seeds under it do not grow. A nonwoven geotextile is made to keep two layers apart, usually soil and stone, while water passes through. This guide sets out the difference and helps you pick the right one for a path, a driveway, a planting bed or a drain.',
    sections: [
      {
        h: 'Side by side',
        table: {
          head: ['', 'Nonwoven geotextile', 'Weed barrier / landscape fabric'],
          rows: [
            ['Main job', 'Separation, filtration, drainage under soil or stone', 'Blocking light so weed seeds under it do not grow'],
            ['Where it goes', 'Buried: under gravel, stone, pavers, drains, fill', 'On the soil surface, usually under mulch or bark, with plants through cut holes'],
            ['Typical make', 'Needle punched felt of PP or polyester fibres', 'Often woven PP tape or a light spunbond sheet'],
            ['Feel', 'Thick and soft, like felt', 'Usually thin and light'],
            ['Water', 'Passes through and along the fabric', 'Passes through, so plants still get rain'],
            ['Sunlight', 'Normally covered, so it is not made to sit in the sun', 'Often sold as UV stabilised for a surface layer; check the grade'],
          ],
        },
        p: [
          'The short version: if the fabric will be buried under stone or fill, its job is separation and a nonwoven geotextile fits. If it will lie on the surface of a planting bed to stop weeds, a weed barrier is the usual choice.',
        ],
      },
      {
        h: 'Where a nonwoven geotextile is the better choice',
        list: [
          'Gravel paths and driveways: it keeps the gravel from sinking into the soil and the soil from coming up into the gravel',
          'Under the aggregate base of paver blocks, on fine or clay soil',
          'Around garden drains, French drains and soakaways, where it lets water in and keeps fine soil out',
          'Terrace gardens and green roofs, as the filter layer between the soil and the drainage layer',
          'Behind small garden retaining walls, so water drains without washing soil out',
        ],
        p: [
          'In each of these the fabric is under a layer that keeps the light off it anyway. Stopping weeds is a side effect at best; the reason to use it is that the layers stay apart and water keeps moving.',
        ],
      },
      {
        h: 'Where a weed barrier is the better choice',
        list: [
          'Planting beds and borders, under bark, mulch or decorative stone, with holes cut for each plant',
          'Nursery and polyhouse floors, where pots stand on the fabric',
          'Around young trees and hedges in the first years',
        ],
        p: [
          'Here the fabric sits on or near the surface, the main job is to keep light off, and it is meant to be lifted or replaced in time. A thick buried-type fabric adds cost without doing the light-blocking job better.',
        ],
      },
      {
        h: 'Can a nonwoven geotextile stop weeds?',
        p: [
          'Partly, and only from below. Covered with gravel or stone, the soil under it gets little light, and the fabric makes it harder for roots and shoots from the soil to come up. It does not stop weeds from seeds that land on top. Wind, birds and leaf litter leave seeds and fine dust in the gravel, and in time those grow whatever fabric is underneath.',
          'Two other limits apply to any fabric. Strong perennial weeds can find their way through overlaps, cut edges and holes, so overlaps need to be generous and pinned. And a fabric left open to the sun breaks down faster unless the grade is made for it, so keep a buried fabric covered and ask whether a surface fabric is UV stabilised.',
        ],
      },
      {
        h: 'Common mistakes',
        list: [
          'Laying weed mat under a driveway, where it is too light to keep the stone and soil apart under car loads',
          'Expecting any fabric to keep gravel weed free for years without raking or spot weeding',
          'Putting thick mulch on top of fabric: as it breaks down it becomes a seed bed above the fabric',
          'Leaving a buried-type fabric exposed at the edges of a path, where sunlight weakens it',
          'Small overlaps with no pins, which open up as the ground moves',
        ],
      },
      {
        h: 'What we supply',
        p: [
          'We supply needle punched nonwoven geotextile in PP and polyester, from 100 to 1200 GSM, in 5.0–5.2 m wide rolls of 50 m. We do not supply woven or spunbond weed mats. For paths, driveways, drains and terrace gardens, the [GSM weights guide](/guides/non-woven-geotextile-gsm-weights) helps pick a weight, and samples are free to any location so you can check the fabric before you order. For the grades we supply and how an order works, see our [geotextile fabric supplier page for India](/non-woven-geotextile-manufacturer-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is geotextile the same as landscape fabric?',
        a: 'No. Both let water through, but landscape fabric is made to block light on the surface of a bed, while a nonwoven geotextile is made to be buried and keep soil and stone apart.',
      },
      {
        q: 'Which fabric goes under a gravel driveway?',
        a: 'A nonwoven geotextile, laid on the prepared soil under the stone. It keeps the stone from pressing into the soil. Ask your contractor for the weight; firm ground needs less than soft or wet ground.',
      },
      {
        q: 'Will a geotextile under gravel stop all weeds?',
        a: 'No. It reduces weeds coming up from the soil, but seeds that land in the gravel from above will still grow. Plan on light weeding or raking.',
      },
      {
        q: 'Can I use a nonwoven geotextile in a planting bed?',
        a: 'It can be used, but a lighter weed barrier usually does that job at lower cost. A nonwoven is worth it where the bed also needs drainage or separation, such as over a drainage layer on a terrace.',
      },
      {
        q: 'Do you send samples?',
        a: 'Yes, free, to any location. How long a sample takes to reach you depends on where you are.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/drainage-soil-erosion-control-geotextile',
    ],
    relatedGuides: [
      'geotextile-under-paver-blocks-india',
      'geotextile-green-roof-terrace-garden-india',
      'non-woven-geotextile-gsm-weights',
    ],
  },
  {
    slug: 'geotextile-vs-geogrid',
    title: 'Geotextile vs geogrid: two different jobs, and when a project uses both',
    seoTitle: 'Geotextile vs Geogrid: Which One a Job Needs',
    description:
      'Geotextile vs geogrid explained: a nonwoven geotextile separates, filters and drains; a geogrid reinforces. When a job needs one, the other, or both together.',
    readMins: 6,
    published: '2026-12-16',
    intro:
      'Geotextile and geogrid are both called geosynthetics, are both laid under roads and walls, and are often named in the same tender. They do different jobs. A nonwoven geotextile is a fabric that separates layers, filters water and protects. A geogrid is an open grid that locks into stone and soil and reinforces them. Choosing one for the other’s job is a common and expensive mistake. This page sets out the difference and when a design uses both. We supply nonwoven geotextile only, not geogrid, so we say plainly where our fabric fits and where it does not.',
    sections: [
      {
        h: 'Side by side',
        table: {
          head: ['', 'Nonwoven geotextile', 'Geogrid'],
          rows: [
            ['What it looks like', 'A continuous felt-like fabric', 'An open grid of ribs with large openings'],
            ['Main job', 'Separation, filtration, drainage, protection', 'Reinforcement: carrying tension and confining stone or soil'],
            ['Water', 'Passes through the fabric and along it', 'Passes freely through the openings'],
            ['Fine soil', 'Held back by the fabric', 'Passes through the openings'],
            ['How it works', 'Keeps layers apart and filters the water between them', 'Stone locks into the openings and the ribs take the load'],
            ['Typical places', 'Under road stone on fine soil, drains, behind walls, under stone protection, cushion over membranes', 'Weak subgrades under roads and platforms, reinforced soil walls, steep reinforced slopes'],
          ],
        },
        p: [
          'The key line is fine soil. A geogrid’s openings are made to let stone lock in, so they also let fine soil through. A geogrid on its own does not stop a clay subgrade pumping up into the stone; a separator does.',
        ],
      },
      {
        h: 'When a geotextile is the right choice',
        list: [
          'The job is to keep stone and soil apart on firm to moderate ground',
          'Water has to leave the soil while the soil stays put, as around drains and behind walls',
          'A membrane, pipe or lining needs a cushion against stone',
          'Stone protection on a slope or bank needs a filter underneath',
        ],
        p: [
          'The guides on [roads](/guides/geotextile-for-road-construction), [drainage](/guides/geotextile-for-drainage-and-erosion-control) and [retaining walls](/guides/geotextile-retaining-wall-drainage-india) go into each of these.',
        ],
      },
      {
        h: 'When a geogrid is the right choice',
        list: [
          'The subgrade is too weak to carry the traffic, and the design needs the stone layer stiffened',
          'A wall or slope is built as reinforced soil, steeper than the soil could stand on its own',
          'The design calls for tension to be carried in the ground',
        ],
        p: [
          'A nonwoven geotextile does not do these jobs. It has little stiffness and stretches under load, which is why our other guides say plainly that it does not make soft ground strong.',
        ],
      },
      {
        h: 'When a project uses both',
        p: [
          'On a soft, fine-grained subgrade a design often uses both: a geotextile directly on the soil as a separator and filter, and a geogrid in or under the stone layer as reinforcement. Each does its own job, and neither replaces the other. Some products bond a geogrid to a nonwoven so they are laid in one pass. Whether a project needs one, the other or both is the engineer’s decision, and the drawing should say which goes where.',
        ],
      },
      {
        h: 'Common mistakes',
        list: [
          'Asking for a heavier geotextile to strengthen a weak subgrade, when the design calls for reinforcement',
          'Using a geogrid alone on clay, so fines pump up into the stone over time',
          'Treating woven geotextile, geogrid and nonwoven geotextile as one product; see [woven vs nonwoven geotextile](/guides/woven-vs-nonwoven-geotextile)',
          'Leaving the separator out of a design that has a geogrid, to save cost',
        ],
      },
      {
        h: 'What we supply, and what we do not',
        p: [
          'We supply needle punched and thermal bonded nonwoven geotextile in PP and polyester, 100 to 1200 GSM. We do not supply geogrid, geocell, woven geotextile or geomembrane. If your drawing needs a geogrid, you will buy it elsewhere; if it also needs a nonwoven separator or filter, that layer is what we supply. The [nonwoven geotextile guide](/guides/nonwoven-geotextile-guide) lists the other geosynthetics and what each does. If your project follows a standard or agency specification, confirm the current edition with your engineer. Send the GSM, area and site through the [enquiry form](/contact#enquiry). Samples are free, to any location. What we supply, and what we do not, is set out on the [non woven geotextile manufacturer page](/non-woven-geotextile-manufacturer-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the difference between geotextile and geogrid?',
        a: 'A nonwoven geotextile is a continuous fabric that separates, filters, drains and protects. A geogrid is an open grid that reinforces stone and soil by interlock. They do different jobs and often work together.',
      },
      {
        q: 'Can geotextile be used instead of geogrid?',
        a: 'Not for reinforcement. A nonwoven geotextile has little stiffness and does not strengthen weak ground. Where the design calls for reinforcement, a geogrid or another reinforcing product is needed.',
      },
      {
        q: 'Can geogrid be used instead of geotextile?',
        a: 'Not as a separator on fine soil. A geogrid’s openings let fine soil through, so it does not stop clay mixing into the stone. Where separation or filtration is needed, a geotextile does that job.',
      },
      {
        q: 'Should geotextile go under or over the geogrid?',
        a: 'Where both are used on soft soil, the geotextile usually goes directly on the subgrade as the separator, with the geogrid above it in or under the stone. The drawing sets the order.',
      },
      {
        q: 'Do you supply geogrid?',
        a: 'No. We supply needle punched and thermal bonded nonwoven geotextile only. If your design needs both, the nonwoven layer is what we supply.',
      },
      {
        q: 'Are samples free?',
        a: 'Yes, free, to any location. How long a sample takes to reach you depends on where you are.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/drainage-soil-erosion-control-geotextile',
    ],
    relatedGuides: [
      'woven-vs-nonwoven-geotextile',
      'geotextile-vs-geomembrane',
      'nonwoven-geotextile-guide',
    ],
  },
  {
    slug: 'geotextile-warehouse-floor-industrial-yard-india',
    title: 'Geotextile under warehouse floors, industrial yards and hardstands: where it goes and what to specify',
    seoTitle: 'Geotextile for Warehouse Floors and Yards',
    description:
      'Where nonwoven geotextile goes under warehouse floor slabs, container yards, truck parking and hardstands, what it does and does not do, and what to send a supplier.',
    readMins: 6,
    published: '2026-12-29',
    intro:
      'Warehouses, logistics parks, container yards and factory hardstands are large, flat areas built fast, often on filled or soft ground. When the subgrade and the stone base mix, the slab cracks, yard paving sinks in wheel tracks and joints open. A nonwoven geotextile is one of the layers used to stop the base and the soil mixing. This guide is for EPC contractors, developers and procurement teams pricing the ground works under a slab or a yard.',
    sections: [
      {
        h: 'Where geotextile goes in an industrial build-up',
        table: {
          head: ['Area', 'Where the geotextile sits', 'What it does there'],
          rows: [
            ['Warehouse floor slab', 'On the compacted subgrade, under the granular sub-base (GSB)', 'Keeps the sub-base out of the soil, so the slab keeps its support'],
            ['Container and storage yards', 'On the subgrade, under the base of the paving', 'Separation under heavy, repeated wheel and stacking loads'],
            ['Truck parking and docking aprons', 'Under the base of the apron', 'Stops wheel tracks forming as soil pumps into the stone'],
            ['Internal roads in the park', 'On the subgrade, under the road base', 'The same job as under any road on weak ground'],
            ['Perimeter and yard drains', 'Around the trench or pipe', 'Filters water in while holding soil back, so the drain does not silt up'],
          ],
        },
        p: [
          'The fabric is laid under the base, not under the slab itself. The membrane laid directly under a concrete floor slab is a separate item, usually a polythene sheet, and the drawing should show both if both are used.',
        ],
      },
      {
        h: 'What it does, and what it does not do',
        p: [
          'Under load, and above all when the ground is wet, soft soil works up into the open spaces of a stone base and the stone presses down into the soil. The base gets thinner and loses support. A nonwoven geotextile between the two keeps them apart and lets water pass, so the base stays the thickness it was built.',
          'It does not make weak ground strong. Where the design needs the base stiffened or the ground improved, it uses geogrid, geocell, a thicker base or soil treatment, often with a nonwoven separator underneath. That is the engineer’s decision; the [geotextile vs geogrid guide](/guides/geotextile-vs-geogrid) explains the difference.',
        ],
      },
      {
        h: 'Why these sites are different from a road',
        list: [
          'Area: a single warehouse floor or yard can run to tens of thousands of square metres, so roll width and overlap layout decide how much fabric is wasted',
          'Loads: rack legs, forklifts, reach stackers and parked trailers put concentrated loads on the floor or paving',
          'Programme: ground works are often done in large pours and fast sequences, so fabric has to be on site and laid ahead of the sub-base',
          'Ground: logistics parks are often built on filled or low-lying land, where the fill and the soil under it need checking',
        ],
      },
      {
        h: 'Choosing the grade',
        p: [
          'The designer sets the weight and test values from the subgrade, the aggregate placed on the fabric and the plant that runs over it during construction. Angular stone and heavy compaction push the grade up even for plain separation. The [100 to 400 GSM comparison](/guides/non-woven-geotextile-gsm-weights) shows how weight relates to the usual jobs, and the [geotextile test methods guide](/guides/geotextile-test-methods-explained) explains the values a specification lists. Confirm the grade against a sample before bulk.',
        ],
      },
      {
        h: 'Laying it ahead of the sub-base',
        list: [
          'Trim and compact the subgrade to level, and remove sharp stones and debris',
          'Roll the fabric out flat and loose, with the overlap the specification sets, and plan the roll direction so the sub-base is pushed over the overlaps, not against them',
          'Tip and spread the sub-base from material already placed, so plant does not run on bare fabric',
          'Cover laid fabric the same day where the programme allows, and keep rolls wrapped until use, as polypropylene weakens under long sunlight',
        ],
        p: [
          'The general site steps are in [how to install nonwoven geotextile](/guides/how-to-install-nonwoven-geotextile).',
        ],
      },
      {
        h: 'What we supply, and what we do not',
        p: [
          'Our separator fabric is needle punched nonwoven geotextile in polyester or PP (virgin or recycled), anywhere from 100 to 1200 GSM. It is made at the Phagi, Jaipur plant of our manufacturing partner, Miracle Nonwoven Industries, and exported by Kiran Nonwovens. On a floor or yard measured in thousands of square metres, the 5.0–5.2 m roll width cuts the number of overlaps; the standard roll is 50 m, and rolls can be slit narrower for edges and bays.',
          'We do not supply geogrid, geocell, woven geotextile, the polythene sheet laid under a slab, or drainage composites, and we do not install. If your design calls for one of those, the nonwoven separator layer is the part we supply. Range and ordering are on the [non woven geotextile manufacturer page](/non-woven-geotextile-manufacturer-india).',
        ],
      },
      {
        h: 'What to send with your enquiry',
        list: [
          'Which parts of the park need fabric: floor slab, yard, docking apron, internal roads or drains',
          'A copy of the separation or geotextile clause, so the grade is quoted against it',
          'Square metres per grade, with any preference on roll width for the bay layout',
          'Site location and the week the sub-base work starts',
        ],
        p: [
          'Send it through the [enquiry form](/contact#enquiry). Samples are free, to any location. The [roll weight and coverage guide](/guides/geotextile-roll-weight-and-coverage) helps turn an area into a roll count. If the project follows a standard or agency specification, confirm the current edition with your engineer.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is geotextile used under a warehouse floor slab?',
        a: 'Often, yes, on the compacted subgrade under the granular sub-base, where it keeps the sub-base and the soil apart. It is not laid directly under the concrete; the sheet there is usually polythene.',
      },
      {
        q: 'Does geotextile stop a warehouse floor cracking?',
        a: 'It helps keep the base under the slab from losing thickness into soft soil. It does not strengthen weak ground or replace slab design, joints or reinforcement. Where the ground needs improving, the design uses other products as well.',
      },
      {
        q: 'What GSM geotextile is used under an industrial yard?',
        a: 'The specification and the ground decide it, from the subgrade, the base stone and the construction plant. Confirm the grade and its test values against a sample. We supply from 100 to 1200 GSM.',
      },
      {
        q: 'Do you supply geocell or geogrid for yards?',
        a: 'No. We supply needle punched and thermal bonded nonwoven geotextile only. If your design uses geocell or geogrid with a nonwoven separator under it, the separator is what we supply.',
      },
      {
        q: 'What roll width suits a large warehouse floor?',
        a: 'The widest your crew can handle, so there are fewer overlaps. Our rolls come off the line 5.0–5.2 m wide, and narrower slit rolls can be made for edges, bays and drains.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/drainage-soil-erosion-control-geotextile',
    ],
    relatedGuides: ['geotextile-under-paver-blocks-india', 'geotextile-embankment-soft-soil-india', 'geotextile-vs-geogrid'],
  },
  {
    slug: 'geotextile-airport-runway-taxiway-apron-india',
    title: 'Geotextile for airport runways, taxiways and aprons: where it goes and what to specify',
    seoTitle: 'Geotextile for Airport Runways and Aprons',
    description:
      'Where nonwoven geotextile is used on airport runways, taxiways, aprons and runway strips, why airside work is different, and what to send a supplier with the spec.',
    readMins: 6,
    published: '2026-12-25',
    intro:
      'Airport pavements carry heavy, repeated wheel loads and have to drain fast, and the work is often done in short night or weekend windows on a live airfield. Nonwoven geotextile does the same jobs here as under a road, separation and filtration, but the specification, the site rules and the cost of a failure are different. This guide is for contractors, consultants and procurement teams pricing airside civil works.',
    sections: [
      {
        h: 'Where geotextile goes on an airfield',
        table: {
          head: ['Location', 'What the geotextile does', 'Worth knowing'],
          rows: [
            ['Under runway and taxiway pavement layers', 'Separation: keeps the granular base out of the subgrade', 'The pavement design sets the grade; the fabric does not add structural strength'],
            ['Aprons, stands and hardstands', 'Separation under the base, filtration where water drains through', 'Large flat areas, so roll width and overlap layout matter'],
            ['Edge drains and runway strip drainage', 'Wraps the trench or pipe so fines do not silt it up', 'Matched to the soil so it keeps passing water'],
            ['Culvert outlets, channels and slopes', 'Filter under stone, riprap or gabions', 'Stops soil washing out from under the stone'],
            ['Perimeter and service roads', 'Separation under the road base', 'Same logic as any road on weak ground'],
          ],
        },
        p: [
          'Reinforcement, where the design calls for it, comes from geogrid or high-strength woven fabric, not from a nonwoven. The [geotextile vs geogrid guide](/guides/geotextile-vs-geogrid) explains the difference.',
        ],
      },
      {
        h: 'Why airside work is different',
        list: [
          'Loads: aircraft wheel loads are concentrated and repeated, so the designer works from the pavement design, not a rule of thumb',
          'Drainage: water left in the base weakens it, so drains, strips and their filters get close attention',
          'Short work windows: wide rolls mean fewer joints to lay and overlap in a closure',
          'Loose material near operating areas: offcuts, packing and uncovered fabric must not be left where they can be blown or picked up; cover laid fabric promptly and clear waste the same shift',
        ],
        p: [
          'The airport operator and the project specification set the site rules. Follow them over any general advice here.',
        ],
      },
      {
        h: 'Choosing the grade',
        p: [
          'The designer sets the weight, strength and opening size from the subgrade, the aggregate placed on the fabric, and the drainage it has to pass. Heavier, angular stone and heavy plant during construction push the grade up even for plain separation. The [100 to 400 GSM comparison](/guides/non-woven-geotextile-gsm-weights) shows how weight relates to the usual jobs, and the [geotextile test methods guide](/guides/geotextile-test-methods-explained) explains the values a tender lists.',
          'Asphalt overlay interlayers, often called paving fabrics, are a separate specification and are not covered by this page.',
        ],
      },
      {
        h: 'Specifications and test values',
        p: [
          'Airport works follow the specification issued for the project, which names the tests and minimum values for the geotextile. Confirm the current edition of any standard it refers to with your engineer. Test values on a project come from an independent laboratory, not from us, so send the specification with the enquiry and we will say whether the material we supply suits it, then confirm the values against a sample before bulk.',
        ],
      },
      {
        h: 'Laying it within a closure',
        list: [
          'Plan the roll layout and overlap direction before the closure starts, so crews are not cutting and re-laying',
          'Lay flat and loose on a prepared subgrade, with the overlap the specification sets',
          'Hold edges down against wind and jet blast at the working face, as the site rules require',
          'Place the base course over it in the same shift where the programme allows',
        ],
        p: [
          'The [installation guide](/guides/how-to-install-nonwoven-geotextile) covers the general site steps.',
        ],
      },
      {
        h: 'What we supply, and what we do not',
        p: [
          'Kiran Nonwovens exports material made at the plant of its manufacturing partner, Miracle Nonwoven Industries, in Phagi, Jaipur. We supply needle punched nonwoven geotextile in PP (virgin or recycled) and polyester, from 100 to 1200 GSM, in rolls 5.0–5.2 m wide and 50 m long as standard, slit narrower if the layout needs it. We do not supply geogrid, woven geotextile, geomembrane or drainage composites, and we do not install. Range and ordering are on the [non woven geotextile manufacturer page](/non-woven-geotextile-manufacturer-india).',
        ],
      },
      {
        h: 'What to send with your enquiry',
        list: [
          'The project and the areas: runway, taxiway, apron, strip drainage, service roads',
          'The geotextile clause of the specification, with the tests and values it lists',
          'Area in square metres for each grade, and roll width preferred',
          'Delivery location and the dates of the closures the material is needed for',
        ],
        p: [
          'Send it through the [enquiry form](/contact#enquiry). Samples are free, to any location. The [roll weight and coverage guide](/guides/geotextile-roll-weight-and-coverage) helps turn an area into a roll count.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is geotextile used in airport runway construction?',
        a: 'Yes. Nonwoven geotextile is used under runway, taxiway and apron pavement layers to keep the base separate from the subgrade, and in edge drains and under stone to filter water while holding soil back.',
      },
      {
        q: 'Does geotextile strengthen a runway pavement?',
        a: 'A nonwoven geotextile separates and filters; it does not add structural strength. Where the design needs reinforcement, it uses geogrid or high-strength woven fabric.',
      },
      {
        q: 'What GSM geotextile is used under an airport pavement?',
        a: 'The project specification and the pavement design decide it, from the subgrade, the aggregate and the construction loads. Confirm the grade and its test values against a sample. We supply from 100 to 1200 GSM.',
      },
      {
        q: 'Do you supply paving fabric for asphalt overlays on runways?',
        a: 'This guide covers geotextile under pavement layers and in drainage. Asphalt overlay interlayers are a separate specification; send it with your enquiry and we will tell you whether our material suits it.',
      },
      {
        q: 'Can you supply wide rolls for apron work?',
        a: 'Yes. Rolls are produced 5.0–5.2 m wide, 50 m long as standard, and can be slit narrower to suit the layout.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/drainage-soil-erosion-control-geotextile',
    ],
    relatedGuides: ['geotextile-for-road-construction', 'geotextile-gsm-for-road-construction-india', 'how-to-install-nonwoven-geotextile'],
  },
  {
    slug: 'does-water-pass-through-geotextile',
    title: 'Does water pass through geotextile? Through it, along it, and when it stops',
    seoTitle: 'Does Water Pass Through Geotextile Fabric?',
    description:
      'Yes: nonwoven geotextile lets water through its thickness and along its plane. What changes the flow, why it can clog, and how flow is tested before a project.',
    readMins: 6,
    published: '2026-12-25',
    intro:
      'Engineers, contractors and site supervisors ask this before they specify a geotextile for a drain, a wall or a paved area. The short answer is yes: a needle punched nonwoven geotextile is permeable by design, and it is not a waterproofing layer. The useful answer is which way the water goes, what slows it down, and what to check so the fabric keeps passing water for the life of the job.',
    sections: [
      {
        h: 'Two directions water can take',
        table: {
          head: ['', 'Through the fabric', 'Along the fabric'],
          rows: [
            ['What happens', 'Water crosses the thickness, from soil on one side to stone or a drain on the other', 'Water enters the fabric and travels inside it, in its own plane'],
            ['The job it does', 'Filtration: water leaves, soil stays behind', 'Drainage: the fabric itself carries water to an outlet'],
            ['Typical places', 'Drain wraps, under riprap and gabions, under paver bedding', 'Behind walls, under covers and in thin drainage layers'],
            ['Test term you will see', 'Water flow rate or permittivity', 'Transmissivity, at a stated load'],
          ],
        },
        p: [
          'Most jobs use the first direction. A thick needle punched nonwoven can also carry some water along its plane, but a large flow needs a proper drainage layer or a drainage composite, not a heavier felt.',
        ],
      },
      {
        h: 'What changes how much water gets through',
        list: [
          'Weight and thickness: a heavier, thicker nonwoven has more room inside it to carry water along its plane; flow straight through is often lower in a denser fabric',
          'Load: once the fabric is buried and pressed under fill or stone, it is thinner, and flow along it falls',
          'Fibre and needling: how tightly the web is needled sets how open the structure is',
          'The soil against it: fine silt and clay pass water more slowly than the fabric does, so the soil often controls the flow, not the geotextile',
        ],
        p: [
          'This is why a grade is chosen for the soil and the job, not by weight alone. The [100 to 400 GSM comparison](/guides/non-woven-geotextile-gsm-weights) sets out how weight relates to the usual jobs.',
        ],
      },
      {
        h: 'When water stops passing well',
        list: [
          'Clogging: fine soil particles lodge inside the fabric and narrow the paths water takes',
          'Blinding: a thin skin of fines builds up on the face of the fabric and seals it',
          'Sealing on site: cement slurry, grout, bitumen or paint reaches the fabric before it is covered',
          'A poor match: the openings in the fabric are too small for the soil, or too large, so soil washes through and then blocks the drain beyond it',
        ],
        p: [
          'The designer prevents most of this by matching the opening size of the geotextile to the soil being filtered, and the site prevents the rest by keeping the fabric clean until it is covered. The [drainage and erosion control guide](/guides/geotextile-for-drainage-and-erosion-control) covers drain wraps in more detail.',
        ],
      },
      {
        h: 'Nonwoven, woven, and a waterproof layer',
        p: [
          'A needle punched nonwoven passes water freely across its thickness and some along it. A woven geotextile made from flat tapes passes much less, which is one reason nonwovens are the usual choice for filtration; the [woven vs nonwoven guide](/guides/woven-vs-nonwoven-geotextile) compares them.',
          'If the aim is to stop water, a geotextile is the wrong product. That needs a geomembrane, with a nonwoven laid against it as a cushion. See [geotextile vs geomembrane](/guides/geotextile-vs-geomembrane).',
        ],
      },
      {
        h: 'How flow is measured',
        p: [
          'Flow through the fabric and along it are both laboratory tests, run on samples of the grade and reported with the test method and, for flow along the plane, the load it was tested under. A project specification names the tests and the minimum values. Test values on a project come from an independent laboratory, not from us. Confirm the values for your grade against a sample, and confirm the current edition of any standard with your engineer. The [geotextile test methods guide](/guides/geotextile-test-methods-explained) explains each test.',
        ],
      },
      {
        h: 'What we supply, and what we do not',
        p: [
          'Kiran Nonwovens exports material made at the plant of its manufacturing partner, Miracle Nonwoven Industries, in Phagi, Jaipur. We supply needle punched nonwoven geotextile in PP (virgin or recycled) and polyester, from 100 to 1200 GSM, in rolls 5.0–5.2 m wide and 50 m long as standard. We do not supply woven geotextile, geomembrane, drainage composites or drain pipe, and we do not install. Send the application, the soil and any test values your specification names through the [enquiry form](/contact#enquiry); samples are free, to any location. Buyers comparing geotextile suppliers in India can find our range and terms on the [geotextile manufacturer page](/non-woven-geotextile-manufacturer-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does water go through geotextile fabric?',
        a: 'Yes. A nonwoven geotextile is permeable: water passes through its thickness, and a thick needle punched grade also carries some water along its plane, while the fibres hold the soil back.',
      },
      {
        q: 'Is nonwoven geotextile waterproof?',
        a: 'No. It is made to let water through. To stop water you need a geomembrane; a nonwoven geotextile is then often laid against it as a protection layer.',
      },
      {
        q: 'Can a geotextile clog?',
        a: 'Yes, if fine soil lodges inside it, a skin of fines seals its face, or cement or bitumen reaches it on site. Matching the fabric to the soil and keeping it clean until it is covered prevents most of this.',
      },
      {
        q: 'Which geotextile is best for drainage?',
        a: 'For filtration around drains, a needle punched nonwoven is the usual choice. The grade depends on the soil and the job, so confirm the opening size and flow values for your grade against a sample.',
      },
      {
        q: 'Will rainwater drain through geotextile under paver blocks?',
        a: 'Water passes through the geotextile itself; how fast the area drains depends on the joints, the bedding and the soil below. See the [guide to geotextile under paver blocks](/guides/geotextile-under-paver-blocks-india).',
      },
    ],
    relatedProducts: [
      'geotextile/drainage-soil-erosion-control-geotextile',
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/pipeline-cable-protection-geotextile',
    ],
    relatedGuides: ['geotextile-test-methods-explained', 'geotextile-for-drainage-and-erosion-control', 'woven-vs-nonwoven-geotextile'],
  },
  {
    slug: 'non-woven-geotextile-gsm-weights',
    title: 'Non woven geotextile 100, 150, 200, 300 and 400 GSM: what each weight is used for',
    seoTitle: 'Non Woven Geotextile 100 to 400 GSM Compared',
    description:
      'Non woven geotextile 100, 120, 150, 200, 250, 300 and 400 GSM compared: where each weight is used, roll weight, square metres per tonne, and what decides the grade.',
    readMins: 6,
    published: '2026-12-16',
    intro:
      'People search for non woven geotextile by its weight: 150 GSM, 200 GSM, 300 GSM, 400 GSM. The weight is the first number on most enquiries, so this page sets the common weights side by side: what each one weighs per square metre and per roll, how much ground a tonne covers, and where each band is usually considered. The ranges are indicative. The project specification and the engineer set the grade, and a sample should be checked against it before bulk.',
    sections: [
      {
        h: 'The weights in numbers',
        table: {
          head: ['GSM', 'Weight of 1 m²', 'Area per tonne', '50 m roll, 5.0 m wide', '50 m roll, 5.2 m wide'],
          rows: [
            ['100', '0.10 kg', '10,000 m²', '25 kg', '26 kg'],
            ['120', '0.12 kg', 'about 8,333 m²', '30 kg', 'about 31 kg'],
            ['150', '0.15 kg', 'about 6,667 m²', 'about 38 kg', '39 kg'],
            ['200', '0.20 kg', '5,000 m²', '50 kg', '52 kg'],
            ['250', '0.25 kg', '4,000 m²', 'about 63 kg', '65 kg'],
            ['300', '0.30 kg', 'about 3,333 m²', '75 kg', '78 kg'],
            ['400', '0.40 kg', '2,500 m²', '100 kg', '104 kg'],
          ],
        },
        p: [
          'These are nominal fabric weights from GSM × area, without the core or packing. Our standard roll is 50 m long and 5.0–5.2 m wide, with other lengths on request. For any other size, use the [roll size and weight calculator](/guides/geotextile-roll-weight-and-coverage).',
        ],
      },
      {
        h: 'Where each band is usually considered',
        table: {
          head: ['Weight band', 'Where it is often considered', 'What can push the grade up'],
          rows: [
            ['100–150 GSM', 'Light separation on firm, well-drained ground; light filter layers, such as under a garden or terrace planting layer', 'Angular stone, wet ground, heavier traffic'],
            ['200 GSM', 'Often the starting point for village and access roads on firm ground; it sits at the edge of the light and mid bands', 'Soft patches, wet-season traffic, coarse stone'],
            ['250–300 GSM', 'Roads and embankments over softer or wetter ground, and filter layers behind walls and stone, depending on the soil', 'A very weak subgrade, heavy axle loads'],
            ['400 GSM and above', 'Haul roads, heavy traffic, angular stone, and protection layers where the fabric cushions a membrane, a pipe or a tunnel lining', 'Sharp rock, high placement loads'],
          ],
        },
        p: [
          'This follows the indicative ranges in [which GSM geotextile for roads](/guides/geotextile-gsm-for-road-construction-india). A filter is chosen for the soil it holds back, not only for its weight, so two filter jobs can need very different grades.',
        ],
      },
      {
        h: 'Heavier is not automatically better',
        p: [
          'A heavier fabric costs more per square metre and is heavier to handle. On firm ground under fine stone, a very heavy grade can add cost without adding much. Where the job is filtration, the opening size and permeability matter as much as the weight. Choose the grade the design needs, and if the specification names test values such as puncture or permeability, those decide, not the GSM alone. See [geotextile test methods explained](/guides/geotextile-test-methods-explained).',
        ],
      },
      {
        h: 'GSM is not thickness',
        p: [
          'Two geotextiles of the same GSM can differ in thickness, depending on the fibre and the needling. A specification that names only thickness, or only GSM, leaves room for very different fabrics. [Felt thickness vs GSM](/guides/felt-thickness-vs-gsm) explains how weight, thickness and density relate, with a calculator.',
        ],
      },
      {
        h: 'Check the weight you receive',
        p: [
          'Weight is the easiest thing to check yourself. Cut a 10 cm × 10 cm square, weigh it on a scale that reads to 0.1 g, and multiply by 100: 2.0 g means 200 GSM, 3.0 g means 300 GSM. Cut several pieces from across the width and average them. [How to test a nonwoven felt sample](/guides/how-to-test-a-nonwoven-felt-sample) goes through it step by step.',
        ],
      },
      {
        h: 'What we supply',
        p: [
          'We supply needle punched and thermal bonded nonwoven geotextile in PP and polyester, from 100 to 1200 GSM, in rolls 5.0–5.2 m wide, so every weight on this page is inside our range. We do not supply woven geotextile, geogrid or geomembrane. For what decides the rate at each weight, see [non woven geotextile price in India](/guides/non-woven-geotextile-price-india). Send the GSM, fibre, area and site through the [enquiry form](/contact#enquiry). Samples are free, to any location.',
          'Our [non woven geotextile manufacturer in India](/non-woven-geotextile-manufacturer-india) page sets out what we supply for civil works.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is 200 GSM non woven geotextile used for?',
        a: 'It is often the starting point for village and access roads on firm ground. It sits at the edge of the light and mid bands, so wet or soft ground and heavy traffic may call for a heavier grade. The specification decides.',
      },
      {
        q: 'Which GSM geotextile is used under a road?',
        a: 'Indicatively about 100–200 GSM on firm, well-drained ground, about 200–400 GSM over soft or wet ground, and 400 GSM and above for haul roads and angular stone. The project specification sets the grade.',
      },
      {
        q: 'How much does a 50 m roll of 300 GSM geotextile weigh?',
        a: 'About 75 kg of fabric at 5.0 m wide and about 78 kg at 5.2 m wide, before the core and packing. The weight is GSM × width × length ÷ 1000.',
      },
      {
        q: 'How many square metres does one tonne of 200 GSM geotextile cover?',
        a: 'About 5,000 m². Divide 1,000,000 by the GSM to get square metres per tonne.',
      },
      {
        q: 'Is 400 GSM geotextile better than 200 GSM?',
        a: 'Not automatically. It is heavier, costs more and resists puncture better, but on firm ground under fine stone it may add nothing. Choose the grade the design needs.',
      },
      {
        q: 'Which weights do you make?',
        a: 'Needle punched and thermal bonded nonwoven geotextile from 100 to 1200 GSM, in PP and polyester, in rolls 5.0–5.2 m wide.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/drainage-soil-erosion-control-geotextile',
    ],
    relatedGuides: ['geotextile-warehouse-floor-industrial-yard-india', 
      'geotextile-gsm-for-road-construction-india',
      'geotextile-roll-weight-and-coverage',
      'non-woven-geotextile-price-india',
    ],
  },
  {
    slug: 'non-woven-geotextile-price-india',
    title: 'Non woven geotextile price in India: what decides the rate per square metre',
    seoTitle: 'Non Woven Geotextile Price in India',
    description:
      'What decides the price of non woven geotextile in India: GSM, PP or polyester, roll size, tests, freight and quantity. How to compare rates per square metre.',
    readMins: 6,
    published: '2026-12-16',
    intro:
      'Search for non woven geotextile price and you will find rates per square metre, per kilogram and per roll, and they rarely line up. Part of the gap is real: the weight, the fibre, the tests and the freight all cost something. Part of it is only how the rate is written. This page explains what decides a geotextile rate in India and how to compare two quotes on the same footing. It gives no rupee figures. Geotextile is made to order, so a rate follows a specification, and a number on a web page is for someone else’s fabric delivered somewhere else.',
    sections: [
      {
        h: 'What moves a geotextile rate',
        table: {
          head: ['Factor', 'How it moves the rate', 'What to put in the enquiry'],
          rows: [
            ['GSM', 'More grams in every square metre means more fibre in every square metre', 'The GSM the drawing or specification sets'],
            ['Fibre', 'PP and polyester cost different amounts, virgin and recycled fibre too, and fibre prices change over time', 'PP or polyester, and whether recycled fibre is acceptable'],
            ['Test values', 'A project that names tensile, puncture or permeability values needs those values met and often tested by a laboratory', 'Every value the specification names, and who tests it'],
            ['Roll width and length', 'Wider rolls mean fewer joints on site; length changes handling and freight', 'The roll size that suits your site'],
            ['Quantity', 'Order size changes how a run is planned, packed and shipped', 'The total square metres, and any later phases'],
            ['Freight', 'Geotextile is bulky for its weight, so delivery to a remote site can be a large share of the total', 'The site location and whether the rate is ex-works or delivered'],
          ],
        },
        p: [
          'Ordering terms such as minimum order and dispatch time are on the [non woven geotextile manufacturer page](/non-woven-geotextile-manufacturer-india). For the general picture of felt pricing see [what decides the price of needle punched felt](/guides/needle-punched-felt-price-factors-india).',
        ],
      },
      {
        h: 'Per square metre is the fair way to compare',
        p: [
          'Most geotextile on a project is bought by area, because the drawing gives an area to cover. Some quotes still come per kilogram. To turn one into the other: cost per square metre = rate per kilogram × GSM ÷ 1000. At the same rate per kilogram, a 400 GSM fabric costs twice as much per square metre as a 200 GSM fabric, because it carries twice the fibre. So a lower rate per kilogram is not a lower price if the GSM is higher. The [roll size and weight calculator](/guides/geotextile-roll-weight-and-coverage) works out square metres per tonne for any GSM.',
        ],
      },
      {
        h: 'Why two quotes for the same GSM can still differ',
        list: [
          'One GSM is nominal and the other is measured. A fabric sold as 200 GSM that weighs less contains less fibre',
          'One is virgin fibre, the other recycled or a blend, which can look alike on site',
          'One meets the test values in your specification and comes with a laboratory report, the other does not',
          'One rate is ex-works and the other is delivered to site',
          'The roll width differs, so the number of overlaps, and the fabric lost in them, differs',
        ],
        p: [
          'Check the weight of a sample yourself before comparing; [how to test a nonwoven felt sample](/guides/how-to-test-a-nonwoven-felt-sample) shows how with a ruler and a small scale.',
        ],
      },
      {
        h: 'The cost of overlaps',
        p: [
          'You pay for the fabric in the overlaps too. Every joint between two rolls uses an overlap of the width your specification sets, and narrow rolls mean more joints across the same area. On a wide road or a large platform, a wider roll lowers the number of joints and the fabric lost in them. Count the overlaps when you work out the quantity, not only the plain area. The [installation guide](/guides/how-to-install-nonwoven-geotextile) covers how overlaps are laid.',
        ],
      },
      {
        h: 'Tax and paperwork',
        p: [
          'Geotextile and nonwoven felt are classified under chapter 56 of the HS code; see the [HS / HSN code guide](/guides/hs-code-nonwoven-felt-geotextile). GST applies at the rate set for the code at the time of sale. Ask for the HSN code and the tax to be shown on the quote, so two quotes are compared on the same basis. We do not state a tax rate on this page because rates can change.',
        ],
      },
      {
        h: 'How to ask for a rate you can compare',
        list: [
          'The area to cover, in square metres, and the overlap the specification sets',
          'GSM and fibre, and any test values the specification names',
          'Roll width and length that suit the site',
          'Ex-works or delivered, and the site location',
          'A sample of the specified fabric, weighed before you decide',
        ],
        p: [
          'Send it through the [enquiry form](/contact#enquiry), or use the [quote checklist](/guides/how-to-request-a-nonwoven-felt-quote). Samples are free, to any location.',
        ],
      },
      {
        h: 'Why we do not publish a rate list',
        p: [
          'Our geotextile is made to order in PP and polyester, so one list rate would not mean anything: it depends on the GSM, fibre, tests, roll size and where it is delivered. We quote after we read the specification. We supply needle punched and thermal bonded nonwoven geotextile only, not woven geotextile, geogrid or geomembrane, so a rate from us covers the nonwoven layer and nothing else.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the price of non woven geotextile in India?',
        a: 'It depends on the GSM, fibre, test values, roll size, quantity and delivery, so no single figure applies. Compare quotes per square metre on the same specification. We quote after reading the specification.',
      },
      {
        q: 'How do I convert a geotextile price per kg to per square metre?',
        a: 'Multiply the rate per kilogram by the GSM and divide by 1000. A 200 GSM fabric weighs 0.2 kg per square metre, so at the same rate per kilogram a 400 GSM fabric costs twice as much per square metre.',
      },
      {
        q: 'Why is one geotextile quote much cheaper than another for the same GSM?',
        a: 'Often because the GSM is nominal in one and measured in the other, the fibre is recycled in one, the test values are not met, or one rate is ex-works and the other delivered. Weigh a sample and compare on the same basis.',
      },
      {
        q: 'Is geotextile cheaper in wider rolls?',
        a: 'Wider rolls mean fewer joints on site, so less fabric is lost in overlaps. The rate per square metre may be the same, but the quantity you buy can be lower.',
      },
      {
        q: 'Do you publish a geotextile rate list?',
        a: 'No. The fabric is made to order, so the rate depends on the specification. Send the area, GSM, fibre, test values and site location through the enquiry form.',
      },
      {
        q: 'Are samples free?',
        a: 'Yes, free, to any location. How long a sample takes to reach you depends on where you are.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/drainage-soil-erosion-control-geotextile',
    ],
    relatedGuides: [
      'geotextile-roll-weight-and-coverage',
      'needle-punched-felt-price-factors-india',
      'geotextile-gsm-for-road-construction-india',
    ],
  },
  {
    slug: 'rolls-per-container-nonwoven-felt-india',
    updated: '2026-12-08',
    title: 'Rolls per container calculator: how many felt or geotextile rolls fit in a 20 ft or 40 ft',
    seoTitle: 'Rolls per Container Calculator (20 ft, 40 ft)',
    description:
      'Free calculator: how many felt or geotextile rolls fit in a 20 ft, 40 ft or 40 ft high cube container, from GSM, width, length and thickness, with a weight check.',
    readMins: 7,
    published: '2026-11-16',
    intro:
      'Buyers ask early how many rolls go in one container. There is no single answer, because it depends on the roll diameter, the roll weight and the way the container is loaded. This page gives a calculator and the method behind it, so you can work it out for your own specification, and says what to confirm with your freight forwarder. It does not give a rolls-per-container figure for our felt: that figure follows the specification, and a loading plan belongs to the forwarder.',
    sections: [
      {
        h: 'Rolls per container calculator',
        tool: 'container-calculator',
        p: [
          'Pick the container and enter the roll specification. The calculator estimates the roll diameter from the core, the thickness and the length of fabric on the roll, or uses the diameter you measured. It then counts the rolls that fit by space and by weight, and shows the lower of the two. The method behind it is set out step by step below.',
        ],
      },
      {
        h: 'The roll is a long cylinder, and that changes the layout',
        p: [
          'Felt and geotextile are wound on a core, so a roll is a cylinder. The length of the cylinder is the width of the fabric: a roll of 5.0–5.2 m wide fabric is 5.0–5.2 m long. The length of the fabric on the roll, 50 m as standard, decides only how thick the roll is wound, not how long it lies. That is why a roll that wide lies along the container, not across it. A narrower slit roll can be loaded differently. For weight and coverage of a roll see [geotextile roll weight and coverage](/guides/geotextile-roll-weight-and-coverage).',
        ],
      },
      {
        h: 'The container, in typical figures',
        table: {
          head: ['Container', 'Inside length', 'Inside width', 'Inside height'],
          rows: [
            ['20 ft standard', 'about 5.9 m', 'about 2.35 m', 'about 2.39 m'],
            ['40 ft standard', 'about 12.0 m', 'about 2.35 m', 'about 2.39 m'],
            ['40 ft high cube', 'about 12.0 m', 'about 2.35 m', 'about 2.69 m'],
          ],
        },
        p: [
          'These are typical inside dimensions. Containers vary a little by owner and type. The extra 0.3 m of a high cube adds a layer only when it is more than one roll diameter; for a 0.37 m roll it does not, for a 0.25 m roll it does. Check the figures for the container you are given.',
        ],
      },
      {
        h: 'The method, in five steps',
        list: [
          'Step 1, weight of one roll: weight in kg = GSM × width in m × length in m ÷ 1000',
          'Step 2, diameter of one roll: D = √(d² + 4 × t × L ÷ π), all in metres, where d is the core outer diameter, t the fabric thickness and L the length of fabric on the roll. Take t from your sample and ask us for the core diameter',
          'Step 3, rolls along the container: divide the inside length by the roll length. A 5.2 m roll fits once in a 20 ft container and twice, end to end, in a 40 ft container',
          'Step 4, rolls across and high: divide the inside width and the inside height by D, and round down each',
          'Step 5, check the weight: multiply the rolls by the roll weight, and compare with the container payload and the road weight limit',
        ],
        p: [
          'If step 5 gives a heavier load than the payload allows, the weight sets the count, not the space. Heavy felt fills the weight limit before it fills the container.',
        ],
      },
      {
        h: 'What the geometry gives, for any roll of a given diameter',
        table: {
          head: ['Roll diameter', 'Across the width', 'Layers high', 'In a 20 ft, one roll long', 'In a 40 ft, two rolls long'],
          rows: [
            ['0.4 m', '5', '5', '25', '50'],
            ['0.5 m', '4', '4', '16', '32'],
            ['0.6 m', '3', '3', '9', '18'],
            ['0.8 m', '2', '2', '4', '8'],
          ],
        },
        p: [
          'These counts are geometry only, for a 5.2 m roll in a standard container, and they are an upper limit. Soft felt is rarely stacked to the full height, and bracing, dunnage and the way the rolls are lifted take room. The forwarder sets the loading plan. Use the table to see how fast the count falls as the roll gets thicker, not as a quotation.',
        ],
      },
      {
        h: 'What reduces the count in practice',
        list: [
          'Stacking height: a heavy or soft roll cannot carry many above it',
          'Handling: rolls this long are lifted by forklift with a boom or a clamp, which needs space at the door end',
          'Bracing and dunnage, to stop the rolls shifting at sea',
          'Packing: each roll is in a poly bag on a paper core, or in HDPE wrap, so the diameter you measure should include it',
          'The container weight limit, for heavy rolls',
        ],
      },
      {
        h: 'Where a narrower roll helps',
        p: [
          'Rolls can be cut narrower than 5.0 m. A roll cut narrow enough is shorter than the container is wide, so it can lie across the container as well, and some buyers choose it to suit their site handling or their container plan. The method above works for any roll length; use the roll length in step 3.',
        ],
      },
      {
        h: 'Paperwork follows the count',
        p: [
          'The packing list should match what is in the container: roll count, weights and dimensions. See [export documents for nonwoven and geotextile](/guides/export-documents-nonwoven-geotextile-india). Who books the container and who pays for it depends on the delivery term; see [EXW, FOB or CIF](/guides/incoterms-nonwoven-felt-india).',
        ],
      },
      {
        h: 'What we give you, and what the forwarder gives you',
        p: [
          'Once the specification is fixed, we confirm the roll length, the core and the expected roll weight. The roll diameter should be measured on a sample roll rather than taken from a table. The loading plan and the container weight limit come from your freight forwarder. Send the specification through the [enquiry form](/contact#enquiry). Samples are free, to any location.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How many rolls of felt fit in a 20 ft container?',
        a: 'It depends on the roll diameter and weight. A 5.2 m wide roll lies lengthwise and fits once along a 20 ft container; the number across and high then follows from the diameter, and the weight limit may cap it. Use the method on this page and confirm the plan with your forwarder.',
      },
      {
        q: 'Why do wide rolls lie lengthwise in a container?',
        a: 'A roll is as long as the fabric is wide. Fabric 5.0–5.2 m wide makes a roll 5.0–5.2 m long, which is longer than the container is wide, so it lies along the container.',
      },
      {
        q: 'How do I find the diameter of a roll?',
        a: 'Measure it on a sample roll. You can estimate it with D = √(d² + 4 × t × L ÷ π), with the core diameter, the thickness and the length of fabric on the roll, all in metres.',
      },
      {
        q: 'Is a container full by space or by weight?',
        a: 'Heavy felt usually reaches the weight limit before the space is used. Work out the roll weight from GSM × width × length ÷ 1000 and compare the total with the payload.',
      },
      {
        q: 'Can I get narrower rolls to load differently?',
        a: 'Yes, rolls can be cut narrower than 5.0 m. Tell us the width that suits your site handling and your container plan when you send the enquiry.',
      },
      {
        q: 'Is there a calculator for rolls per container?',
        a: 'Yes, at the top of this page. Enter the GSM, width, length on the roll, thickness and core diameter, pick a 20 ft, 40 ft or 40 ft high cube container, and it estimates the roll diameter and the rolls that fit by space and by weight. It is an upper limit; the forwarder confirms the real loading plan.',
      },
      {
        q: 'Does a 40 ft high cube take more felt rolls?',
        a: 'Only if the extra height of about 0.3 m is more than one roll diameter, so it adds a layer for thin rolls but not for thick ones. Try both containers in the calculator with your roll diameter.',
      },
      {
        q: 'Do you give a rolls-per-container figure?',
        a: 'No. The figure follows the specification, and the loading plan belongs to your freight forwarder. We confirm the roll length, core and expected roll weight once the specification is fixed.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'industrial/multi-colour-needle-punched-felt',
    ],
    relatedGuides: [
      'geotextile-roll-weight-and-coverage',
      'export-documents-nonwoven-geotextile-india',
      'incoterms-nonwoven-felt-india',
    ],
  },
  {
    slug: 'how-to-import-nonwoven-felt-from-india',
    title: 'How to import needle punched nonwoven felt and geotextile from India: a step-by-step guide for overseas buyers',
    seoTitle: 'How to Import Nonwoven Felt from India',
    description:
      'A step-by-step guide for overseas buyers importing needle punched felt and nonwoven geotextile from India: specification, samples, trade terms, documents, shipping.',
    readMins: 7,
    published: '2026-12-31',
    intro:
      'Buying nonwoven felt or geotextile from India for the first time is mostly a matter of doing things in the right order: the specification before the price, the sample before the bulk order, the trade term before the freight. This guide walks an overseas buyer through an import from India in the order the steps happen, and points to the detailed guide for each one.',
    sections: [
      {
        h: 'Step 1: Write down what you need',
        list: [
          'Application: what the felt or fabric does in your product or project',
          'Process: needle punched or thermal bonded',
          'Fibre: polyester, PP (virgin or recycled), viscose or a blend',
          'Weight (GSM) and thickness, with the tolerances you can accept',
          'Roll width, roll length and colour',
          'Quantity, and how often you expect to reorder',
          'Destination port or city',
        ],
        p: [
          'If you have no written specification, a piece of the material you use today does the same job. The [quote checklist](/guides/how-to-request-a-nonwoven-felt-quote) lists everything worth sending with an enquiry.',
        ],
      },
      {
        h: 'Step 2: Find out who actually makes the material',
        p: [
          'Ask every supplier the same three questions: who makes the material, whether it is made to your specification or sold from stock, and which products they do not make. The answers sort traders from makers quickly, and tell you whether the supplier can hold a specification from one order to the next.',
          'Kiran Nonwovens exports material made at the plant of its manufacturing partner, Miracle Nonwoven Industries, in Phagi, Jaipur. We supply needle punched and thermal bonded nonwovens only, from 100 to 1200 GSM, in rolls 5.0–5.2 m wide. The [guide to nonwoven manufacturers in India](/guides/nonwoven-manufacturers-in-india) explains what else to check.',
        ],
      },
      {
        h: 'Step 3: Test a sample in your own process',
        p: [
          'A datasheet does not tell you how a felt behaves on your line or in your ground. Ask for a sample cut from the grade being quoted, and use it the way you will use the bulk material: cut it, sew it, mould it or lay it. Our samples are free, to any location. [How to test a sample](/guides/how-to-test-a-nonwoven-felt-sample) covers the checks worth running before you commit.',
        ],
      },
      {
        h: 'Step 4: Agree the trade term',
        table: {
          head: ['Term', 'Where the supplier’s job ends', 'Suits'],
          rows: [
            ['EXW', 'At the factory gate', 'Buyers with their own forwarder and export clearance in India'],
            ['FOB', 'On board the ship at the Indian port', 'Buyers who book their own sea freight'],
            ['CIF', 'At your port, with sea freight and insurance paid', 'Buyers placing a first order from India'],
          ],
        },
        p: [
          'The term decides who pays for and arranges each part of the journey, and where the risk passes to you. Our [Incoterms guide](/guides/incoterms-nonwoven-felt-india) compares these and the other common terms for nonwoven orders.',
        ],
      },
      {
        h: 'Step 5: Plan the container before you fix the quantity',
        p: [
          'Felt and geotextile rolls are bulky for their weight, so the number of rolls in a container is often set by space rather than by the weight limit. GSM, roll width, roll length, thickness and core size all change the count. Work it out before you fix the order quantity, so you do not pay to ship empty space. The [rolls per container calculator](/guides/rolls-per-container-nonwoven-felt-india) checks both space and weight.',
        ],
      },
      {
        h: 'Step 6: Classify the goods for your customs',
        p: [
          'Nonwoven felt and nonwoven geotextile are usually classified under HS heading 5603, the heading for nonwovens. The first six digits of a code are shared internationally; the digits after them, and the duty, are set by your own country. Confirm the full code and the duty with your customs broker before you place the order. The [HS code guide](/guides/hs-code-nonwoven-felt-geotextile) explains how the weight bands work.',
        ],
      },
      {
        h: 'Step 7: Agree the documents at the start',
        list: [
          'Commercial invoice',
          'Packing list, with roll count, weights and dimensions',
          'Bill of lading for sea freight, or an air waybill',
          'Certificate of origin, where your market asks for one',
          'Anything else your customs, your bank or your client requires',
        ],
        p: [
          'Tell the supplier which documents you need when you order, not after the goods have shipped. The [export documents guide](/guides/export-documents-nonwoven-geotextile-india) explains each one and who issues it.',
        ],
      },
      {
        h: 'Step 8: Put it all in the purchase order',
        p: [
          'The purchase order should carry the agreed specification and tolerances, the approved sample as the reference, packing and roll marking, the trade term, the documents and the delivery port. Ask the supplier for the dispatch date with the order confirmation, and your forwarder for the transit time to your port, since that depends on the route and the shipping line.',
        ],
      },
      {
        h: 'Step 9: Check the delivery against the sample',
        p: [
          'When the container arrives, check the roll count against the packing list and look for damaged wrapping or crushed cores. Test a few rolls against the approved sample before they go into production. If something is wrong, send the supplier the roll numbers and photos straight away.',
        ],
      },
      {
        h: 'Mistakes that cost first-time importers',
        list: [
          'Asking for prices before the specification is fixed, so quotes from different suppliers cannot be compared',
          'Skipping the sample, or approving a sample from a different grade than the one quoted',
          'Choosing FOB without a forwarder ready at the Indian port',
          'Finding out which documents customs needs after the ship has sailed',
          'Fixing the quantity before working out how many rolls fit in the container',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do you ship samples outside India?',
        a: 'Yes. Samples are free, to any location. How long a sample takes to reach you depends on where you are.',
      },
      {
        q: 'What is the HS code for nonwoven felt and geotextile?',
        a: 'They are usually classified under HS heading 5603, the heading for nonwovens. Confirm the full code and the duty for your country with your customs broker.',
      },
      {
        q: 'Which trade term should I use for a first order from India?',
        a: 'For a first order, CIF keeps it simple: we arrange the sea freight and insurance, and your side starts at your own port. Buyers who already work with a forwarder in India often move to FOB later, to control the freight themselves.',
      },
      {
        q: 'Can you make to my specification?',
        a: 'Yes. The material is made to order against the specification agreed with each buyer, within 100 to 1200 GSM and rolls up to 5.0–5.2 m wide. Send your specification or a sample of what you use today.',
      },
      {
        q: 'Do you export to my region?',
        a: 'We supply buyers worldwide. The [exports page](/exports) has a page for each region, with the materials buyers there usually ask for.',
      },
    ],
    relatedProducts: [
      'industrial/customised-nonwoven-solutions',
      'geotextile/pp-geotextile-fabric-for-civil-works',
    ],
    relatedGuides: ['incoterms-nonwoven-felt-india', 'export-documents-nonwoven-geotextile-india', 'rolls-per-container-nonwoven-felt-india'],
  },
  {
    slug: 'incoterms-nonwoven-felt-india',
    title: 'EXW, FOB or CIF: choosing the term when you import nonwoven from India',
    seoTitle: 'Incoterms for Nonwoven Felt from India',
    description:
      'What EXW, FOB, CFR, CIF and DAP decide when you buy nonwoven felt or geotextile from India: who books the ship, who pays, and where the risk passes.',
    readMins: 6,
    published: '2026-10-28',
    intro:
      'Two quotes for the same geotextile can differ by a quarter and both be correct, because they are quoted on different terms. The three letters at the end of a price decide who books the ship, who pays which cost, and — the part that matters most and is noticed least — the point at which the goods become your risk. This guide covers the terms a nonwoven buyer actually meets.',
    sections: [
      {
        h: 'The three letters are not a price, they are a dividing line',
        p: [
          'An Incoterm answers three questions at once: who arranges carriage, who pays for what, and where risk passes from seller to buyer. It does not say who owns the goods, it does not set payment terms, and it is not insurance cover by itself.',
          'So "is CIF cheaper than FOB?" is the wrong question. A CIF price includes freight and insurance that you would otherwise buy yourself; an FOB price does not. Compare landed cost, not the number on the quote.',
        ],
      },
      {
        h: 'The terms you will meet, in order of how much the seller does',
        table: {
          head: ['Term', 'Seller does', 'You do', 'Risk passes'],
          rows: [
            ['EXW', 'Makes the goods available at the works', 'Everything: loading, export clearance, carriage, insurance, import', 'At the seller’s premises'],
            ['FCA', 'Hands over, export cleared, at the named place', 'Main carriage onward, insurance, import', 'On handover to your carrier'],
            ['FOB', 'Delivers on board the vessel at the port of shipment', 'Sea freight, insurance, import', 'Once on board'],
            ['CFR', 'As FOB, plus pays sea freight to the destination port', 'Insurance, import', 'Still once on board, not on arrival'],
            ['CIF', 'As CFR, plus buys a minimum insurance cover', 'Import clearance, duty, inland carriage', 'Still once on board'],
            ['DAP', 'Delivers to the named place in your country, not unloaded', 'Import clearance and duty', 'At that named place'],
          ],
        },
        p: [
          'FOB, CFR and CIF are for sea freight. FCA and DAP suit container, road or air movements and are the ones to use when nothing is loaded onto a vessel in the usual way.',
        ],
      },
      {
        h: 'The trap in CFR and CIF',
        p: [
          'Under CFR and CIF the seller pays the freight all the way to your port — but risk still passes when the goods are on board at the Indian port, not when they arrive. If a container is lost or damaged in transit, it is your loss even though the seller booked and paid for the voyage.',
          'That is the whole reason insurance belongs in the conversation. Under CIF the seller buys cover, but the minimum level the rules require is a basic one. If your cargo warrants more than that, say so in the contract or arrange your own.',
        ],
      },
      {
        h: 'Which term suits a nonwoven order',
        list: [
          'You already have a freight forwarder in India — FOB or FCA, and keep control of the booking',
          'You want one landed number and little involvement — CIF or DAP',
          'The order is small or consolidated with other suppliers — FCA to your consolidator',
          'You are new to importing from India — CIF is the simplest first order; move to FOB once you have a forwarder you trust',
        ],
        p: [
          'There is no term that is generally better. The right one depends on who has the better freight rate and who is equipped to handle a problem at sea.',
        ],
      },
      {
        h: 'What we do, and what we do not',
        p: [
          'We supply and supply the material, and we coordinate dispatch to your port. We are not a freight forwarder, a customs broker or an insurer, and we do not give customs or tax advice for your country. Duty, import clearance and any local compliance are yours, whatever the term says about carriage.',
          'Tell us the term you want with the enquiry. Quoting EXW against a competitor’s CIF and calling it cheaper would be a false comparison, so we will quote on the basis you name.',
        ],
      },
      {
        h: 'Write it down properly',
        p: [
          'An Incoterm is incomplete without a named place: "FOB Mundra", "CIF Jebel Ali", "DAP Nairobi". "FOB India" is not a term, it is an argument waiting to happen.',
          'Name the edition of the rules in the contract too, and confirm the current edition with your broker — they are revised periodically, and the obligations under the same three letters have changed between editions.',
        ],
      },
      {
        h: 'What to send with your enquiry',
        list: [
          'The term and the named place you want quoted — for example CIF Durban',
          'Destination port, and the forwarder you use if you have one',
          'The specification: application, fibre, GSM, width, roll length, quantity',
          'Whether you want the material consolidated with anything else',
        ],
        p: [
          'Send it through the [enquiry form](/contact#enquiry). The [quote checklist](/guides/how-to-request-a-nonwoven-felt-quote) covers the specification side, and [roll weight and coverage](/guides/geotextile-roll-weight-and-coverage) helps you work out quantity and how it loads.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is CIF cheaper than FOB?',
        a: 'Neither is cheaper; they include different things. A CIF price carries freight and a basic insurance cover that under FOB you buy yourself. Compare the landed cost at your door, not the two quoted numbers.',
      },
      {
        q: 'Under CIF, when do the goods become my risk?',
        a: 'When they are on board the vessel at the port of shipment, not when they arrive. The seller pays the freight to your port, but a loss in transit is yours. That is why the insurance arrangement matters.',
      },
      {
        q: 'Which Incoterm should a first-time importer use?',
        a: 'CIF is usually the simplest, because the seller arranges the voyage and you take over at your own port. Once you have a forwarder you trust in India, FOB or FCA often gives better control and a better freight rate.',
      },
      {
        q: 'Do you arrange shipping and insurance?',
        a: 'We coordinate dispatch to your port and quote on the term you name. We are not a freight forwarder, customs broker or insurer, and we do not advise on duty or clearance in your country.',
      },
      {
        q: 'What do I need to write in the contract?',
        a: 'The three letters, a named place, and the edition of the rules — for example "CIF Jebel Ali, Incoterms [edition]". Confirm the current edition with your broker, since the obligations under the same letters have changed between editions.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'industrial/customised-nonwoven-solutions',
      'automotive/automotive-needle-punched-felt',
    ],
    relatedGuides: ['how-to-request-a-nonwoven-felt-quote', 'hs-code-nonwoven-felt-geotextile', 'geotextile-roll-weight-and-coverage'],
  },
  {
    slug: 'export-documents-nonwoven-geotextile-india',
    title: 'Export documents for nonwoven felt and geotextile from India',
    seoTitle: 'Export Documents: Nonwoven Felt from India',
    description:
      'Which documents travel with a nonwoven felt or geotextile shipment from India, which your own country adds, and what to settle before the order is produced.',
    readMins: 6,
    published: '2026-10-28',
    intro:
      'A shipment that arrives without the right paperwork sits at the port while demurrage runs. The document set is not long, but which pieces you need depends on your country, your bank and your customs broker — not on the supplier. This guide separates what normally travels with the goods from what you have to arrange, and what to settle before production starts rather than after.',
    sections: [
      {
        h: 'The set that normally travels with the goods',
        list: [
          'Commercial invoice — what was sold, to whom, on what terms, in what currency',
          'Packing list — rolls, weights and dimensions, so the container can be checked without opening it',
          'Bill of lading or air waybill — the carrier’s document, and for sea freight the one that controls release of the cargo',
          'Certificate of origin — where the goods were made, which decides duty treatment in many markets',
        ],
        p: [
          'These four are the backbone of almost any shipment. Everything beyond them exists because a particular country, product or payment method asks for it.',
        ],
      },
      {
        h: 'What gets added, and why',
        table: {
          head: ['Added when', 'Document', 'Asked for by'],
          rows: [
            ['Your market gives preference to Indian origin', 'Preferential certificate of origin under the relevant agreement', 'Your customs authority'],
            ['You are paying by letter of credit', 'Exactly the documents the credit lists, worded exactly as it says', 'Your bank'],
            ['Your specification names a test', 'Test or inspection report for that property', 'You or your project engineer'],
            ['The buyer appoints an inspector', 'Third-party inspection certificate', 'You'],
            ['Your country requires it for the product', 'Conformity or registration document', 'Your customs authority'],
            ['The cargo is insured by the seller', 'Insurance certificate', 'The term you bought on'],
          ],
        },
        p: [
          'Your customs broker is the only reliable source for what your own country adds. We cannot tell you what your port will ask for, and a supplier who claims to know every market’s rules is guessing.',
        ],
      },
      {
        h: 'Settle the paperwork before production, not after',
        p: [
          'Most document problems are cheap to fix at the enquiry stage and expensive at the port. A letter of credit that calls the material something the invoice does not say, a certificate naming a test nobody agreed to run, a description that does not match the classification you declared — each one is a small wording decision made weeks earlier.',
          'So send the document list with the order, not with the shipping instructions. If a test report is wanted, it has to be agreed before the goods are made, because some tests are destructive and all of them take time.',
        ],
      },
      {
        h: 'Classification is yours to confirm',
        p: [
          'Felt and nonwovens fall under chapter 56 of the Harmonized System, and the exact code depends on the construction — our [HS code guide](/guides/hs-code-nonwoven-felt-geotextile) covers how that works. The code on your import entry is declared by you, through your broker, and it drives the duty you pay.',
          'We describe the material accurately on the invoice. We do not determine your import classification, and we do not advise on duty rates in your country.',
        ],
      },
      {
        h: 'Packing, and what the packing list has to match',
        p: [
          'Material ships as rolls. The standard roll is 50 m, with other lengths made to order, in widths of 5.0–5.2 m, which is what decides how a container is filled — see [roll weight and coverage](/guides/geotextile-roll-weight-and-coverage) for working out quantity and loading.',
          'The packing list must match what is physically in the container: roll count, net and gross weight, and dimensions. A mismatch between the list and the cargo is one of the commonest causes of a hold at the destination, and it is entirely avoidable.',
        ],
      },
      {
        h: 'What we do, and what we do not',
        p: [
          'Export packing and the documentation your destination and customs broker ask for are agreed with each order. Tell us early which documents your market requires, so they can be discussed before you commit.',
          'We are not a customs broker and we do not give customs, duty or tax advice for your country. Where a document has to come from an authority, a chamber or an independent inspector, it comes from them — we supply the material and the paperwork that is ours to issue.',
        ],
      },
      {
        h: 'What to send with your enquiry',
        list: [
          'Destination country and port, and your customs broker’s requirements if you have them',
          'Payment method — and if it is a letter of credit, the document clauses it will carry',
          'Any certificate of origin type your market needs for preference',
          'Any test or inspection report your specification requires, named before production',
          'The specification itself: application, fibre, GSM, width, roll length, quantity',
        ],
        p: [
          'Send it through the [enquiry form](/contact#enquiry). The [quote checklist](/guides/how-to-request-a-nonwoven-felt-quote) covers the material side, and [EXW, FOB or CIF](/guides/incoterms-nonwoven-felt-india) covers the term, which decides who holds which part of this list. Range, ordering and samples are on our [geotextile manufacturer and supplier page](/non-woven-geotextile-manufacturer-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which documents come with a shipment from India?',
        a: 'Commercial invoice, packing list, bill of lading or air waybill, and a certificate of origin are the usual set. Anything beyond that is added because your country, your bank or your specification asks for it, and it is agreed with each order.',
      },
      {
        q: 'Do you provide a certificate of origin?',
        a: 'A certificate of origin is issued by an authorised body rather than by a supplier. Tell us at the enquiry stage which type your market needs, including any preferential certificate, so it can be arranged with the order.',
      },
      {
        q: 'Can you tell me the duty I will pay?',
        a: 'No. Duty depends on the classification declared on your import entry and your country’s tariff, both of which are for you and your customs broker. We describe the material accurately on the invoice; the classification at import is yours to confirm.',
      },
      {
        q: 'We pay by letter of credit. What do you need?',
        a: 'The document clauses the credit will carry, before the order is produced. A credit that describes the material differently from the invoice is the commonest reason documents are rejected, and it is a wording problem that is simple to fix early and costly to fix late.',
      },
      {
        q: 'Can you supply a test report?',
        a: 'Tell us which test and whose standard before production, since some tests are destructive and all take time. Where an independent report is required, it comes from the testing body, not from us.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/drainage-soil-erosion-control-geotextile',
      'industrial/customised-nonwoven-solutions',
    ],
    relatedGuides: ['hs-code-nonwoven-felt-geotextile', 'incoterms-nonwoven-felt-india', 'how-to-request-a-nonwoven-felt-quote'],
  },
  {
    slug: 'how-to-test-a-nonwoven-felt-sample',
    title: 'Testing a nonwoven felt sample before you order: what to check',
    seoTitle: 'How to Test a Nonwoven Felt Sample',
    description:
      'What to check when a nonwoven felt or geotextile sample arrives: weight, thickness, behaviour in your process, and what to fix in writing before bulk.',
    readMins: 6,
    published: '2026-10-29',
    intro:
      'A sample is not a courtesy. It is the one moment a specification becomes something you can hold, weigh and run through your own line. Most disputes over bulk felt start from a sample that was glanced at, liked, and never written down. This guide covers what to ask for, what to check, and what to put on paper before the order is produced.',
    sections: [
      {
        h: 'The sample is the real specification',
        p: [
          'A paper specification says 300 GSM, 3 mm, white. Two felts can match that line and still feel, cut and lay differently. Once you approve a sample, the order is produced against it, so what you approve is what you are agreeing to.',
          'That makes the sample worth treating as a test, not a formality. Ask for one that matches what you intend to order: the same fibre, the same weight, the same width if the width matters to your line.',
        ],
      },
      {
        h: 'Ask for a piece you can actually use',
        list: [
          'Large enough to run on your equipment, not a postage-stamp swatch',
          'The fibre and GSM you plan to buy, so you are testing the real thing',
          'Two or three weights side by side if you have not settled on one — tell us the range and we will confirm what can be sent',
          'A note of the specification it was made to, so you can compare it with what arrives',
        ],
        p: [
          'Samples are free, to any location. How long one takes to reach you depends on where you are, so allow for it in your own timeline.',
        ],
      },
      {
        h: 'Check the weight yourself, in two minutes',
        p: [
          'GSM is grams per square metre, and you can verify it with a ruler and a small scale. Cut a square of known size, weigh it, and divide the weight in grams by the area in square metres.',
          'Use a scale that reads to 0.1 g or better, cut several pieces from different places, and average them. A single small cut can mislead, because felt is not perfectly uniform across its width.',
        ],
      },
      {
        h: 'The arithmetic, worked through',
        table: {
          head: ['Piece cut', 'Area', 'Weight', 'Works out to'],
          rows: [
            ['10 cm × 10 cm', '0.01 m²', '3.0 g', '300 GSM'],
            ['20 cm × 20 cm', '0.04 m²', '12.0 g', '300 GSM'],
            ['10 cm × 10 cm', '0.01 m²', '1.5 g', '150 GSM'],
          ],
        },
        p: [
          'The first two rows are the same felt cut at two sizes, which is a useful sanity check: the larger piece is easier to weigh accurately. [GSM in nonwoven fabric](/guides/gsm-in-nonwoven-fabric) explains why weight and thickness are separate things.',
        ],
      },
      {
        h: 'Then check what weight cannot tell you',
        table: {
          head: ['What to check', 'How', 'Why it matters'],
          rows: [
            ['Thickness', 'Measure at several points, under the same light pressure each time', 'Two felts of one weight can differ in loft; see [felt thickness vs GSM](/guides/felt-thickness-vs-gsm)'],
            ['Feel and body', 'Handle it, fold it, pull it', 'Firmness decides how it drapes, cuts and holds shape'],
            ['Surface and edge', 'Look at the face; cut an edge', 'Fraying and fuzz show up at the cutting step'],
            ['Colour', 'Compare under your own lighting, against your reference', 'Colour looks different under a shop light and a window'],
            ['Behaviour in your process', 'Run it: cut, stitch, laminate, mould, bond', 'The only test that matches how you will actually use it'],
          ],
        },
        p: [
          'The last row is the one that counts. A felt that handles well by hand can still misbehave on the line, so a short run through your real process is worth more than any amount of looking.',
        ],
      },
      {
        h: 'If your specification names a test',
        p: [
          'Some jobs, geotextile above all, are specified on laboratory tests the project engineer sets. A sample is also what you send to an independent lab. If a test is required, tell us which one and whose method before production, and confirm the current edition of any standard with your engineer. Our [geotextile test methods guide](/guides/geotextile-test-methods-explained) explains what each common test measures.',
          'Test reports from an independent laboratory come from that laboratory. We cannot give you a figure from a test nobody has run on the material you are buying.',
        ],
      },
      {
        h: 'Tell us what you found',
        p: [
          'If the sample is close but not right, say how: too firm, too thin, colour a shade off, fraying at the die. That is how a specification is adjusted and a second sample made, rather than a bulk order produced to a near-miss.',
          'Be specific and give numbers where you have them: the weight you measured, the thickness, a photo of the problem. "It is not good" costs a round of questions; "it weighs 270 where we need 300" does not.',
        ],
      },
      {
        h: 'Write down what you approved',
        list: [
          'The specification: fibre, GSM, thickness, width, colour, roll length',
          'The tolerance you will accept on weight and thickness, in numbers',
          'That the approved sample is the reference for the order',
          'Any test or document the order depends on',
        ],
        p: [
          'Keep the approved sample sealed and labelled with the date. It is your reference when the first roll arrives. No nonwoven is identical roll to roll, so the tolerance is not a detail: agree it before production, not after the first complaint.',
        ],
      },
      {
        h: 'From sample to bulk',
        p: [
          'The minimum order is agreed per order. After the order is confirmed, dispatch is usually 4–5 days. The standard roll is 50 m, with other lengths on request, packed in a poly bag on a paper core or in HDPE wrap — see [roll weight and coverage](/guides/geotextile-roll-weight-and-coverage) for working out how much you need.',
          'When the first roll arrives, check it against your reference sample the same way you checked the sample: weight, thickness, colour, and a run through your process before you open the rest. If something is off, send the roll number, the measurements and photos alongside the reference sample, so it can be looked at against the specification you agreed.',
        ],
      },
      {
        h: 'What to send when you ask for a sample',
        list: [
          'The application, and what the material has to do',
          'Fibre and GSM, or the range you want to compare',
          'The width and the size of piece you need for your line',
          'The tests or documents your order will depend on',
          'Your destination, so the sample ships to the right place',
        ],
        p: [
          'Send it through the [enquiry form](/contact#enquiry), or use the [quote checklist](/guides/how-to-request-a-nonwoven-felt-quote) to cover everything at once. Our [needle punched felt page](/needle-punched-felt-india) shows the range and ordering terms.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are samples free?',
        a: 'Yes, free, to any location. How long a sample takes to arrive depends on where you are.',
      },
      {
        q: 'How do I check the GSM of a sample?',
        a: 'Cut a square of known size, weigh it, and scale to one square metre. A 10 cm × 10 cm piece is 0.01 m², so 3.0 g works out to 300 GSM. Use a scale that reads to 0.1 g, cut several pieces from different places and average them.',
      },
      {
        q: 'What should I test a felt sample for?',
        a: 'Weight, thickness, feel, surface, colour under your own lighting, and above all how it behaves in your process: cutting, stitching, laminating, moulding or bonding. The run through your real process is the most useful test.',
      },
      {
        q: 'Can I get samples in more than one GSM?',
        a: 'Tell us the range you want to compare and the application, and we will confirm what can be sent. It is easier to choose between weights side by side than from a description.',
      },
      {
        q: 'What if the bulk order is slightly different from the sample?',
        a: 'No nonwoven is identical roll to roll, so agree a tolerance on weight and thickness in writing before production, and keep the approved sample sealed as your reference. If a roll is off, send the roll number, your measurements and photos with the reference sample so it can be checked against the agreed specification.',
      },
    ],
    relatedProducts: [
      'industrial/customised-nonwoven-solutions',
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'automotive/automotive-needle-punched-felt',
    ],
    relatedGuides: ['how-to-request-a-nonwoven-felt-quote', 'gsm-in-nonwoven-fabric', 'needle-punched-nonwoven-manufacturer-india'],
  },
  {
    slug: 'geotextile-test-methods-explained',
    title: 'Geotextile test methods explained: tensile, CBR puncture, opening size and permeability',
    seoTitle: 'Geotextile Test Methods Explained (ISO, ASTM)',
    description:
      'What each line of a geotextile datasheet means: GSM, thickness, grab and wide-width tensile, CBR puncture, AOS/O90, permittivity, with ISO and ASTM methods.',
    readMins: 9,
    published: '2026-11-05',
    intro:
      'A geotextile tender rarely asks for "300 GSM" alone. It asks for a tensile strength in kN/m, a CBR puncture value in newtons, an opening size in millimetres and a permeability figure, each tied to a test standard. Buyers and site engineers then receive datasheets and lab reports full of these numbers and have to decide whether a roll is acceptable. This guide explains what each common test measures, how it is done in plain words, which ISO and ASTM methods are usually cited, and how to read the results. It explains methods only. The values your project needs come from its design and specification, not from this page.',
    keyPoints: [
      'GSM (mass per unit area) is an identity check, not a performance value. Strength, puncture, opening size and permeability are what the design relies on.',
      'ISO and ASTM methods for the "same" property give different numbers (grab vs wide-width tensile, O90 vs AOS, velocity index vs permittivity), so compare only results from the same method.',
      'Check whether a value is a typical value, a minimum average roll value (MARV) or a single result, and whether it is in the machine or cross direction.',
      'Name the property, the method and the required value in your enquiry; a weight alone cannot be checked against a design.',
    ],
    sections: [
      {
        h: 'Why geotextiles are specified by test values',
        p: [
          'Two fabrics of the same weight can behave very differently in the ground. Fibre (PP or polyester), fibre fineness, how hard the web was needle punched and whether the fabric was heat-set all change strength, stretch, pore size and flow. Our [GSM guide](/guides/gsm-in-nonwoven-fabric) explains what weight does and does not tell you.',
          'So a designer specifies the job a geotextile has to do, separation, filtration, drainage, protection or reinforcement, and turns it into properties that a lab can measure. Each property is measured by a written test method, so that two labs testing the same roll should get comparable results. The method matters as much as the number: change the method and the number changes.',
        ],
      },
      {
        h: 'The common tests at a glance',
        table: {
          head: ['Property', 'Common ISO method', 'Common ASTM method', 'Unit', 'What it tells you'],
          rows: [
            ['Mass per unit area (GSM)', 'ISO 9864', 'ASTM D5261', 'g/m²', 'How much fibre is in the fabric; an identity and consistency check'],
            ['Thickness under load', 'ISO 9863-1', 'ASTM D5199', 'mm', 'Bulk of the felt under a small set pressure; matters for cushioning and in-plane flow'],
            ['Wide-width tensile strength and elongation', 'ISO 10319', 'ASTM D4595', 'kN/m, %', 'Strength across a wide strip, per metre of width; used where the fabric carries load'],
            ['Grab tensile strength and elongation', '(no direct ISO equivalent)', 'ASTM D4632', 'N, %', 'Strength of a narrow gripped zone; common in US-style specifications'],
            ['Static puncture (CBR)', 'ISO 12236', 'ASTM D6241', 'N, mm', 'Resistance to a blunt plunger pushed through, like a stone pressed in by load'],
            ['Dynamic perforation (cone drop)', 'ISO 13433', 'n/a', 'mm', 'Size of hole made by a falling cone, like a stone dropped during placing'],
            ['Trapezoidal tear', 'n/a', 'ASTM D4533', 'N', 'Resistance to a tear spreading from a cut or snag during installation'],
            ['Opening size', 'ISO 12956 (O90)', 'ASTM D4751 (AOS, O95)', 'mm', 'Size of the largest pores; decides which soil particles the fabric holds back'],
            ['Water flow through the plane', 'ISO 11058 (velocity index)', 'ASTM D4491 (permittivity)', 'mm/s or l/m²/s; s⁻¹', 'How easily water crosses the fabric'],
            ['Water flow in the plane', 'ISO 12958', 'ASTM D4716', 'm²/s or l/m/s', 'How much water the fabric carries along its own thickness, under pressure'],
            ['UV resistance', 'EN 12224', 'ASTM D4355', '% strength retained', 'How much strength is left after set exposure to light; matters if rolls stay uncovered'],
          ],
        },
        p: [
          'Standards are revised. A specification should name the method and, for public works, the edition its clause refers to; confirm the current edition with your project engineer. BIS also publishes Indian test methods for geotextiles; if a tender cites an IS number, follow that method.',
        ],
      },
      {
        h: 'Mass per unit area and thickness',
        p: [
          'Mass per unit area is measured by cutting a number of specimens of known area from across the roll width, weighing them and averaging. It is the GSM on the label. It tells you whether the roll matches what was ordered and whether production is consistent, but no design is built on GSM alone.',
          'Thickness is measured between two plates under a small, fixed pressure (ISO 9863-1 uses 2 kPa as the reference pressure, and some reports also give thickness at higher pressures). Needle punched felt compresses, so thickness depends on the pressure: always read the pressure with the number. Thickness matters for cushioning a geomembrane and for how much water can flow along the fabric.',
          'A quick GSM check on a sample can be done in your own office; the method is in our [sample testing guide](/guides/how-to-test-a-nonwoven-felt-sample).',
        ],
      },
      {
        h: 'Tensile strength: wide-width vs grab',
        p: [
          'Both tests clamp a strip of fabric and pull it apart until it breaks, recording the peak force and how much it stretched (elongation). The difference is the specimen.',
          'In the wide-width test (ISO 10319, ASTM D4595) the specimen is 200 mm wide and gripped across its full width. The result is given in kN per metre of width, which is how a design that relies on the fabric carrying load expresses strength. Nonwovens tend to narrow ("neck") while stretched; the wide strip limits that.',
          'In the grab test (ASTM D4632) a 100 mm wide specimen is held by jaws only 25 mm wide in the middle, so fibres outside the jaws help carry the load. The result is a force in newtons. It is quick and widely used in specifications that follow US practice, such as AASHTO M288.',
          'The two numbers cannot be converted into each other by a fixed factor. If your specification gives a grab value, ask for a grab result; if it gives kN/m, ask for wide-width.',
        ],
        list: [
          'Machine direction (MD) is along the roll, cross direction (CD) is across it. Needle punched fabric is usually not equal in both, so a report should give both, or state which direction is quoted.',
          'Elongation at break is reported with strength. Nonwovens stretch much more than wovens before breaking; AASHTO M288 classes a geotextile as nonwoven-type at 50% elongation or more. High elongation helps the fabric follow uneven ground without tearing, but it is not the same as reinforcement strength. See [woven vs nonwoven geotextile](/guides/woven-vs-nonwoven-geotextile).',
          'Strength at 2%, 5% or 10% strain is sometimes asked for in reinforcement designs. That is normally a woven or geogrid job.',
        ],
      },
      {
        h: 'Puncture, perforation and tear: surviving installation',
        p: [
          'Many geotextiles do not fail in service; they are damaged while aggregate is dumped and rolled on top of them. Three tests try to imitate that.',
          'The CBR puncture test (ISO 12236, ASTM D6241) clamps a circle of fabric and pushes a flat-ended 50 mm plunger through it at a steady speed. The peak force, usually in newtons or kilonewtons, is the CBR puncture strength, and the plunger travel at that point is reported too. It imitates a stone pressed into the fabric by load. Needle punched nonwovens usually do well here because the felt stretches around the plunger before it breaks.',
          'The cone drop test (ISO 13433) drops a steel cone onto a stretched specimen from a set height and measures the hole. A smaller hole is better. It imitates a sharp stone dropped on the fabric.',
          'The trapezoidal tear test (ASTM D4533) starts a small cut in a specimen and measures the force needed to keep tearing it. It shows how readily a snag during handling spreads.',
          'Where the fabric protects a liner, heavier grades are often specified for puncture and cushioning; the [canal and pond lining guide](/guides/geotextile-canal-pond-lining-india) and [landfill and mining guide](/guides/geotextile-landfill-mining-india) cover those uses.',
        ],
      },
      {
        h: 'Opening size: AOS and O90',
        p: [
          'Opening size is the property that decides filtration: which soil particles the fabric lets pass and which it holds back. A nonwoven has no visible holes, so the pore size is measured indirectly by sieving particles through it.',
          'In the ASTM method (D4751) glass beads of known sizes are dry-sieved through the fabric. The apparent opening size (AOS), also called O95, is the bead size of which 5% or less passes. It is often reported as a US sieve number as well as in millimetres; a higher sieve number means a smaller opening.',
          'In the ISO method (ISO 12956) a graded soil is wet-sieved through the fabric with water, and the characteristic opening size O90 is read from the grading of what passed. O90 and AOS are measured differently and are not the same number, even on the same roll.',
          'For both, a smaller value means finer openings. Smaller is not automatically better: openings that are too fine for the soil can clog, and openings that are too coarse let soil pipe through. The right opening size comes from the grading of the soil at site, which is why designs ask for it.',
        ],
      },
      {
        h: 'Permeability: through the fabric and along it',
        p: [
          'Water flow through the fabric (normal to the plane) is reported in two common ways. ASTM D4491 gives permittivity, in units of s⁻¹: the flow of water per second through a unit area of fabric under a unit head of water (in effect, permeability divided by thickness, so fabrics of different thickness can be compared). ISO 11058 gives the velocity index, often written VH50, the flow velocity in mm/s (or l/m²/s) at a 50 mm head difference. Again, the two are not interchangeable.',
          'Water flow along the fabric (in the plane) is transmissivity or in-plane flow capacity (ISO 12958, ASTM D4716). It is measured under a normal pressure, because flow along a felt drops as it is squeezed. It matters where the geotextile itself acts as a thin drain, for example behind a [retaining wall](/guides/geotextile-retaining-wall-drainage-india). For heavy drainage duty a geocomposite drain is often used instead, and we do not supply those.',
          'Permeability is usually set as "at least" the flow the soil can deliver, with a margin, so the fabric never becomes the bottleneck. The [drainage and erosion control guide](/guides/geotextile-for-drainage-and-erosion-control) explains that balance.',
        ],
      },
      {
        h: 'Durability: UV and chemical exposure',
        p: [
          'Polypropylene and polyester both lose strength in strong sunlight over time, which is why rolls are stored covered and laid fabric is covered within the time the specification allows. UV tests expose specimens to artificial light for a set number of hours and report the percentage of strength retained. Where the fabric meets strongly alkaline ground, such as fresh concrete or lime-treated soil, the polymer choice matters; our [PP vs polyester guide](/guides/polyester-vs-polypropylene-nonwoven) covers the difference. Long-term chemical and oxidation tests exist for landfill and mining designs; your designer will name them if they are needed.',
        ],
      },
      {
        h: 'How to read a geotextile datasheet or test report',
        list: [
          'Method and edition: every value should name its test method. A number with no method cannot be compared with your specification.',
          'Typical, minimum or MARV: a typical (or nominal) value is an average of production. A minimum average roll value (MARV), common in US practice, is a value the average of any roll tested should meet, so it is lower than the typical value. Compare like with like: if your specification lists MARVs, a datasheet of typical values does not answer it.',
          'Direction: MD, CD, or both. If only one is given, ask which.',
          'Mean and spread: a report normally gives the mean of several specimens, and often the standard deviation or coefficient of variation. A wide spread means uneven fabric even if the mean passes.',
          'What was tested: product name, GSM, roll or batch number, sampling date. A report on a different grade, or a report several years old, does not prove the roll on your site.',
          'Who tested: a manufacturer\'s own lab result and a result from an independent laboratory accredited for that test (in India, NABL accreditation to ISO/IEC 17025 is the usual check) carry different weight. Public works often require the independent result; your specification will say.',
          'Conditioning and units: geotextile tests are run after conditioning in a standard atmosphere, and units must match (N vs kN, kN/m vs N/50 mm). Many disputes are unit mistakes.',
        ],
        p: [
          'If a value does not meet the specification, ask what the method was before rejecting the fabric. If the method matches and the value still falls short, the grade is wrong for the job; a heavier grade or a different fabric is the fix, not a different reading of the report.',
        ],
      },
      {
        h: 'What to send with a geotextile enquiry',
        list: [
          'The function: separation, filtration, drainage or protection',
          'Each required property with its test method and value, as written in the specification (for example "CBR puncture, ISO 12236, at least ... N")',
          'Whether values are typical, minimum or MARV, and in which direction',
          'Fibre if fixed (PP or polyester, virgin or recycled), roll width and area to cover',
          'Whether an independent lab report is needed, and for which properties',
        ],
        p: [
          'With these we can tell you which grade to consider and what can be provided for your order, instead of guessing from a GSM. Our [quote guide](/guides/how-to-request-a-nonwoven-felt-quote) lists the rest of what helps.',
        ],
      },
      {
        h: 'What we supply',
        p: [
          'We supply needle punched nonwoven geotextile in PP (virgin or recycled) and polyester, from 100 to 1200 GSM, in rolls 5.0–5.2 m wide, with a standard roll length of 50 m and other lengths on request, at our partner plant, Miracle Nonwoven Industries, Phagi, Jaipur. We do not publish one set of test values for every grade, because the values depend on the fibre and the grade built for your job. Send your specification through the [enquiry form](/contact#enquiry), or see [PP geotextile fabric for civil works](/products/geotextile/pp-geotextile-fabric-for-civil-works). Samples are free, so you can have them tested at a lab of your choice before bulk. For the grades we supply and how an order works, see our [geotextile fabric supplier page for India](/non-woven-geotextile-manufacturer-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'What tests are done on nonwoven geotextile?',
        a: 'The common ones are mass per unit area (GSM), thickness, tensile strength and elongation (wide-width or grab), CBR puncture, opening size (O90 or AOS), and water permeability through and along the fabric. Tear, cone drop and UV resistance are added where installation damage or sunlight is a concern. The specification names which ones apply and by which method.',
      },
      {
        q: 'What is the CBR puncture test for geotextile?',
        a: 'A circle of fabric is clamped and a flat-ended 50 mm plunger is pushed through it at a steady speed. The peak force, in newtons or kilonewtons, is the CBR puncture strength. It imitates a stone pressed into the fabric by load. The usual methods are ISO 12236 and ASTM D6241.',
      },
      {
        q: 'What is AOS in geotextile?',
        a: 'AOS, the apparent opening size or O95, is a measure of the largest pores, found by dry-sieving glass beads of known sizes through the fabric (ASTM D4751). It is the bead size of which 5% or less passes. A smaller AOS means finer openings. The ISO equivalent, O90 by wet sieving (ISO 12956), is measured differently and gives a different number.',
      },
      {
        q: 'What is the difference between grab tensile and wide-width tensile strength?',
        a: 'Grab tensile (ASTM D4632) grips a 25 mm zone in the middle of a 100 mm specimen and reports a force in newtons. Wide-width tensile (ISO 10319, ASTM D4595) grips a 200 mm wide strip across its full width and reports kN per metre. The two cannot be converted by a fixed factor, so test by the method your specification names.',
      },
      {
        q: 'What is permittivity of a geotextile?',
        a: 'Permittivity (ASTM D4491) describes how easily water flows through the fabric, in units of s⁻¹. The ISO method (ISO 11058) reports a velocity index in mm/s at a 50 mm head instead. Both describe flow through the plane; flow along the fabric is a separate property called transmissivity.',
      },
      {
        q: 'What does MARV mean on a geotextile datasheet?',
        a: 'Minimum average roll value. It is a value that the average of tests on any roll should meet, and it sits below the typical production average. US-style specifications such as AASHTO M288 are written in MARVs, so a datasheet that gives only typical values does not show compliance with them.',
      },
      {
        q: 'Can you provide a test report with the geotextile?',
        a: 'Tell us which properties, methods and values your project requires, and whether an independent lab report is needed, and we will confirm what can be provided for your order. Samples are free, so you can also have them tested at a lab of your choice before bulk.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/drainage-soil-erosion-control-geotextile',
      'geotextile/pipeline-cable-protection-geotextile',
    ],
    relatedGuides: ['geotextile-tunnel-waterproofing-protection-india', 'nonwoven-geotextile-guide', 'woven-vs-nonwoven-geotextile', 'geotextile-gsm-for-road-construction-india', 'how-to-test-a-nonwoven-felt-sample'],
  },
  {
    slug: 'geotextile-vs-geomembrane',
    title: 'Geotextile vs geomembrane: what each one does, and when a project needs both',
    seoTitle: 'Geotextile vs Geomembrane: The Difference',
    description:
      'A geotextile lets water through; a geomembrane stops it. A side-by-side table, which jobs need which, why lined works use both, and common mistakes.',
    readMins: 7,
    published: '2026-11-06',
    intro:
      'Geotextile and geomembrane are both rolls of synthetic material laid in the ground, often on the same site and sometimes in the same order, so they are easy to mix up. They do opposite jobs. A geotextile is a fabric that lets water pass while it separates, filters, drains or protects. A geomembrane is a plastic sheet that stops water and other liquids. This guide explains the difference, which jobs need which, and why a lined pond, canal or landfill usually needs both. We supply nonwoven geotextile only, not geomembrane, and say so where it matters below.',
    keyPoints: [
      'Geotextile is permeable: it lets water through and holds soil back. Geomembrane is impermeable: it is the waterproof barrier.',
      'Geotextile is a fabric specified in GSM and test values; geomembrane is a plastic sheet (often HDPE) specified by thickness in millimetres.',
      'Use geotextile alone for drainage, filtration and separation. Use a geomembrane where liquid must be contained, with a nonwoven geotextile under and often over it as a cushion.',
      'No weight of geotextile makes it waterproof; a geomembrane laid without a cushion layer can be punctured by stones.',
    ],
    sections: [
      {
        h: 'The one-line difference',
        p: [
          'A geotextile is meant to pass water. A geomembrane is meant to stop it. Everything else follows from that. If the design wants water to drain away while soil stays in place, it calls for a geotextile. If the design wants water, leachate or another liquid to stay in or stay out, it calls for a geomembrane.',
        ],
      },
      {
        h: 'Side by side',
        table: {
          head: ['', 'Geotextile', 'Geomembrane'],
          rows: [
            ['What it is', 'A fabric of synthetic fibres, nonwoven (needle punched) or woven', 'A continuous plastic sheet'],
            ['Water', 'Permeable: water passes through it, and along a thick nonwoven', 'Impermeable: designed as a barrier to liquids'],
            ['Common materials', 'Polypropylene, polyester', 'HDPE, LLDPE, PVC and other polymers'],
            ['How it is specified', 'Mass per unit area (GSM) plus strength, puncture, opening size and permeability', 'Thickness in mm plus density, tensile, puncture and other sheet properties'],
            ['Main jobs', 'Separation, filtration, drainage, protection, reinforcement (woven)', 'Containment and waterproofing'],
            ['Joints on site', 'Overlapped, or sewn where the design requires', 'Welded (fusion or extrusion) and tested, so the barrier is continuous'],
            ['Typical places', 'Roads, railways, drains, retaining walls, slopes, under paving', 'Ponds, canals, reservoirs, landfills, tailings, tunnels, secondary containment'],
            ['Do we supply it?', 'Yes, nonwoven', 'No'],
          ],
        },
        p: [
          'Because they are specified so differently, the two cannot be compared by weight or by price per square metre. A geomembrane is measured in millimetres of thickness; a geotextile in grams per square metre and test values. Our [geotextile test methods guide](/guides/geotextile-test-methods-explained) explains the fabric values.',
        ],
      },
      {
        h: 'Which jobs need which',
        list: [
          'Drainage behind a retaining wall, around a pipe drain or under a sports field: geotextile only. Water must get out. See [retaining wall drainage](/guides/geotextile-retaining-wall-drainage-india).',
          'Separation under a road, yard or railway ballast: geotextile only. See [road construction](/guides/geotextile-for-road-construction).',
          'Erosion control under stone pitching or gabions: geotextile only, as a filter. See [gabions and stone pitching](/guides/geotextile-gabion-stone-pitching-india).',
          'Farm ponds, water tanks, reservoirs and lined canals: geomembrane as the barrier, with nonwoven geotextile as the cushion. See [canal and pond lining](/guides/geotextile-canal-pond-lining-india).',
          'Landfill cells, leachate ponds and mine tailings: geomembrane in a designed liner system, with geotextile for protection, filtration and separation. See [landfill and mining](/guides/geotextile-landfill-mining-india).',
          'Green roofs and terrace gardens: a waterproofing layer on the slab, with a nonwoven geotextile protecting it and filtering the soil above the drainage layer. See [green roofs](/guides/geotextile-green-roof-terrace-garden-india).',
          'Tunnels: a waterproofing membrane, usually with a nonwoven fleece behind it against the rough rock or shotcrete. The design sets both.',
        ],
      },
      {
        h: 'Why lined works use both',
        p: [
          'A geomembrane is only as good as the surface it rests on and the material placed on it. Subgrades hold stones, roots and hard clods however well they are trimmed, and cover soil or stone on top adds more. Under load these press into the sheet, and a single puncture lets the liquid through.',
          'A thick needle punched nonwoven laid under the geomembrane spreads those point loads, so the sheet is not pierced. Another layer is often laid on top before the cover soil or stone, for the same reason. In some systems the geotextile also drains gas or water from under the liner, or acts as a filter above it. The usual build-up, from the bottom, is: prepared subgrade, nonwoven geotextile, geomembrane, nonwoven geotextile, cover. Your drawing decides the actual layers.',
          'Protection layers are often specified heavier than separation or drainage layers, because their job is to resist puncture. The design sets the grade, sometimes by a puncture or protection test rather than by GSM alone.',
        ],
      },
      {
        h: 'Common mistakes',
        list: [
          'Using a geotextile to stop water. Even the heaviest nonwoven is permeable by design; it will not hold water in a pond or canal.',
          'Laying a geomembrane straight on the subgrade, with no cushion layer, to save cost. Stones and roots then puncture it under load.',
          'Choosing the cushion by price per square metre instead of the protection value the design needs.',
          'Covering a membrane with sharp stone directly. The upper protection layer is there for a reason.',
          'Asking for "geotextile membrane" in an enquiry. The phrase is used for both products; say whether you need the waterproof sheet or the fabric.',
        ],
      },
      {
        h: 'Geosynthetic clay liners and composites',
        p: [
          'Two other products sit between the two. A geosynthetic clay liner (GCL) is a layer of bentonite clay held between geotextiles; when wet the clay swells and forms a low-permeability barrier. A geocomposite bonds a geotextile to a drainage core or to a membrane, so two functions come in one roll. Both are designed products. We supply neither, but our nonwoven is often used as the separate cushion, filter or separation layer next to them.',
        ],
      },
      {
        h: 'What to tell a supplier',
        list: [
          'Which product you need: the waterproof geomembrane, the geotextile fabric, or both',
          'For the geotextile: its job (cushion, filter, separator), the GSM or test values in the design, fibre if fixed, and the area',
          'For the geomembrane: ask a geomembrane supplier for thickness, polymer and welding; we do not supply it',
          'The build-up drawing, so the geotextile grade matches the layer it sits in',
        ],
      },
      {
        h: 'What we supply',
        p: [
          'We supply needle punched nonwoven geotextile in PP (virgin or recycled) and polyester, from 100 to 1200 GSM, in rolls 5.0–5.2 m wide, with a standard roll length of 50 m and other lengths on request. It is used as the cushion, protection, filter and separation layer around geomembranes as well as on its own. We do not supply geomembrane, GCL or geocomposites. See [PP geotextile fabric for civil works](/products/geotextile/pp-geotextile-fabric-for-civil-works), or send your build-up through the [enquiry form](/contact#enquiry). Samples are free. What we supply, and what we do not, is set out on the [non woven geotextile manufacturer page](/non-woven-geotextile-manufacturer-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the difference between geotextile and geomembrane?',
        a: 'A geotextile is a permeable fabric: it lets water pass while it separates, filters, drains or protects. A geomembrane is an impermeable plastic sheet, often HDPE, used to contain or keep out water and other liquids.',
      },
      {
        q: 'Is geotextile waterproof?',
        a: 'No. A geotextile is permeable by design, whatever its weight. For waterproofing you need a geomembrane or another barrier; the geotextile then protects it.',
      },
      {
        q: 'Why is geotextile laid under a geomembrane?',
        a: 'As a cushion. A thick nonwoven spreads the load from stones and roots in the subgrade so they do not puncture the membrane. A second layer is often laid on top before the cover. See our [canal and pond lining guide](/guides/geotextile-canal-pond-lining-india).',
      },
      {
        q: 'Which is used in a pond liner, geotextile or geomembrane?',
        a: 'Both. The geomembrane holds the water; a nonwoven geotextile under it, and often over it, protects it from puncture. The design sets the membrane thickness and the geotextile grade.',
      },
      {
        q: 'How is geomembrane thickness different from geotextile GSM?',
        a: 'Geomembrane is specified by sheet thickness in millimetres. Geotextile is specified by mass per unit area in g/m² together with strength, puncture, opening size and permeability values. The two numbers measure different things and cannot be compared.',
      },
      {
        q: 'Do you supply geomembrane?',
        a: 'No. We supply needle punched nonwoven geotextile only, used as the protection, filter and separation layer with a geomembrane. The membrane itself comes from a geomembrane supplier.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/drainage-soil-erosion-control-geotextile',
      'geotextile/pipeline-cable-protection-geotextile',
    ],
    relatedGuides: ['how-long-does-geotextile-last', 'geotextile-canal-pond-lining-india', 'geotextile-landfill-mining-india', 'woven-vs-nonwoven-geotextile', 'geotextile-test-methods-explained'],
  },
  {
    slug: 'felt-thickness-vs-gsm',
    title: 'Felt thickness vs GSM: how weight, thickness and density relate',
    seoTitle: 'Felt Thickness vs GSM (with Density Calculator)',
    description:
      'How GSM and thickness relate in needle punched felt and geotextile: density = GSM ÷ thickness, why it varies, how thickness is measured, and a free calculator.',
    readMins: 6,
    published: '2026-12-10',
    intro:
      'Buyers often ask "how thick is 300 GSM felt?" There is no fixed answer, because GSM is weight and thickness is a separate measurement. What links them is density, and one line of arithmetic turns any two of the three into the third. This page gives that line, a calculator, the reasons the same GSM can come out at different thicknesses, and how to write both numbers into a specification.',
    keyPoints: [
      'GSM is weight per square metre; thickness is in millimetres; density links them.',
      'Bulk density in kg/m³ = GSM ÷ thickness in mm. A 300 GSM felt that measures 3 mm is 100 kg/m³.',
      'The same GSM can be thin and firm or thick and soft, depending on fibre, needling and finish.',
      'Thickness changes with the pressure it is measured under, so name the method and the pressure.',
    ],
    sections: [
      {
        h: 'GSM, thickness and density calculator',
        tool: 'density-calculator',
        p: [
          'Enter the GSM and a measured thickness. The calculator gives the bulk density, the share of the felt that is fibre and the share that is air, and the thickness another GSM would have at the same density. It is arithmetic on your figures, not a property of any one felt.',
        ],
      },
      {
        h: 'The one line that links them',
        p: [
          'GSM is grams per square metre. Divide it by the thickness and you get mass per volume. Because 1 g/m² spread over 1 mm is 1 kg/m³, the units fall out neatly: bulk density in kg/m³ is simply GSM divided by the thickness in millimetres. Turn it round and you get the other two.',
        ],
        list: [
          'Density (kg/m³) = GSM ÷ thickness (mm)',
          'Thickness (mm) = GSM ÷ density (kg/m³)',
          'GSM = density (kg/m³) × thickness (mm)',
          'Example: 300 GSM at 3 mm = 100 kg/m³. The same 300 GSM at 2 mm = 150 kg/m³: same weight, firmer felt',
        ],
      },
      {
        h: 'How much of a felt is air',
        p: [
          'A needle punched felt is mostly air between the fibres. Divide the bulk density by the density of the fibre itself to get the share that is fibre. Polyester fibre is about 1,380 kg/m³ and polypropylene about 910 kg/m³ (see [polyester vs polypropylene](/guides/polyester-vs-polypropylene-nonwoven)).',
          'A polyester felt at 100 kg/m³ is therefore about 7% fibre and 93% air by volume. That open structure is what lets felt cushion, filter, drain and absorb sound, and it is also why the thickness reading moves when you press on it.',
        ],
        table: {
          head: ['Bulk density', 'Polyester: fibre share', 'Polypropylene: fibre share', 'How it tends to feel'],
          rows: [
            ['50 kg/m³', 'about 3.6%', 'about 5.5%', 'Soft, lofty, compresses easily'],
            ['100 kg/m³', 'about 7.2%', 'about 11%', 'Medium body'],
            ['200 kg/m³', 'about 14.5%', 'about 22%', 'Firm, dense'],
          ],
        },
      },
      {
        h: 'Why the same GSM comes out at different thicknesses',
        list: [
          'Needling: more needle punches per square centimetre, or deeper needling, pack the fibres tighter and make the felt thinner and firmer at the same weight. See [needle punched vs thermal bonded](/guides/needle-punched-vs-thermal-bonded-nonwoven)',
          'Fibre: polypropylene is lighter than polyester, so at the same GSM and the same packing it fills more volume',
          'Fibre fineness and crimp: finer and more crimped fibre holds more loft',
          'Finishing: calendering or heat-setting presses the surface and reduces thickness; a thermal bonded felt sets its loft with heat',
          'Recovery after rolling: a felt wound tight on a roll can read thinner straight off the roll than after it has relaxed',
        ],
        p: [
          'So a thickness figure without the weight, or a weight without the thickness, does not describe a felt. The pair does, along with the fibre.',
        ],
      },
      {
        h: 'Thickness depends on how it is measured',
        p: [
          'A felt is compressible, so its thickness is always "thickness under some pressure". The standards fix that pressure so two laboratories get the same reading. For nonwovens, ISO 9073-2 sets the method, with a separate procedure for bulky nonwovens, defined as those that compress by 20% or more when the pressure rises from 0.1 to 0.5 kPa. For geotextiles, ISO 9863-1 measures thickness at 2 kPa as the standard reading, and ASTM D5199 is the common US method; designs sometimes also ask for thickness at higher pressures. See [geotextile test methods explained](/guides/geotextile-test-methods-explained).',
          'For a quick check at your own desk, measure several points with the same light pressure each time and compare like with like. A reading taken by squeezing with calipers will be thinner than a standard reading. Our [sample checking guide](/guides/how-to-test-a-nonwoven-felt-sample) sets out a simple routine.',
        ],
      },
      {
        h: 'Which number to specify',
        table: {
          head: ['Use', 'Number that matters most', 'Why'],
          rows: [
            ['Geotextile for roads, drainage and lining', 'GSM with the design properties', 'Designs specify mass per area, strength, puncture and permeability; thickness is a check. See [geotextile GSM for road construction](/guides/geotextile-gsm-for-road-construction-india)'],
            ['Acoustic and thermal felt', 'Thickness and density', 'Sound absorption and insulation follow thickness and how open the felt is'],
            ['Padding, underlay and packaging felt', 'Thickness and how firm it feels', 'The part has a gap to fill and a load to cushion'],
            ['Felt moulded or laminated into parts', 'GSM, thickness and density together', 'All three change how the felt forms in the tool'],
          ],
        },
        p: [
          'Whichever leads, write all three with tolerances, the fibre, and the method and pressure for thickness. Then the sample and the bulk can be checked against the same numbers.',
        ],
      },
      {
        h: 'What to send us',
        list: [
          'The application, and what the felt has to do',
          'Target GSM with a tolerance',
          'Target thickness with a tolerance, and the method or pressure you measure it under',
          'Fibre: polyester, polypropylene or a blend',
          'Width, roll length and colour',
          'A sample of the felt you use now, if you have one: we can measure it and match it',
        ],
        p: [
          'We supply felt and geotextile from 100 to 1200 GSM, with thickness and density set for each order. Send the figures through the [enquiry form](/contact#enquiry). For what the weight number means on its own, see [GSM in nonwoven fabric](/guides/gsm-in-nonwoven-fabric).',
        ],
      },
    ],
    faqs: [
      {
        q: 'How thick is 300 GSM felt?',
        a: 'It depends on the density. At 100 kg/m³ it is about 3 mm; at 150 kg/m³ about 2 mm; at 60 kg/m³ about 5 mm. The fibre, the needling and the finish set the density, so measure a sample or specify the thickness you need.',
      },
      {
        q: 'How do I convert GSM to thickness?',
        a: 'You need the density. Thickness in mm = GSM ÷ density in kg/m³. Without the density there is no single conversion, because the same GSM can be made thin and firm or thick and soft.',
      },
      {
        q: 'How do I calculate the density of a felt?',
        a: 'Divide the GSM by the thickness in millimetres. The answer is the bulk density in kg/m³. For example 400 GSM at 4 mm is 100 kg/m³.',
      },
      {
        q: 'Does a higher GSM always mean a thicker felt?',
        a: 'Only if the density stays the same. A heavier felt is often needled harder, so it can be denser and not much thicker. Compare GSM and thickness together.',
      },
      {
        q: 'Why does my thickness reading differ from the specification?',
        a: 'Usually the pressure. Felt compresses, so a reading under a heavier foot or a squeeze with calipers comes out thinner. Measure by the method named in the specification, at several points, after the felt has relaxed off the roll.',
      },
      {
        q: 'Can you make a felt to a set GSM and thickness?',
        a: 'Yes. GSM, thickness and density are set for each order across our 100–1200 GSM range. Send both figures with tolerances, or a sample to match.',
      },
      {
        q: 'How thick is nonwoven geotextile?',
        a: 'A needle punched nonwoven geotextile is much thicker than a woven one of the same weight, and it gets thicker as the GSM goes up. The exact figure depends on the fibre and how hard it is needled, and geotextile thickness is read under a set pressure named in the test method, so compare readings taken the same way. Confirm the thickness of a grade against a sample; the [geotextile test methods guide](/guides/geotextile-test-methods-explained) explains the measurement.',
      },
    ],
    relatedProducts: [
      'industrial/customised-nonwoven-solutions',
      'automotive/acoustic-thermal-insulation-felt',
      'industrial/flooring-underlay-felt',
    ],
    relatedGuides: [
      'gsm-in-nonwoven-fabric',
      'how-to-test-a-nonwoven-felt-sample',
      'polyester-vs-polypropylene-nonwoven',
      'needle-punched-vs-thermal-bonded-nonwoven',
      'airlay-vs-needle-punch-nonwoven',
    ],
  },
  {
    slug: 'how-long-does-geotextile-last',
    title: 'How long does nonwoven geotextile last? What decides its life',
    seoTitle: 'How Long Does Geotextile Last? What Decides It',
    description:
      'What decides the life of a nonwoven geotextile: polymer, sunlight before cover, soil chemistry and temperature, damage when laid, and how durability is tested.',
    readMins: 7,
    published: '2026-12-12',
    intro:
      '"How many years will this geotextile last?" is a fair question with no single number for an answer. A buried, well-covered geotextile in ordinary soil can outlast the road above it; the same fabric left in the sun for a season can be weak before it is ever covered. This page sets out what actually decides the life, how durability is tested and declared, and what to put in a specification. It does not promise a number of years for any fabric, ours included: that figure comes from the design and from tests on the specific product.',
    keyPoints: [
      'Sunlight before cover is the biggest risk. Once buried, a polymer geotextile is protected from it.',
      'Polypropylene can oxidise and polyester can hydrolyse; soil pH and temperature decide how fast.',
      'Durability is declared for set conditions, typically natural soil with pH 4 to 9 and soil temperature up to 25 °C.',
      'Damage during laying and compaction often shortens life more than slow ageing does.',
    ],
    sections: [
      {
        h: 'The short answer',
        p: [
          'A geotextile does not wear out on a calendar. It loses strength through a few known mechanisms, each with a cause you can control or design for: ultraviolet light, oxidation, hydrolysis, and mechanical damage. Remove the sunlight by covering it, keep it within the chemistry and temperature its polymer suits, and lay it without tearing it, and the fabric is expected to last the design life the project sets. That is why durability is written as conditions plus tests, not as a promise of years.',
        ],
      },
      {
        h: 'What shortens the life of a geotextile',
        table: {
          head: ['Cause', 'What happens', 'Which polymer', 'How it is controlled'],
          rows: [
            ['Sunlight (UV)', 'Fibres lose strength while the fabric lies exposed', 'Both; polypropylene more', 'Store rolls wrapped, cover laid fabric within the allowed exposure time, UV stabiliser where the design needs it'],
            ['Oxidation', 'Slow chemical ageing, faster when warm', 'Polypropylene', 'Antioxidant stabilisation, tested by oxidation screening'],
            ['Hydrolysis', 'Water breaks polymer chains, much faster in alkaline conditions', 'Polyester', 'Keep polyester away from high pH, such as fresh concrete or lime-treated soil'],
            ['Laying damage', 'Holes and tears from stone, plant and compaction', 'Both', 'Enough weight and puncture strength for the fill, careful placement'],
            ['Microbes and rot', 'Little effect on PP and PET', 'Neither in normal soil', 'Tested where a design asks for it'],
          ],
        },
        p: [
          'For the fibre side of this, see [polyester vs polypropylene](/guides/polyester-vs-polypropylene-nonwoven).',
        ],
      },
      {
        h: 'Sunlight: the risk before it is buried',
        p: [
          'Most of the strength a geotextile loses in its life can be lost on site, before it is covered. Ultraviolet light breaks down the polymer at the surface of the fibres, and a thin nonwoven has a lot of surface. Polypropylene is the more sensitive of the two common polymers.',
          'So specifications set a maximum exposure time between unrolling and covering, and the product declaration states the time the fabric is suited to, based on an accelerated weathering test (EN 12224 in Europe; ASTM D4355 is the common US test). As one example from that system, a fabric that keeps more than 80% of its strength in the weathering test is declared for up to a month of exposure; lower results mean shorter times. Where there is no site-specific data, some manufacturers recommend no more than about 14 days between laying and cover. On site: keep rolls wrapped and off the ground, unroll only what can be covered the same day or soon after, and cover within the time your specification allows. The [installation guide](/guides/how-to-install-nonwoven-geotextile) covers handling and cover.',
        ],
      },
      {
        h: 'Underground: chemistry and temperature',
        p: [
          'Once covered, the geotextile is out of the light and ageing slows down sharply. What remains is chemistry, and temperature speeds all of it.',
          'Polypropylene resists acids and alkalis well, which is why it is common in geotextile, but it can oxidise slowly; antioxidants in the polymer hold this back, and an oxidation screening test (EN ISO 13438) checks them. Polyester does not oxidise in the same way, but it hydrolyses, and the rate climbs in alkaline water. Natural soils usually fall between pH 4 and pH 9, and pH 9 is generally treated as the upper limit for polyester; next to fresh concrete or lime the pH can be well above that.',
          'This is why durability statements for geotextiles are usually written for "natural soil with a pH between 4 and 9 and a soil temperature up to 25 °C". Outside those conditions, such as landfill leachate, mine tailings, hot climates near the surface or contact with cement, the design should ask for test evidence for that environment. See [geotextile for landfill and mining](/guides/geotextile-landfill-mining-india).',
        ],
      },
      {
        h: 'Damage when it is laid',
        p: [
          'A hole made by a sharp stone on day one is permanent. Installation damage from dumping coarse fill, running plant over a thin cover or compacting angular stone directly on the fabric often matters more than decades of slow ageing. The answer is the right grade for the fill and the subgrade, and placing the fill rather than dropping it. Puncture and tear values in the design are there for this reason; see [geotextile GSM for road construction](/guides/geotextile-gsm-for-road-construction-india) and [geotextile test methods explained](/guides/geotextile-test-methods-explained).',
        ],
      },
      {
        h: 'How durability is tested and declared',
        p: [
          'In the European system, a geotextile declared for use in roads, drainage, earthworks or erosion control carries a durability statement based on a set of tests. The product standards group designs by required service life, for example up to 25, 50 or 100 years, and the tests needed rise with it.',
        ],
        list: [
          'Weathering (EN 12224): sets the allowed exposure time before cover',
          'Oxidation (EN ISO 13438): for polypropylene and other polyolefins',
          'Hydrolysis (EN 12447): for polyester',
          'Microbiological resistance (EN 12225): where the design calls for it',
          'Guidance on the whole subject: ISO/TR 13434, guidelines on the durability of geotextiles',
        ],
      },
      {
        h: 'What to write in the specification',
        list: [
          'The design life of the work, as the engineer sets it',
          'The polymer, or the conditions that decide it: soil pH, contact with concrete or lime, temperature',
          'The maximum exposure time between laying and cover',
          'Any test evidence the design needs for durability, by method',
          'The weight, puncture and strength values for the fill and subgrade',
        ],
        p: [
          'We supply needle punched nonwoven geotextile in polypropylene and polyester, 100–1200 GSM, in 5.0–5.2 m widths. Send the specification, including the site conditions above, through the [enquiry form](/contact#enquiry), and we will confirm the material and what test documentation we can supply for it. For the full picture of the material, see the [nonwoven geotextile guide](/guides/nonwoven-geotextile-guide). Buyers comparing geotextile suppliers in India can find our range and terms on the [geotextile manufacturer page](/non-woven-geotextile-manufacturer-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'How long does nonwoven geotextile last?',
        a: 'There is no single number. Covered and buried in ordinary soil, within the conditions its polymer suits, a geotextile is expected to last the design life the project sets. Long exposure to sunlight, aggressive chemistry, high temperature or damage when laid can shorten it a great deal.',
      },
      {
        q: 'How long can geotextile be left in the sun?',
        a: 'Only as long as the specification and the product declaration allow, usually days to weeks, not months. The allowed time follows from an accelerated weathering test. Unroll only what you can cover soon.',
      },
      {
        q: 'Does geotextile rot in the ground?',
        a: 'No. Polypropylene and polyester do not rot in normal soil. Their slow ageing underground is chemical, oxidation for PP and hydrolysis for polyester, and it is slow in ordinary soil temperatures and pH.',
      },
      {
        q: 'Is polyester or polypropylene geotextile more durable?',
        a: 'It depends on the site. Polypropylene suits a wide pH range, including alkaline conditions, but is more sensitive to sunlight. Polyester handles sunlight better but should not be used in strongly alkaline conditions such as next to fresh concrete.',
      },
      {
        q: 'What do the 25, 50 or 100 year figures mean?',
        a: 'They are design service lives that a product can be declared for after the durability tests for that life, under stated conditions, typically natural soil with pH 4 to 9 and up to 25 °C. They are not a guarantee for any site outside those conditions.',
      },
      {
        q: 'Can you guarantee a number of years?',
        a: 'No. The life follows from the design, the site conditions and the way the fabric is laid. We confirm the material against your specification and supply the test documentation we can for it.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/drainage-soil-erosion-control-geotextile',
      'geotextile/pipeline-cable-protection-geotextile',
    ],
    relatedGuides: [
      'polyester-vs-polypropylene-nonwoven',
      'how-to-install-nonwoven-geotextile',
      'geotextile-test-methods-explained',
      'nonwoven-geotextile-guide',
    ],
  },
  {
    slug: 'gsm-to-oz-geotextile-conversion',
    title: 'GSM to oz per square yard: geotextile and felt weight conversion',
    seoTitle: 'GSM to oz/yd² Converter for Geotextile and Felt',
    description:
      'Convert GSM to ounces per square yard and back for geotextile and felt, with a free converter, a conversion table, and roll sizes in feet, yards and pounds.',
    readMins: 4,
    published: '2026-12-14',
    intro:
      'Metric buyers write fabric weight in GSM, grams per square metre. American buyers and many US specifications and catalogues write it in ounces per square yard: "6 oz" or "8 oz" geotextile. The two describe the same thing in different units. This page converts them both ways, lists the common values, and converts a whole roll into feet, square yards and pounds.',
    keyPoints: [
      '1 oz/yd² = 33.906 g/m², so multiply ounces by 33.9 to get GSM.',
      '1 GSM = 0.0295 oz/yd², so divide GSM by 33.9 to get ounces.',
      '8 oz geotextile is about 271 GSM; 200 GSM is about 5.9 oz.',
      'Weight is not the whole specification: US geotextile specifications set strength and other properties too.',
    ],
    sections: [
      {
        h: 'GSM and oz/yd² converter',
        tool: 'unit-converter',
        p: [
          'Type in either weight box and the other updates. Add the roll width and length in metres to see the roll in feet, square yards and pounds.',
        ],
      },
      {
        h: 'The conversion',
        p: [
          'An ounce is 28.3495 g and a square yard is 0.8361 m². Dividing one by the other gives the factor: 1 oz/yd² = 33.906 g/m². The factor is exact to the precision shown, because both units are defined exactly in metric.',
        ],
        list: [
          'GSM = oz/yd² × 33.906',
          'oz/yd² = GSM ÷ 33.906',
          'Example: 8 oz/yd² × 33.906 = 271.2 GSM',
          'Example: 300 GSM ÷ 33.906 = 8.85 oz/yd²',
        ],
      },
      {
        h: 'Ounces to GSM: common geotextile weights',
        table: {
          head: ['oz/yd²', 'GSM (g/m²)'],
          rows: [
            ['3 oz', '101.7'],
            ['4 oz', '135.6'],
            ['5 oz', '169.5'],
            ['6 oz', '203.4'],
            ['8 oz', '271.2'],
            ['10 oz', '339.1'],
            ['12 oz', '406.9'],
            ['16 oz', '542.5'],
          ],
        },
      },
      {
        h: 'GSM to ounces',
        table: {
          head: ['GSM (g/m²)', 'oz/yd²'],
          rows: [
            ['100', '2.95'],
            ['150', '4.42'],
            ['200', '5.90'],
            ['250', '7.37'],
            ['300', '8.85'],
            ['400', '11.80'],
            ['500', '14.75'],
            ['600', '17.70'],
            ['800', '23.59'],
            ['1000', '29.49'],
            ['1200', '35.39'],
          ],
        },
        p: [
          'Our needle punched felt and geotextile run from 100 to 1200 GSM, which is about 3 to 35 oz/yd².',
        ],
      },
      {
        h: 'Roll sizes in feet and yards',
        table: {
          head: ['Metric', 'US units'],
          rows: [
            ['5.0 m wide', 'about 16.4 ft'],
            ['5.2 m wide', 'about 17.1 ft'],
            ['50 m long', 'about 164 ft (54.7 yd)'],
            ['100 m long', 'about 328 ft (109.4 yd)'],
            ['5.2 m × 50 m = 260 m²', 'about 311 yd²'],
          ],
        },
        p: [
          'Our standard roll is 5.0–5.2 m wide and 50 m long, with other lengths on request. For roll weight and coverage in metric, use the [geotextile roll calculator](/guides/geotextile-roll-weight-and-coverage); for shipping, the [rolls per container calculator](/guides/rolls-per-container-nonwoven-felt-india).',
        ],
      },
      {
        h: 'Two traps when comparing weights',
        list: [
          'Per square yard or per linear yard: some textiles are quoted in ounces per linear yard, the weight of one yard of the full width. That number changes with the width, so convert it to a per-area weight first',
          'Nominal or minimum: a catalogue weight is usually nominal. Specifications that set minimum values, such as the minimum average roll values used in the US, are a different kind of number. Compare like with like',
        ],
      },
      {
        h: 'Weight is not the whole specification',
        p: [
          'In the US, highway work commonly follows AASHTO M288, which sets geotextile requirements by survivability class and function through strength, puncture, opening size and permeability values, not by weight alone. Two fabrics of the same ounce weight can perform differently. Send the property values your specification asks for along with the weight; our [geotextile test methods guide](/guides/geotextile-test-methods-explained) explains what they mean. For North American buying, see [North America](/exports/north-america-nonwoven-felt-supplier).',
          'Tell us whether your drawing uses GSM or oz/yd², and we will quote in both through the [enquiry form](/contact#enquiry). Range, ordering and samples are on our [geotextile manufacturer and supplier page](/non-woven-geotextile-manufacturer-india).',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I convert oz/yd² to GSM?',
        a: 'Multiply by 33.906. For example, 6 oz/yd² × 33.906 = 203.4 GSM.',
      },
      {
        q: 'How do I convert GSM to oz/yd²?',
        a: 'Divide by 33.906. For example, 200 GSM ÷ 33.906 = 5.90 oz/yd².',
      },
      {
        q: 'What is 8 oz geotextile in GSM?',
        a: 'About 271 GSM (8 × 33.906 = 271.2).',
      },
      {
        q: 'What is 4 oz geotextile in GSM?',
        a: 'About 136 GSM (4 × 33.906 = 135.6).',
      },
      {
        q: 'Is 300 GSM the same as 9 oz?',
        a: 'Close. 300 GSM is 8.85 oz/yd²; 9 oz/yd² is 305.2 GSM.',
      },
      {
        q: 'Can you supply geotextile specified in ounces?',
        a: 'Yes. We supply it to the weight in GSM that matches your ounce figure, and quote in both units. Send the property values your specification asks for as well.',
      },
    ],
    relatedProducts: [
      'geotextile/pp-geotextile-fabric-for-civil-works',
      'geotextile/drainage-soil-erosion-control-geotextile',
      'industrial/customised-nonwoven-solutions',
    ],
    relatedGuides: [
      'gsm-in-nonwoven-fabric',
      'geotextile-roll-weight-and-coverage',
      'geotextile-test-methods-explained',
      'felt-thickness-vs-gsm',
    ],
  },
];

export const guideBySlug = (slug) => guides.find((g) => g.slug === slug) || null;
