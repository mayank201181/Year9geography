# Fault Line Live — Episode 5 Storyboard
**Episode:** Ep 5 · *The Ozone Hole Heater* (`climate-change-science-impacts` — Climate Change: Causes & Global Impacts)  
**Set:** Room G3 (Year 9 Geography Mapping Room, Singapore) & Spotlight Stage (`geo9StageBg`)  
**Cast:** Ryan Koh (`ryan`), Ms Das (`ms_das`), Plate (`plate`), Biome (`biome`), Gauge (`gauge`), Narrator (`narr`)  
**Kit:** `["sitcom", "geo9"]` (`geo9Director`, `geo9Room`, `geo9StageBg`, `geo9Title`, `geo9Cast`, `geo9Card`, `geo9Steps`, `geo9Compare`, `geo9Stamp`, `geo9QuizScene`)  
**Shared Episode Lib:** `lessons/sitcom-climate-change-science-impacts/lib.js` (reusable `ep5Panel`, `ep5Pill`, `ep5WaveArrow`, `ep5IceCubeCup`, `ep5Thermo`, `ep5RiskBar` helpers — every top-level name prefixed `ep5`)

---

## 0. `cold`: The Ozone Hole Heater (`card: False`)
Room G3 establishing shot → Ryan unveils his "Climate Crisis Myth-Buster" booth with 4 classic climate blunders → 3 rapid confessional cuts (`biome`, `plate`, `gauge`) → Ms Das introduces Earth's thermal blanket and global climate reality → **FAULT LINE LIVE** Episode 5 title card with full cast.
- `open`: Room G3 establishing zoom; crimson **CLIMATE BOOTH AUDIT — 4 BLUNDERS** alert card + Room G3 location chip.
- `ryan1`: Ryan stands smugly beside his booth showing a rainy Orchard Road selfie ("warming paused!"), a painted **ozone hole** letting Sun heat pour in, a glowing volcano heater, and an overflowing ice-cube cup!
- `biome1`: **SHOWPIECE** — Biome confessional: animated radiation cross-section splits **Ozone Hole (CFCs → UV)** from **Enhanced Greenhouse Effect (GHGs → outgoing long-wave IR)**, stamping `NOT THE OZONE HOLE!` while pointing out a single rainy morning is **weather**, not 30-year **climate**.
- `plate1`: Plate confessional: volcanic eruption blasts reflective **sulphate aerosols** (cooling ~0.5 °C for 1–3 years, <1% of human CO₂) and floating ice cube melts in a glass without raising the waterline — because **thermal expansion** and **melting land ice** raise seas!
- `gauge1`: Gauge confessional: Arctic feedback dial flips from fake "GOOD NEWS!" smile to flashing **SELF-AMPLIFYING POSITIVE FEEDBACK!** warning + 420+ ppm CO₂ meter.
- `das1`: Ms Das & Ryan in Room G3; mission roadmap card covering greenhouse physics, natural vs human causes, 800,000-year evidence, feedback loops, and climate injustice across Maldives, Bangladesh, the Sahel & Singapore.
- `title`: `geo9Title` card (**FAULT LINE LIVE** — *Episode 5: The Ozone Hole Heater*) with all 5 cast members along the bottom rail.

## 1. `blanket`: Weather, climate & the greenhouse blanket
Room G3 + spotlight stage; animated planetary thermometer puzzle, short-wave vs long-wave radiation showpiece, molecular transparency breakdown, and natural vs enhanced + ozone separation.
- `weather`: Split comparison card: **Weather** (hours–days: sudden thunderstorm over Orchard Road or chilly London winter week) vs **Climate** (at least **30 years** average temperature, rainfall, wind).
- `venus`: Discovery puzzle graphic: Mercury sunlit side (**430 °C**) vs farther-away **Venus (465 °C, 96% CO₂)**, plus Earth without atmosphere (**−18 °C**) vs with atmosphere (**+15 °C**, a **+33 °C** lift!).
- `wavelength`: **SHOWPIECE** — Animated **SW-In, LW-Trap** diagram: incoming yellow **short-wave solar radiation** passes cleanly down to Earth's surface; Earth warms and emits wavy red **long-wave infrared (IR) heat** upward; greenhouse gas molecules vibrate, absorb, and bounce much of it back down!
- `trace`: Molecular composition panel: **78% N₂ + 21% O₂ = 99%** of dry air are symmetric 2-atom molecules transparent to IR; trace 3+ atom gases (**H₂O, CO₂, CH₄, N₂O**, under **0.1%** of dry air) vibrate at outgoing IR frequencies and control planetary temperature.
- `natural`: Natural vs Enhanced side-by-side atmospheric blanket (`geo9Compare`): **Natural greenhouse effect** (~280 ppm CO₂, keeps Earth habitable at +15 °C) vs **Enhanced greenhouse effect** (human/anthropogenic extra GHGs thickening blanket in the **troposphere**).
- `ozone`: Two-layer atmosphere split stamping **SEPARATE ISSUES!**: Stratospheric **ozone depletion** (CFCs → harmful **UV** light) vs Tropospheric **enhanced greenhouse effect** (CO₂, CH₄, N₂O → trapped outgoing **IR** heat).
- `ryanfix`: Ryan's locked-in checklist card: 30-year climate, **SW-In / LW-Trap**, natural good vs enhanced dangerous, and ozone hole strictly separate!

