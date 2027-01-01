# SEO log (Kiran Nonwovens)

One entry per session: date, what changed, what is pending. Newest first.
Daily routine: KIRAN-SEO-PLAYBOOK.md (from 26 Oct 2026). Older notes: SEO-ROUTINE.md.

**Tech stack:** React 19 + Vite 8 SPA in `client/`, prerendered to static HTML by
`client/scripts/prerender.mjs` (also writes `sitemap.xml` and `robots.txt`; `<lastmod>` comes from
each page's data). Pages: `client/src/pages/*.jsx`. Guides: `client/src/data/guides.js` (rendered by
`pages/Guide.jsx`). Titles/descriptions/category copy and FAQs: `client/src/data/seo.js`; meta tags
and JSON-LD via `components/Seo.jsx` + helpers in `src/lib.js`. Products and areas come from the
live API (MongoDB, `server/`) with `data/catalog.js` as fallback. Updates are added in /hq.
Build: `ALLOW_LOCAL_BUILD=1 npm run build` then `npm run smoke` in `client/`. Deploy: GitHub
Actions `.github/workflows/deploy.yml` on push to main and daily at 19:00 IST; IndexNow pings Bing.
Note: a local build writes `localhost` into robots.txt/sitemap (no VITE_SITE_URL); the deployed
build uses the real domain (checked live 26 Oct).

## 31 Dec 2026 (audit fixes from the owner's SEO audit report, score 79/100)

**Changed (PR, not merged)**
- Home: a large H1 "Needle Punched Felt & Geotextile Exporter, Jaipur, India" with
  "100 – 1200 GSM, rolls 5.0 – 5.2 m wide, made to your specification." under it (the small
  label stays as a <p>). Home title now "Nonwoven Felt & Geotextile Exporter, India | Kiran
  Nonwovens" (60 chars). Intro says Kiran Nonwovens supplies and exports material produced at
  the partner's plant, Miracle Nonwoven Industries, Phagi, Jaipur.
- Product pages: a line naming the partner plant (linked to /manufacturing) and the sample
  offer; Product schema now has manufacturer = Miracle Nonwoven Industries (brand stays Kiran
  Nonwovens) and the product image.
- Titles: the brand is added only when the whole title fits in 60 characters; otherwise the
  page's own words are kept. Smoke now fails a title over 60 (entities counted as one character).
  This reverses the 26 Oct backlog note, on the audit's advice.
- Internal links: every product page lists up to 8 buyer guides that name it (spread so a guide
  shown on one product goes to the next product that names it); every guide links its product
  page at the top of the body. 14 low-linked guides added to the related lists of close guides.
  Lowest guide now has 5 internal links (was 4); 2 guides at 5, the rest 6+.
- Images: product and business-area photos also as WebP (all 120 KB or less, 900 / 1100 px
  wide), used by the local catalogue; JPGs kept. Pictures have width/height; the product photo
  loads first. Home videos re-encoded: hero.mp4 3.9 MB to 1.1 MB, manufacturing.mp4 4.1 MB to
  1.1 MB, the two -mobile clips about 1.1 MB each. The manufacturing video was already lazy.

**Not done (needs the owner)**
- Quality and proof page: plant photos, test reports, registration details, customer stories.
- Author page for Rajneesh Sharma: role, experience, photo.
- sameAs in Organization markup: only after real profiles exist (GBP, LinkedIn, IndiaMART...).
- http://www double redirect: the app already does one 301; the first hop is Hostinger's Force
  HTTPS setting.
- Products in MongoDB still hold their old text and .jpg paths until re-seeded or edited in /hq;
  the prerendered HTML uses the local catalogue.
