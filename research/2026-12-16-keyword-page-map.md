# Keyword → page map

Maps the 700 relevant Google autocomplete suggestions (see `2026-12-16-google-suggest-grouped.md`) to the page on kirannonwovens.com that should rank for each one. Pages come from the site's own data (`client/src/data/catalog.js`, `guides.js`, `landing.js`, `markets.js`, `seo.js`), the same source the sitemap is built from. Full keyword-level list: `2026-12-16-keyword-page-map.csv`.

Assignment is rule-based. It weighs Kiran's actual range (needle-punched and thermal-bonded nonwoven, 100–1200 GSM, no woven geotextile).

## Result

- **490** keywords have a page that fits well
- **51** have a page that only partly fits (the topic is touched but not targeted)
- **91** are foreign-market or foreign-language searches (mapped to the topic page or an export region page)
- **68** have no suitable page (some are outside Kiran's range and need none)

## Recommended actions

Ordered by how much search demand each one captures. The counts are autocomplete terms, not search volumes.

1. **New guide: geotextile price per square metre in India** (33 price terms, all currently on the manufacturer landing page). Examples: “non woven geotextile price”, “geotextile price per square meter”, “non woven geotextile fabric price”, “geotextile price”, “geotextile cloth price”, “geotextile fabric price”. The landing page can't answer 'how much' in detail. A price guide like the existing `/guides/needle-punched-felt-price-factors-india`, giving ₹/m² by GSM, would serve these terms and link to the landing page for quotes.
2. **New guide: geotextile for waterproofing** (11 terms, only partly covered by the tunnel guide). Examples: “geotextile fabric for waterproofing”, “geotextile kedap air”, “geotextile waterproofing”, “geotextile in waterproofing”, “geotextile protection layer”, “geotextile for waterproofing”. Terrace, basement and roof waterproofing is a common Indian use; the tunnel guide is too narrow.
3. **Strengthen the geotextile product page for GSM and grade searches** (14 GSM terms plus brand/grade terms like Terram 1000, Bidim, TS20, NW8, Class 1/2, Type 1–3). They map to `/products/geotextile/pp-geotextile-fabric-for-civil-works`. Its title doesn't mention GSM. Add a GSM table (100/120/150/200/250/300/400 GSM) and an 'equivalent to Terram/Bidim grades' note.
4. **New comparison guide: geotextile vs geogrid** (15 terms on other geosynthetics). Examples: “geotextile mesh”, “geotextile net”, “geotextile grid”, “geotextile hdpe”, “geotextile geogrid”, “geotextile honeycomb”. Kiran doesn't sell geogrids, but buyers compare them, and the existing geomembrane and woven comparison guides show this format works.
5. **Thermal-bonded nonwoven page** (7 terms). The site says Kiran makes thermal-bonded nonwoven, but only the needle-punched-vs-thermal-bonded guide catches these terms. A short landing or product page would give them a commercial home.
6. **Hindi felt guide** (5 terms: “felt sheet in hindi”, “felt sheet kaha milta hai”, “felt sheet kaisi hoti hai”, “felt sheet meaning in hindi”, “felt sheet kya hoti hai”). The Hindi geotextile guide (`/guides/non-woven-geotextile-hindi`) is the model.
7. **City searches** (10 terms: “non woven manufacturer in delhi”, “non woven manufacturer in surat”, “nonwoven manufacturers in rajkot”, “geotextile manufacturers in delhi”, “non woven manufacturer in bhiwani”, “non woven manufacturer in gujarat”, “geotextile manufacturers in gujarat”, “geotextile manufacturers in kolkata”). Mention these supply cities and dispatch times on `/india` or the landing pages, rather than building thin city pages.
8. **Small on-page fixes:** the automotive needle-punched felt page doesn't mention 'felt tape' or 'window channel' (5 terms map there); the flooring underlay page mentions rugs and laminate but not 'hardwood floors' (2 terms). (Checked: `/needle-punched-felt-india` already answers 'What is needle punched felt?' in its FAQ.)

Not worth pursuing: coir/jute geotextile, garden and weed fabric (US/UK DIY), adhesive and craft felt rolls, and spunbond fabric under 100 GSM. These are outside Kiran's range or B2B focus.

## Page by page

*Main keyword* = the matched term Google suggested from the most seeds (ties go to the shorter term). *In title?* = whether every word of it appears in the page's SEO title, H1 or name.

### Landing & main pages

| Page | Terms | Main keyword | In title? | Other keywords |
|---|---:|---|:-:|---|
| `/non-woven-geotextile-manufacturer-india`<br>Non Woven Geotextile Manufacturer, India | 151 | geotextile fabric | ✗ | nonwoven geotextile, nonwoven geotextile fabric, non woven geotextile price, nonwoven geotextile membrane, geotextile price per square meter, non woven geotextile fabric price, non woven geotextile manufacturers in india, geotextile cloth *(+78 foreign)* |
| `/needle-punched-felt-india`<br>Needle Punched Felt Manufacturer, India | 78 | needle punch felt manufacturers | ✓ | needle punching felt fabric trader, needle punched felt fabric, needle punched felt, what is needle punched felt, needle punched nonwoven felt, pp felt, felt roll, pp pet felt *(+2 foreign)* |
| `/filter-felt-manufacturer-india`<br>Filter Felt Manufacturer, India | 12 | felt filter bag | ✗ | filter felt, pp felt filter, felt filter sock, filter felt roll, filter felt sheet, filter felt fabric, pp felt filter bag, felt filter material |
| `/manufacturing`<br>Needle Punch & Thermal Bond Manufacturing | 7 | needle punching process | ✗ | needle punch felting machine, needle punch felt machine, needle punch nonwoven line, needle punch nonwoven machine, needle punching nonwoven process, needle punch manufacturing process |
| `/automotive-felt-manufacturer-india`<br>Automotive Felt Manufacturer, India | 3 | car felt | ✗ | automotive felt, automotive felt fabric |

### Product pages

| Page | Terms | Main keyword | In title? | Other keywords |
|---|---:|---|:-:|---|
| `/products/geotextile/pp-geotextile-fabric-for-civil-works`<br>PP Geotextile Fabric for Civil Works | 47 | non woven geotextile 150 gsm | ✗ | non woven geotextile 200 gsm, non woven geotextile fabric 200 gsm, geotextile bidim, yuzet geotextile, geotextile is code, geotextile heavy duty, geotextile terram 1000, geotextile sheet 200 gsm *(+2 foreign)* |
| `/products/geotextile/drainage-soil-erosion-control-geotextile`<br>Geotextile Fabric for Drainage and Soil Erosion Control | 25 | nonwoven geotextile filter fabric | ✗ | nonwoven geotextile drainage fabric, nonwoven geotextile fabric for french drain, geotextile fabric for drainage, geotextile filter, geotextile bedding, geotextile drainage, geotextile inlet filter, geotextile filter fabric |
| `/products/industrial/flooring-underlay-felt`<br>Flooring Underlay Felt | 13 | needle punched felt rug pad | ✗ | felt underlay, carpet pad felt, felt roll underlay, carpet underlay felt, felt underlay for rugs, felt underlay for carpet, what is felt underlayment, felt underlayment for flooring |
| `/products/automotive/acoustic-thermal-insulation-felt`<br>Acoustic and Thermal Insulation Felt | 5 | automotive felt insulation | ✗ | felt roll acoustic, felt roll insulation, polyester felt panels, acoustic felt roll uk |
| `/products/automotive/automotive-needle-punched-felt`<br>Automotive Needle-Punched Felt | 5 | car felt tape | ✗ | automotive felt tape, automotive felt window channel |
| `/products/industrial/customised-nonwoven-solutions`<br>Customized Nonwoven Fabric for Specialized Applications | 4 | needle-punch felt mat man-made fiber | ✗ | polyester felt tape, polypropylene felt pad, needle punched felt pad |
| `/products/industrial/carpet-backing-felt`<br>Carpet Backing Felt | 3 | rug backing felt | ✗ | carpet backing felt, carpet tiles with felt backing |
| `/products/industrial/packaging-protective-felt`<br>Packaging Protective Felt | 3 | felt packing roll | ✗ | felt protection roll, felt roll floor protection |

### Guides

| Page | Terms | Main keyword | In title? | Other keywords |
|---|---:|---|:-:|---|
| `/guides/nonwoven-geotextile-guide`<br>Non Woven Geotextile Uses and Functions | 51 | non woven geotextile meaning | ✗ | non woven geotextile function, purpose of geotextile, when to use non woven geotextile, what is non woven geotextile used for, geotextile fabric uses, what is the geotextile, geotextile cloth uses, geotextile sheet uses |
| `/guides/geobag-fabric-nonwoven-geotextile-india`<br>Geobag Fabric: Nonwoven Geotextile India | 27 | geotextile bags | ✗ | geotextile bags retaining wall, geotextile bag price in bangladesh, geobags, geobag size, geobag price, geobag adalah, geobag material, geobags meaning |
| `/guides/geotextile-for-road-construction`<br>Geotextile for Road Construction in India | 22 | geotextile road | ✓ | geotextile overlay, geotextile for roads, geotextile in pavement, geotextile road fabric, geotextile for road base, geotextile for road work, non woven geotextile road, geotextile driveway fabric |
| `/guides/geotextile-roll-weight-and-coverage`<br>Geotextile Roll Weight Calculator | 18 | geotextile 2m x 50m | ✗ | geotextile 4m x 50m, geotextile 2m x 100m, geotextile 4m x 100m, geotextile 4m x 250m, geotextile roll size, geotextile 4.5 x 100m, non woven geotextile size, geotextile fabric 15 x 300 |
| `/guides/woven-vs-nonwoven-geotextile`<br>Woven vs Nonwoven Geotextile: Which to Use | 14 | when to use woven or nonwoven geotextile | ✗ | whats the difference between woven and non woven geotextile, woven geotextile vs nonwoven, woven v non woven geotextile, geotextile non woven vs woven, geotextile woven and nonwoven, geotextile woven vs non woven, geotextile woven dan non woven, non woven geotextile vs woven geotextile |
| `/guides/hs-code-nonwoven-felt-geotextile`<br>HS Code for Nonwoven Felt and Geotextile | 13 | felt roll hsn code | ✗ | geotextile hs code, geotextile gst rate, geotextile hsn code, felt sheet hsn code, non-woven felt hs code, polyester felt hs code, non woven felt hsn code, non woven geotextile hs code |
| `/guides/gsm-in-nonwoven-fabric`<br>What Is GSM in Nonwoven Fabric? | 12 | 120 gsm vs 180 gsm | ✗ | felt ka gsm kaise nikale, non woven fabric gsm, non woven fabric 50 gsm, non woven fabric 60 gsm, non woven fabric 70 gsm, non woven fabric 80 gsm, non woven fabric gsm 25, non woven fabric 100 gsm |
| `/guides/geotextile-tunnel-waterproofing-protection-india`<br>Geotextile for Tunnel Waterproofing India | 11 | geotextile fabric for waterproofing | ✗ | geotextile kedap air, geotextile waterproofing, geotextile in waterproofing, geotextile protection layer, geotextile for waterproofing, geotextile waterproofing membrane, geotextile cloth for waterproofing, geotextile sheet for waterproofing |
| `/guides/gsm-to-oz-geotextile-conversion`<br>GSM to oz/yd² Converter for Geotextile and Felt | 9 | non woven geotextile fabric 8 oz | ✗ | non woven geotextile 6 oz, non woven geotextile 8 oz, non woven geotextile fabric 3 oz, non woven geotextile fabric 4 oz, non woven geotextile fabric 6 oz, non woven geotextile fabric 10 oz, non woven geotextile fabric 4oz vs 8oz |
| `/guides/felt-thickness-vs-gsm`<br>Felt Thickness vs GSM (with Density Calculator) | 9 | felt gsm | ✓ | 180 gsm felt, 300 gsm felt, 400 gsm felt, felt roll thin, felt roll thick, felt sheet thin, felt fabric gsm, felt sheet thickness |
| `/guides/nonwoven-manufacturers-in-india`<br>Nonwoven Manufacturers in India: Buyer Guide | 9 | nonwoven manufacturers | ✓ | non woven manufacturer in delhi, non woven manufacturer in surat, nonwoven manufacturers in india, nonwoven manufacturers in rajkot, non woven manufacturer in bhiwani, non woven manufacturer in gujarat, non woven manufacturers in hyderabad |
| `/guides/how-to-install-nonwoven-geotextile`<br>How to Install Nonwoven Geotextile on Site | 8 | geotextile laying | ✗ | geotextile overlap, geotextile how to use, geotextile installation, geotextile jointing tape, geotextile overlap length, geotextile laying procedure, non woven geotextile overlap |
| `/guides/geotextile-vs-geomembrane`<br>Geotextile vs Geomembrane: The Difference | 7 | geotextile geomembrane | ✓ | geotextile vs membrane, geotextile vs geomembrane, geotextile and geomembrane, geotextiles y geomembranas, geotextiles and geomembranes, geotextile and geomembrane difference |
| `/guides/needle-punched-vs-thermal-bonded-nonwoven`<br>Needle Punched vs Thermal Bonded Nonwoven | 7 | thermo bonded nonwoven | ✗ | thermal bonded nonwoven, what is thermal bonding, heat bonded nonwoven fabric, thermal bonded nonwoven fabric, thermal bonding nonwoven process, thermally bonded nonwoven geotextile |
| `/guides/geotextile-canal-pond-lining-india`<br>Geotextile for Canal & Pond Lining India | 7 | geotextile liner | ✗ | geotextile pool pad, geotextile pond liner, geotextile pond underlay, non woven geotextile liner, geotextile underlayment for pond, non woven geotextile pond underlayment |
| `/guides/automotive-felt-oem-interiors-india`<br>Automotive Felt for OEM Interiors India | 7 | car felt liner | ✗ | car felt lining, car felt interior, car felt underlay, automotive felt liner, automotive felt carpet, automotive felt underlay |
| `/guides/polyester-vs-polypropylene-nonwoven`<br>Polypropylene vs Polyester Felt Compared | 6 | geotextile vs polypropylene | ✗ | non woven geotextile fabric vs polypropylene, needle punched wool felt, needle punched carbon felt, needle punched cotton felt, polyester felt vs wool felt |
| `/guides/geotextile-test-methods-explained`<br>Geotextile Test Methods Explained (ISO, ASTM) | 5 | geotextile testing | ✓ | geotextile test report, geotextile testing laboratory, non woven geotextile permeability, non woven geotextile tensile strength |
| `/guides/carpet-backing-and-underlay-felt`<br>Carpet Backing & Underlay Felt Guide | 4 | is felt backed carpet good | ✗ | carpet backing felt or action, carpet backing felt or hessian, how long does felt backed carpet last |
| `/guides/geotextile-retaining-wall-drainage-india`<br>Geotextile for Retaining Walls India | 4 | geotextile on retaining wall | ✗ | non woven geotextile retaining wall, geotextile retaining wall design example, non woven geotextile fabric retaining wall |
| `/guides/exhibition-carpet-needle-punched-nonwoven-india`<br>Needle Punched Exhibition Carpet Roll India | 3 | needle-punched felt carpet | ✗ | felt carpet roll, non woven felt carpet |
| `/guides/non-woven-geotextile-hindi`<br>नॉन वोवन जियोटेक्सटाइल क्या है – हिंदी गाइड | 3 | geotextile kya hota hai | ✗ | geotextile kapda, geotextile kya hai |
| `/guides/geotextile-gabion-stone-pitching-india`<br>Geotextile for Gabions and Stone Pitching | 3 | geotextile gabion | ✓ | geotextile in gabion wall, non woven geotextile for gabion wall |
| `/guides/geotextile-green-roof-terrace-garden-india`<br>Geotextile for Green Roofs and Terrace Gardens | 3 | geotextile untuk tanaman | ✗ | geotextile vertical garden, geotextile membrane for rain water harvesting |
| `/guides/geotextile-pipeline-cable-protection-india`<br>Geotextile for Pipeline and Cable Protection | 2 | geotextile pipe | ✗ | non woven geotextile cushion |
| `/guides/dust-collector-filter-bag-felt`<br>Dust Collector Filter Bag Felt Guide | 2 | bag filter process | ✗ | how bag filter works |
| `/guides/how-long-does-geotextile-last`<br>How Long Does Geotextile Last? What Decides It | 1 | geotextile lifespan | ✗ |  |
| `/guides/geotextile-embankment-soft-soil-india`<br>Geotextile for Embankments on Soft Soil India | 1 | geotextile encased columns | ✗ |  |
| `/guides/geotextile-hill-slope-protection-india`<br>Geotextile for Hill Slope Protection India | 1 | geotextile on slope | ✗ |  |
| `/guides/geotextile-under-paver-blocks-india`<br>Geotextile Under Paver Blocks: Base Layer Guide | 1 | geotextile under pavers | ✓ |  |
| `/guides/felt-grow-bag-fabric-nonwoven-india`<br>Felt Grow Bag Fabric: Nonwoven Guide India | 1 | geotextile grow bags | ✗ |  |

### Export region pages

| Page | Terms | Main keyword | In title? | Other keywords |
|---|---:|---|:-:|---|
| `/exports/asia-pacific-nonwoven-felt-supplier`<br> | 5 | felt roll nz | ✗ | felt sheet nz, felt sheet lahore, felt sheet karachi, felt sheet online pakistan *(+5 foreign)* |
| `/exports/north-america-nonwoven-felt-supplier`<br> | 2 | nonwoven manufacturers usa | ✗ |  *(+1 foreign)* |
| `/exports/middle-east-nonwoven-felt-supplier`<br> | 2 | felt sheet qatar | ✗ | felt sheet kuwait *(+2 foreign)* |
| `/exports/europe-nonwoven-felt-supplier`<br> | 1 | felt sheet uk | ✗ |  *(+1 foreign)* |

### Pages with no matching autocomplete terms

These pages got no terms from this pull. That doesn't make them weak; the seeds just didn't cover their topics (e.g. shoulder pads and shoe lining returned no suggestions).

`/guides/airlay-vs-needle-punch-nonwoven`, `/guides/automotive-nvh-felt-guide`, `/guides/bag-filter-felt-cement-steel-power-india`, `/guides/export-documents-nonwoven-geotextile-india`, `/guides/geotextile-for-drainage-and-erosion-control`, `/guides/geotextile-gsm-for-road-construction-india`, `/guides/geotextile-landfill-mining-india`, `/guides/geotextile-solar-plant-access-roads-india`, `/guides/geotextile-sports-field-turf-drainage-india`, `/guides/how-to-request-a-nonwoven-felt-quote`, `/guides/how-to-test-a-nonwoven-felt-sample`, `/guides/incoterms-nonwoven-felt-india`, `/guides/luggage-bag-support-felt-india`, `/guides/needle-punched-felt-price-factors-india`, `/guides/needle-punched-nonwoven-manufacturer-india`, `/guides/nonwoven-fabric-for-footwear-and-apparel`, `/guides/nonwoven-geotextile-for-railway-track-india`, `/guides/orthopaedic-cast-padding-nonwoven-india`, `/guides/packaging-protective-felt-india`, `/guides/rolls-per-container-nonwoven-felt-india`, `/guides/shoulder-pad-nonwoven-fabric-india`, `/products/apparel-footwear`, `/products/apparel-footwear/shoe-lining-nonwoven-fabric`, `/products/apparel-footwear/shoulder-pad-nonwoven-fabric`, `/products/automotive`, `/products/automotive/nvh-sound-insulation-fabric`, `/products/geotextile`, `/products/geotextile/filter-geo-bag-felt`, `/products/geotextile/pipeline-cable-protection-geotextile`, `/products/industrial`, `/products/industrial/luggage-bag-support-felt`, `/products/industrial/multi-colour-needle-punched-felt`, `/products/industrial/orthopaedic-cast-padding`

## Keywords with no suitable page

| Reason | Terms |
|---|---|
| gap: retail/adhesive felt products — not a Kiran product (20) | felt liner roll, felt lining roll, felt mat roll, felt pad roll, felt roll adhesive, felt roll adhesive back, felt roll bar, felt roll cutter, felt roll for wall, felt roll paper, felt roll self adhesive, felt roll strip, felt roll tape, felt roll with adhesive, felt roll with adhesive backing, felt sheet a3 size, felt sheet a4 size, felt sheet adhesive, felt sheet design, felt wall roll |
| gap: garden/weed-fabric (mostly US/UK DIY) — low priority for a B2B site (18) | geotextile ground cover, geotextile jardin, geotextile jardiniere, geotextile landscape fabric, geotextile or landscape fabric, geotextile or weed mat, geotextile root barrier, geotextile vs weed fabric, geotextile vs weed membrane, geotextile weed fabric, geotextile weed membrane, non woven geotextile fabric vs landscape fabric, non woven geotextile landscape, non woven geotextile landscape fabric, non woven geotextile vs weed barrier, non woven geotextile weed barrier, non woven geotextile weed cloth, non woven geotextile weed mat |
| gap: other geosynthetics — a 'geotextile vs geogrid' guide would cover the comparison terms (15) | geotextile and geogrid, geotextile and geosynthetic, geotextile geogrid, geotextile gravel grid, geotextile grid, geotextile grid for retaining wall, geotextile hdpe, geotextile honeycomb, geotextile mesh, geotextile net, geotextile or geogrid, geotextile vs geocomposite, geotextile vs geofabric, geotextile vs geogrid, geotextile vs polyethylene |
| gap: natural-fibre geotextile — not in range (8) | coir geotextile uses, geotextile coconut fiber, geotextile coir, geotextile coir mat, geotextile jute, jute felt roll, non woven coir geotextile, non woven jute geotextile |
| gap: not a fit (2) | felt filter impa code, geotextile stitching machine |