## 2. `causes`: Natural vs human causes & CO₂ math
Spotlight stage + Room G3; M-S-V natural drivers vs F-A-D human drivers + worked CO₂ percentage increase calculation.
- `msvfad`: Overview banner introducing **M-S-V vs F-A-D** — why rapid warming since the **Industrial Revolution (~1750)** cannot be blamed on slow natural cycles.
- `milan`: **SHOWPIECE PART 1** — Animated **Milankovitch orbital cycles** diagram showing Earth's stretched orbit (**eccentricity**, ~100,000 yrs), axial tilt (**obliquity**, ~41,000 yrs), and axial wobble (**precession**, ~26,000 yrs) pacing ice ages over millennia.
- `solar`: **S — Solar output** panel: **11-year** sunspot cycle + Maunder Minimum — yet satellite data since **1978** are flat/slightly dipping while Earth warms!
- `volc`: **V — Volcanic eruptions** panel: **Mount Pinatubo (1991)** blasts **SO₂** into stratospheric sulphate aerosols causing **~0.5 °C cooling** for **1–3 years**; global volcanic CO₂ **0.2–0.3 Bt/yr = <1%** of human **~37 Bt/yr**!
- `fossil`: **F — Fossil fuels** (coal, oil, natural gas in power, factories, cement, cars, planes → **>75%** of global GHGs): animated **Mauna Loa Keeling Curve** (since **1958**: 315 → 420+ ppm with seasonal sawtooth) climbing from **~280 ppm** (1750) to **420+ ppm** today!
- `ag`: **A — Agriculture & livestock** potency bars: cattle/sheep & flooded rice paddies emit **methane (CH₄)** (**28–30×** CO₂ over 100 yrs, **~80×** over 20 yrs); artificial nitrogen fertilisers emit **nitrous oxide (N₂O)** (**~273×** CO₂!).
- `deforest`: **D — Deforestation double blow** visual (Amazon & Southeast Asian peat forests cleared for ranching, palm oil, timber): (1) burning/rotting trees **releases stored CO₂**, AND (2) **destroys a living carbon sink** that absorbed CO₂ via photosynthesis!
- `co2calc`: **SHOWPIECE PART 2** — Worked Example (`geo9Steps`): Atmospheric CO₂ from **280 ppm** (1750) to **420 ppm** (2024 Mauna Loa) → `420 − 280 = 140 ppm` → divide by **ORIGINAL** `280` (`140 ÷ 280 = 0.5`) → `× 100 = 50%` increase!
- `pair`: Exam strategy card: check **timescale & direction** for M-S-V, and pair every F-A-D activity with its exact gas (fossil fuels → CO₂, livestock/rice → CH₄, fertilisers → N₂O, deforestation → CO₂ release + lost sink).