- Category page merge (/business-areas/* into /products/*) and the two-month pause on new
  guides: left for the owner to decide.

## 31 Dec 2026 (author name)

- Owner correction: the guide author is **Rajneesh Sharma** (not "Ranjeet Sharma"). Changed the
  byline and Article author in `pages/Guide.jsx` (all 66 guides) and the off-page drafts in
  `offpage/`. The 29 Oct entry below keeps the old spelling as history.

## 31 Dec 2026 (partner wording in guides, audit item 1)

- "We make / we produce / we do not make" became "we supply / we do not supply" across guides
  (131), landing pages (17), product buying notes (5), seo.js (3) and three page headings (159 in
  all). "We make no fire claim" stays as it is.
- Every guide now says once, above the product link: "Produced at our manufacturing partner's
  plant: Miracle Nonwoven Industries, Phagi, Jaipur." (Hindi guides in Hindi), linked to
  /manufacturing.

## 1 Jan 2027 (Friday: page upgrade 1 of the 2027 plan)

- /non-woven-geotextile-manufacturer-india upgraded for overseas buyers. Under "How an order
  works": a "Buying nonwoven geotextile from outside India" block (specification and free sample,
  test method, trade terms, container loading, HS code, documents, each linking its guide), an
  ISO / EN vs ASTM test-method table (same pairs as the test methods guide), and GSM in oz/yd²
  (150 → 4.4, 200 → 5.9, 300 → 8.8, 400 → 11.8; 1 oz/yd² = 33.906 g/m²).
- Two FAQs added (shipping outside India; which test method) and two questions now say
  "supply" instead of "make". No new claim: no MOQ, price, lead time or certificate.

## Upgrade progress (2027 plan, Tue/Fri)

- [x] 1. /non-woven-geotextile-manufacturer-india (1 Jan)
- [ ] 2. /needle-punched-felt-india
- [ ] 3. /filter-felt-manufacturer-india
- [ ] 4. /automotive-felt-manufacturer-india
- [ ] 5. /polyester-felt-manufacturer-india
- [ ] 6–11. export region pages, one per run
- [ ] 12+. top guides by Search Console impressions

## Pending for owner
- [ ] Search Console: paste last 28 days (Queries + Pages: clicks, impressions, CTR, position) for the Monday review
- [ ] TradeIndia: GST, year of establishment, export markets, photos; then paste and send the profile URL
- [ ] Google Business Profile verification (office board, then video verification)
- [ ] Go-ahead before a test enquiry is sent through the contact form
- [ ] Domain email (e.g. export@kirannonwovens.com) instead of Gmail
- [ ] Real proof for the site: factory/machine photos, test reports, certifications if held, GST/IEC
- [x] MOQ, lead time, packing details: answered 26 Oct, see OWNER_INPUTS.md section 13
- [x] Confirmed 26 Oct: standard roll 50 m; samples free everywhere, delivery time depends on location

## On-page check progress
- 26 Oct: all 73 built pages scanned by script (one H1, title, description, canonical, alt,
  related links, enquiry link). Results in the 26 Oct entry below. Next: manual read of 3 pages a
  day for content quality, starting with the 16 product pages.
- 27 Oct: products/geotextile/pp-geotextile-fabric-for-civil-works,
  drainage-soil-erosion-control-geotextile, filter-geo-bag-felt
- 28 Oct: pipeline-cable-protection-geotextile, acoustic-thermal-insulation-felt, nvh-sound-insulation-fabric
- 29 Oct: carpet-backing-felt, customised-nonwoven-solutions, flooring-underlay-felt
- 2 Nov: luggage-bag-support-felt, multi-colour-needle-punched-felt, orthopaedic-cast-padding (one H1, ordering terms, guide links all present; no change needed)
- 16 Nov: shoulder-pad-nonwoven-fabric, shoe-lining-nonwoven-fabric, packaging-protective-felt (fine). All 16 product pages now checked once.

## Product page upgrades (Tuesdays)
- 27 Oct: pp-geotextile-fabric-for-civil-works (4 product FAQs). Ordering terms on all 16.

## 30 Dec 2026 (Wednesday: rank check + internal links)

- Rank check (TinyFish search, India): /non-woven-geotextile-manufacturer-india is **#1** for
  "non woven geotextile manufacturer in India". For "non woven geotextile price in India per
  square metre" the top 10 is all IndiaMART/TradeIndia-style listings with a price; our price
  guide (no prices, by design) is not in it. We do not quote a price (owner has given none).
- No gap in the writing queue: every unticked topic needs an owner answer (recycled PET, building
  acoustic felt, appliance insulation, mattress felt, paving fabric). No new guide today.
- Audit of the 109 built pages: one H1, unique titles and descriptions, canonical and alt on
  every page, no issues. Lowest inbound links were five recent guides (2-3 each).
- Fix: added them to the related-guides block of 11 matching guides (floor protection felt roll,
  non-woven felt meaning, airlay vs needle punch, felt ka GSM (Hinglish), PP felt filter bags).
- Checks: build (109 pages), smoke, lint passed.

## 17 Dec 2026 (Thursday: internal links to the three manufacturer landing pages)

- Product-page tool links merged and deployed 16 Dec (PR #93, after an SEO-LOG merge conflict
  with #92); indexing requested.
- Audit of in-content links (inside `<main>`, nav and footer excluded) across all 100 built
  pages: no broken internal links. Weakest money pages: /non-woven-geotextile-manufacturer-india
  (3 in-content links), /automotive-felt-manufacturer-india (2), /filter-felt-manufacturer-india
  (2), and those links came only from each other.
- Fix: keyword-anchor links from the matching category pages (geotextile, automotive,
  industrial; seo.js category copy) and from 10 guides (geotextile hub, road GSM, road, GSM
  weights, roll calculator, drainage; NVH and OEM automotive; dust collector and bag filter
  felt). Each sentence is worded differently to avoid repeated lines. Result: geotextile landing
  10 in-content links, automotive 5, filter 5.
- Note: another session is adding daily guides (#94 to #98); this session keeps to links,
  tools and fixes so topics do not overlap.
- Checks: build, smoke, content test passed.

## 16 Dec 2026 (Wednesday: product pages link the calculators)

- GSM to oz converter merged and deployed 15 Dec (PR #91); indexing requested for the guide and
  the North America page.
- All 16 product pages: a "Free tools" line under "What to tell us when you ask for a quote".
  Geotextile products link the roll calculator, the GSM to oz converter and the container
  calculator; felt products (automotive, apparel and footwear, industrial) link the
  GSM/thickness/density calculator, the oz converter and the container calculator. Product
  pages are the commercial pages with the most internal links, so the four tools now get links
  from them, and buyers on a product page get a next step.
- Checks: build, smoke, lint passed; 16 product pages carry the line.

## 14 Dec 2026, second session (GSM to oz/yd² converter; published date corrected from 15 to 14 Dec)

- Road GSM upgrade merged and deployed 14 Dec (PR #90); indexing requested for the road GSM and
  geotextile life URLs.
- New guide /guides/gsm-to-oz-geotextile-conversion with a fourth tool
  `client/src/components/UnitConverter.jsx` (`tool: 'unit-converter'`): linked GSM and oz/yd²
  boxes (1 oz/yd² = 33.906 g/m², from the exact oz and yd definitions), plus roll width, length,
  area and weight in ft, yd, yd² and lb. Tables both ways (3-16 oz, 100-1200 GSM), roll sizes
  in US units, traps (per linear yard; nominal vs MARV), AASHTO M288 sets properties not weight,
  6 FAQs. Target: US and Canadian buyers who search "8 oz geotextile GSM", "oz to gsm".
- North America region: corrected the rounding (8 oz = 271, 6 oz = 203 GSM) and linked the
  converter. GSM guide links it too. /guides calculators strip now lists 4 tools (2 columns).
- Fix: FAQPage JSON-LD carried raw markdown links on region pages (e.g. "[GSM to oz
  converter](/guides/...)"). `faqLd` in `src/lib.js` now strips link markup and ** bold, so
  every FAQ schema is plain text. Checked: no raw links left in any built page's JSON-LD.
- Checks: build, smoke, lint, content test passed; browser check at 390 px (8 oz → 271.2 GSM).
- After deploy: request indexing for the guide URL.

## 14 Dec 2026, later (check of the day's work)

- Live check (cache-busted): the converter guide and the road GSM guide (with the Indian
  documents table and standards FAQ) are both live and render fully.
- Rank check (TinyFish search, India): the road GSM guide is at position 4 for "geotextile GSM for
  road construction India" (it was #1 on 16 Nov; the snippet shows it was recrawled 3 hours ago,
  so positions are still moving after today's update). Above it: favouritehub.com, the IRC coir
  PDF and oceangeosynthetics.com.
- Fix: the converter guide's `published` date was 2026-12-15 (a day ahead); set to 2026-12-14 so
  the schema's datePublished is not in the future.

## 14 Dec 2026 (Monday: rank check + road GSM page upgrade)

- /guides calculators strip merged and deployed 13 Dec (PR #89); indexing requested.
- Rank check (the US-only search engine available here; Google India will differ): for
  "geotextile roll weight calculator", "felt rolls in 40 ft container calculator", "felt
  thickness vs GSM", "how long does nonwoven geotextile last", "geotextile GSM for road
  construction India" and "needle punched felt manufacturer Jaipur" the domain did not show in
  this engine. Notes:
  - Container query: only generic box calculators and one tarpaulin page rank. No roll-specific
    tool, so ours fits the gap once indexed.
  - Road GSM query: results cite IRC:SP:59-2019 and IS 16362 by name. Our page (#1 in Google
    on 16 Nov) named only "MoRTH and IRC".
  - Jaipur query: B2B marketplace listings only (IndiaMART, TradeIndia, GlobalLinker). Listings
    are still the gap; owner action.
- Road GSM guide (updated 2026-12-14): new section "Indian documents a road specification may
  cite" (IRC:SP:59-2019; IS 16362, 2020 edition and the 2024 revision with its wider scope;
  MoRTH Specifications for Road and Bridge Works, geosynthetics section), a new FAQ, and a link
  to the roll calculator. No requirement values quoted; the tender decides.
- Geotextile life guide: added that some manufacturers recommend about 14 days maximum exposure
  where there is no site data.
- Checks: build, smoke and content test passed.

## 13 Dec 2026 (Sunday: calculators hub + internal links)

- Geotextile life guide merged and deployed 12 Dec (PR #88); indexing requested.
- Topic queue: every remaining item needs the owner to confirm the product (recycled PET,
  building acoustic felt, appliance insulation, mattress felt, paving fabric). Asked the user
  to check with Sir.
- /guides: new "Free calculators" strip (id `calculators`) listing every guide with a tool
  (roll weight, rolls per container, GSM/thickness/density); calculator guides tagged
  "Calculator" in the list. Footer: "Free calculators" link to /guides#calculators on every
  page.
- Region pages (6): guide block now = 3 focus guides + the container calculator + the always
  guides (before, the slice of 5 never reached the always list). Thickness vs GSM added to the
  automotive and industrial focus lists, geotextile life to the geotextile list.
- Hub /guides/nonwoven-geotextile-guide: links to the geotextile life guide and to both
  geotextile calculators.
- Checks: build, smoke passed, lint passed, content test passed.

## 12 Dec 2026 (Saturday: geotextile life guide)

- Thickness vs GSM guide merged and deployed 10 Dec (PR #87); indexing requested by the owner.
- New guide /guides/how-long-does-geotextile-last (queue item; informational, high interest).
  Covers UV before cover (EN 12224, ASTM D4355; >80% retained = up to 1 month, cited as one
  example), oxidation of PP (EN ISO 13438), hydrolysis of PET (EN 12447) and the pH 4-9 /
  25 °C conditions durability is declared for, laying damage, the 25/50/100 year design-life
  groups, ISO/TR 13434, what to specify, 6 FAQs. No years promised for any fabric.
- Links in: drainage guide (durability section), installation guide (sunlight section).
- Checks: build, smoke passed, content test passed.
- After deploy: request indexing for the guide URL.

## 10 Dec 2026 (Thursday: thickness vs GSM guide + density calculator)

- Container calculator merged and deployed on 9 Dec (PR #86, deploy success). Live check: new
  title and the calculator render on the live page. Indexing requested by the owner.
- New guide /guides/felt-thickness-vs-gsm (queue item "felt thickness vs GSM"), with a third
  tool `client/src/components/DensityCalculator.jsx` (`tool: 'density-calculator'`): GSM and
  measured thickness give bulk density (GSM ÷ mm = kg/m³), fibre share and porosity (polyester
  1,380, PP 910 kg/m³, the same figures as the PP vs polyester guide), and the thickness at
  another GSM. Covers why the same GSM differs in thickness, ISO 9073-2 (bulky nonwovens
  definition), ISO 9863-1 at 2 kPa and ASTM D5199, which number to specify per use, 6 FAQs. No
  thickness is claimed for our felt; examples are arithmetic only.
- Links in: GSM guide (density paragraph), sample-checking guide (thickness row).
- Off-page: offpage/2026-12-10-calculator-outreach.md (forwarder and export blogs for the
  container tool, textile and acoustic pages for the density tool, two Quora answers).
- Checks: build (94 pages), smoke passed, lint passed, browser check at 390 px, no errors.
- After deploy: request indexing for /guides/felt-thickness-vs-gsm.

## 8 Dec 2026 (Tuesday: rolls per container calculator)

- Rank check: in the engine we checked, queries like "how many geotextile rolls fit in a 40 ft
  container" have no direct answer on any site. The domain's only visible page there is the roll
  calculator. A tool fills this gap better than another article.
- New tool `client/src/components/ContainerCalculator.jsx`, added at the top of
  /guides/rolls-per-container-nonwoven-felt-india (section `tool: 'container-calculator'`, hook in
  `Guide.jsx`). Inputs: container (20 ft, 40 ft, 40 ft high cube; typical inside sizes), GSM,
  width (= roll length), length on the roll, thickness, core diameter, optional measured diameter,
  weight limit. Output: estimated diameter, roll weight, along × across × high, rolls by space,
  rolls by weight, the lower of the two, and the load's weight and area. It is labelled as an
  upper limit, and the forwarder confirms the plan. No rolls-per-container figure is claimed for
  our felt.
- Guide: new title/seoTitle "Rolls per Container Calculator (20 ft, 40 ft)", a high cube row,
  2 FAQs (calculator, high cube), updated 2026-12-08. The roll weight calculator now links to it.
- Checks: build (93 pages), smoke passed, lint passed, browser check at 390 px (40 ft = 72 rolls
  for 200 GSM 5.2 × 50 m; switches to the weight limit at high GSM; no horizontal scroll).
- After deploy: request indexing for the guide URL.

## 16 Nov 2026 (Monday: rank check + calculator upgrade)

- Rank check (web search): **/guides/geotextile-gsm-for-road-construction-india is now #1** for
  "geotextile GSM for road construction India" (was 10 on 2 Nov). **/guides/geotextile-roll-weight-and-coverage
  is #2** for "geotextile roll weight calculator" (was not in the top 10), behind retech.in.
  Not in the top 10: "needle punched felt manufacturer India" (supplier sites and directories),
  "non woven geotextile uses and functions" (global authority and encyclopaedic pages).
- Upgrade: roll calculator now has an "overlap and waste allowance (%)" input (default 0, so the
  worked example is unchanged) and an "area to order, with allowance" line; rolls and weight follow
  it. The leader in this query has an overlap input, ours did not. Tested in a browser (10 % on
  2,600 m² gives 2,860 m², 12 rolls, 572 kg). Guide `updated` set to 16 Nov.
- On-page check of shoulder-pad-nonwoven-fabric, shoe-lining-nonwoven-fabric, packaging-protective-felt:
  one H1, FAQ schema, guide links and enquiry link present; nothing to fix.
- Build OK, smoke passed, lint clean.
- Pending from owner: Search Console Queries + Pages screenshot; Request indexing for
  /exports/africa-nonwoven-felt-supplier (note the /exports/ path).

## 13 Nov 2026 (Friday: Africa region page)

- Africa region page (/africa-nonwoven-felt-supplier) had only the shared template. Gave it its
  own section "Shipping geotextile and felt to African projects" (long inland hauls, wet season and
  erosion, mining and heavy plant, paperwork by destination) and 3 FAQs. Same way as Middle East
  and Europe. No certification, price or test figure claimed; document rules left to the
  importer or clearing agent; packing is the confirmed poly bag on paper core or HDPE wrap.
- Build OK, 91 pages, smoke passed, lint clean.
- Pending: Request indexing for /africa-nonwoven-felt-supplier after deploy; Search Console
  Queries + Pages screenshot still owed for the review.

## 14 Nov 2026 (owner: "content unique banao", region pages)

- Whole-site uniqueness check (8-word shingles, main content, enquiry form excluded): all guides
  above 74% unique. Weakest were the export region pages: North America 32%, South America 40%,
  Asia-Pacific 45%, Middle East 47%, Africa 50%. Three regions had no region-specific section at all.
- Added `context` + FAQs (markets.js REGION_PAGES):
  - Asia-Pacific "One region, very different buyers": Nepal/Bangladesh river and hill works and
    overland routes (Birgunj, Kolkata/Haldia, Chattogram/Mongla), Sri Lanka/Bangladesh garment and
    footwear, Australia/NZ AS 3706 test series and ISPM 15 (our packing uses no timber),
    Japan/Korea sample approval. 3 FAQs.
  - North America "Specifications, units and domestic-content rules": AASHTO M288/state DOT MARVs
    and ASTM methods, oz/yd² to GSM (1 oz/yd² ≈ 33.9 g/m²) and roll sizes in feet, Buy America
    caution on federally funded work, Mexico/US automotive buyers. 3 FAQs (8 oz in GSM, Buy
    America, M288 class with no compliance claim).
  - South America "Mines, mountains and two coasts": heap leach/tailings cushion (no geomembrane
    supplied), Andes slopes and tropical rain, Pacific vs Atlantic ports, importer/broker paperwork.
    3 FAQs.
  - Middle East: new paragraph on buildings/HVAC/district cooling insulation felt + 1 FAQ.
- Removed the template FAQ "What do buyers in <region> settle first?" (filler, same on all 6).
- Result: region pages 51-62% unique (were 32-50%). Link check on export pages: no broken links.
- Not changed: /business-areas (25%) and /products (35%) are card hubs that repeat category card
  text by design; low priority.
- Build: OK, 91 pages, smoke passed, lint clean.
- Merged and live (checked). Owner requested indexing for the North America, South America and
  Asia-Pacific region pages.

## 11 Nov 2026 (owner: "site rank nahi ho rahi", content fix)

- Diagnosis: the 16 product pages (the buyer-intent pages, earlier "Discovered - currently not
  indexed") shared about half their text with each other: 8-word shingle check on the built pages
  gave 43-51% unique text per product page (58% for pp-geotextile). Near-duplicate templates are a
  common reason Google leaves pages unindexed.
- Fix: new client/src/data/productDetails.js (kept out of catalog.js so the live API cannot drop
  it) gives every product its own "Buying notes" section: two paragraphs on how the choice is
  really made for that product, a use table linking the matching guides, "what to tell us" list,
  and two product-specific FAQs (merged into the FAQ block and FAQPage schema). Removed the
  templated "main features" FAQ, which only repeated the Features list on the same page.
- Result: 56-66% unique per product page (was 43-51%), pages now 870-1300 words.
  No new claims: no prices, test values, certificates, clients; says what we do not make
  (finished filter bags, moulded parts, shoulder pads, packed cast padding, high-temp fibres).
- Brand check (web search): "Kiran Nonwovens Jaipur" returns no third-party mention of the
  company at all. Listings (Justdial, IndiaMART, TradeIndia, Fibre2Fashion, Kompass) remain the
  biggest gap for ranking.
- Build: OK, 88 pages, smoke passed, lint clean.
- Merged and live (checked). Owner requested indexing for pp-geotextile, automotive felt,
  filter felt and drainage geotextile product pages.

## 7 Nov 2026 (Saturday: hub upgrade + off-page prep)

- /guides/nonwoven-geotextile-guide (most impressions in the last Search Console data) turned
  into the geotextile hub: uses table now has 14 rows with a working link in each (added gabions,
  hill slopes, paver blocks, sports fields, green roofs), new sections "Nonwoven geotextile and
  the other geosynthetics" (woven, geomembrane, geogrid/geocell, geocomposite) and "How to choose
  the grade" (links test methods, road GSM, roll weight), three FAQs (GSM, waterproof?, woven vs
  nonwoven), "confirm exposure limits with the supplier" replaced by the specification's limit,
  `updated` 7 Nov.
- Guide.jsx: table cells now render [text](/path) links (RichText), so tables can link guides.
- Link check over all built pages: no broken internal links. New guides linked from: test methods
  11 pages, geotextile vs geomembrane 8, sports field 6.
- offpage/2026-11-07.md: two GBP posts (liner cushion; order by test values), one LinkedIn post
  (test methods), ready-to-paste Justdial, Fibre2Fashion and Kompass descriptions, each linking a
  different page. listings.md updated. Nothing posted.
- Build: OK, 88 pages, smoke passed, lint clean.
- Pending: Search Console 28-day Queries + Pages (needed to pick pages at position 5-20).

## 6 Nov 2026 (Friday: content for ranking, owner asked)

- SERP check (web search, US results): "geotextile vs geomembrane" top results are blogspot and
  seller blogs, so a clear, factual page can compete. Our site does not show in these US results
  for the queries checked; use Search Console for India positions.
- New guide /guides/geotextile-vs-geomembrane: one-line difference, side-by-side table (material,
  water, how each is specified, joints, typical places), which job needs which (links 6 use guides),
  why lined works use both (cushion build-up), common mistakes, GCL and geocomposites, what to tell
  a supplier. Six FAQs. Says plainly we do not make geomembrane, GCL or geocomposites.
  Linked from canal and landfill guides, geotextile landing page, product FAQ, area map (7 pages).
- Upgraded /guides/polyester-vs-polypropylene-nonwoven (had impressions): density and melting point
  rows, new "PP vs polyester in geotextile" section (fibre per GSM, alkali, heat, creep, UV) with a
  site-condition table, two FAQs, "samples are free" (was "on request"), `updated` 6 Nov.
- Build: OK, 88 pages, smoke passed, lint clean.
- Merged and live 6 Nov (checked); Request indexing for both URLs done by the owner.

## 5 Nov 2026 (Thursday: pillar guide, owner asked for "the best content")

- New pillar guide /guides/geotextile-test-methods-explained (~3,500 words on the page): what each
  datasheet line means (GSM, thickness, wide-width vs grab tensile, CBR puncture, cone drop, tear,
  AOS/O90, permittivity/velocity index, transmissivity, UV), a table of the usual ISO and ASTM
  methods with units, how to read a test report (method, typical vs MARV, MD/CD, spread, which
  roll, independent NABL lab, units) and what to send with an enquiry. Seven FAQs (FAQPage schema).
- Why this topic: no page on the site explained test methods, while every tender and importer
  specifies by them; global searches with low competition. Three queue items folded into one strong
  page instead of three thin ones (AOS, CBR/grab, reading a test report).
- No test values, certifications or report claims for our fabric. Standards named as methods only,
  "confirm the current edition with your engineer"; BIS/IS numbers not quoted.
- Linked from: woven vs nonwoven, nonwoven geotextile guide, sample testing guide, geotextile
  manufacturer landing page, geotextile product FAQ (seo.js), geotextile area map (ExportRegion.jsx).
  8 built pages link to it.
- Build: OK, 86 pages, smoke passed, lint clean on changed files.
- Live 5 Nov (checked: 200, canonical, FAQPage, in sitemap). Deploy run #97 pinged IndexNow (Bing).
  Google Search Console: Request indexing done by the owner, 5 Nov.
- 6 Nov: PR #76 (/guides/geotextile-sports-field-turf-drainage-india) merged and live; Request indexing done by the owner.

## 2 Nov 2026 (Monday: rank check + page upgrade)

- Rank check (web search, 2 Nov): **first page-one result**: kirannonwovens.com is at position 10
  for "geotextile GSM for road construction India" with /guides/geotextile-gsm-for-road-construction-india
  (published 16 Oct). Not in the top 10 for: geotextile roll weight calculator (US calculators and
  suppliers), woven vs nonwoven geotextile, non woven geotextile uses and functions, needle punched
  felt manufacturer India (directories and older sites), how to test nonwoven felt sample GSM.
- Upgraded the page-one page so it can move up: a table of common road situations with indicative
  GSM bands and what pushes each up (all hedged, no design values), a "four questions to settle
  the grade" list, two FAQs (village roads; whether a government scheme or MoRTH fixes the GSM),
  `updated` set to 2 Nov. No claim about any scheme's requirement.
- On-page check of luggage-bag-support-felt, multi-colour-needle-punched-felt,
  orthopaedic-cast-padding: fine.
- Pending from the owner for the Monday review: Search Console Queries + Pages screenshot (28 days).

## 31 Oct 2026 (Saturday: off-page prep)

- offpage/2026-10-31.md: two Google Business Profile posts (free samples; geotextile rolls
  with 50 m / 4–5 day dispatch), one LinkedIn post from the woven vs nonwoven guide, and
  ready-to-paste descriptions for ExportersIndia, Go4WorldBusiness and Europages, each worded
  differently and linking a different page (products, exports hub, Europe region).
- offpage/listings.md: tracker for every listing and profile, with status and profile URL.
- Nothing posted. GBP posts wait for verification.

## 30 Oct 2026 (Friday: export page)

- /exports/middle-east-nonwoven-felt-supplier: new "Geotextile and felt on Gulf sites" section
  (UV and storage, sabkha and loose sand, local use vs re-export through Jebel Ali), linking the
  fibre, road GSM and HS code guides; two Gulf-only FAQs (roll storage on site, geotextile over
  sabkha). Region-specific content lives in `context` / `faqs` on REGION_PAGES in markets.js.
- All six region pages: ordering terms table (MOQ per order, 4–5 days to dispatch, 50 m roll,
  packing, free samples), a dispatch FAQ, MOQ and sample FAQs brought in line with the owner's
  answers (samples were still "on request").
- Europe done the same day (30 Oct, owner asked): `context` section (EN 13249-13257 standards series, UK vs EU paperwork, cold-ground separation, component makers) and 3 FAQs; no conformity or test claim.
- Next Friday: give Africa its own `context` section the same way.
- GBP checked in Chrome: Kiran Nonwovens profile exists, address matches the site, status
  "Verification required". Owner is doing the video verification and creating IndiaMART,
  TradeIndia and LinkedIn accounts.

## 30 Oct 2026 (owner asked: research what replaced SEO, get the site ready)
- Research (web, Oct 2026): SEO has not been replaced. AEO (your passage used as the answer in
  AI Overviews / AI Mode) and GEO (brand named in ChatGPT, Gemini, Perplexity) are layers on top.
  AI Mode splits a question into many sub-queries ("query fan-out"), so subtopic coverage with
  clear headings and FAQs helps. Google needs no special schema for AI features.
- Status vs the site: done before today: prerendered HTML, robots open to AI crawlers (Bing live
  test OK), FAQs on every page, comparison tables, Article/Organization/LocalBusiness/Product
  schema, freshness dates, named author, llms.txt, IndexNow, Bing + GSC AI reports as baseline.
- Done today: "Key points" box (answer-first, 3-4 bullets) at the top of 7 guides with
  impressions or high intent: nonwoven-geotextile-guide, polyester-vs-polypropylene,
  needle-punched-vs-thermal-bonded, gsm-in-nonwoven-fabric, geotextile-gsm-for-road-construction-india,
  automotive-nvh-felt-guide, woven-vs-nonwoven-geotextile. Facts only from each guide's own text.
  Optional `keyPoints` field; Hindi label "मुख्य बातें".
- Still needs the owner (GEO is mostly off-site): profile URLs for Organization sameAs
  (LinkedIn, IndiaMART, TradeIndia, Google Business Profile, YouTube); listings live; real photos.

## 29 Oct 2026 (Thursday, later: "new techniques" request)
- Research (web, Oct 2026): Google says AI search optimisation is still SEO; since 15 May 2026
  manipulating AI answers is spam. Useful items: AI crawlers can read the site, visible freshness,
  real authors, third-party mentions, Search Console's new AI-features report, Bing's AI
  Performance report. llms.txt is optional with unproven value.
- Done: guides now carry an `updated` date (set by hand only when content changed) used for
  dateModified and shown as "Updated 28 Oct 2026" (else "Published ..."). Set on 5 guides
  edited 27-28 Oct. Before this, dateModified always equalled datePublished.
- Done: /llms.txt generated at build from the catalogue and guides (company summary, 16 products,
  all guides, company pages). Not written for noindex staging builds.
- Check: requests faking Bingbot got 403 and GPTBot 429 from Hostinger. Likely bot protection
  against spoofed user agents from a normal IP, not proof the real crawlers are blocked.
  Verify with Bing Webmaster Tools URL Inspection (live test).
  Checked same day: Bing live test on /guides/woven-vs-nonwoven-geotextile says "URL can be
  indexed by Bing", so the real Bingbot gets through. The guide was "Discovered but not
  crawled" (found 29 Oct); Bing indexing requested (quota 100 a day). Bing notice: 1 image with
  empty alt (the decorative logo/poster; alt="" is correct for decoration, left as is).
- Owner confirmed office days (29 Oct): Monday to Saturday, 10:00-18:00. Shown on /contact and
  added to LocalBusiness as openingHoursSpecification (/contact and /india).
- Bing AI Performance (Copilot citations), 25-26 Oct: 0 citations, 0 cited pages. Baseline;
  recheck weekly.
- Merged as PR #62; live: /llms.txt 200 text/plain, guide dates showing.
- Author (owner, 29 Oct): guides now say "By Ranjeet Sharma" and Article author is a Person
  (worksFor Kiran Nonwovens). Role and years of experience still to confirm; not shown until then.

## 29 Oct 2026 (Thursday: schema and technical)
- Hosting changed 28 Oct (PR #53): one Hostinger Node app builds from GitHub main; FTP deploy gone.
- Build: OK, 77 pages (other sessions added /needle-punched-felt-india, Incoterms and export
  documents guides), smoke passed, lint clean on changed files.
- Schema audit, all 77 pages (script): every JSON-LD block parses; BreadcrumbList on every inner
  page; Organization + WebSite on home; Article on all 36 guides with datePublished,
  dateModified, author and image; FAQPage only where the FAQ text is on the page; Product on all
  16 products. NAP in schema matches section 0 exactly.
- Fixed: /contact had only a bare ContactPage. Added a shared localBusinessLd() (lib.js) with
  @id /#office, address, phone, email and parentOrganization -> /#organization; used on /contact
  and /india (replacing the hand-built copy there). ContactPage now says it is about the
  Organization. Opening hours left out: the site shows 10:00-6:00 but not the days.
- Decision on "Product snippets: invalid" (Search Console): keep Product markup without offers,
  review or rating. Google needs one of those for product rich results, and we publish no price
  and have no real reviews. It does not block indexing. Revisit only if the owner publishes a
  price or collects real reviews.
- Core Web Vitals basics: hero posters 45-84 KB (fine); videos load after the page. Backlog:
  product/area photos are ~200 KB JPGs (WebP would roughly halve them; needs an image tool such
  as sharp, none installed); all code is one 648 KB JS file (code-split the guides data).
- On-page (manual): carpet-backing-felt, customised-nonwoven-solutions, flooring-underlay-felt.
  All fine. Titles of carpet backing (37 chars) and flooring underlay (40) are short and could
  carry "needle punched"; product titles come from MongoDB, so change them in /hq or the DB,
  not only in catalog.js.

## 28 Oct 2026 (Wednesday: new content, gap only)
- 10:00 reminder task ran; Chrome was not connected, so indexing was not requested by it.
- Build: OK, 74 pages, smoke passed, lint clean.
- On-page (manual): pipeline-cable-protection-geotextile, acoustic-thermal-insulation-felt,
  nvh-sound-insulation-fabric. One H1, titles 54–58, descriptions 151–155, industry link,
  2+ guides, enquiry form. No fixes needed.
- New guide: /guides/woven-vs-nonwoven-geotextile (playbook backlog "woven vs nonwoven";
  no page covered it, only one FAQ in the drainage guide). How each is made, comparison
  table, which for which job, why same GSM is not equal, what to specify, what we supply
  (nonwoven only; says plainly when a woven is better). 5 FAQs. General knowledge only; no
  test values or compliance claims.
- Linked from: drainage guide FAQ, nonwoven geotextile guide, road construction guide
  (related guides), and the guide list on all 4 geotextile product FAQs (except filter
  geo bag, which has its own list). /guides lists it automatically.
- Sitemap 74 URLs; robots unchanged.
- Merged as PR #52; deploy OK, new guide live (200, in sitemap, links live).
- Search Console (Claude via Chrome): Request indexing for the new guide, drainage guide,
  nonwoven geotextile guide, road construction guide and the Hindi guide. The new guide and
  /guides/non-woven-geotextile-hindi were "unknown to Google"; the other three are indexed.
- Deploys: runs #46 (PR #50) and #48 failed with "The FTP upload failed" (Hostinger FTP).
  The next deploy succeeded each time, so the site is current, but a failed run can leave a
  deploy half-uploaded. Watch the Actions tab after each merge; if it fails twice in a row,
  check the FTP_USERNAME / FTP_PASSWORD secrets against hPanel.

## 27 Oct 2026 (Tuesday: product page upgrade)
- Build: OK, 73 pages, smoke passed, lint clean on changed files.
- Ordering terms on the site (owner, 26 Oct; OWNER_INPUTS.md §13), from one constant
  `ORDERING` in client/src/data/catalog.js. The live API cannot override it, so the terms
  stay after the page loads products from MongoDB:
  - Every product page: roll length row in the spec table now "50 m standard; other lengths
    on request"; new "Ordering" tab (minimum order, lead time 4–5 days, roll length, packing,
    free samples); new FAQ "minimum order and lead time"; sample FAQ says samples are free.
    Product schema gets a "Roll length" property.
  - /india FAQ: roll length, free samples, new "How quickly can you dispatch" question.
  - Guides: "length set to your order" replaced with the 50 m standard roll (5 guides); sample
    answers in the geotextile and RFQ guides now say free. Roll weight guide: new "Our standard
    50 m roll" section (250/260 m², weights at 100–600 GSM) and a 50 m FAQ.
- Upgrade: /products/geotextile/pp-geotextile-fabric-for-civil-works gets four buyer FAQs
  (GSM for roads, m² per roll, cutting narrower, virgin vs recycled PP), each linking a guide.
  Built from facts already on the site; no new claims.
- On-page (manual): pp-geotextile-fabric-for-civil-works, drainage-soil-erosion-control-geotextile,
  filter-geo-bag-felt. One H1, titles 54–59, descriptions 143–155, link to /products/geotextile,
  2+ guides, enquiry form. No fixes needed.
- Sitemap 73 URLs; robots blocks only /hq.
- Not checked: the new Ordering tab was not viewed in a browser before deploy (checked live after merge: OK).
- Search Console (Claude via the owner's Chrome): Request indexing for 7 changed pages
  (pp-geotextile, roll-weight guide, /india, quote guide, drainage geotextile, automotive
  needle punched felt, carpet backing felt). Findings:
  - NOT indexed yet ("Discovered - currently not indexed"): /products/geotextile/pp-geotextile-fabric-for-civil-works
    and /products/automotive/automotive-needle-punched-felt. Main product pages; recheck next Monday.
  - Product pages show "Product snippets: 1 invalid item". Cause: Product schema has no offers,
    review or aggregateRating (no prices are published, by design). Does not block indexing.
    Thursday (schema day): decide whether to keep Product markup as is or change it; never add a fake price or review.
  - Sitemap: read 25 Oct, Success, 67 discovered (73 now). Overview: 87 indexed, 48 not indexed (includes old URLs).

## 26 Oct 2026 (Monday, second session: playbook day 1)
- Build: OK, 73 pages, smoke passed, lint clean on changed files.
- On-page scan (all pages): one H1, canonical, unique title everywhere. Content images have
  descriptive alt; images without alt are decorative (logo, video poster) and correctly use alt="".
  Images have no width/height attributes, but they are absolutely positioned inside boxes with a
  fixed aspect ratio, so there is no layout shift. No change needed.
- Fixed: /products and the 4 product category pages (/products/geotextile, /automotive,
  /apparel-footwear, /industrial) had no enquiry link in the page content (only in the header).
  Added a "Get quote" button to their hero, same as the business-area and product pages.
- Not changed: /contact, /guides, /business-areas hubs have no in-content quote link (contact is the
  form itself; hubs are fine). 11 titles at 61-65 characters stay as decided in the earlier entry.
- Sitemap: 73 URLs, every page has `<lastmod>`. robots.txt blocks only /hq.
- Search Console review (Monday): no new data pasted yet, see Pending.

## 26 Oct 2026 (Monday: weekly check + daily)

**Weekly live check (kirannonwovens.com)**
- All 73 sitemap URLs return 200; sitemap count 73 matches the build.
- Unknown URL returns 404. www and http redirect (301) to https://kirannonwovens.com/.
- Every page has its own canonical (equal to its URL) and exactly one H1.
- /updates returns 404 on purpose: the page is only built once the first update exists.
- Contact form: not tested (a test enquiry needs the owner's go-ahead).
- Product schema has no offers/price by design (no prices are published), so product rich
  results are not expected.

**Changed (PR, not merged)**
- Technical: two meta descriptions trimmed under 160 characters (/products,
  /guides/geotextile-roll-weight-and-coverage).
- Content: one FAQ added to the Apparel & Footwear category (matching a current fabric) and one
  to Industrial (samples on request). Both use facts already on the site.
- Off-site draft: offsite-drafts/2026-10-26-tradeindia.md (TradeIndia company profile, written
  differently from the IndiaMART text).

**Backlog**
- 11 titles are 61-63 characters. Left as they are: Google cuts by pixel width, and several of
  these pages are already getting impressions. Revisit only if Search Console shows truncation.

**Pending (owner)**
- Search Console numbers for the weekly review (see the checklist in the session reply).
- TradeIndia: GST, year of establishment, export markets, photos [confirm]; then paste and send
  the profile URL.
- Google Business Profile verification (office board, then video verification).
- Go-ahead before a test enquiry is sent through the contact form.
