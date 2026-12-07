# Storyboard — *Fault Line Live*, Episode 4: The 40-Metre Tidal Wave

**Topic:** `tsunamis-japan-2011` (Year 9 Geography — Tsunamis & Japan 2011 Case Study)
**Source of truth:** `lib/topics/tsunamis-japan-2011/guide.ts`
**Format:** 8 chapters (Cold open, 5 teaching chapters, Recap & Exam Traps, Quick-fire Quiz + Stinger).
**Reusable Episode 4 library (`lessons/sitcom-tsunamis-japan-2011/lib.js`):**
- `ep4Panel(parent, w, h, title, stroke)` — framed dark glass stage card with golden header & divider.
- `ep4QuakeRings(parent, col, maxR)` — expanding seismic focus rings (`g.upd(t, rate)`).
- `ep4WaveProfile(parent, o)` — animated ocean-to-coast cross-section with seabed, rising wave front, shoaling compression, and coastal town (`g.set(p, t)`).
- `ep4BarPair(parent, left, right, o)` — animated comparative vertical bar chart (`g.set(p)`).
- `ep4Pill(parent, text, o)` — rounded high-contrast status chip.

---

## `cold`: The 40-Metre Tidal Wave (`card: False`)
**Layout & art:** Room G3 establishing shot with Ryan's bright "Tsunami Survival Poster" and wooden surfboard, cutting to rapid confessional myth-busts by Plate, Biome, and Gauge, then Ms Das's Room G3 mission card, finishing on the full-cast *Fault Line Live* Episode 4 title card.
- `open`: Room G3 establishing shot; red **TSUNAMI POSTER AUDIT — FOUR MYTHS** card + `Room G3 · Year 9 Geography · Singapore` chip.
- `ryan1`: Ryan smugly unveils his surfboard and poster claiming tsunamis are giant curling "tidal waves", safe after wave one, Tokyo skyscrapers fell in 2011, and Nepal lost less than Japan.
- `plate1`: **SHOWPIECE** — Plate confessional: crosses out `TIDAL / SURF WAVE` with animated red strike-through + stamps `NOT A TIDAL WAVE!`, showing a submarine megathrust snapping vertically upward.
- `biome1`: Biome confessional: Tokyo skyscrapers sway safely during M9.0 shaking while an animated 15–40 m tsunami surge overtops a 10 m seawall and floods Fukushima's 5.7 m wall.
- `gauge1`: Gauge confessional: animated flip from absolute dollars (`$235B+` vs `$5B`) to percentage of national GDP (`~4%` vs `~25%`) revealing the HIC vs LIC paradox.
- `das1`: Ms Das & Ryan in Room G3; roadmap card listing Shoaling Physics, Japan 2011 Impacts, Immediate vs Long-Term Responses, and HIC vs LIC Comparison.
- `title`: *FAULT LINE LIVE* Episode 4: The 40-Metre Tidal Wave title card with all five cast members lined up along the bottom.

## `shoaling`: Tsunami generation & coastal shoaling
**Layout & art:** Room G3 discovery puzzle → Spotlight stage with animated submarine megathrust cross-section, deep-to-shallow shoaling animation, step-by-step `v = √(g × d)` calculator board, and animated coastal drawdown beach scene.
- `puzzle`: Deep Pacific ship floating gently over a <1 m swell vs a 20–40 m wall hitting a coastal town 30 minutes later + Japanese meaning *"harbour wave"*.
- `megathrust`: **SHOWPIECE** — Animated destructive subduction margin: oceanic slab locks, bends overriding plate down, then snaps vertically upward 5–10+ m, lifting the entire ocean column into a multi-wave train.
- `transform`: Split diagram comparing sideways conservative (transform) slip (minimal vertical uplift, rare tsunamis) vs upward destructive megathrust snap (massive water lift).
- `deep`: Deep open ocean (~4,000 m) telemetry readout: speed ~720–800 km/h (jetliner icon), wavelength 100–200+ km, wave height ~0.5–1 m.
- `shoal`: **SHOWPIECE** — Live coastal shoaling cross-section (`ep4WaveProfile`) animating **S-F-W-H**: rising seabed creates friction → front slows to 30–50 km/h → wavelength compresses to a few km → water piles upward like a motorway traffic bottleneck into a 10–40 m surging wall.
- `formula`: Step-by-step worked math card for `v = √(g × d)`: `d = 4,000 m`, `v = √40,000 = 200 m/s`, `× 3.6 = 720 km/h`, `180 ÷ 720 = 0.25 h = 15 min`.
- `shallowcalc`: Coastal slowdown check: `d = 90 m` → `v = √900 = 30 m/s` (`108 km/h`) vs `200 m/s` offshore, lighting up a speed-drop gauge.
- `drawdown`: Animated coastal beach where water drains backward hundreds of metres exposing bare mudflats and flopping fish, with bright green EVACUATE UPHILL arrow + "Wave train: wave 2 or 3 can be taller!" warning.
- `sfwh`: Ryan locks in the **S-F-W-H** four-step chain and hangs up his surfboard.

