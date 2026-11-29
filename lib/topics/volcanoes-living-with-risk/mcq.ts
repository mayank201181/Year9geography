import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "volcanoes-living-with-risk-m1",
    title: "MCQ Paper 1: Volcano Types & Hazards",
    questions: [
      {
        id: "volcanoes-living-with-risk-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "shield-vs-composite",
        question:
          "Which magma property best explains why shield volcanoes develop very wide bases and gentle slopes?",
        options: [
          "Low-viscosity basaltic lava flows far before cooling",
          "High-viscosity acidic lava freezes right near the vent",
          "Alternating ash blasts pile steeply around the crater",
          "Trapped gas pockets shatter the cone during eruptions",
        ],
        answerIndex: 0,
        hints: [
          "Think about pouring warm water versus thick cold honey onto a flat tray.",
          "Does runny lava travel far horizontally or pile up vertically?",
        ],
        explanation:
          "Shield volcanoes erupt low-viscosity (runny) basaltic lava that travels many kilometres before solidifying, creating wide, gently sloped domes (2°–10°). High-viscosity acidic lava and trapped gas pockets describe steep composite volcanoes, not shields.",
      },
      {
        id: "volcanoes-living-with-risk-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "shield-vs-composite",
        question:
          "At which tectonic plate setting are steep-sided composite volcanoes (stratovolcanoes) most commonly formed?",
        options: [
          "Conservative margins where plates slide sideways",
          "Destructive margins where oceanic crust subducts",
          "Collision margins where continental plates crumple",
          "Mid-ocean spreading ridges pulling slowly apart",
        ],
        answerIndex: 1,
        hints: [
          "Composite volcanoes ring the Pacific Ocean beside deep ocean trenches.",
          "Which margin melts wet subducting oceanic crust into sticky, gas-rich magma?",
        ],
        explanation:
          "Composite volcanoes form mainly at destructive (convergent) subduction margins, where melting oceanic crust and water produce thick, gas-rich andesitic magma. Conservative and collision margins produce earthquakes without volcanoes, while spreading ridges mostly form shield volcanoes.",
      },
      {
        id: "volcanoes-living-with-risk-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shield-vs-composite",
        question:
          "Why is an eruption at Mount Merapi (Indonesia) typically far more explosive than an eruption at Mauna Loa (Hawaii)?",
        options: [
          "Merapi erupts hotter basaltic lava that races downhill",
          "Mauna Loa sits on a destructive trench with high pressure",
          "Merapi's thick silica-rich magma traps expanding gases",
          "Mauna Loa erupts only once every few hundred years",
        ],
        answerIndex: 2,
        hints: [
          "Compare the magma chemistry of a composite volcano (Merapi) with a shield volcano (Mauna Loa).",
          "What happens to dissolved volcanic gases when magma is sticky and high in silica?",
        ],
        explanation:
          "Mount Merapi is a composite volcano with viscous, silica-rich magma that prevents dissolved gases from escaping smoothly, building explosive pressure. Mauna Loa is a hotspot shield volcano with runny, hotter basaltic lava that lets gas vent gently in frequent effusive eruptions.",
      },
      {
        id: "volcanoes-living-with-risk-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shield-vs-composite",
        question:
          "Why are composite volcanoes also known scientifically as stratovolcanoes?",
        options: [
          "Their eruptions occur only inside the stratosphere",
          "Their magma originates from straight tectonic faults",
          "Their gently sloping bases stretch across whole oceans",
          "Their steep cones consist of alternating ash and lava layers",
        ],
        answerIndex: 3,
        hints: [
          "Think about the Latin word 'strata', also used in sedimentary geology.",
          "What two erupted materials build up the cone over successive eruptions?",
        ],
        explanation:
          "'Strata' means layers: stratovolcanoes are built over centuries from alternating layers of hardened volcanic ash (tephra) and thick viscous lava. Reaching the stratosphere happens only in huge explosive eruptions, not as the origin of the name.",
      },
      {
        id: "volcanoes-living-with-risk-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "volcanic-hazards",
        question:
          "Which volcanic hazard consists of a superheated avalanche of gas, ash, and rock fragments rushing downhill at over 100 km/h?",
        options: [
          "Pyroclastic flow",
          "Basaltic lava flow",
          "Volcanic mudflow",
          "Tectonic foreshock",
        ],
        answerIndex: 0,
        hints: [
          "This is a primary hazard capable of reaching temperatures around 700 °C.",
          "Its name combines Greek roots meaning 'fire' (pyro) and 'broken rock' (clast).",
        ],
        explanation:
          "A pyroclastic flow is a ground-hugging cloud of superheated volcanic gas, ash, and rock fragments moving at 100–300+ km/h. A volcanic mudflow (lahar) requires water mixed with ash, while basaltic lava flows move far more slowly.",
      },
      {
        id: "volcanoes-living-with-risk-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "volcanic-hazards",
        question:
          "Which statement correctly distinguishes a primary volcanic hazard from a secondary volcanic hazard?",
        options: [
          "Primary hazards occur only on shield volcanoes worldwide",
          "Secondary hazards are knock-on effects triggered afterwards",
          "Primary hazards always cause fewer deaths than secondary ones",
          "Secondary hazards shoot directly from the central volcanic vent",
        ],
        answerIndex: 1,
        hints: [
          "Compare a pyroclastic flow erupting from the vent with a lahar triggered by rain weeks later.",
          "Ask whether the hazard is erupted directly or caused indirectly as a follow-on impact.",
        ],
        explanation:
          "Primary hazards (lava, pyroclastic flows, tephra, volcanic gases) are produced directly by the eruption, whereas secondary hazards (lahars, roof collapse, crop failure, flight bans) are knock-on consequences triggered when volcanic products interact with water, weather, or human systems.",
      },
      {
        id: "volcanoes-living-with-risk-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "volcanic-hazards",
        question:
          "How is a deadly lahar formed on the steep slopes of a composite volcano such as Mount Merapi or Nevado del Ruiz?",
        options: [
          "Molten basaltic lava cools rapidly inside ocean trenches",
          "Underground steam explodes upward through solid granite rock",
          "Loose volcanic ash mixes with heavy rain or melted summit ice",
          "Acidic volcanic gases condense into glowing embers mid-air",
        ],
        answerIndex: 2,
        hints: [
          "A lahar is a volcanic mudflow that behaves like fast-moving wet concrete.",
          "What two ingredients must combine on the slopes to turn dry ash into a rushing mudflow?",
        ],
        explanation:
          "Lahars form when loose volcanic ash and debris mix with intense rainfall or rapidly melted summit snow/glaciers, sweeping down river valleys at 40–70 km/h. Molten lava cooling in water or condensing gas does not create mudflows.",
      },
      {
        id: "volcanoes-living-with-risk-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "volcanic-hazards",
        question:
          "Why did the 2010 eruption of Iceland's Eyjafjallajökull force the cancellation of over 100,000 European flights?",
        options: [
          "Glowing lava rivers flooded major runways across Britain",
          "Toxic carbon dioxide filled airport terminals at ground level",
          "Strong seismic shockwaves cracked control towers in Europe",
          "Fine glassy ash particles melt inside hot jet aircraft engines",
        ],
        answerIndex: 3,
        hints: [
          "Remember what volcanic ash is physically made of — it is not soft wood smoke.",
          "Think about what happens when microscopic silicate glass enters a 1,400 °C jet turbine.",
        ],
        explanation:
          "Volcanic ash is made of sharp, microscopic glass and rock shards that melt inside high-temperature jet turbines and re-solidify on blades, risking engine shutdown. Lava rivers and earthquakes stayed local to Iceland and did not reach mainland Europe.",
      },
      {
        id: "volcanoes-living-with-risk-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "volcanic-hazards",
        question:
          "Why do lava flows cause far fewer human deaths than pyroclastic flows during volcanic eruptions?",
        options: [
          "Lava moves slowly enough for most people to evacuate on foot",
          "Lava cools to harmless room temperature within seconds",
          "Lava flows happen only deep beneath ocean floor trenches",
          "Lava never destroys farmland, housing, or transport roads",
        ],
        answerIndex: 0,
        hints: [
          "Compare the speed of typical lava (a few km/h) with a pyroclastic flow (100+ km/h).",
          "Does lava spare property, or does it mainly spare lives because people can get out of its way?",
        ],
        explanation:
          "Although lava flows permanently destroy buildings and roads, most advance slowly enough for residents to evacuate safely. By contrast, pyroclastic flows race downhill at 100+ km/h, leaving no time to outrun them once triggered.",
      },
      {
        id: "volcanoes-living-with-risk-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "volcanic-hazards",
        question:
          "Why can a 15 cm blanket of wet volcanic ash cause flat town roofs to collapse during a rainstorm?",
        options: [
          "Volcanic ash dissolves steel girders through instant rusting",
          "Pulverised rock absorbs water and becomes extraordinarily heavy",
          "Ash clouds pull roofs upward by creating vacuum suction",
          "Warm ash always ignites concrete buildings into fierce fires",
        ],
        answerIndex: 1,
        hints: [
          "Remember that volcanic ash is crushed rock, roughly 2.5 times denser than water.",
          "What happens to the load on a roof when rainwater fills the pores between heavy rock grains?",
        ],
        explanation:
          "Volcanic ash is dense crushed rock; when soaked with rain, just 10–15 cm can weigh over 200 kg per square metre — enough to buckle flat roofs. Ash is rock rather than burning coal, so structural weight (not fire or suction) is the cause.",
      },
      {
        id: "volcanoes-living-with-risk-m1-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "shield-vs-composite",
        question:
          "Which pair of volcanoes consists of one classic shield volcano followed by one classic composite volcano?",
        options: [
          "Mount Merapi and Mount Fuji",
          "Mount Vesuvius and Mount Etna",
          "Mauna Loa and Mount Merapi",
          "Mount St Helens and Mount Fuji",
        ],
        answerIndex: 2,
        hints: [
          "Recall Hawaii's famous gentle-sloped hotspot volcano.",
          "Match it with a steep explosive stratovolcano on a destructive margin.",
        ],
        explanation:
          "Mauna Loa (Hawaii) is a classic broad shield volcano built by runny basaltic lava, while Mount Merapi (Indonesia) is a steep, explosive composite volcano on a destructive margin. The other pairs list two composite volcanoes together.",
      },
      {
        id: "volcanoes-living-with-risk-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "volcanic-hazards",
        question:
          "Which hazard from the list below is correctly classified as a **secondary** volcanic hazard?",
        options: [
          "Glowing volcanic bombs ejected from the crater",
          "A 650 °C pyroclastic flow racing down a slope",
          "Sulphur dioxide gas venting from a summit crack",
          "A muddy lahar triggered by rain three weeks later",
        ],
        answerIndex: 3,
        hints: [
          "Apply the direct-from-vent test: which event needs an outside trigger after the eruption?",
          "Bombs, pyroclastic flows, and gases all exit the volcano directly during eruption.",
        ],
        explanation:
          "A lahar triggered by rainfall weeks after ash has settled is a secondary hazard because water mobilises already-erupted material. Volcanic bombs (tephra), pyroclastic flows, and SO₂ gas are all primary hazards released directly from the volcano.",
      },
      {
        id: "volcanoes-living-with-risk-m1-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "shield-vs-composite",
        question:
          "A volcano has a silica content of 66%, a summit crater plugged by a hardened lava dome, and 31° flanks. Which hazard poses the greatest sudden lethal threat to valley towns?",
        options: [
          "Fast pyroclastic flows when the viscous dome collapses",
          "Gentle basaltic lava rivers oozing at walking pace",
          "Low-angle shield widening across coastal beaches",
          "Continuous non-explosive fountaining from long rifts",
        ],
        answerIndex: 0,
        hints: [
          "66% silica and 31° slopes identify this immediately as a viscous composite volcano.",
          "What happens when a pressurised lava dome on a steep stratovolcano shatters?",
        ],
        explanation:
          "High-silica (66%) viscous magma plugs the vent in a lava dome; when pressure shatters that dome, superheated pyroclastic flows race down valleys at 100+ km/h. Runny basaltic rivers and gentle rift fountaining occur on low-silica shield volcanoes.",
      },
      {
        id: "volcanoes-living-with-risk-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "volcanic-hazards",
        question:
          "Why can an explosive volcanic eruption like Mount Pinatubo (1991) temporarily lower average global temperatures by about 0.5 °C?",
        options: [
          "Cold underground lava absorbs warmth from nearby oceans",
          "Stratospheric SO₂ aerosols reflect incoming solar radiation",
          "Volcanic ash removes all carbon dioxide from the atmosphere",
          "Lahars freeze tropical rivers and chill global trade winds",
        ],
        answerIndex: 1,
        hints: [
          "Focus on what huge explosive plumes inject high into the stratosphere (above weather clouds).",
          "Tiny sulphur-rich droplets act like microscopic mirrors toward incoming sunlight.",
        ],
        explanation:
          "Major explosive eruptions inject sulphur dioxide into the stratosphere, forming tiny sulphate aerosols that spread globally and reflect incoming solar radiation back to space, cooling Earth for 1–2 years. Volcanoes actually emit CO₂ rather than removing it.",
      },
      {
        id: "volcanoes-living-with-risk-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shield-vs-composite",
        question:
          "A geologist measures a volcano's slope at 5° and confirms the rock is dark, fine-grained basalt with no ash layers. Where is this volcano most likely located?",
        options: [
          "Above a continental collision zone like the Himalayas",
          "Along a conservative transform fault like San Andreas",
          "On an oceanic hotspot or constructive spreading ridge",
          "Directly behind a deep destructive subduction trench",
        ],
        answerIndex: 2,
        hints: [
          "5° slope and pure basalt rock with no ash layers point directly to a shield volcano.",
          "Recall the two tectonic settings where shield volcanoes form.",
        ],
        explanation:
          "Pure basalt rock, no ash strata, and a 5° slope are diagnostic of a shield volcano, which forms at constructive margins (like Iceland) or mantle-plume hotspots (like Hawaii). Collision and conservative margins lack volcanic activity.",
      },
      {
        id: "volcanoes-living-with-risk-m1-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shield-vs-composite",
        question:
          "Why does increasing the silica (SiO₂) content of molten magma from ~50% to ~68% sharply raise its viscosity?",
        options: [
          "Extra silica freezes underground water into solid ice crystals",
          "Extra silica removes all dissolved gases from the magma chamber",
          "Extra silica heats basaltic magma above 2,000 °C near the vent",
          "Silica molecules link into long tangled chains that resist flow",
        ],
        answerIndex: 3,
        hints: [
          "Think about what silica (SiO₂) molecules physically do to each other inside molten rock.",
          "Picture trying to stir a pot of tangled spaghetti compared with plain water.",
        ],
        explanation:
          "Silica molecules bond into long, tangled chains inside molten rock, making magma resist flow (higher viscosity) and trapping gas bubbles. A common misconception is that higher silica makes magma hotter — in reality, silica-rich composite magma is cooler at ~800–950 °C than low-silica basalt at ~1,100–1,200 °C.",
      },
      {
        id: "volcanoes-living-with-risk-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shield-vs-composite",
        question:
          "How do typical magma temperatures compare between an effusive basaltic shield eruption and an explosive acidic composite eruption?",
        options: [
          "Shield basalt is hotter (~1,100–1,200 °C) than composite magma (~800–950 °C)",
          "Composite magma is hotter (~1,500 °C) than runny shield basalt (~600 °C)",
          "Both volcano types always erupt molten lava at exactly 1,000 °C",
          "Shield basalt erupts cooler (~500 °C) because it spreads over oceans",
        ],
        answerIndex: 0,
        hints: [
          "Higher temperature generally makes liquids runnier and lowers viscosity.",
          "Check the guide's temperature ranges for basaltic versus andesitic/acidic magma.",
        ],
        explanation:
          "Basaltic shield magma is hotter at ~1,100–1,200 °C and lower in silica, making it very runny, whereas acidic composite magma is cooler at ~800–950 °C and far more viscous. Many students fall into the trap of assuming violent explosions require hotter magma, when explosivity is actually driven by high viscosity trapping gas pressure.",
      },
      {
        id: "volcanoes-living-with-risk-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "volcanic-hazards",
        question:
          "Beyond collapsing roofs and stalling jet engines, why does fine volcanic ashfall threaten human health and basic supplies in downwind villages?",
        options: [
          "Soft wood-like soot floats away quickly without touching soil",
          "Melted basalt droplets burn straight through concrete reservoirs",
          "Jagged glass shards damage lungs and contaminate drinking water",
          "Cold ash turns open rivers into harmless mineral spring water",
        ],
        answerIndex: 2,
        hints: [
          "Recall what fine volcanic ash looks like under a microscope.",
          "Think about breathing sharp rock dust and collecting open rainwater during ashfall.",
        ],
        explanation:
          "Volcanic ash consists of microscopic jagged shards of pulverised rock and glass that severely irritate airways, damage lungs, and contaminate open drinking-water supplies. Students often mistake volcanic ash for soft, harmless wood-fire soot rather than abrasive crushed rock.",
      },
      {
        id: "volcanoes-living-with-risk-m1-q19",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "volcanic-hazards",
        question:
          "What damaging environmental problem occurs downwind when a volcano releases large volumes of sulphur dioxide (SO₂) into rain clouds?",
        options: [
          "Instant freezing of tropical river valleys into solid ice",
          "Formation of acid rain that harms crops, soils, and lakes",
          "Rapid building of gentle basaltic shield slopes downwind",
          "Complete neutralisation of all toxic fumes near the crater",
        ],
        answerIndex: 1,
        hints: [
          "Think about the chemical reaction when sulphur dioxide dissolves in atmospheric moisture.",
          "This primary volcanic gas has a sharp matchstick smell and lowers rainfall pH.",
        ],
        explanation:
          "Sulphur dioxide (SO₂) reacts with water vapour in the atmosphere to produce acid rain, damaging crops, soils, and freshwater ecosystems downwind. Do not confuse SO₂'s acid-rain impact with dense CO₂ pooling in valleys or with lava-flow landforms.",
      },
      {
        id: "volcanoes-living-with-risk-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "shield-vs-composite",
        question:
          "A student writes that volcanoes form along every tectonic plate margin on Earth. Which pair of plate margins disproves this claim?",
        options: [
          "Constructive spreading ridges and destructive subduction zones",
          "Oceanic mantle hotspots and Pacific Ring of Fire trenches",
          "Divergent mid-ocean ridges and convergent volcanic island arcs",
          "Conservative transform margins and continental collision margins",
        ],
        answerIndex: 3,
        hints: [
          "Volcanoes require magma to reach the surface via crust pulling apart or oceanic crust subducting.",
          "Recall the two plate boundary types that generate powerful earthquakes with NO volcanoes.",
        ],
        explanation:
          "Conservative margins (plates sliding sideways) and continental collision margins (crust crumpling upward into fold mountains) produce major earthquakes without melting crust into volcanoes. Writing that volcanoes happen at all plate boundaries is a classic exam mistake; volcanoes form at constructive margins, destructive subduction margins, and hotspots.",
      },
    ],
  },
  {
    id: "volcanoes-living-with-risk-m2",
    title: "MCQ Paper 2: Living with Risk & Monitoring",
    questions: [
      {
        id: "volcanoes-living-with-risk-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "why-live-near-volcanoes",
        question:
          "Why do farmers on the lower slopes of Mount Merapi (Java) and Mount Etna (Sicily) achieve exceptionally high crop yields?",
        options: [
          "Weathered volcanic ash enriches soils with plant minerals",
          "Hot lava warms plant roots directly throughout winter",
          "Sulphur dioxide gas acts as an instant organic fertiliser",
          "Volcanic cones block all rainfall and stop soil erosion",
        ],
        answerIndex: 0,
        hints: [
          "Think about what happens to volcanic ash after years of rain and weathering.",
          "Which nutrients (such as potassium and phosphorus) are released into volcanic soils?",
        ],
        explanation:
          "Over time, weathering breaks down volcanic ash and basalt into dark, fertile soils rich in potassium, phosphorus, and magnesium, supporting high yields (and up to three rice harvests a year in tropical Java). Fresh hot lava destroys crops, and SO₂ creates damaging acid rain rather than fertiliser.",
      },
      {
        id: "volcanoes-living-with-risk-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "why-live-near-volcanoes",
        question:
          "How does Iceland turn its location on a constructive volcanic margin into a major economic advantage?",
        options: [
          "Exporting solidified lava blocks to pave foreign highways",
          "Using underground volcanic heat for geothermal power and heating",
          "Mining diamond pipes formed inside shallow coastal trenches",
          "Growing tropical rice paddies on high snowy glacier peaks",
        ],
        answerIndex: 1,
        hints: [
          "Around 85–90% of Icelandic homes stay warm through sub-zero winters thanks to volcanic energy.",
          "What is the name for electricity and heating derived from Earth's underground heat?",
        ],
        explanation:
          "Iceland harnesses underground volcanic heat to boil groundwater into steam for geothermal electricity (~25–30% of power) and district heating (~85–90% of homes), lowering energy bills dramatically. Iceland sits on a spreading ridge, not a diamond-bearing trench or rice climate.",
      },
      {
        id: "volcanoes-living-with-risk-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "why-live-near-volcanoes",
        question:
          "Which statement represents a **social or constraint** reason — rather than an economic pull factor — explaining why people remain near active volcanoes?",
        options: [
          "Hotels and tour guides earn high seasonal visitor wages",
          "Geothermal stations supply low-cost electricity to factories",
          "Poverty and ancestral family ties prevent families relocating",
          "Sulphur miners earn higher daily pay than nearby labourers",
        ],
        answerIndex: 2,
        hints: [
          "Distinguish opportunities that attract wealth from barriers or attachments that keep residents in place.",
          "Tourism, geothermal power, and mining are all economic opportunities.",
        ],
        explanation:
          "Poverty (inability to afford land elsewhere) and strong ancestral/family attachments are social and constraint factors explaining why people stay despite danger. Tourism jobs, geothermal power, and mining wages are all economic pull factors.",
      },
      {
        id: "volcanoes-living-with-risk-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "why-live-near-volcanoes",
        question:
          "What valuable industrial mineral do workers extract from volcanic vents at Kawah Ijen in East Java, Indonesia?",
        options: [
          "Crude petroleum oil",
          "Anthracite black coal",
          "Bauxite aluminium ore",
          "Solidified yellow sulphur",
        ],
        answerIndex: 3,
        hints: [
          "Think of the pungent yellow deposits condensed from volcanic fumarole gases.",
          "It is used in matches, fertilisers, rubber vulcanisation, and sugar refining.",
        ],
        explanation:
          "At Kawah Ijen, hydrothermal gases condense through pipes into bright yellow solid sulphur, which miners carry out for chemical and agricultural industries. Oil and coal are fossil fuels from sedimentary basins, not active volcanic craters.",
      },
      {
        id: "volcanoes-living-with-risk-m2-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "predict-prepare-volcanoes",
        question:
          "What physical warning sign does a **tiltmeter** mounted on a volcano's flank detect before an eruption?",
        options: [
          "Tiny changes in slope angle as rising magma inflates the ground",
          "Sudden spikes in sulphur dioxide levels inside crater steam",
          "Rapid increases in rainwater pooling inside distant valleys",
          "Exact dates when tectonic plates will reverse direction",
        ],
        answerIndex: 0,
        hints: [
          "Think of a tiltmeter as an ultra-sensitive carpenter's spirit level bolted to the mountainside.",
          "What happens to the surface angle of a volcano when a magma chamber swells underneath?",
        ],
        explanation:
          "A tiltmeter detects microscopic changes in slope angle as magma pools and inflates the volcano's flank (ground bulging). SO₂ spikes are measured by gas spectrometers, and tectonic plates do not reverse direction before eruptions.",
      },
      {
        id: "volcanoes-living-with-risk-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "predict-prepare-volcanoes",
        question:
          "Why do seismometers installed around a dormant volcano record swarms of **harmonic tremors** days before an eruption?",
        options: [
          "Heavy windstorms shake summit weather stations continuously",
          "Rising pressurised magma cracks and vibrates surrounding rock",
          "Cooling surface lava contracts loudly during cold nights",
          "Ocean tides pull magma sideways across coastal beaches",
        ],
        answerIndex: 1,
        hints: [
          "Magma must force open fractures to climb kilometres up through solid crust.",
          "What seismic signal does rhythmic underground rock fracturing produce?",
        ],
        explanation:
          "Harmonic tremors are continuous rhythmic vibrations caused by pressurised magma forcing its way upward and fracturing solid rock beneath the volcano. Neither windstorms nor ocean tides produce deep rhythmic magma-movement tremors.",
      },
      {
        id: "volcanoes-living-with-risk-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "predict-prepare-volcanoes",
        question:
          "Why does a sharp rise in **sulphur dioxide (SO₂)** emissions at a volcano's crater alert scientists to possible eruption?",
        options: [
          "SO₂ forms only when rainwater washes old ash off slopes",
          "Cooling extinct chambers release more gas as they freeze",
          "Rising magma loses pressure, letting trapped gases escape fast",
          "Wind blowing across glaciers creates fresh volcanic gases",
        ],
        answerIndex: 2,
        hints: [
          "Compare magma rising toward the surface with opening a shaken bottle of fizzy soda.",
          "What happens to dissolved gases in magma when overlying rock pressure drops?",
        ],
        explanation:
          "Just like opening a pressurised fizzy bottle, as magma climbs closer to the crater, lower confining pressure lets dissolved gases — especially SO₂ — bubble out rapidly through vents. Rainwater and glaciers do not generate rising magmatic SO₂ spikes.",
      },
      {
        id: "volcanoes-living-with-risk-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "predict-prepare-volcanoes",
        question:
          "Why can scientists usually give days of warning before a major volcanic eruption, whereas major earthquakes still strike without short-term warning?",
        options: [
          "Volcanoes erupt strictly on fixed 50-year calendar cycles",
          "Earthquakes occur only underwater where no sensors can work",
          "Satellites can physically see magma burning inside Earth's core",
          "Rising magma creates clear multi-day physical signs before breaking out",
        ],
        answerIndex: 3,
        hints: [
          "Think about the physical process leading up to an eruption versus a sudden fault slip.",
          "Can instruments detect magma moving upward over days in ways they cannot detect a silent fault snap?",
        ],
        explanation:
          "Before an eruption, rising magma produces days or weeks of measurable precursors — tremors, flank bulging, SO₂ spikes, and rising heat. Tectonic faults lock silently deep underground and snap abruptly without reliable short-term precursors.",
      },
      {
        id: "volcanoes-living-with-risk-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "predict-prepare-volcanoes",
        question:
          "What is the primary purpose of concrete **sabo dams** built across steep river valleys below active volcanoes in Japan and Indonesia?",
        options: [
          "Trapping boulders and slowing destructive lahars before towns",
          "Stopping 700 °C pyroclastic flows from crossing mountain ridges",
          "Blocking airborne tephra plumes from entering flight corridors",
          "Cooling underground magma chambers before eruptions begin",
        ],
        answerIndex: 0,
        hints: [
          "Notice *where* sabo dams are built: across steep river valleys leading away from the cone.",
          "Which heavy water-and-ash hazard follows river channels downhill?",
        ],
        explanation:
          "Sabo (check) dams sit across volcanic river channels to trap boulders and reduce the speed and volume of lahars before they reach valley settlements. They cannot stop superheated pyroclastic flows, airborne ash plumes, or underground magma.",
      },
      {
        id: "volcanoes-living-with-risk-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "predict-prepare-volcanoes",
        question:
          "Why do volcano observatories combine seismometers, tiltmeters, gas spectrometers, and thermal cameras rather than relying on just one sensor?",
        options: [
          "Each instrument works for only two hours per week before reset",
          "Cross-checking multiple signals reduces costly false evacuations",
          "International aviation law bans using seismometers on islands",
          "Tiltmeters operate only on shield volcanoes, never on cones",
        ],
        answerIndex: 1,
        hints: [
          "Think about what happens to public trust if authorities evacuate 100,000 people over a false alarm.",
          "Could a single sensor be triggered by non-eruptive events like heavy rain or stalled magma?",
        ],
        explanation:
          "No single signal guarantees an eruption — for example, rainstorms can shake seismometers or magma can stall underground. Combining four independent measurements confirms active magma ascent and prevents damaging 'cry wolf' false alarms.",
      },
      {
        id: "volcanoes-living-with-risk-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "why-live-near-volcanoes",
        question:
          "Why might a long 120-year dormant gap at a composite volcano actually **increase** the number of people living in danger?",
        options: [
          "Dormant cones automatically lose all toxic volcanic gases forever",
          "Long quiet intervals permanently convert composite cones into shields",
          "Residents underestimate risk and expand towns onto hazard valleys",
          "Observatories remove all emergency shelters after ten quiet years",
        ],
        answerIndex: 2,
        hints: [
          "Think about risk perception across three or four human generations with no eruption in living memory.",
          "How does perceived safety affect where families and developers choose to build?",
        ],
        explanation:
          "When generations pass without an eruption, people perceive the volcano as extinct or harmless, encouraging dense settlement along fertile valleys — even though long dormancy on composite volcanoes often precedes violent explosive blasts.",
      },
      {
        id: "volcanoes-living-with-risk-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "predict-prepare-volcanoes",
        question:
          "Which roof design feature helps buildings in ash-prone cities withstand heavy volcanic tephra fallout?",
        options: [
          "Wide flat timber roofs that collect ash for garden soil",
          "Thin glass skylights covering most of the upper ceiling",
          "Hollow bamboo eaves designed to trap wet rainwater pools",
          "Steeply pitched reinforced roofs so heavy ash slides off",
        ],
        answerIndex: 3,
        hints: [
          "Think about how alpine mountain chalets prevent heavy winter snow from collapsing their roofs.",
          "Heavy wet volcanic ash acts similarly to wet concrete piling up on flat surfaces.",
        ],
        explanation:
          "Steeply pitched, reinforced roofs allow heavy volcanic ash to slide off instead of accumulating to collapse weight. Flat timber roofs and glass skylights trap ash load and fail rapidly once rain wets the deposit.",
      },
      {
        id: "volcanoes-living-with-risk-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "predict-prepare-volcanoes",
        question:
          "During the 2010 Mount Merapi eruption, why did emergency planners start setting up livestock shelters alongside human evacuation camps?",
        options: [
          "To stop farmers sneaking back into danger zones to feed cattle",
          "Because cattle can predict eruptions earlier than seismometers",
          "To sell milk internationally to pay for concrete sabo dams",
          "Because volcanic ash harms cows but has zero effect on humans",
        ],
        answerIndex: 0,
        hints: [
          "For a Javanese smallholder farmer, one or two dairy cows represent their entire life savings.",
          "What risky decision did farmers make when evacuated without their animals?",
        ],
        explanation:
          "Smallholder farmers' livelihoods depended on their cattle, so many risked their lives crossing roadblocks back into the pyroclastic exclusion zone to tend animals. Evacuating livestock too solved a critical human-behaviour gap in disaster planning.",
      },
      {
        id: "volcanoes-living-with-risk-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "why-live-near-volcanoes",
        question:
          "Why does a wealthy tourist resort owner near Mount Etna face lower personal vulnerability than a subsistence farmer near Mount Merapi, even if both live 12 km from the crater?",
        options: [
          "Mount Etna never erupts lava or ash near human settlements",
          "Insurance, savings, and transport make evacuation and recovery easier",
          "Subsistence farms sit on steeper slopes than every Italian town",
          "Volcanic soil on Mount Merapi yields no saleable food crops",
        ],
        answerIndex: 1,
        hints: [
          "Compare HIC financial resilience (insurance, vehicles, state aid) with LIC/NEE livelihood vulnerability.",
          "Who loses their entire income source if one harvest or house is buried?",
        ],
        explanation:
          "Wealth, property insurance, private vehicles, and strong state emergency infrastructure in an HIC reduce vulnerability and speed up recovery. A subsistence farmer with no insurance risks losing both shelter and their sole source of food and income.",
      },
      {
        id: "volcanoes-living-with-risk-m2-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "predict-prepare-volcanoes",
        question:
          "What is the key difference between a **hazard map** and a temporary **exclusion zone** in volcanic risk management?",
        options: [
          "Hazard maps show global flights while exclusion zones list hotels",
          "Exclusion zones last permanently while hazard maps change hourly",
          "Hazard maps guide long-term zoning; exclusion zones enforce evacuation",
          "Hazard maps track wind speed while exclusion zones cool down lava",
        ],
        answerIndex: 2,
        hints: [
          "Think about long-term planning before unrest versus urgent emergency restrictions during unrest.",
          "Where are buildings banned permanently, versus where are people ordered to leave right now?",
        ],
        explanation:
          "Hazard maps chart long-term risk pathways (past pyroclastic and lahar valleys) to guide land-use planning before crises, whereas exclusion zones are legally enforced perimeters cleared of residents when monitoring signals an imminent eruption.",
      },
      {
        id: "volcanoes-living-with-risk-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "why-live-near-volcanoes",
        question:
          "How does the geographical concept of **risk perception** help explain why rational families continue living near active volcanoes?",
        options: [
          "Residents believe every volcano erupts safely on fixed annual dates",
          "People always value rare distant dangers above daily family income",
          "Communities assume volcanic soils stop all seismic shaking nearby",
          "Humans weigh certain daily rewards more heavily than rare disasters",
        ],
        answerIndex: 3,
        hints: [
          "Compare a guaranteed harvest or tourism wage today against an eruption that may strike once every 100 years.",
          "People living near volcanoes usually know the danger exists, yet still weigh benefits differently.",
        ],
        explanation:
          "Risk perception shows that people naturally weigh certain, immediate everyday benefits (such as today's harvest, tourism income, or low heating bills) much more heavily than a low-probability disaster occurring once every 50–200 years. A common student trap is assuming residents stay simply because they are ignorant of the danger.",
      },
      {
        id: "volcanoes-living-with-risk-m2-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "why-live-near-volcanoes",
        question:
          "Aside from yellow sulphur at Kawah Ijen, which set of valuable resources is concentrated by volcanic hydrothermal fluids and igneous rock?",
        options: [
          "Crude oil, natural gas, and layered limestone chalk",
          "Copper, gold, silver, and pumice or basalt for building",
          "Anthracite coal seams, peat moss, and soft river clay",
          "Marine salt flats, chalk cliffs, and coastal sand dunes",
        ],
        answerIndex: 1,
        hints: [
          "Rising superheated volcanic fluids deposit metallic ores in rock veins.",
          "Hardened igneous rocks are also quarried locally for roads and construction.",
        ],
        explanation:
          "Volcanic hydrothermal fluids concentrate valuable metallic ores such as copper, gold, and silver, while cooled volcanic rocks like pumice and basalt supply construction materials. Students often confuse volcanic minerals with fossil fuels like coal, crude oil, and natural gas, which form in sedimentary basins rather than active volcanic vents.",
      },
      {
        id: "volcanoes-living-with-risk-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "predict-prepare-volcanoes",
        question:
          "Why do volcano observatories use a four-tier alert scale (Normal → Advisory → Watch → Warning/Evacuate) instead of a single sudden alarm?",
        options: [
          "Staged warnings let authorities and residents prepare before crisis peaks",
          "Four-tier scales prevent rising magma from breaking the crater plug",
          "Each alert colour controls how fast seismometers spin underground",
          "International rules prohibit evacuating any town within 48 hours",
        ],
        answerIndex: 0,
        hints: [
          "Think about moving 350,000 people, opening shelters, and packing ash masks safely.",
          "Does a gradual ramp-up of readiness work better than total silence followed by instant panic?",
        ],
        explanation:
          "A clear four-tier alert scale escalates public readiness step by step as monitoring signals intensify, giving emergency teams time to open shelters, position buses, and rehearse evacuation routes before an eruption hits. Alert systems improve human response rather than physically altering magma behaviour.",
      },
      {
        id: "volcanoes-living-with-risk-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "predict-prepare-volcanoes",
        question:
          "When groundwater sensors monitor a summit crater lake, which two changes warn scientists that shallow magma is heating the vent below?",
        options: [
          "Lake water freezes solid and becomes completely neutral in pH",
          "Lake depth doubles overnight while crater temperatures fall sharply",
          "Water turns into pure basaltic rock with zero dissolved minerals",
          "Lake water grows significantly warmer and chemically more acidic",
        ],
        answerIndex: 3,
        hints: [
          "Think about hot magma rising beneath a lake while venting sulphur dioxide (SO₂) gas upward.",
          "What happens to both water temperature and acidity when volcanic heat and sulphur gases enter a lake?",
        ],
        explanation:
          "Rising magma heats rocks beneath summit lakes and vents acidic volcanic gases like SO₂ through the lake floor, making crater lakes noticeably warmer and more acidic. Falling crater temperatures would signal cooling quiet conditions rather than approaching magma.",
      },
      {
        id: "volcanoes-living-with-risk-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "predict-prepare-volcanoes",
        question:
          "A city council uses geological hazard maps to ban permanent housing inside two historic lahar river valleys. Which part of the **3 Ps** framework is this?",
        options: [
          "Predict — measuring real-time earthquakes and sulphur spikes",
          "Prepare — running annual evacuation drills and stocking shelters",
          "Protect — reducing exposure through engineering and land-use zoning",
          "Prevent — cooling the underground magma chamber with seawater",
        ],
        answerIndex: 2,
        hints: [
          "Recall the 3 Ps: Predict (monitor), Protect (engineering & land-use zoning), and Prepare (drills & response).",
          "Long-term building rules that keep houses out of danger zones belong to which specific P?",
        ],
        explanation:
          "Land-use zoning — banning permanent homes in mapped pyroclastic or lahar channels — falls under **Protect** alongside physical engineering like sabo dams and steep roofs. A frequent student mix-up is labelling zoning as Predict (which covers monitoring sensors) or thinking volcanoes can be prevented from erupting altogether.",
      },
    ],
  },
  {
    id: "volcanoes-living-with-risk-m3",
    title: "MCQ Paper 3: Case Studies, Data & Application",
    questions: [
      {
        id: "volcanoes-living-with-risk-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "volcanic-hazards",
        question:
          "A pyroclastic flow races 15 km down a valley from a stratovolcano at an average speed of 180 km/h. How long does it take to reach a town at the valley mouth?",
        options: [
          "2 minutes",
          "5 minutes",
          "12 minutes",
          "15 minutes",
        ],
        answerIndex: 1,
        hints: [
          "Use time = distance ÷ speed to find the time in hours first.",
          "Convert 15/180 hours into minutes by multiplying by 60.",
        ],
        explanation:
          "Time = 15 ÷ 180 = 1/12 hour, and (1/12) × 60 = 5 minutes. Dividing 180 by 15 gives 12 (the inverted formula speed ÷ distance), a classic calculation trap.",
      },
      {
        id: "volcanoes-living-with-risk-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "predict-prepare-volcanoes",
        question:
          "An observatory logs volcanic SO₂ emissions rising from 400 tonnes/day to 1,800 tonnes/day in 72 hours. What is the percentage increase in SO₂ emissions?",
        options: [
          "250%",
          "300%",
          "350%",
          "450%",
        ],
        answerIndex: 2,
        hints: [
          "First calculate the absolute increase: 1,800 − 400.",
          "Divide the increase by the original value (400), then multiply by 100.",
        ],
        explanation:
          "Increase = 1,800 − 400 = 1,400 tonnes/day. Percentage increase = (1,400 ÷ 400) × 100 = 350%. Computing 1,800 ÷ 400 × 100 = 450% forgets to subtract the original 100% baseline.",
      },
      {
        id: "volcanoes-living-with-risk-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "why-live-near-volcanoes",
        question:
          "A geothermal power plant in Iceland generates 180 MW of electricity, supplying 60% of a town's total 300 MW demand. Which environmental benefit makes geothermal superior to coal?",
        options: [
          "Geothermal stations operate only during sunny summer afternoons",
          "Geothermal turbines release large clouds of volcanic ash locally",
          "Geothermal plants require shipping coal tankers across oceans",
          "Geothermal power provides constant low-carbon renewable energy",
        ],
        answerIndex: 3,
        hints: [
          "Unlike solar or wind, underground volcanic heat flows 24 hours a day, 365 days a year.",
          "Compare the greenhouse gas emissions of volcanic steam turbines with burning coal.",
        ],
        explanation:
          "Geothermal energy runs continuously day and night (reliable baseload) with very low greenhouse gas emissions compared with coal. It does not depend on sunlight, emit volcanic ash, or require imported fossil fuels.",
      },
      {
        id: "volcanoes-living-with-risk-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shield-vs-composite",
        question:
          "Which observation from a geological core drilled into a volcano's flank proves it is a **composite** volcano rather than a **shield** volcano?",
        options: [
          "Thick beds of compacted ash alternating with viscous andesite",
          "Continuous stacked sheets of thin, dark basaltic lava flows",
          "Fossilised sea shells resting on a gentle 4° ocean slope",
          "Solid granite basement rock with zero volcanic layers above",
        ],
        answerIndex: 0,
        hints: [
          "Think about the internal structure shown in cross-sections of shield vs composite cones.",
          "Which rock sequence reflects alternating explosive ash blasts and sticky lava eruptions?",
        ],
        explanation:
          "Alternating layers of volcanic ash and viscous andesite lava are the defining internal structure of a composite stratovolcano. Pure stacked sheets of thin basaltic lava form shield volcanoes.",
      },
      {
        id: "volcanoes-living-with-risk-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "volcanic-hazards",
        question:
          "Why did the 1985 eruption of Nevado del Ruiz in Colombia kill roughly 23,000 people in the town of Armero, 45 km away from the volcano?",
        options: [
          "A slow basaltic lava flow buried the town within two minutes",
          "Melted summit glacier ice mixed with ash to trigger huge lahars",
          "A direct volcanic bomb shattered every building in the valley",
          "Submarine subduction waves flooded the inland mountain town",
        ],
        answerIndex: 1,
        hints: [
          "Notice the town was 45 km away along a river valley, and the summit was snow- and glacier-capped.",
          "What happens when a hot eruption rapidly melts an icy mountain cap covered in ash?",
        ],
        explanation:
          "Heat from the eruption rapidly melted Nevado del Ruiz's summit ice cap, mixing meltwater with volcanic ash to send colossal lahars racing 45 km down river canyons into Armero at night. Neither slow lava nor direct crater bombs can travel 45 km.",
      },
      {
        id: "volcanoes-living-with-risk-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "predict-prepare-volcanoes",
        question:
          "Which combination of monitoring trends gives the strongest evidence that magma is rapidly rising toward a volcano's crater?",
        options: [
          "Falling tremors, flat tiltmeter readings, and dropping SO₂ levels",
          "Steady cool crater lakes, zero quakes, and gentle coastal winds",
          "Rising harmonic tremors, outward flank bulge, and spiking SO₂",
          "Shrinking volcano height, frozen fumaroles, and low humidity",
        ],
        answerIndex: 2,
        hints: [
          "Recall the S-T-G-T warning signs of rising magma.",
          "All independent indicators should intensify together as magma climbs.",
        ],
        explanation:
          "Increasing harmonic tremors (rock cracking), outward ground bulging (magma chamber inflation), and spiking SO₂ emissions (depressurising magma) together form the classic pre-eruption signature. Falling or flat trends point to quiet or stalling magma.",
      },
      {
        id: "volcanoes-living-with-risk-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "why-live-near-volcanoes",
        question:
          "Why is fertile soil NOT immediately available the day after a volcanic lava flow cools across a farm?",
        options: [
          "Cooled volcanic rock permanently blocks all rain from soaking in",
          "Volcanic basalt contains zero potassium or phosphorus minerals",
          "Farmers are banned forever from growing crops on igneous rock",
          "Solid rock needs years of weathering to break into mineral soil",
        ],
        answerIndex: 3,
        hints: [
          "Picture walking on a brand-new black cooled lava field in Hawaii or Iceland.",
          "What natural process must break rock and ash down before plant roots can absorb minerals?",
        ],
        explanation:
          "Fresh solidified lava and raw ash are initially barren rock; rain, temperature changes, and biological weathering over years to decades break them down to release rich potassium and phosphorus into fertile soil.",
      },
      {
        id: "volcanoes-living-with-risk-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "predict-prepare-volcanoes",
        question:
          "A coastal town near a shield volcano (like Heimaey in Iceland, 1973) faces an advancing 2 km/h basaltic lava flow threatening its vital fishing harbour. Which protection measure can realistically help?",
        options: [
          "Spraying seawater and building earthen diversion walls",
          "Installing steep pitched roofs to bounce molten lava away",
          "Distributing paper dust masks so residents can stay indoors",
          "Waiting for heavy rainfall to turn lava into harmless soil",
        ],
        answerIndex: 0,
        hints: [
          "Remember this is slow-moving basaltic lava on a shield/fissure volcano — NOT a fast pyroclastic flow.",
          "How did Icelanders famously slow and steer the 1973 Heimaey lava flow away from their harbour?",
        ],
        explanation:
          "Slow-moving basaltic lava can sometimes be cooled at its front edge with huge volumes of pumped seawater (solidifying a natural dam) and steered away from key ports by earthen barriers — as achieved at Heimaey in 1973. Roof pitch and dust masks address ashfall, not lava.",
      },
      {
        id: "volcanoes-living-with-risk-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "volcanic-hazards",
        question:
          "Why are people sheltering in low-lying basements near an active volcano warned about **carbon dioxide (CO₂)** emissions?",
        options: [
          "CO₂ rises rapidly to the stratosphere and blocks radio waves",
          "Dense invisible CO₂ pools in low hollows and causes suffocation",
          "CO₂ glows bright orange and ignites wooden basement floors",
          "CO₂ freezes instantly into solid ice blocks inside doorways",
        ],
        answerIndex: 1,
        hints: [
          "Compare the density of CO₂ gas with normal air.",
          "Think about Lake Nyos (Cameroon, 1986), where volcanic CO₂ flowed invisibly down valleys.",
        ],
        explanation:
          "Carbon dioxide is denser than air, colourless, and odourless; when emitted by volcanoes it can sink into valleys and basements, displacing oxygen and suffocating people and livestock silently. It does not burn or freeze into ice indoors.",
      },
      {
        id: "volcanoes-living-with-risk-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "why-live-near-volcanoes",
        question:
          "In a survey of 250 households living within 10 km of Mount Merapi, 115 gave fertile farmland as their main reason for staying. What percentage of surveyed households gave this reason?",
        options: [
          "38%",
          "42%",
          "46%",
          "54%",
        ],
        answerIndex: 2,
        hints: [
          "Calculate (115 ÷ 250) × 100.",
          "Notice that dividing by 250 and multiplying by 100 is the same as multiplying 115 by 0.4.",
        ],
        explanation:
          "(115 ÷ 250) × 100 = 0.46 × 100 = 46%. Multiplying by 0.4 gives 115 × 0.4 = 46%, while 54% represents the remaining 135 households giving other reasons.",
      },
      {
        id: "volcanoes-living-with-risk-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "shield-vs-composite",
        question:
          "How does water carried down inside a subducting oceanic plate help trigger explosive composite volcanoes on the overriding plate?",
        options: [
          "Water freezes the mantle completely and halts magma movement",
          "Water washes away silica minerals to create runny basalt",
          "Water pushes continental crust sideways to form transform faults",
          "Water lowers mantle melting points and adds explosive steam",
        ],
        answerIndex: 3,
        hints: [
          "Subducting ocean crust is soaked with seawater and wet ocean sediment.",
          "What does water do both to rock melting temperature and to gas pressure inside sticky magma?",
        ],
        explanation:
          "Water squeezed out of the subducting oceanic slab lowers the melting point of overlying mantle rock (flux melting) and dissolves into silica-rich magma as superheated steam, fuelling violent explosive composite eruptions.",
      },
      {
        id: "volcanoes-living-with-risk-m3-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "predict-prepare-volcanoes",
        question:
          "Why is radar satellite monitoring (**InSAR**) especially valuable for monitoring remote active volcanoes in LICs and NEEs?",
        options: [
          "It detects ground swelling across wide areas through cloud cover",
          "It cools crater lava directly using focused orbital microwaves",
          "It replaces the need for local evacuation routes and shelters",
          "It prevents volcanic gases from forming acid rain downwind",
        ],
        answerIndex: 0,
        hints: [
          "Many volcanoes in Indonesia, Africa, and South America lack dense ground tiltmeter networks and are often shrouded in cloud.",
          "What physical surface change can satellite radar track even at night or through cloud?",
        ],
        explanation:
          "Satellite radar (InSAR) tracks millimetre-to-centimetre ground deformation across entire volcanic chains day and night, even through dense tropical cloud, helping scientists spot inflation where ground tiltmeters are scarce. It monitors risk rather than replacing local evacuation.",
      },
      {
        id: "volcanoes-living-with-risk-m3-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "volcanic-hazards",
        question:
          "Why can lahar risk around Mount Pinatubo or Mount Merapi remain severe for **years** after the main eruption ends?",
        options: [
          "Lava tubes keep erupting silently beneath city streets forever",
          "Thick loose ash blankets stay on steep slopes until monsoon rain hits",
          "Underground earthquakes turn dry riverbeds into molten magma",
          "Tephra clouds remain frozen in the sky for five full years",
        ],
        answerIndex: 1,
        hints: [
          "Think about how much loose ash sits unconsolidated on mountain slopes after a big explosive eruption.",
          "What happens every single rainy season until plants re-root and stabilise the slopes?",
        ],
        explanation:
          "Huge explosive eruptions drape millions of tonnes of loose, unstable ash across steep flanks; every monsoon downpour or typhoon for years afterwards can wash fresh ash into river channels as deadly secondary lahars until vegetation stabilises the slopes.",
      },
      {
        id: "volcanoes-living-with-risk-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "predict-prepare-volcanoes",
        question:
          "In 1991, scientists at Mount Pinatubo issued timely evacuation warnings that saved an estimated 20,000 lives, yet roughly 850 people still died. What caused most of those remaining deaths?",
        options: [
          "Slow basaltic lava flows overtaking motorists on coastal highways",
          "Total failure of seismometers to detect any pre-eruption quakes",
          "Wet ash collapsing roofs during a typhoon and post-eruption lahars",
          "Tsunamis generated by Mount Pinatubo's inland mountain crater",
        ],
        answerIndex: 2,
        hints: [
          "By tragic coincidence, Typhoon Yunya struck the Philippines on the exact day of Pinatubo's climax eruption.",
          "What happens when typhoon rain saturates a thick blanket of falling volcanic ash?",
        ],
        explanation:
          "Typhoon Yunya drenched Pinatubo's falling ash in torrential rain, causing widespread wet-ash roof collapses and massive lahars — showing how secondary hazards can still kill hundreds even after an accurate primary evacuation.",
      },
      {
        id: "volcanoes-living-with-risk-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "why-live-near-volcanoes",
        question:
          "A town beside an active volcano invests heavily in eco-tourism trails, crater museums, and hot-spring spas. What geographical risk must planners balance alongside this economic success?",
        options: [
          "Hot springs cool down the magma chamber and trigger earthquakes",
          "Tourists remove fertile volcanic ash faster than farmers can plant",
          "Eco-tourism bans scientists from installing local tiltmeters",
          "Higher visitor density increases exposure if sudden unrest occurs",
        ],
        answerIndex: 3,
        hints: [
          "Think about what happens to the number of vulnerable people — many unfamiliar with local language and escape routes — inside a hazard zone.",
          "Consider both the benefit (jobs/income) and the hazard exposure trade-off.",
        ],
        explanation:
          "Volcano tourism brings strong income and jobs, yet concentrates thousands of visitors (often unfamiliar with local evacuation routes or warning sirens) near craters, requiring strict access controls and clear tourist alert protocols.",
      },
      {
        id: "volcanoes-living-with-risk-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "shield-vs-composite",
        question:
          "Mauna Loa in Hawaii rises over 9 km from the Pacific seafloor — taller than Mount Everest from base to peak — yet appears remarkably gentle from the coast. Why?",
        options: [
          "Runny basalt spreads over a vast base, keeping slopes at 2°–10°",
          "Explosive ash blasts repeatedly slice off Mauna Loa's summit cone",
          "Ocean waves erode sticky andesite into flat underwater cliffs",
          "Tectonic subduction flattens the hotspot beneath Hawaiian trenches",
        ],
        answerIndex: 0,
        hints: [
          "Think about total vertical height versus horizontal base width on a shield volcano.",
          "How far does low-viscosity basaltic lava flow before solidifying?",
        ],
        explanation:
          "Because Mauna Loa erupts hot, low-viscosity basaltic lava that travels tens of kilometres before cooling, its 9 km vertical rise is spread across an enormous base width, creating gentle 2°–10° slopes. Students often assume tall volcanoes must always be steep composite cones, forgetting that broad shield volcanoes can be the largest mountains on Earth.",
      },
      {
        id: "volcanoes-living-with-risk-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "volcanic-hazards",
        question:
          "A flat warehouse roof near a stratovolcano measures 12 m by 15 m. If rain-soaked volcanic ash weighs 200 kg per m², what total mass of wet ash loads the roof?",
        options: [
          "3,600 kg",
          "5,400 kg",
          "36,000 kg",
          "54,000 kg",
        ],
        answerIndex: 2,
        hints: [
          "First find the roof's surface area in square metres: 12 m × 15 m.",
          "Multiply the total area (180 m²) by the wet-ash load of 200 kg/m².",
        ],
        explanation:
          "Roof area = 12 × 15 = 180 m², and total load = 180 × 200 = 36,000 kg (36 tonnes — enough to buckle flat roofs suddenly). Getting 3,600 kg drops a place-value zero during multiplication, while 5,400 kg mistakenly adds the roof sides (27) before multiplying by 200.",
      },
      {
        id: "volcanoes-living-with-risk-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "why-live-near-volcanoes",
        question:
          "Which pair of figures accurately describes geothermal energy's share of Iceland's **electricity generation** versus its **home heating**?",
        options: [
          "About 85–90% of electricity and about 25–30% of home heating",
          "About 25–30% of electricity and about 85–90% of home heating",
          "About 5–10% of electricity and about 15–20% of home heating",
          "About 95–100% of electricity and about 50–55% of home heating",
        ],
        answerIndex: 1,
        hints: [
          "Iceland relies heavily on hydroelectric power for most of its electricity grid.",
          "By contrast, almost every Icelandic home uses piped geothermal hot water through winter.",
        ],
        explanation:
          "Iceland generates roughly 25–30% of its electricity (hydroelectric supplies most of the remainder) and heats around 85–90% of its homes using geothermal energy. A frequent student slip is swapping those two percentages and claiming geothermal generates 90% of Iceland's electricity.",
      },
      {
        id: "volcanoes-living-with-risk-m3-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "volcanic-hazards",
        question:
          "Although Mount Vesuvius (AD 79) and Mount Merapi (2010) erupted nearly two millennia apart, both killed people through which shared **primary** hazard?",
        options: [
          "Superheated pyroclastic flows racing downslope over settlements",
          "Slow-moving basaltic lava rivers creeping from coastal fissures",
          "Melted summit glacier lahars sweeping 45 km down river canyons",
          "Six-day international airline closures grounding commercial jets",
        ],
        answerIndex: 0,
        hints: [
          "Both Mount Vesuvius (Pompeii) and Mount Merapi (Java) are explosive composite volcanoes.",
          "Identify the fast, direct-from-vent avalanche of gas, ash, and rock up to 700 °C.",
        ],
        explanation:
          "Both Pompeii (AD 79) and Mount Merapi (2010) suffered devastating primary pyroclastic flows — superheated clouds of gas, ash, and rock reaching 300–700 °C and moving at 100+ km/h. Glacier-melt lahars (such as Armero 1985) and airline shutdowns (Eyjafjallajökull 2010) are secondary hazards, while basaltic lava rivers occur mainly on shield volcanoes.",
      },
      {
        id: "volcanoes-living-with-risk-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "predict-prepare-volcanoes",
        question:
          "A contractor proposes building a 6-metre concrete wall 4 km from a steep composite volcano to block all future pyroclastic flows. Why would volcanologists reject it?",
        options: [
          "Concrete walls always trap sulphur dioxide gas inside basements",
          "Volcanic basalt melts solid reinforced concrete within two seconds",
          "Building diversion walls makes seismometers stop detecting quakes",
          "Fast, buoyant pyroclastic flows surge over walls, so evacuation is vital",
        ],
        answerIndex: 3,
        hints: [
          "Remember the crucial limitation of engineering barriers and sabo dams from the guide.",
          "Think about a turbulent 700 °C gas-and-ash cloud travelling at 150 km/h hitting a 6 m wall.",
        ],
        explanation:
          "Engineering barriers can steer slow lava flows or trap moderate lahars, but no concrete wall can stop a massive high-speed, gas-rich pyroclastic flow that easily surges over obstacles. Believing barriers can safely stop every volcanic hazard is a dangerous misconception; early warning and evacuation remain essential.",
      },
    ],
  },
  {
    id: "volcanoes-living-with-risk-m4",
    title: "MCQ Paper 4: Magma Chemistry, Structures & Hazards",
    questions: [
      {
        id: "volcanoes-living-with-risk-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "shield-vs-composite",
        question:
          "Which typical slope angle range matches a steep, symmetrical composite volcano (stratovolcano) such as Mount Fuji?",
        options: [
          "0°–2° almost flat",
          "2°–10° gentle dome",
          "25°–35° steep cone",
          "70°–85° sheer cliff",
        ],
        answerIndex: 2,
        hints: [
          "Shield volcanoes have gentle 2°–10° slopes; composite cones are considerably steeper.",
          "A volcano cone cannot stand almost vertically like a sheer 80° cliff without collapsing.",
        ],
        explanation:
          "Composite volcanoes build steep, symmetrical slopes of roughly 25°–35° because viscous lava cools quickly near the crater alongside alternating ash layers. Confusing 2°–10° with composite volcanoes mixes them up with wide basaltic shield volcanoes.",
      },
      {
        id: "volcanoes-living-with-risk-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "shield-vs-composite",
        question:
          "How does the eruption rhythm of a typical shield volcano compare with that of a typical composite volcano?",
        options: [
          "Shields erupt frequently and effusively; composites erupt rarely and explosively",
          "Shields erupt once a century violently; composites erupt calmly every week",
          "Both volcano types erupt continuously with gentle basaltic fountains daily",
          "Neither volcano type erupts more than once after its main crater forms",
        ],
        answerIndex: 0,
        hints: [
          "Think about Kīlauea in Hawaii versus Mount Vesuvius or Mount Fuji.",
          "Link runny low-viscosity lava with frequent effusive activity, and plugged viscous vents with infrequent explosions.",
        ],
        explanation:
          "Shield volcanoes experience frequent, gentle (effusive) eruptions because runny basalt lets gas vent steadily, whereas composite volcanoes stay quiet for long intervals until trapped gas pressure triggers infrequent, violently explosive blasts. Many students mistakenly think composite volcanoes erupt more often simply because their eruptions are more famous.",
      },
      {
        id: "volcanoes-living-with-risk-m4-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shield-vs-composite",
        question:
          "Why do cross-sections of composite volcanoes often display a branching **secondary vent** breaking out through the side of the cone?",
        options: [
          "Heavy monsoon rain carves lava tunnels upwards from river valleys",
          "Oceanic plates pull the steep cone apart along mid-ocean fissures",
          "Runny basaltic lava avoids the summit because craters are too cold",
          "Thick solidified lava blocks the main vent, forcing magma through flank cracks",
        ],
        answerIndex: 3,
        hints: [
          "Picture what happens when sticky acidic magma cools and plugs the main central pipe.",
          "If pressurised magma continues pushing upward below a blocked summit, where can it escape?",
        ],
        explanation:
          "Because viscous composite magma cools and solidifies easily inside the central conduit, rising pressurised magma often forces open fractures through the mountainside to erupt from a secondary vent. Rain erosion and oceanic spreading ridges do not create side vents on stratovolcanoes.",
      },
      {
        id: "volcanoes-living-with-risk-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shield-vs-composite",
        question:
          "In a classroom experiment, students pour warm water and cold honey onto flat trays and blow bubbles through each. Which volcanic system does the cold honey model?",
        options: [
          "Low-silica basaltic magma forming a broad Mid-Atlantic shield",
          "High-silica viscous magma forming a steep, explosive composite cone",
          "Thin rainwater mixing with loose ash to form a fast valley lahar",
          "Underground steam spinning turbines inside a geothermal power plant",
        ],
        answerIndex: 1,
        hints: [
          "Cold honey resists spreading (high viscosity) and piles into a steeper mound.",
          "When you blow air into thick honey, bubbles struggle to escape smoothly and burst suddenly.",
        ],
        explanation:
          "Cold thick honey models high-viscosity, silica-rich composite magma: it piles steeply near the pour point and traps air bubbles until they burst explosively. Warm water models runny basaltic shield lava, so mixing up the two liquids reverses shield and composite behaviour.",
      },
      {
        id: "volcanoes-living-with-risk-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shield-vs-composite",
        question:
          "Why does Iceland's Skjaldbreiður volcano form a broad, low-angled shield rather than a steep Mount Merapi-style stratovolcano?",
        options: [
          "It sits on the constructive Mid-Atlantic Ridge erupting runny basalt",
          "It lies directly above a deep Pacific subduction trench with acidic magma",
          "It formed on a conservative plate boundary with alternating ash strata",
          "It sits inside a continental collision zone with thick granitic crust",
        ],
        answerIndex: 0,
        hints: [
          "Identify which tectonic plate margin runs directly through Iceland.",
          "Match constructive spreading margins to low-silica, low-viscosity basaltic lava.",
        ],
        explanation:
          "Iceland sits along the constructive (divergent) Mid-Atlantic Ridge, where pulling plates allow hot, low-silica basaltic magma to rise and flow far into gentle shields like Skjaldbreiður. Subduction trenches form steep composite volcanoes like Mount Merapi, whereas conservative and collision margins lack volcanoes.",
      },
      {
        id: "volcanoes-living-with-risk-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shield-vs-composite",
        question:
          "Geologists sample fresh lava at a destructive margin and measure a temperature of 870 °C and 65% silica. Which classification matches this sample?",
        options: [
          "Basaltic magma — low viscosity, spreading fast into a flat shield",
          "Mantle-plume basalt — very hot and allowing gases to escape gently",
          "Andesitic or acidic magma — high viscosity, cooling close to the crater",
          "Sedimentary mud slurry — formed when heavy rainfall wets cold rock",
        ],
        answerIndex: 2,
        hints: [
          "Check the guide's numbers: basaltic lava is ~50% silica at ~1,100–1,200 °C.",
          "Andesitic/acidic magma is ~60–70% silica and cooler at ~800–950 °C.",
        ],
        explanation:
          "A silica content of 65% and a cooler temperature of 870 °C identify andesitic/acidic magma, whose high viscosity makes it flow slowly and solidify near the vent into a steep composite cone. Basaltic magma has much lower silica (~50%) and higher temperatures (~1,100–1,200 °C).",
      },
      {
        id: "volcanoes-living-with-risk-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shield-vs-composite",
        question:
          "During Kīlauea eruptions in Hawaii, dissolved gases vent smoothly in glowing lava fountains rather than blowing off the summit. Why does this happen?",
        options: [
          "Shield magma contains zero water vapour, CO₂, or sulphur gases",
          "Low magma viscosity allows expanding gas bubbles to escape easily",
          "Gentle ocean winds cool Kīlauea's vent before pressure can form",
          "Steep layers of compacted ash absorb all expanding gas harmlessly",
        ],
        answerIndex: 1,
        hints: [
          "Think about how easily bubbles rise through thin water versus thick mud.",
          "Connect low silica content directly to low viscosity and gas release.",
        ],
        explanation:
          "Low-viscosity basaltic magma lets rising gas bubbles expand and escape easily at the surface, producing effusive lava fountains instead of cataclysmic blasts. A common misconception is that shield volcanoes contain no volcanic gases at all — they do emit gases, but those gases do not get trapped under explosive pressure.",
      },
      {
        id: "volcanoes-living-with-risk-m4-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "shield-vs-composite",
        question:
          "Why do composite volcanoes generate devastating lahars far more frequently than Hawaiian shield volcanoes?",
        options: [
          "Shield volcanoes never receive any rainfall anywhere on Earth",
          "Composite lava melts into liquid mud the moment it hits oxygen",
          "Shield volcanoes erupt only underwater along deep ocean trenches",
          "Composite cones combine steep 25°–35° slopes with abundant loose ash",
        ],
        answerIndex: 3,
        hints: [
          "Recall the two solid ingredients and slope geometry needed for fast volcanic mudflows.",
          "Shield eruptions emit mostly coherent lava flows on gentle slopes, not deep ash blankets on steep peaks.",
        ],
        explanation:
          "Composite volcanoes build steep 25°–35° cones draped in thick, unconsolidated tephra/ash deposits (and often snow/glaciers), providing ideal conditions for rain or meltwater to launch rapid lahars. Hawaiian shields have gentle slopes and mostly solid basalt flows rather than thick loose ash blankets — Hawaii actually receives heavy tropical rain, so lack of rainfall is a false distractor.",
      },
      {
        id: "volcanoes-living-with-risk-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shield-vs-composite",
        question:
          "Which group of dissolved gases is commonly trapped inside sticky, high-silica magma beneath a composite volcano before an explosive eruption?",
        options: [
          "Pure oxygen, argon, and liquid helium",
          "Nitrogen gas, neon, and natural methane",
          "Water vapour, carbon dioxide, and sulphur dioxide",
          "Solid ozone, hydrogen peroxide, and sea salt",
        ],
        answerIndex: 2,
        hints: [
          "Check the guide's exact list of dissolved gases in composite magma.",
          "Remember that steam (water vapour) and SO₂ are key volcanic plume components.",
        ],
        explanation:
          "Viscous composite magma traps dissolved water vapour (steam), carbon dioxide (CO₂), and sulphur dioxide (SO₂) until internal pressure shatters the vent. Pure oxygen and nitrogen dominate Earth's ordinary atmosphere rather than magmatic gas plumes.",
      },
      {
        id: "volcanoes-living-with-risk-m4-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "shield-vs-composite",
        question:
          "Field data for Volcano K show: destructive margin, 30° slopes, 63% silica rock, and 140 years since its last eruption. What eruption style should planners expect?",
        options: [
          "Violently explosive blasts with tephra plumes and pyroclastic flows",
          "Calm, non-explosive lava rivers advancing slowly across a flat base",
          "Zero risk of eruption because 140 quiet years proves extinction",
          "Pure underwater basalt pillows with no airborne ash or toxic gas",
        ],
        answerIndex: 0,
        hints: [
          "Every clue — destructive margin, 30° flanks, 63% silica — points to a composite stratovolcano.",
          "Does a 140-year dormant gap mean safety on a composite volcano, or built-up pressure?",
        ],
        explanation:
          "Destructive margin setting, 30° steep flanks, and 63% silica clearly diagnose a composite volcano, which erupts infrequently but violently with ash plumes and pyroclastic flows. Treating 140 years of dormancy as proof of extinction is a classic hazard misconception — composite volcanoes routinely sleep for decades or centuries between major blasts.",
      },
      {
        id: "volcanoes-living-with-risk-m4-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "volcanic-hazards",
        question:
          "What typical speed range can a dense volcanic mudflow (lahar) reach as it channels down a steep volcanic river valley?",
        options: [
          "1–3 km/h",
          "5–10 km/h",
          "250–400 km/h",
          "40–70 km/h",
        ],
        answerIndex: 3,
        hints: [
          "Lahars move faster than a sprinting human and sweep away concrete bridges.",
          "They are slower than 100–300+ km/h pyroclastic flows, yet much faster than walking-pace lava.",
        ],
        explanation:
          "Channelled down steep volcanic river valleys, lahars typically travel at 40–70 km/h — behaving like a fast-moving river of wet concrete. Confusing them with 1–3 km/h walking pace underestimates their speed, while 250–400 km/h matches the extreme top end of pyroclastic flows rather than mudflows.",
      },
      {
        id: "volcanoes-living-with-risk-m4-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "volcanic-hazards",
        question:
          "Which temperature range accurately reflects the superheated cloud of gas, ash, and rock inside a **pyroclastic flow**?",
        options: [
          "40–90 °C",
          "300–700 °C",
          "1,800–2,500 °C",
          "10–30 °C",
        ],
        answerIndex: 1,
        hints: [
          "Pyroclastic flows are hot enough to incinerate wooden homes and forests instantly.",
          "They are cooler than the hottest 1,200 °C basaltic lava flows, yet still hundreds of degrees Celsius.",
        ],
        explanation:
          "Pyroclastic flows reach scorching temperatures of 300–700 °C, instantly incinerating structures and vegetation in their path. Students sometimes guess 40–90 °C thinking ash clouds are merely warm dust, or wildly exaggerate above 1,800 °C beyond magmatic temperatures.",
      },
      {
        id: "volcanoes-living-with-risk-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "volcanic-hazards",
        question:
          "Which two events at an explosive composite volcano directly trigger a ground-hugging **pyroclastic flow**?",
        options: [
          "Heavy monsoon rain or rapid glacier melting on dry ash slopes",
          "Gentle basalt oozing from a rift or seawater spraying a lava front",
          "Wind blowing old cold soil off ridges or river bank erosion",
          "Collapse of a dense eruption column or shattering of a lava dome",
        ],
        answerIndex: 3,
        hints: [
          "Recall how a heavy mixture of hot volcanic gas, ash, and rock starts racing down the flanks.",
          "Think of either a tall vertical ash column becoming too heavy to rise, or a plugged crater dome bursting.",
        ],
        explanation:
          "Pyroclastic flows form directly during explosive eruptions when a dense eruption column collapses under gravity or when a pressurised summit lava dome shatters downslope. Mixing ash with heavy rain or melted glaciers triggers a secondary lahar, not a primary pyroclastic flow.",
      },
      {
        id: "volcanoes-living-with-risk-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "volcanic-hazards",
        question:
          "During the 2018 Kīlauea and 2021 La Palma eruptions, lava flows killed almost nobody yet devastated communities. Why?",
        options: [
          "Lava cools into soft fertile soil overnight and spares every road",
          "Molten lava flows stay confined strictly inside uninhabited summit craters",
          "Slow advance lets residents evacuate, yet solidifying rock destroys property",
          "Local concrete barriers stopped every lava stream before reaching farms",
        ],
        answerIndex: 2,
        hints: [
          "Separate impact on human **lives** from impact on **buildings, farmland, and roads**.",
          "Molten rock at 700–1,200 °C cannot be swept away once it hardens into metres of solid basalt.",
        ],
        explanation:
          "Most lava flows move slowly enough for residents to evacuate safely, resulting in very few deaths, yet molten rock at 700–1,200 °C permanently incinerates and buries homes, roads, and farmland under hardened basalt. Assuming 'low death toll' means 'low property damage' is a common exam trap.",
      },
      {
        id: "volcanoes-living-with-risk-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "volcanic-hazards",
        question:
          "Alongside SO₂ and CO₂, volcanoes emit toxic hydrogen sulphide (H₂S). Why are volcanic gases classified as a **primary** rather than a secondary hazard?",
        options: [
          "They are released directly from magma via vents during volcanic activity",
          "They form only weeks later when tropical rain washes cooled ash slopes",
          "They affect only distant international airports rather than crater flanks",
          "They are generated by human factories built around geothermal plants",
        ],
        answerIndex: 0,
        hints: [
          "Apply the direct-from-vent test used by hazard geographers.",
          "Ask whether toxic gases emerge directly from the volcano itself or require a later weather trigger.",
        ],
        explanation:
          "Volcanic gases (SO₂, CO₂, H₂S) vent directly from rising magma through craters and fumaroles, placing them firmly among primary volcanic hazards. By contrast, secondary hazards like lahars or acid-rain crop damage happen afterwards as knock-on interactions with water or human systems.",
      },
      {
        id: "volcanoes-living-with-risk-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "volcanic-hazards",
        question:
          "Within the primary hazard called **tephra**, how does the fallout zone of volcanic bombs compare with that of fine volcanic ash?",
        options: [
          "Both house-sized bombs and microscopic ash travel equally far globally",
          "Heavy volcanic bombs fall close to the vent; fine ash blows far downwind",
          "Fine volcanic ash drops straight into the crater while bombs drift 500 km",
          "Neither bombs nor ash can leave the summit crater of a stratovolcano",
        ],
        answerIndex: 1,
        hints: [
          "Compare the mass of a house-sized rock boulder with a microscopic speck of volcanic glass.",
          "Gravity pulls dense objects down rapidly, whereas high-altitude winds carry tiny grains for hundreds of kilometres.",
        ],
        explanation:
          "Tephra includes all solid ejected fragments: heavy volcanic bombs fall close to the vent, while microscopic jagged glass ash stays airborne and drifts hundreds of kilometres downwind. Thinking all tephra is fine dust — or that large bombs travel hundreds of kilometres — misstates how tephra sorts by size.",
      },
      {
        id: "volcanoes-living-with-risk-m4-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "volcanic-hazards",
        question:
          "Roughly how many travellers were stranded during the six-day 2010 European airspace closure caused by Iceland's Eyjafjallajökull, and how is it classified?",
        options: [
          "About 10,000 travellers stranded; classified as a primary lava hazard",
          "About 100,000 travellers stranded; classified as a primary tephra hazard",
          "About 1 million travellers stranded; classified as a primary gas hazard",
          "About 10 million travellers stranded; classified as a secondary hazard",
        ],
        answerIndex: 3,
        hints: [
          "More than 100,000 *flights* were cancelled over six days — each plane carries roughly 100+ passengers!",
          "Is airline disruption erupted straight from the vent, or is it a knock-on impact on human transport?",
        ],
        explanation:
          "Closing European airspace for six days cancelled over 100,000 flights and stranded around 10 million travellers — a classic **secondary** economic and transport hazard caused by airborne glassy ash threatening jet engines. Mixing up 100,000 cancelled flights with the total number of passengers is a common data slip, as is mislabelling flight bans as primary.",
      },
      {
        id: "volcanoes-living-with-risk-m4-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "volcanic-hazards",
        question:
          "A stratovolcano erupts 40 km upwind of tropical rice paddies and cattle farms. Why can food supplies fail even if lava and pyroclastic flows never reach the valley?",
        options: [
          "Thick ashfall smothers rice crops, buries grazing pasture, and fouls water",
          "Volcanic tremors permanently turn fertile soils into solid basalt rock",
          "Geothermal steam boils river water 40 km away and evaporates paddies",
          "Stratospheric aerosols freeze every rice crop within twenty minutes",
        ],
        answerIndex: 0,
        hints: [
          "Remember that fine tephra travels hundreds of kilometres downwind from explosive craters.",
          "Think about what a heavy coat of dense, abrasive rock dust does to rice leaves, grass, and water troughs.",
        ],
        explanation:
          "Downwind volcanic ashfall smothers rice paddies, buries grazing pasture so livestock starve or ingest abrasive rock glass, and contaminates drinking water — causing severe secondary crop failure far beyond lava or pyroclastic reach. Stratospheric cooling acts globally over 1–2 years rather than freezing crops in minutes.",
      },
      {
        id: "volcanoes-living-with-risk-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "volcanic-hazards",
        question:
          "A lahar passes an upper valley sensor at 14:10 and strikes a town bridge 22 km downstream at 14:30. What was the lahar's average speed?",
        options: [
          "44 km/h",
          "66 km/h",
          "22 km/h",
          "110 km/h",
        ],
        answerIndex: 1,
        hints: [
          "Find the travel time first: from 14:10 to 14:30 is 20 minutes, which equals one-third of an hour.",
          "Use speed = distance ÷ time (in hours): 22 km ÷ (1/3 hour) = 22 × 3.",
        ],
        explanation:
          "The lahar covered 22 km in 20 minutes ({{1/3}} hour), so average speed = 22 ÷ ({{1/3}}) = 66 km/h — right inside the typical 40–70 km/h range for lahars. Answering 22 km/h wrongly treats the 20-minute journey as a full hour, while 44 km/h mistakenly doubles instead of tripling the 20-minute distance.",
      },
      {
        id: "volcanoes-living-with-risk-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "volcanic-hazards",
        question:
          "Applying the direct-from-vent test, which set contains **three secondary volcanic hazards** and ZERO primary volcanic hazards?",
        options: [
          "Pyroclastic flow, roof collapse under wet ash, and airline cancellations",
          "Sulphur dioxide venting, glacier-melt lahar, and local crop failure",
          "Monsoon lahar mudflow, flat-roof collapse, and global climate cooling",
          "Volcanic bombs, basaltic lava rivers, and downwind pasture smothering",
        ],
        answerIndex: 2,
        hints: [
          "Eliminate any list containing pyroclastic flows, volcanic bombs, lava flows, or SO₂ gas — those emerge straight from the vent.",
          "Verify that every single item in your chosen set is a knock-on consequence triggered afterwards.",
        ],
        explanation:
          "Monsoon lahars (ash + rain), roof collapse (wet ash load), and temporary climate cooling (stratospheric aerosol reflection) are all secondary hazards triggered after material leaves the vent. Each distracting set sneaks in at least one primary hazard (pyroclastic flow, SO₂ venting, or volcanic bombs and lava).",
      },
    ],
  },
  {
    id: "volcanoes-living-with-risk-m5",
    title: "MCQ Paper 5: Living with Risk, Benefits & Monitoring",
    questions: [
      {
        id: "volcanoes-living-with-risk-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "why-live-near-volcanoes",
        question:
          "Roughly how many people worldwide live within 100 km of an active volcano?",
        options: [
          "About 8 million people",
          "Over 800 million people",
          "About 80 million people",
          "Over 4 billion people",
        ],
        answerIndex: 1,
        hints: [
          "Remember that Java alone holds over 150 million people alongside more than 30 active volcanoes.",
          "Think of a figure close to one-tenth of Earth's total population.",
        ],
        explanation:
          "Over 800 million people globally live within 100 km of an active volcano, including densely populated volcanic arcs across Indonesia, Japan, Italy, and the Philippines. Choosing 8 million or 80 million vastly underestimates global volcanic exposure — Java alone already exceeds 150 million residents.",
      },
      {
        id: "volcanoes-living-with-risk-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "why-live-near-volcanoes",
        question:
          "Which trio of key plant nutrients released by weathered volcanic ash and basalt makes slopes in Java and Sicily so productive?",
        options: [
          "Argon, neon, and liquid helium",
          "Crude carbon, asphalt, and crude oil",
          "Table salt, chlorine, and pure lead",
          "Potassium, phosphorus, and magnesium",
        ],
        answerIndex: 3,
        hints: [
          "Recall the essential soil minerals listed in the guide's fertile volcanic soils section.",
          "Two of these elements (K and P) are famous core ingredients of modern agricultural fertilisers.",
        ],
        explanation:
          "Weathered volcanic ash and basalt break down rapidly in warm, wet climates to release rich potassium, phosphorus, and magnesium for plant growth. Noble gases, fossil hydrocarbons, and heavy metals like lead do not fertilise agricultural soils.",
      },
      {
        id: "volcanoes-living-with-risk-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "why-live-near-volcanoes",
        question:
          "How does fertile volcanic soil around Mount Merapi (Java), helped by its warm, wet tropical climate, change farmers' annual harvest cycle compared with non-volcanic regions?",
        options: [
          "Farmers harvest two to three crops per year instead of just one",
          "Farmers grow crops only once every five years after eruptions",
          "Crops ripen without needing any sunlight or rainfall at all",
          "Volcanic heat cooks harvested rice automatically in the fields",
        ],
        answerIndex: 0,
        hints: [
          "Compare how many crop cycles volcanic nutrients support within a single twelve-month year.",
          "Multiple annual harvests directly explain why farming families earn far higher incomes on volcanic slopes.",
        ],
        explanation:
          "Rich weathered volcanic soils, together with Java's warm, wet tropical climate, allow farmers around Mount Merapi to harvest two to three high-yield rice crops per year instead of one, multiplying household income. Volcanic soils supply minerals rather than replacing sunlight or rainfall.",
      },
      {
        id: "volcanoes-living-with-risk-m5-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "why-live-near-volcanoes",
        question:
          "What energy-conversion sequence do geothermal power plants in volcanic regions like Iceland use to generate electricity?",
        options: [
          "Molten surface lava pours straight onto copper wires to make current",
          "Rising volcanic ash clouds push giant wind blades above craters",
          "Underground magma heats groundwater into steam that spins turbines",
          "Sulphur dioxide gas is burned inside coal furnaces to boil seawater",
        ],
        answerIndex: 2,
        hints: [
          "Geothermal stations do not pump liquid magma up into machinery!",
          "Think of how volcanic heat below the crust turns underground water into high-pressure steam.",
        ],
        explanation:
          "Geothermal plants harness underground volcanic heat to turn groundwater into pressurised steam, which spins electricity-generating turbines and pipes hot water to homes. A common misconception is that geothermal plants pump molten lava directly through pipes or burn volcanic gases.",
      },
      {
        id: "volcanoes-living-with-risk-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "why-live-near-volcanoes",
        question:
          "Beyond electricity and home heating, how else does Iceland creatively use its abundant piped geothermal hot water during freezing winters?",
        options: [
          "Melting offshore icebergs to widen commercial shipping lanes",
          "Pumping hot steam onto active volcanoes to stop eruptions",
          "Powering long-distance passenger aircraft across European skies",
          "Warming city pavements to melt snow and heating greenhouses",
        ],
        answerIndex: 3,
        hints: [
          "Think about practical municipal uses of affordable piped hot water in a sub-Arctic country.",
          "How can a cold island nation keep sidewalks ice-free and grow fresh tomatoes indoors year-round?",
        ],
        explanation:
          "Iceland pipes cheap geothermal hot water beneath city pavements to melt winter snow and inside greenhouses to grow fresh vegetables even in sub-Arctic winters. Geothermal pipes cannot stop eruptions or fuel aeroplanes.",
      },
      {
        id: "volcanoes-living-with-risk-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "why-live-near-volcanoes",
        question:
          "Which group lists three major tourist attractions that directly generate volcanic tourism jobs for local hotels, guides, and restaurants?",
        options: [
          "Mount Everest, the San Andreas Fault, and the Sahara Desert",
          "Mount Fuji, Iceland's Blue Lagoon, and Pompeii near Vesuvius",
          "The Himalayas, the Grand Canyon, and the Amazon River delta",
          "London's Thames Barrier, Alpine glaciers, and the Great Barrier Reef",
        ],
        answerIndex: 1,
        hints: [
          "Check each location carefully: Mount Everest sits on a collision margin with NO volcanoes.",
          "Look for three real-world volcanic case studies explicitly cited in the guide.",
        ],
        explanation:
          "Mount Fuji (Japan), Iceland's geothermal Blue Lagoon, and Pompeii/Mount Vesuvius (Italy) all attract millions of visitors directly because of volcanic scenery, hot springs, and eruption history. Mount Everest (collision zone) and the San Andreas Fault (conservative margin) are tectonic but non-volcanic landmarks.",
      },
      {
        id: "volcanoes-living-with-risk-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "why-live-near-volcanoes",
        question:
          "At Kawah Ijen in East Java, miners haul 70–90 kg baskets of solid yellow sulphur out of an active crater despite toxic fumes. What best explains this decision?",
        options: [
          "Sulphur fumes strengthen human lungs and prevent respiratory illness",
          "Kawah Ijen is an extinct shield volcano with zero toxic gas emissions",
          "Mining pays higher local wages than scarce rural alternatives nearby",
          "Indonesian law forces local farmers to carry sulphur before harvesting",
        ],
        answerIndex: 2,
        hints: [
          "Weigh the severe health risk of crater gases against local economic realities in rural Java.",
          "Remember that workers generally understand the hazard clearly — why do they still descend into the crater?",
        ],
        explanation:
          "Kawah Ijen sulphur miners accept hazardous conditions because collecting sulphur (used in matches, fertiliser, and sugar refining) earns substantially higher daily wages than few alternative rural jobs. Assuming workers are unaware of toxic gases or think fumes are harmless ignores the economic trade-off driving risky labour.",
      },
      {
        id: "volcanoes-living-with-risk-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "why-live-near-volcanoes",
        question:
          "Aside from fertile farmland and poverty, which cultural factor deeply anchors many Javanese families to the flanks of Mount Merapi?",
        options: [
          "Ancestral ties and sacred ceremonies supporting community identity",
          "Government bans forbidding rural citizens from moving to cities",
          "Free private property insurance supplied to every volcano village",
          "Belief that Merapi erupts only cool mud without hot pyroclastic gas",
        ],
        answerIndex: 0,
        hints: [
          "Think about what keeps generations of relatives rooted to the exact same village slopes.",
          "Recall the social and cultural factors section for Java's communities around Mount Merapi.",
        ],
        explanation:
          "Generations of family and ancestral roots — reinforced by sacred Javanese spiritual ceremonies around Mount Merapi and tight community networks — strongly motivate residents to stay. In contrast, most rural LIC/NEE families lack private property insurance and clearly recognise volcanic dangers.",
      },
      {
        id: "volcanoes-living-with-risk-m5-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "why-live-near-volcanoes",
        question:
          "Why does erupted volcanic ash weather into deep, fertile soil much faster in tropical Java than on frozen polar volcanic islands?",
        options: [
          "Tropical volcanoes erupt pre-made organic compost instead of rock",
          "Warm temperatures and heavy rainfall speed up mineral breakdown",
          "Polar volcanoes contain zero potassium, phosphorus, or magnesium",
          "Tropical rice crops absorb raw basalt boulders without weathering",
        ],
        answerIndex: 1,
        hints: [
          "Remember what climatic conditions accelerate chemical and biological weathering of rock.",
          "Compare Java's warm, wet monsoon climate with sub-zero Arctic conditions.",
        ],
        explanation:
          "Warm temperatures and abundant tropical rainfall rapidly accelerate chemical and biological weathering of volcanic ash and basalt, unlocking plant nutrients far faster than in freezing polar climates. Volcanoes never erupt organic compost — raw volcanic rock must still weather first.",
      },
      {
        id: "volcanoes-living-with-risk-m5-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "why-live-near-volcanoes",
        question:
          "Both Mount Fuji (Japan) and Mount Merapi (Indonesia) have dense surrounding populations. Which contrast best highlights how HIC and LIC/NEE drivers differ?",
        options: [
          "Only Japan has fertile soils, while Java has purely barren lava plains",
          "Japanese residents never face volcanic risk, while Java lacks sensors",
          "Indonesian families move solely for skiing resorts and winter hotels",
          "HIC residents rely more on monitoring and insurance; LICs face poverty too",
        ],
        answerIndex: 3,
        hints: [
          "Think about both economic pull factors AND financial constraints across development levels.",
          "Compare having savings, insurance, and high-tech observatories versus being unable to afford safer land.",
        ],
        explanation:
          "In HICs like Japan or Italy, residents often stay because economic rewards (tourism, farming, urban jobs) combine with strong confidence in monitoring, insurance, and evacuation plans; in LICs and NEEs like rural Indonesia, poverty and inability to afford safer land operate alongside fertile-soil livelihoods. Both countries actually maintain active volcano monitoring and fertile volcanic land.",
      },
      {
        id: "volcanoes-living-with-risk-m5-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "predict-prepare-volcanoes",
        question:
          "Which list accurately matches all four core volcanic monitoring tools (**S-T-G-T**) with the warning sign each records?",
        options: [
          "Seismometer: tremors; tiltmeter: bulge; spectrometer: SO₂; thermal: heat",
          "Seismometer: SO₂; tiltmeter: heat; spectrometer: bulge; thermal: tremors",
          "Seismometer: bulge; tiltmeter: tremors; spectrometer: heat; thermal: SO₂",
          "Seismometer: heat; tiltmeter: SO₂; spectrometer: tremors; thermal: bulge",
        ],
        answerIndex: 0,
        hints: [
          "Use the S-T-G-T mnemonic: Shake, Tilt, Gas, Temperature.",
          "Match 'seismo' to shaking/tremors and 'thermal' to temperature/heat first to narrow quickly.",
        ],
        explanation:
          "Seismometers record harmonic tremors (rock cracking), tiltmeters track outward ground bulging (slope tilt), gas spectrometers detect spiking sulphur dioxide (SO₂), and thermal cameras monitor rising crater heat. Mixing up instrument pairings is a classic exam error that loses easy knowledge marks.",
      },
      {
        id: "volcanoes-living-with-risk-m5-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "predict-prepare-volcanoes",
        question:
          "When magma pools in a shallow chamber beneath an active volcano, by roughly how much does the mountainside bulge outward before erupting?",
        options: [
          "Several kilometres outward overnight",
          "Hundreds of metres straight downward",
          "Centimetres to metres outward",
          "Zero measurable ground movement occurs",
        ],
        answerIndex: 2,
        hints: [
          "Think about why hyper-sensitive spirit-level tiltmeters and satellite radar (InSAR) are needed to detect it.",
          "The volcano swells noticeably to precision sensors, not by entire kilometres.",
        ],
        explanation:
          "Magma accumulating in a shallow chamber inflates the volcano's flank outward by centimetres to metres, requiring precision tiltmeters, GPS, or InSAR radar to track accurately. Assuming a volcano swells by several kilometres exaggerates deformation wildly, while claiming zero movement misses one of the four primary precursors.",
      },
      {
        id: "volcanoes-living-with-risk-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "predict-prepare-volcanoes",
        question:
          "Why would volcanologists avoid evacuating an entire city after just one isolated burst of vibrations on a single flank seismometer?",
        options: [
          "Heavy rain can trigger minor landslides that shake seismometers",
          "Seismometers detect only distant ocean waves, never local tremors",
          "Rising magma never creates vibrations until after lava cools",
          "Evacuations are only legal once ash falls onto downtown rooftops",
        ],
        answerIndex: 0,
        hints: [
          "Think about non-volcanic surface events on steep, wet mountain slopes that shake the ground.",
          "Recall why the guide emphasizes cross-checking multiple independent instruments.",
        ],
        explanation:
          "Heavy rainstorms can trigger minor flank landslides or rockfalls that register on a single seismometer without magma moving upward. Cross-checking tremors against tiltmeters, SO₂ spectrometers, and thermal data prevents unnecessary 'cry wolf' evacuations.",
      },
      {
        id: "volcanoes-living-with-risk-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "predict-prepare-volcanoes",
        question:
          "How do satellite GPS networks complement ground-mounted tiltmeters when monitoring magma chamber inflation?",
        options: [
          "GPS beams cool molten rock inside the magma chamber from orbit",
          "GPS stations track 3D ground swelling at many points across the volcano",
          "GPS detects toxic sulphur dioxide molecules floating inside fumaroles",
          "GPS stops harmonic tremors by stabilising fractured bedrock layers",
        ],
        answerIndex: 1,
        hints: [
          "Tiltmeters measure tiny slope angle shifts at single points bolted to the flank.",
          "What broader spatial picture can space-based GPS and radar satellites add?",
        ],
        explanation:
          "A network of ground GPS stations, using satellite signals, tracks millimetres to metres of outward and upward ground movement at many points across the mountainside (InSAR radar adds whole-volcano maps from orbit), confirming and expanding upon point readings from flank tiltmeters. GPS measures position/deformation rather than gas chemistry or cooling magma.",
      },
      {
        id: "volcanoes-living-with-risk-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "predict-prepare-volcanoes",
        question:
          "Suppose monitoring signals trigger a 40,000-person evacuation, yet the rising magma stalls underground without erupting. What hazard-management problem can follow?",
        options: [
          "The volcano becomes permanently extinct and cannot erupt ever again",
          "Stalled magma turns immediately into a calm shield volcano overnight",
          "All tiltmeters and seismometers stop functioning after false alarms",
          "'Cry wolf' fatigue makes residents distrust and ignore future orders",
        ],
        answerIndex: 3,
        hints: [
          "Think about human psychology when families lose days of wages during an evacuation that ends quietly.",
          "Recall the exact idiom used in the guide for repeated false alarms.",
        ],
        explanation:
          "When magma stalls underground after a costly evacuation, repeated false alarms can create 'cry wolf' fatigue, eroding public trust so residents ignore future warnings when a real explosive blast occurs. Magma stalling does not make a volcano extinct — it may resume climbing months later.",
      },
      {
        id: "volcanoes-living-with-risk-m5-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "predict-prepare-volcanoes",
        question:
          "During the 2010 Mount Merapi eruption crisis in Java, roughly how wide was the enforced exclusion zone and how many people were evacuated?",
        options: [
          "1–2 km radius; roughly 3,500 people evacuated",
          "80–100 km radius; roughly 3.5 million people evacuated",
          "10–20 km radius; over 350,000 people evacuated",
          "0.5 km crater rim only; roughly 350 people evacuated",
        ],
        answerIndex: 2,
        hints: [
          "Recall the exact Mount Merapi 2010 statistics from the monitoring & preparation section.",
          "Think of a radius matching pyroclastic flow travel distances (10–20 km) across densely settled Java.",
        ],
        explanation:
          "During the 2010 Mount Merapi crisis, Indonesian authorities enforced a 10–20 km exclusion zone and safely evacuated over 350,000 residents, saving tens of thousands of lives. Guessing a 1–2 km radius vastly underestimates how far 100+ km/h pyroclastic flows travel down Merapi's valleys.",
      },
      {
        id: "volcanoes-living-with-risk-m5-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "predict-prepare-volcanoes",
        question:
          "Under the **3 Ps** management framework, which pair correctly lists one **Protection** measure followed by one **Preparation** measure?",
        options: [
          "Building concrete sabo dams, followed by running evacuation drills",
          "Deploying SO₂ gas spectrometers, followed by mapping past valleys",
          "Stocking fine ash masks, followed by installing flank tiltmeters",
          "Logging harmonic tremors, followed by reinforcing pitched rooftops",
        ],
        answerIndex: 0,
        hints: [
          "Check the order carefully: Protect (engineering/zoning) FIRST, then Prepare (drills, shelters, masks) SECOND.",
          "Instruments like spectrometers, tiltmeters, and seismometers belong under Predict, not Protect or Prepare.",
        ],
        explanation:
          "Concrete sabo dams are physical engineering (**Protect**), while rehearsed community evacuation drills are emergency readiness (**Prepare**). The other pairs mix in monitoring tools (Predict) or reverse the required Protect-then-Prepare order.",
      },
      {
        id: "volcanoes-living-with-risk-m5-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "predict-prepare-volcanoes",
        question:
          "Why is flying **infrared thermal drones** over a snow-capped composite summit especially valuable before an explosive eruption begins?",
        options: [
          "Infrared rays freeze melting snow back into solid protective ice",
          "Thermal drones drop concrete barriers across narrow crater vents",
          "Thermal cameras count harmonic earthquakes deep inside the mantle",
          "Spotting rising crater heat warns early of both magma and snowmelt lahars",
        ],
        answerIndex: 3,
        hints: [
          "Remember what happened at snow-capped Nevado del Ruiz in 1985 when heat melted the summit ice cap.",
          "Infrared cameras detect surface temperature rises and rapidly melting summit snow from a safe distance.",
        ],
        explanation:
          "Infrared thermal cameras on drones and satellites safely detect warming crater rocks and rapid summit snowmelt, alerting managers both to shallow rising magma and to heightened secondary lahar danger down valleys. Thermal drones observe heat — they cannot cool magma or measure deep seismic tremors.",
      },
      {
        id: "volcanoes-living-with-risk-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "predict-prepare-volcanoes",
        question:
          "Earthen diversion embankments helped steer lava around Heimaey's port in Iceland, yet rarely protect towns below Mount Merapi. What explains this difference?",
        options: [
          "Indonesia lacks earth or rock needed to construct valley barriers",
          "Icelandic volcanoes never emit molten rock hotter than 200 °C",
          "Merapi unleashes fast pyroclastic flows and ash that overwhelm barriers",
          "Heimaey's fishermen stopped their eruption using steep pitched roofs",
        ],
        answerIndex: 2,
        hints: [
          "Compare the hazard style of a constructive-margin basalt eruption (Iceland) with a destructive-margin composite volcano (Merapi).",
          "Which hazard can an earthen wall realistically steer, and which hazard surges right over it?",
        ],
        explanation:
          "Diversion embankments can redirect slow-moving basaltic lava flows (like Heimaey 1973), whereas composite volcanoes like Mount Merapi produce 100+ km/h pyroclastic flows and airborne tephra clouds that surge right over earth walls. Confusing shield-volcano lava engineering with composite-volcano protection is a major exam pitfall.",
      },
      {
        id: "volcanoes-living-with-risk-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "predict-prepare-volcanoes",
        question:
          "Why do hazard geographers insist that long-term **land-use zoning** in historic lahar valleys is still essential even where emergency evacuation plans work well?",
        options: [
          "Land-use zoning prevents composite magma chambers from forming gas",
          "Zoning keeps permanent homes out of channels threatened by lahars for years",
          "Evacuation plans work only for tourists and never protect local farmers",
          "Hazard zoning stops fine glassy ash from reaching international jets",
        ],
        answerIndex: 1,
        hints: [
          "Think about how long post-eruption lahar danger persists after emergency shelters close and people return home.",
          "Can you evacuate an entire river valley every single monsoon afternoon for five years?",
        ],
        explanation:
          "While emergency evacuation saves lives during the climax eruption, loose volcanic ash fuels deadly secondary lahars during heavy monsoon rains for years afterwards; banning permanent housing in mapped river channels permanently cuts exposure and property loss. Zoning manages human exposure rather than stopping magma or airborne ash plumes.",
      },
    ],
  },
  {
    id: "volcanoes-living-with-risk-m6",
    title: "MCQ Paper 6: Synthesis, Quantitative Skills & Decision-Making",
    questions: [
      {
        id: "volcanoes-living-with-risk-m6-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shield-vs-composite",
        question:
          "Two volcanoes both stand 2,500 m tall. Volcano P has a 9.5 km base diameter (28° flanks), while Volcano Q has a 75 km base diameter (4° flanks). Why is Volcano Q's base so much wider?",
        options: [
          "Volcano Q sits on a conservative fault that stretched its rock sideways",
          "Volcano P suffered constant monsoon rain washing away its lower slopes",
          "Volcano Q erupted cooler high-silica magma that piled vertically upward",
          "Volcano Q erupted low-viscosity basalt that flowed far before solidifying",
        ],
        answerIndex: 3,
        hints: [
          "Compare the flank angles: 28° matches a composite cone, whereas 4° matches a broad shield.",
          "Link runny basaltic lava's horizontal travel distance to base diameter.",
        ],
        explanation:
          "Volcano Q's 4° slopes and vast 75 km base diameter indicate a shield volcano built by runny, low-viscosity basaltic lava flowing far horizontally before cooling, whereas Volcano P's 28° flanks reflect sticky high-silica lava cooling close to the vent. Students sometimes reverse silica viscosity and wrongly attribute wide bases to cooler high-silica magma.",
      },
      {
        id: "volcanoes-living-with-risk-m6-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "volcanic-hazards",
        question:
          "During the 2010 Mount Merapi eruption, 353 people died while approximately 350,000 residents were evacuated. Roughly what percentage of the 350,000 evacuated total does 353 represent?",
        options: [
          "About 0.01%",
          "About 0.1%",
          "About 1%",
          "About 10%",
        ],
        answerIndex: 1,
        hints: [
          "Estimate using rounded figures: 350 ÷ 350,000 = 1 ÷ 1,000 = 0.001.",
          "Convert the decimal 0.001 into a percentage by multiplying by 100.",
        ],
        explanation:
          "353 ÷ 350,000 ≈ 0.00101, and multiplying by 100 gives approximately 0.1% — highlighting how effective monitoring and evacuation dramatically limited fatalities. Answering 1% or 0.01% reflects a tenfold place-value slip when converting decimals to percentages.",
      },
      {
        id: "volcanoes-living-with-risk-m6-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "why-live-near-volcanoes",
        question:
          "A Sicilian orchard on Mount Etna's weathered volcanic slopes yields 31 tonnes of blood oranges per hectare, versus 20 tonnes per hectare on nearby non-volcanic land. What is the percentage increase?",
        options: [
          "35%",
          "45%",
          "55%",
          "155%",
        ],
        answerIndex: 2,
        hints: [
          "Find the extra yield first: 31 − 20 = 11 tonnes/ha.",
          "Divide the gain (11) by the original non-volcanic yield (20), then multiply by 100.",
        ],
        explanation:
          "Yield gain = 31 − 20 = 11 tonnes/ha, and percentage increase = ({{11 / 20}}) × 100 = 55%. Choosing 155% is the classic trap of computing ({{31 / 20}}) × 100 without subtracting the 100% starting baseline, while 35% mistakenly divides 11 by 31 instead of the original 20.",
      },
      {
        id: "volcanoes-living-with-risk-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "predict-prepare-volcanoes",
        question:
          "At a monitored stratovolcano, harmonic tremors rise from 12 to 260 per hour over 7 days while SO₂ jumps from 300 to 1,650 tonnes/day and flanks swell +8 cm. What is the top priority response?",
        options: [
          "Escalate to Warning/Evacuate and enforce the hazard exclusion zone",
          "Lower the alert scale to Normal because escaping SO₂ relieves all danger",
          "Build a new concrete sabo dam across the summit crater that evening",
          "Wait until pyroclastic flows reach the river valley before warning towns",
        ],
        answerIndex: 0,
        hints: [
          "Notice that three independent S-T-G-T instruments are escalating rapidly at the exact same time.",
          "Once a pyroclastic flow begins moving at 100+ km/h, is there still time to start evacuating?",
        ],
        explanation:
          "Simultaneous surges across seismometers, gas spectrometers, and tiltmeters provide high-confidence confirmation of rapidly ascending magma, requiring immediate escalation to Warning/Evacuate and exclusion-zone enforcement. Waiting until pyroclastic flows begin is fatal, and spiking SO₂ alongside tremors and bulging signals rising magma — not harmless pressure relief.",
      },
      {
        id: "volcanoes-living-with-risk-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shield-vs-composite",
        question:
          "A volcano inland from a deep South American oceanic trench erupts 68% silica magma at 850 °C violently every 90 years. Which named volcano belongs to the **same** volcano type?",
        options: [
          "Mauna Loa in Hawaii",
          "Mount Fuji in Japan",
          "Kīlauea in Hawaii",
          "Skjaldbreiður in Iceland",
        ],
        answerIndex: 1,
        hints: [
          "Trench setting, 68% silica, cooler 850 °C magma, and infrequent violent blasts all identify a composite volcano.",
          "Eliminate all shield volcanoes located on Hawaiian hotspots or Iceland's constructive ridge.",
        ],
        explanation:
          "High-silica (68%), cooler magma at 850 °C inland from a subduction trench defines a composite stratovolcano — the exact same class as Mount Fuji (Japan), Mount Merapi, and Mount Vesuvius. Mauna Loa, Kīlauea, and Skjaldbreiður are all low-silica basaltic shield volcanoes.",
      },
      {
        id: "volcanoes-living-with-risk-m6-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "volcanic-hazards",
        question:
          "A riverside town sits 24 km below an active stratovolcano. A pyroclastic flow races downhill at 120 km/h, while a lahar follows the same 24 km channel at 48 km/h. How many **more** minutes does the lahar take to arrive?",
        options: [
          "12 minutes",
          "30 minutes",
          "42 minutes",
          "18 minutes",
        ],
        answerIndex: 3,
        hints: [
          "Find each travel time separately in minutes using (distance ÷ speed) × 60.",
          "Pyroclastic flow: (24 ÷ 120) × 60 = 12 min; lahar: (24 ÷ 48) × 60 = 30 min — now find the difference!",
        ],
        explanation:
          "The pyroclastic flow takes ({{24 / 120}}) × 60 = 12 minutes, whereas the lahar takes ({{24 / 48}}) × 60 = 30 minutes, so the lahar takes 30 − 12 = 18 minutes longer. Choosing 12 or 30 gives only one hazard's travel time, while 42 mistakenly adds both times together instead of subtracting.",
      },
      {
        id: "volcanoes-living-with-risk-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "why-live-near-volcanoes",
        question:
          "An Icelandic town contains 4,000 homes, and 88% of them receive piped geothermal district heating. How many homes in the town are heated geothermally?",
        options: [
          "3,520 homes",
          "3,200 homes",
          "480 homes",
          "3,880 homes",
        ],
        answerIndex: 0,
        hints: [
          "Calculate 88% of 4,000 by multiplying 0.88 × 4,000.",
          "Or find 12% of 4,000 (480 non-geothermal homes) and subtract 480 from 4,000.",
        ],
        explanation:
          "0.88 × 4,000 = 3,520 homes heated by geothermal energy, matching Iceland's national figure of roughly 85–90%. Answering 480 gives the remaining 12% NOT heated geothermally, while 3,880 mistakenly subtracts 120 instead of 12% of 4,000.",
      },
      {
        id: "volcanoes-living-with-risk-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "predict-prepare-volcanoes",
        question:
          "An observatory has budget to install its first **tiltmeter** on an active composite volcano. Where should engineers mount it to measure magma inflation accurately?",
        options: [
          "Floating on top of a windy crater lake to record waves",
          "Sixty kilometres away on a flat coastal sandy beach",
          "Bolted into solid bedrock on the volcano's flank slope",
          "Buried inside loose riverbed mud beside a valley bridge",
        ],
        answerIndex: 2,
        hints: [
          "Recall how a tiltmeter works: like a hyper-sensitive spirit level detecting rock slope angle changes.",
          "Which surface actually tilts outward stably when an underground magma chamber swells?",
        ],
        explanation:
          "Tiltmeters must be bolted firmly onto solid bedrock on the volcano's flank so they capture subtle outward slope tilting caused by inflating magma underneath. Mounting a tiltmeter in loose river mud, floating water, or 60 km away on a beach would measure erosion or nothing at all instead of chamber swelling.",
      },
      {
        id: "volcanoes-living-with-risk-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shield-vs-composite",
        question:
          "A student writes: *'Composite volcanoes have steep cones because their basaltic lava is extremely hot and erupts frequently.'* Which revision corrects ALL THREE errors?",
        options: [
          "Change steep to flat, basaltic to muddy, and frequently to daily",
          "Keep basaltic lava, change hot to freezing, and keep frequent blasts",
          "Keep steep cones and frequent blasts, but change lava to limestone",
          "Change basaltic to viscous acidic lava, hot to cooler, and frequently to infrequently",
        ],
        answerIndex: 3,
        hints: [
          "Check each claim against the composite column of the guide's comparison table.",
          "Composite magma is high-silica/acidic (not basaltic), cooler at 800–950 °C (not 1,200 °C), and erupts infrequently.",
        ],
        explanation:
          "Composite cones are steep because their **viscous acidic/andesitic** (not basaltic) magma is **cooler** at ~800–950 °C and erupts **infrequently** (with alternating ash layers), cooling close to the vent. Leaving 'basaltic' or 'frequently' uncorrected mixes shield traits into a composite explanation.",
      },
      {
        id: "volcanoes-living-with-risk-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "volcanic-hazards",
        question:
          "Which pairing matches one **local primary hazard** near the crater with one **global-scale secondary impact** of a huge explosive eruption?",
        options: [
          "Flat-roof collapse near town, and slow basalt rivers reaching nearby coasts",
          "Volcanic bombs hitting near the vent, and stratospheric SO₂ cooling Earth ~0.5 °C",
          "Glacier-melt lahars burying valleys, and toxic CO₂ pooling inside cellars",
          "Regional rice crop failure, and six-day European airspace flight bans",
        ],
        answerIndex: 1,
        hints: [
          "Check TWO conditions: first item must be local AND primary; second item must be global AND secondary.",
          "Remember Mount Pinatubo (1991) injecting SO₂ aerosols into the stratosphere to cool global climate.",
        ],
        explanation:
          "Volcanic bombs (tephra) strike locally straight from the vent (local primary), whereas stratospheric SO₂ aerosols reflecting sunlight to cool global average temperatures by ~0.5 °C for 1–2 years represent a global secondary impact. Other choices pair two secondary hazards together or place a secondary hazard first.",
      },
      {
        id: "volcanoes-living-with-risk-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "why-live-near-volcanoes",
        question:
          "Why is geothermal heating far more dependable than rooftop solar panels for warming Icelandic homes during December and January?",
        options: [
          "Solar panels melt rapidly whenever Iceland's cold winter winds blow",
          "Iceland receives 24 hours of direct overhead sunlight in December",
          "Underground volcanic heat provides continuous 24/7 energy despite winter darkness",
          "Geothermal steam works exclusively when outdoor air drops below freezing",
        ],
        answerIndex: 2,
        hints: [
          "Think about how few daylight hours sub-Arctic Iceland gets in mid-winter.",
          "Does magma deep beneath the Mid-Atlantic Ridge turn off when the sun sets?",
        ],
        explanation:
          "Underground volcanic heat flows continuously 24 hours a day all year round, supplying reliable winter district heating through Iceland's dark sub-Arctic December and January when solar output is minimal. Geothermal heat is independent of outdoor air temperature or sunlight rather than requiring freezing air to work.",
      },
      {
        id: "volcanoes-living-with-risk-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "predict-prepare-volcanoes",
        question:
          "Over 24 hours, a volcano seismometer logs harmonic tremors climbing from 25 per hour to 115 per hour. What is the percentage increase in tremors per hour?",
        options: [
          "360%",
          "460%",
          "90%",
          "260%",
        ],
        answerIndex: 0,
        hints: [
          "Calculate the absolute increase first: 115 − 25 = 90 tremors per hour.",
          "Divide the increase (90) by the original count (25), then multiply by 100.",
        ],
        explanation:
          "Increase = 115 − 25 = 90 tremors/hr, so percentage increase = ({{90 / 25}}) × 100 = 3.6 × 100 = 360%. Answering 460% forgets to subtract the original 100% baseline ({{115 / 25}} × 100), while 90% confuses the raw numerical rise (90) with a percentage.",
      },
      {
        id: "volcanoes-living-with-risk-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "shield-vs-composite",
        question:
          "Hawaii's active shield volcanoes (Mauna Loa and Kīlauea) sit thousands of kilometres from any tectonic plate margin. What geological feature feeds their runny basalt?",
        options: [
          "Two continental plates colliding head-on in the central Pacific",
          "A conservative transform fault sliding sideways through Polynesia",
          "A rising mantle-plume hotspot melting low-silica basalt mid-plate",
          "A deep destructive ocean trench subducting wet continental granite",
        ],
        answerIndex: 2,
        hints: [
          "Recall the two tectonic settings where shield volcanoes form: constructive margins AND one mid-plate setting.",
          "Which rising column of extra-hot mantle rock pierces the middle of the Pacific Plate?",
        ],
        explanation:
          "Hawaii sits above an intraplate mantle-plume hotspot, where rising superheated mantle material melts into low-silica basaltic magma to build giant shield volcanoes far from plate edges. A common exam mistake is claiming volcanoes can ONLY exist along plate boundaries.",
      },
      {
        id: "volcanoes-living-with-risk-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "volcanic-hazards",
        question:
          "Nevado del Ruiz produced only a moderate explosive eruption in 1985, yet roughly 23,000 people died in Armero. What crucial geographical lesson does this prove?",
        options: [
          "Moderate eruptions are completely harmless beyond 5 km from craters",
          "Only massive super-eruptions can ever trigger deadly valley hazards",
          "Slow basaltic lava flows travel 45 km across Andean valleys at night",
          "Small eruptions can unleash massive lahars if heat melts summit ice",
        ],
        answerIndex: 3,
        hints: [
          "Notice the contrast between the moderate eruption size and the enormous death toll 45 km downstream.",
          "What enormous frozen water store capped Nevado del Ruiz's high Andean peak?",
        ],
        explanation:
          "Even a relatively moderate eruption can become catastrophic if hot pyroclastic material rapidly melts a snow- or glacier-capped summit, launching giant secondary lahars down narrow populated river valleys — as happened 45 km away in Armero. Judging volcanic risk solely by eruption size overlooks dangerous water-and-topography multipliers.",
      },
      {
        id: "volcanoes-living-with-risk-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "why-live-near-volcanoes",
        question:
          "A Javanese farm harvests 3 rice crops per year on volcanic soil (worth $900 each), versus 1 crop per year on distant clay land (worth $950). How much **more** gross annual income does the volcanic farm earn?",
        options: [
          "$50 per year",
          "$1,750 per year",
          "$1,850 per year",
          "$2,700 per year",
        ],
        answerIndex: 1,
        hints: [
          "First find the volcanic farm's total annual revenue: 3 harvests × $900.",
          "Subtract the non-volcanic farm's single annual harvest ($950) from $2,700.",
        ],
        explanation:
          "The volcanic farm earns 3 × $900 = $2,700/year, which is $2,700 − $950 = $1,750/year more than the non-volcanic farm — illustrating why multi-cropping volcanic soils strongly attract farming families. Choosing $2,700 forgets to subtract the alternative farm's $950, while $50 mistakenly compares only a single harvest ($950 − $900).",
      },
      {
        id: "volcanoes-living-with-risk-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "predict-prepare-volcanoes",
        question:
          "A low-income rural district below an active stratovolcano has a tight hazard budget and must fund ONE top priority to save the most lives. Which choice is most effective?",
        options: [
          "Hazard valley maps linked to monitoring alerts and rehearsed evacuations",
          "A 5-metre concrete wall built to block 700 °C pyroclastic flows",
          "Paving luxury sightseeing trails directly up to the active lava dome",
          "Spraying river water onto composite ash clouds to turn them into soil",
        ],
        answerIndex: 0,
        hints: [
          "Remember what actually saved over 350,000 residents at Mount Merapi in 2010 and 20,000 at Pinatubo in 1991.",
          "Check whether engineering walls or spraying water can stop explosive composite hazards.",
        ],
        explanation:
          "Combining clear hazard maps, shared monitoring alert levels, and rehearsed community evacuation routes saves far more lives per dollar around explosive stratovolcanoes than expensive concrete barriers (which cannot stop fast pyroclastic flows) or risky crater tourism.",
      },
      {
        id: "volcanoes-living-with-risk-m6-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shield-vs-composite",
        question:
          "Which row correctly pairs magma type, approximate silica percentage, and resulting volcano landform?",
        options: [
          "Basaltic magma · 65–70% silica · steep 30° stratovolcano cone",
          "Basaltic magma · ~50% silica · broad 2°–10° shield volcano",
          "Andesitic magma · ~50% silica · wide flat mid-ocean shield",
          "Rhyolitic magma · ~20% silica · gentle effusive hotspot dome",
        ],
        answerIndex: 1,
        hints: [
          "Recall the guide's silica benchmarks: basaltic is ~50% silica; andesitic/acidic is ~60–70% silica.",
          "Check that BOTH the silica percentage AND the slope angle match the magma name.",
        ],
        explanation:
          "Basaltic magma contains roughly 50% silica (low viscosity) and spreads into broad 2°–10° shield volcanoes, whereas andesitic/acidic magma contains roughly 60–70% silica (high viscosity) and forms steep 25°–35° composite cones. Pairing basaltic magma with 65–70% silica or steep cones scrambles the core magma-chemistry link.",
      },
      {
        id: "volcanoes-living-with-risk-m6-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "volcanic-hazards",
        question:
          "Field mapping after a composite eruption measures ash depths of 90 cm at 4 km east, 18 cm at 25 km east, and 2 cm at 120 km east, but only 1 cm at 10 km west. What explains this pattern?",
        options: [
          "Basaltic lava flowed exclusively uphill towards the western ridge",
          "Heavy volcanic bombs floated 120 km east while fine dust dropped west",
          "Eastward prevailing winds blew fine ash downwind while coarse tephra fell near the vent",
          "Volcanic craters can eject solid ash strictly along flat eastern valleys",
        ],
        answerIndex: 2,
        hints: [
          "Notice two geographic trends in the numbers: much deeper ash to the east than west, and thinning steadily with distance.",
          "How do prevailing winds and particle weight interact inside an explosive ash plume?",
        ],
        explanation:
          "Prevailing winds blowing eastward stretched the ash plume over 120 km downwind, while gravity dropped heavier tephra rapidly near the crater (90 cm at 4 km) and carried finer glass shards further away (2 cm at 120 km). Reversing bomb and dust distances contradicts gravity sorting of tephra.",
      },
      {
        id: "volcanoes-living-with-risk-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "why-live-near-volcanoes",
        question:
          "Hundreds of thousands of residents live around Catania on Mount Etna's lower slopes despite frequent eruptions. Which combination best explains this sustained density?",
        options: [
          "Rich weathered soils for fruit/wine, tourism jobs, family roots, and monitoring",
          "Complete absence of volcanic hazards combined with zero local earthquake risk",
          "Government laws banning Sicilians from farming anywhere outside lava zones",
          "Free basalt barriers blocking every ash plume from ever leaving the crater",
        ],
        answerIndex: 0,
        hints: [
          "Remember that human settlement near volcanoes reflects BOTH economic pull factors AND social/monitoring factors.",
          "Recall Etna's famous agricultural products (blood oranges, pistachios, wine) and HIC monitoring resilience.",
        ],
        explanation:
          "Catania thrives on Mount Etna's lower slopes due to a combination of mineral-rich weathered soils (producing prized blood oranges, pistachios, and wine), strong tourism income, multi-generational family ties, and well-funded Italian monitoring and insurance systems. Claiming Etna poses zero hazard ignores its active eruptions.",
      },
      {
        id: "volcanoes-living-with-risk-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "predict-prepare-volcanoes",
        question:
          "After 14 cm of dry volcanic ash settles on a town's flat concrete roofs, weather radar forecasts a heavy monsoon storm within six hours. What is the urgent safety priority?",
        options: [
          "Leave dry ash undisturbed on flat roofs to insulate rooms from rain",
          "Open all windows wide so monsoon gusts blow glassy dust through homes",
          "Shelter residents inside flat-roofed basements to watch the rainstorm",
          "Safely clear roofs or evacuate flat buildings before wet ash causes collapse",
        ],
        answerIndex: 3,
        hints: [
          "Recall how rain transforms 10–15 cm of dry volcanic rock ash into a >200 kg/m² wet concrete-like load.",
          "Think of Mount Pinatubo in 1991 when Typhoon Yunya hit during ashfall.",
        ],
        explanation:
          "Once rain saturates 10–15 cm of dense crushed-rock volcanic ash, roof weight skyrockets past 200 kg/m² and flat roofs can buckle suddenly — so safely clearing ash (wearing masks) or evacuating flat-roofed buildings before rain arrives is vital. Sheltering inside flat-roofed structures or basements adds both roof-collapse and dense CO₂ pooling dangers.",
      },
    ],
  },
];
