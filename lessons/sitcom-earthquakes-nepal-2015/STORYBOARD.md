# Storyboard — *Fault Line Live* Episode 2: The Earthquake Crystal Ball

**Topic:** `earthquakes-nepal-2015` ("Earthquakes & Nepal 2015 Case Study")  
**Source of truth:** `lib/topics/earthquakes-nepal-2015/guide.ts`  
**Cast:** `ryan` (Ryan Koh, 13), `ms_das` (Ms Das), `plate` (Plate), `biome` (Biome), `gauge` (Gauge), `narr` (Narrator)  
**Kit:** `["sitcom", "geo9"]` + topic art helpers in `lessons/sitcom-earthquakes-nepal-2015/lib.js` (`ep2*` prefix).  
**Format:** 8 chapters (`cold`, `waves`, `scales`, `nepal`, `respond`, `manage`, `recap`, `quiz`), 73 narration lines, ~1,850 words (~11 min).

---

## Shared Episode Art (`lib.js`)
- `ep2Panel(parent, w, h, title, stroke)` — sleek dark card panel matching Room G3 / stage styling.
- `ep2QuakeRings(parent, col, maxR)` — concentric expanding seismic wavefront rings from a focus dot.
- `ep2Seismograph(parent, w, h)` — animated live seismograph drum + swinging stylus + scrolling seismic trace (supports calm, small P-wave, big S-wave, and huge logarithmic spikes).
- `ep2Building(parent, kind, o)` — animated building cutaway (`'unreinforced'` brick cracking/toppling, `'rigid'` snapping, `'aseismic'` flexing smoothly on rubber base-isolation pads with steel X-bracing and roof pendulum damper, or `'lic'` Nepal house with horizontal timber ring-beams & lightweight corrugated roof).

---

## 0. `cold`: The Earthquake Crystal Ball (`card: False`)
**Layout:** Room G3 establishing shot → Ryan's booth with glowing cardboard "Quake Predictor 3000" & glue-stiff brick tower → rapid mockumentary confessionals from Plate, Gauge, and Biome → Ms Das sets the Room G3 rescue plan → *FAULT LINE LIVE* Episode 2 title card with full cast.
- `open`: Room G3 establishing shot with **QUAKES AUDIT — FOUR BLUNDERS** red alert card + `Room G3 · Year 9 Geography · Singapore` chip.
- `ryan1`: Ryan smugly unveils his cardboard "Quake Predictor 3000", mislabelled underground "epicentre", tiny M7.8 bar, and glue-hardened rigid brick tower.
- `plate1`: **SHOWPIECE:** Plate confessional — blasts Ryan's crystal ball (**IMPOSSIBLE!** stamp) and flips the focus/epicentre cross-section right-side-up (Focus = underground, Epicentre = surface above!).
- `gauge1`: Gauge confessional — slams Ryan's linear bar chart as M7.8 rockets to **100× wave amplitude** and **1,000× energy** over M5.8!
- `biome1`: Biome confessional — re-tags Nepal's **Everest avalanche** from Primary to **SECONDARY** and shakes Ryan's rigid tower until it snaps while an aseismic model flexes safely.
- `das1`: Ms Das + Ryan in Room G3 with the 4-part roadmap card (Seismic Waves → Scales → Nepal 2015 → The 3 Ps).
- `title`: *FAULT LINE LIVE — Episode 2: The Earthquake Crystal Ball* title card with all 5 cast members smiling along the bottom rail.

## 1. `waves`: Stick-slip faults, focus & seismic waves
**Layout:** Room G3 & dark stage alternating with animated fault-line cross-section, wave-type comparator, focus-vs-epicentre cutaway, and shallow-vs-deep attenuation panel.
- `quote`: Ms Das introduces the famous geographer rule verbatim ("earthquakes don't kill people; collapsing buildings do") with a split visual contrasting safe flexing frame vs collapsing masonry.
- `stickslip`: **SHOWPIECE:** 4-step animated **stick-slip** cross-section along all four plate margins: two rock blocks snag along jagged fault teeth, bend elastically as strain meter climbs to red, then snap violently with camera shake and expanding seismic rings!
- `pwaves`: Biome demonstrates fast push-pull **P-waves** (~6 km/s, longitudinal compression pulses passing through both solid and liquid zones).
- `swaves`: Plate demonstrates slower side-to-side **S-waves** (~3.5 km/s, transverse shear sine wave blocked at liquid barrier) plus rolling **surface waves** causing worst building collapse.
- `focusepi`: Gauge animates the **Focus (hypocentre)** underground vs **Epicentre** directly vertically above on Earth's surface, highlighting the **F = Fault below / E = Earth's surface** mnemonic.
- `depth`: **SHOWPIECE 2:** Side-by-side **Shallow Focus (< 70 km)** vs **Deep Focus (> 300 km)** cross-section of identical magnitude — short wave path hits surface violently (red) while long deep path fades (cool blue) as waves lose energy.
- `ryan1`: Ryan's locked-in summary card cementing stick-slip, P/S/surface waves, and shallow focus danger.

