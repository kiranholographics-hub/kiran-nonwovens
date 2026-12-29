# SEO routine (Kiran Nonwovens)

Isko chat mein Claude ko bolna: **"aaj ka seo"**. Baaki wo khud karega.
Ye file isliye hai ki naye session mein bhi sab yaad rahe.

## Maqsad
Export buyers (importers) ko Google par milna: "nonwoven / needle punched felt / geotextile
manufacturer + supplier India", aur country-wise ("... supplier USA/UAE/UK/Saudi/Germany").
Bade keyword ("manufacturers in India") 6-9 mahine ka khel hai; 3 mahine ka target: long-tail aur
country keywords par page one/two, directory profiles page one, brand search par site #1,
enquiries badhna.

## NAYA TAREEKA (26 Oct 2026 se): NowFloats-style "Updates"
Owner ne guide-pages wala roz ka kaam ROK diya hai (scheduled task "Daily SEO pages" disabled).
Ab NowFloats jaisa chalna hai: roz asli business updates, har update ek naya page, Jaipur location ke saath.
- Owner Claude ko bhejta hai: **"update: <ek line> + photo"** (jaise "aaj 40 roll 500 GSM geotextile Ahmedabad bheje").
- Claude usse 80-150 shabd ka update likhta hai (title, 2-3 chhote paragraph, product page ka link) aur owner ko
  /hq > Updates mein paste karne ke liye deta hai. Photo owner /hq mein upload karta hai.
- Koi automatic deploy NAHI hai (26 Oct: owner ke rule 4 ke baad roz shaam wala schedule hataya). /hq mein update daalne ke
  baad owner hPanel > Websites > kirannonwovens.com > Redeploy dabata hai, phir GitHub > Actions > "Deploy website" > "Run workflow" (IndexNow box tick karke).
  Code merge hone par deploy apne aap hota hai aur saare URLs IndexNow ko jaate hain.
- Update page ka title "<update> – Jaipur | Kiran Nonwovens" (lamba ho to bina Jaipur), schema mein Jaipur office ka address.
- Wahi update text Google Business Profile post (verify hone ke baad) aur LinkedIn par bhi dalna hai.
- NIYAM: sirf asli khabar. Koi update Claude apne se nahi banata; client ka naam owner ki marzi ke bina nahi; price/MOQ/
  certificate ka dawa nahi. "Shehar + product" pages sirf unhi shehron ke jahan sach mein maal jaata hai (doorway pages nahi).
- Product page titles live API (MongoDB) se aate hain; unme "Jaipur" jodna ho to DB mein badalna padega, sirf catalog.js mein nahi.

## Aapko bas ye bolna hai
| Bolo | Claude kya karta hai |
|---|---|
| **aaj ka seo** | Din ke hisaab se agla kaam chunta hai (neeche) aur poora karta hai. |
| **rank check** | Target keywords ko Google par search karke batata hai ki site kahan hai aur page one par kaun hai. |
| **naya page: <topic>** | Naya guide / "manufacturer India" page likhta hai, test karta hai, PR + merge, auto deploy. |
| **product page sudharo: <naam>** | Us product ka page unique (spec, use, FAQ) banata hai. |
| **listing likho** | IndiaMART / TradeIndia / Google Business / LinkedIn ke liye copy likhta hai (aap paste karte ho). |
| **weekly check** | Site live checks + aap Search Console ke numbers paste karo, wo padh ke agla kadam batata hai. |
| **deploy** | Website live karwata hai (GitHub Actions). |

## "aaj ka seo": din ke hisaab se
- **Somvar:** rank check + pichhle hafte se tulna.
- **Mangalvar:** ek naya content page (guide ya "manufacturer India" / HS code page).
- **Budhvar:** directory / LinkedIn / Google Business ki copy (listing likho).
- **Guruvar:** ek product page ka sudhaar.
- **Shukravar:** weekly check + agle hafte ka plan.

## Niyam (galat claim kabhi nahi)
- **MOQ, price, lead time, certification, capacity, saal, client names** tab hi likhe jayenge jab aap
  bataoge. Claude apne se kuch nahi banata. Jo info nahi hai, wo poochega.
