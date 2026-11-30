import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // PAPER P3 — Written Paper 3: Mitigation Technologies, Farming & Urban Adaptation
  // =========================================================================
  {
    id: "solving-climate-crisis-p3",
    title: "Written Paper 3: Mitigation Technologies, Farming & Urban Adaptation",
    questions: [
      {
        id: "solving-climate-crisis-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "mitigation-strategies",
        marks: 2,
        question: "Define 'net-zero emissions' and explain why achieving it still allows tiny residual emissions from sectors such as aviation or cement.",
        hints: [
          "Think of the equation Human GHG Emissions − Carbon Removals = 0.",
          "Explain how hard-to-abate industries are balanced by natural or engineered carbon sinks.",
        ],
        modelAnswer:
          "Net zero is achieved when human greenhouse gas output is cut as close to zero as possible and any tiny remaining emissions are balanced by an equal amount of carbon removal, so net additions to the atmosphere equal zero. Because hard-to-abate activities like long-haul flight and limestone cement making cannot easily eliminate every last molecule of CO₂, those small remainders can be offset through equivalent carbon sinks such as forests, mangroves or deep geological CCS.",
        markScheme: [
          {
            point: "Defines net zero accurately: slashing emissions deeply and balancing any remaining output with equivalent carbon removal (Emissions − Removals = 0).",
            keywords: ["carbon removal", "balanced", "equal", "as close to zero", "offset"],
          },
          {
            point: "Explains hard-to-abate sectors (aviation/cement) leave small unavoidable remainders balanced by sinks or CCS.",
            keywords: ["hard-to-abate", "sinks", "ccs", "unavoidable", "remainders", "forests"],
          },
        ],
        commonError: "Claiming net zero requires shutting down all electricity and emitting literally zero CO₂ anywhere, overlooking the balancing role of carbon removals for hard-to-abate industry.",
      },
      {
        id: "solving-climate-crisis-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "mitigation-strategies",
        marks: 2,
        question: "Distinguish between afforestation and reforestation, and state one shared environmental co-benefit of both carbon-sink strategies.",
        hints: [
          "Compare whether the target land recently held forest cover or not.",
          "Add a co-benefit beyond storing CO₂ — such as biodiversity habitats or local cooling.",
        ],
        modelAnswer:
          "Afforestation creates a new woodland by planting trees on land that has not recently been forested, whereas reforestation replants trees on land where forests were previously cleared. Beyond absorbing CO₂ cheaply through photosynthesis, both nature-based approaches restore wildlife biodiversity, shelter native habitats and help cool surrounding air.",
        markScheme: [
          {
            point: "Clearly distinguishes afforestation (planting on land not recently forested) from reforestation (replanting cleared woodland).",
            keywords: ["not recently", "cleared", "previously", "replants"],
          },
          {
            point: "Identifies a valid shared co-benefit (photosynthesis CO₂ uptake, restoring biodiversity/habitats or local cooling).",
            keywords: ["biodiversity", "habitats", "photosynthesis", "wildlife", "cool"],
          },
        ],
        commonError: "Using afforestation and reforestation as identical synonyms instead of contrasting previously unforested land with recently cleared forest land.",
      },
      {
        id: "solving-climate-crisis-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "mitigation-strategies",
        marks: 3,
        question: "Explain why cutting methane (CH₄) delivers rapid near-term climate relief compared with cutting CO₂ alone, and describe two practical agricultural innovations that reduce methane.",
        hints: [
          "Compare methane's atmospheric lifespan (~12 years) and 20-year heat-trapping strength (~80× CO₂) against CO₂ lasting centuries.",
          "Consider the two biggest farm sources of methane: ruminant cattle and flooded rice paddies.",
          "Name the specific cattle-feed supplement and rice-field irrigation technique from the guide.",
        ],
        modelAnswer:
          "Although CO₂ builds up in air for centuries, methane breaks down after roughly 12 years yet traps around 80 times more heat per tonne over a 20-year span — meaning steep CH₄ cuts cool the warming curve within this very decade. On farms, adding small quantities of red seaweed to cattle feed sharply suppresses enteric methane burped by livestock. In addition, using alternate wetting and drying in rice paddies periodically drains waterlogged mud so oxygen suppresses anaerobic methane-producing bacteria.",
        markScheme: [
          {
            point: "Explains methane's short lifespan (~12 years) and strong near-term warming potency (~80× CO₂ over 20 years) giving fast cooling this decade.",
            keywords: ["12 years", "80", "short-lived", "decade", "20-year", "breaks down"],
          },
          {
            point: "Describes cattle methane reduction (adding red seaweed to cattle feed, or shifting from beef to plant-rich diets since beef emits 15–30× lentils/tofu).",
            keywords: ["red seaweed", "seaweed", "cattle feed", "plant-rich", "lentils", "tofu"],
          },
          {
            point: "Describes rice paddy methane reduction via alternate wetting and drying (draining flooded soil to curb anaerobic bacteria).",
            keywords: ["alternate wetting", "rice paddies", "anaerobic", "drains", "oxygen"],
          },
        ],
        commonError: "Reversing the atmospheric lifetimes of the two gases by claiming methane persists for centuries while CO₂ disappears within a decade.",
      },
      {
        id: "solving-climate-crisis-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "mitigation-strategies",
        marks: 3,
        question: "Explain how electrifying transport and improving building energy efficiency work together to speed up a country's transition to clean energy.",
        hints: [
          "Explain how EVs, MRT rail and cycling lanes cut transport CO₂ and clean up urban air.",
          "Name specific building efficiency tools (LEDs, insulation, smart district cooling, efficient air-con).",
          "Connect the two: why does cutting wasted electricity make powering EVs from renewables faster?",
        ],
        modelAnswer:
          "Switching petrol cars, buses and freight to electric motors — while expanding high-capacity MRT rail and cycling lanes — removes tailpipe CO₂ and toxic exhaust fumes while cutting energy used per passenger. Simultaneously, installing LED lighting, building insulation, high-efficiency air conditioners and smart district cooling slashes wasted electricity demand across homes and offices. Because total power demand shrinks, far fewer solar farms, wind turbines and grid batteries are needed to reach 100% clean electricity, making every electric vehicle and train cleaner much faster.",
        markScheme: [
          {
            point: "Explains transport electrification/shift (EVs, MRT/rail, cycling) cuts tailpipe CO₂, urban air pollution and energy per passenger.",
            keywords: ["tailpipe", "mrt", "cycling", "exhaust", "per passenger", "electric motors"],
          },
          {
            point: "Identifies concrete building efficiency measures (LED lighting, insulation, smart district cooling, efficient air-con) reducing energy waste.",
            keywords: ["led", "insulation", "district cooling", "air conditioners", "wasted"],
          },
          {
            point: "Explains the synergy: lower total power demand means fewer solar/wind farms and batteries are needed to decarbonise grids powering EVs.",
            keywords: ["fewer solar", "lower", "shrinks", "batteries", "100% clean", "faster"],
          },
        ],
        commonError: "Assuming EVs automatically eliminate all carbon emissions even on coal-heavy grids, without linking transport electrification to cleaner power supply and demand reduction.",
      },
      {
        id: "solving-climate-crisis-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "adaptation-strategies",
        marks: 3,
        question: "Explain how a Dutch-style polder protects low-lying coastal land from sea-level rise, and explain why Singapore adopted polder engineering at Pulau Tekong.",
        hints: [
          "Describe the two essential engineered parts of every polder (outer barrier + internal drainage).",
          "Connect to the Netherlands where roughly a third of the country sits below sea level.",
          "Explain what scarce, expensive construction material polders help Singapore conserve at Pulau Tekong.",
        ],
        modelAnswer:
          "A polder consists of low-lying reclaimed land surrounded by raised outer embankments called dikes that physically hold back high tides and storm surges. Because the interior ground sits lower than sea level, mechanical drainage pumps and internal drains continuously remove rainfall and seepage to keep the land dry — an engineering system perfected in the Netherlands, where about one-third of the country lies below sea level. Singapore pioneered this method at Pulau Tekong because keeping reclaimed land lower behind dikes drastically reduces the enormous volume of imported fill sand needed compared with traditional reclamation.",
        markScheme: [
          {
            point: "Describes outer dikes enclosing low-lying reclaimed land to block high tides and storm surges.",
            keywords: ["dikes", "embankments", "reclaimed", "tides", "storm surges"],
          },
          {
            point: "Explains internal mechanical drainage pumps keeping the low-lying interior dry (citing Netherlands context).",
            keywords: ["pumps", "drainage", "dry", "netherlands", "one-third"],
          },
          {
            point: "Explains Singapore's advantage at Pulau Tekong: saving massive volumes of imported fill sand compared with raising all land above sea level.",
            keywords: ["fill sand", "sand", "reduces", "traditional reclamation", "imported"],
          },
        ],
        commonError: "Describing a polder simply as a taller sea wall or floating island, omitting both the enclosing dikes and the mechanical pumps that drain interior water.",
      },
      {
        id: "solving-climate-crisis-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "adaptation-strategies",
        marks: 4,
        question: "With reference to two named regions, explain how crop biotechnology and water-saving irrigation help rural farmers adapt to hotter droughts and coastal salinisation.",
        hints: [
          "Name the semi-arid African region growing drought-tolerant maize/millet.",
          "Name the South Asian river-delta country growing salt-tolerant rice.",
          "Contrast open-channel flood irrigation evaporation losses with drip irrigation efficiency (50–70% water cut).",
          "Link these adaptations to protecting rural harvests and food security.",
        ],
        modelAnswer:
          "In the semi-arid Sahel, plant breeders use selective breeding and GM biotechnology to produce drought-tolerant maize and millet that still yield grain during hotter, longer dry spells. Along low-lying brackish coasts of Bangladesh, salt-tolerant rice varieties survive seawater intrusion caused by rising seas and cyclone surges. To stretch scarce freshwater further, farmers replace open flood channels — where roughly half the water evaporates in tropical heat — with drip irrigation pipes that release droplets slowly straight to plant roots, cutting water demand by 50–70%. Together, resilient seeds and efficient watering protect rural harvests, incomes and local food security.",
        markScheme: [
          {
            point: "Explains drought-tolerant GM/selectively bred maize or millet helping farmers cope with dry spells in the Sahel.",
            keywords: ["sahel", "maize", "millet", "drought-tolerant", "dry spells"],
          },
          {
            point: "Explains salt-tolerant rice enabling harvests on brackish, seawater-intruded coastal soils in Bangladesh.",
            keywords: ["bangladesh", "salt-tolerant", "rice", "brackish", "seawater"],
          },
          {
            point: "Explains drip irrigation piping water straight to crop roots, cutting evaporation waste by 50–70% versus open flood channels.",
            keywords: ["drip irrigation", "roots", "50–70%", "50-70%", "evaporates", "flood channels"],
          },
          {
            point: "Links resilient crops and water conservation directly to maintaining harvests, farm incomes and food security.",
            keywords: ["food security", "harvests", "incomes", "yield"],
          },
        ],
        commonError: "Writing vaguely that farmers 'use better crops and save water' without naming the Sahel and Bangladesh or explaining how drip irrigation slashes 50–70% evaporation waste.",
      },
      {
        id: "solving-climate-crisis-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "adaptation-strategies",
        marks: 4,
        question: "Using the case study of Bangladesh, explain why early-warning systems and community shelters have saved hundreds of thousands of lives compared with relying on physical coastal walls alone.",
        hints: [
          "Quote Bangladesh's exact historical comparison (1970 Cyclone Bhola vs comparable modern cyclones).",
          "Explain the technology AND human volunteer chain that delivers alerts to coastal villages.",
          "Describe the elevated physical refuges villagers evacuate into before storm surges arrive.",
          "Evaluate cost-effectiveness for a low-income delta nation versus building endless concrete walls.",
        ],
        modelAnswer:
          "When Cyclone Bhola struck coastal Bangladesh in 1970, more than 300,000 people died; by contrast, comparable modern cyclones have caused fewer than 100 deaths. This transformation rests on satellite and weather-radar storm tracking linked to rapid SMS alerts and roughly 76,000 trained community volunteers using megaphones to reach remote villages hours before landfall. Warned families then evacuate safely into thousands of elevated concrete cyclone shelters built above storm-surge height. For a low-income delta nation, this preparedness network costs a tiny fraction of monumental concrete sea walls while protecting millions immediately.",
        markScheme: [
          {
            point: "Quotes accurate Bangladesh mortality drop: >300,000 deaths in 1970 (Cyclone Bhola) cut to <100 in modern comparable cyclones.",
            keywords: ["300,000", "1970", "bhola", "100", "fewer than 100"],
          },
          {
            point: "Explains early-warning chain: satellites/radar, SMS alerts and ~76,000 trained community volunteers with megaphones.",
            keywords: ["satellites", "radar", "sms", "76,000", "volunteers", "megaphones"],
          },
          {
            point: "Explains physical evacuation refuges: thousands of elevated concrete cyclone shelters above storm-surge height.",
            keywords: ["elevated", "shelters", "evacuate", "storm-surge"],
          },
          {
            point: "Explains cost-effectiveness advantage over massive hard sea walls for a low-income delta country.",
            keywords: ["fraction", "low-income", "cheaper", "cost", "delta"],
          },
        ],
        commonError: "Claiming satellites or warning networks physically weaken or deflect cyclones out to sea, rather than buying villagers vital hours to reach elevated shelters.",
      },
      {
        id: "solving-climate-crisis-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "adaptation-strategies",
        marks: 4,
        question: "Explain what geographers mean by 'maladaptation', and analyse two distinct real-world examples where an adaptation effort unintentionally worsens long-term climate risk.",
        hints: [
          "Define maladaptation clearly: an adaptation choice that backfires and increases harm or emissions over time.",
          "Example 1: think about surviving heatwaves using fossil-fuel-powered air conditioning.",
          "Example 2: think about what a steep concrete resort sea wall does to an unprotected neighbouring beach downdrift.",
          "Finish by noting how smarter passive or hybrid alternatives avoid these traps.",
        ],
        modelAnswer:
          "Maladaptation occurs when an action intended to cope with climate impacts backfires by raising greenhouse gas emissions or increasing vulnerability elsewhere over the long term. One clear example is coping with urban heatwaves solely through inefficient coal- or gas-powered air conditioning, which pumps extra waste heat onto city streets (intensifying the Urban Heat Island effect) while burning more fossil fuels that accelerate warming. A second example is building a rigid vertical concrete sea wall along a luxury resort beach: reflected wave energy and blocked sediment transport often accelerate erosion and flooding along unprotected neighbouring fishing villages downdrift. Pairing clean-powered passive cooling (shade trees, white roofs) or hybrid mangrove-dike defences avoids these self-defeating side effects.",
        markScheme: [
          {
            point: "Defines maladaptation accurately as an adaptation measure that backfires by increasing climate risk, emissions or vulnerability over time.",
            keywords: ["backfires", "worsens", "vulnerability", "long term", "increases"],
          },
          {
            point: "Analyses heatwave AC maladaptation: fossil-fuelled air conditioning dumps waste heat onto streets (worsening UHI) and emits extra CO₂.",
            keywords: ["air conditioning", "waste heat", "heat island", "fossil", "co2"],
          },
          {
            point: "Analyses coastal sea-wall maladaptation: rigid concrete reflects waves and blocks sand drift, accelerating erosion on unprotected downdrift beaches.",
            keywords: ["downdrift", "neighbouring", "neighboring", "erosion", "sediment", "reflect"],
          },
          {
            point: "Suggests avoiding maladaptation via smarter alternatives (passive cooling/clean power or hybrid mangrove-dike defences).",
            keywords: ["passive", "hybrid", "mangrove", "white roofs", "shade"],
          },
        ],
        commonError: "Equating maladaptation with doing nothing at all, rather than explaining how a poorly designed adaptation intervention actively makes warming or coastal damage worse.",
      },
      {
        id: "solving-climate-crisis-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "mitigation-strategies",
        marks: 5,
        question: "A coastal city uses 400,000 MWh of electricity each year, currently 100% coal (0.90 t CO₂/MWh). It shifts 50% to solar PV (0.05 t CO₂/MWh) and 25% to hydroelectricity (0.02 t CO₂/MWh), leaving 25% on coal. Calculate the total annual tonnes of CO₂ saved, and evaluate one limitation the city must manage for each new renewable source.",
        hints: [
          "Split 400,000 MWh by share: 50% = 200,000 MWh to solar; 25% = 100,000 MWh to hydro.",
          "Subtract each renewable's small lifecycle footprint from coal's 0.90 t/MWh before multiplying!",
          "Add both annual savings together carefully.",
          "State one realistic limitation of solar PV (intermittency/storage/land) and one limitation of large hydro dams (valley flooding/displacement).",
        ],
        modelAnswer:
          "Shifting 50% (200,000 MWh) from coal to solar PV saves {{0.90 - 0.05 = 0.85}} t CO₂/MWh, cutting {{200000 * 0.85 = 170000}} tonnes of CO₂ per year. Shifting 25% (100,000 MWh) from coal to hydroelectricity saves {{0.90 - 0.02 = 0.88}} t CO₂/MWh, cutting {{100000 * 0.88 = 88000}} tonnes of CO₂ per year. Combining both transitions saves {{170000 + 88000 = 258000}} tonnes of CO₂ annually (dropping total grid emissions from 360,000 t to 102,000 t). However, solar output is intermittent when skies cloud over or night falls, requiring grid-scale battery storage, smart grids and significant roof or land area. Meanwhile, building large hydroelectric dams can flood fertile river valleys, disrupt freshwater ecosystems and displace local riverside communities.",
        markScheme: [
          {
            point: "Calculates solar PV annual saving accurately: 200,000 MWh × (0.90 − 0.05) = 170,000 tonnes CO₂/year.",
            keywords: ["170000", "170,000", "0.85"],
          },
          {
            point: "Calculates hydroelectricity annual saving accurately: 100,000 MWh × (0.90 − 0.02) = 88,000 tonnes CO₂/year.",
            keywords: ["88000", "88,000", "0.88"],
          },
          {
            point: "Sums both correctly to find total annual CO₂ saved: 258,000 tonnes CO₂/year.",
            keywords: ["258000", "258,000"],
          },
          {
            point: "Evaluates a valid solar PV limitation (intermittent/variable supply needing battery storage or smart grids, or land demand).",
            keywords: ["intermittent", "battery", "storage", "cloudy", "night"],
          },
          {
            point: "Evaluates a valid hydroelectricity limitation (flooding fertile valleys, displacing communities or disrupting river ecosystems).",
            keywords: ["flood", "valleys", "displace", "communities", "ecosystems"],
          },
        ],
        commonError: "Ignoring the small lifecycle emissions of solar (0.05 t/MWh) and hydro (0.02 t/MWh) — which yields an inflated 270,000 tonnes saved instead of 258,000 tonnes.",
      },
      {
        id: "solving-climate-crisis-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "adaptation-strategies",
        marks: 6,
        question: "'Building ever-taller concrete sea walls and installing more air conditioners is the best way for tropical coastal cities to adapt to climate change.' Assess how far you agree with this statement, using named geographical examples.",
        hints: [
          "Open with a balanced thesis: reject relying solely on concrete walls and AC, advocating layered hybrid and nature-based urban resilience instead.",
          "Acknowledge where hard coastal engineering IS genuinely vital (dense urban ports: Marina Barrage, Thames Barrier, Pulau Tekong polder).",
          "Explain the drawbacks of bare walls and fossil-powered AC (escalating costs, downdrift erosion, maladaptation dumping waste heat and CO₂).",
          "Explain smarter coastal alternatives (mangroves cutting 50–70% wave energy + blue carbon, East Coast Long Island ~800 ha barrier + reservoir, Maldives Hulhumalé raised land).",
          "Explain smarter urban heat/flood adaptation (sponge cities like Bishan–Ang Mo Kio Park +40% flood storage, cool white roofs raising albedo, shade trees and wind corridors cutting UHI 2–4 °C).",
          "Conclude with a justified judgement combining layered adaptation with rapid mitigation.",
        ],
        modelAnswer:
          "I largely disagree: while hard coastal structures have a vital niche in dense ports, relying purely on taller concrete barriers and extra air conditioning is costly, narrow and risks severe maladaptation. On one hand, hard engineering such as Singapore's Marina Barrage, London's Thames Barrier and Pulau Tekong's pumped polder delivers instant, compact flood protection where coastal land is too valuable or crowded for wide wetlands. Yet relying on bare walls alone brings escalating upgrade bills as seas climb and deflects wave erosion onto unprotected neighbouring beaches; likewise, cooling cities solely through fossil-powered AC dumps waste heat onto streets and pumps out extra CO₂. Far more effective coastal strategies pair nature-based buffers with multi-purpose engineering — such as planting coastal mangroves in front of shorter dikes (absorbing 50–70% of wave energy while storing blue carbon), raising elevated land like Hulhumalé (~2 m) in the Maldives, or reclaiming East Coast's ~800 ha Long Island to block surges while creating a freshwater reservoir and parks. Inland, tropical cities should replace rigid drains with sponge-city parks like Bishan–Ang Mo Kio Park (boosting flood storage by 40%), paint high-albedo white roofs, plant shade trees and design breezy wind corridors to cut Urban Heat Island temperatures passively by 2–4 °C. Overall, tropical coastal cities adapt best through layered hybrid engineering, sponge-city design and passive cooling — backed by rapid global mitigation so seas never overwhelm defences.",
        markScheme: [
          {
            point: "States a clear, balanced thesis rejecting sole reliance on bare sea walls and AC in favour of layered hybrid and nature-based adaptation.",
            keywords: ["disagree", "layered", "hybrid", "maladaptation"],
          },
          {
            point: "Credits where hard coastal engineering is essential for dense high-value cities, citing named examples (Marina Barrage, Thames Barrier, Maeslantkering or Pulau Tekong polder).",
            keywords: ["marina barrage", "thames barrier", "polder", "tekong", "compact"],
          },
          {
            point: "Critiques bare walls and AC: escalating costs, downdrift erosion and AC maladaptation (waste heat worsening UHI + extra CO₂).",
            keywords: ["downdrift", "erosion", "waste heat", "escalating", "extra co2"],
          },
          {
            point: "Explains superior multi-purpose/hybrid coastal solutions with named evidence (mangroves 50–70% waves + blue carbon, Long Island ~800 ha + reservoir, or Hulhumalé ~2 m).",
            keywords: ["mangroves", "blue carbon", "long island", "reservoir", "hulhumale", "50–70%", "50-70%"],
          },
          {
            point: "Explains sponge-city and passive urban cooling with evidence (Bishan–Ang Mo Kio Park +40% storage, white roofs/albedo, shade trees, wind corridors cutting UHI 2–4 °C).",
            keywords: ["bishan", "40%", "albedo", "white roofs", "wind corridors", "2–4", "2-4"],
          },
          {
            point: "Delivers a crisp concluding synthesis uniting layered adaptation with urgent global mitigation.",
            keywords: ["overall", "mitigation", "passive", "overwhelm", "sponge-city"],
          },
        ],
        commonError: "Writing a purely one-sided critique that dismisses all hard coastal engineering without recognising its compact protective role in dense ports like Marina Bay or London.",
      },
    ],
  },

  // =========================================================================
  // PAPER P4 — Written Paper 4: Paris Diplomacy, Climate Justice & Singapore Green Plan 2030
  // =========================================================================
  {
    id: "solving-climate-crisis-p4",
    title: "Written Paper 4: Paris Diplomacy, Climate Justice & Singapore Green Plan 2030",
    questions: [
      {
        id: "solving-climate-crisis-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "international-agreements",
        marks: 2,
        question: "Explain why Earth's atmosphere is described as a 'global commons' and how this creates the 'free-rider problem' in climate diplomacy.",
        hints: [
          "Ask whether CO₂ emitted by one nation stays inside its national borders.",
          "Compare who pays the cost of cutting emissions locally versus who enjoys the climate benefit globally.",
        ],
        modelAnswer:
          "Because greenhouse gases mix rapidly across every national border regardless of which country's factories or vehicles emitted them, all ~195 nations share one common atmosphere. This triggers the free-rider problem: climate stability benefits the entire planet, while the upfront cost of switching off fossil fuels is paid domestically — tempting individual nations to skip expensive cuts while still enjoying the warming reductions funded by cooperating countries.",
        markScheme: [
          {
            point: "Explains global commons: greenhouse gases mix across all borders so emissions anywhere warm the entire shared planet.",
            keywords: ["mix", "borders", "shared", "entire planet"],
          },
          {
            point: "Explains free-rider problem: local transition costs vs shared global benefits tempt nations to skip cuts while benefiting from others.",
            keywords: ["skip", "cost", "domestically", "cooperating", "enjoying", "tempt"],
          },
        ],
        commonError: "Treating air pollution as trapped inside each country's own borders rather than linking borderless CO₂ mixing directly to the temptation to free-ride.",
      },
      {
        id: "solving-climate-crisis-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "singapore-green-plan-action",
        marks: 2,
        question: "Distinguish between a pure mitigation measure and a dual 'win–win' measure inside the Singapore Green Plan 2030, giving one named Singapore example of each.",
        hints: [
          "Pure mitigation cuts emissions at the source (e.g. Energy Reset solar, EVs or carbon tax).",
          "A win–win measure in City in Nature both absorbs CO₂ AND cools streets or absorbs storm waves.",
        ],
        modelAnswer:
          "A pure mitigation policy targets greenhouse gas emissions directly without shielding streets from physical impacts — for instance, deploying ≥2 GWp of rooftop and Tengeh floating solar, raising Singapore's carbon tax or installing 60,000 EV charging points. By contrast, a dual 'win–win' policy cuts atmospheric CO₂ while simultaneously adapting neighbourhoods to climate hazards — such as planting 1 million more urban trees (absorbing CO₂ while shading pavements against Urban Heat Island temperatures) or restoring Sungei Buloh mangroves (storing blue carbon while damping 50–70% of storm-wave energy).",
        markScheme: [
          {
            point: "Defines and names a valid pure mitigation Singapore policy (≥2 GWp/Tengeh solar, rising carbon tax, 2030 EV mandate/60,000 chargers or 360 km MRT).",
            keywords: ["2 gwp", "tengeh", "carbon tax", "60,000", "360 km", "ev"],
          },
          {
            point: "Defines and names a valid dual win–win Singapore policy (1 million trees absorbing CO₂ + cooling urban heat, OR Sungei Buloh/Pulau Ubin mangroves storing blue carbon + damping waves).",
            keywords: ["1 million", "heat island", "sungei buloh", "pulau ubin", "mangroves", "blue carbon"],
          },
        ],
        commonError: "Citing coastal barriers such as Marina Barrage or Long Island as win–win mitigation measures, forgetting they are pure adaptation structures that do not reduce atmospheric CO₂.",
      },
      {
        id: "solving-climate-crisis-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "international-agreements",
        marks: 3,
        question: "Compare the design of the 1997 Kyoto Protocol with the 2015 Paris Agreement, explaining why Paris achieved near-universal ratification (~195 nations).",
        hints: [
          "Recall who received binding top-down caps under Kyoto (1997) and why key emitters opted out.",
          "Contrast that with Paris's bottom-up voluntary NDC system involving HICs, NEEs and LICs alike.",
          "Explain what accountability tools Paris used instead of courtroom fines (transparency + 5-year ratchet).",
        ],
        modelAnswer:
          "The 1997 Kyoto Protocol imposed rigid, top-down binding emissions caps exclusively on developed high-income countries, which led major emitters to opt out or refuse ratification and left rapidly growing economies outside the framework. By contrast, the 2015 Paris Agreement adopted a flexible bottom-up architecture inviting every country — HICs, NEEs and LICs — to design its own voluntary Nationally Determined Contribution (NDC) suited to its development level. By trading courtroom fines for legally transparent emissions reporting, 5-year Global Stocktakes (the ratchet mechanism) and diplomatic peer pressure, Paris won near-universal buy-in from roughly 195 parties.",
        markScheme: [
          {
            point: "Describes Kyoto Protocol's rigid top-down binding caps limited to developed HICs, causing major emitters to opt out.",
            keywords: ["top-down", "hics", "developed", "opt out", "binding"],
          },
          {
            point: "Describes Paris Agreement's bottom-up voluntary NDCs inviting all nations (HICs, NEEs and LICs) to set pledges suited to development levels.",
            keywords: ["bottom-up", "voluntary", "ndc", "development", "nees", "lics"],
          },
          {
            point: "Explains Paris replaced legal fines with transparent reporting, 5-year Global Stocktakes/ratchet and peer pressure to secure ~195 signatories.",
            keywords: ["transparent", "5-year", "stocktake", "ratchet", "peer pressure", "fines"],
          },
        ],
        commonError: "Writing that the Paris Agreement succeeded because it imposed tougher UN legal fines than Kyoto, when in fact Paris dropped punitive fines to achieve universal participation.",
      },
      {
        id: "solving-climate-crisis-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "international-agreements",
        marks: 3,
        question: "Distinguish between international adaptation finance and the COP27/COP28 Loss and Damage Fund, giving one concrete example of what each supports in vulnerable LICs or SIDS.",
        hints: [
          "Focus on timing and purpose: preparing *before* impacts strike vs recovering from *irreversible* harm.",
          "Quote the $100 billion+/year HIC finance pledge and give an adaptation example (e.g. drip irrigation, shelters, sea defences).",
          "Give a Loss and Damage example (submerged coastal villages, ruined delta farmland or storm devastation) and link to climate justice.",
        ],
        modelAnswer:
          "International adaptation finance — part of the $100 billion+/year HIC commitment — funds preventative projects that help LICs and SIDS prepare for expected climate hazards beforehand, such as installing drip irrigation in the Sahel, building cyclone shelters in Bangladesh or strengthening coastal defences. By contrast, the Loss and Damage Fund established at COP27 and COP28 provides recovery and rebuilding support after irreversible climate harm that exceeds what communities can adapt away, such as permanently submerged coastal land, wiped-out harvests or extreme storm destruction. Both streams address climate injustice by channelling wealth from major historical emitters to vulnerable low-emitting nations.",
        markScheme: [
          {
            point: "Defines adaptation finance ($100B+/yr) as preventative funding preparing communities in advance, with a valid example (drip irrigation, cyclone shelters, sea defences or drought crops).",
            keywords: ["100 billion", "preventative", "prepare", "drip irrigation", "shelters", "beforehand"],
          },
          {
            point: "Defines Loss and Damage Fund as recovery support for irreversible harm beyond adaptation limits, with a valid example (submerged land, wiped-out harvests or extreme storm destruction).",
            keywords: ["irreversible", "recovery", "exceeds", "submerged", "wiped-out", "destruction"],
          },
          {
            point: "Links both mechanisms to addressing climate injustice between high-emitting HICs and vulnerable low-emitting LICs/SIDS.",
            keywords: ["climate injustice", "injustice", "historical", "vulnerable", "low-emitting"],
          },
        ],
        commonError: "Conflating Loss and Damage with ordinary mitigation or coastal sea-wall funding instead of recovery from irreversible climate harm that adaptation could not prevent.",
      },
      {
        id: "solving-climate-crisis-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "singapore-green-plan-action",
        marks: 3,
        question: "Explain how Singapore's progressively rising carbon tax operates as a systemic mitigation tool between 2024 and 2030, quoting specific tax rates.",
        hints: [
          "Quote the stepped tax schedule accurately (S$5/t initially → S$25/t → S$45/t → S$50–80/t).",
          "Explain how putting a rising price on every tonne of CO₂ shifts company finances.",
          "Describe what industrial emitters do early in response (solar, efficiency, clean tech).",
        ],
        modelAnswer:
          "Singapore raised its carbon tax from an initial S$5/tonne to S$25/tonne in 2024 and S$45/tonne in 2026–27, targeting S$50–80/tonne by 2030. By charging a predictable, steadily climbing fee on every tonne of CO₂ emitted, the policy makes polluting fossil-fuel combustion progressively costlier for power stations, refineries and factories. This clear long-term price signal rewards companies that invest early in rooftop solar, chiller efficiency and low-carbon technology so they slash future tax bills — transforming entire industries at once.",
        markScheme: [
          {
            point: "Quotes Singapore's stepped carbon tax figures accurately (S$25/t in 2024, S$45/t in 2026–27, targeting S$50–80/t by 2030).",
            keywords: ["25", "45", "50–80", "50-80", "2024", "2026"],
          },
          {
            point: "Explains economic mechanism: placing a predictable rising price per tonne of CO₂ makes dirty fossil-fuel energy progressively more expensive.",
            keywords: ["per tonne", "predictable", "costlier", "expensive", "price"],
          },
          {
            point: "Explains corporate systemic impact: incentivises refineries/factories/power plants to invest early in solar, efficiency and clean technology.",
            keywords: ["invest early", "efficiency", "solar", "refineries", "factories", "industries"],
          },
        ],
        commonError: "Describing Singapore's carbon tax as an occasional fine for breaking pollution rules rather than a rising per-tonne price levied on all covered CO₂ emissions.",
      },
      {
        id: "solving-climate-crisis-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "singapore-green-plan-action",
        marks: 4,
        question: "Explain how Singapore's Energy Reset pillar combines local solar innovation, regional cooperation and transport electrification to work toward net zero by 2050.",
        hints: [
          "Cite the ≥2 GWp solar target (~350,000 households) and dual-use spaces (HDB roofs + vertical facades).",
          "Explain Tengeh Reservoir's floating solar farm (60 MWp, cooling panels on water, powering water plants).",
          "Explain ASEAN Power Grid imports (up to ~30% low-carbon power from neighbours like Laos/Malaysia/Indonesia/Cambodia).",
          "Cite the EV targets (100% cleaner-energy new cars/taxis from 2030, 60,000 chargers, ICE phase-out by 2040).",
        ],
        modelAnswer:
          "Because Singapore lacks open land for desert solar farms, Energy Reset targets at least 2 GWp of solar power by 2030 (supplying ~350,000 households) by maximising HDB rooftops, industrial roofs and building facades. It also pioneers floating solar farms such as the 60 MWp Tengeh Reservoir array (spanning 45 football fields), which saves scarce land, naturally water-cools panels for higher efficiency and powers Singapore's five local water-treatment plants. Since local solar alone cannot supply the entire city-state, Singapore plans to import up to ~30% low-carbon electricity via the ASEAN Power Grid from neighbours like Laos, Malaysia, Indonesia and Cambodia. Finally, it decarbonises road travel by requiring 100% cleaner-energy new car and taxi registrations from 2030, installing 60,000 EV charging points and phasing out internal combustion engine vehicles by 2040.",
        markScheme: [
          {
            point: "States ≥2 GWp solar target by 2030 (~350,000 households) deployed on HDB/industrial rooftops and facades.",
            keywords: ["2 gwp", "350,000", "rooftops", "hdb", "facades"],
          },
          {
            point: "Explains Tengeh Reservoir floating solar innovation (60 MWp, saves urban land, water-cools panels or powers five water-treatment plants).",
            keywords: ["tengeh", "floating", "60 mwp", "water-cools", "water-treatment"],
          },
          {
            point: "Explains regional ASEAN Power Grid clean electricity imports (up to ~30% from neighbours such as Laos, Malaysia, Indonesia or Cambodia).",
            keywords: ["asean", "30%", "laos", "malaysia", "indonesia", "cambodia"],
          },
          {
            point: "Explains EV transition targets (100% cleaner-energy new cars/taxis from 2030, 60,000 chargers, ICE phase-out by 2040).",
            keywords: ["60,000", "cleaner-energy", "2040", "internal combustion", "charging"],
          },
        ],
        commonError: "Describing Energy Reset vaguely as 'building more solar panels and electric cars' without citing ≥2 GWp, Tengeh floating solar, ~30% ASEAN imports or 60,000 chargers.",
      },
      {
        id: "solving-climate-crisis-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "singapore-green-plan-action",
        marks: 4,
        question: "Explain why both East Coast's proposed 'Long Island' project and Singapore's local food-production target (originally '30 by 30', replaced in 2025 by 2035 fibre and protein targets) belong under Singapore's Resilient Future adaptation pillar.",
        hints: [
          "Identify Singapore's two distinct climate vulnerabilities: 30% low-lying coastal land (<5 m) AND >90% imported food.",
          "Detail Long Island (~800 ha raised land shielding East Coast + new coastal freshwater reservoir + 20 km parks).",
          "Detail the food target (originally '30 by 30': 30% of nutritional needs produced locally by 2030 via indoor/vertical farms; replaced in 2025 by 2035 targets).",
          "Synthesise why both build resilience against physical and supply-chain climate shocks.",
        ],
        modelAnswer:
          "Singapore faces two distinct climate vulnerabilities: roughly 30% of its land sits below 5 metres above sea level, and it imports over 90% of its food from overseas farms. To address coastal risk without erecting an unsightly 3-metre bare wall, the proposed East Coast Long Island project reclaims ~800 hectares of raised offshore land that blocks sea-level rise and storm surges while enclosing a new coastal freshwater reservoir and 20 km of waterfront parks. Meanwhile, the original '30 by 30' agri-tech goal expanded high-yield indoor and vertical farms to produce 30% of Singapore's nutritional needs locally by 2030 (replaced in 2025 by targets of 20% of fibre and 30% of protein by 2035). Both measures belong under Resilient Future because they adapt Singapore to unavoidable climate impacts — shielding physical neighbourhoods from flooding while buffering residents against climate-driven droughts and harvest shocks abroad.",
        markScheme: [
          {
            point: "Links Long Island to Singapore's low-lying coastal risk (30% of land <5 m) reclaiming ~800 ha of raised land to block sea-level rise and storm surges.",
            keywords: ["800", "below 5", "5 metres", "raised", "storm surges"],
          },
          {
            point: "Highlights Long Island's multi-purpose adaptation co-benefits (new coastal freshwater reservoir and 20 km of waterfront parks).",
            keywords: ["reservoir", "20 km", "parks", "freshwater"],
          },
          {
            point: "Explains the local food target (originally '30 by 30') addressing >90% food-import dependence by producing more of Singapore's food locally via indoor/vertical farms.",
            keywords: ["90%", "30%", "nutritional", "vertical", "indoor"],
          },
          {
            point: "Synthesises why both are adaptation: protecting Singapore against BOTH local physical sea flooding and overseas climate harvest shocks.",
            keywords: ["harvest shocks", "supply", "droughts", "abroad", "unavoidable"],
          },
        ],
        commonError: "Classifying local vertical farming as a pure emissions-cutting mitigation measure instead of food-security adaptation buffering foreign climate harvest shocks.",
      },
      {
        id: "solving-climate-crisis-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "singapore-green-plan-action",
        marks: 4,
        question: "A Singapore factory emits 80,000 tonnes of CO₂/year. Calculate (a) how much EXTRA annual carbon tax it pays when the rate rises from S$25/tonne to S$45/tonne, and (b) its new annual tax bill at S$50/tonne after efficiency upgrades cut its emissions by 30%. Then explain why predictable rising carbon pricing drives faster industrial change than voluntary pledges alone.",
        hints: [
          "For (a), find the rate rise first (S$45 − S$25 = S$20/t), then multiply by 80,000 tonnes.",
          "For (b), cutting 30% leaves 70% of 80,000 tonnes remaining — multiply that new tonnage by S$50/t.",
          "For the explanation, compare financial certainty across whole industries against easily broken voluntary promises.",
        ],
        modelAnswer:
          "(a) The tax rises by {{45 - 25 = 20}} S$/tonne, so the factory pays {{80000 * 20 = 1600000}} S$ (S$1.6 million) EXTRA per year. (b) Cutting emissions by 30% removes 24,000 tonnes, leaving {{0.70 * 80000 = 56000}} tonnes/year; at S$50/tonne its new annual carbon tax bill is {{56000 * 50 = 2800000}} S$ (S$2.8 million), saving S$1.2 million/year compared with not upgrading. A predictable rising carbon price outperforms voluntary promises because every polluting facility faces a guaranteed, growing financial penalty for inaction while gaining clear long-term budget certainty to invest early in clean chillers, solar and efficiency across entire industries.",
        markScheme: [
          {
            point: "Calculates (a) extra annual carbon tax accurately: (45 − 25) × 80,000 = S$1,600,000 (S$1.6 million).",
            keywords: ["1,600,000", "1600000", "1.6 million"],
          },
          {
            point: "Calculates (b) reduced emissions after 30% cut accurately: 56,000 tonnes/year.",
            keywords: ["56,000", "56000"],
          },
          {
            point: "Calculates (b) new annual tax bill at S$50/tonne accurately: S$2,800,000 (S$2.8 million).",
            keywords: ["2,800,000", "2800000", "2.8 million"],
          },
          {
            point: "Explains why predictable rising carbon pricing beats voluntary pledges (guaranteed financial cost for inaction + budget certainty rewarding early clean-tech upgrades industry-wide).",
            keywords: ["certainty", "penalty", "entire industries", "invest early", "guaranteed"],
          },
        ],
        commonError: "Reporting the total S$45/t bill (S$3,600,000) in part (a) instead of the *extra* tax (S$1,600,000), or reporting the tax saved (S$1,200,000) in part (b) instead of the new remaining bill.",
      },
      {
        id: "solving-climate-crisis-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "international-agreements",
        marks: 5,
        question: "'The 2015 Paris Agreement has failed because Earth is still on track for 2.5–2.7 °C of warming.' Discuss this statement, weighing both sides and reaching a justified conclusion.",
        hints: [
          "Open with a clear balanced thesis: partly agree due to the dangerous ambition gap, yet disagree that Paris is a complete failure.",
          "Evidence supporting the critique: voluntary non-binding NDCs (no legal fines) leave a ~2.5–2.7 °C ambition gap well above 1.5 °C / <2 °C.",
          "Political obstacles: free-riding, withdrawals after domestic elections, HIC climate-finance shortfalls and NEE development vs decarbonisation tensions.",
          "Evidence of real success: near-universal ~195-nation sign-up, 5-year ratchet transparency, COP27/28 Loss and Damage Fund, and market signal cutting solar/battery costs >80%.",
          "Close with a clear verdict on Paris's role and what must accelerate next.",
        ],
        modelAnswer:
          "I partly agree that progress has been dangerously slow, yet calling the treaty a total failure overlooks major diplomatic and economic breakthroughs it unlocked. On the side of critics, national NDC pledges are voluntary and non-binding with no legal fines for missing targets, leaving a stark ambition gap heading toward ~2.5–2.7 °C rather than well below 2 °C or 1.5 °C. Free-riding temptations, policy reversals after national elections, unmet HIC promises on $100B+/year climate finance and clashes between poverty reduction in industrialising NEEs (like India or Indonesia) and rapid coal exit all weaken momentum. On the other hand, Paris achieved what Kyoto never could by uniting ~195 HICs, NEEs and LICs inside one transparent framework with a 5-year ratchet mechanism and establishing the COP27/COP28 Loss and Damage Fund for vulnerable states. Crucially, its shared 1.5 °C/<2 °C benchmark sent a decisive market signal that helped drive solar and battery prices down by over 80%, steering global warming well below older 4 °C trajectories. Overall, the treaty is imperfect and too slow so far, but it remains humanity's indispensable global arena — meaning success now hinges on nations ratcheting up binding domestic laws and delivering full climate finance.",
        markScheme: [
          {
            point: "States a balanced thesis acknowledging the serious ambition gap while rejecting the claim of total failure.",
            keywords: ["partly agree", "breakthroughs", "overlooks", "imperfect"],
          },
          {
            point: "Explains the core shortfall: non-binding voluntary NDCs with no legal fines leaving the ~2.5–2.7 °C ambition gap above 1.5 °C / <2 °C.",
            keywords: ["non-binding", "fines", "ambition gap", "1.5", "below 2"],
          },
          {
            point: "Analyses diplomatic/equity obstacles (free-riding, election reversals, HIC finance shortfalls or NEE poverty/development vs coal phase-out).",
            keywords: ["free-riding", "elections", "100b", "poverty", "india", "indonesia"],
          },
          {
            point: "Presents strong counter-evidence of success (~195 nations, 5-year ratchet, Loss & Damage Fund, market signal driving solar/battery costs down >80%).",
            keywords: ["195", "ratchet", "loss and damage", "market signal", "80%"],
          },
          {
            point: "Concludes with a justified verdict: flawed yet indispensable framework needing faster domestic policies and full finance.",
            keywords: ["overall", "indispensable", "domestic", "delivering", "ratcheting"],
          },
        ],
        commonError: "Giving a one-sided answer claiming Paris accomplished nothing while ignoring its ~195-nation participation, 5-year ratchet, Loss and Damage Fund and >80% solar/battery cost plunge.",
      },
      {
        id: "solving-climate-crisis-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "singapore-green-plan-action",
        marks: 6,
        question: "'For a tiny, trade-dependent city-state like Singapore, domestic climate action under the Green Plan 2030 is pointless unless major global emitters cut greenhouse gases first.' Evaluate this statement with reference to specific Green Plan pillars and international cooperation.",
        hints: [
          "Open with a clear balanced stance: disagree that domestic action is pointless, while acknowledging Singapore still relies heavily on global cuts.",
          "Point 1 (Local adaptation necessity): Resilient Future (S$100B+ budget, Pulau Tekong polder, ~800 ha Long Island, local food production) & City in Nature (1M trees) protect Singapore *now* regardless of other nations.",
          "Point 2 (Direct domestic co-benefits): cleaner urban air (2030 EVs, 360 km MRT), cooler streets, 30% less Semakau Landfill waste and water security.",
          "Point 3 (Regional & diplomatic leadership): ASEAN Power Grid (~30% clean power imports), replicable dense-city blueprint and credible COP voice.",
          "Point 4 (Acknowledge the real constraint): Singapore's tiny ~735 km² emissions cannot stop global warming alone — unchecked 2.5–3 °C warming would threaten coastal limits.",
          "Conclude with a crisp synthesis linking local action, regional ASEAN grids and global COP diplomacy.",
        ],
        modelAnswer:
          "I strongly disagree that domestic action is pointless: even though Singapore cannot halt global warming single-handedly, the Green Plan 2030 delivers urgent local protection, major everyday co-benefits and regional leadership. First, adaptation pillars protect Singapore immediately no matter what major emitters do — defending the 30% of land below 5 m via a S$100B+ budget, Pulau Tekong's polder and East Coast's ~800 ha Long Island (barrier plus freshwater reservoir), cooling Urban Heat Island streets with 1 million more trees, and buffering foreign harvest shocks through local vertical farms. Second, domestic mitigation brings direct local quality-of-life gains: requiring 100% cleaner-energy new cars from 2030 (with 60,000 EV chargers) and expanding MRT rail to 360 km slashes toxic street exhaust, while cutting waste to Semakau Landfill by 30% conserves scarce offshore landfill space. Third, pioneering ≥2 GWp rooftop/Tengeh floating solar, a rising S$50–80/t carbon tax and ~30% ASEAN Power Grid clean imports turns Singapore into a testbed for dense tropical cities and strengthens its credibility when pushing major emitters at COP summits. Nevertheless, the statement contains one vital truth: because tiny ~735 km² Singapore produces a minuscule fraction of planetary CO₂, if major HIC and NEE emitters fail to close the Paris ambition gap, unchecked 2.5–3 °C warming and multi-metre sea-level rise could eventually overwhelm even S$100B+ sea walls. Overall, domestic Green Plan action is far from pointless — it safeguards Singapore's survival and air quality today while strengthening the regional ASEAN and international COP cooperation needed for long-term safety.",
        markScheme: [
          {
            point: "States a clear balanced stance disagreeing that domestic action is pointless while recognising reliance on global cuts.",
            keywords: ["disagree", "single-handedly", "urgent", "leadership"],
          },
          {
            point: "Explains immediate local adaptation value regardless of global cuts (30% land <5 m, S$100B+, Long Island ~800 ha + reservoir, Tekong polder, 1M trees or local food production).",
            keywords: ["long island", "100b", "polder", "1 million", "30 by 30", "local food", "reservoir"],
          },
          {
            point: "Explains direct domestic co-benefits of mitigation (cleaner urban air from 2030 EVs/60,000 chargers/360 km MRT, conserving Semakau Landfill via 30% waste cut).",
            keywords: ["360 km", "60,000", "semakau", "exhaust", "quality-of-life", "cleaner-energy"],
          },
          {
            point: "Explains regional and diplomatic leverage (ASEAN Power Grid ~30% imports, ≥2 GWp/Tengeh solar, rising carbon tax testbed giving credibility at COP).",
            keywords: ["asean", "tengeh", "2 gwp", "carbon tax", "credibility", "testbed"],
          },
          {
            point: "Acknowledges the valid global constraint (tiny ~735 km² emissions share means unchecked 2.5–3 °C warming could overwhelm coastal barriers without major HIC/NEE cuts).",
            keywords: ["735", "minuscule", "ambition gap", "overwhelm", "multi-metre"],
          },
          {
            point: "Concludes with a crisp synthesis integrating local resilience, ASEAN grid cooperation and international Paris diplomacy.",
            keywords: ["overall", "safeguards", "cooperation", "survival", "long-term"],
          },
        ],
        commonError: "Arguing that Singapore's Green Plan only tries to reduce Singapore's tiny share of global CO₂, completely overlooking its vital local adaptation defences, cleaner air, water reservoirs and food resilience.",
      },
    ],
  },
];