## 2. `scales`: Logarithmic magnitude vs Mercalli scale
**Layout:** Dark stage with animated logarithmic energy tower, seismograph drum, worked-example step cards, and split-town Mercalli comparison.
- `puzzle`: Ms Das poses the discovery puzzle: Nepal's **M7.8** vs **M5.8** (+2.0 steps) — "twice as strong?" Crossed out as the logarithmic curve shoots upward.
- `mag`: Gauge introduces **Moment Magnitude** (replacing **Richter**) with live animated `ep2Seismograph` — objective energy at the focus, open-ended logarithmic decimal scale, **one** number per quake.
- `jumps`: **SHOWPIECE:** Animated logarithmic bar jump! M5 → M6 (**+1.0 = 10× amplitude, ≈ 32× energy**) → M7 (**+2.0 = 100× amplitude, 1,000× energy**) with golden memory-hook chip.
- `ex1`: Ryan steps through Worked Example 1: **M5.0 vs M7.0** (`7.0 − 5.0 = 2.0` → `10² = 100×` amplitude, `31.623² = 1,000×` energy), plus quick check **M5.0 vs M8.0** (`10³ = 1,000×` amplitude).
- `mercalli`: Biome introduces **Modified Mercalli Intensity Scale (I–XII)** — subjective observed local shaking & physical damage from eyewitnesses/surveys, Roman numerals **I** (barely felt) to **XII** (total destruction), **many** values per quake.
- `compare`: Plate presents the clean side-by-side `geo9Compare` table: Moment Magnitude vs Modified Mercalli.
- `ex2`: **SHOWPIECE 2:** Worked Example 2 — single **M6.8** quake hitting two equidistant towns: **Town X** on **soft river mud** (amplified waves + **liquefaction**, unreinforced brick → **Mercalli X**) vs **Town Y** on **solid bedrock** (steel frame → **Mercalli V**).
- `tip`: Ms Das locks in the exam check: always read whether a question asks for **amplitude** (powers of 10) or **energy** (powers of ≈ 32 / 1,000 per +2.0)!

## 3. `nepal`: Nepal 2015: causes, primary & secondary
**Layout:** Himalayan tectonic cross-section, Kathmandu lake-bed basin animation, primary vs secondary sorting showpiece, and GDP proportion bar chart.
- `puzzle`: Ms Das asks why Nepal's **M7.8** (~**63× less energy** than Japan's 2011 **M9.0**) still shattered Kathmandu in 60 seconds.
- `cause`: **SHOWPIECE:** Animated **Indian–Eurasian collision margin** cross-section! Indian Plate rams north at **~45 mm/yr (4.5 cm/yr)** along the **Main Himalayan Thrust**, shallow focus **~8–15 km (USGS ~8.2 km)** near **Barpak, Gorkha District** (~80 km NW of Kathmandu), Saturday **25 April 2015 (11:56 am)**, plus **M7.3 aftershock (12 May 2015)** — stamped **COLLISION · NO VOLCANOES!**.
- `vuln`: Biome animates **Kathmandu's soft ancient lake-bed clay** wobbling like jelly in a bowl beneath dense **LIC** unreinforced brick/mud-mortar homes — plus how Saturday midday timing (school holiday, farmers outdoors) saved tens of thousands!
- `primary`: Gauge displays the **Primary Effects (Direct Shaking)** panel: **~9,000 dead (~8,964)**, **~22,000 injured**, **~3.5 million homeless (>600,000 homes destroyed, ~288,000 damaged)**, **UNESCO sites** (**Dharahara Tower**, **Kathmandu Durbar Square**, Patan & Bhaktapur), **>7,000 schools**, **1,000+ health facilities**, severed utilities.
- `sec1`: Plate displays **Secondary Effects — Slope Hazards**: **Mount Everest avalanches** (~19–22 killed at Base Camp), **Langtang Valley** ice-rock avalanche (~250+ dead/missing), and **thousands of landslides** blocking mountain roads & damming the **Kali Gandaki River**.
- `sec2`: Gauge displays **Secondary Effects — Economic & Human Fallout** + Worked Example 2 GDP calculation: **~$5 billion ÷ ~$20 billion annual GDP × 100 = 25%** (estimates **25–35% of GDP**), vs Japan's larger raw dollar cost ($235B) being a smaller GDP share for an HIC; tourism slump (~800,000 visitors/yr), buried rice harvests, tent-camp disease risks.
- `test`: Ms Das delivers the **Direct Shaking Test** sorting panel (Dharahara Tower + 600,000 homes = Primary; Everest avalanche + road landslides = Secondary).
- `ryan1`: Ryan's crisp 4-fact Nepal anchor card (`25 April 2015 · M7.8 · 8–15 km focus · ~9,000 dead · 3.5M homeless · ~$5B`).

