import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "volcanoes-living-with-risk-p3",
    title: "Written Paper 3: Volcano Formation & Hazard Processes",
    questions: [
      {
        id: "volcanoes-living-with-risk-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "shield-vs-composite",
        marks: 2,
        question:
          "Define the geographical term **viscosity** and identify the main chemical factor that controls how viscous a magma is. (2 marks)",
        hints: [
          "Think about how thick, sticky, or runny a molten rock is.",
          "Name the specific mineral compound (SiO₂) whose long molecular chains resist flow.",
        ],
        modelAnswer:
          "Viscosity is a magma's resistance to flowing — how thick or sticky molten rock is. It is controlled mainly by silica (SiO₂) content (alongside temperature), because silica molecules link into long, tangled chains that make magma stiffer.",
        markScheme: [
          {
            point: "Accurately defines viscosity as resistance to flowing / thickness / stickiness of molten rock",
            keywords: ["resistance", "flowing", "thick", "sticky", "stickiness"],
          },
          {
            point: "Identifies silica (SiO₂) content (and optionally temperature or molecular chains) as the controlling factor",
            keywords: ["silica", "sio2", "sio₂", "chains", "temperature"],
          },
        ],
        commonError:
          "Confusing viscosity with density or saying magma is simply 'hotter' without naming silica content.",
      },
      {
        id: "volcanoes-living-with-risk-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "volcanic-hazards",
        marks: 2,
        question:
          "Name two toxic gases released directly during a volcanic eruption and state one specific danger caused by each. (2 marks)",
        hints: [
          "Recall the gases listed under primary volcanic hazards: SO₂, CO₂, and H₂S.",
          "Pair each gas with its exact physical or environmental harm (e.g., acid rain or invisible suffocation in low valleys).",
        ],
        modelAnswer:
          "Volcanoes emit sulphur dioxide (SO₂), which dissolves in atmospheric moisture to create acid rain that damages crops and water supplies. They also release dense, invisible carbon dioxide (CO₂), which pools in low-lying valleys or basements and suffocates people and livestock.",
        markScheme: [
          {
            point: "Names sulphur dioxide (SO₂) linked to acid rain or respiratory/crop damage",
            keywords: ["sulphur", "sulfur", "so2", "so₂", "acid rain"],
          },
          {
            point: "Names carbon dioxide (CO₂) linked to pooling in low valleys/basements and suffocation (or H₂S toxic fumes)",
            keywords: ["carbon dioxide", "co2", "co₂", "suffocat", "pools", "hydrogen sulphide", "h2s"],
          },
        ],
        commonError:
          "Listing 'smoke' or 'carbon monoxide' instead of named volcanic gases (SO₂ and CO₂) with their distinct hazards.",
      },
      {
        id: "volcanoes-living-with-risk-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "shield-vs-composite",
        marks: 3,
        question:
          "Explain how runny basaltic lava creates the characteristic shape and internal structure of a shield volcano such as Mauna Loa. (3 marks)",
        hints: [
          "Start with the magma properties: low silica (~50%), hot (~1,100–1,200 °C), low viscosity.",
          "Link low viscosity to how far the lava travels horizontally before cooling.",
          "Describe both the slope angle (2°–10°) and the internal rock layers (cooled lava only).",
        ],
        modelAnswer:
          "Shield volcanoes erupt very hot (~1,100–1,200 °C), low-silica (~50%) basaltic lava that has low viscosity and flows rapidly for many kilometres before solidifying. Because it spreads far horizontally instead of piling near the vent, it builds a very wide base with gentle 2°–10° slopes. Over repeated effusive eruptions, the mountain is built from stacked layers of cooled lava only, without alternating explosive ash strata.",
        markScheme: [
          {
            point: "Links low-silica / low-viscosity basaltic lava to flowing far horizontally before cooling",
            keywords: ["low viscosity", "low-viscosity", "kilometres", "spreads", "horizontally", "50%"],
          },
          {
            point: "States resulting shape: very wide base and gentle slopes (2°–10°)",
            keywords: ["wide base", "gentle", "2°", "10°", "broad"],
          },
          {
            point: "Describes internal structure: layers of cooled lava only (no alternating explosive ash layers)",
            keywords: ["cooled lava only", "lava only", "stacked layers", "effusive", "no alternating"],
          },
        ],
        commonError:
          "Writing 'the lava is thin so it is flat' without using the keyword viscosity or mentioning that shield structure consists of cooled lava layers without ash strata.",
      },
      {
        id: "volcanoes-living-with-risk-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "shield-vs-composite",
        marks: 3,
        question:
          "A student writes that active volcanoes form at every tectonic plate boundary. Correct this misconception by naming the two boundary types where volcanoes form and the two boundary types where earthquakes occur without volcanoes. (3 marks)",
        hints: [
          "Which margin pulls plates apart (like Iceland) and which margin subducts oceanic crust (like Indonesia)?",
          "Which two margins lock, grind, or crumple continental rock to cause quakes with NO rising magma?",
        ],
        modelAnswer:
          "Volcanoes do not form at every plate boundary. They form mainly at constructive (divergent) margins where plates pull apart to build basaltic shield volcanoes, and at destructive (convergent) subduction margins where melting oceanic crust forms explosive composite volcanoes. By contrast, conservative transform margins and continental collision margins generate strong earthquakes without volcanic activity.",
        markScheme: [
          {
            point: "Names constructive (divergent) margins as volcanic (typically shield volcanoes)",
            keywords: ["constructive", "divergent", "pull apart"],
          },
          {
            point: "Names destructive (convergent/subduction) margins as volcanic (composite volcanoes)",
            keywords: ["destructive", "subduction", "convergent"],
          },
          {
            point: "Correctly identifies BOTH conservative and collision margins as earthquake-only with no volcanoes",
            keywords: ["conservative", "collision"],
          },
        ],
        commonError:
          "Forgetting continental collision margins (e.g., the Himalayas) or claiming conservative faults like the San Andreas erupt lava.",
      },
      {
        id: "volcanoes-living-with-risk-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "volcanic-hazards",
        marks: 3,
        question:
          "Explain why a 15 cm blanket of rain-soaked volcanic ash poses a far greater roof-collapse hazard than ordinary wood-fire ash, using physical evidence. (3 marks)",
        hints: [
          "Describe what volcanic ash is physically made of and compare its density with water.",
          "Quote the weight per square metre of a 15 cm rain-soaked blanket from the guide.",
          "Explain the structural consequence on flat roofs and classify it as a secondary hazard.",
        ],
        modelAnswer:
          "Unlike soft wood-fire soot, volcanic ash consists of pulverised volcanic rock and jagged microscopic glass that is roughly 2.5 times denser than water. When rainwater fills the spaces between these heavy rock grains, a 15 cm wet layer turns into a concrete-like load weighing over 200 kg per square metre (the weight of three adults on every square metre). This enormous load exceeds the strength of flat roofs, causing sudden collapse as a deadly secondary hazard.",
        markScheme: [
          {
            point: "Explains physical composition and density (pulverised rock/glass, ~2.5× denser than water)",
            keywords: ["pulverised", "crushed rock", "glass", "2.5", "denser"],
          },
          {
            point: "Quantifies wet-ash weight (concrete-like load over 200 kg/m² or weight of three adults per m²)",
            keywords: ["200 kg", "concrete", "three adults", "rainwater", "weight"],
          },
          {
            point: "Links extreme load to buckling/collapse of flat roofs as a secondary hazard",
            keywords: ["flat roofs", "buckle", "collapse", "secondary"],
          },
        ],
        commonError:
          "Claiming volcanic ash collapses roofs by burning through timber or melting concrete instead of explaining the sheer physical weight of rain-soaked rock dust.",
      },
      {
        id: "volcanoes-living-with-risk-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "volcanic-hazards",
        marks: 4,
        question:
          "Explain the two different natural water triggers that can launch a volcanic mudflow (lahar), and explain why steep river-valley topography makes lahars so destructive far from the crater. (4 marks)",
        hints: [
          "Trigger 1: Think of tropical monsoon regions like Indonesia (Mount Merapi) and the Philippines (Mount Pinatubo).",
          "Trigger 2: Think of high snow- and glacier-capped peaks like Nevado del Ruiz in Colombia (Armero, 1985).",
          "Explain how water mixes with loose ash into a dense 40–70 km/h slurry (secondary hazard).",
          "Explain how narrow river channels funnel and accelerate the mudflow into towns tens of kilometres downstream.",
        ],
        modelAnswer:
          "First, heavy tropical or monsoon rainfall soaking loose volcanic ash on steep slopes can mobilise a lahar, as occurs around Mount Merapi and Mount Pinatubo. Second, hot eruptive material can rapidly melt summit snow and glaciers, releasing sudden floods of meltwater that mix with ash — as happened at Nevado del Ruiz in 1985. Both triggers create a dense, concrete-like secondary mudflow travelling 40–70 km/h. Because gravity funnels this heavy slurry into narrow river valleys, it maintains speed and depth for tens of kilometres (45 km to Armero), sweeping away bridges and valley settlements.",
        markScheme: [
          {
            point: "Trigger 1: heavy tropical/monsoon rainfall mixing with loose volcanic ash (e.g., Merapi / Pinatubo)",
            keywords: ["rainfall", "rain", "monsoon", "loose", "merapi", "pinatubo"],
          },
          {
            point: "Trigger 2: rapidly melted summit snow or glaciers mixing with ash (e.g., Nevado del Ruiz / Armero 1985)",
            keywords: ["snow", "glacier", "glaciers", "meltwater", "melted", "nevado del ruiz"],
          },
          {
            point: "Identifies resulting dense concrete-like secondary mudflow travelling at 40–70 km/h",
            keywords: ["secondary", "concrete", "40", "70 km/h", "dense", "slurry"],
          },
          {
            point: "Explains valley channelling (gravity funnels mudflow along river channels tens of km, destroying bridges/towns)",
            keywords: ["funnels", "channels", "gravity", "bridges", "45 km", "armero"],
          },
        ],
        commonError:
          "Mentioning only rainfall (forgetting glacier/snow melt) or misclassifying lahars as a primary hazard.",
      },
      {
        id: "volcanoes-living-with-risk-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "shield-vs-composite",
        marks: 3,
        question:
          "Geologists survey a volcano 150 km inland from an oceanic trench and record 31° flanks, 65% silica rock, and alternating layers of solidified ash and andesite. Identify the volcano type and explain how two pieces of evidence prove your classification. (3 marks)",
        hints: [
          "First state the exact volcano type clearly (composite volcano / stratovolcano).",
          "Use the tectonic location (oceanic trench = destructive margin) or silica level (65% = high viscosity).",
          "Use the 31° steep cone or alternating ash-and-andesite strata to complete your proof.",
        ],
        modelAnswer:
          "This is a composite volcano (stratovolcano). First, sitting inland from an oceanic trench shows a destructive subduction margin where high-silica (65%) viscous magma forms, trapping gas for explosive blasts. Second, its steep 31° slopes and alternating layers (strata) of hardened ash and sticky andesite lava prove that slow-cooling viscous flows and explosive tephra eruptions built the cone.",
        markScheme: [
          {
            point: "Correctly identifies the volcano as a composite volcano / stratovolcano",
            keywords: ["composite", "stratovolcano"],
          },
          {
            point: "Links trench setting (destructive subduction margin) OR 65% silica to high-viscosity sticky magma",
            keywords: ["destructive", "subduction", "viscous", "viscosity", "high-silica"],
          },
          {
            point: "Links steep 31° cone OR alternating ash-and-andesite strata to slow-cooling lava and explosive ash layers",
            keywords: ["steep", "strata", "explosive", "slow-cooling", "tephra"],
          },
        ],
        commonError:
          "Naming 'composite volcano' without explaining *how* the numerical evidence (65% silica, 31° slopes, trench setting) proves high viscosity and layered construction.",
      },
      {
        id: "volcanoes-living-with-risk-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "volcanic-hazards",
        marks: 4,
        question:
          "Using Mount Pinatubo (1991) as an example, explain the chain of processes by which a colossal explosive volcanic eruption can temporarily cool global average temperatures. (4 marks)",
        hints: [
          "Start with which gas is blasted high above weather clouds into the stratosphere.",
          "Explain what tiny droplets form from that gas and how they spread worldwide.",
          "Explain how those droplets interact with incoming sunlight (solar radiation).",
          "State the scale and duration of cooling (~0.5 °C for 1–2 years).",
        ],
        modelAnswer:
          "During the colossal 1991 eruption of Mount Pinatubo, a violent explosive plume blasted massive quantities of sulphur dioxide (SO₂) high into the stratosphere, above normal rain clouds. There, the SO₂ formed microscopic sulphate aerosol droplets that high-altitude winds spread around the entire planet. These tiny aerosols acted like mirrors, reflecting incoming solar radiation back into space before it could warm Earth's surface. As a secondary global impact, average world temperatures cooled by roughly 0.5 °C for one to two years until the aerosols settled.",
        markScheme: [
          {
            point: "Explains violent injection of sulphur dioxide (SO₂) high into the stratosphere",
            keywords: ["sulphur dioxide", "sulfur dioxide", "so2", "so₂", "stratosphere"],
          },
          {
            point: "States formation of tiny sulphate aerosols spreading globally via high-altitude winds",
            keywords: ["aerosol", "aerosols", "droplets", "spread", "globally"],
          },
          {
            point: "Explains cooling mechanism: aerosols reflect incoming sunlight / solar radiation back to space",
            keywords: ["reflect", "reflecting", "sunlight", "solar radiation", "mirrors"],
          },
          {
            point: "Gives accurate magnitude and timescale (~0.5 °C cooling for 1–2 years as a secondary impact)",
            keywords: ["0.5", "1–2", "1-2", "two years", "secondary"],
          },
        ],
        commonError:
          "Saying volcanoes cool Earth by removing carbon dioxide from the atmosphere (volcanoes actually emit CO₂; temporary cooling comes from stratospheric SO₂ aerosols reflecting sunlight).",
      },
      {
        id: "volcanoes-living-with-risk-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "shield-vs-composite",
        marks: 4,
        question:
          "Explain why eruptions at composite volcanoes (such as Mount Merapi) generally cause far higher death tolls than eruptions at shield volcanoes (such as Kīlauea or Mauna Loa). (4 marks)",
        hints: [
          "Contrast shield volcano magma (low-viscosity basalt, slow effusive flows people can evacuate).",
          "Explain composite magma (high-silica, viscous, trapping gas until violent explosive blasts).",
          "Name the deadly fast primary hazard of composite volcanoes with speed/temperature figures.",
          "Add the steep-slope ash/lahar secondary hazard threatening populated valleys.",
        ],
        modelAnswer:
          "Shield volcanoes such as Kīlauea erupt hot, low-viscosity basaltic lava effusively; because lava flows generally advance slowly enough to evacuate on foot, fatalities remain very low. By contrast, composite volcanoes like Mount Merapi have high-silica, viscous magma that traps gas pressure until violent explosions shatter the crater or dome. These blasts unleash primary pyroclastic flows reaching 300–700 °C and 100+ km/h that no resident can outrun. Furthermore, thick loose ash on steep 25°–35° slopes mixes with heavy rainfall to launch deadly secondary lahars down densely populated valleys.",
        markScheme: [
          {
            point: "Explains low shield deaths: runny basaltic effusive lava moves slowly enough for evacuation",
            keywords: ["effusive", "low-viscosity", "basaltic", "slowly", "evacuate"],
          },
          {
            point: "Links composite high-silica viscous magma to trapped gas pressure and violent explosive blasts",
            keywords: ["viscous", "high-silica", "traps", "gas", "explosive"],
          },
          {
            point: "Identifies inescapable primary pyroclastic flows (300–700 °C, 100+ km/h) on composite volcanoes",
            keywords: ["pyroclastic", "700", "100+ km/h", "100 km/h", "outrun"],
          },
          {
            point: "Adds steep-slope loose ash generating fast secondary lahars down populated valleys",
            keywords: ["lahar", "lahars", "loose ash", "steep", "valleys"],
          },
        ],
        commonError:
          "Saying shield volcanoes are harmless because lava is 'cool', instead of contrasting slow-moving basaltic lava against high-speed pyroclastic flows and lahars.",
      },
      {
        id: "volcanoes-living-with-risk-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "volcanic-hazards",
        marks: 5,
        question:
          "\"Secondary volcanic hazards can be just as lethal as primary hazards.\" Assess this statement using named examples of volcanic eruptions. (5 marks)",
        hints: [
          "Give named evidence of deadly primary hazards (pyroclastic flows at Merapi 2010 or Pompeii AD 79).",
          "Give named evidence of devastating secondary hazards (Armero 1985 glacier-melt lahars killing ~23,000; Pinatubo 1991 wet-ash roof collapse/lahars).",
          "Contrast with primary lava flows (Kīlauea 2018 / La Palma 2021) that destroy property yet rarely kill.",
          "Finish with a clear evaluative judgement assessing the statement directly.",
        ],
        modelAnswer:
          "Primary hazards can certainly kill thousands in minutes: superheated 300–700 °C pyroclastic flows racing at over 100 km/h destroyed Pompeii (AD 79) and caused most of the 353 deaths at Mount Merapi in 2010. However, secondary hazards frequently match or even surpass primary death tolls. In 1985, a moderate eruption at Nevado del Ruiz melted summit glacier ice, sending huge secondary lahars 45 km down valleys to kill roughly 23,000 people in Armero, Colombia. Similarly, during Mount Pinatubo's 1991 eruption, Typhoon Yunya soaked falling ash so wet-ash roof collapses and lahars killed hundreds despite accurate warnings, whereas primary basaltic lava flows at Kīlauea (2018) and La Palma (2021) destroyed homes yet killed almost nobody. Overall, I strongly agree with the statement: because secondary lahars and wet-ash collapses strike far down valleys and even years after eruptions, they can be every bit as lethal as primary pyroclastic flows.",
        markScheme: [
          {
            point: "Evaluates deadly primary hazard with named example (Merapi 2010 or Pompeii AD 79 pyroclastic flows)",
            keywords: ["pyroclastic", "merapi", "pompeii", "700", "353"],
          },
          {
            point: "Uses Armero / Nevado del Ruiz (1985) secondary glacier-melt lahars (~23,000 deaths, 45 km away)",
            keywords: ["armero", "nevado del ruiz", "1985", "23,000", "glacier"],
          },
          {
            point: "Adds second secondary-hazard example (Pinatubo 1991 Typhoon Yunya wet-ash roof collapses/lahars or crop failure)",
            keywords: ["pinatubo", "1991", "typhoon", "roof", "wet-ash"],
          },
          {
            point: "Contrasts with low-fatality primary lava flows (Kīlauea 2018 / La Palma 2021 moving slowly enough to evacuate)",
            keywords: ["kīlauea", "kilauea", "la palma", "lava", "property", "slowly"],
          },
          {
            point: "Reaches a clear, justified evaluative conclusion directly addressing the statement",
            keywords: ["overall", "strongly agree", "agree", "surpass", "every bit as"],
          },
        ],
        commonError:
          "Listing volcanic hazards without explicitly separating primary from secondary examples or reaching a balanced final assessment.",
      },
    ],
  },
  {
    id: "volcanoes-living-with-risk-p4",
    title: "Written Paper 4: Living with Risk, Monitoring & Hazard Management",
    questions: [
      {
        id: "volcanoes-living-with-risk-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "why-live-near-volcanoes",
        marks: 2,
        question:
          "A student claims that crops grow better the day after hot lava or fresh volcanic ash buries a farm. Explain why this is incorrect and describe what natural process is required first. (2 marks)",
        hints: [
          "Picture what freshly cooled basalt lava or raw glassy ash actually looks like on day one.",
          "Name the natural breakdown process and the rich nutrients it releases over time.",
        ],
        modelAnswer:
          "Freshly cooled lava and raw volcanic ash are initially solid, barren rock and glass shards that destroy crops and cannot support plant roots. Years of weathering (driven by rain, temperature shifts, and biological action) are needed to break volcanic minerals down and release fertile potassium, phosphorus, and magnesium into the soil.",
        markScheme: [
          {
            point: "States that fresh cooled lava and raw ash are initially barren rock unsuitable for crops",
            keywords: ["barren", "solid", "destroy", "roots", "glass"],
          },
          {
            point: "Identifies weathering over time releasing plant minerals (potassium, phosphorus, magnesium)",
            keywords: ["weathering", "potassium", "phosphorus", "magnesium", "minerals"],
          },
        ],
        commonError:
          "Thinking hot lava warms roots beneficially or that raw volcanic ash works like instant bagged fertiliser on day one.",
      },
      {
        id: "volcanoes-living-with-risk-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "predict-prepare-volcanoes",
        marks: 2,
        question:
          "State two concrete **preparation** measures (not monitoring instruments) that communities near an active composite volcano should organise before an eruption, and briefly note how each saves lives. (2 marks)",
        hints: [
          "Avoid vague phrases like 'get ready' — pick specific actions from the Preparation section of the 3 Ps.",
          "Examples include rehearsed evacuation drills/routes, emergency and livestock shelters, staged alert levels, or fitted fine-ash masks.",
        ],
        modelAnswer:
          "First, communities should rehearse clear evacuation drills and routes tied to a four-tier alert scale so residents can reach emergency shelters rapidly without panic. Second, authorities can stockpile fitted fine-particulate face masks (N95/P2) to protect lungs from jagged volcanic ash — alongside livestock shelters so farmers do not re-enter danger zones for cattle.",
        markScheme: [
          {
            point: "First concrete preparation measure explained (evacuation drills/routes, emergency shelters, or four-tier alert scales)",
            keywords: ["drills", "routes", "shelters", "alert", "rehearse", "evacuation"],
          },
          {
            point: "Second distinct concrete preparation measure explained (fine ash masks for lungs OR livestock shelters preventing return)",
            keywords: ["masks", "n95", "lungs", "livestock", "cattle", "danger zones"],
          },
        ],
        commonError:
          "Writing vague statements like 'people prepare by getting ready' or listing monitoring tools (seismometers/tiltmeters) which belong under Predict, not Prepare.",
      },
      {
        id: "volcanoes-living-with-risk-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "why-live-near-volcanoes",
        marks: 3,
        question:
          "Explain how Iceland harnesses its volcanic setting for geothermal energy and state two specific benefits this provides for households or industry. (3 marks)",
        hints: [
          "Describe the mechanism: underground magma heats groundwater into pressurised steam spinning turbines.",
          "Include Iceland's figures (~25–30% of electricity; ~85–90% of home heating).",
          "Link low-cost clean energy to household heating bills, greenhouses/pavements, or energy-intensive industries.",
        ],
        modelAnswer:
          "Sitting on the constructive Mid-Atlantic Ridge, Iceland uses underground magma to heat groundwater into pressurised steam that spins electricity turbines and pipes hot water to towns. First, this clean, renewable energy heats roughly 85–90% of Icelandic homes and supplies about 25–30% of its electricity, keeping household heating bills low even in sub-Arctic winters. Second, continuous cheap low-carbon power attracts energy-intensive industries such as aluminium smelters and data centres (as well as warming greenhouses and snowy city pavements).",
        markScheme: [
          {
            point: "Explains geothermal mechanism (underground magma heats groundwater into steam to spin turbines / heat water)",
            keywords: ["groundwater", "steam", "turbines", "magma", "pipes"],
          },
          {
            point: "Gives household/environmental benefit with data (~85–90% home heating, ~25–30% electricity, low bills, renewable/low-carbon)",
            keywords: ["85", "90%", "25", "30%", "bills", "renewable", "low-carbon"],
          },
          {
            point: "Gives industrial or municipal benefit (aluminium smelting, data centres, heated greenhouses, or snow-free pavements)",
            keywords: ["aluminium", "smelt", "data centres", "greenhouses", "pavements", "industries"],
          },
        ],
        commonError:
          "Stating geothermal generates 90% of Iceland's electricity (it heats 85–90% of homes and generates 25–30% of electricity) or claiming plants pump molten lava into pipes.",
      },
      {
        id: "volcanoes-living-with-risk-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "predict-prepare-volcanoes",
        marks: 3,
        question:
          "Explain why volcanologists can often warn residents days or weeks ahead of a volcanic eruption, whereas seismologists still cannot reliably forecast major earthquakes days in advance. (3 marks)",
        hints: [
          "Compare the physical process before an eruption (slow magma ascent) with an earthquake (sudden fault rupture).",
          "Name at least three specific measurable volcanic warning signs detected over days.",
          "Contrast directly with tectonic faults locking silently and snapping in seconds.",
        ],
        modelAnswer:
          "Before an eruption, magma is a large physical mass forcing its way upward through kilometres of solid crust over days or weeks. This ascent produces clear, measurable precursors — swarms of harmonic tremors, outward flank bulging, spiking sulphur dioxide (SO₂) gas, and rising crater temperatures — giving scientists time to raise alert levels. By contrast, tectonic stress along locked fault lines builds silently deep underground and snaps abruptly in seconds without reliable short-term warning signs.",
        markScheme: [
          {
            point: "Explains volcanic process: rising magma forces upward through rock over days or weeks",
            keywords: ["rising magma", "upward", "crust", "ascent", "mass"],
          },
          {
            point: "Names concrete measurable volcanic precursors (harmonic tremors, flank bulge, SO₂ spikes, crater heat)",
            keywords: ["harmonic", "bulg", "so2", "so₂", "temperature", "precursors"],
          },
          {
            point: "Contrasts with earthquakes: locked tectonic faults build stress silently and rupture/snap abruptly in seconds",
            keywords: ["fault", "silently", "snaps", "rupture", "abruptly", "seconds"],
          },
        ],
        commonError:
          "Writing 'volcanoes are bigger and easier to see' instead of contrasting gradual magma ascent precursors with abrupt silent fault rupture.",
      },
      {
        id: "volcanoes-living-with-risk-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "why-live-near-volcanoes",
        marks: 3,
        question:
          "Explain how the geographical concept of **risk perception** and long dormant gaps encourage dense populations to expand around composite volcanoes. (3 marks)",
        hints: [
          "Explain what risk perception means: certain everyday rewards vs low-probability future catastrophes.",
          "State how long composite volcanoes often remain quiet (50–200 years) and the psychological effect ('it hasn't erupted in my lifetime').",
          "Connect that false sense of security to expanding farms, towns, and trust in monitoring.",
        ],
        modelAnswer:
          "Hazard geographers use risk perception to explain that humans weigh certain, immediate everyday benefits — such as higher crop harvests, tourism wages, or cheap heating — far more heavily than a rare future catastrophe. Because composite volcanoes frequently lie dormant for 50 to 200 years between major blasts, generations grow up with a false sense of security ('it has not erupted in my lifetime'). Combined with faith in observatories and monitoring plans, this encourages families and towns to expand deep into fertile volcanic valleys.",
        markScheme: [
          {
            point: "Explains risk perception trade-off: weighing certain immediate rewards heavier than rare future disasters",
            keywords: ["immediate", "certain", "rewards", "benefits", "rare", "catastrophe"],
          },
          {
            point: "Links 50–200 year dormancy to a false sense of security ('not erupted in my lifetime')",
            keywords: ["50", "200", "false sense", "lifetime", "generations", "quiet"],
          },
          {
            point: "Explains settlement outcome: towns/farms expand into fertile valleys (often reinforced by trust in monitoring)",
            keywords: ["expand", "fertile", "valleys", "trust", "monitoring", "faith"],
          },
        ],
        commonError:
          "Dismissing residents as 'uneducated' instead of explaining rational reward-versus-rarity risk perception during long dormant intervals.",
      },
      {
        id: "volcanoes-living-with-risk-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "predict-prepare-volcanoes",
        marks: 4,
        question:
          "Over 72 hours at a snow-capped composite volcano, harmonic tremors jump from 10 to 210 per hour, GPS and tiltmeters log a 12 cm outward flank bulge, crater lakes warm rapidly, and SO₂ emissions triple. Explain what these readings show underground and recommend two urgent actions authorities must take. (4 marks)",
        hints: [
          "Interpret the underground process behind all four simultaneous signals (magma climbing under high pressure).",
          "Point out why agreement across four independent sensors gives high confidence (and note snowmelt lahar risk!).",
          "Action 1: Alert level escalation + legally enforced exclusion zone extending along valleys.",
          "Action 2: Activate evacuation shelters, routes, fine ash masks, and livestock evacuation.",
        ],
        modelAnswer:
          "All four independent signals confirm that pressurised magma is rising rapidly toward the crater: it is cracking surrounding rock (harmonic tremors), inflating the shallow magma chamber (12 cm flank bulge), releasing depressurised sulphur dioxide gas, and heating summit groundwater. Because four separate sensor types agree simultaneously, confidence is high that an explosive eruption — plus rapid snowmelt lahars — is imminent. Authorities must urgently raise the alert scale to Warning/Evacuate and enforce a strict exclusion zone stretching well down river valleys. Second, they should activate rehearsed evacuation routes, open emergency and livestock shelters, and distribute fitted fine-particulate masks to protect lungs from glassy ash.",
        markScheme: [
          {
            point: "Interprets underground cause accurately (rising magma cracking rock, inflating chamber, venting SO₂, heating crater)",
            keywords: ["rising", "cracking", "inflating", "chamber", "depressuris"],
          },
          {
            point: "Recognises high confidence from multi-sensor agreement AND/OR flags snowmelt lahar danger",
            keywords: ["independent", "confidence", "imminent", "snowmelt", "lahar", "lahars"],
          },
          {
            point: "Action 1: raise alert scale to Warning/Evacuate and enforce exclusion zone (especially river valleys)",
            keywords: ["alert", "warning", "exclusion zone", "river valleys", "enforce"],
          },
          {
            point: "Action 2: activate evacuation routes/shelters (including livestock shelters or fine ash masks)",
            keywords: ["shelters", "routes", "livestock", "masks", "evacuation"],
          },
        ],
        commonError:
          "Repeating the raw data from the question without explaining what magma is doing underground or giving concrete actions like exclusion zones and shelters.",
      },
      {
        id: "volcanoes-living-with-risk-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "why-live-near-volcanoes",
        marks: 4,
        question:
          "Using named examples, explain how **tourism** and **mineral mining** create economic opportunities near active volcanoes, and identify one specific risk linked to each activity. (4 marks)",
        hints: [
          "Tourism benefit: Mount Fuji, Iceland's Blue Lagoon, or Pompeii/Vesuvius supporting hotels, guides, and restaurants.",
          "Tourism risk: high density of visitors unfamiliar with local evacuation routes near active craters.",
          "Mining benefit: Kawah Ijen sulphur in East Java (matches, fertiliser, sugar refining) or copper/gold/pumice.",
          "Mining risk: severe toxic volcanic fumes (SO₂/H₂S) and dangerous steep crater slopes.",
        ],
        modelAnswer:
          "Dramatic craters, hot springs, and historic sites such as Mount Fuji (Japan), Iceland's Blue Lagoon, and Pompeii near Mount Vesuvius attract millions of visitors, generating income for local hotels, tour guides, transport operators, and restaurants. However, tourism concentrates dense crowds of visitors unfamiliar with local warning sirens and escape routes inside hazard zones if sudden unrest starts. Similarly, hydrothermal mineral mining — such as workers hand-mining yellow sulphur at Kawah Ijen in East Java for matches, fertiliser, and sugar refining (or extracting copper, gold, and pumice) — provides vital local wages. Yet miners face extreme daily exposure to toxic sulphur gases and steep, unstable crater rims.",
        markScheme: [
          {
            point: "Develops tourism pull factor with named example (Mount Fuji, Blue Lagoon, Pompeii/Vesuvius → hotel/guide jobs)",
            keywords: ["fuji", "blue lagoon", "pompeii", "vesuvius", "hotels", "guides"],
          },
          {
            point: "Identifies tourism risk (high visitor density / tourists unfamiliar with warnings or escape routes near craters)",
            keywords: ["unfamiliar", "crowds", "escape routes", "sirens", "sudden unrest"],
          },
          {
            point: "Develops mining pull factor with named example (Kawah Ijen sulphur for fertiliser/matches, or copper/gold/pumice wages)",
            keywords: ["kawah ijen", "sulphur", "sulfur", "fertiliser", "copper", "pumice", "wages"],
          },
          {
            point: "Identifies mining risk (toxic volcanic gases/fumes, lung harm, or unstable steep crater slopes)",
            keywords: ["toxic", "fumes", "gases", "unstable", "crater rims", "exposure"],
          },
        ],
        commonError:
          "Listing only the economic benefits of tourism and mining while forgetting to explain one specific hazard risk for each.",
      },
      {
        id: "volcanoes-living-with-risk-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "predict-prepare-volcanoes",
        marks: 4,
        question:
          "A city sits 25 km downwind of an active stratovolcano. Explain two **protection** (engineering or planning) measures and two **preparation** measures that reduce deaths and disruption from heavy volcanic ashfall and lahars. (4 marks)",
        hints: [
          "Protection 1 (ashfall): What roof shape and strength stops wet ash piling up?",
          "Protection 2 (lahars): Concrete valley check-dams (sabo dams) or hazard-map land-use zoning.",
          "Preparation 1 (ashfall health): Fitted face masks (N95/P2) and sealing windows.",
          "Preparation 2 (evacuation response): Four-tier alert levels, rehearsed drills, shelters, or livestock plans.",
        ],
        modelAnswer:
          "Under protection, cities can build steeply pitched, reinforced roofs so heavy rain-soaked ash slides off instead of accumulating to collapse ceilings. Second, engineers can construct concrete sabo dams across river valleys to trap boulders and slow lahars, paired with hazard maps banning permanent housing in river channels. Under preparation, authorities should distribute fitted fine-particulate face masks (N95/P2) to protect residents' lungs from jagged glass ash while advising people to seal windows. Finally, clear four-tier alert scales combined with rehearsed evacuation drills, emergency shelters, and livestock evacuation plans ensure rapid, safe compliance before crisis peaks.",
        markScheme: [
          {
            point: "Protection 1: steeply pitched reinforced roofs allowing heavy ash to slide off and prevent collapse",
            keywords: ["steep", "pitched", "reinforced roofs", "slide off", "collapse"],
          },
          {
            point: "Protection 2: concrete sabo dams slowing lahars / trapping boulders OR hazard-map zoning banning valley homes",
            keywords: ["sabo", "boulders", "hazard maps", "banning", "zoning", "channels"],
          },
          {
            point: "Preparation 1: fine-particulate masks (N95/P2) and sealing windows to protect lungs from glassy ash",
            keywords: ["masks", "n95", "lungs", "glass", "windows", "respiratory"],
          },
          {
            point: "Preparation 2: staged alert scales, rehearsed evacuation drills, emergency shelters, or livestock plans",
            keywords: ["drills", "alert", "shelters", "livestock", "evacuation"],
          },
        ],
        commonError:
          "Writing vague statements like 'build strong houses and get ready' instead of naming specific measures (steep reinforced roofs, sabo dams, N95 ash masks, alert tiers, drills).",
      },
      {
        id: "volcanoes-living-with-risk-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "why-live-near-volcanoes",
        marks: 5,
        question:
          "Compare why a commercial vineyard or resort owner near Mount Etna (Sicily) faces lower vulnerability to an eruption than a subsistence rice farmer near Mount Merapi (Java), even at the exact same distance from the crater. (5 marks)",
        hints: [
          "Compare personal financial resilience: savings, property insurance, and private transport in an HIC.",
          "Compare livelihood dependency: subsistence farmers in an NEE/LIC rely on daily crops and cattle with no insurance.",
          "Compare state funding for dense monitoring, infrastructure, and rapid post-disaster recovery.",
          "Include the human behavioural impact (e.g., Merapi farmers risking roadblocks to tend cattle).",
          "Conclude explicitly linking economic development level to vulnerability and recovery.",
        ],
        modelAnswer:
          "A commercial owner near Mount Etna in Italy (an HIC) usually holds property insurance, bank savings, and private vehicles, making rapid evacuation and rebuilding far easier if lava or ash strikes. By contrast, a subsistence rice farmer on Mount Merapi in Indonesia (an NEE) rarely has insurance or spare savings and relies directly on each volcanic harvest to feed their family. Italy also has greater public funds for dense monitoring networks, paved escape highways, and rapid state compensation, whereas rural districts around Merapi face tighter shelter capacity and congested rural roads. Consequently, economic desperation pushes some Javanese farmers to delay leaving or sneak past roadblocks to feed cattle, increasing personal exposure. Overall, even at identical physical distance from a crater, higher economic development sharply lowers human vulnerability and accelerates recovery.",
        markScheme: [
          {
            point: "Explains HIC personal resilience (property insurance, savings, private transport aiding evacuation/recovery)",
            keywords: ["insurance", "savings", "vehicles", "hic", "rebuilding"],
          },
          {
            point: "Explains LIC/NEE subsistence vulnerability (no insurance, direct dependence on daily harvests/crops for survival)",
            keywords: ["nee", "lic", "harvest", "feed", "rely", "relies", "lack"],
          },
          {
            point: "Compares public infrastructure/funding (well-funded monitoring, roads, state aid vs tighter rural resources)",
            keywords: ["funds", "highways", "compensation", "shelter", "infrastructure", "roads"],
          },
          {
            point: "Links economic vulnerability to risky behaviour (delaying evacuation or returning past roadblocks for cattle)",
            keywords: ["cattle", "livestock", "roadblocks", "delay", "sneak", "exposure"],
          },
          {
            point: "Clear comparative conclusion linking development level directly to vulnerability and recovery speed",
            keywords: ["overall", "development", "identical", "accelerates", "recovery"],
          },
        ],
        commonError:
          "Assuming Mount Etna is less hazardous geologically instead of comparing HIC financial/infrastructural resilience against subsistence livelihood vulnerability.",
      },
      {
        id: "volcanoes-living-with-risk-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "predict-prepare-volcanoes",
        marks: 6,
        question:
          "\"Monitoring and prediction are the most important part of the 3 Ps (Predict, Protect, Prepare) for saving lives near active composite volcanoes.\" To what extent do you agree with this statement? Use named case studies. (6 marks)",
        hints: [
          "Paragraph 1 (Agree — Predict): Explain multi-sensor monitoring (seismometers, tiltmeters/InSAR, SO₂, thermal) giving multi-day warnings at Merapi 2010 and Pinatubo 1991.",
          "Paragraph 2 (Counter — Prepare): Explain why prediction fails without alert tiers, exclusion zones, drills, shelters, ash masks, and livestock plans (350,000 evacuated at Merapi; ~23,000 killed at Armero 1985 without evacuation).",
          "Paragraph 3 (Counter — Protect): Evaluate hazard maps, steep roofs, and sabo dams — great for lahars and wet ash, yet unable to stop 700 °C pyroclastic flows.",
          "Paragraph 4 (Judgement): Conclude how all three Ps are interdependent — prediction starts the lifesaving chain, while preparation and protection complete it.",
        ],
        modelAnswer:
          "Monitoring and prediction form the vital starting point for saving lives near explosive composite volcanoes because rising magma generates days of clear precursors. Combining seismometers (harmonic tremors), tiltmeters/InSAR (flank bulge), gas spectrometers (spiking SO₂), and thermal cameras gave timely warnings before Mount Pinatubo (1991) and Mount Merapi (2010), preventing tens of thousands of deaths. However, prediction alone saves nobody without strong preparation: turning scientific data into safety requires clear alert scales, enforced 10–20 km exclusion zones, rehearsed drills, ash masks, and livestock shelters — as shown when 350,000 residents evacuated Merapi safely, whereas delayed evacuation at Nevado del Ruiz (1985) left ~23,000 dead in Armero. Protection measures also play an essential supporting role: hazard zoning keeps permanent homes out of lahar valleys, sabo dams slow mudflows, and steeply pitched roofs prevent wet-ash collapse (which still caused many of Pinatubo's ~850 deaths during Typhoon Yunya), even though barriers cannot stop 700 °C pyroclastic flows. Because Predict triggers Prepare while Protect cuts long-term exposure, all three Ps are deeply interdependent. Overall, I partly agree: prediction is indispensable as the first trigger, but preparation and land-use protection are equally crucial to convert warnings into saved lives.",
        markScheme: [
          {
            point: "Argues strength of Predict using named sensors/precursors and case study (Merapi 2010 or Pinatubo 1991)",
            keywords: ["seismometers", "tiltmeters", "spectrometers", "precursors", "merapi", "pinatubo"],
          },
          {
            point: "Explains why Prepare is essential to turn forecasts into action (exclusion zones, alert scales, drills, shelters, livestock)",
            keywords: ["exclusion zones", "alert", "drills", "livestock", "350,000", "shelters"],
          },
          {
            point: "Contrasts with a real case where incomplete response or secondary hazards still caused deaths (Armero 1985 or Pinatubo ~850 deaths)",
            keywords: ["armero", "1985", "23,000", "typhoon", "850", "delayed"],
          },
          {
            point: "Evaluates Protect accurately: hazard zoning, sabo dams, and steep roofs help, but walls cannot stop 700 °C pyroclastic flows",
            keywords: ["sabo", "zoning", "pitched", "cannot stop", "pyroclastic", "700"],
          },
          {
            point: "Explains interdependence across all three Ps (Predict triggers Prepare; Protect reduces long-term exposure)",
            keywords: ["interdependent", "triggers", "long-term", "exposure", "supporting"],
          },
          {
            point: "Reaches a justified 'to what extent' conclusion weighing prediction against preparation and protection",
            keywords: ["overall", "partly agree", "largely agree", "indispensable", "equally crucial"],
          },
        ],
        commonError:
          "Arguing solely for monitoring without evaluating the limits of barriers or explaining how preparation turns scientific warnings into actual evacuations.",
      },
    ],
  },
];