- Country pages sirf unhi deshon ke liye badhenge jahan sach mein bechna hai. Patla/dohraya hua content nahi.
- Manufacturing partner (Miracle Nonwoven Industries) ka zikr jaisa abhi hai waisa hi rahega.

## Priority markets (research, Oct 2026)
- **Tier 1:** USA, UAE, UK, Saudi Arabia, Germany. Poora zor yahin.
- **Tier 2:** Australia, South Africa, Netherlands, Qatar, Oman.
- Baaki country pages jaise hain waise. Final chunav apne enquiries/visitors ke data se.

## Target keywords (volume Search Console / Keyword Planner se pakka karna)
- needle punched nonwoven fabric manufacturer India
- nonwoven felt manufacturer / exporter India
- PP geotextile manufacturer India, nonwoven geotextile exporter India
- automotive nonwoven felt supplier India, custom GSM nonwoven felt
- HS code nonwoven felt (56021000, 560314 ...): importers yahi dhundhte hain
- country: "nonwoven felt supplier <country>", "geotextile supplier <country>"

## India page-one targets (research 16 Oct 2026)
Jaipur / "manufacturer India" keywords are owned by IndiaMART, JustDial and older Jaipur sites. Realistic page-one targets are informational long-tail where page one is small blogs and social posts:
- geotextile for road construction India -> /guides/geotextile-for-road-construction
- geotextile GSM for road construction India -> /guides/geotextile-gsm-for-road-construction-india
- nonwoven geotextile for railway track India -> /guides/nonwoven-geotextile-for-railway-track-india
Skipped as too crowded: geobags, automotive felt India, HS-code India (data sites), Jaipur-named keywords.

## "non woven manufacturers in India" (head keyword, 17 Oct 2026)
Page one today: ANFA members list, IndiaMART, KK NonWovens, Scribd, a "Top 10" listicle, revenuebase, Singhal, NWFI, favouritehub. Mostly spunbond/PP sellers and directories. Our niche is needle punched and thermal bonded felt and geotextile, so we do not claim to be a spunbond maker. Work done: pillar guide /guides/nonwoven-manufacturers-in-india (process types, how to choose, honest about what we make), home title/description now carry "Nonwoven Manufacturer India", the pillar is linked from all country pages. This head term needs authority (links, listings); expect months, not weeks. Do not publish a "Top 10 manufacturers" list of named competitors (cannot verify the claims).

## Export keyword research (16 Oct 2026)
Overseas SERPs (UAE, Saudi Arabia, Australia): page one is local distributors and local manufacturers, which is hard for an Indian exporter; keep those pages, aim at "from India" long-tail. Africa and South Asia SERPs (Kenya, Nigeria, Nepal, Sri Lanka, Bangladesh) are Chinese factories, B2B portals and a few Indian sellers: weaker, closer to India, and infrastructure-driven. Work done: every country title now reads "Nonwoven Felt Supplier from India to <country>" and the H1 says "from India"; five new market pages added (Kenya, Nigeria, Nepal, Sri Lanka, Bangladesh). Pause any of them in /hq (Markets) if you do not want to sell there.