## 4. `respond`: Nepal 2015: immediate vs long-term
**Layout:** Himalayan aid bottleneck map, immediate vs long-term timeline (`Hours 0–72` → `Years 2–6+`), staged-grant inspection visual, and LIC constraints card.
- `bottleneck`: **SHOWPIECE:** Animated Nepal relief bottleneck diagram — C-17 planes circling congested single-runway **Tribhuvan International Airport**, red landslide blocks cutting mountain roads, and too few helicopters struggling in poor mountain weather!
- `imm1`: Gauge covers **Immediate Responses — Search & Rescue**: local Nepalese digging by hand + international SAR (**India's Operation Maitri**, China, UK, USA, Japan, **Singapore's SCDF 55-strong Operation Lionheart** & **SAF** medical/C-130 airlifts) using sniffer dogs & thermal cameras.
- `imm2`: Biome covers **Immediate Responses — Survival & Digital Tools**: UK **DEC** (>£85 million), Red Cross, Oxfam, UN delivering tents, tarpaulins, clean water, food rations & field hospitals before monsoon; **Facebook Safety Check**, **Google Person Finder**, and **OpenStreetMap** volunteers mapping rubble.
- `long1`: Plate reveals **Long-Term ("Build Back Better")**: **National Reconstruction Authority (NRA)** training **>50,000 local masons** and paying **~$3,000** housing grants in **3 inspected stages** (foundation → walls → roof) for timber-band & reinforced-concrete homes.
- `eval`: Ms Das steps through Worked Example 2 (staged grants): **Advantage** (forced genuine seismic corner & timber/concrete bands) vs **Drawback** (engineer inspection delays left remote families in corrugated-iron shelters through cold winters & monsoons).
- `long2`: Biome shows long-term rebuilding: **>7,000 schools**, clinics, **Araniko Highway** (linking Kathmandu to China), water/hydropower, restoring **Kathmandu Durbar Square**, reinforced **Dharahara Tower**, & Everest/Annapurna trekking trails (urging tourists to return!), plus landslide hazard mapping & Langtang relocations.
- `lic`: Gauge evaluates **Why LIC Recovery Took 5+ Years**: despite **~$4 billion** pledged, rugged Himalayan terrain, monsoon rains, low tax revenue, constitution politics, slow grant bureaucracy, and a late-2015 border fuel blockade slowed rebuilding.
- `clock`: Ryan locks in the **Monsoon Clock** rule: rescue/tents/water/Safety Check (hours–weeks) = **Immediate**; codes/masons/schools/heritage (months–years) = **Long-Term**.