## 3. `evidence`: Ice cores, T-E-A & rising sea levels
Room G3 + spotlight stage; direct vs proxy evidence, 800,000-year Antarctic ice-core chart, sea-level dual-engine cutaway, TEA graph method, and worked sea-level calculation.
- `puzzle`: Discovery puzzle card: global thermometer networks began **~1850** and satellites in the **1970s** — how do we know 420+ ppm breaks an **800,000-year** record? Answer: natural **climate proxies**!
- `direct`: Direct instrumental & satellite dashboard: weather stations, ships, **Argo floats** & satellites show **~+1.2 °C** warming since **1850–1900** (past 10 yrs warmest decade); Arctic late-summer sea ice shrinking **12–13% per decade** since **1979**; retreating glaciers (Alps, Andes, Himalayas) + **Greenland** & **Antarctic** ice sheets losing mass.
- `sealevel`: **SHOWPIECE PART 1** — Animated **Sea-Level Rise Tank** (**20–24 cm** since 1900; rate more than doubled from **~1.4** to **>3.6–4.5 mm/yr**): (1) **Thermal expansion (~40–50%)** as oceans absorb **>90%** of excess heat; (2) **Melting land ice (~50–60%)** from glaciers & ice sheets.
- `floating`: Animated **Archimedes Ice-Cube Glass** proving floating Arctic sea ice already displaces its own mass of water — melting it causes **NO direct sea-level rise**!
- `icecore`: **SHOWPIECE PART 2** — Animated **800,000-year Antarctic Ice-Core CO₂ Graph** (3 km cores at **EPICA Dome C** & **Vostok**): trapped air bubbles + oxygen isotopes oscillate inside **180–280 ppm** across eight glacial–interglacial cycles — then shoot vertically past **420 ppm**!
- `proxies`: Biological & historical proxy pair: **Tree rings (dendrochronology)** (wide = warm/wet, narrow = cold/dry) + **Phenology** (earlier blooms, migrations & **Kyoto's 1,200-year cherry blossom diaries** since **812 CE**, shifting from mid-April to late March!).
- `tea`: **T-E-A** climate graph board: **T — Trend** (rises steadily, accelerating after 1980), **E — Evidence** (quote two values with years & units, e.g. **−0.1 °C** in 1900 to **+1.2 °C** in 2023), **A — Anomaly** (1945–1970 cooling dip or **2016 El Niño** spike).
- `slrcalc`: Worked Example (`geo9Steps`): Rate jumps **1.5 mm/yr** → **4.5 mm/yr**: (a) `(4.5 − 1.5) ÷ 1.5 × 100 = 200%` increase (tripled!); (b) over **50 years**: `4.5 × 50 = 225 mm` ÷ `10 = 22.5 cm`!

## 4. `feedbacks`: Feedback loops, oceans & extreme weather
Spotlight stage + Room G3; animated ice–albedo & permafrost–methane loops, Arctic amplification math, coral bleaching vs ocean acidification, and +7% water-vapour extremes.
- `albedo`: Discovery puzzle graphic: fresh snow & sea ice reflect up to **85%** of sunlight (**albedo ~0.85**), while dark open ocean absorbs **>90%** (**albedo ~0.06**). Melting ice speeds warming up — a **positive feedback loop** means **self-amplifying**, NEVER "good"!
- `iceloop`: **SHOWPIECE PART 1** — Animated 4-step **Ice–Albedo Feedback Loop**: (1) Warming → (2) Bright Arctic ice melts → (3) Dark ocean exposed (lower albedo, absorbs extra solar energy) → (4) Extra warming → drives **Arctic amplification (3–4×** global rate)!
- `arctcalc`: Worked Example (`geo9Steps`): Global warming **1.2 °C** × **3.5** Arctic rate = **4.2 °C**! Ice reflects **85%** (absorbs **15%**); dark sea reflects **10%** (absorbs **90%**) → **75 percentage points** more absorbed (**6×** as much)!
- `permloop`: **SHOWPIECE PART 2** — Animated 4-step **Permafrost–Methane Loop**: **Permafrost** (ground frozen ≥ **2 consecutive years** in Siberia, Alaska, northern Canada, holding **1,400–1,600 billion tonnes** of carbon) thaws → microbes decompose organic matter → release **CH₄ & CO₂** → stronger greenhouse warming → thaws more permafrost!
- `bleach`: **Ocean Crisis 1 — Coral Bleaching**: animated vibrant reef turning bone-white as marine heatwaves (**+1–2 °C**) cause corals to expel symbiotic **zooxanthellae** algae and starve (**Great Barrier Reef**, 5 mass bleachings **2016–2024**).
- `acid`: **Ocean Crisis 2 — Ocean Acidification**: oceans absorb **25–30%** of CO₂ → **carbonic acid (H₂CO₃)** → surface pH drops **8.2 → 8.1** (**~30% rise in acidity**), weakening calcium carbonate shells of corals, oysters & plankton!
- `weather`: Extreme weather & shifting biomes board: warm oceans (**>26.5 °C**) supercharge **tropical cyclones**; warmer air holds **~7% more water vapour per +1 °C** (**Clausius–Clapeyron**) → heavier floods AND parched soils/megafires (**Australia 2019–20**, **Canada 2023**); poleward/uphill shifts threaten **polar bears**, **pika**, and expand **desertification**.
- `loopchain`: Exam strategy card: draw feedbacks as a **4-step closed loop**, never mix up bleaching vs acidification, and trace floating sea-ice melt → lower albedo → extra warming → Greenland melt → rising seas!

## 5. `people`: Climate injustice: four places compared
Room G3 + spotlight stage; vulnerability equation, 4 contrasting case-study cards (Maldives, Bangladesh, Sahel, Singapore), health/migration impacts, and worked per-capita inequality math.
- `justice`: Discovery puzzle & **Climate Injustice** equation: **Vulnerability = Exposure × Sensitivity ÷ Adaptive Capacity**. **HICs** built wealth on historical fossil fuels, while **LICs** and **SIDS** emit tiny fractions yet suffer worst impacts with fewest resources.
- `maldives`: **Case Study 1 — Maldives (SIDS)**: **<0.01%** global CO₂, ~1,200 coral islands in 26 atolls, **80% < 1 m** above sea level; coastal erosion, **saltwater intrusion** into freshwater lenses, coral bleaching hitting fishing & tourism (**>25% of GDP**); expensive artificial raised island **Hulhumalé (~2 m)**.
- `bangladesh`: **Case Study 2 — Bangladesh (LIC/NEE)**: Low-lying **Ganges–Brahmaputra–Meghna** delta (>170M people, ~0.3% global CO₂); a **1 m** rise floods **~10–15%** of land, displacing **15–20M+** people; **salinisation** ruins fertile rice paddies; deadlier cyclone storm surges.
- `sahel`: **Case Study 3 — The Sahel (LIC belt)**: Semi-arid belt south of Sahara (**Mali, Niger, Chad, Burkina Faso, Sudan**); tiny per-capita CO₂; rising heat, erratic rains & droughts drive **desertification**, crop/livestock loss, food/water conflict, and **climate migration** (note: **1951 Refugee Convention** does not yet formally recognise "climate refugees").
- `singapore`: **SHOWPIECE** — **Case Study 4 — Singapore (HIC city-state)**: High physical exposure (**~30% of land < 5 m**, imports **>90% of food**, warming ~2× global average with **Urban Heat Island**, intense flash floods & **dengue**) — YET **high adaptive capacity** (**S$100B+** coastal defence budget, drainage, cooling, diversified food imports)!
- `health`: Vector-borne diseases & heat stress board: warmer, wetter conditions speed up *Aedes* mosquitoes (**dengue** in Singapore/SE Asia) and push *Anopheles* mosquitoes (**malaria**) into cooler **East African highlands**; extreme heat cuts outdoor construction & farm hours for low-income workers.
- `ratio`: Worked Example (`geo9Steps`): Country A (HIC) emits **14 tonnes CO₂/person** vs Country B (Sahel LIC) **0.7 tonnes/person** → `14 ÷ 0.7 = 140 ÷ 7 = 20 times` greater!
- `compare`: Exam strategy card: always compare **physical exposure** AND **adaptive capacity**, drop exact place-based numbers, and chain physical → social → economic → health impacts!

## 6. `recap`: Save yourself some marks (`short: "★"`)
Room G3 + spotlight stage: 3 memory hooks panel + 6 Year 9 Climate Change exam trap cards straight from `guide.ts`.
- `intro`: Recap intro banner (**3 memory hooks** + **6 Year 9 Climate Change exam traps**).
- `hooks`: Three-strip memory hook board lighting up sequentially: **SW-In, LW-Trap**, **M-S-V vs F-A-D**, and **T-E-A**.
- `t1`..`t6`: Six crisp trap cards (ozone hole ≠ greenhouse effect & natural vs enhanced; SW-In/LW-Trap wording; sea-level rise = thermal expansion + land ice, NOT floating sea ice; positive feedback = self-amplifying & coral bleaching ≠ ocean acidification; volcanoes cool short-term & <1% CO₂ + weather ≠ 30-yr climate; divide by ORIGINAL in % change & drop exact place facts for Maldives/Bangladesh/Sahel/Singapore).

## 7. `quiz`: Quick-fire quiz (`short: "?"`)
`geo9QuizScene` with 5 timed questions (`pause: 4.0`), outro to Practise (hidden before stinger), and 2-line sitcom callback stinger showing Ryan's fixed Room G3 Climate Board stamped **CLIMATE CERTIFIED!**.