## Daily niche India pages (standing order from the owner, 16 Oct 2026; TWO a day from 24 Oct 2026)
Owner's boss wants the site to grow every day. From 24 Oct: TWO new guide pages a day, made automatically at 9:44 IST each morning by the scheduled task "Daily SEO pages" (it wakes the Claude session that set it up, so that session needs the GitHub connector) and opened as one PR; the owner says "merge karo". Quality rule stays: each page must target a different search intent from every existing page (check guides.js first); if a topic would mostly repeat an existing guide, skip it and take the next. Each day ONE new guide page for a low-competition niche keyword, India angle, honest content only. Pick the next topic from the queue, check the SERP first (TinyFish search), write it in client/src/data/guides.js (copy an existing guide's shape; `published` = today), link it from the matching product FAQ (client/src/data/seo.js) and the country-page area map (client/src/pages/ExportMarket.jsx), build (ALLOW_LOCAL_BUILD=1 npm run build in client/), run `npm run smoke`, PR + merge, then verify live with a ?cb= cache-buster. Tick the topic off here.
Queue (tick when done):
- [x] orthopaedic cast padding nonwoven India (16 Oct)
- [x] shoulder pad nonwoven fabric India (wadding/needle punched pads for garments) (17 Oct)
- [x] shoe insole board / strobel nonwoven India — SKIPPED, owner declined this page (19 Oct). Do not write it again.
- [x] filter felt for bag filters in cement, steel and power plants India (extend the dust-collector angle) (20 Oct)
- [x] geobag fabric (nonwoven geotextile for geobags) India (21 Oct)
- [x] geotextile for canal and pond lining India (22 Oct)
- [x] geotextile for landfill and mining India (23 Oct)
- [x] automotive felt for OEM interiors India (headliner, hood insulator, carpet underlay) (23 Oct)
- [x] luggage and bag support felt India (24 Oct)
- [x] packaging and protective felt India (24 Oct)
- [x] flooring underlay felt India: SKIPPED (25 Oct), already covered by /guides/carpet-backing-and-underlay-felt (underlay under carpet, laminate, vinyl, wood).
- [x] Hindi guide: non woven geotextile (test) (25 Oct) -> /guides/non-woven-geotextile-hindi. Guide.jsx now takes a `lang` field on a guide (sets lang attr, inLanguage, Hindi labels, numbered section ids). Watch Search Console for this URL before writing more Hindi pages.
- [x] airlay vs needle punch (Search Console query, 26 Oct) (26 Oct) -> /guides/airlay-vs-needle-punch-nonwoven
Export process pages (28 Oct). Export buyers ask process questions, not country questions — the 32
per-country pages were merged into 6 regions on 21 Oct because they were 63.7% identical. Topics here
must be about the trade, not the destination.
- [x] Incoterms (EXW/FOB/CFR/CIF/DAP) for a nonwoven buyer (28 Oct)
- [x] export documents for nonwoven and geotextile from India (28 Oct)
- [x] sampling to bulk: what happens between the sample and the first container (29 Oct)
- [ ] payment terms an Indian supplier and an overseas buyer usually agree — HOLD: the owner has not confirmed any payment terms, so do not write until he does

Queue extension (23 Oct). Topics marked (ask) need the owner to confirm we make or sell it before writing; ask in the PR, skip until answered.
- [x] geotextile behind retaining walls (drainage and filter layer) India (25 Oct)
- [x] geotextile for embankments and highways on soft soil India (26 Oct)
- [x] how to install nonwoven geotextile on site (laying, overlaps, anchoring) (26 Oct)
- [x] geotextile for French drains and subsurface drains: SKIPPED (26 Oct), already covered by /guides/geotextile-for-drainage-and-erosion-control.
- [x] geotextile for paver block and interlocking tile bases (30 Oct) -> /guides/geotextile-under-paver-blocks-india
- [x] geotextile for gabion and stone pitching backing (31 Oct) -> /guides/geotextile-gabion-stone-pitching-india
- [x] geotextile for hill slope protection and landslide repair India (1 Nov) -> /guides/geotextile-hill-slope-protection-india
- [x] geotextile for green roofs and terrace gardens India (2 Nov) -> /guides/geotextile-green-roof-terrace-garden-india
- [x] geotextile for sports field and turf drainage (4 Nov) -> /guides/geotextile-sports-field-turf-drainage-india
- [x] geotextile for solar plant access roads India (6 Nov) -> /guides/geotextile-solar-plant-access-roads-india
- [x] geotextile for tunnel waterproofing protection layer (9 Nov) -> /guides/geotextile-tunnel-waterproofing-protection-india
- [x] apparent opening size (AOS) of geotextile explained (5 Nov) -> merged into /guides/geotextile-test-methods-explained
- [x] CBR puncture and grab tensile tests for geotextile explained (5 Nov) -> same pillar guide
- [x] geotextile vs geomembrane: which one a project needs (6 Nov) -> /guides/geotextile-vs-geomembrane
- [x] how many square metres in a geotextile roll, and roll weight from GSM (25 Oct)
- [x] automotive boot / trunk liner felt: SKIPPED (11 Nov), already covered part by part in /guides/automotive-felt-oem-interiors-india.
- [x] automotive wheel-arch liner felt: SKIPPED (11 Nov), same guide covers it.
- [ ] recycled PET felt in India (where recycled fibre works and where it does not)
- [ ] acoustic felt for buildings: ceilings, wall panels, partitions India
- [ ] thermal insulation felt for appliances (AC, refrigerator, washing machine, geyser)
- [ ] mattress and upholstery felt India
- [x] felt grow bags and plant root bags (owner said yes, 23 Oct) (25 Oct)
- [x] capillary mat felt for nurseries and hydroponics: SKIPPED, owner said no (23 Oct). Do not write it.
- [x] painter's felt / floor protection mat: SKIPPED, owner said no (23 Oct). Do not write it.
- [x] exhibition carpet / needle punched event carpet India (owner said yes, 23 Oct) (25 Oct)
- [x] craft and DIY coloured felt sheets: SKIPPED, owner said no (23 Oct). Do not write it.
- [x] felt thickness vs GSM: how they relate (10 Dec) -> /guides/felt-thickness-vs-gsm (with density calculator)
- [x] how to read a nonwoven test report (what each line means) (5 Nov): geotextile side covered in /guides/geotextile-test-methods-explained; a felt-only version only if Search Console asks for it
- [x] what decides the price of needle punched felt (factors only, no prices) (11 Nov) -> /guides/needle-punched-felt-price-factors-india
- [x] FOB, CIF and other Incoterms for buying nonwovens from India: SKIPPED (16 Nov), already covered by /guides/incoterms-nonwoven-felt-india.
- [x] how many rolls fit in a 20 ft / 40 ft container (method, not a fixed number) (16 Nov) -> /guides/rolls-per-container-nonwoven-felt-india
- [x] how to request and evaluate a nonwoven sample: SKIPPED (16 Nov), already covered by /guides/how-to-test-a-nonwoven-felt-sample.