## `tohoku`: Japan 2011: causes & primary impacts
**Layout & art:** Room G3 puzzle → Japan Trench subduction tectonic cross-section → animated map/run-up comparison of flat Sendai plain vs narrow V-shaped Sanriku bay → primary impacts data board & 1,000-year geological blind spot.
- `puzzle`: Tokyo skyscraper swaying safely during M9.0 shaking while a towering tsunami overtops a 10 m seawall — revealing >90% of deaths were by drowning, not building collapse.
- `cause`: **SHOWPIECE** — Animated Japan Trench cross-section: 11 March 2011, 14:46, M9.0; Pacific Plate subducting under Okhotsk microplate (North American/Eurasian zone) at ~8–9 cm/yr, 500 km rupture 70–130 km east of Sendai, seafloor snaps up 7–10 m while eastern Honshu sinks ~1 m.
- `arrival`: Primary impacts overview: waves hit in 15–30 min; ~18,500 dead or missing (~15,900 dead + ~2,500 missing), 6,000+ injured, >90% drowning; 120,000+ buildings destroyed (Minamisanriku, Rikuzentakata).
- `sendai`: Flat Sendai plain run-up diagram: 10–15 m surge pushing 10 km inland, submerging Sendai Airport and sweeping roads, railways, and ports away.
- `rias`: **SHOWPIECE** — Top-down animated funnel comparison: wide flat Sendai coast (10–15 m) vs narrow V-shaped Sanriku bays/rias like Miyako compressing water sideways and vertically up to 38–40.5 m!
- `blindspot`: Geological sand-layer cross-section showing engineers designed 6–10 m walls for M8 averages, missing ancient sand beds proving rare M9 megathrusts strike Tōhoku roughly every 1,000 years.
- `check`: Ryan summarizes tectonic cause vs direct primary impacts before turning to knock-on secondary disasters.

## `secondary`: Fukushima Daiichi & secondary impacts
**Layout & art:** Primary vs Secondary divider → SHOWPIECE animated Fukushima Daiichi cross-section cascade (safe shutdown → 15 m wave over 5.7 m wall → flooded basement diesel generators → 3 meltdowns → 20 km evacuation) → winter shelter crisis & $235B global supply-chain map → 5-number anchor bar.
- `rule`: Clean two-column Primary vs Secondary classification card so students never mix direct impacts with knock-on disasters.
- `fukushima1`: **SHOWPIECE** — Fukushima Daiichi cutaway: reactors automatically shut down safely during M9.0 shaking, then an animated 15 m wave surges 9.3 m over the 5.7 m seawall (`15 − 5.7 = 9.3 m`).
- `fukushima2`: Basement diesel backup generators flood → cooling-pump electricity fails → 3 reactor cores overheat and melt down → radioactive fallout & ~150,000+ evacuated from a 20 km exclusion zone.
- `shelters`: Winter infrastructure shock panel: 450,000+ displaced into cold snowy shelters, 4.4 million homes without electricity, 1.5 million without running water.
- `economy`: Global economic shock map: US$235B+ World Bank direct cost (costliest natural disaster ever), halting Toyota, Sony, and Honda supply chains in Europe & North America plus shutting Japan's nuclear fleet.
- `anchors`: **11-9-40-18.5-235** glowing five-tile memory bar locking in every Japan 2011 anchor number.
- `ryanrecap`: Ryan separates direct tsunami primary impacts from Fukushima and global supply-chain secondary cascades.

## `responses`: Japan 2011: immediate & long-term responses
**Layout & art:** Room G3 Shinkansen puzzle → animated P-wave vs S-wave rail-braking race → Kamaishi drills & ancient tsunami stone + SDF rescue panel → Long-term seawall evaluation & hillside relocation → S-net seafloor cable observatory & nuclear/renewable shift → time-horizon sorter.
- `puzzle`: 27 Shinkansen bullet trains racing at 270 km/h on 11 March 2011 — glowing **0 DEATHS** badge!
- `pwaves`: **SHOWPIECE** — Animated seismic wave race: fast P-waves (~6–8 km/s) reach coastal sensors first → near-light-speed radio/fibre alert (~300,000 km/s) beats destructive S-waves (~3.5–4.5 km/s) by 15–60 s → JMA SMS/TV alarms + UrEDAS auto-brakes halt all 27 Shinkansen safely!
- `kamaishi`: Community preparedness card: "Miracle of Kamaishi" (99.8% of ~3,000 pupils ran uphill) + carved ancient tsunami stone quoting *"Do not build your homes below this point!"*.
- `rescue`: Immediate emergency response grid: 100,000 SDF troops deployed within 48 h, rescue teams from 20+ nations (UK, USA, China, Singapore), 2,000+ heated shelters, plus firefighters pumping seawater at Fukushima with a 20 km exclusion zone.
- `seawalls`: Long-term coastal engineering: ~400 km of new reinforced concrete seawalls up to 12.5–14.7 m + coastal pine forests + elevated highways, paired with balanced **PRO vs CON** evaluation (blocks moderate waves & buys evacuation time vs huge cost, blocks ocean views/fisheries/tourism, false security).
- `relocate`: Land-use zoning hillside cutaway: towns like Rikuzentakata & Minamisanriku raise ground 10+ m and relocate homes onto hillsides, reserving low tsunami red zones for parks, ports, and warehouses.
- `snet`: **SHOWPIECE** — Animated Japan Trench fibre-optic network: **S-net** (150+ seafloor pressure/seismic sensors along 5,500 km of cable) fixing 2011's initial 3–6 m underestimate, plus nuclear safety overhaul (elevated backup generators) & solar/wind/LNG energy trade-off.
- `sort`: Time-horizon test (`geo9Compare`): Immediate (seconds–weeks: Shinkansen braking, SDF rescue) vs Long-Term (months–years: hillside relocation, S-net gauges).
- `takeaway`: Ms Das highlights top-band evaluation: weigh seawalls against hillside relocation and connect pre-hazard preparation to saved lives.

