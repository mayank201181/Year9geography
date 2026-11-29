import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // PAPER P3 — Written Exam Practice: Seismic Science & Nepal 2015 Impacts
  // =========================================================================
  {
    id: "earthquakes-nepal-2015-p3",
    title: "Written Paper 3 — Earthquake Processes, Measurement & Nepal 2015 Impacts",
    questions: [
      {
        id: "earthquakes-nepal-2015-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "earthquake-causes-measurement",
        marks: 2,
        question: "Distinguish between P-waves and S-waves in terms of their relative speed, motion, and the states of matter through which each can travel.",
        hints: [
          "Recall 'P = Primary / Push-pull' (fastest, ~6 km/s) versus 'S = Secondary / Side-to-side' (slower, ~3.5 km/s).",
          "State which wave travels through both solids and liquids and which is restricted to solids only.",
        ],
        modelAnswer:
          "P-waves are the fastest compressional push-pull seismic waves (about 6 km/s) and travel through both solids and liquids, including Earth's molten outer core. By contrast, S-waves are slower transverse side-to-side shear waves (about 3.5 km/s) that travel through solid rock only and cannot pass through liquids.",
        markScheme: [
          { point: "Describes P-waves accurately: fastest / push-pull compressional motion travelling through both solids and liquids", keywords: ["fastest", "push-pull", "compressional", "liquids"] },
          { point: "Describes S-waves accurately: slower / side-to-side shear motion travelling through solids only", keywords: ["slower", "side-to-side", "shear", "solid rock only", "solids only"] },
        ],
        commonError: "Swapping the properties of P-waves and S-waves—especially claiming S-waves pass through liquids or arrive before P-waves.",
      },
      {
        id: "earthquakes-nepal-2015-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "earthquake-causes-measurement",
        marks: 2,
        question: "Explain why a shallow-focus earthquake (under 70 km deep, such as Nepal's ~8–15 km rupture) inflicts far heavier surface shaking than a deep-focus earthquake (> 300 km) of the exact same Moment Magnitude.",
        hints: [
          "Both earthquakes release the exact same total energy underground at the focus—so why is surface shaking different?",
          "Compare how much energy seismic waves lose over a short vertical distance versus hundreds of kilometres of rock.",
        ],
        modelAnswer:
          "Although both ruptures release identical total energy at the focus, seismic waves from a shallow break travel only a short distance to the surface and lose very little energy along the way. Waves rising from more than 300 km down spread out and dissipate far more energy through deep rock before reaching buildings, leaving surface shaking much weaker.",
        markScheme: [
          { point: "Notes that shallow waves travel a much shorter distance to the surface so less energy dissipates", keywords: ["short distance", "shorter", "very little energy", "less energy"] },
          { point: "Contrasts deep-focus waves spreading out and losing more energy through deep rock, causing weaker shaking", keywords: ["dissipate", "spread out", "weaker", "deep rock"] },
        ],
        commonError: "Claiming shallow earthquakes have a larger Moment Magnitude or release more energy than deep quakes of the same magnitude.",
      },
      {
        id: "earthquakes-nepal-2015-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "earthquake-causes-measurement",
        marks: 3,
        question: "Calculate how many times greater (a) the seismic wave amplitude and (b) the energy released are for an M7.6 earthquake compared with an M5.6 earthquake, and explain why seismologists use a logarithmic scale rather than a linear scale.",
        hints: [
          "First find the magnitude jump: 7.6 − 5.6 = +2.0 steps.",
          "Recall the two golden +2.0 ratios: amplitude = 10² = 100×, energy = 31.6² = 1,000×.",
          "Explain why compressing tiny M1 tremors and colossal M9.5 megathrusts onto one compact number line helps scientists and the public.",
        ],
        modelAnswer:
          "The magnitude difference is +2.0 steps (7.6 − 5.6). Because each +1.0 step multiplies wave amplitude by 10, the M7.6 quake has 10² = 100 times larger seismic wave amplitude. Because each +1.0 multiplies energy by roughly 31.6 (≈ 32), a +2.0 jump releases 1,000 times more energy. Seismologists use a logarithmic scale because earthquake energies span trillions of times—from tiny unnoticed M1 tremors to giant M9.5 megathrusts—so logarithms compress that massive range onto a tidy, readable 1-to-10 number line.",
        markScheme: [
          { point: "Correctly calculates +2.0 wave amplitude ratio as 100 times larger (10²)", keywords: ["100 times", "100x", "100×", "10²"] },
          { point: "Correctly calculates +2.0 energy ratio as 1,000 times more energy", keywords: ["1,000", "1000"] },
          { point: "Explains logarithmic scale compresses an enormous/trillion-fold energy range onto a readable 1-to-10 scale", keywords: ["trillion", "compress", "enormous", "readable", "1-to-10"] },
        ],
        commonError: "Multiplying linearly (2 × 10 = 20× amplitude or 2 × 32 = 64× energy) or mixing up 100× amplitude with 1,000× energy.",
      },
      {
        id: "earthquakes-nepal-2015-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "earthquake-causes-measurement",
        marks: 3,
        question: "Two towns lie equally far from an M6.8 epicentre: Town A (on soft river mud with unreinforced brick houses) records Mercalli X, while Town B (on solid bedrock with steel-framed buildings) records Mercalli V. Explain how one earthquake can produce two very different Mercalli scores.",
        hints: [
          "State clearly what Moment Magnitude measures (one fixed energy value at the focus) versus what Modified Mercalli (I–XII) measures.",
          "Explain how soft river mud affects seismic waves compared with solid bedrock.",
          "Explain how building quality (unreinforced brick versus steel frames) alters observed structural damage.",
        ],
        modelAnswer:
          "Moment Magnitude measures objective energy released at the underground focus, so the whole event has one fixed M6.8 value, whereas Modified Mercalli (I–XII) records subjective local shaking and physical damage that varies from place to place. Beneath Town A, soft river mud traps and amplifies seismic waves, and weak unreinforced brick walls collapse easily, driving damage up to Mercalli X. Beneath Town B, hard bedrock transmits far less amplification while ductile steel frames resist sideways shear, limiting damage to minor Mercalli V cracks.",
        markScheme: [
          { point: "Contrasts one fixed focus magnitude (M6.8) with Mercalli measuring local observed shaking and damage that varies by site", keywords: ["varies", "local", "subjective", "observed"] },
          { point: "Explains geological effect: soft mud/sediment amplifies seismic waves whereas hard solid bedrock does not", keywords: ["amplif", "sediment", "bedrock", "traps"] },
          { point: "Explains construction effect: weak unreinforced masonry collapses easily whereas engineered steel frames resist shear", keywords: ["collapse", "ductile", "resist", "shear", "masonry"] },
        ],
        commonError: "Claiming Town A had a higher Moment Magnitude than Town B, or describing only geology while omitting building quality.",
      },
      {
        id: "earthquakes-nepal-2015-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "nepal-2015-causes-effects",
        marks: 3,
        question: "Assess how casualty tolls in Nepal would likely have changed if the 25 April 2015 M7.8 rupture had occurred at 11:56 am on a Monday or at 2:00 am overnight instead of Saturday midday, citing specific building and school figures.",
        hints: [
          "Monday 11:56 am: contrast Saturday (Nepal's weekly school holiday) with a weekday when children filled >7,000 schools that collapsed or suffered heavy damage.",
          "2:00 am overnight: contrast rural villagers working outdoors at midday with families asleep inside >600,000 unreinforced brick homes that collapsed.",
          "Conclude how human exposure at the exact time of day kept fatalities (~9,000) far lower than worst-case scenarios.",
        ],
        modelAnswer:
          "On a weekday Monday at 11:56 am, hundreds of thousands of Nepalese pupils would have been seated inside classrooms instead of enjoying Saturday's weekly school holiday, risking catastrophic child fatalities across the >7,000 schools destroyed or badly damaged. At 2:00 am overnight, families and rural farmers who were safely outdoors in fields at midday would have been asleep inside >600,000 collapsing unreinforced brick-and-mud houses. Both alternative timings would have greatly increased human exposure inside weak buildings, pushing the toll far beyond the ~9,000 deaths recorded on Saturday midday.",
        markScheme: [
          { point: "Monday midday: explains Saturday is Nepal's school holiday, so weekday classes would have trapped pupils inside >7,000 destroyed/damaged schools", keywords: ["holiday", "7,000", "7000", "classrooms", "pupils"] },
          { point: "2:00 am overnight: explains midday rural outdoor workers would instead have been asleep inside >600,000 collapsing unreinforced homes", keywords: ["outdoors", "asleep", "600,000", "unreinforced", "fields"] },
          { point: "Links timing and indoor exposure to pushing fatalities well beyond the actual ~9,000 death toll", keywords: ["exposure", "9,000", "9000", "far beyond", "weak buildings"] },
        ],
        commonError: "Explaining only daytime visibility without linking Saturday's school holiday to >7,000 destroyed schools and night-time sleep to >600,000 collapsed homes.",
      },
      {
        id: "earthquakes-nepal-2015-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "nepal-2015-causes-effects",
        marks: 4,
        question: "Explain how primary ground shaking during the 2015 Nepal earthquake triggered TWO distinct slope-failure secondary hazards, naming specific Himalayan locations and their human impacts.",
        hints: [
          "Hazard 1: Snow-and-ice avalanches dislodged on steep glaciated peaks—cite Mount Everest Base Camp (~19–22 killed) and/or Langtang Valley (~250+ dead/missing).",
          "Hazard 2: Thousands of rock-and-soil landslides blocking steep rural mountain roads and damming the Kali Gandaki River.",
          "Explain clearly WHY both are secondary hazards (knock-on slope failures triggered *by* shaking) and state their specific human impacts.",
        ],
        modelAnswer:
          "Because steep Himalayan mountain slopes carry loose rock, snow, and hanging glaciers, violent primary shaking triggered two major knock-on secondary slope hazards. First, shaking dislodged massive avalanches at Mount Everest Base Camp—killing about 19–22 climbers—and unleashed a devastating ice-and-rock avalanche that buried Langtang Valley village, leaving 250+ residents and trekkers dead or missing. Second, thousands of landslides cascaded across rural mountain highways, cutting off isolated villages from urgent rescue supplies, and temporarily dammed the Kali Gandaki River, creating a dangerous downstream flash-flood hazard that forced evacuations.",
        markScheme: [
          { point: "Explains avalanche mechanism as knock-on secondary failure of unstable snow/ice/hanging glaciers", keywords: ["avalanche", "knock-on", "glacier", "snow"] },
          { point: "Gives named avalanche place and accurate human toll (Everest Base Camp ~19–22 climbers and/or Langtang Valley ~250+ dead/missing)", keywords: ["everest", "langtang", "250", "19"] },
          { point: "Explains landslide impact cutting off isolated mountain villages by blocking steep roads", keywords: ["landslide", "roads", "highways", "isolated", "cut"] },
          { point: "Names the Kali Gandaki River landslide dam and its downstream flash-flood / evacuation threat", keywords: ["kali gandaki", "dam", "flood", "evacuat"] },
        ],
        commonError: "Classifying the Everest or Langtang avalanches as primary effects, or omitting named places (Langtang, Everest Base Camp, Kali Gandaki) and human impacts.",
      },
      {
        id: "earthquakes-nepal-2015-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "nepal-2015-causes-effects",
        marks: 3,
        question: "Nepal's 2015 earthquake caused roughly US$5 billion in damage when Nepal's annual GDP was about US$20 billion. Calculate this economic loss as a percentage of GDP, and explain why it was far more crippling for an LIC than larger raw dollar losses in wealthy HICs.",
        hints: [
          "Show the calculation clearly: (5 ÷ 20) × 100 = 25% (with overall estimates spanning 25–35% of GDP).",
          "Compare proportional national burden against an HIC like Japan (2011: ~$235B out of a ~$5 trillion economy).",
          "Explain how limited LIC tax revenue forced heavy reliance on international donors and stalled long-term recovery.",
        ],
        modelAnswer:
          "Dividing US$5 billion by US$20 billion gives 0.25, which equals 25% of Nepal's annual GDP (broader assessments put the shock at 25–35% of GDP). Although raw dollar costs in wealthy HICs like Japan ($235 billion in 2011) look much bigger on paper because HIC infrastructure is expensive, they represent a far smaller slice of a multi-trillion-dollar economy. Losing a quarter to a third of one year's entire national output overwhelmed Nepal's small LIC tax base, crippled domestic investment, and made the country heavily dependent on foreign aid pledges to rebuild.",
        markScheme: [
          { point: "Accurately calculates 25% of annual GDP ((5 ÷ 20) × 100; notes 25–35% range)", keywords: ["25%", "0.25", "25-35", "quarter"] },
          { point: "Contrasts proportional GDP share against higher raw dollar losses in wealthy HICs (e.g. Japan's $235B)", keywords: ["proportion", "japan", "235", "slice", "trillion"] },
          { point: "Explains LIC financial vulnerability: small tax revenue, inability to self-fund rebuilding, heavy dependence on foreign aid", keywords: ["tax", "foreign aid", "dependent", "self-fund", "overwhelmed"] },
        ],
        commonError: "Writing only that '$5 billion is a lot of money' without computing the 25% GDP proportion or explaining why LIC tax capacity cannot absorb a 25–35% GDP shock.",
      },
      {
        id: "earthquakes-nepal-2015-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "nepal-2015-causes-effects",
        marks: 3,
        question: "Explain how the destruction of homes, stored farm harvests, and tourism attractions created ongoing secondary hardships for Nepalese communities in the months following April 2015.",
        hints: [
          "Homelessness (~3.5 million): overcrowded tent camps, broken water pipes, sanitation/disease risks as the June monsoon hit.",
          "Agriculture: buried rice/grain harvests inside collapsed rural farmhouses risked acute food shortages once monsoon landslides blocked roads.",
          "Tourism (~800,000 tourists/year): steep drop in visitors slashed wages for guides, porters, hoteliers, and artisans.",
        ],
        modelAnswer:
          "First, leaving roughly 3.5 million people homeless crowded displaced families into temporary tent camps with disrupted water supplies, driving severe sanitation and waterborne disease risks just before the summer monsoon. Second, collapsing rural farmhouses buried stored rice and grain harvests weeks before June monsoon landslides further isolated mountain villages, triggering acute rural food shortages. Third, shattered UNESCO temples and avalanche-damaged trekking trails caused a sharp slump in Nepal's ~800,000 annual tourists, cutting vital income for local guides, porters, guesthouse owners, and craftspeople.",
        markScheme: [
          { point: "Links 3.5M homelessness and temporary camps to poor sanitation, unsafe water, and disease/monsoon exposure", keywords: ["3.5 million", "sanitation", "disease", "camps", "water"] },
          { point: "Explains buried stored rice/grain harvests before the June monsoon created acute rural food shortages", keywords: ["rice", "grain", "monsoon", "food shortage", "hunger"] },
          { point: "Explains collapse in ~800,000 annual tourists cut wages/livelihoods for guides, porters, hoteliers, or artisans", keywords: ["800,000", "guides", "porters", "income", "slump"] },
        ],
        commonError: "Listing only the immediate collapses on 25 April instead of tracing how damaged homes, buried harvests, and lost visitors caused months-long secondary hardship.",
      },
      {
        id: "earthquakes-nepal-2015-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "nepal-2015-causes-effects",
        marks: 4,
        question: "A student claims: 'Nepal's 2015 earthquake was a destructive subduction disaster with active Himalayan volcanoes, and the Everest avalanche was a primary effect because climbers died right away.' Identify and correct BOTH geographical misconceptions using precise Nepal 2015 evidence.",
        hints: [
          "Correction 1 (Plate margin): Name the actual margin type (continental collision) and the two converging continental plates (Indian & Eurasian at ~4.5 cm/yr).",
          "Correction 1 (Volcanoes): Explain why buoyant continental crust does not subduct to generate magma, so Nepal has NO active volcanoes.",
          "Correction 2 (Secondary vs Primary): Explain why the Everest avalanche (~19–22 killed) is a secondary hazard triggered *by* shaking rather than direct shaking itself.",
          "Give a genuine primary effect example from Nepal 2015 (e.g. ~9,000 deaths, >600,000 collapsed homes, Durbar Square / Dharahara Tower).",
        ],
        modelAnswer:
          "First, the student misidentifies the tectonic boundary: Nepal sits on a continental collision margin where the Indian Plate pushes northward into the Eurasian Plate at roughly 4.5 cm/year along the Main Himalayan Thrust. Because two buoyant continental plates crumple upward without oceanic subduction or wet melting, the Himalayas experience powerful shallow earthquakes but have NO active volcanoes. Second, the Mount Everest Base Camp avalanche (killing ~19–22 climbers) was a secondary effect, NOT a primary effect—even though victims died quickly, the avalanche was a knock-on slope failure triggered when primary ground shaking dislodged snow and ice. True primary effects were direct shaking impacts such as >600,000 collapsed homes, ~9,000 deaths, and the collapse of Dharahara Tower and Durbar Square.",
        markScheme: [
          { point: "Corrects margin type to continental collision of Indian and Eurasian plates (~4.5 cm/yr / Main Himalayan Thrust)", keywords: ["collision", "indian", "eurasian", "thrust", "4.5"] },
          { point: "Explains there is no oceanic subduction/magma generation so the Himalayas have NO active volcanoes", keywords: ["no active volcanoes", "no volcanoes", "buoyant", "without oceanic subduction", "magma"] },
          { point: "Corrects Everest avalanche (~19–22 killed) as a secondary knock-on slope failure triggered by shaking", keywords: ["secondary", "knock-on", "dislodged", "slope failure", "19"] },
          { point: "Provides an accurate Nepal 2015 primary effect example (>600,000 homes, ~9,000 deaths, Dharahara Tower, Durbar Square, >7,000 schools)", keywords: ["600,000", "9,000", "dharahara", "durbar", "7,000"] },
        ],
        commonError: "Simply writing 'that is wrong' without naming the Indian–Eurasian collision margin, explaining why no volcanoes form, and justifying why avalanches are secondary.",
      },
      {
        id: "earthquakes-nepal-2015-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "nepal-2015-causes-effects",
        marks: 5,
        question: "'Human vulnerability mattered more than physical magnitude in turning Nepal's 2015 M7.8 rupture into a national catastrophe.' Discuss this statement, weighing both physical and human factors with specific case-study evidence.",
        hints: [
          "Physical argument 1: M7.8 energy along the Main Himalayan Thrust + very shallow focus (~8–15 km) delivering intense surface shaking.",
          "Physical argument 2: Kathmandu's soft ancient lake-bed clay amplifying waves, plus steep glaciated Himalayan slopes triggering Langtang/Everest avalanches and landslides.",
          "Human argument 1: LIC poverty (~$20B GDP), rapid urban growth, and dense unreinforced brick/mud-mortar buildings without enforced seismic codes (>600,000 homes, >7,000 schools collapsed).",
          "Human argument 2: Limited rescue gear, single-runway airport, and poor rural health capacity (~22,000 injured, 3.5M homeless) contrasted with wealthy HICs surviving far larger M9.0 shaking.",
          "Finish with a clear, balanced judgement weighing both sides.",
        ],
        modelAnswer:
          "Physical factors undoubtedly created an extreme seismic hazard on 25 April 2015. The M7.8 rupture along the Main Himalayan Thrust had a very shallow focus (~8–15 km), sending powerful waves directly into Kathmandu's ancient lake-bed clay basin, which amplified ground shaking like jelly. Steep Himalayan topography also multiplied fatalities via secondary avalanches in Langtang Valley (~250+ dead/missing) and Mount Everest Base Camp, alongside thousands of road-blocking landslides. However, human vulnerability was decisive in turning shaking into a catastrophe of ~9,000 deaths and 3.5 million homeless. Even though Japan's 2011 M9.0 quake released roughly 63 times more energy, engineered HIC towers survived shaking far better than Nepal's dense LIC neighbourhoods of unreinforced brick-and-mud homes built without enforced seismic codes. Poverty (~$20B GDP, hit by a ~$5B loss) also left Nepal short of heavy rescue equipment and resilient hospitals. Overall, physical depth and soft basin geology triggered violent shaking, yet human LIC vulnerability mattered more because weak unreinforced buildings—not tremors alone—killed most victims.",
        markScheme: [
          { point: "Evaluates physical seismic/geological drivers: M7.8 + very shallow focus (~8–15 km) + Kathmandu soft ancient lake-bed amplification", keywords: ["shallow", "8-15", "lake-bed", "amplif", "basin"] },
          { point: "Evaluates physical topographic drivers: steep Himalayan slopes triggering Everest/Langtang avalanches and road-blocking landslides", keywords: ["langtang", "everest", "avalanche", "landslide", "topography"] },
          { point: "Evaluates human construction vulnerability: LIC unreinforced brick/mud-mortar buildings lacking enforced seismic codes (>600,000 homes / ~9,000 dead)", keywords: ["unreinforced", "brick", "codes", "9,000", "3.5 million"] },
          { point: "Compares LIC financial/structural fragility (~$5B loss / ~$20B GDP) against HIC resilience (e.g. Japan M9.0 releasing ~63× energy)", keywords: ["63", "japan", "gdp", "5b", "$5", "poverty"] },
          { point: "Reaches a clear, justified overall judgement linking physical hazard with decisive human building vulnerability", keywords: ["overall", "decisive", "mattered more", "not tremors alone"] },
        ],
        commonError: "Describing only human poverty or only physical geology without contrasting both sides and reaching a justified evaluative judgement.",
      },
    ],
  },

  // =========================================================================
  // PAPER P4 — Written Exam Practice: Nepal 2015 Recovery & 3 Ps Management
  // =========================================================================
  {
    id: "earthquakes-nepal-2015-p4",
    title: "Written Paper 4 — Nepal 2015 Recovery, Aseismic Design & 3 Ps Evaluation",
    questions: [
      {
        id: "earthquakes-nepal-2015-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "nepal-2015-responses",
        marks: 2,
        question: "State TWO ways in which digital and social-media tools supported immediate emergency responses in the first days after the 25 April 2015 Nepal earthquake.",
        hints: [
          "Think of platforms that helped anxious families confirm whether relatives were alive (Facebook Safety Check, Google Person Finder).",
          "Recall how thousands of remote global OpenStreetMap volunteers assisted rescue helicopters and aid teams.",
        ],
        modelAnswer:
          "First, Facebook Safety Check and Google Person Finder allowed survivors to mark themselves safe and helped families locate missing relatives quickly. Second, thousands of global OpenStreetMap volunteers traced collapsed streets, blocked mountain roads, and newly formed tent camps from satellite imagery to guide rescue helicopters and relief trucks.",
        markScheme: [
          { point: "Names Facebook Safety Check and/or Google Person Finder helping confirm survivors safe and reunite missing relatives", keywords: ["facebook", "safety check", "person finder", "relatives", "missing"] },
          { point: "Explains OpenStreetMap volunteers mapping collapsed roads and tent camps from satellite imagery to guide rescue teams", keywords: ["openstreetmap", "satellite", "mapped", "traced", "helicopters"] },
        ],
        commonError: "Writing vaguely that 'people posted on social media' without naming specific tools (Facebook Safety Check, Google Person Finder, OpenStreetMap) and their operational role.",
      },
      {
        id: "earthquakes-nepal-2015-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "earthquake-management-3ps",
        marks: 2,
        question: "Identify TWO essential items inside a household 72-hour earthquake emergency grab-bag and explain how each helps survivors after a major tremor.",
        hints: [
          "Choose two items from the guide list: whistle, battery/wind-up radio, bottled water, non-perishable food, torch, first-aid kit, spare medicine, copies of IDs.",
          "Link each item to a specific post-earthquake survival problem (trapped under rubble, broken water pipes, blackouts).",
        ],
        modelAnswer:
          "First, a loud whistle allows a survivor trapped beneath collapsed masonry to alert search-and-rescue crews and sniffer dogs without exhausting their voice or inhaling dust. Second, a battery-powered or wind-up radio lets households receive official emergency shelter, clean water, and aftershock instructions when mains electricity and mobile phone networks fail (alongside bottled water and non-perishable food for three off-grid days).",
        markScheme: [
          { point: "Item 1 with clear survival reason (e.g. whistle to signal rescuers under rubble without shouting, or bottled water when pipes break)", keywords: ["whistle", "signal", "bottled water", "first-aid", "torch"] },
          { point: "Item 2 with clear survival reason (e.g. battery/wind-up radio when power and phone networks fail, or non-perishable food/medicine)", keywords: ["radio", "networks fail", "power", "non-perishable", "medicine"] },
        ],
        commonError: "Simply naming 'water and torch' without explaining *why* each item is vital when mains services fail or buildings collapse.",
      },
      {
        id: "earthquakes-nepal-2015-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "nepal-2015-responses",
        marks: 3,
        question: "Nepal's National Reconstruction Authority paid US$3,000 'Build Back Better' housing grants in three engineer-inspected instalments (foundation, walls, roof) rather than one lump sum. Explain one advantage and one drawback of this approach, and state how mason training supported it.",
        hints: [
          "Advantage: Checking each stage forced compliance with seismic codes so families did not rebuild weak mud-brick homes.",
          "Drawback: Waiting for engineers to inspect remote mountain villages slowed payouts, leaving families in temporary tin shelters through winters and monsoons.",
          "Mason training: Training >50,000 local builders gave rural communities the skills to install low-cost timber bands and reinforced corners.",
        ],
        modelAnswer:
          "One major advantage was quality control: requiring an engineer to sign off the foundation, walls, and roof ensured households genuinely included seismic ring-beams and reinforced corners rather than rebuilding fragile mud-brick walls. One major drawback was severe bureaucratic delay: waiting for scarce engineers to reach remote Himalayan valleys slowed disbursements and left poor families stuck in cold temporary corrugated-iron shelters across multiple winters and monsoons. Training over 50,000 local masons directly supported the scheme by giving rural builders practical skills to construct affordable, code-compliant homes that could pass inspection.",
        markScheme: [
          { point: "Advantage: staged engineer sign-off enforced seismic building compliance (ring-beams/reinforced corners) rather than unsafe mud-brick rebuilding", keywords: ["compliance", "ring-beam", "reinforced", "quality control", "sign off"] },
          { point: "Drawback: inspection bottlenecks/bureaucracy in remote Himalayan valleys delayed rehousing through cold winters and monsoons", keywords: ["delay", "bureaucratic", "remote", "winters", "monsoon", "shelters"] },
          { point: "Explains training >50,000 local masons equipped village builders with low-cost seismic skills to pass inspections", keywords: ["50,000", "50000", "skills", "affordable", "code-compliant"] },
        ],
        commonError: "Mentioning only the advantage of staged grants while ignoring the real inspection delays in isolated mountain districts.",
      },
      {
        id: "earthquakes-nepal-2015-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "nepal-2015-responses",
        marks: 3,
        question: "Explain why restoring UNESCO heritage landmarks (such as Kathmandu Durbar Square and Dharahara Tower) and Himalayan trekking trails was prioritised during Nepal's long-term recovery.",
        hints: [
          "Cite Nepal's tourism scale (~800,000 tourists/year) and its role earning foreign currency in an LIC.",
          "Name the local workers who depend on trekking and cultural tourism (guides, porters, hoteliers, artisans).",
          "Connect revived tourism revenue with financing wider rebuilding and preserving national cultural identity safely (e.g. reinforced Dharahara Tower).",
        ],
        modelAnswer:
          "Before 2015, roughly 800,000 tourists visited Nepal each year, generating vital foreign-exchange earnings that an LIC economy needed after losing 25–35% of its annual GDP. Repairing Mount Everest and Annapurna trekking trails alongside UNESCO squares in Kathmandu, Patan, and Bhaktapur rapidly restored livelihoods for hundreds of thousands of local guides, porters, guesthouse owners, and artisans. Reconstructing landmarks such as a newly reinforced Dharahara Tower also safeguarded cultural heritage safely so visitor confidence—and tax income to fund long-term services—could rebound.",
        markScheme: [
          { point: "Cites tourism scale (~800,000 visitors/year) generating vital foreign currency to recover from the 25–35% GDP hit", keywords: ["800,000", "foreign", "currency", "gdp", "earnings"] },
          { point: "Explains restoration revived jobs and incomes for local guides, porters, hoteliers, and artisans along Everest/Annapurna trails", keywords: ["guides", "porters", "livelihoods", "annapurna", "artisans"] },
          { point: "Notes safeguarding cultural heritage safely (reinforced construction) to restore visitor confidence and national tax revenue", keywords: ["reinforced", "cultural", "confidence", "tax", "rebound"] },
        ],
        commonError: "Treating heritage restoration purely as decoration while failing to connect ~800,000 annual tourists to LIC employment and foreign-currency earnings.",
      },
      {
        id: "earthquakes-nepal-2015-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "earthquake-management-3ps",
        marks: 3,
        question: "Explain how Earthquake Early Warning (EEW) systems such as Japan's J-Alert generate 5–60 seconds of advance notice, state two automated safety actions they trigger, and explain why EEW is NOT true earthquake prediction.",
        hints: [
          "Mechanism: Sensors near a fault detect fast, less-damaging P-waves (~6 km/s) and flash light-speed radio/SMS alerts ahead of slower, destructive S-waves (~3.5 km/s).",
          "Automated actions: Automatically braking Shinkansen bullet trains (27 stopped safely in 2011), shutting off gas valves, or letting citizens Drop, Cover, Hold On.",
          "Distinction: EEW operates *after* fault rupture has already started—it cannot forecast an earthquake before rock breaks.",
        ],
        modelAnswer:
          "When a fault snaps, sensors detect the fastest, low-damage push-pull P-waves (~6 km/s) immediately and broadcast near-instantaneous radio and SMS alerts ahead of the slower, destructive S-waves (~3.5 km/s), creating a 5-to-60-second warning window. Those precious seconds automatically trigger emergency brakes on high-speed Shinkansen bullet trains (safely halting 27 trains in 2011) and close automatic gas shut-off valves to prevent fires while citizens take cover. Crucially, EEW is real-time detection *after* rupture has already begun, NOT prediction before an earthquake starts.",
        markScheme: [
          { point: "Explains P-wave (~6 km/s) vs slower destructive S-wave (~3.5 km/s) speed gap enabling near-instant electronic alerts", keywords: ["p-wave", "s-wave", "faster", "slower", "radio", "sms"] },
          { point: "Gives two valid automated safety actions (braking Shinkansen trains, shutting gas valves, halting lifts/surgeries)", keywords: ["shinkansen", "brakes", "bullet train", "gas", "valves"] },
          { point: "Clearly distinguishes real-time detection *after* rupture begins from pre-rupture prediction", keywords: ["after", "already begun", "detection", "not prediction"] },
        ],
        commonError: "Claiming J-Alert predicts earthquakes before they happen, or stating that EEW detects slow S-waves before P-waves arrive.",
      },
      {
        id: "earthquakes-nepal-2015-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "earthquake-management-3ps",
        marks: 4,
        question: "Explain why high-tech HIC engineering (such as base isolation and tuned mass dampers) is often unsuitable for rural Himalayan villages, and describe TWO low-cost 'appropriate technology' retrofits suited to LICs like Nepal.",
        hints: [
          "Cost/affordability: Base isolators and 660-tonne dampers cost tens of millions of dollars and target tall urban skyscrapers—far beyond LIC rural incomes.",
          "Skills/materials: Rural mountain villages need locally available materials (timber, corrugated tin, wire mesh/bamboo) built by trained local masons.",
          "Retrofit 1: Horizontal timber or reinforced-concrete ring-beams tying masonry walls and corners together.",
          "Retrofit 2: Lightweight corrugated-iron roofs replacing heavy stone slabs, or bamboo/wire-mesh wall reinforcement.",
        ],
        modelAnswer:
          "High-tech HIC solutions such as rubber-and-lead base-isolation bearings or 660-tonne skyscraper tuned mass dampers cost tens of millions of dollars and require specialist cranes and factories, making them completely unaffordable for low-income rural Himalayan households living in low-rise homes. Instead, appropriate technology relies on cheap, locally sourced materials that trained village masons can install easily. First, horizontal timber or reinforced-concrete ring-beams wrap around masonry walls like a belt, tying corners together so walls flex as one unit instead of peeling outward. Second, replacing heavy stone-slate roofs with lightweight corrugated-iron sheets (and reinforcing walls with wire mesh or bamboo) reduces top-heavy swaying and cuts fatal crush injuries.",
        markScheme: [
          { point: "Explains HIC tech is financially unaffordable and designed for tall urban skyscrapers rather than low-rise LIC rural homes", keywords: ["unaffordable", "millions", "skyscraper", "cost", "expensive"] },
          { point: "Explains appropriate technology uses cheap, locally available materials installed by trained local masons", keywords: ["locally", "local", "masons", "cheap", "affordable"] },
          { point: "Retrofit 1: Horizontal timber or concrete ring-beams tying masonry walls/corners together as one box", keywords: ["ring-beam", "timber", "belt", "corners", "peeling"] },
          { point: "Retrofit 2: Lightweight corrugated-iron/tin roofs reducing top-heavy force/crush risk, OR bamboo/wire-mesh wall reinforcement", keywords: ["lightweight", "corrugated", "tin", "bamboo", "wire mesh", "crush"] },
        ],
        commonError: "Recommending Taipei 101 dampers or $50 million base isolators for Nepalese villages instead of low-cost appropriate LIC retrofits.",
      },
      {
        id: "earthquakes-nepal-2015-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "earthquake-management-3ps",
        marks: 3,
        question: "Explain how 'Prepare' measures—specifically 'Drop, Cover, and Hold On' drills, annual national drill days, and securing heavy furniture—reduce injuries during a sudden earthquake.",
        hints: [
          "Drop, Cover, Hold On: shelters head and neck under a sturdy desk away from falling exterior masonry, glass, and collapsing stairwells.",
          "Annual drill days (e.g. Japan's 1 September Disaster Prevention Day): build automatic muscle memory so citizens react calmly in seconds without panic.",
          "Securing furniture: bolting heavy bookcases and water heaters to walls prevents indoor crushing and blocked exits.",
        ],
        modelAnswer:
          "First, practising 'Drop, Cover, and Hold On' trains occupants to shelter their head and neck beneath a sturdy desk instead of sprinting into dangerous stairwells or doorways where falling exterior bricks and shattered glass strike first. Second, nationwide annual rehearsals—such as Japan's Disaster Prevention Day every 1 September—build automatic muscle memory so millions of students and workers act calmly within seconds before panic sets in. Third, bolting heavy bookcases, wardrobes, and water heaters securely to walls stops unsecured objects toppling onto residents and blocking indoor escape routes.",
        markScheme: [
          { point: "Explains Drop-Cover-Hold protects head/neck under sturdy shelter instead of running into falling masonry, glass, or stairwells", keywords: ["head", "desk", "stairwell", "falling", "glass"] },
          { point: "Explains regular annual drills (e.g. Japan 1 September Disaster Prevention Day) build automatic muscle memory and reduce panic", keywords: ["muscle memory", "september", "panic", "calmly", "automatic"] },
          { point: "Explains bolting heavy bookcases/water heaters to walls prevents indoor crushing injuries and blocked exits", keywords: ["bolting", "bookcases", "water heaters", "toppling", "exits"] },
        ],
        commonError: "Advising people to sprint outside immediately during shaking, or listing drill names without explaining how each reduces injury.",
      },
      {
        id: "earthquakes-nepal-2015-p4-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "earthquake-management-3ps",
        marks: 3,
        question: "Explain how strict land-use zoning and open evacuation parks work together to reduce casualties in rapidly growing cities near active tectonic faults.",
        hints: [
          "Zoning bans high-occupancy critical buildings (hospitals, schools, tall flats) on high-risk soft river mud/reclaimed clay or directly across active fault traces.",
          "Soft sediments amplify seismic waves and suffer far higher Mercalli intensity than solid bedrock.",
          "Turning risky zones into open parks creates safe emergency muster areas and temporary tent-shelter sites away from falling glass and masonry.",
        ],
        modelAnswer:
          "First, strict land-use zoning restricts high-occupancy and vital structures—such as hospitals, schools, and high-rise apartments—from being built on soft river mud, ancient lake clay, or directly across active fault lines where seismic waves amplify violently. Second, steering construction onto firmer solid bedrock keeps local Mercalli shaking far lower and prevents catastrophic collapses of essential emergency facilities. Third, converting high-risk soft-soil zones into open evacuation parks provides wide, obstacle-free muster spaces and emergency tent-camp sites safely away from falling glass shards, masonry facades, and secondary urban fires.",
        markScheme: [
          { point: "Explains zoning bans critical/tall buildings (hospitals, schools, flats) on amplifying soft mud/sediment or active fault traces", keywords: ["hospitals", "soft", "amplif", "fault", "bans", "restricts"] },
          { point: "Links directing buildings onto firmer bedrock to lower local shaking intensity and surviving vital services", keywords: ["bedrock", "mercalli", "lower", "firmer", "essential"] },
          { point: "Explains open parks double as safe muster areas and emergency tent-shelter zones away from falling debris/glass/fires", keywords: ["muster", "tent", "debris", "glass", "fires"] },
        ],
        commonError: "Describing only open parks as meeting points without explaining why zoning bans critical buildings on wave-amplifying soft sediments.",
      },
      {
        id: "earthquakes-nepal-2015-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "nepal-2015-responses",
        marks: 4,
        question: "Compare the role of international emergency responders (such as India's Operation Maitri and Singapore's Operation Lionheart) with local Nepalese capacity-building (such as mason training and local disaster committees) in reducing disaster risk over time.",
        hints: [
          "International responders: brought specialist SAR gear (sniffer dogs, thermal cameras), C-130 airlifts, medical staff, and charity funds (UK DEC >£85M) saving lives in days 1–14.",
          "Limit of overseas aid: faced Kathmandu's single-runway congestion, blocked mountain roads, and temporary duration (cannot stay permanently).",
          "Local capacity-building: >50,000 trained masons, stronger building codes, and local disaster-response committees remain inside villages permanently for the very first hours of future quakes.",
          "Balanced conclusion: external teams bridge urgent LIC capability gaps right after disaster, while local skills permanently break the disaster cycle.",
        ],
        modelAnswer:
          "International first responders—including India's rapid Operation Maitri airlifts, Singapore's 55-strong SCDF Operation Lionheart and SAF medical teams, plus UK, Chinese, US, and Japanese SAR crews—filled urgent LIC shortages with sniffer dogs, thermal cameras, helicopters, and field hospitals backed by >£85 million raised by the UK's DEC. However, overseas teams inevitably faced Kathmandu's single-runway bottleneck and landslide-blocked roads, and foreign relief is temporary by design. By contrast, long-term local capacity-building—training over 50,000 Nepalese masons in seismic timber-band construction and strengthening village disaster-response committees—embeds permanent life-saving engineering and first-hour rescue readiness right inside mountain communities. Overall, international responders are essential for immediate survival in an LIC crisis, yet local capacity-building delivers the deeper, lasting drop in future earthquake risk.",
        markScheme: [
          { point: "Explains immediate life-saving contribution of named international responders (India Operation Maitri, Singapore SCDF/SAF, UK DEC, SAR dogs/cameras)", keywords: ["maitri", "lionheart", "sniffer", "thermal", "dec", "field hospital"] },
          { point: "Identifies limits of international aid (single-runway congestion, blocked mountain roads, temporary presence)", keywords: ["runway", "bottleneck", "blocked", "temporary"] },
          { point: "Explains permanent value of local capacity-building (>50,000 masons trained, seismic timber-band skills, local disaster committees)", keywords: ["50,000", "50000", "timber-band", "committees", "permanent"] },
          { point: "Reaches a balanced comparative conclusion linking short-term external survival support with lasting local resilience", keywords: ["overall", "essential", "lasting", "deeper"] },
        ],
        commonError: "Praising international aid while ignoring single-runway bottlenecks and why local mason training and village committees are indispensable long term.",
      },
      {
        id: "earthquakes-nepal-2015-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "earthquake-management-3ps",
        marks: 6,
        question: "A 300 km seismic gap in western Nepal has not ruptured for over 500 years while the Indian Plate pushes north at 4.5 cm/year. Advising Nepal's government on a US$10 million earthquake risk-reduction budget, design and justify a balanced 3 Ps strategy—explaining why you would NOT spend most of the budget on exact prediction or luxury skyscraper dampers.",
        hints: [
          "Seismic gap risk: 500+ years of locked convergence at 4.5 cm/yr has stored massive elastic strain energy, signalling high long-term probability of a future major quake.",
          "Why NOT exact prediction: exact date/time forecasting is scientifically impossible—so spend only a modest slice of Predict money on hazard/slope mapping and regional monitoring rather than chasing impossible forecasts.",
          "Why NOT luxury dampers/base isolators: $50M skyscraper tech protects only a tiny elite in Kathmandu and delivers poor lives-saved-per-dollar in an LIC.",
          "Protect priority (largest budget share): fund appropriate low-cost retrofits—training local masons, horizontal timber/concrete ring-beams, lightweight corrugated roofs, and retrofitting vulnerable rural schools.",
          "Prepare priority (high-value low-cost share): universal school Drop-Cover-Hold drills, pre-positioned emergency kits/tarpaulins, and trained village first-aid teams.",
          "Justified overall allocation linking 'collapsing buildings kill people' with LIC cost-effectiveness.",
        ],
        modelAnswer:
          "Over 500 years of locked Indian–Eurasian convergence at 4.5 cm/year along western Nepal's seismic gap has stored immense elastic strain, making a major future rupture highly probable over coming decades. Under Predict, I would allocate only a small share (around 10%) to landslide hazard mapping and basic seismic monitoring—explicitly rejecting heavy spending on exact prediction because timing a fault rupture to the day remains scientifically impossible. I would also reject spending the budget on HIC luxury tuned mass dampers or base isolators for a couple of elite Kathmandu hotels, since their enormous cost saves far fewer lives per dollar than rural upgrades. Instead, I would devote the largest share (about 60%) to appropriate-technology Protect measures: expanding local mason training, subsidising horizontal timber or concrete ring-beams and lightweight corrugated-iron roofs for village homes, and strengthening rural schools and clinics so they do not collapse. The remaining 30% would fund high-impact, low-cost Prepare actions: regular school 'Drop, Cover, and Hold On' drills, community first-aid responder teams, bolted school/home shelving, and pre-positioned waterproof shelter and medical stockpiles in mountain valleys. Overall, prioritising affordable Protect and widespread Prepare directly tackles the core killer—weak collapsing buildings—while stretching every dollar of an LIC budget across tens of thousands of at-risk citizens.",
        markScheme: [
          { point: "Explains western Nepal's 500-year seismic gap stores huge elastic strain and signals high long-term rupture probability", keywords: ["elastic strain", "probable", "decades", "locked", "stored"] },
          { point: "Limits Predict budget because exact timing is scientifically impossible, restricting spend to hazard/landslide mapping and probability monitoring", keywords: ["impossible", "hazard mapping", "small share", "10%", "monitoring"] },
          { point: "Rejects luxury HIC dampers/base isolators as poor value per dollar for an LIC compared with widespread rural protection", keywords: ["base isolator", "elite", "lives per dollar", "poor value", "hotels"] },
          { point: "Prioritises appropriate-technology Protect (mason training, horizontal timber/concrete ring-beams, lightweight corrugated roofs, stronger schools)", keywords: ["ring-beam", "corrugated", "mason", "schools", "appropriate"] },
          { point: "Allocates a dedicated low-cost Prepare share (Drop-Cover-Hold school drills, local first-aid teams, pre-positioned kits/stockpiles)", keywords: ["drop", "drills", "first-aid", "stockpiles", "bolted"] },
          { point: "Provides a coherent, justified overall budget conclusion linking cost-effectiveness to preventing deadly building collapse", keywords: ["overall", "collapsing buildings", "tens of thousands", "dollar"] },
        ],
        commonError: "Splitting the budget equally across all three Ps (wasting money on impossible exact prediction) or recommending unaffordable HIC skyscraper engineering for rural LIC districts.",
      },
    ],
  },
];