Queue extension (16 Nov, keyword check). Every topic above that is still unticked needs the owner to confirm what we make (recycled PET, building acoustic felt, appliance insulation, mattress felt), so the queue was stalled. SERP check on 16 Nov added these; the first two use products and claims already on the site:
- [x] geotextile for pipeline and cable protection India (18 Nov) -> /guides/geotextile-pipeline-cable-protection-india
- [x] (12 Dec -> /guides/how-long-does-geotextile-last) how long nonwoven geotextile lasts: what decides its life (polymer, sunlight before cover, burial conditions, chemistry). No years promised. Informational, high search interest.
- [ ] (ask) paving fabric under asphalt overlays, India (bitumen-absorbing nonwoven interlayer, reflective crack control). SERP is manufacturer product pages. Needs the owner to confirm we make a paving-grade nonwoven (bitumen retention, heat stability) before anything is written; skip until answered.
Queue extension (16 Dec, Google autocomplete, see research/2026-12-16-keyword-map.md). Real searches with no page yet:
- [x] non woven geotextile price in India: what decides the rate per square metre (16 Dec) -> /guides/non-woven-geotextile-price-india
- [x] non woven geotextile by weight: 100, 120, 150, 200, 250, 300, 400 GSM (16 Dec) -> /guides/non-woven-geotextile-gsm-weights
- [x] geotextile vs geogrid: which one a job needs (16 Dec) -> /guides/geotextile-vs-geogrid
- [x] felt ka GSM kaise nikale: Hinglish page (16 Dec) -> /guides/felt-ka-gsm-kaise-nikale
- [x] geotextile for waterproofing: SKIPPED (16 Dec), owner said we do not make a light waterproofing reinforcement fabric. Do not write it.
Queue extension (18 Dec, from the same 16 Dec autocomplete data):
- [x] geotextile vs weed barrier / landscape fabric (18 Dec) -> /guides/geotextile-vs-weed-barrier-fabric
- [x] polyester felt roll and sheet, and polyester felt vs wool felt (21 Dec) -> /guides/polyester-felt-vs-wool-felt
- [x] non woven felt meaning and uses (22 Dec) -> /guides/non-woven-felt-meaning-and-uses
Queue extension (22 Dec, from the 16 Dec autocomplete data; all earlier non-(ask) topics done):
- [x] PP felt / polypropylene felt filter bags (22 Dec) -> /guides/pp-felt-filter-bag-polypropylene
- [x] felt backed carpet: SKIPPED (23 Dec), owner agreed it is a consumer search, not a B2B buyer one. Do not write it.
- [x] carpet pad / rug pad felt: SKIPPED (23 Dec), consumer search. Do not write it.
- [x] floor protection felt roll / painter's fleece for contractors (added and written 25 Dec; buyers are contractors, distributors, converters) -> /guides/floor-protection-felt-roll-india
- [x] does water pass through geotextile (added and written 25 Dec, owner asked for content on the top competitor keywords) -> /guides/does-water-pass-through-geotextile
- [x] geotextile for airport runways, taxiways and aprons (written 25 Dec) -> /guides/geotextile-airport-runway-taxiway-apron-india (added 25 Dec; EPC buyers; SERP is product listings; keep separate from the road guides, no project claims)
- [x] geotextile under industrial yards, warehouse floors and hardstands (written 29 Dec) -> /guides/geotextile-warehouse-floor-industrial-yard-india (added 25 Dec; EPC and developer buyers; check overlap with the solar access road and paver guides first)
Rule from 23 Dec (owner): new topics must be ones a B2B buyer types (price, spec, grade, supplier, export, a named industrial use). Skip home, garden, DIY and retail searches. The routine now runs Tuesday and Friday.
Checked and NOT added: "needle punched felt supplier Jaipur" (crowded with local Jaipur makers and traders; /india and /needle-punched-felt-india already cover it) and "geotextile for river bank and flood embankments" (overlaps the gabion, geobag and hill slope guides).
Rules: no MOQ, price, lead time, certification, capacity, client names, years or standards-compliance claims; MoRTH/IRC/RDSO/BIS only as "confirm the current edition with your engineer"; we make needle punched and thermal bonded only (not spunbond, spunlace, meltblown); keep the Miracle Nonwoven Industries wording; do not name or rank competitors.

