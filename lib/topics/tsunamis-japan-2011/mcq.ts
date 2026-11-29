import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "tsunamis-japan-2011-m1",
    title: "MCQ Paper 1: Tsunami Physics & Japan 2011 Impacts",
    questions: [
      {
        id: "tsunamis-japan-2011-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "tsunami-causes-shoaling",
        question:
          "Which tectonic mechanism generates the vast majority of catastrophic ocean-wide tsunamis?",
        options: [
          "Submarine subduction fault snapping vertically upward",
          "Continental plates crumpling high above dry inland plains",
          "Conservative transform faults grinding slowly sideways",
          "Strong tropical storm winds pushing warm surface ripples",
        ],
        answerIndex: 0,
        hints: [
          "To start a tsunami, the entire vertical column of ocean water must be shoved upward.",
          "Think about destructive subduction trenches like the Japan Trench.",
        ],
        explanation:
          "At destructive subduction margins, a locked submarine megathrust fault snaps vertically upward, displacing billions of tonnes of seawater from seafloor to surface. Conservative faults move horizontally, continental collisions happen on land, and wind only creates shallow surface surf.",
      },
      {
        id: "tsunamis-japan-2011-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "tsunami-causes-shoaling",
        question:
          "Why do crews aboard ships in the deep open Pacific Ocean (~4,000 m deep) rarely notice a passing tsunami?",
        options: [
          "Tsunamis travel along the seabed without touching the surface",
          "Wave height is under 1 m across a 100–200 km wavelength",
          "Open-ocean tsunamis move slower than ordinary fishing boats",
          "Deep ocean water absorbs all seismic energy before shore",
        ],
        answerIndex: 1,
        hints: [
          "Compare a tsunami's tiny open-ocean height (~0.5–1 m) with its gigantic wavelength (100–200 km).",
          "Rising 1 metre gently over 15 minutes feels completely flat on a moving ocean.",
        ],
        explanation:
          "In deep ocean basins, a tsunami moves at ~720–800 km/h with a tiny amplitude (~0.5–1 m) spread across a 100–200 km wavelength, so ships experience only an imperceptible gentle swell. The energy is NOT absorbed — it stays intact until shallow coastal shoaling.",
      },
      {
        id: "tsunamis-japan-2011-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "tsunami-causes-shoaling",
        question:
          "What sequence of physical changes occurs during **coastal shoaling** as a tsunami approaches shallow beaches?",
        options: [
          "Speed doubles, wavelength stretches, and wave height shrinks",
          "Speed drops, wavelength stretches, and wave height stays flat",
          "Friction slows the wave, wavelength shrinks, and height towers",
          "Friction speeds the wave, depth rises, and wind lifts spray",
        ],
        answerIndex: 2,
        hints: [
          "Recall the S-F-W-H shoaling sequence from the study guide.",
          "Think of fast traffic suddenly hitting a bottleneck: trailing water catches up and piles upward.",
        ],
        explanation:
          "During coastal shoaling, friction against the rising shallow seabed slows the wave front; trailing water catches up, compressing the wavelength and forcing wave height vertically upward to 10–40 m. Speed falls rather than doubles.",
      },
      {
        id: "tsunamis-japan-2011-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "tsunami-causes-shoaling",
        question:
          "What should coastal residents do immediately if they witness **coastal drawdown** (the sea suddenly retreating hundreds of metres offshore)?",
        options: [
          "Walk out onto the exposed seabed to gather stranded fish",
          "Stay indoors on the ground floor beside coastal windows",
          "Drive parallel along the beach road to watch the horizon",
          "Evacuate immediately uphill or to a tall reinforced roof",
        ],
        answerIndex: 3,
        hints: [
          "Drawdown happens when the tsunami trough arrives minutes before the towering crest.",
          "Getting high above sea level immediately is the only safe action.",
        ],
        explanation:
          "Coastal drawdown is a deadly natural warning that a tsunami trough has arrived just minutes ahead of the incoming wall of water. Residents must evacuate immediately to high ground or a reinforced vertical evacuation shelter — never walk onto the bare beach.",
      },
      {
        id: "tsunamis-japan-2011-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "japan-2011-impacts",
        question:
          "Which tectonic plate interaction triggered the Magnitude 9.0 Tōhoku earthquake off Japan on 11 March 2011?",
        options: [
          "Pacific Plate subducting beneath the Okhotsk/Eurasian plate",
          "Indian Plate colliding head-on into the Eurasian continental plate",
          "Pacific Plate pulling apart from the Nazca Plate at a mid-ocean ridge",
          "North American Plate sliding sideways along the San Andreas Fault",
        ],
        answerIndex: 0,
        hints: [
          "Japan sits directly west of the deep Pacific Japan Trench.",
          "Which dense oceanic plate is sinking westward under north-eastern Japan?",
        ],
        explanation:
          "The 2011 M9.0 Tōhoku megathrust occurred along the destructive Japan Trench where the dense oceanic Pacific Plate subducts beneath the Okhotsk microplate (part of the Eurasian/North American margin). Indian–Eurasian collision caused Nepal 2015.",
      },
      {
        id: "tsunamis-japan-2011-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-impacts",
        question:
          "What caused more than 90% of the ~18,500 deaths and missing persons in the Japan 2011 Tōhoku disaster?",
        options: [
          "Modern Tokyo skyscrapers pancaking during earthquake shaking",
          "Drowning in towering coastal tsunami waves up to 40 metres",
          "Immediate acute radiation sickness from Fukushima reactors",
          "Pyroclastic flows erupting simultaneously from Mount Fuji",
        ],
        answerIndex: 1,
        hints: [
          "Japan's strict aseismic building codes kept almost all modern buildings standing during M9.0 shaking.",
          "Separate primary tsunami deaths from secondary nuclear evacuations.",
        ],
        explanation:
          "Strict Japanese aseismic engineering kept modern structures intact during the M9.0 shaking; over 90% of the ~18,500 fatalities were caused by drowning in tsunami waves up to 40 m. Mount Fuji did not erupt, and zero immediate radiation-sickness deaths occurred at Fukushima.",
      },
      {
        id: "tsunamis-japan-2011-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-impacts",
        question:
          "Why did three nuclear reactors melt down at the Fukushima Daiichi power plant in March 2011?",
        options: [
          "Fault rupture cracked the underground steel reactor domes open",
          "Operators accidentally turned off cooling pumps before the quake",
          "A ~15 m tsunami overtopped the seawall and flooded backup diesels",
          "Freezing winter snowstorms blocked all coastal intake pipelines",
        ],
        answerIndex: 2,
        hints: [
          "Remember: the reactors shut down automatically and survived the M9.0 earthquake shaking intact.",
          "Compare the tsunami height (~15 m) with the plant's coastal seawall (5.7 m) and basement diesel generators.",
        ],
        explanation:
          "The reactors shut down automatically during shaking, but a ~14–15 m tsunami overtopped the 5.7 m seawall and drowned basement emergency diesel generators, cutting power to cooling pumps so three cores overheated and melted down.",
      },
      {
        id: "tsunamis-japan-2011-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-impacts",
        question:
          "Which impact from Japan 2011 is correctly classified as a **secondary** impact rather than a primary impact?",
        options: [
          "10–15 m tsunami waves flooding Sendai Airport runways",
          "Over 120,000 coastal homes flattened by incoming surges",
          "Coastal Honshu land subsiding by nearly 1 metre at fault slip",
          "Global car and tech factory shutdowns and nuclear evacuations",
        ],
        answerIndex: 3,
        hints: [
          "Primary impacts happen directly from shaking or tsunami water; secondary impacts are knock-on crises afterwards.",
          "Think about Fukushima's 150,000 evacuees and international Toyota/Sony component shortages.",
        ],
        explanation:
          "Fukushima's nuclear evacuation (~150,000 residents) and worldwide automotive/electronics supply-chain shutdowns were knock-on secondary impacts triggered after the tsunami damaged power plants and coastal factories. Flooding Sendai Airport, flattening homes, and coastal subsidence were primary impacts.",
      },
      {
        id: "tsunamis-japan-2011-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "tsunami-causes-shoaling",
        question:
          "Why did tsunami run-up reach nearly 40 m in narrow Sanriku coastal inlets (such as Miyako) while reaching 10–15 m across the broad, flat Sendai plain?",
        options: [
          "Narrow V-shaped bays funnelled and squeezed water upward",
          "The earthquake epicentre sat directly beneath Miyako beach",
          "Sendai's flat beaches lacked any seabed friction offshore",
          "Strong offshore typhoons pushed extra waves only into Miyako",
        ],
        answerIndex: 0,
        hints: [
          "Picture pouring a bucket of water into a wide flat tray versus a narrow V-shaped funnel.",
          "Both coastlines were hit by the same offshore tsunami wave train.",
        ],
        explanation:
          "Steep, narrow V-shaped ria bays along the Sanriku coast funnel incoming tsunami energy sideways as well as vertically, concentrating water into run-ups reaching 38–40 m. Across the wide Sendai plain, water spread horizontally up to 10 km inland instead.",
      },
      {
        id: "tsunamis-japan-2011-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "tsunami-causes-shoaling",
        question:
          "Using {{v = sqrt(10 * d)}}, what is the approximate speed in **m/s** (to the nearest whole number) of a tsunami travelling across ocean water that is **1,600 m** deep?",
        options: [
          "40 m/s",
          "126 m/s",
          "160 m/s",
          "400 m/s",
        ],
        answerIndex: 1,
        hints: [
          "Multiply 10 × 1,600 = 16,000.",
          "Estimate {{sqrt(16000)}}: notice 120² = 14,400 and 130² = 16,900!",
        ],
        explanation:
          "v = √(10 × 1,600) = √16,000 ≈ 126.5 m/s (~126 m/s, or ~455 km/h). Writing 40 m/s takes √1,600 without multiplying by g = 10 first, while 400 m/s confuses √160,000 with √16,000.",
      },
      {
        id: "tsunamis-japan-2011-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-impacts",
        question:
          "Approximately how much direct economic damage did the World Bank estimate for the Japan 2011 Tōhoku disaster?",
        options: [
          "About US$5 billion",
          "About US$45 billion",
          "Over US$235 billion",
          "About US$950 billion",
        ],
        answerIndex: 2,
        hints: [
          "It remains the costliest natural disaster in modern world history.",
          "Remember the anchor mnemonic 11-9-40-18.5-235 (whereas $5B was Nepal 2015).",
        ],
        explanation:
          "Direct economic losses topped US$235 billion — the costliest natural disaster on record — reflecting dense insured coastal cities, ports, factories, railways, and nuclear infrastructure. US$5 billion was the loss in LIC Nepal 2015.",
      },
      {
        id: "tsunamis-japan-2011-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "tsunami-causes-shoaling",
        question:
          "Why is returning to a coastal home right after the **first** tsunami wave pulls back extremely dangerous?",
        options: [
          "Retreating seawater turns coastal sand into solid granite",
          "Underwater volcanic lava always follows every ocean wave",
          "The first wave automatically lowers regional sea level permanently",
          "Tsunamis arrive as multi-wave trains and later waves are often taller",
        ],
        answerIndex: 3,
        hints: [
          "Does a megathrust fault produce only one isolated splash or a series of waves?",
          "Emergency rules require waiting until authorities officially lift all tsunami advisories.",
        ],
        explanation:
          "A tsunami is a wave train of multiple crests arriving 10–60 minutes apart over many hours, and reflected/resonating second or third waves are frequently higher and deadlier than the first surge.",
      },
      {
        id: "tsunamis-japan-2011-m1-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "tsunami-causes-shoaling",
        question:
          "A submarine megathrust snaps off a deep subduction trench where tsunami waves travel at ~700–800 km/h across open water. Why is warning time along Japan's Tōhoku coast so short compared with Hawaii?",
        options: [
          "The epicentre lay only 70–130 km offshore, giving 15–30 minutes",
          "Tsunamis travel slower toward Hawaii because Pacific water is shallow",
          "Japan's seismometers switch off automatically during M9 earthquakes",
          "Hawaii sits inside a continental collision zone safe from ocean waves",
        ],
        answerIndex: 0,
        hints: [
          "Compare the travel distance from the Japan Trench to Sendai (~70–130 km) vs across the Pacific to Hawaii (~6,000 km).",
          "At ~700–800 km/h, 6,000 km takes ~7–8 hours whereas 70–130 km takes only ~5–10 minutes at deep-water speed, and slowing over the shallow shelf stretches it to barely 15–30 minutes!",
        ],
        explanation:
          "Near-field tsunamis generated by a rupture only 70–130 km offshore reach Tōhoku towns in 15–30 minutes, leaving minimal evacuation time — whereas distant Pacific islands like Hawaii receive 7–8 hours of advance warning.",
      },
      {
        id: "tsunamis-japan-2011-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "japan-2011-impacts",
        question:
          "During the 2011 earthquake, parts of north-eastern Japan's coastline permanently **subsided (sank)** by ~1 metre. How did this worsen the primary tsunami impact?",
        options: [
          "Sinking land stopped seawater from reaching inland river valleys",
          "Effective seawall height dropped by 1 m and low coastal plains stayed flooded",
          "Subsidence raised offshore water temperatures and evaporated the wave",
          "Sinking crust pushed the Pacific Plate backward and ended aftershocks",
        ],
        answerIndex: 1,
        hints: [
          "If a 10 m seawall sinks downward by 1 m relative to sea level, how high is it now above the ocean?",
          "Think also about drainage after the tsunami passes if coastal farmland sits below high tide.",
        ],
        explanation:
          "Tectonic subsidence lowered seawalls by ~1 m right before the tsunami hit (making overtopping easier) and dropped coastal farmland below high-tide level, leaving towns waterlogged long after the surge passed.",
      },
      {
        id: "tsunamis-japan-2011-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-impacts",
        question:
          "Why did freezing March winter weather in Tōhoku magnify the **secondary** human crisis after the 2011 tsunami?",
        options: [
          "Snowstorms caused all nuclear reactors in western Japan to melt down",
          "Freezing temperatures turned Pacific Ocean waves into solid glaciers",
          "450,000 displaced survivors faced snow and hypothermia without power",
          "Winter frost blocked Japan's Shinkansen brakes from functioning safely",
        ],
        answerIndex: 2,
        hints: [
          "Remember 4.4 million homes lost electricity and 1.5 million lost running water in sub-zero March snow.",
          "Think especially about elderly coastal residents inside unheated school gyms.",
        ],
        explanation:
          "Sub-zero snowstorms struck immediately after the disaster while 450,000 people sheltered in damaged schools without electricity, heating fuel, or clean water — severely straining elderly survivors and relief logistics.",
      },
      {
        id: "tsunamis-japan-2011-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "tsunami-causes-shoaling",
        question:
          "What does the Japanese word **tsunami** literally translate to in English, reflecting where the wave becomes dangerously visible?",
        options: [
          "Tidal surge driven by the Moon's gravity",
          "Harbour wave rising near sheltered coasts",
          "Storm swell pushed by Pacific typhoons",
          "Seafloor rift wave from ocean trenches",
        ],
        answerIndex: 1,
        hints: [
          "Fishermen out in deep water barely noticed the wave, then returned to find their bays destroyed.",
          "Geographers strictly avoid calling it a 'tidal wave' because tides are driven by lunar gravity.",
        ],
        explanation:
          "Tsunami literally means 'harbour wave', because vessels in deep open ocean barely feel the ~1 m swell before coastal shoaling turns it into a huge surge inside harbours. Calling it a tidal wave is a classic exam trap — tides are controlled by the Moon's gravity, not seafloor earthquakes.",
      },
      {
        id: "tsunamis-japan-2011-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "tsunami-causes-shoaling",
        question:
          "How does the vertical extent of water movement in a **tsunami** differ fundamentally from an ordinary wind-driven surfing wave?",
        options: [
          "Surfing waves move ocean water right down to the abyssal trench",
          "Tsunamis only ripple the uppermost two metres of coastal sea",
          "Both wave types disturb only the sunlit surface layer equally",
          "Tsunamis displace the entire water column from seafloor to surface",
        ],
        answerIndex: 3,
        hints: [
          "Think about what launches each wave: wind blows across the ocean surface, whereas a megathrust snaps the seabed itself.",
          "Consider how deep the water energy extends in an ocean 4,000 m deep.",
        ],
        explanation:
          "Ordinary wind waves ripple only the top few metres of the ocean, whereas a submarine earthquake lifts and displaces the entire vertical column of seawater from seafloor to surface. A common misconception is treating a tsunami as just a taller surface surfing wave.",
      },
      {
        id: "tsunamis-japan-2011-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-impacts",
        question:
          "Approximately how long was the submarine megathrust fault zone along the Japan Trench that ruptured during the 11 March 2011 Tōhoku earthquake?",
        options: [
          "Approximately 500 kilometres long",
          "Approximately 50 kilometres long",
          "Approximately 15 kilometres long",
          "Approximately 5,500 kilometres long",
        ],
        answerIndex: 0,
        hints: [
          "An M9.0 megathrust requires a colossal stretch of locked subduction boundary to snap together.",
          "Distinguish the fault rupture length from the ~24–30 km focal depth and the 5,500 km S-net cable.",
        ],
        explanation:
          "Locked rock along the Japan Trench ruptured across a ~500 km megathrust zone (snapping upward 7–10 m), releasing M9.0 energy. Students often confuse this with the shallower ~24–30 km focal depth or the 5,500 km fibre-optic cable laid later for S-net.",
      },
      {
        id: "tsunamis-japan-2011-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-impacts",
        question:
          "Alongside the **4.4 million** Japanese homes that lost electricity after the 2011 Tōhoku disaster, roughly how many homes lost running water?",
        options: [
          "About 150,000 homes lost water",
          "About 450,000 homes lost water",
          "About 120,000 homes lost water",
          "About 1.5 million homes lost water",
        ],
        answerIndex: 3,
        hints: [
          "Match each Japan 2011 statistic to its exact impact rather than mixing figures.",
          "Remember: ~120,000 buildings destroyed, ~150,000 nuclear evacuees, ~450,000 displaced in shelters — how many lost water?",
        ],
        explanation:
          "Roughly 1.5 million homes lost running water alongside 4.4 million losing electricity — a major secondary utility crisis during freezing snow. The tempting distractors belong to different Tōhoku figures: 150,000 nuclear evacuees, 450,000 displaced, and 120,000+ destroyed buildings.",
      },
      {
        id: "tsunamis-japan-2011-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "tsunami-causes-shoaling",
        question:
          "During the centuries before a submarine megathrust earthquake, what happens to the edge of the overriding plate while friction locks it to the sinking oceanic plate?",
        options: [
          "It melts completely into fluid basalt magma along the trench",
          "It drifts steadily backward away from the oceanic plate edge",
          "It is dragged downward like a coiled spring storing elastic stress",
          "It rises smoothly upward by ten metres every single decade",
        ],
        answerIndex: 2,
        hints: [
          "Imagine pushing two rough wooden planks together when one is diving beneath the other.",
          "Think about why the edge snaps violently *upward* when stress finally exceeds friction.",
        ],
        explanation:
          "Friction locks the sinking oceanic plate and overriding plate together for centuries, bending the overriding plate edge downward like a coiled spring until stress overcomes friction and it rebounds violently upward (5–10+ m). A common trap is assuming plates slide smoothly or melt to launch tsunamis.",
      },
    ],
  },
  {
    id: "tsunamis-japan-2011-m2",
    title: "MCQ Paper 2: Japan Responses & HIC vs LIC Comparison",
    questions: [
      {
        id: "tsunamis-japan-2011-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "japan-2011-responses",
        question:
          "How did Japan's automatic early-warning system prevent any fatalities aboard the **27 Shinkansen bullet trains** running on 11 March 2011?",
        options: [
          "Detecting fast P-waves first triggered automatic emergency braking",
          "Drivers spotted coastal drawdown from windows and slowed manually",
          "Rubber shock towers lifted railway tracks above incoming waves",
          "Satellites predicted the exact M9.0 rupture three days in advance",
        ],
        answerIndex: 0,
        hints: [
          "Remember the two kinds of earthquake body waves: faster P-waves arrive before destructive S-waves.",
          "Electronic signals travel much faster than seismic waves through rock.",
        ],
        explanation:
          "Seismometers detected faster P-waves seconds ahead of violent S-waves, automatically cutting track power and braking all 27 Shinkansen trains safely with no passenger-train derailments or deaths. Exact multi-day earthquake prediction remains impossible.",
      },
      {
        id: "tsunamis-japan-2011-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "japan-2011-responses",
        question:
          "Which action taken after Japan 2011 is a **long-term response** rather than an immediate emergency response?",
        options: [
          "Deploying 100,000 Self-Defense Force troops for coastal rescue",
          "Relocating coastal towns uphill and building 14 m seawalls",
          "Sending SMS phone warnings and sounding harbour sirens",
          "Opening 2,000 emergency school shelters with blankets and food",
        ],
        answerIndex: 1,
        hints: [
          "Immediate responses happen within seconds to weeks to save lives; long-term responses take months to years.",
          "Which option permanently reshapes towns and coastal engineering?",
        ],
        explanation:
          "Relocating residential neighbourhoods onto hillside terraces and constructing ~400 km of reinforced 14 m seawalls took years of planning and investment (long-term responses). SDF rescue, SMS warnings, and emergency shelters were immediate responses.",
      },
      {
        id: "tsunamis-japan-2011-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-responses",
        question:
          "What major geographical criticism have local residents and scientists raised against Japan's massive post-2011 14-metre concrete seawalls?",
        options: [
          "Concrete seawalls dissolve rapidly in cold Pacific seawater",
          "Seawalls increase earthquake magnitudes along subduction trenches",
          "Giant walls cut towns off from sea views, fisheries, and tourism",
          "Tall walls prevent P-wave SMS alerts from reaching mobile phones",
        ],
        answerIndex: 2,
        hints: [
          "Imagine living in a coastal fishing and tourist village walled behind a 4-storey windowless concrete cliff.",
          "Also consider whether giant walls can tempt residents to feel overly safe if a 30 m wave arrives.",
        ],
        explanation:
          "While tall walls block moderate tsunamis, critics highlight huge construction costs, blocked ocean views hurting fishing/tourism identity, ecosystem damage, and false security if extreme waves overtop them — leading many communities to prefer hillside relocation.",
      },
      {
        id: "tsunamis-japan-2011-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-responses",
        question:
          "Why did Japan build the **S-net** network of 150 cabled seafloor pressure observatories along the Japan Trench after 2011?",
        options: [
          "To mine volcanic sulphur deposits along deep ocean trenches",
          "To pump seawater inland to cool coastal solar power panels",
          "To push the subducting Pacific Plate backward and stop quakes",
          "To measure real-time offshore wave heights and speed up alerts",
        ],
        answerIndex: 3,
        hints: [
          "In 2011, land-based seismometers initially underestimated the magnitude as M7.9 and forecast 3–6 m waves.",
          "Measuring actual water pressure directly above the trench removes that blind spot.",
        ],
        explanation:
          "Cabled seafloor pressure gauges detect actual water-column displacement directly above the Japan Trench in real time, giving earlier, more accurate wave-height forecasts than land seismometers alone.",
      },
      {
        id: "tsunamis-japan-2011-m2-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "hic-vs-lic-comparison",
        question:
          "Why did **HIC Japan (2011)** suffer a vastly higher **total US dollar loss** ($235B+) than **LIC Nepal (2015)** ($5B)?",
        options: [
          "Japan had far denser, expensive insured infrastructure in hazard zones",
          "Nepal experienced almost zero physical damage to homes or temples",
          "Japan refused all insurance payouts and rebuilt solely with foreign aid",
          "Nepal's GDP per capita was forty times higher than Japan's in 2015",
        ],
        answerIndex: 0,
        hints: [
          "Compare the replacement cost of modern ports, Shinkansen tracks, microchip factories, and power plants versus rural brick homes.",
          "Absolute dollar cost depends directly on the financial value of exposed assets.",
        ],
        explanation:
          "HICs like Japan concentrate extraordinarily high-value infrastructure (nuclear plants, high-tech factories, bullet trains, ports, insured urban property) inside hazard zones, driving huge absolute dollar losses — even though rebuilding is easier relative to national income.",
      },
      {
        id: "tsunamis-japan-2011-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hic-vs-lic-comparison",
        question:
          "Why was Nepal's US$5 billion earthquake damage in 2015 economically more crippling to Nepal than Japan's US$235 billion loss was to Japan?",
        options: [
          "Nepal had to pay Japan compensation after the Tōhoku disaster",
          "Nepal's loss equalled ~25% of its annual GDP versus ~4% in Japan",
          "Japan had zero factories or power stations damaged in March 2011",
          "Nepal spent all $5 billion building 14-metre concrete coastal walls",
        ],
        answerIndex: 1,
        hints: [
          "Always compare damage relative to the size of the country's economy (% of GDP)!",
          "Compare 5/20 = 25% with 235/5,875 ≈ 4%.",
        ],
        explanation:
          "Relative to national economic size, Nepal lost roughly a quarter (~25%) of its annual GDP with minimal insurance, leaving it heavily reliant on international aid, whereas Japan's $235B loss equalled ~4% of its $5.9 trillion economy and was cushioned by insurance and state reserves.",
      },
      {
        id: "tsunamis-japan-2011-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hic-vs-lic-comparison",
        question:
          "How did **building quality** create a stark contrast between Japan 2011 (M9.0) and Nepal 2015 (M7.8)?",
        options: [
          "Wooden Nepali farmhouses withstood shaking better than Tokyo towers",
          "Both nations suffered identical collapse rates across all city centres",
          "Japan's strict aseismic codes prevented collapses; Nepal's brick homes failed",
          "Japan's concrete skyscrapers collapsed first while brick villages survived",
        ],
        answerIndex: 2,
        hints: [
          "Think about cross-bracing, base isolation, and strict enforcement in Japan versus unreinforced brick/mud-mortar homes in Kathmandu and Gorkha.",
          "Recall that >90% of Japan's deaths came from the tsunami, NOT collapsing buildings.",
        ],
        explanation:
          "Strictly enforced aseismic building codes kept Japanese skyscrapers and modern homes standing through M9.0 shaking (most deaths were tsunami drownings), whereas unreinforced brick and mud-mortar homes in LIC Nepal collapsed widely during M7.8 shaking.",
      },
      {
        id: "tsunamis-japan-2011-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hic-vs-lic-comparison",
        question:
          "Why was immediate search-and-rescue far slower in rural Nepal (2015) than along Japan's Tōhoku coast (2011)?",
        options: [
          "Nepal banned international medical charities from crossing borders",
          "Japan had zero damaged roads or blocked railways after the tsunami",
          "Nepal's earthquake struck offshore beneath a deep ocean trench",
          "Landslides blocked steep mountain roads and Nepal lacked rescue fleets",
        ],
        answerIndex: 3,
        hints: [
          "Combine physical geography (steep Himalayan terrain, blocked single-lane mountain roads) with LIC resource limits (few helicopters/ambulances).",
          "Contrast with Japan's 100,000 SDF troops, aircraft, and dense infrastructure.",
        ],
        explanation:
          "In landlocked, mountainous Nepal, earthquake-triggered landslides severed narrow valley roads while limited national helicopter fleets and scarce hospitals left remote villages waiting days for foreign rescue teams — contrasting sharply with Japan's immediate 100,000-troop SDF deployment.",
      },
      {
        id: "tsunamis-japan-2011-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-responses",
        question:
          "What saved 99.8% of roughly 3,000 schoolchildren during the famous **'Miracle of Kamaishi'** on 11 March 2011?",
        options: [
          "Regular tsunami drills training pupils to flee uphill independently",
          "A 45-metre concrete dome built completely over Kamaishi harbour",
          "Military helicopters lifting every classroom before shaking started",
          "Forecasts warning families to leave town two full days earlier",
        ],
        answerIndex: 0,
        hints: [
          "This famous example illustrates the life-saving power of **preparation and education**.",
          "Pupils did not wait passively — older children guided younger ones higher uphill when they saw the wave rising.",
        ],
        explanation:
          "Years of practical disaster education taught Kamaishi pupils not to rely blindly on hazard lines, to take initiative, and to climb higher uphill immediately — proving that human preparation saves lives even when engineering fails.",
      },
      {
        id: "tsunamis-japan-2011-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-responses",
        question:
          "How did the Fukushima Daiichi nuclear crisis reshape Japan's **long-term national energy policy** after 2011?",
        options: [
          "Japan abolished all electricity grids along its Pacific coast",
          "Nuclear reactors faced strict safety reviews and renewables expanded",
          "Japan built fifty new coastal reactors directly on beach level",
          "Hydroelectric dams replaced 100% of Japan's energy within a year",
        ],
        answerIndex: 1,
        hints: [
          "All reactors were temporarily shut down for tough new flood/quake standards.",
          "Japan increased solar/wind investment while temporarily importing more fossil fuels (LNG) to cover the gap.",
        ],
        explanation:
          "Japan halted its nuclear fleet for strict safety upgrades (elevated backup generators, higher flood barriers) and expanded solar and wind renewables — while temporarily importing more LNG to replace lost nuclear electricity.",
      },
      {
        id: "tsunamis-japan-2011-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hic-vs-lic-comparison",
        question:
          "Why would it be misleading to conclude that Japan (2011) was 'less prepared' than Nepal (2015) purely because Japan had ~18,500 deaths versus Nepal's ~9,000?",
        options: [
          "Nepal experienced a much higher-magnitude earthquake than Japan",
          "Japan actually had fewer people living along its Pacific coast",
          "Japan faced an M9.0 quake (~60× more energy) plus a 40 m tsunami",
          "Nepal suffered a 50-metre coastal tsunami alongside mountain quakes",
        ],
        answerIndex: 2,
        hints: [
          "Remember the logarithmic Moment Magnitude scale: M9.0 releases roughly 60+ times more energy than M7.8!",
          "Nepal is landlocked (zero tsunami), whereas Japan faced waves up to 40 m.",
        ],
        explanation:
          "Physical hazard severity was vastly greater in Japan (M9.0 releasing ~60× more energy than Nepal's M7.8, plus a 40 m coastal tsunami). Comparing death tolls fairly requires accounting for BOTH physical magnitude/hazard type AND human preparedness.",
      },
      {
        id: "tsunamis-japan-2011-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-responses",
        question:
          "In long-term post-2011 land-use zoning across Tōhoku, what uses are permitted in **low-lying coastal red zones** once residential homes are relocated uphill?",
        options: [
          "Hospitals, primary schools, and elderly care homes",
          "Underground nuclear backup generators and wooden dormitories",
          "High-density apartment blocks for low-income coastal commuters",
          "Public memorial parks, fishing ports, and non-residential depots",
        ],
        answerIndex: 3,
        hints: [
          "Think about minimising night-time and vulnerable human exposure in high-risk flood strips.",
          "Ports still need sea access by day, but where should families sleep at night?",
        ],
        explanation:
          "Long-term zoning restricts low tsunami red zones to parks, memorials, ports, and commercial/industrial depots where people do not sleep at night, moving vulnerable uses (homes, schools, hospitals) onto elevated hillside terraces.",
      },
      {
        id: "tsunamis-japan-2011-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hic-vs-lic-comparison",
        question:
          "In the risk equation `Risk = (Hazard × Exposure × Vulnerability) ÷ Capacity to Cope`, how does high economic development (HIC status) change the two sides of a tectonic disaster?",
        options: [
          "It raises insured asset exposure ($) while slashing vulnerability and raising coping capacity",
          "It eliminates physical tectonic hazards along subduction trenches completely",
          "It lowers insured asset exposure ($) while lowering coping capacity and healthcare",
          "It ensures every HIC experiences zero fatalities during any M9 megathrust",
        ],
        answerIndex: 0,
        hints: [
          "Ask what happens to total dollar value of buildings/factories in an HIC (exposure), versus building codes & hospitals (vulnerability & coping capacity).",
          "Does wealth ever eliminate the tectonic hazard itself?",
        ],
        explanation:
          "HIC development raises the dollar value of exposed infrastructure (driving high absolute $ losses) while slashing human vulnerability through strict building codes and boosting coping capacity via warnings, insurance, and rapid emergency fleets.",
      },
      {
        id: "tsunamis-japan-2011-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "japan-2011-responses",
        question:
          "Why did some elderly residents in Tōhoku struggle to survive the 2011 tsunami despite receiving timely SMS warnings and hearing coastal sirens?",
        options: [
          "Coastal sirens could not be heard outside Tokyo's city centre",
          "Ageing populations had limited mobility to climb hills in 15–30 minutes",
          "Japan had never conducted any tsunami evacuation drills before 2011",
          "All roads leading uphill were closed intentionally by local police",
        ],
        answerIndex: 1,
        hints: [
          "Notice that over half of Tōhoku's fatalities were aged 65 or older.",
          "Think about how demographic vulnerability (an ageing coastal population) interacts with a 15–30 minute warning window.",
        ],
        explanation:
          "Rural Tōhoku had a heavily ageing population — over half of fatalities were aged 65+ — who needed assistance climbing steep evacuation routes within 15–30 minutes, highlighting why inclusive buddy systems and vertical evacuation towers are vital.",
      },
      {
        id: "tsunamis-japan-2011-m2-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hic-vs-lic-comparison",
        question:
          "Which key indicator best explains why **long-term recovery** in Nepal after 2015 took far longer than rebuilding core highways and rail links in Japan after 2011?",
        options: [
          "Japan had no damaged coastal bridges or railway stations to repair",
          "Nepal suffered a nuclear meltdown that closed Kathmandu for ten years",
          "Nepal lacked state funds, insurance, and governance capacity to rebuild fast",
          "International donors refused to send any aid or engineers to Nepal",
        ],
        answerIndex: 2,
        hints: [
          "Compare Japan's deep tax base, engineering firms, and insurance markets with LIC Nepal's reliance on pledged foreign aid and political delays.",
          "In Japan, the main Tōhoku Expressway reopened to general traffic within about two weeks.",
        ],
        explanation:
          "HIC Japan financed rapid infrastructure repair from domestic tax reserves, insurance payouts, and skilled engineering firms, whereas LIC Nepal depended heavily on foreign aid pledges, limited domestic funds, and strained governance, leaving families in temporary shelters for years.",
      },
      {
        id: "tsunamis-japan-2011-m2-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "japan-2011-responses",
        question:
          "How did firefighters and engineers try to prevent further overheating at the flooded Fukushima Daiichi reactors during the **immediate** emergency in March 2011?",
        options: [
          "Pumping seawater directly onto overheating cores while risking radiation",
          "Installing 150 cabled S-net pressure sensors along the Japan Trench",
          "Relocating the entire nuclear station inland onto hillside terraces",
          "Replacing every damaged reactor with offshore wind turbines in days",
        ],
        answerIndex: 0,
        hints: [
          "Focus on actions carried out within days of the meltdowns to cool hot fuel cores.",
          "Separate emergency containment from multi-year rebuilding and energy transitions.",
        ],
        explanation:
          "During the immediate crisis, engineers and firefighters risked severe radiation exposure to pump seawater onto overheating Fukushima reactors while enforcing a 20 km exclusion zone. Mixing up S-net installation, hillside relocation, or renewable expansion is a classic immediate-vs-long-term exam trap.",
      },
      {
        id: "tsunamis-japan-2011-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-responses",
        question:
          "What unintended economic and environmental trade-off occurred in Japan during the years immediately after it temporarily shut down its nuclear power fleet?",
        options: [
          "Electricity demand dropped to zero across every major Japanese city",
          "All Shinkansen rail networks were dismantled permanently nationwide",
          "Tsunami frequency along the Japan Trench fell sharply for a decade",
          "Importing extra LNG raised fuel bills and temporarily increased CO₂",
        ],
        answerIndex: 3,
        hints: [
          "Solar and wind renewables took time to build — how did Japan keep the lights on in the meantime?",
          "Think about liquefied natural gas (LNG) imports and greenhouse gas emissions.",
        ],
        explanation:
          "While Japan accelerated solar and offshore wind investment after shutting nuclear reactors for safety overhauls, replacing lost baseload power required importing extra liquefied natural gas (LNG), temporarily raising fossil-fuel import bills and CO₂ emissions. Students often assume cutting nuclear power immediately lowered carbon emissions.",
      },
      {
        id: "tsunamis-japan-2011-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hic-vs-lic-comparison",
        question:
          "Approximately how did **GDP per capita** compare between HIC Japan (2011) and LIC Nepal (2015) at the time of each earthquake?",
        options: [
          "Japan ~US$12,000 per capita versus Nepal ~US$6,000 per capita",
          "Japan ~US$46,000 per capita versus Nepal ~US$750 per capita",
          "Japan ~US$85,000 per capita versus Nepal ~US$9,500 per capita",
          "Japan ~US$20,000 per capita versus Nepal ~US$4,000 per capita",
        ],
        answerIndex: 1,
        hints: [
          "Remember the vast wealth divide between a top-tier HIC and one of South Asia's poorest LICs.",
          "Japan's GDP per capita was roughly sixty times higher than Nepal's.",
        ],
        explanation:
          "At the time of each disaster, Japan's GDP per capita was ~US$46,000 compared with only ~US$750 in Nepal — over a sixtyfold gap explaining stark differences in building-code enforcement, insurance, and hospital capacity. A common error is underestimating how low LIC per-capita income is.",
      },
      {
        id: "tsunamis-japan-2011-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hic-vs-lic-comparison",
        question:
          "Which vital economic sector in LIC Nepal suffered severe knock-on disruption after the 2015 Gorkha earthquake?",
        options: [
          "Deep-water container port shipping along Nepal's coast",
          "Automated microchip fabrication plants near the Japan Trench",
          "Vital Himalayan mountain tourism across trails and valleys",
          "Commercial offshore nuclear power exports to India",
        ],
        answerIndex: 2,
        hints: [
          "Recall Nepal's physical geography: it is a landlocked nation in the Himalayas.",
          "Think about foreign visitors who trek in Langtang, Gorkha, and the Everest region.",
        ],
        explanation:
          "Nepal's $5 billion earthquake loss wiped out ~25% of annual GDP and devastated its vital Himalayan mountain tourism sector through avalanches, landslides, and collapsed heritage sites. Picking container ports or offshore plants falls into the trap of forgetting Nepal is landlocked.",
      },
      {
        id: "tsunamis-japan-2011-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "japan-2011-responses",
        question:
          "Why were **elevated coastal highways** included alongside new seawalls and pine forests in post-2011 Tōhoku reconstruction?",
        options: [
          "Elevated concrete highways absorb tectonic stress to prevent quakes",
          "Highways replace the need for S-net seafloor gauges along the trench",
          "Raised road embankments keep towns completely below sea level",
          "Raised road embankments act as second-line flood barriers and escape routes",
        ],
        answerIndex: 3,
        hints: [
          "Think about 'multi-layered defence' in case an extreme wave overtops the outer coastal seawall.",
          "Raised inland embankments serve both a flood-slowing role and a transport role.",
        ],
        explanation:
          "Elevated coastal highways act as second-line flood barriers to slow seawater if outer seawalls are overtopped, while keeping emergency evacuation and relief corridors above floodwaters. Believing roads can prevent tectonic earthquakes or replace offshore S-net monitoring confuses structural defence with hazard elimination.",
      },
    ],
  },
  {
    id: "tsunamis-japan-2011-m3",
    title: "MCQ Paper 3: Quantitative Skills, Synthesis & Evaluation",
    questions: [
      {
        id: "tsunamis-japan-2011-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "tsunami-causes-shoaling",
        question:
          "Using {{v = sqrt(10 * d)}}, a tsunami travels over an ocean basin **3,600 m** deep at 190 m/s, then enters a coastal shelf **10 m** deep. What is its speed in **m/s** at 10 m depth?",
        options: [
          "10 m/s",
          "36 m/s",
          "100 m/s",
          "190 m/s",
        ],
        answerIndex: 0,
        hints: [
          "Substitute d = 10 m directly into {{v = sqrt(10 * d)}}.",
          "Compute {{sqrt(10 * 10)}} = {{sqrt(100)}}.",
        ],
        explanation:
          "At d = 10 m, v = √(10 × 10) = √100 = 10 m/s (36 km/h — notice how 36 is the speed in km/h, not m/s!). Dropping from 190 m/s to 10 m/s causes massive wavelength compression and shoaling height.",
      },
      {
        id: "tsunamis-japan-2011-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "tsunami-causes-shoaling",
        question:
          "A tsunami crosses an open ocean channel at **720 km/h** toward an island **240 km** away. How many minutes after the submarine earthquake will the first wave reach the island?",
        options: [
          "15 minutes",
          "20 minutes",
          "30 minutes",
          "45 minutes",
        ],
        answerIndex: 1,
        hints: [
          "Compute time in hours: 240 ÷ 720 = 1/3 hour.",
          "Multiply 1/3 hour by 60 minutes.",
        ],
        explanation:
          "Time = distance ÷ speed = 240 ÷ 720 = 1/3 hour = (1/3) × 60 = 20 minutes. Confusing 240/720 with 1/4 or 1/2 yields 15 or 30 minutes.",
      },
      {
        id: "tsunamis-japan-2011-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-impacts",
        question:
          "A coastal town's pre-2011 seawall stood **10 m** high, yet a **16 m** tsunami wave surged across it. By what percentage did the tsunami height exceed the seawall height?",
        options: [
          "37.5%",
          "45%",
          "60%",
          "160%",
        ],
        answerIndex: 2,
        hints: [
          "Excess height = 16 − 10 = 6 m.",
          "Compute (6 ÷ 10) × 100.",
        ],
        explanation:
          "Excess = 16 − 10 = 6 m; percentage excess over the 10 m wall = (6 ÷ 10) × 100 = 60%. Writing 160% forgets to subtract the original 100% wall height.",
      },
      {
        id: "tsunamis-japan-2011-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hic-vs-lic-comparison",
        question:
          "Country X (GDP $40 billion) suffers $8 billion in earthquake damage, whereas Country Y (GDP $2,000 billion) suffers $60 billion in damage. Which comparison is mathematically accurate?",
        options: [
          "Country X lost more total dollars and a smaller share of GDP",
          "Country Y lost fewer total dollars and a higher share of GDP",
          "Both nations lost the exact same percentage of national GDP",
          "Country Y lost more total dollars, yet Country X lost 20% vs 3% of GDP",
        ],
        answerIndex: 3,
        hints: [
          "Calculate Country X's % GDP loss: (8 ÷ 40) × 100.",
          "Calculate Country Y's % GDP loss: (60 ÷ 2,000) × 100.",
        ],
        explanation:
          "Country X lost 8/40 = 20% of GDP (typical LIC shock), while Country Y lost far more total money ($60B vs $8B) yet only 60/2,000 = 3% of GDP (typical HIC pattern, mirroring Nepal vs Japan).",
      },
      {
        id: "tsunamis-japan-2011-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-responses",
        question:
          "After 2011, a coastal town upgraded its seawall from **8 m** to **14 m**. What was the percentage increase in wall height?",
        options: [
          "75%",
          "43%",
          "60%",
          "175%",
        ],
        answerIndex: 0,
        hints: [
          "Height increase = 14 − 8 = 6 m.",
          "Divide 6 by the original height (8 m) and multiply by 100.",
        ],
        explanation:
          "Increase = 14 − 8 = 6 m; percentage increase = (6 ÷ 8) × 100 = 75%. Dividing 6 by 14 instead of the original 8 gives ~43%, while 175% forgets to subtract 100%.",
      },
      {
        id: "tsunamis-japan-2011-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "tsunami-causes-shoaling",
        question:
          "A coastal tsunami wave has a speed of **20 m/s** as it surges past a harbour pier. What is that speed in **km/h**?",
        options: [
          "36 km/h",
          "72 km/h",
          "55 km/h",
          "120 km/h",
        ],
        answerIndex: 1,
        hints: [
          "To convert m/s into km/h, multiply by 3.6 (since there are 3,600 seconds in an hour and 1,000 metres in a km).",
          "Compute 20 × 3.6.",
        ],
        explanation:
          "20 m/s × 3.6 = 72 km/h — far faster than any human can sprint (~25–35 km/h), proving why escaping *before* the wave reaches the shore is essential.",
      },
      {
        id: "tsunamis-japan-2011-m3-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "japan-2011-responses",
        question:
          "On 11 March 2011, P-waves travelled at **7 km/s** and destructive S-waves at **4 km/s** from a hypocentre **140 km** away from a coastal rail station. Ignoring tiny transmission delays, how many seconds of advance warning did P-waves provide before S-waves hit?",
        options: [
          "10 seconds",
          "20 seconds",
          "15 seconds",
          "35 seconds",
        ],
        answerIndex: 2,
        hints: [
          "Find P-wave arrival time: 140 ÷ 7 seconds.",
          "Find S-wave arrival time: 140 ÷ 4 seconds, then subtract the two times!",
        ],
        explanation:
          "P-wave arrival = 140 ÷ 7 = 20 s; S-wave arrival = 140 ÷ 4 = 35 s. Lead time = 35 − 20 = 15 seconds — enough for Japan's UrEDAS network to trigger emergency braking on bullet trains automatically.",
      },
      {
        id: "tsunamis-japan-2011-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-impacts",
        question:
          "Why did coastal pine forests planted along parts of Japan's shore fail to stop the 2011 tsunami completely, yet still remain part of multi-layered long-term planning?",
        options: [
          "Pine roots absorb seawater so coastal aquifers stay salty forever",
          "Tall trees redirect megathrust faults away from coastal harbours",
          "Forests completely stop 40-metre waves without any seawalls needed",
          "Trees slow smaller surges and trap debris, backing up raised land",
        ],
        answerIndex: 3,
        hints: [
          "Think about 'multi-layered defence' (soft + hard engineering + land-use zoning) rather than expecting a single silver bullet.",
          "What do dense coastal trees (or tropical mangroves) do to incoming wave energy and floating wreckage?",
        ],
        explanation:
          "Although a 15–40 m wall flattened most coastal pines in 2011, wooded buffer strips help reduce velocity and trap floating debris during moderate surges, complementing raised roads, seawalls, and hillside housing relocation.",
      },
      {
        id: "tsunamis-japan-2011-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hic-vs-lic-comparison",
        question:
          "Why did landlocked Nepal (2015) experience deadly **avalanches and landslides** as major secondary hazards rather than a coastal tsunami?",
        options: [
          "Its Himalayan collision margin sits high inland on steep slopes",
          "Its oceanic plate subducted too smoothly to shake coastal towns",
          "Its buildings were constructed entirely out of flexible timber",
          "Its earthquake magnitude was too low to trigger any ground motion",
        ],
        answerIndex: 0,
        hints: [
          "Compare the physical geography of Japan (Pacific island arc next to a deep trench) with Nepal (landlocked Himalayan collision mountains).",
          "Recall the Langtang Valley landslide and Everest base-camp avalanche in April 2015.",
        ],
        explanation:
          "Nepal sits on a landlocked continental collision boundary (Indian–Eurasian) surrounded by steep snow-capped Himalayan slopes, so M7.8 shaking triggered devastating avalanches and valley-blocking landslides rather than a marine tsunami.",
      },
      {
        id: "tsunamis-japan-2011-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-impacts",
        question:
          "Out of approximately **18,500** people killed or missing in Japan 2011, about **92%** died by drowning in the tsunami. Roughly how many fatalities were caused by drowning? (Nearest 1,000)",
        options: [
          "About 9,000",
          "About 17,000",
          "About 13,000",
          "About 15,000",
        ],
        answerIndex: 1,
        hints: [
          "Calculate 0.92 × 18,500 (or subtract 8% of 18,500 from 18,500).",
          "8% of 18,500 ≈ 1,480; 18,500 − 1,480 ≈ 17,020.",
        ],
        explanation:
          "0.92 × 18,500 = 17,020 ≈ 17,000 fatalities by drowning — demonstrating that almost the entire death toll came from the tsunami rather than structural earthquake collapse.",
      },
      {
        id: "tsunamis-japan-2011-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "tsunami-causes-shoaling",
        question:
          "A deep-ocean buoy (DART) detects a tsunami wave height of **0.8 m** at **4,000 m** depth. Using Green's shoaling relation (height scales roughly with depth^(-1/4), so cutting depth by 16× doubles height), approximately how tall does the wave grow when depth drops by 256× (to ~16 m)?",
        options: [
          "About 1.6 m",
          "About 2.4 m",
          "About 3.2 m",
          "About 12.8 m",
        ],
        answerIndex: 2,
        hints: [
          "Notice 256 = 16 × 16! Each 16× reduction in ocean depth doubles the wave height.",
          "Double 0.8 m once (16× shallower → 1.6 m), then double it a second time (256× shallower → ?).",
        ],
        explanation:
          "Since 256 = 16 × 16, cutting depth by 256× doubles the wave height twice (×4 total): 0.8 m × 4 = 3.2 m (and further shallowing to 1 m plus V-bay funnelling pushes coastal run-up into the 10–40 m range!).",
      },
      {
        id: "tsunamis-japan-2011-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "japan-2011-responses",
        question:
          "Why did ancient stone tablets ('tsunami stones') carved centuries ago on Tōhoku hillsides prove more reliable than modern 10-metre concrete seawalls for several villages in 2011?",
        options: [
          "Stone tablets physically blocked 40-metre waves from flooding ports",
          "The carved stones transmitted automatic radio warnings to phones",
          "Ancient stones stopped tectonic subsidence along the Japan Trench",
          "They preserved multi-century memory of rare M9 floods and kept homes uphill",
        ],
        answerIndex: 3,
        hints: [
          "Remember what the ancient stone in Aneyoshi said: 'Do not build your homes below this point!'",
          "Compare permanent avoidance (land-use zoning uphill) with trying to hold back a 1,000-year megathrust using a fixed wall.",
        ],
        explanation:
          "Tsunami stones preserved oral and historical records of rare 1,000-year megathrust run-ups (like AD 869 Jōgan); villages like Aneyoshi that respected the uphill building boundary avoided exposure completely, whereas seawalls designed for smaller modern quakes were overtopped.",
      },
      {
        id: "tsunamis-japan-2011-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hic-vs-lic-comparison",
        question:
          "In a balanced essay comparing Japan 2011 (HIC) and Nepal 2015 (LIC), which concluding statement shows the highest level of geographical evaluation?",
        options: [
          "Economic wealth always eliminates tectonic deaths completely inside every coastal HIC",
          "Wealth cuts building deaths and aids recovery, yet extreme hazards still overwhelm defences",
          "Low-income nations always lose far more absolute US dollars than wealthy insured HICs",
          "Physical earthquake magnitude alone decides death tolls regardless of building codes",
        ],
        answerIndex: 1,
        hints: [
          "Top-band Geography avoids extreme 'always/never/eliminates all' claims.",
          "Look for a balanced judgement recognising BOTH development level (HIC resilience) AND extreme physical hazards (M9.0 + 40 m tsunami).",
        ],
        explanation:
          "High development dramatically cuts building-collapse deaths and speeds self-funded recovery, yet extreme physical events (like an M9.0 megathrust generating 40 m waves) can still overwhelm even world-leading HIC defences — proving both human and physical factors matter.",
      },
      {
        id: "tsunamis-japan-2011-m3-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-impacts",
        question:
          "Why did the flooding of **Sendai Airport** on 11 March 2011 worsen immediate disaster relief in north-eastern Japan?",
        options: [
          "Sendai Airport housed Japan's only national P-wave seismometer",
          "All 27 Shinkansen bullet trains parked inside the airport terminal",
          "Submerged runways temporarily blocked emergency relief aircraft",
          "Airport fuel tanks caused the M9.0 rupture along the Japan Trench",
        ],
        answerIndex: 2,
        hints: [
          "Think about how rescue supplies, medical personnel, and relief aid fly into a devastated coastal region.",
          "US and Japanese military engineers raced to clear mud and wrecked vehicles off the runway within days.",
        ],
        explanation:
          "Sendai Airport sat on flat coastal land and was submerged under waves and wreckage, temporarily halting relief flights until SDF and US teams cleared the runway for emergency aid deliveries.",
      },
      {
        id: "tsunamis-japan-2011-m3-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hic-vs-lic-comparison",
        question:
          "Why does widespread **property and business insurance** in HICs like Japan accelerate long-term rebuilding compared with LICs like Nepal?",
        options: [
          "Insurance companies prevent future earthquakes along plate margins",
          "Insurance pays for free international rescue helicopters on Day 1",
          "Insured buildings can never be damaged by tsunami water surges",
          "Payouts inject rapid private capital to rebuild homes and firms",
        ],
        answerIndex: 3,
        hints: [
          "Think about where families and factories get money to rebuild months after a catastrophe.",
          "In LICs, most families are uninsured and must wait for slow government grants or overseas charities.",
        ],
        explanation:
          "Insurance payouts inject tens of billions of dollars quickly back into households and businesses so rebuilding begins promptly, whereas uninsured families in LICs face long delays waiting for scarce state funds and foreign aid.",
      },
      {
        id: "tsunamis-japan-2011-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "tsunami-causes-shoaling",
        question:
          "Using {{v = sqrt(10 * d)}}, a tsunami slows as it moves from a **1,000 m** deep basin onto a **40 m** coastal shelf. By what **percentage** does its speed decrease?",
        options: [
          "80% reduction in speed",
          "96% reduction in speed",
          "20% reduction in speed",
          "50% reduction in speed",
        ],
        answerIndex: 0,
        hints: [
          "Calculate both speeds first: at 1,000 m, v = {{sqrt(10000)}} = 100 m/s; at 40 m, v = {{sqrt(400)}} = 20 m/s.",
          "Find the speed drop (100 − 20 = 80 m/s) as a percentage of the original 100 m/s!",
        ],
        explanation:
          "Speed falls from √(10 × 1,000) = 100 m/s down to √(10 × 40) = 20 m/s — a drop of 80 m/s out of 100 m/s, which is an 80% reduction. Picking 96% calculates the percentage drop in water depth (960 ÷ 1,000) while forgetting the square root in v = √(10 × d), and 20% states the remaining speed rather than the reduction.",
      },
      {
        id: "tsunamis-japan-2011-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-impacts",
        question:
          "At Fukushima Daiichi in March 2011, a **14.25 m** wave hit a **5.7 m** seawall. Exactly how many times taller was the tsunami wave than the seawall?",
        options: [
          "1.5 times taller",
          "2.0 times taller",
          "2.5 times taller",
          "3.5 times taller",
        ],
        answerIndex: 2,
        hints: [
          "Divide the full tsunami height (14.25 m) by the seawall height (5.7 m).",
          "Check by multiplying: 5.7 × 2 = 11.4, and 5.7 × 0.5 = 2.85.",
        ],
        explanation:
          "14.25 ÷ 5.7 = 2.5, so the tsunami wave stood 2.5 times taller than the coastal seawall defending Fukushima's backup generators. Getting 1.5 is a common trap caused by subtracting 5.7 first (8.55 ÷ 5.7 = 1.5), which measures only the excess above the wall rather than total height ratio.",
      },
      {
        id: "tsunamis-japan-2011-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hic-vs-lic-comparison",
        question:
          "In Nepal 2015, roughly **9,000** people died and **22,000** were injured, compared with **~18,500** dead or missing and **6,000+** injured in Japan 2011. What does Japan's far higher dead-to-injured ratio (~3:1 vs ~0.4:1 in Nepal) reveal?",
        options: [
          "Japan's hospitals refused to treat anyone injured by shaking",
          "Tsunami drowning is far more fatal per victim than brick collapse",
          "Nepal experienced a deeper ocean tsunami than Japan's coast",
          "Japanese skyscrapers killed three times more people than waves",
        ],
        answerIndex: 1,
        hints: [
          "Compare the main cause of casualties in each disaster: tsunami drowning (>90% in Japan) vs collapsing brick homes (Nepal).",
          "Think about how often people trapped in rubble survive with injuries compared with people swept out by a 15–40 m wall of water.",
        ],
        explanation:
          "Over 90% of Japan's fatalities came from drowning in violent, debris-filled tsunami waves — which kill most victims caught in them rather than leaving them injured — whereas collapsing brick buildings in Nepal left ~22,000 people injured and rescued from rubble. Blaming Japanese skyscrapers or hospitals falls into the misconception that shaking or weak healthcare drove Japan's toll.",
      },
      {
        id: "tsunamis-japan-2011-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "tsunami-causes-shoaling",
        question:
          "Tsunami wave power flow scales roughly with **height² × speed**. If coastal shoaling cuts a wave's speed by **9 times** (from 180 m/s to 20 m/s) while power flow stays constant, by what factor must wave **height** multiply?",
        options: [
          "3 times taller",
          "9 times taller",
          "4.5 times taller",
          "81 times taller",
        ],
        answerIndex: 0,
        hints: [
          "If speed is divided by 9, then height² must multiply by 9 to keep height² × speed unchanged.",
          "Take the square root of 9 to find the factor by which height itself grows!",
        ],
        explanation:
          "To keep height² × speed constant when speed drops 9-fold, height² must increase 9-fold, so height grows by √9 = 3 times. Picking 9 times is the classic trap of forgetting that height is squared in the wave-power relation.",
      },
      {
        id: "tsunamis-japan-2011-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hic-vs-lic-comparison",
        question:
          "An island LIC with an annual GDP of **$15 billion** suffers **$3 billion** in tsunami losses, whereas a wealthy HIC with a GDP of **$6,000 billion** suffers **$240 billion** in losses. How many times greater is the LIC's **% of GDP burden** than the HIC's?",
        options: [
          "80 times greater",
          "16 times greater",
          "4 times greater",
          "5 times greater",
        ],
        answerIndex: 3,
        hints: [
          "First find each country's % GDP loss: LIC = (3 ÷ 15) × 100; HIC = (240 ÷ 6,000) × 100.",
          "Divide the LIC percentage by the HIC percentage (do not subtract them!).",
        ],
        explanation:
          "The LIC lost (3 ÷ 15) × 100 = 20% of GDP, while the HIC lost (240 ÷ 6,000) × 100 = 4% of GDP; dividing 20% by 4% gives a burden 5 times greater. Picking 16 wrongly subtracts 20 − 4, while picking 80 divides absolute dollars ($240B ÷ $3B) in reverse.",
      },
    ],
  },
  {
    id: "tsunamis-japan-2011-m4",
    title: "MCQ Paper 4: Subduction Physics, Tōhoku Impacts & Warnings",
    questions: [
      {
        id: "tsunamis-japan-2011-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "tsunami-causes-shoaling",
        question:
          "Which physical part of an approaching tsunami wave reaches the coastline first when **coastal drawdown** exposes bare mudflats?",
        options: [
          "The towering surf crest curling backward",
          "The deep seismic P-wave shaking the beach",
          "The low wave trough ahead of the crest",
          "The lunar low-tide bulge from offshore",
        ],
        answerIndex: 2,
        hints: [
          "Every wave consists of a high crest and a low dip (trough).",
          "If the low dip hits shore before the peak, seawater suddenly drains outward.",
        ],
        explanation:
          "Coastal drawdown occurs when the low trough of a tsunami wave reaches the beach ahead of the towering crest, pulling seawater hundreds of metres offshore. Mistaking drawdown for a lunar low tide is dangerous because tides are unrelated to tsunamis and never retreat in minutes.",
      },
      {
        id: "tsunamis-japan-2011-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "japan-2011-impacts",
        question:
          "On what exact date and local time did the Magnitude 9.0 Tōhoku earthquake strike off north-eastern Japan?",
        options: [
          "11 March 2011 at 14:46 local time",
          "25 April 2015 at 11:56 local time",
          "11 March 2004 at 07:58 local time",
          "15 March 2011 at 03:15 local time",
        ],
        answerIndex: 0,
        hints: [
          "Recall the Japan 2011 anchor mnemonic: 11-9-40-18.5-235.",
          "It struck on a freezing winter afternoon when schools and 27 Shinkansen trains were active.",
        ],
        explanation:
          "The Great East Japan (Tōhoku) earthquake struck at 14:46 local time on 11 March 2011 — right in the afternoon while schoolchildren (like Kamaishi's 3,000 pupils) were in class and 27 Shinkansen trains were running. Students often confuse 2011 with Nepal's April 2015 earthquake or the 2004 Indian Ocean tsunami.",
      },
      {
        id: "tsunamis-japan-2011-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "japan-2011-responses",
        question:
          "Approximately how many emergency shelters were opened across Japan in the immediate aftermath of the March 2011 disaster to house displaced survivors?",
        options: [
          "Fewer than 50 coastal shelters",
          "About 150 shelters near Tokyo",
          "About 400 shelters on hillsides",
          "Over 2,000 emergency shelters",
        ],
        answerIndex: 3,
        hints: [
          "Over 450,000 displaced residents needed food, blankets, and medical care in freezing winter snow.",
          "Avoid mixing up the shelter count with 150 (S-net sensors) or 400 (km of seawalls).",
        ],
        explanation:
          "Japan's SDF troops and local authorities rapidly opened over 2,000 emergency shelters with food, blankets, and medical teams for 450,000 displaced residents. Choosing 150 or 400 falls into the trap of mixing up long-term figures (150 S-net seafloor gauges and ~400 km of seawalls) with immediate relief.",
      },
      {
        id: "tsunamis-japan-2011-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "hic-vs-lic-comparison",
        question:
          "What Moment Magnitude and approximate focal depth characterised the 2015 Gorkha earthquake in LIC Nepal?",
        options: [
          "Magnitude 9.0 at a deep focus of 150 km",
          "Magnitude 7.8 at a shallow focus of 8–15 km",
          "Magnitude 6.2 at an offshore trench of 60 km",
          "Magnitude 8.5 at a mid-crust depth of 80 km",
        ],
        answerIndex: 1,
        hints: [
          "Nepal sits on a landlocked continental collision zone, NOT an offshore oceanic trench.",
          "A very shallow focus intensified surface shaking beneath Kathmandu and rural Gorkha.",
        ],
        explanation:
          "The 2015 Nepal (Gorkha) earthquake measured Magnitude 7.8 with a shallow focus of ~8–15 km beneath landlocked Himalayan collision crust. Assigning Magnitude 9.0 or an offshore trench confuses Nepal 2015 with Japan 2011.",
      },
      {
        id: "tsunamis-japan-2011-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "tsunami-causes-shoaling",
        question:
          "To roughly what speed range does seabed friction slow an incoming tsunami as it shoals across shallow coastal water toward a beach?",
        options: [
          "About 30–50 km/h (urban traffic pace)",
          "About 720–800 km/h (jetliner cruise pace)",
          "About 2–5 km/h (gentle walking pace)",
          "About 250–300 km/h (bullet train pace)",
        ],
        answerIndex: 0,
        hints: [
          "Compare deep open-ocean speed (~720–800 km/h) with the sharply slowed coastal shoaling surge.",
          "It is still faster than any human can sprint on foot, though slower than motorway speeds.",
        ],
        explanation:
          "Friction against the shallow continental shelf slows a tsunami from ~720–800 km/h offshore down to ~30–50 km/h (urban traffic pace) as its height towers to 10–40 m. Quoting 720–800 km/h confuses deep-ocean cruise speed with coastal speed, while 2–5 km/h dangerously underestimates how fast a coastal surge overtakes runners.",
      },
      {
        id: "tsunamis-japan-2011-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "tsunami-causes-shoaling",
        question:
          "Why does a coastal tsunami surge far inland like a fast-rising, debris-filled wall of water instead of breaking neatly on the beach like an ocean surfing wave?",
        options: [
          "Coastal winds blow all tsunami water strictly inland for hours",
          "Tsunami crests contain less water volume than ordinary tides",
          "Shallow beaches have zero friction so waves slide endlessly",
          "Its compressed wavelength is still kilometres long, driving huge volume",
        ],
        answerIndex: 3,
        hints: [
          "Even after shoaling shrinks a 150 km deep-ocean wavelength by 10× or more, how long is each crest?",
          "Think about water continuing to pour onshore for many minutes rather than just a 5-second splash.",
        ],
        explanation:
          "Even after coastal shoaling compresses the wavelength sharply, a tsunami crest remains several kilometres long, pushing an immense continuous wall of seawater inland for minutes. Imagining a giant curling surf barrel driven by wind is a classic misconception.",
      },
      {
        id: "tsunamis-japan-2011-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-impacts",
        question:
          "At roughly what annual rate does the oceanic Pacific Plate subduct westward beneath the Okhotsk/Eurasian plate along the Japan Trench?",
        options: [
          "About 80–90 centimetres per year",
          "About 0.1–0.2 millimetres per year",
          "About 8–9 centimetres per year",
          "About 7–10 metres every year",
        ],
        answerIndex: 2,
        hints: [
          "Tectonic plates creep at roughly the speed fingernails grow — a few centimetres per year.",
          "Do not confuse slow annual plate convergence with the sudden 7–10 m fault snap during the quake!",
        ],
        explanation:
          "The dense Pacific Plate subducts beneath north-eastern Japan at ~8–9 cm/year, locking and building stress over centuries until it snaps abruptly. Choosing 7–10 metres per year confuses the sudden vertical fault rebound during the 2011 rupture with steady plate motion.",
      },
      {
        id: "tsunamis-japan-2011-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-impacts",
        question:
          "Which pair of coastal Tōhoku towns is highlighted in the case study as having been flattened by the March 2011 tsunami and later rebuilt by raising ground levels or relocating uphill?",
        options: [
          "Kathmandu and Gorkha in mountain valleys",
          "Minamisanriku and Rikuzentakata on the coast",
          "Osaka and Kyoto in western Honshu",
          "Langtang and Everest Base Camp",
        ],
        answerIndex: 1,
        hints: [
          "Focus on specific north-eastern Japanese coastal towns facing the Japan Trench.",
          "Eliminate Himalayan locations from the Nepal 2015 case study.",
        ],
        explanation:
          "Coastal Tōhoku towns such as Minamisanriku and Rikuzentakata were flattened by the 2011 surges and later raised land by 10+ m or relocated homes onto elevated hillsides. Selecting Kathmandu, Gorkha, or Langtang mixes up the Nepal 2015 case study with Japan 2011.",
      },
      {
        id: "tsunamis-japan-2011-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-impacts",
        question:
          "How wide was the immediate radiation exclusion zone established around the Fukushima Daiichi nuclear power plant after three reactor cores melted down?",
        options: [
          "A 2-kilometre exclusion zone",
          "A 5.7-kilometre exclusion zone",
          "A 100-kilometre exclusion zone",
          "A 20-kilometre exclusion zone",
        ],
        answerIndex: 3,
        hints: [
          "Over 150,000 local residents were evacuated from this zone and wider areas around the plant.",
          "Do not confuse the exclusion radius with the 5.7 m seawall height or the 10 km Sendai flood reach.",
        ],
        explanation:
          "Authorities enforced a 20-kilometre radiation exclusion zone around Fukushima Daiichi, displacing ~150,000+ residents long-term as a secondary nuclear impact. Picking 5.7 km confuses the plant's 5.7-metre seawall height with the evacuation radius.",
      },
      {
        id: "tsunamis-japan-2011-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-responses",
        question:
          "Why can coastal seismometers near an offshore epicentre warn Tokyo and Shinkansen control rooms 15–60 seconds before violent shaking arrives?",
        options: [
          "Electronic alerts travel at light speed (~300,000 km/s), far faster than S-waves",
          "S-waves pause beneath ocean trenches for a full minute before moving",
          "Seismometers detect incoming stress waves two days ahead of rupture",
          "P-waves travel more slowly than S-waves, delaying violent ground shaking",
        ],
        answerIndex: 0,
        hints: [
          "Compare the speed of seismic S-waves (~3.5–4.5 km/s) with radio and fibre-optic signals (~300,000 km/s).",
          "Remember that P-waves arrive FIRST (6–8 km/s), triggering electronic signals ahead of destructive S-waves.",
        ],
        explanation:
          "Coastal sensors detect fast P-waves (6–8 km/s) first and transmit electronic radio/fibre-optic alerts at nearly the speed of light (~300,000 km/s), outracing slower destructive S-waves (3.5–4.5 km/s) by 15–60 seconds. Claiming P-waves are slower than S-waves or claiming multi-day earthquake prediction are frequent exam errors.",
      },
      {
        id: "tsunamis-japan-2011-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-responses",
        question:
          "Which national agency broadcast automatic SMS phone alarms, TV/radio interruptions, and coastal sirens within seconds of P-wave detection on 11 March 2011?",
        options: [
          "The World Bank Disaster Relief Division",
          "The Japan Meteorological Agency (JMA)",
          "The Tokyo Port Seawall Construction Board",
          "The International Nuclear Energy Forum",
        ],
        answerIndex: 1,
        hints: [
          "Think of the three-letter Japanese agency responsible for weather, earthquake, and tsunami warnings.",
          "The World Bank calculated the $235B+ economic damage afterwards — it does not operate sirens.",
        ],
        explanation:
          "Within seconds of P-wave detection, the Japan Meteorological Agency (JMA) broadcast automatic SMS cell alerts, TV/radio interruptions, and coastal sirens warning millions to evacuate. Confusing JMA with the World Bank mixes up the organisation that issued warnings with the institution that estimated economic damage.",
      },
      {
        id: "tsunamis-japan-2011-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-responses",
        question:
          "Approximately how many kilometres of new reinforced concrete seawalls (up to 12.5–14.7 m high) did Japan invest tens of billions of dollars building along the Tōhoku coast after 2011?",
        options: [
          "About 40 kilometres of seawalls",
          "About 150 kilometres of seawalls",
          "About 400 kilometres of seawalls",
          "About 5,500 kilometres of seawalls",
        ],
        answerIndex: 2,
        hints: [
          "Separate the length of new seawalls from the 40 m max wave height and the 150 S-net sensors.",
          "The barrier stretches for hundreds of kilometres along north-eastern Honshu's Pacific shoreline.",
        ],
        explanation:
          "As a major long-term engineering response, Japan constructed ~400 km of new reinforced concrete seawalls up to 12.5–14.7 m high along the Tōhoku coast. Picking 40, 150, or 5,500 confuses seawall length with maximum wave run-up (40 m), S-net sensor count (150), or S-net cable length (5,500 km).",
      },
      {
        id: "tsunamis-japan-2011-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hic-vs-lic-comparison",
        question:
          "Which combination of **aseismic building features** helped Japanese skyscrapers sway safely rather than collapse during the Magnitude 9.0 Tōhoku earthquake?",
        options: [
          "Unreinforced mud mortar and stacked loose river stone",
          "Solid concrete roofs resting on unbraced brick walls",
          "Underground diesel basements behind 5.7-metre walls",
          "Base isolation bearings, cross-bracing, and flexible steel frames",
        ],
        answerIndex: 3,
        hints: [
          "Think about engineering designs that absorb sideways seismic shaking instead of snapping rigidly.",
          "Contrast Japan's strictly enforced HIC codes with Nepal's vulnerable informal masonry.",
        ],
        explanation:
          "Japan's strictly enforced aseismic building codes require base isolation, cross-bracing, and flexible steel frames so skyscrapers sway safely through M9.0 shaking. Unreinforced mud-mortar and brick walls describe the vulnerable housing stock that collapsed widely in LIC Nepal 2015.",
      },
      {
        id: "tsunamis-japan-2011-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hic-vs-lic-comparison",
        question:
          "How did rapid urban growth in **Kathmandu** worsen human vulnerability during the 2015 Nepal earthquake compared with strict governance in Japanese cities?",
        options: [
          "Rapid urban growth built 14-metre seawalls that trapped residents",
          "Fast informal construction left dense unreinforced homes poorly regulated",
          "Rapid growth shifted every resident onto elevated steel skyscrapers",
          "Urban growth moved families far away from the Himalayan plate margin",
        ],
        answerIndex: 1,
        hints: [
          "Ask whether building codes were strictly enforced as Kathmandu's population expanded rapidly.",
          "Think about dense brick and stone structures built quickly without steel reinforcement.",
        ],
        explanation:
          "Rapid unplanned urban growth in Kathmandu paired with rural poverty and weak code enforcement packed dense populations into unreinforced brick and stone homes that collapsed immediately under M7.8 shaking. Assuming urbanisation automatically brings safe steel skyscrapers ignores the vital role of HIC governance and funding.",
      },
      {
        id: "tsunamis-japan-2011-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "tsunami-causes-shoaling",
        question:
          "A tsunami travels across an offshore ocean basin at **150 m/s**. Rearranging {{v = sqrt(10 * d)}}, what is the approximate water depth **d** of that basin?",
        options: [
          "2,250 m",
          "1,500 m",
          "150 m",
          "22,500 m",
        ],
        answerIndex: 0,
        hints: [
          "Square both sides of {{v = sqrt(10 * d)}} to get {{v^2 = 10 * d}}.",
          "Compute 150² = 22,500, then divide by 10 to solve for d!",
        ],
        explanation:
          "Squaring both sides gives v² = 10 × d, so 150² = 22,500 = 10 × d, yielding d = 2,250 m. Leaving 22,500 m forgets to divide by g = 10, while 1,500 m multiplies 150 × 10 instead of squaring v first.",
      },
      {
        id: "tsunamis-japan-2011-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "tsunami-causes-shoaling",
        question:
          "A submarine megathrust ruptures **150 km** offshore across ocean water **1,000 m** deep. Using {{v = sqrt(10 * d)}} (and ×3.6 for km/h), how many **minutes** later does the first wave reach the coast?",
        options: [
          "15 minutes",
          "20 minutes",
          "25 minutes",
          "42 minutes",
        ],
        answerIndex: 2,
        hints: [
          "First find speed: v = {{sqrt(10 * 1000)}} = 100 m/s, then multiply by 3.6 to get 360 km/h.",
          "Divide 150 km by 360 km/h and multiply the fraction of an hour by 60 minutes.",
        ],
        explanation:
          "At d = 1,000 m, v = √10,000 = 100 m/s = 360 km/h (= 6 km/min); covering 150 km takes 150 ÷ 6 = 25 minutes. Choosing 15 minutes would need a speed of 600 km/h, far faster than the 360 km/h calculated for 1,000 m depth (even the deep-ocean 720 km/h would give 12.5 minutes).",
      },
      {
        id: "tsunamis-japan-2011-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "japan-2011-impacts",
        question:
          "Why did the **shallow focal depth (~24–30 km)** of the 11 March 2011 Tōhoku rupture generate far greater seafloor uplift and tsunami height than a quake of similar magnitude occurring 300 km deep?",
        options: [
          "Shallow ruptures happen in air above sea level rather than under rock",
          "Energy reaches the ocean floor directly, snapping seabed up 7–10 m",
          "Deep earthquakes release only harmless P-waves with zero shaking",
          "Shallow faults move purely sideways while deep faults lift water",
        ],
        answerIndex: 1,
        hints: [
          "Think about how much overlying rock sits between the rupture focus and the ocean floor.",
          "A rupture close to the seafloor can physically break and lift the seabed surface by metres.",
        ],
        explanation:
          "Because the Tōhoku megathrust ruptured at a shallow depth (~24–30 km) right beneath the Japan Trench, fault slip broke all the way to the seabed and snapped it upward 7–10 m, lifting billions of tonnes of seawater. Very deep subduction quakes dissipate far more motion inside deep rock before reaching the seafloor.",
      },
      {
        id: "tsunamis-japan-2011-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "japan-2011-responses",
        question:
          "Under Japan's strict post-2011 nuclear safety overhaul, which specific engineering reform directly fixes the single point of failure that caused the Fukushima Daiichi meltdowns?",
        options: [
          "Replacing steel reactor cores with unreinforced brick chambers",
          "Burying emergency diesel tanks deeper beneath coastal beaches",
          "Removing automatic seismic shutdown switches on coastal reactors",
          "Relocating backup power generators onto high ground behind taller walls",
        ],
        answerIndex: 3,
        hints: [
          "Recall what worked at Fukushima in 2011 (automatic seismic shutdown) versus what failed (drowned basement diesels).",
          "How do you guarantee backup cooling pumps stay dry even if seawater breaches outer defences?",
        ],
        explanation:
          "Post-2011 safety rules require elevated backup power generators and higher flood walls so cooling pumps stay powered even during extreme coastal surges. Blaming automatic seismic shutdown switches is a common trap — the reactors shut down safely during shaking before the tsunami drowned basement diesels.",
      },
      {
        id: "tsunamis-japan-2011-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hic-vs-lic-comparison",
        question:
          "In the disaster risk equation `Risk = (Hazard × Exposure × Vulnerability) ÷ Capacity to Cope`, how does permanently relocating coastal homes onto elevated hillsides lower overall risk?",
        options: [
          "It slashes Exposure in the flood zone even though the tectonic Hazard remains",
          "It eliminates the offshore subduction Hazard along the Japan Trench",
          "It lowers Capacity to Cope by moving families closer to ports",
          "It increases Vulnerability while doubling insured asset Exposure",
        ],
        answerIndex: 0,
        hints: [
          "Ask which variable changes when houses are physically removed from low coastal red zones.",
          "Can human land-use planning ever stop the Pacific Plate from subducting?",
        ],
        explanation:
          "Relocating residential neighbourhoods uphill physically removes people and homes from tsunami red zones, slashing Exposure even though the offshore tectonic Hazard itself cannot be eliminated. Claiming relocation removes the physical hazard confuses human exposure with plate tectonics.",
      },
      {
        id: "tsunamis-japan-2011-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "japan-2011-responses",
        question:
          "An offshore earthquake strikes **240 km** from a coastal railway control hub. P-waves travel at **8 km/s**, destructive S-waves travel at **4 km/s**, and computer alert processing takes **4 seconds**. How many seconds of warning arrive before S-waves hit?",
        options: [
          "30 seconds",
          "34 seconds",
          "26 seconds",
          "60 seconds",
        ],
        answerIndex: 2,
        hints: [
          "Find P-wave arrival (240 ÷ 8 = 30 s) and add the 4 s processing time → alert sent at 34 s.",
          "Find S-wave arrival (240 ÷ 4 = 60 s), then subtract 34 s from 60 s!",
        ],
        explanation:
          "P-waves arrive in 240 ÷ 8 = 30 s and electronic alerts broadcast 4 s later (at 34 s, travelling at light speed), while S-waves arrive in 240 ÷ 4 = 60 s, leaving 60 − 34 = 26 seconds of warning. Answering 30 seconds ignores the 4-second processing delay, while 60 seconds is total S-wave travel time.",
      },
    ],
  },
  {
    id: "tsunamis-japan-2011-m5",
    title: "MCQ Paper 5: Data Analysis, Coastal Engineering & Risk",
    questions: [
      {
        id: "tsunamis-japan-2011-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "tsunami-causes-shoaling",
        question:
          "When a submarine megathrust snaps upward along a subduction trench, how does the displaced ocean water travel outward?",
        options: [
          "As a single narrow jet aimed solely at the nearest port",
          "As a multi-wave train radiating outward in all directions",
          "As a downward whirlpool pulling seawater into the mantle",
          "As surface ripples blown only in the direction of trade winds",
        ],
        answerIndex: 1,
        hints: [
          "Picture dropping a flat slab upward in a giant pond: ripples expand outwards across the whole basin.",
          "Remember tsunamis consist of multiple successive waves, not just one crest.",
        ],
        explanation:
          "Vertical uplift of billions of tonnes of seawater launches a wave train — a series of waves radiating outward in all directions across entire ocean basins (hitting both Japan and distant Hawaii). Thinking a tsunami is a single directional blast or steered by wind is a common misconception.",
      },
      {
        id: "tsunamis-japan-2011-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "japan-2011-impacts",
        question:
          "Beyond the **120,000+** buildings completely destroyed in the 2011 Tōhoku disaster, roughly how many additional buildings across Japan were damaged?",
        options: [
          "About 18,500 buildings damaged",
          "About 150,000 buildings damaged",
          "About 450,000 buildings damaged",
          "Over 1 million buildings damaged",
        ],
        answerIndex: 3,
        hints: [
          "Shaking and coastal flooding affected a far wider area than the towns flattened completely.",
          "Eliminate numbers belonging to fatalities (18,500), nuclear evacuees (150,000), and displaced residents (450,000).",
        ],
        explanation:
          "Over 120,000 buildings were completely destroyed and more than 1 million additional structures were damaged across eastern Japan, driving repair costs above US$235 billion. The other choices are distractor case-study figures for deaths, nuclear evacuees, and displaced people.",
      },
      {
        id: "tsunamis-japan-2011-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "japan-2011-responses",
        question:
          "Which statement accurately describes international assistance in the **immediate** days following Japan's March 2011 disaster?",
        options: [
          "Over 20 nations sent rescue teams alongside 100,000 Japanese SDF troops",
          "Japan refused all foreign rescue crews to rely solely on coastal walls",
          "Foreign NGOs funded 100% of Japan's long-term highway rebuilding",
          "Only neighbouring Asian countries were allowed to enter Tōhoku ports",
        ],
        answerIndex: 0,
        hints: [
          "Distinguish immediate international search-and-rescue help from long-term self-funded rebuilding.",
          "Countries including the UK, USA, China, and Singapore dispatched specialist teams within days.",
        ],
        explanation:
          "Japan deployed ~100,000 SDF troops within 48 hours alongside search-and-rescue teams from over 20 nations (including the UK, USA, China, and Singapore), while self-funding long-term reconstruction. Claiming Japan refused all foreign help or relied on NGOs to fund rebuilding confuses HIC emergency cooperation with LIC aid dependence.",
      },
      {
        id: "tsunamis-japan-2011-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "hic-vs-lic-comparison",
        question:
          "Alongside roughly **9,000** fatalities and **3.5 million** made homeless, approximately how many people were **injured** in the 2015 Nepal (Gorkha) earthquake?",
        options: [
          "About 2,500 people injured",
          "About 6,000 people injured",
          "About 22,000 people injured",
          "About 150,000 people injured",
        ],
        answerIndex: 2,
        hints: [
          "Collapsing unreinforced brick and stone homes injured far more survivors than Japan's tsunami did.",
          "Avoid picking Japan's 6,000+ injured or 2,500 missing figures.",
        ],
        explanation:
          "The 2015 Nepal earthquake left ~9,000 dead, ~22,000 injured, and 3.5 million homeless as informal brick and mud-mortar homes collapsed. Selecting 6,000 or 2,500 confuses Japan 2011's injured and missing figures with Nepal 2015.",
      },
      {
        id: "tsunamis-japan-2011-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "tsunami-causes-shoaling",
        question:
          "How does a tsunami's **wavelength** (distance between consecutive wave crests) typically change between a 4,000 m deep ocean basin and a shallow coastal zone?",
        options: [
          "It stretches from a few metres offshore to 200 km at the beach",
          "It remains fixed at exactly 150 km from trench to coastline",
          "It drops from 500 m in deep water to under 10 m near shore",
          "It compresses sharply from 100–200+ km down to just a few km",
        ],
        answerIndex: 3,
        hints: [
          "Remember S-F-W-H: shallower depth → friction slows front → wavelength shrinks → height towers.",
          "Open-ocean tsunami wavelengths are measured in hundreds of kilometres, NOT metres.",
        ],
        explanation:
          "In the deep open ocean a tsunami's wavelength spans 100–200+ km; as seabed friction slows the leading front during coastal shoaling, trailing water catches up and compresses the wavelength sharply to a few kilometres. Assuming wavelengths stretch near shore or measure only metres confuses tsunamis with wind surf.",
      },
      {
        id: "tsunamis-japan-2011-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "tsunami-causes-shoaling",
        question:
          "Why do geographers strictly avoid calling a tsunami a **'tidal wave'** in exam answers?",
        options: [
          "Tsunamis occur exclusively at low tide when beaches are dry",
          "Tides are driven by lunar gravity, whereas tsunamis come from seabed shift",
          "Tidal waves move faster than light while tsunamis move slowly",
          "Tides only occur in small harbours and never in the Pacific Ocean",
        ],
        answerIndex: 1,
        hints: [
          "Compare the physical driving force of daily ocean tides with what triggers a tsunami.",
          "Which astronomical body governs Earth's tides?",
        ],
        explanation:
          "Ocean tides are predictable daily cycles driven by the gravitational pull of the Moon (and Sun), whereas tsunamis are sudden surges caused by submarine seafloor displacement such as subduction earthquakes. Using 'tidal wave' is a frequent exam mistake that loses geographical accuracy marks.",
      },
      {
        id: "tsunamis-japan-2011-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-impacts",
        question:
          "A student sorts four news headlines from March 2011 into direct (**primary**) versus knock-on (**secondary**) effects. Which headline belongs strictly in the **primary** column?",
        options: [
          "Tsunami surges flatten coastal ports and towns like Minamisanriku",
          "Radioactive fallout forces 150,000 people from a 20 km zone",
          "Toyota and Sony factories halt overseas production for weeks",
          "450,000 displaced survivors shelter in freezing March snowfall",
        ],
        answerIndex: 0,
        hints: [
          "Primary impacts are caused directly by ground shaking or the incoming tsunami waves themselves.",
          "Knock-on consequences such as nuclear evacuations, shelter crises, and factory shortages belong in the secondary column.",
        ],
        explanation:
          "Tsunami waves directly flattening ports and coastal towns like Minamisanriku and Rikuzentakata was a primary impact. Fukushima radiation evacuations, freezing shelter displacement, and global Toyota/Sony supply-chain delays were knock-on secondary impacts — mixing these columns is a top exam error.",
      },
      {
        id: "tsunamis-japan-2011-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-impacts",
        question:
          "Across the broad, flat **Sendai coastal plain** in March 2011, tsunami heights were lower (10–15 m) than inside narrow Sanriku bays (~40 m), yet what made flooding across Sendai uniquely devastating?",
        options: [
          "Steep mountain cliffs right at Sendai beach blocked all water immediately",
          "Waves stopped 200 metres from shore so Sendai Airport stayed dry",
          "Flat relief let seawater sweep up to 10 km inland across towns and airport",
          "Sendai's plain rose upward by 10 metres during the earthquake",
        ],
        answerIndex: 2,
        hints: [
          "Think about how far horizontally a 10–15 m wall of water flows when there are no hills to stop it.",
          "Remember what happened to Sendai Airport and coastal rice plains.",
        ],
        explanation:
          "Because the Sendai plain is broad and flat with no steep valley walls to stop the surge, 10–15 m waves swept up to 10 km inland, submerging Sendai Airport, homes, roads, and farmland. Assuming smaller wave height automatically means minor damage overlooks horizontal inundation distance.",
      },
      {
        id: "tsunamis-japan-2011-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-responses",
        question:
          "Why do many coastal geographers argue that **permanently relocating homes onto elevated hillsides** avoids the main behavioural danger of giant 14-metre concrete seawalls?",
        options: [
          "Uphill homes stay dry even if extreme waves top walls that breed false security",
          "Hillside homes cost nothing to build and preserve beaches for housing",
          "Relocating homes uphill lowers the magnitude of future subduction quakes",
          "Concrete seawalls block coastal sirens so residents cannot hear alerts",
        ],
        answerIndex: 0,
        hints: [
          "How might residents behave if they live right behind a huge 14 m wall when a rare 30 m tsunami approaches?",
          "Compare relying on a physical barrier with moving permanently out of flood reach.",
        ],
        explanation:
          "Giant concrete walls can foster dangerous false security — tempting residents to stay put — yet still fail during rare 30–40 m megathrust waves, whereas relocating homes uphill removes exposure completely. Claiming hillside relocation is free or shrinks earthquake magnitude is a common exaggeration trap.",
      },
      {
        id: "tsunamis-japan-2011-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-responses",
        question:
          "Which pairing lists **two long-term responses** implemented by Japan in the months and years following the 2011 Tōhoku disaster?",
        options: [
          "Pumping seawater onto Fukushima reactors and opening 2,000 shelters",
          "Braking 27 Shinkansen trains and broadcasting SMS mobile warnings",
          "Deploying 100,000 SDF rescue troops and evacuating a 20 km zone",
          "Installing 150 S-net seafloor gauges and expanding solar/wind power",
        ],
        answerIndex: 3,
        hints: [
          "Apply the time-horizon test: BOTH items must span months to years to reduce future risk.",
          "Emergency cooling, train braking, SMS alerts, SDF deployment, and 20 km evacuation happened within seconds to weeks.",
        ],
        explanation:
          "Deploying 150 cabled S-net seafloor observatories along the Japan Trench and expanding solar/offshore wind renewables took years of long-term planning and investment. Every other pair lists immediate survival and containment responses from March 2011.",
      },
      {
        id: "tsunamis-japan-2011-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hic-vs-lic-comparison",
        question:
          "Roughly how many times larger was Japan's annual economy (**~$5,875 billion GDP**) than Nepal's (**~$20 billion GDP**), helping explain why Japan could largely self-fund rebuilding?",
        options: [
          "About 5 times larger",
          "About 47 times larger",
          "About 295 times larger",
          "About 25 times larger",
        ],
        answerIndex: 2,
        hints: [
          "Divide Japan's GDP (5,875) by Nepal's GDP (20).",
          "Check: 6,000 ÷ 20 = 300, so 5,875 ÷ 20 sits just below 300!",
        ],
        explanation:
          "5,875 ÷ 20 = 293.75 (roughly 295 times larger), showing why Japan's huge domestic tax base and reserves could absorb a $235B loss (~4% of GDP) without relying on foreign aid. Picking 47 confuses the ratio of economic *losses* ($235B ÷ $5B = 47) with total GDP size.",
      },
      {
        id: "tsunamis-japan-2011-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hic-vs-lic-comparison",
        question:
          "Which contrast best captures the difference in **infrastructure recovery speed** after Japan 2011 (HIC) versus Nepal 2015 (LIC)?",
        options: [
          "Nepal reopened every mountain road in days while Japan waited five years",
          "Japan reopened major highways within weeks, whereas Nepal's rebuilding took years",
          "Both countries completed full residential rebuilding within six months",
          "Japan abandoned its coastal rail network permanently after March 2011",
        ],
        answerIndex: 1,
        hints: [
          "Compare HIC domestic engineering firms, tax reserves, and insurance with LIC reliance on foreign aid and mountain logistics.",
          "Remember how quickly Japan cleared Sendai Airport and core Tōhoku highways.",
        ],
        explanation:
          "HIC Japan used domestic funds, insurance, and skilled engineers to reopen key highways within weeks and build long-term resilience upgrades, whereas LIC Nepal faced severe funding and terrain obstacles that stretched rebuilding over years. Assuming Japan's bigger dollar bill meant slower recovery misses the power of HIC coping capacity.",
      },
      {
        id: "tsunamis-japan-2011-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "tsunami-causes-shoaling",
        question:
          "A Pacific tsunami has an open-ocean wavelength of **180 km** while travelling at **720 km/h**. When seabed friction slows the wave to **40 km/h** near shore (keeping wave frequency unchanged), what is its compressed coastal wavelength?",
        options: [
          "10 km",
          "18 km",
          "45 km",
          "90 km",
        ],
        answerIndex: 0,
        hints: [
          "First find the slowdown factor: 720 ÷ 40 = 18 times slower.",
          "Because frequency stays constant, divide the original 180 km wavelength by 18!",
        ],
        explanation:
          "Speed drops by a factor of 720 ÷ 40 = 18, so the wavelength compresses by the exact same factor: 180 ÷ 18 = 10 km, forcing water to pile dramatically upward. Picking 18 km is the classic trap of stopping at the slowdown factor instead of dividing the original wavelength.",
      },
      {
        id: "tsunamis-japan-2011-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-impacts",
        question:
          "Of roughly **18,400** people dead or missing after the 2011 Tōhoku disaster, approximately **15,900** were confirmed dead and **2,500** remained missing. Roughly what percentage of the total toll remained **missing**? (Nearest whole percent)",
        options: [
          "4%",
          "25%",
          "14%",
          "86%",
        ],
        answerIndex: 2,
        hints: [
          "Divide the missing total (2,500) by the combined toll (18,400) and multiply by 100.",
          "Check: 10% of 18,400 is 1,840, and 15% is 2,760, so 2,500 sits just under 15%.",
        ],
        explanation:
          "(2,500 ÷ 18,400) × 100 ≈ 13.6%, which rounds to 14% — illustrating how powerfully retreating tsunami surges swept victims out to sea. Choosing 86% calculates the *confirmed dead* share (15,900 ÷ 18,400) instead of the missing share requested.",
      },
      {
        id: "tsunamis-japan-2011-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-responses",
        question:
          "A coastal neighbourhood sits **1.2 km** downhill from a safe hillside shelter, and sirens sound **20 minutes** before tsunami arrival. What minimum steady walking speed in **km/h** must an evacuee maintain to reach safety on time?",
        options: [
          "0.6 km/h",
          "1.8 km/h",
          "2.4 km/h",
          "3.6 km/h",
        ],
        answerIndex: 3,
        hints: [
          "Convert 20 minutes into hours: 20 ÷ 60 = 1/3 hour.",
          "Use speed = distance ÷ time = 1.2 ÷ (1/3) = 1.2 × 3.",
        ],
        explanation:
          "20 minutes equals 1/3 hour, so required speed = 1.2 ÷ (1/3) = 3.6 km/h — brisk uphill walking that explains why elderly Tōhoku residents struggled during 15–30 minute windows. Getting 2.4 km/h uses 30 minutes (half an hour) instead of 20 minutes.",
      },
      {
        id: "tsunamis-japan-2011-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "tsunami-causes-shoaling",
        question:
          "A tsunami travels **270 km** over an ocean basin **2,250 m** deep, then **18 km** across a coastal shelf **90 m** deep. Using {{v = sqrt(10 * d)}} (and ×3.6 for km/h), what is its **total travel time**?",
        options: [
          "30 minutes",
          "40 minutes",
          "32 minutes",
          "50 minutes",
        ],
        answerIndex: 1,
        hints: [
          "Leg 1 (2,250 m deep): v = {{sqrt(22500)}} = 150 m/s = 540 km/h → 270 km takes 0.5 h (30 min).",
          "Leg 2 (90 m deep): v = {{sqrt(900)}} = 30 m/s = 108 km/h → 18 km takes 1/6 h (10 min); add both legs!",
        ],
        explanation:
          "Leg 1 speed is √22,500 = 150 m/s = 540 km/h (270 ÷ 540 = 30 min); Leg 2 slows to √900 = 30 m/s = 108 km/h (18 ÷ 108 = 10 min); total = 30 + 10 = 40 minutes. Picking 32 minutes is the classic trap of keeping the fast 540 km/h deep-ocean speed across all 288 km.",
      },
      {
        id: "tsunamis-japan-2011-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "japan-2011-impacts",
        question:
          "In what way did Japan's status as a high-tech industrial HIC actually **amplify** the **secondary** impacts of the 2011 tsunami?",
        options: [
          "High-tech cities have weaker building laws than rural LIC towns",
          "Industrial ports increased the tsunami's offshore ocean speed",
          "Coastal nuclear plants and specialist chip factories triggered global cascades",
          "Modern power grids prevented emergency shelters from opening",
        ],
        answerIndex: 2,
        hints: [
          "Think about Fukushima Daiichi and Tōhoku factories supplying Toyota, Honda, and Sony.",
          "How can tightly linked modern energy and manufacturing networks turn a local hazard into a global shock?",
        ],
        explanation:
          "Concentrating complex nuclear power stations (Fukushima Daiichi) and specialist automotive/electronics component plants along the Tōhoku coast triggered secondary radiation evacuations and worldwide Toyota/Sony supply-chain shutdowns. Assuming HIC wealth lowers every type of risk ignores high-tech cascade vulnerability.",
      },
      {
        id: "tsunamis-japan-2011-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "japan-2011-responses",
        question:
          "Why can Japan's new **S-net** seafloor pressure network never fully replace physical coastal defences or hillside zoning on its own?",
        options: [
          "S-net improves warning speed and accuracy, yet cannot stop waves destroying low buildings",
          "S-net only measures surface wind speeds rather than seafloor water pressure",
          "S-net cables switch off whenever an earthquake exceeds Magnitude 7.5",
          "S-net transmits warnings slower than tsunami waves cross the Japan Trench",
        ],
        answerIndex: 0,
        hints: [
          "Separate what **monitoring/forecasting** achieves (saving lives via earlier evacuation) from protecting physical property.",
          "Even a perfect forecast still leaves low-lying houses exposed to seawater.",
        ],
        explanation:
          "S-net's 150 cabled seafloor gauges measure real-time offshore wave heights to save lives through earlier, more accurate warnings, yet sensors cannot physically stop 15–40 m water from flattening buildings in low red zones — proving why multi-layered zoning and defences remain essential. Claiming S-net measures wind or lags behind waves misunderstands how cabled pressure gauges operate.",
      },
      {
        id: "tsunamis-japan-2011-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hic-vs-lic-comparison",
        question:
          "Even though Nepal's 2015 earthquake (**M7.8**) released roughly **60 times less energy** than Japan's 2011 quake (**M9.0**), why was ground shaking in Kathmandu and Gorkha still devastatingly destructive?",
        options: [
          "Kathmandu sat directly beside a 4,000-metre-deep oceanic trench",
          "Nepal's flexible steel skyscrapers amplified every seismic wave",
          "Deep 300-kilometre foci always shake the ground harder than shallow ones",
          "A shallow 8–15 km focus shook unreinforced brick homes right below towns",
        ],
        answerIndex: 3,
        hints: [
          "Combine Nepal's physical focal depth (~8–15 km directly inland) with its vulnerable LIC building stock.",
          "Remember that shallower focuses leave seismic energy far more concentrated at the surface.",
        ],
        explanation:
          "Nepal's M7.8 rupture occurred at a very shallow depth (~8–15 km) directly beneath populated Himalayan valleys packed with unreinforced brick and mud-mortar homes, causing catastrophic collapse and 3.5 million homeless. Thinking deep foci shake harder or picturing an ocean trench beside landlocked Kathmandu are common errors.",
      },
      {
        id: "tsunamis-japan-2011-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hic-vs-lic-comparison",
        question:
          "A student writes: *'Wealthy HICs always suffer smaller economic impacts from earthquakes than LICs.'* Which paired evidence from Japan 2011 and Nepal 2015 best corrects this claim?",
        options: [
          "Nepal lost $235B (25% GDP) while Japan lost $5B (4% GDP)",
          "Japan lost far more total cash ($235B+ vs $5B), yet far less of GDP (~4% vs ~25%)",
          "Both Japan and Nepal lost 25% of GDP and relied equally on foreign NGOs",
          "Japan lost zero dollars because aseismic skyscrapers prevented all damage",
        ],
        answerIndex: 1,
        hints: [
          "Check BOTH measures of economic impact: total absolute US dollars AND percentage of annual GDP.",
          "Verify which nation had the $235B+ bill and which had the ~25% GDP blow.",
        ],
        explanation:
          "HIC Japan suffered a far larger absolute dollar loss ($235B+ vs $5B) because dense, high-value insured infrastructure was destroyed, yet LIC Nepal suffered a far heavier relative economic shock (~25% vs ~4% of GDP). Swapping the two countries' dollar totals or assuming aseismic codes prevent all financial damage are classic traps.",
      },
    ],
  },
  {
    id: "tsunamis-japan-2011-m6",
    title: "MCQ Paper 6: Case Study Mastery, Calculations & Evaluation",
    questions: [
      {
        id: "tsunamis-japan-2011-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "tsunami-causes-shoaling",
        question:
          "What is the typical **wave height** of a major tsunami while it speeds across the deep open Pacific Ocean (~4,000 m deep)?",
        options: [
          "About 10–15 metres high",
          "About 38–40 metres high",
          "About 100–200 metres high",
          "About 0.5–1 metre high",
        ],
        answerIndex: 3,
        hints: [
          "Remember why ships floating directly above a passing open-ocean tsunami rarely notice it.",
          "Do not confuse deep-ocean height with coastal shoaling height (10–40 m) or wavelength (100–200 km).",
        ],
        explanation:
          "In deep open water (~4,000 m), a tsunami's energy spreads through the entire ocean depth across a 100–200+ km wavelength, keeping surface wave height at just ~0.5–1 m. Picking 10–15 m or 38–40 m confuses shallow coastal run-up with open-ocean height.",
      },
      {
        id: "tsunamis-japan-2011-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "japan-2011-impacts",
        question:
          "Roughly how far east of Sendai did the 11 March 2011 Tōhoku megathrust earthquake epicentre lie along the Japan Trench?",
        options: [
          "About 5–10 kilometres offshore",
          "About 70–130 kilometres offshore",
          "About 500–600 kilometres offshore",
          "About 4,000 kilometres offshore",
        ],
        answerIndex: 1,
        hints: [
          "Waves reached the Tōhoku coastline in just 15–30 minutes.",
          "Separate epicentre distance from Sendai's 10 km inland flood reach and the 500 km fault rupture length.",
        ],
        explanation:
          "The Tōhoku megathrust ruptured along the Japan Trench roughly 70–130 km east of Sendai, giving coastal towns only 15–30 minutes before waves hit. Selecting 5–10 km or 500 km mixes up Sendai's inland flood distance (10 km) or fault rupture length (~500 km).",
      },
      {
        id: "tsunamis-japan-2011-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "japan-2011-responses",
        question:
          "How rapidly did Japan deploy approximately **100,000 Self-Defense Force (SDF) troops** for coastal search, rescue, and emergency relief after the 2011 tsunami?",
        options: [
          "After two months of international fundraising",
          "Three days before the earthquake struck",
          "Within 48 hours of the disaster striking",
          "Only after 400 km of new seawalls were built",
        ],
        answerIndex: 2,
        hints: [
          "This rapid domestic mobilisation is a flagship example of HIC immediate emergency capacity.",
          "Earthquakes cannot be predicted days in advance, so troops deployed right after impact.",
        ],
        explanation:
          "Japan mobilised ~100,000 trained SDF troops within 48 hours to conduct search-and-rescue, clear debris, and supply over 2,000 shelters — a classic immediate HIC response. Claiming deployment happened before the quake falls into the misconception that earthquakes can be predicted days ahead.",
      },
      {
        id: "tsunamis-japan-2011-m6-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "hic-vs-lic-comparison",
        question:
          "Which two tectonic plates collided head-on to generate the 2015 Gorkha earthquake in Nepal, contrasting with Japan's oceanic subduction trench?",
        options: [
          "The Indian Plate colliding with the Eurasian Plate",
          "The Pacific Plate subducting under the Okhotsk Plate",
          "The Nazca Plate pulling away from the Pacific Plate",
          "The North American Plate sliding past the Pacific Plate",
        ],
        answerIndex: 0,
        hints: [
          "Nepal lies in the Himalayas where two buoyant continental plates crumple upward.",
          "Do not pick the Pacific–Okhotsk subduction pair that caused Japan 2011.",
        ],
        explanation:
          "Nepal 2015 occurred on an inland continental collision margin where the Indian Plate pushes northward into the Eurasian Plate, creating the Himalayas without any ocean tsunami. Picking Pacific–Okhotsk mixes up Japan 2011's destructive oceanic subduction boundary.",
      },
      {
        id: "tsunamis-japan-2011-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "tsunami-causes-shoaling",
        question:
          "When is it genuinely safe for evacuated coastal residents to return to low-lying seafront towns after a tsunami warning has been issued?",
        options: [
          "As soon as the very first wave finishes draining back offshore",
          "Exactly ten minutes after coastal drawdown is first observed",
          "Only after emergency authorities officially cancel all tsunami advisories",
          "Whenever ocean water drops back to normal high-tide level once",
        ],
        answerIndex: 2,
        hints: [
          "Remember that a tsunami arrives as a multi-wave train spaced 10–60 minutes apart over many hours.",
          "Often the second or third wave crest is taller than the very first wave.",
        ],
        explanation:
          "Because tsunamis arrive as wave trains over many hours — with the second or third wave frequently taller and deadlier than the first — residents must stay on high ground until authorities officially lift all advisories. Returning right after the first wave pulls back is one of the deadliest tsunami misconceptions.",
      },
      {
        id: "tsunamis-japan-2011-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "tsunami-causes-shoaling",
        question:
          "According to {{v = sqrt(g * d)}}, if an incoming tsunami passes from water **4,000 m** deep into coastal water **40 m** deep (100 times shallower), by what factor does its speed decrease?",
        options: [
          "10 times slower",
          "100 times slower",
          "50 times slower",
          "2 times slower",
        ],
        answerIndex: 0,
        hints: [
          "Calculate both speeds with g = 10: at 4,000 m, v = {{sqrt(40000)}} = 200 m/s; at 40 m, v = {{sqrt(400)}} = 20 m/s.",
          "Compare 200 m/s and 20 m/s — or take {{sqrt(100)}} directly!",
        ],
        explanation:
          "Speed drops from √(10 × 4,000) = 200 m/s down to √(10 × 40) = 20 m/s — exactly 10 times slower (since √100 = 10). Answering 100 times slower is the classic mathematical trap of forgetting the square root in v = √(g × d).",
      },
      {
        id: "tsunamis-japan-2011-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-impacts",
        question:
          "Why did damage to factories in north-eastern Japan cause major multinational firms such as **Toyota, Honda, and Sony** to suffer worldwide production delays after March 2011?",
        options: [
          "All Toyota and Sony factories worldwide sit inside Miyako Bay",
          "The tsunami sank every cargo container ship crossing the Indian Ocean",
          "Japan permanently banned exporting cars and electronics after 2011",
          "Power outages and flooded component plants broke global supply chains",
        ],
        answerIndex: 3,
        hints: [
          "Think about how modern car and electronics makers depend on specialist parts made in Tōhoku.",
          "This ripple effect beyond Japan's borders is a prime secondary economic impact.",
        ],
        explanation:
          "Flooded component factories and power outages affecting 4.4 million premises across eastern Japan halted deliveries of specialist parts to overseas car and tech plants, disrupting global supply chains for Toyota, Honda, and Sony. Assuming all global assembly plants stood on Miyako's coast misunderstands interconnected supply chains.",
      },
      {
        id: "tsunamis-japan-2011-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-impacts",
        question:
          "During the 11 March 2011 M9.0 rupture along the Japan Trench, how did vertical crust movement differ between the **offshore seafloor** and the **coast of eastern Honshu**?",
        options: [
          "The offshore seabed sank 10 m while eastern Honshu rose 40 m",
          "The offshore seabed snapped up 7–10 m while coastal Honshu sank ~1 m",
          "Both offshore seabed and inland Honshu moved purely sideways",
          "Neither seabed nor coastline changed elevation during the quake",
        ],
        answerIndex: 1,
        hints: [
          "Think of a seesaw snapping loose: the outer trench edge sprang violently upward while the coastline behind it dropped.",
          "Recall how sinking land lowered existing seawalls right before the tsunami arrived.",
        ],
        explanation:
          "While the offshore megathrust seafloor snapped upward by up to 7–10 m (launching the tsunami), coastal eastern Honshu permanently subsided (sank) by up to ~1 m, lowering seawalls and worsening inundation. Thinking crust moved purely sideways confuses destructive subduction with conservative faults.",
      },
      {
        id: "tsunamis-japan-2011-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-responses",
        question:
          "What crucial evacuation lesson did the **'Miracle of Kamaishi'** prove when schools' pre-marked hazard zones turned out to be too low during the 2011 tsunami?",
        options: [
          "Wait indoors on the ground floor until official buses arrive",
          "Stop climbing immediately upon crossing a painted hazard line",
          "Take initiative and keep climbing higher uphill rather than trusting fixed lines",
          "Stand behind harbour concrete walls to film the incoming wave",
        ],
        answerIndex: 2,
        hints: [
          "Remember the three rules Kamaishi's 3,000 schoolchildren practised every year.",
          "When older students saw the tsunami surging higher than expected, did they stop at the first designated shelter?",
        ],
        explanation:
          "Kamaishi's drills taught pupils not to trust fixed hazard maps blindly, to take initiative, and to keep climbing higher uphill while helping younger children — saving 99.8% of ~3,000 pupils even when waves destroyed their schools. Stopping passively at low painted lines or waiting for vehicles proved fatal elsewhere.",
      },
      {
        id: "tsunamis-japan-2011-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-responses",
        question:
          "Why are commercial warehouses and fishing ports still permitted inside post-2011 coastal **tsunami red zones** in Tōhoku while family houses are banned there?",
        options: [
          "Warehouses and ports cannot be damaged by 15-metre waves",
          "Fishermen can easily outrun 72 km/h coastal waves on foot",
          "Seawalls completely protect every port from 40-metre tsunamis",
          "Ports need daytime sea access, whereas banning homes cuts night-time exposure",
        ],
        answerIndex: 3,
        hints: [
          "Balance coastal towns' economic need for fishing harbours with keeping sleeping families safe.",
          "Ask when residents are most vulnerable and slowest to evacuate: asleep at home or working near escape routes?",
        ],
        explanation:
          "Post-2011 land-use zoning balances coastal fishing livelihoods (which require daytime harbour and warehouse access) with human safety by banning residential housing from low red zones so families sleep safely on elevated hillsides. Claiming ports are indestructible or that walls stop 40 m waves ignores physical reality.",
      },
      {
        id: "tsunamis-japan-2011-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hic-vs-lic-comparison",
        question:
          "How did differences in **healthcare capacity** widen the human impact gap between Japan 2011 (HIC) and Nepal 2015 (LIC)?",
        options: [
          "Japan mobilised abundant hospitals rapidly; Nepal faced scarce doctors and cut roads",
          "Nepal had far more emergency helicopters per person than Japan",
          "Japan relied solely on overseas doctors while Nepal needed no aid",
          "Healthcare access made no difference because nobody was injured",
        ],
        answerIndex: 0,
        hints: [
          "Compare modern Japanese hospitals and 100,000 SDF personnel with LIC Nepal's rural clinics and landslide-blocked Himalayan roads.",
          "Remember that ~22,000 people were injured in Nepal 2015.",
        ],
        explanation:
          "Japan rapidly treated injured survivors using abundant modern hospitals, emergency fleets, and SDF medical teams, whereas LIC Nepal suffered scarce doctors, few ambulances, and landslide-blocked mountain roads leaving injured villagers in Gorkha and Langtang waiting days for foreign airlifts. Assuming healthcare did not matter ignores Nepal's ~22,000 injured.",
      },
      {
        id: "tsunamis-japan-2011-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hic-vs-lic-comparison",
        question:
          "An LIC with an annual GDP of **US$32 billion** suffers a severe earthquake whose economic damage equals **25% of its annual GDP**. What is the total dollar cost of the damage?",
        options: [
          "US$1.28 billion",
          "US$8 billion",
          "US$12.8 billion",
          "US$25 billion",
        ],
        answerIndex: 1,
        hints: [
          "25% equals one quarter (1/4).",
          "Calculate 0.25 × $32 billion (or divide 32 by 4).",
        ],
        explanation:
          "25% of US$32 billion = 0.25 × 32 = US$8 billion. Answering US$1.28 billion falls into the trap of dividing 32 ÷ 25 instead of multiplying by 0.25, while US$25 billion copies the percentage figure directly as dollars.",
      },
      {
        id: "tsunamis-japan-2011-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "tsunami-causes-shoaling",
        question:
          "A Pacific-wide tsunami crosses **6,000 km** of deep ocean from the Japan Trench toward Hawaii at an average speed of **750 km/h**. How many **hours** of advance warning does Hawaii receive?",
        options: [
          "0.8 hours",
          "4.5 hours",
          "8 hours",
          "12.5 hours",
        ],
        answerIndex: 2,
        hints: [
          "Use time = distance ÷ speed = 6,000 ÷ 750.",
          "Check by multiplying: 750 × 2 = 1,500, and 1,500 × 4 = 6,000!",
        ],
        explanation:
          "Time = 6,000 ÷ 750 = 8 hours — illustrating why far-field Pacific coasts like Hawaii enjoy many hours of warning compared with only 15–30 minutes along Japan's near-field Tōhoku coast. Getting 0.8 hours drops a zero during division (600 ÷ 750).",
      },
      {
        id: "tsunamis-japan-2011-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-impacts",
        question:
          "A Tōhoku harbour seawall stood **12.0 m** above sea level before the 2011 earthquake, then coastal subsidence dropped the harbour floor by **1.1 m**. If a **19.4 m** wave struck, by how many metres did water overtop the lowered wall?",
        options: [
          "8.5 m",
          "7.4 m",
          "6.3 m",
          "10.9 m",
        ],
        answerIndex: 0,
        hints: [
          "First subtract the 1.1 m subsidence from the original 12.0 m seawall height to find its effective height.",
          "Now subtract that lowered seawall height (10.9 m) from the 19.4 m wave height.",
        ],
        explanation:
          "Subsidence lowered the seawall to 12.0 − 1.1 = 10.9 m above sea level, so the 19.4 m tsunami overtopped it by 19.4 − 10.9 = 8.5 m. Answering 7.4 m forgets to account for coastal subsidence, while 6.3 m mistakenly adds 1.1 m to the wall height.",
      },
      {
        id: "tsunamis-japan-2011-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "japan-2011-responses",
        question:
          "In the immediate days after the March 2011 tsunami, roughly **450,000 displaced survivors** entered approximately **2,000 emergency shelters**. On average, about how many survivors did each shelter have to house?",
        options: [
          "About 90 survivors per shelter",
          "About 225 survivors per shelter",
          "About 450 survivors per shelter",
          "About 2,250 survivors per shelter",
        ],
        answerIndex: 1,
        hints: [
          "Divide 450,000 displaced people by 2,000 shelters.",
          "Cancel three zeros first to simplify 450,000 ÷ 2,000 into 450 ÷ 2!",
        ],
        explanation:
          "Cancelling three zeros gives 450 ÷ 2 = 225 survivors per shelter — explaining why supplying food, blankets, heating, and medical care inside school gyms during winter snow required 100,000 SDF troops. Getting 2,250 cancels only two zeros (dividing by 200 instead of 2,000), while 450 divides by 1,000.",
      },
      {
        id: "tsunamis-japan-2011-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "tsunami-causes-shoaling",
        question:
          "Why can a subduction tsunami cross **6,000 km** of the deep Pacific Ocean and still strike distant coastlines destructively, losing very little energy in open water?",
        options: [
          "Strong Pacific winds constantly push the wave crest faster across the ocean",
          "Deep-ocean magma vents continuously add fresh heat energy along its path",
          "Ocean water in the middle of the Pacific is less than 20 metres deep",
          "Long 100–200 km wavelengths experience minimal friction over deep seafloors",
        ],
        answerIndex: 3,
        hints: [
          "Ask what causes waves to lose energy rapidly near coasts: friction and breaking.",
          "In 4,000 m deep ocean, does a gentle ~1 m swell with a 150 km wavelength break or drag heavily?",
        ],
        explanation:
          "Because a tsunami's energy spreads smoothly across a huge 100–200+ km wavelength and full 4,000 m ocean depth with tiny ~0.5–1 m surface slope, open-ocean friction and wave-breaking losses are minimal until shallow coastal shoaling concentrates the energy. Attributing its travel to wind or volcanic heat is a classic misconception.",
      },
      {
        id: "tsunamis-japan-2011-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "japan-2011-impacts",
        question:
          "Even though immediate deaths in Japan 2011 came overwhelmingly from tsunami drowning rather than acute radiation sickness, why did the **Fukushima Daiichi** meltdowns remain one of the disaster's gravest secondary impacts?",
        options: [
          "Radioactive fallout displaced ~150,000 residents long-term and closed nuclear fleets",
          "Melting cores triggered a second Magnitude 9.0 earthquake under Tokyo Bay",
          "Radiation instantly destroyed all 27 Shinkansen trains along the coast",
          "Fukushima caused 90% of the 18,500 immediate drowning fatalities",
        ],
        answerIndex: 0,
        hints: [
          "Think about the 20 km exclusion zone, long-term community displacement, cleanup costs, and Japan's national electricity supply.",
          "Avoid confusing Fukushima with the primary tsunami drownings (>90% of deaths).",
        ],
        explanation:
          "Three core meltdowns released radioactive fallout that forced ~150,000+ residents out of a 20 km exclusion zone for years and triggered the nationwide shutdown of Japan's nuclear fleet, reshaping national energy policy and adding huge economic costs. Claiming Fukushima caused 90% of immediate deaths confuses secondary nuclear impacts with primary tsunami drowning.",
      },
      {
        id: "tsunamis-japan-2011-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "japan-2011-responses",
        question:
          "What operational advantage does wiring Japan's **150 S-net** seafloor pressure sensors directly by **fibre-optic cable** along the Japan Trench provide?",
        options: [
          "Fibre-optic cables physically anchor the Pacific Plate to stop slipping",
          "Undersea cables convert tsunami waves directly into grid electricity",
          "Real-time offshore pressure data streams at light speed straight to warning centres",
          "Cabled gauges block 15-metre waves before they reach the continental shelf",
        ],
        answerIndex: 2,
        hints: [
          "Compare measuring actual water pressure directly above the trench and sending light-speed signals versus waiting for waves to hit coastal tide gauges.",
          "S-net is a **monitoring and forecasting** upgrade, not a physical barrier.",
        ],
        explanation:
          "Wiring 150 seafloor pressure and seismic observatories by 5,500 km of fibre-optic cable streams continuous real-time offshore wave-height measurements at near light speed to JMA warning centres, eliminating the 2011 underestimation blind spot. Treating S-net as a physical barrier confuses monitoring with hard engineering.",
      },
      {
        id: "tsunamis-japan-2011-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hic-vs-lic-comparison",
        question:
          "Why did Japan's 2011 disaster trigger factory shutdowns across Europe and North America, whereas Nepal's 2015 disaster devastated domestic incomes (~25% of GDP) without halting global manufacturing?",
        options: [
          "Nepal's earthquake damaged zero roads, trails, or commercial enterprises",
          "HIC Japan supplies vital global tech and car parts; LIC Nepal is far less integrated",
          "Japan supplied 100% of the world's concrete seawall steel from Sendai Bay",
          "Nepal's high GDP per capita cushioned mountain tourism against all shocks",
        ],
        answerIndex: 1,
        hints: [
          "Compare each nation's role in the global economy: specialist microchip/auto parts (Toyota, Sony, Honda) vs local agriculture and mountain tourism.",
          "Think about how globalised manufacturing spreads an HIC secondary economic shock worldwide.",
        ],
        explanation:
          "As a deeply globalised industrial HIC, Japan's flooded Tōhoku plants halted specialised car and electronics components worldwide (Toyota, Honda, Sony), whereas LIC Nepal's $5B loss hit local livelihoods and Himalayan mountain tourism — crippling 25% of domestic GDP without disrupting overseas assembly lines. Claiming Nepal had high GDP per capita or zero commercial damage reverses both case studies.",
      },
      {
        id: "tsunamis-japan-2011-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hic-vs-lic-comparison",
        question:
          "Why does heavy dependence on **international NGOs and foreign aid pledges** make long-term reconstruction in an LIC like Nepal much slower and less reliable than self-funded recovery in HIC Japan?",
        options: [
          "Foreign NGOs refuse to assist landlocked mountain nations after quakes",
          "International charities only rebuild nuclear power plants and bullet trains",
          "Japan had zero domestic engineers so foreign firms rebuilt Tōhoku faster",
          "Pledged aid can arrive slowly or fall short alongside scarce local funds and governance",
        ],
        answerIndex: 3,
        hints: [
          "Compare Japan's immediate access to domestic tax reserves and private insurance with waiting for overseas donors and coordinating agencies.",
          "Think about why millions in Nepal remained in temporary shelters years after 2015.",
        ],
        explanation:
          "When an LIC loses ~25% of annual GDP without domestic reserves or insurance, relying on pledged overseas aid brings disbursement delays, coordination gaps, and strained local governance — stretching rebuilding over years, unlike HIC Japan's rapid self-funded repairs. Assuming charities refuse mountain aid or that Japan lacked engineers misstates both case studies.",
      },
    ],
  },
];