## 5. `manage`: Reducing risk: Predict, Protect & Prepare
**Layout:** Predict vs EEW P/S-wave race diagram, interactive aseismic skyscraper cutaway, LIC appropriate-tech timber-band house, and Prepare 72-hour kit visual.
- `puzzle`: Ms Das contrasts volcanoes (days/weeks warning) with Japan's **11 March 2011 (M9.0, 2:46 pm)** — buried fault stress fractures in milliseconds without reliable precursors.
- `predict`: Plate explains **1. PREDICT (Limited!)**: exact date/time/magnitude/location prediction is **impossible**. Scientists CAN map long-term **probabilities** & **seismic gaps** (western Nepal, southern San Andreas) and monitor weak precursors (seismometers, GPS/laser strainmeters, radon).
- `eew`: **SHOWPIECE:** Animated **P-wave vs S-wave Early Warning Race**! Japan's **J-Alert** detects fast **P-waves (6.0 km/s)** *after* rupture starts, sending alerts **5–60 s** ahead of destructive **S-waves (3.5 km/s)** — automatically braking **27 Shinkansen bullet trains** (zero derailments in 2011)! Stamped **DETECTION ≠ PREDICTION!**
- `eewmath`: Gauge runs the worked calculation (**210 km** from focus): S-waves `210 ÷ 3.5 = 60 s`; P-waves `210 ÷ 6.0 = 35 s` → **25 s gap** at the city (up to **60 s** from an epicentre sensor!).
- `protect1`: **SHOWPIECE 2:** Animated **Aseismic Skyscraper Cutaway** flexing smoothly during a tremor — **Base isolation** (rubber-and-lead shock pads decoupling building from ground), **Steel cross-bracing** (diagonal X-frames forming rigid triangles against twist/shear), and **Tuned mass dampers** (**Taipei 101's 660-tonne steel sphere**, floors 87–92, cutting sway up to **40%**).
- `protect2`: Biome adds extra Protect features: deep bedrock piles, ductile steel frames, **shatterproof laminated glass**, **automatic gas & electricity shut-off valves** (stopping secondary fires!), and open evacuation parks (land-use planning).
- `lictech`: Ms Das compares HIC vs LIC engineering — instead of unaffordable $50M dampers, rural Nepal saves far more lives per dollar with **appropriate technology**: **horizontal timber/concrete ring-beams**, **lightweight corrugated roofs**, and bamboo/wire-mesh wall reinforcement!
- `prepare`: Ryan unpacks **3. PREPARE**: **Drop, Cover, and Hold On** drills (Japan's **1 September Disaster Prevention Day**), **72-hour grab-bag** (water, non-perishable food, torch, **whistle**, first-aid kit, radio, medicine, IDs), bolted bookcases/water heaters, and family meeting points.
- `eval`: Ms Das delivers the 6-mark essay verdict: **Protect + Prepare** vastly outperform **Predict** — and tailor engineering to **HIC vs LIC** wealth!

## 6. `recap`: Save yourself some marks (`short: "★"`)
**Layout:** Room G3 final-bell stage with 4 memory-hook badges followed by 6 crisp red-cross/green-tick exam-trap cards.
- `intro`: Ms Das rings the Room G3 final bell — 4 memory hooks + 6 exam traps!
- `hooks`: Ryan flashes all 4 `guide.ts` mnemonics (`F = Fault / E = Earth's surface`; `10× Shake / 32× Energy (+1.0) · 100× / 1,000× (+2.0)`; `Drop, Cover, Hold On!`; `The 3 Ps`).
- `t1`: Plate — Trap 1: Focus (underground) vs Epicentre (surface directly above).
- `t2`: Gauge — Trap 2: Logarithmic scale — never say M7 is "slightly bigger" than M6, and separate **amplitude (10×)** from **energy (≈ 32×; +2.0 = 1,000×)**!
- `t3`: Biome — Trap 3: Nepal 2015 was a **collision margin** (NO active volcanoes), and **Everest/Langtang avalanches** are **secondary effects**!
- `t4`: Ms Das — Trap 4: Immediate (tents/SAR/water, hours–weeks) vs Long-Term (building codes/masons/schools, months–years) — plus cite exact Nepal figures!
- `t5`: Plate — Trap 5: Exact earthquake prediction is **impossible** — **Earthquake Early Warning** detects P-waves *after* rupture, NOT before!
- `t6`: Ryan — Trap 6: Buildings must **flex**, not stay rigid — and recommend **low-cost LIC retrofits** (timber ring-beams, lightweight roofs) for rural Nepal, not $50M dampers!

## 7. `quiz`: Quick-fire quiz (`short: "?"`)
**Layout:** `geo9QuizScene` game-show stage with 5 timed questions (`pause: 4.0`) + outro to **Practise** (hidden cleanly before stinger) + 2-line sitcom callback stinger showcasing Ryan's fixed **P-wave Early Warning + Timber-Ring-Beam + 72-Hour Kit** diorama stamped **QUAKE-SAFE APPROVED!**.
- `intro` → `q1`/`a1` (Focus vs epicentre & shallow depth) → `q2`/`a2` (M5.0 vs M7.0 amplitude & energy) → `q3`/`a3` (Nepal margin + Everest/Langtang avalanches secondary) → `q4`/`a4` (Nepal immediate vs long-term response examples) → `q5`/`a5` (EEW detection not prediction + Protect/Prepare + LIC retrofit) → `outro` → `sting1` → `sting2`.