## `hiclic`: HIC vs LIC: Japan 2011 vs Nepal 2015
**Layout & art:** Room G3 paradox puzzle → side-by-side building-code comparison → SHOWPIECE animated dual bar chart (`$235B+ vs $5B` flipping next to `~4% GDP vs ~25% GDP`) → healthcare/landslide/aid contrast → physical geography trap & Risk Equation → **B-E-H-A-G** checklist.
- `puzzle`: Japan 2011 (HIC, M9.0 — ~60× more energy + 40 m tsunami) vs Nepal 2015 (LIC, Gorkha, M7.8, shallow 8–15 km, landlocked) setup card.
- `buildings`: Split cross-section: Japan's strictly enforced aseismic skyscrapers (base isolation, cross-bracing) swaying safely vs Nepal's unreinforced brick/mud-mortar homes collapsing in Kathmandu & rural villages (~9,000 dead, ~22,000 injured, 3.5M homeless).
- `paradox`: **SHOWPIECE** — Dual animated bar chart (`ep4BarPair`): Left shows absolute cost (`$235B+` vs `$5B` — **47×** larger in Japan, GDP/capita ~$46,000 vs ~$750); Right shows % of national GDP (`~4%` vs `~25%` — **over 6× deeper** shock in Nepal!).
- `gdpmath`: Crisp calculation card: Japan `235 ÷ 5,875 × 100 = 4%`; Nepal `5 ÷ 20 × 100 = 25%`; Ratio `235 ÷ 5 = 47×`.
- `aid`: Healthcare & recovery comparison: Japan self-funded, insured, 100,000 SDF troops, key roads reopened in weeks vs mountainous Nepal where landslides blocked roads to Langtang & Gorkha, scarce hospitals, heavy NGO/foreign aid, slow multi-year recovery.
- `physical`: Busting the death-toll trap: Japan had more total deaths (~18,500 vs ~9,000) ONLY because of an extraordinary M9.0 megathrust + 40 m tsunami, NOT weaker preparation!
- `risk`: Disaster Risk Equation visual banner: `Risk = (Hazard × Exposure × Vulnerability) ÷ Capacity to Cope` — showing how HIC wealth raises exposed asset value while slashing vulnerability and boosting coping capacity.
- `behag`: Five-badge **B-E-H-A-G** checklist (Buildings · Economy $ vs % GDP · Healthcare & Warnings · Aid dependence · Geography) + comparative sentence frame (`Whereas Japan… Nepal…`).

## `recap`: Save yourself some marks (`short: "★"`)
**Layout & art:** Stage & Room G3 recap spotlight. Three glowing memory-hook strips (`S-F-W-H`, `11-9-40-18.5-235`, `B-E-H-A-G`), followed by six numbered Exam Trap cards straight from `guide.ts`.
- `intro`: Exam recap banner (3 memory hooks + 6 exam traps).
- `hooks`: Progressive pop-in of `S-F-W-H`, `11-9-40-18.5-235`, and `B-E-H-A-G`.
- `t1`–`t6`: Six dedicated trap cards (tidal-wave term & multi-wave train; forgetting seabed friction in shoaling; mixing primary vs secondary impacts; mixing immediate vs long-term responses; quoting total $ without % of GDP; unit conversions `×3.6`, `×60` & one-sided seawall verdict).

## `quiz`: Quick-fire quiz (`short: "?"`)
**Layout & art:** `geo9QuizScene` with 5 timed Q&A cards (`pause: 4.0` countdown ring) covering shoaling/drawdown, speed math (`d = 90 m`), Fukushima cascade (`15 − 5.7 = 9.3 m`), P-waves/Shinkansen & immediate vs long-term, and HIC vs LIC `% GDP` paradox, followed by the Practise outro (hidden before stinger) and a 2-line sitcom stinger where Ryan swaps his surfboard for his upgraded Tsunami Briefing Board and Plate & Gauge stamp it **GEOGRAPHY APPROVED!**.