## Weekly log (Search Console, Web, last 7 days)
Search Console data 2-3 din peeche chalta hai; har entry mein asli date range likho.

### 23 Oct 2026 (data 14-20 Oct)
- Clicks 0, impressions 26, CTR 0%, avg position 16.9.
- Countries: India 9, USA 7, Uganda 3; UAE, Canada, Libya, Lithuania, France, Kuwait, Pakistan 1 each.
- Pages (25 with impressions): nonwoven-geotextile-guide 6, polyester-vs-polypropylene-nonwoven 5,
  needle-punched-vs-thermal-bonded-nonwoven 3+2, gsm-in-nonwoven-fabric 2+2, guides index 2,
  geotextile-gsm-for-road-construction-india 2, home 2, automotive-nvh-felt-guide 2.
  Impressions almost all on informational guides; product pages barely show yet.
- Queries shown (Google hides most low-volume ones): polypropylene felt, non-woven needle felt rolls,
  nonwoven geotextile (1 each).
- Trailing-slash URLs (e.g. /guides/gsm-in-nonwoven-fabric/) still listed: old impressions from before
  the .htaccess 301 fix. Live check 23 Oct: slash URLs 301 to the clean URL, canonical correct. No action.
- Takeaway: normal for a two-week-old site. Guides are the entry door, so every guide must link
  clearly to its product page and the enquiry form. Recheck next Friday: impressions trend, first
  clicks, and whether USA/Uganda keep showing.

## Jo Claude nahi dekh sakta (aap paste karo)
Search Console ke numbers, IndiaMART/TradeIndia/Google Business ke login, admin panel ka data.
Wo ya to screenshot bhejo ya number paste karo.

## Badi strategy
Poora 90 din ka plan, India vs world, authority aur AI search: [SEO-STRATEGY.md](SEO-STRATEGY.md).

## Pehle se ho chuka
Search Console verified, Bing Webmaster Tools (imported from Search Console 26 Oct; sitemap Success, 73 URLs), sitemap, IndexNow, six export region pages, auto deploy, admin panel.

## Abhi pending (aapki taraf se info chahiye)
MOQ aur sample policy, lead time, Miracle ki certifications, asli photos/video,
kin deshon mein sach mein bechna hai.
