import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // PAPER 1: Mitigation & Adaptation Core Concepts (20 MCQs)
  // answerIndex spread: 0:5, 1:5, 2:5, 3:5
  // =========================================================================
  {
    id: "solving-climate-crisis-m1",
    title: "MCQ Paper 1: Mitigation vs Adaptation Strategies",
    questions: [
      {
        id: "solving-climate-crisis-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "mitigation-strategies",
        question: "Which statement accurately distinguishes climate mitigation from climate adaptation?",
        options: [
          "Mitigation cuts or removes greenhouse gases at the source; adaptation reduces harm from climate impacts.",
          "Mitigation builds taller concrete sea walls along beaches; adaptation installs solar farms across cities.",
          "Mitigation only applies to low-income island nations; adaptation only applies to wealthy industrial states.",
          "Mitigation replaces short-wave sunlight with infrared rays; adaptation stops volcanic ash from cooling Earth.",
        ],
        answerIndex: 0,
        hints: [
          "Remember the bathtub analogy: turning down the tap (root cause) vs mopping/waterproofing the floor (impacts).",
          "Use the mnemonic M = Cause (Make less gas), A = Aftermath (Adjust to survive).",
        ],
        explanation:
          "Mitigation tackles the root cause of climate change by cutting or removing greenhouse gases, whereas adaptation adjusts human systems to live safely with inevitable warming. Putting sea walls under mitigation and solar farms under adaptation reverses the two concepts.",
      },
      {
        id: "solving-climate-crisis-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "mitigation-strategies",
        question: "What does it mean for a country like Singapore to reach 'net-zero emissions' by 2050?",
        options: [
          "Stopping all electricity generation completely across homes, schools and factories.",
          "Cutting greenhouse emissions deeply and balancing any tiny remainder with carbon removal.",
          "Exporting all remaining coal power stations to neighbouring countries across the sea.",
          "Doubling national greenhouse gas output while raising coastal dikes by two metres.",
        ],
        answerIndex: 1,
        hints: [
          "Focus on the word 'net' — think of emissions going in minus carbon removed going out.",
          "Net zero does not mean shutting down modern life; it means Emissions − Removals = 0.",
        ],
        explanation:
          "Net zero means slashing human greenhouse gas emissions as close to zero as possible and balancing any small unavoidable remainder (such as aviation or cement) with equivalent carbon removals (sinks or CCS). Stopping all electricity is unrealistic and misses the meaning of 'net'.",
      },
      {
        id: "solving-climate-crisis-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mitigation-strategies",
        question: "Solar and wind are now the cheapest new electricity sources worldwide. What is their main technical limitation that requires battery storage and smart grids?",
        options: [
          "They emit more CO₂ per megawatt-hour during operation than coal power plants.",
          "They permanently deplete atmospheric oxygen levels around coastal turbines.",
          "Their power output is intermittent because sunshine and wind speeds fluctuate daily.",
          "They can only generate electricity near active volcanic subduction trenches.",
        ],
        answerIndex: 2,
        hints: [
          "What happens to a solar farm at midnight or a wind farm on a calm afternoon?",
          "Look for the key geographical term describing variable power supply.",
        ],
        explanation:
          "Solar and wind generate zero operational CO₂, but their output is intermittent as sunlight and wind fluctuate — requiring grid-scale batteries, pumped hydro or interconnected grids to ensure steady 24/7 electricity.",
      },
      {
        id: "solving-climate-crisis-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mitigation-strategies",
        question: "Which pairing correctly identifies ONE strength and ONE limitation of nuclear fission power as a climate mitigation option?",
        options: [
          "Strength: zero construction cost; Limitation: releases vast amounts of methane gas.",
          "Strength: works only during sunny afternoons; Limitation: floods fertile river valleys.",
          "Strength: removes CO₂ directly from soil; Limitation: relies on tropical wind speeds.",
          "Strength: reliable baseload power with near-zero operational CO₂; Limitation: costly with radioactive waste.",
        ],
        answerIndex: 3,
        hints: [
          "Nuclear reactors run steadily day and night without burning fossil fuels.",
          "Think about upfront construction bills, build times and long-term waste storage.",
        ],
        explanation:
          "Nuclear fission provides steady, high-output baseload electricity with near-zero operational CO₂, but suffers from very high upfront costs, long build times and radioactive waste management. Flooding river valleys is a limitation of large hydroelectric dams, not nuclear plants.",
      },
      {
        id: "solving-climate-crisis-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mitigation-strategies",
        question: "How does Carbon Capture and Storage (CCS) aim to reduce industrial CO₂ emissions?",
        options: [
          "By trapping CO₂ from smokestacks, compressing it and injecting it deep underground into rock reservoirs.",
          "By filtering methane out of coastal seawater and releasing it rapidly into the upper stratosphere.",
          "By painting factory roofs bright white so incoming long-wave radiation bounces back to the Sun.",
          "By turning captured concrete rubble into elevated coastal embankments around river deltas.",
        ],
        answerIndex: 0,
        hints: [
          "Break down the three words: Carbon Capture (at the source) and Storage (deep geological rock).",
          "Used especially for hard-to-abate industries like cement and steel.",
        ],
        explanation:
          "CCS captures CO₂ from industrial smokestacks (such as cement or steel plants), compresses it and pumps it deep underground into depleted oil/gas fields or saline aquifers. Painting roofs white is urban cooling adaptation, not CCS.",
      },
      {
        id: "solving-climate-crisis-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mitigation-strategies",
        question: "Why can shifting toward plant-rich diets and cutting food waste deliver rapid near-term climate benefits?",
        options: [
          "Because rotting vegetables in landfills emit CFCs that thin polar ozone layers.",
          "Because beef farming and landfill food waste are major sources of potent short-lived methane.",
          "Because plant crops completely stop oceans from absorbing excess atmospheric CO₂.",
          "Because food waste is the primary energy source powering global coal electricity stations.",
        ],
        answerIndex: 1,
        hints: [
          "Think about which greenhouse gas cattle digestion and rotting landfill waste emit.",
          "Methane stays aloft ~12 years but traps ~80× more heat than CO₂ over 20 years.",
        ],
        explanation:
          "Cattle farming (enteric fermentation) and rotting food waste in landfills emit large volumes of methane (CH₄). Because methane is intense yet short-lived (~12 years), cutting it slows near-term warming rapidly.",
      },
      {
        id: "solving-climate-crisis-m1-q07",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "adaptation-strategies",
        question: "Why must nations invest in adaptation even if global CO₂ emissions dropped to zero overnight?",
        options: [
          "Because eliminating CO₂ would immediately plunge Earth into a permanent global ice age.",
          "Because solar panels cannot operate unless every coastline is lined with concrete sea walls.",
          "Because CO₂ already aloft and deep-ocean heat lock in decades of continuing sea-level rise.",
          "Because volcanic eruptions would double in frequency once coal power stations shut down.",
        ],
        answerIndex: 2,
        hints: [
          "Remember how long CO₂ stays in the atmosphere and how slowly deep oceans finish expanding.",
          "Significant warming and sea-level rise are already 'locked in'.",
        ],
        explanation:
          "CO₂ already emitted persists for centuries and oceans continue expanding thermally for decades, locking in unavoidable sea-level rise and weather extremes — making adaptation essential alongside mitigation.",
      },
      {
        id: "solving-climate-crisis-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "adaptation-strategies",
        question: "Which coastal protection project is an example of SOFT (nature-based) engineering rather than HARD engineering?",
        options: [
          "Constructing a 5-metre reinforced concrete sea wall along an urban port",
          "Building mechanical steel tidal storm-surge gates across a river mouth",
          "Reclaiming a low-lying polder enclosed by stone dikes and electric pumps",
          "Restoring coastal mangrove forests whose roots absorb 50–70% of wave energy",
        ],
        answerIndex: 3,
        hints: [
          "Hard engineering uses concrete, rock and steel structures; soft engineering works with natural ecosystems.",
          "Look for living coastal vegetation that traps sediment and buffers storm waves.",
        ],
        explanation:
          "Mangrove restoration is nature-based soft engineering: intertwined mangrove roots dissipate 50–70% of incoming wave energy, trap sediment and store blue carbon. Concrete walls, steel tidal gates and pumped polders are all hard engineering.",
      },
      {
        id: "solving-climate-crisis-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "adaptation-strategies",
        question: "What is a 'polder', such as the coastal defence engineering used in the Netherlands and Singapore's Pulau Tekong?",
        options: [
          "Low-lying reclaimed land ringed by raised dikes and kept dry using drainage pumps.",
          "A floating offshore wind farm anchored kilometres away from rocky headlands.",
          "A natural desert oasis irrigated exclusively by deep glacial meltwater aquifers.",
          "An underground rock chamber designed to inject liquid CO₂ from cement factories.",
        ],
        answerIndex: 0,
        hints: [
          "Think of classic Dutch coastal engineering protecting land below sea level.",
          "It combines a protective outer embankment (dike) with internal pumps and drains.",
        ],
        explanation:
          "A polder is reclaimed low-lying land enclosed by raised dikes and drained mechanically by pumps, saving vast volumes of fill sand compared with traditional reclamation while protecting against sea-level rise.",
      },
      {
        id: "solving-climate-crisis-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "adaptation-strategies",
        question: "How does a 'sponge city' approach — such as Singapore's naturalised Bishan–Ang Mo Kio Park — adapt cities to intense tropical downpours?",
        options: [
          "By paving every park with impermeable concrete to speed storm runoff into basements.",
          "By using permeable surfaces, rain gardens and retention parks to soak up excess rainwater.",
          "By firing silver iodide rockets to stop all tropical rain clouds from reaching urban areas.",
          "By pumping salty ocean water through underground city drains during dry heatwaves.",
        ],
        answerIndex: 1,
        hints: [
          "Ask what a kitchen sponge does when water spills onto a table.",
          "Naturalised rivers, bioswales and permeable paving slow and absorb stormwater rather than overwhelming concrete canals.",
        ],
        explanation:
          "Sponge cities replace rigid impermeable surfaces with permeable paving, bioswales, rain gardens and flood-retention parks that absorb and temporarily store heavy downpours, reducing flash floods while cooling neighbourhoods.",
      },
      {
        id: "solving-climate-crisis-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "adaptation-strategies",
        question: "Why does upgrading from open-channel flood irrigation to drip irrigation help semi-arid Sahel farmers adapt to hotter droughts?",
        options: [
          "Drip irrigation increases surface evaporation so humid rain clouds form instantly overhead.",
          "Drip irrigation replaces freshwater completely with untreated coastal saltwater.",
          "Drip irrigation delivers water directly to plant roots, cutting evaporation waste by 50–70%.",
          "Drip irrigation eliminates atmospheric methane emitted by nearby urban coal power stations.",
        ],
        answerIndex: 2,
        hints: [
          "In scorching heat, what happens to water lying open across wide flooded soil channels?",
          "Delivering droplets right to the root zone prevents huge evaporation losses.",
        ],
        explanation:
          "Drip irrigation pipes water slowly straight to crop roots, slashing evaporation waste by 50–70% compared with open flood irrigation and helping drought-prone farms maintain harvests with scarce water.",
      },
      {
        id: "solving-climate-crisis-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "adaptation-strategies",
        question: "Bangladesh cut cyclone death tolls from over 300,000 in 1970 to under 100 in similarly fierce modern storms. Which adaptation combination drove this dramatic success?",
        options: [
          "Relocating the entire nation permanently onto raised concrete platforms in the Himalayas.",
          "Installing giant offshore wind turbines that physically reverse cyclone wind directions.",
          "Banning all rice farming across the Ganges delta during every tropical monsoon season.",
          "Building thousands of elevated cyclone shelters backed by satellite and SMS early warnings.",
        ],
        answerIndex: 3,
        hints: [
          "Think of low-cost, high-impact preparedness that gives coastal villagers hours to reach safety.",
          "Remember Bangladesh's 76,000 community volunteers plus elevated concrete shelters.",
        ],
        explanation:
          "Combining satellite cyclone tracking, rapid community SMS/megaphone alerts and thousands of elevated concrete shelters allowed millions of coastal villagers to evacuate safely before storm surges hit — proving low-cost adaptation saves immense numbers of lives.",
      },
      {
        id: "solving-climate-crisis-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "international-agreements",
        question: "What is the headline temperature goal agreed by ~195 nations under the 2015 Paris Agreement?",
        options: [
          "Hold global warming well below 2 °C above pre-industrial levels, pursuing 1.5 °C.",
          "Return global average temperatures to −18 °C by eliminating the natural greenhouse effect.",
          "Allow warming up to +4.5 °C before requiring any nation to submit climate pledges.",
          "Freeze Arctic winter temperatures at 0 °C while ignoring equatorial ocean warming.",
        ],
        answerIndex: 0,
        hints: [
          "Recall the slogan championed by Small Island Developing States: '1.5 to Stay Alive'.",
          "There is an upper limit ('well below __ °C') and an aspirational target ('pursuing __ °C').",
        ],
        explanation:
          "The 2015 Paris Agreement commits parties to hold global average temperature rise well below 2 °C above pre-industrial levels while pursuing efforts to limit warming to 1.5 °C. Eliminating the natural greenhouse effect would freeze Earth to −18 °C.",
      },
      {
        id: "solving-climate-crisis-m1-q14",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "singapore-green-plan-action",
        question: "How many additional trees does Singapore's 'City in Nature' pillar aim to plant between 2020 and 2030?",
        options: [
          "100,000 more trees",
          "1 million more trees",
          "10 million more trees",
          "100 million more trees",
        ],
        answerIndex: 1,
        hints: [
          "Think of NParks' famous movement name under the Singapore Green Plan 2030.",
          "One ____ Trees!",
        ],
        explanation:
          "Under the City in Nature pillar of the Singapore Green Plan 2030, the OneMillionTrees movement targets planting 1 million more trees across Singapore by 2030 to sequester carbon and cool streets.",
      },
      {
        id: "solving-climate-crisis-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-green-plan-action",
        question: "Why is painting city rooftops bright white ('cool roofs') an effective urban heat adaptation strategy?",
        options: [
          "White paint absorbs more outgoing infrared heat and converts it into clean electricity.",
          "White paint lowers roof albedo so buildings trap extra winter warmth overnight.",
          "White paint raises surface albedo, reflecting incoming sunlight to cool urban buildings.",
          "White paint captures atmospheric CO₂ chemically to replace urban tree planting.",
        ],
        answerIndex: 2,
        hints: [
          "Connect back to surface albedo from Climate Science!",
          "Bright reflective surfaces reflect short-wave sunlight instead of heating dark tarmac and concrete.",
        ],
        explanation:
          "Cool white roofs raise urban surface albedo, reflecting far more incoming short-wave solar radiation away from buildings and lowering indoor cooling demand and the Urban Heat Island effect. Lowering albedo would absorb *more* heat.",
      },
      {
        id: "solving-climate-crisis-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "mitigation-strategies",
        question: "After commercial logging clears 500 hectares of tropical woodland, a local conservation group replants native trees across that exact cleared area. Which term specifically describes this carbon-sink action?",
        options: [
          "Afforestation",
          "Managed retreat",
          "Desalination",
          "Reforestation",
        ],
        answerIndex: 3,
        hints: [
          "Check the prefix: was this land previously forested before being cleared?",
          "Distinguish planting trees on unforested land from replanting cleared forests.",
        ],
        explanation:
          "Reforestation means replanting trees on land that was recently cleared of forest, restoring a natural photosynthesis carbon sink. A common trap is selecting afforestation, which specifically refers to planting trees on land that has not recently been forested.",
      },
      {
        id: "solving-climate-crisis-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mitigation-strategies",
        question: "Countries such as Norway generate steady, low-carbon electricity from large hydroelectric dams. What is a major environmental and social limitation of building large hydroelectric schemes?",
        options: [
          "Flooding fertile river valleys behind dams and displacing local communities.",
          "Generating electricity only during bright sunny afternoons when skies are clear.",
          "Emitting higher operational CO₂ per megawatt-hour than coal power stations.",
          "Producing long-lived radioactive fuel waste requiring deep underground storage.",
        ],
        answerIndex: 0,
        hints: [
          "Think about what happens upstream when a giant concrete dam blocks a river valley.",
          "Contrast hydro's drawbacks with the drawbacks of solar intermittency and nuclear waste.",
        ],
        explanation:
          "Although hydroelectricity delivers steady low-carbon power, creating huge reservoirs floods fertile valleys, alters river ecosystems and can displace entire communities. Confusing hydro with solar intermittency or radioactive nuclear waste mixes up the limitations of different energy sources.",
      },
      {
        id: "solving-climate-crisis-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "adaptation-strategies",
        question: "Why did the Maldives construct the artificial island of Hulhumalé roughly 2 metres above sea level?",
        options: [
          "To build coal-fired power stations exporting electricity across South Asia.",
          "To inject compressed industrial CO₂ beneath shallow coral limestone lagoons.",
          "To relocate vulnerable residents onto elevated land better protected from rising seas.",
          "To block tropical monsoon winds so nearby coral reefs never experience waves.",
        ],
        answerIndex: 2,
        hints: [
          "Think about coastal adaptation options for a flat coral-atoll nation threatened by sea-level rise.",
          "This strategy pairs raised artificial ground with planned relocation away from low-lying atolls.",
        ],
        explanation:
          "Hulhumalé is an elevated artificial island (~2 m above sea level) designed to shelter vulnerable Maldivian residents from rising seas and storm surges — an example of raised-land adaptation and planned relocation. Storing CO₂ underground describes CCS mitigation, not island elevation.",
      },
      {
        id: "solving-climate-crisis-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "adaptation-strategies",
        question: "Alongside drip irrigation on farms, which combination of water-management strategies specifically protects urban drinking supplies during climate-driven dry spells?",
        options: [
          "Widening open evaporation channels, clearing coastal wetlands and burning more gas",
          "Paving urban parks with dark asphalt, narrowing storm drains and raising roof heat",
          "Cutting public rail lines, lowering carbon taxes and expanding offshore landfills",
          "Rainwater harvesting, advanced wastewater recycling like NEWater and desalination",
        ],
        answerIndex: 3,
        hints: [
          "Recall how water-scarce cities like Singapore diversify their freshwater sources.",
          "Look for measures that capture rain, recycle used water and remove salt from seawater.",
        ],
        explanation:
          "Rainwater harvesting, wastewater recycling (such as Singapore's NEWater) and seawater desalination diversify city water supplies against drought. Expanding open channels increases evaporation losses rather than conserving urban water.",
      },
      {
        id: "solving-climate-crisis-m1-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mitigation-strategies",
        question: "Why do climate scientists say cutting methane (CH₄) alongside CO₂ gives humanity vital near-term breathing room this decade?",
        options: [
          "Methane remains aloft for several centuries while trapping less heat than CO₂.",
          "Methane lasts only ~12 years yet traps ~80× more heat per tonne over 20 years.",
          "Methane is released solely by solar factories and washes out in tropical rain.",
          "Methane cools Earth's lower atmosphere by reflecting incoming short-wave sunlight.",
        ],
        answerIndex: 1,
        hints: [
          "Compare methane's atmospheric lifespan and 20-year warming potency against CO₂.",
          "Because CH₄ breaks down relatively quickly, slashing it bends the warming curve fast.",
        ],
        explanation:
          "Methane stays in the atmosphere for only ~12 years but traps roughly 80× more heat per tonne than CO₂ over a 20-year window, so cutting livestock, rice and landfill CH₄ delivers rapid near-term cooling. A common mistake is reversing the two gases by claiming methane persists for centuries while trapping less heat.",
      },
    ],
  },

  // =========================================================================
  // PAPER 2: Paris Agreement, COP & Singapore Green Plan 2030 (20 MCQs)
  // answerIndex spread: 0:5, 1:5, 2:5, 3:5
  // =========================================================================
  {
    id: "solving-climate-crisis-m2",
    title: "MCQ Paper 2: Paris Diplomacy & Singapore Green Plan 2030",
    questions: [
      {
        id: "solving-climate-crisis-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "international-agreements",
        question: "What are 'Nationally Determined Contributions' (NDCs) under the Paris Agreement?",
        options: [
          "Mandatory legal fines collected by the United Nations from nations that build wind farms.",
          "Fixed global carbon taxes set identically by Paris diplomats for every factory worldwide.",
          "Emergency coastal embankments funded exclusively by Small Island Developing States.",
          "Voluntary national climate pledges submitted and strengthened by each country every 5 years.",
        ],
        answerIndex: 3,
        hints: [
          "Notice the words 'Nationally Determined' — who sets each country's pledge?",
          "Recall how often countries review and tighten these pledges under the 'ratchet mechanism'.",
        ],
        explanation:
          "NDCs are bottom-up voluntary emissions-reduction pledges designed by each country and updated every 5 years to grow more ambitious over time. Paris does not levy legally binding UN fines.",
      },
      {
        id: "solving-climate-crisis-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "international-agreements",
        question: "What is the 'Ambition Gap' highlighted by climate scientists reviewing Paris Agreement pledges?",
        options: [
          "Current national NDC pledges still leave Earth heading for ~2.5–2.7 °C rather than 1.5 °C.",
          "Countries have already pledged so many cuts that Earth will cool below pre-industrial levels.",
          "Small island nations have refused to sign the Paris Agreement because it is too strict.",
          "Scientists lack satellites capable of measuring atmospheric CO₂ concentrations accurately.",
        ],
        answerIndex: 0,
        hints: [
          "Compare the Paris target of 1.5 °C or well below 2 °C with where existing country pledges actually take us.",
          "A 'gap' means current pledges fall short of the agreed temperature goal.",
        ],
        explanation:
          "Even if all existing national pledges are fulfilled, combined emissions trajectories still put Earth on course for roughly 2.5–2.7 °C warming by 2100 — leaving a major ambition gap above the 1.5 °C target.",
      },
      {
        id: "solving-climate-crisis-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "international-agreements",
        question: "How does the 'free-rider problem' make international climate treaties difficult to enforce?",
        options: [
          "Public buses in European cities offer free fares during annual UN COP summits.",
          "Nations may skip costly domestic cuts while still enjoying climate gains paid for by others.",
          "Solar panel ships transport electricity across oceans without paying maritime port fees.",
          "Volcanic eruptions cross borders without signing diplomatic emissions agreements.",
        ],
        answerIndex: 1,
        hints: [
          "Remember the 195 factories sharing one lake: what happens if one big factory refuses to buy filters?",
          "Atmosphere benefits are shared globally, while transition costs are paid locally.",
        ],
        explanation:
          "Because CO₂ mixes globally, any nation tempted to 'free-ride' avoids expensive domestic decarbonisation while benefiting from other countries' cuts — undermining trust and collective ambition.",
      },
      {
        id: "solving-climate-crisis-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "international-agreements",
        question: "Why is 'climate finance' (such as $100B+/year and the Loss and Damage Fund from HICs to LICs/SIDS) central to COP negotiations?",
        options: [
          "To help wealthy HICs purchase extra coal power stations from developing tropical nations.",
          "To pay polar explorers to build concrete walls around melting Antarctic ice shelves.",
          "To address climate injustice by funding clean energy, adaptation and disaster recovery in LICs.",
          "To replace all voluntary NDC pledges with automatic military sanctions against island states.",
        ],
        answerIndex: 2,
        hints: [
          "Link climate finance back to climate injustice: who emitted most historically vs who faces the steepest adaptation bill?",
          "Finance helps LICs leapfrog to renewables and recover from unavoidable loss and damage.",
        ],
        explanation:
          "HICs built industrial wealth through historical emissions; climate finance and the Loss and Damage Fund channel resources to LICs and SIDS so they can adopt clean energy, build coastal/drought resilience and recover from climate disasters.",
      },
      {
        id: "solving-climate-crisis-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "international-agreements",
        question: "Why do rapidly industrialising NEEs (such as India or Indonesia) often clash with HICs at COP summits over rapid coal phase-out timelines?",
        options: [
          "NEEs have no access to sunshine or wind resources anywhere inside their borders.",
          "HICs refuse to use any renewable electricity until every NEE shuts down all factories.",
          "NEEs believe rising sea levels and heatwaves will never affect tropical Asian coastlines.",
          "NEEs need affordable energy to lift millions from poverty, while HICs already grew using fossil fuels.",
        ],
        answerIndex: 3,
        hints: [
          "Think of the tension called 'development vs decarbonisation'.",
          "Compare per-capita emissions and historical cumulative CO₂ between HICs and NEEs.",
        ],
        explanation:
          "NEEs point out that HICs industrialised using two centuries of fossil fuels and retain higher per-capita emissions, so NEEs demand fair transition timelines and climate finance while expanding electricity access to lift millions out of poverty.",
      },
      {
        id: "solving-climate-crisis-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-green-plan-action",
        question: "Why is Singapore classified as 'alternative-energy disadvantaged' compared with countries like Norway or Iceland?",
        options: [
          "Its tiny land area, low wind speeds and lack of large rivers or geothermal vents limit local renewables.",
          "Its equatorial location receives almost zero direct tropical sunshine throughout the year.",
          "Its citizens refuse to install rooftop solar panels on any public HDB housing blocks.",
          "Its surrounding seas are completely frozen during winter, blocking clean electricity cables.",
        ],
        answerIndex: 0,
        hints: [
          "Look at Singapore's physical geography (~735 km², flat tropical island, light winds, no big rivers or volcanoes).",
          "Notice that solar IS viable on roofs/reservoirs, whereas hydro, wind and geothermal are severely constrained.",
        ],
        explanation:
          "Singapore lacks space for vast wind/solar farms, has low average wind speeds, and has no large rivers for hydroelectricity or geothermal vents — forcing creative solutions like rooftop/floating solar and regional ASEAN clean electricity imports.",
      },
      {
        id: "solving-climate-crisis-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-green-plan-action",
        question: "How does Singapore's Energy Reset pillar overcome scarce land to reach its ≥2 GWp solar target by 2030?",
        options: [
          "By clearing Bukit Timah Nature Reserve completely to construct desert solar fields.",
          "By deploying panels across HDB rooftops, building facades and floating reservoirs like Tengeh.",
          "By replacing every MRT train track with mobile solar mirrors during morning rush hour.",
          "By importing frozen solar panels from Antarctica during southern summer months.",
        ],
        answerIndex: 1,
        hints: [
          "Think of unused spaces in a dense high-rise island city with large inland water reservoirs.",
          "Remember the 60 MWp floating solar farm spanning 45 football fields on Tengeh Reservoir!",
        ],
        explanation:
          "Singapore maximises dual-use urban surfaces — HDB rooftops, industrial roofs, vertical facades and floating solar farms like Tengeh Reservoir — to reach ≥2 GWp without sacrificing precious nature reserves.",
      },
      {
        id: "solving-climate-crisis-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-green-plan-action",
        question: "What is the Singapore Green Plan 2030 target for newly registered cars and taxis starting from 2030?",
        options: [
          "All new cars must run exclusively on imported diesel fuel from neighbouring states.",
          "Private car ownership will be doubled while public MRT lines are closed permanently.",
          "All new car and taxi registrations must be cleaner-energy models, backed by 60,000 EV chargers.",
          "Only solar-powered flying taxis will be permitted to operate along East Coast highways.",
        ],
        answerIndex: 2,
        hints: [
          "Think about electrifying road transport under Singapore's Energy Reset pillar.",
          "Look for the exact transition to cleaner-energy vehicles (EVs/hybrids) and 60,000 charging points.",
        ],
        explanation:
          "From 2030, 100% of new car and taxi registrations in Singapore must be cleaner-energy models (EVs/hybrids), supported by 60,000 EV charging points nationwide and a full internal-combustion phase-out by 2040.",
      },
      {
        id: "solving-climate-crisis-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-green-plan-action",
        question: "Why does Singapore's proposed East Coast 'Long Island' project stand out as a smart multi-purpose adaptation design?",
        options: [
          "It replaces East Coast beaches with offshore oil rigs that fund national coal plants.",
          "It lowers sea temperatures across the entire Pacific Ocean by blocking equatorial currents.",
          "It captures 100% of Singapore's industrial CO₂ emissions inside hollow concrete breakwaters.",
          "It reclaims ~800 ha of raised land to block storm surges while creating a freshwater reservoir and parks.",
        ],
        answerIndex: 3,
        hints: [
          "Compare a plain 3-metre sea wall blocking ocean views against reclaiming raised offshore land.",
          "What sits *between* the new raised offshore island and existing East Coast Park?",
        ],
        explanation:
          "Long Island reclaims ~800 hectares of elevated land off East Coast Park to defend low-lying coastal neighbourhoods from sea-level rise while enclosing a brand-new coastal freshwater reservoir and 20 km of waterfront parks.",
      },
      {
        id: "solving-climate-crisis-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-green-plan-action",
        question: "How does Singapore's progressively rising carbon tax (S$25/t in 2024 → S$45/t in 2026–27 → S$50–80/t by 2030) encourage mitigation?",
        options: [
          "By making fossil-fuel emissions steadily costlier so industries invest earlier in clean efficiency.",
          "By paying coastal homeowners directly to build taller concrete walls around beachfront villas.",
          "By banning all international trade and food imports arriving through Jurong and Tuas ports.",
          "By removing all financial incentives for companies to install solar panels or upgrade chillers.",
        ],
        answerIndex: 0,
        hints: [
          "Think about how a predictable rising price per tonne of CO₂ shifts company budgets.",
          "Cutting emissions saves the company real money every year.",
        ],
        explanation:
          "A predictable rising carbon price sends a clear financial signal to power plants, refineries and factories: investing now in solar, energy efficiency and low-carbon tech saves millions in future carbon tax bills.",
      },
      {
        id: "solving-climate-crisis-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-green-plan-action",
        question: "Which pairing correctly classifies TWO Singapore Green Plan 2030 actions as BOTH mitigation and adaptation ('win–win' policies)?",
        options: [
          "Building Marina Barrage tidal gates and raising Pulau Tekong polder dikes",
          "Planting 1 million more urban trees and restoring Sungei Buloh coastal mangroves",
          "Raising Singapore's carbon tax to S$50/t and installing 60,000 EV charging points",
          "Expanding underground MRT tunnels to 360 km and cutting Semakau landfill waste",
        ],
        answerIndex: 1,
        hints: [
          "Which natural actions BOTH absorb CO₂ (mitigation) AND cool streets / block storm waves (adaptation)?",
          "Check every pair carefully — some options are pure adaptation or pure mitigation.",
        ],
        explanation:
          "Planting 1 million trees absorbs CO₂ (mitigation) while shading streets against urban heat (adaptation), and restoring coastal mangroves sequesters blue carbon (mitigation) while absorbing storm-wave energy (adaptation). Marina Barrage/polders are pure adaptation; EVs/carbon tax are pure mitigation.",
      },
      {
        id: "solving-climate-crisis-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "international-agreements",
        question: "A nation emitted 400 Mt of CO₂ in 2015 and pledges a 35% cut in its 2030 Paris NDC. What is its 2030 target cap in Mt?",
        options: [
          "140 Mt of CO₂",
          "240 Mt of CO₂",
          "260 Mt of CO₂",
          "365 Mt of CO₂",
        ],
        answerIndex: 2,
        hints: [
          "Be careful: 35% of 400 is the amount CUT, not the remaining target cap!",
          "Compute 400 − (0.35 × 400), or directly 0.65 × 400.",
        ],
        explanation:
          "A 35% reduction cuts 0.35 × 400 = 140 Mt, leaving a 2030 target cap of 400 − 140 = 260 Mt. Choosing 140 Mt gives the amount *cut* instead of the remaining cap, while 365 Mt mistakenly subtracts 35 directly instead of 35%.",
      },
      {
        id: "solving-climate-crisis-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mitigation-strategies",
        question: "Why is afforestation alone unable to replace phasing out coal, oil and natural gas?",
        options: [
          "Living forests emit far more methane each year than global cattle and rice farms.",
          "Photosynthesis only absorbs nitrogen gas and plays zero role in capturing atmospheric CO₂.",
          "Trees grow instantaneously in one week, causing severe global cooling below −18 °C.",
          "There is insufficient land to offset ~37 billion tonnes of annual CO₂, and wildfires can release it.",
        ],
        answerIndex: 3,
        hints: [
          "Think about scale (~37 Gt CO₂/year), land competition with food farming, growth time and permanence.",
          "What happens to stored forest carbon if a climate-fuelled wildfire burns the trees?",
        ],
        explanation:
          "Afforestation is a valuable complementary carbon sink, but planting enough forest to offset ~37 billion tonnes of annual fossil-fuel CO₂ would displace vast farmland, takes decades to mature, and risks re-releasing carbon in wildfires.",
      },
      {
        id: "solving-climate-crisis-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-green-plan-action",
        question: "Why is systemic government and corporate action considered essential alongside individual green habits?",
        options: [
          "Individuals alone cannot decarbonise national power grids, build 360 km MRT lines or tax heavy industry.",
          "Individual actions like taking public transit or cutting food waste have zero measurable effect anywhere.",
          "Only multinational fossil-fuel companies are legally permitted to plant street trees or recycle plastics.",
          "Governments can solve climate change purely through voluntary citizen recycling without clean energy.",
        ],
        answerIndex: 0,
        hints: [
          "Ask what an individual student CAN control versus what requires national infrastructure and law.",
          "Balance both roles: systemic policy delivers scale and makes individual green choices easy and affordable.",
        ],
        explanation:
          "Individual habits lower personal footprints and drive public demand, yet individuals cannot convert power grids to solar, build MRT networks, set carbon taxes or engineer Long Island — requiring systemic government and corporate leadership.",
      },
      {
        id: "solving-climate-crisis-m2-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "adaptation-strategies",
        question: "A semi-arid farm uses 20,000 litres/day with open flood irrigation and switches to drip irrigation, cutting water demand by 55%. How many litres/day does it NOW use?",
        options: [
          "11,000 litres/day",
          "9,000 litres/day",
          "5,500 litres/day",
          "14,500 litres/day",
        ],
        answerIndex: 1,
        hints: [
          "Read carefully: does the question ask for water SAVED or water NOW USED?",
          "Cutting by 55% leaves 45% still used: compute 0.45 × 20,000.",
        ],
        explanation:
          "Cutting water use by 55% saves 0.55 × 20,000 = 11,000 L/day, leaving 20,000 − 11,000 = 9,000 L/day used. Answering 11,000 L/day gives the water *saved* rather than the new usage.",
      },
      {
        id: "solving-climate-crisis-m2-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "international-agreements",
        question: "Which group of countries championed the slogan '1.5 to Stay Alive' during COP21 negotiations in Paris, and why?",
        options: [
          "Landlocked industrial economies seeking cheaper coal freight corridors across continents.",
          "Arctic oil exporters worried that melting sea ice would halt winter shipping routes.",
          "Small Island Developing States facing existential coastal submergence above 1.5 °C.",
          "High-altitude Alpine states aiming primarily to preserve winter ski-resort snowpacks.",
        ],
        answerIndex: 2,
        hints: [
          "Think of low-lying coral atoll nations such as the Maldives.",
          "Crossing 1.5 °C risks accelerating sea-level rise and storm surges that threaten entire islands.",
        ],
        explanation:
          "Small Island Developing States (SIDS) such as the Maldives pushed urgently for the 1.5 °C aspirational limit under the slogan '1.5 to Stay Alive' because higher warming threatens their physical survival via sea-level rise and coral loss. Students sometimes mistakenly link the slogan to Arctic oil or ski tourism rather than low-lying island survival.",
      },
      {
        id: "solving-climate-crisis-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "international-agreements",
        question: "During each 5-year Paris Agreement 'Global Stocktake', what are participating countries expected to do when updating their Nationally Determined Contributions (NDCs)?",
        options: [
          "Cancel earlier renewable targets whenever global fossil-fuel prices decline.",
          "Pay automatic UN courtroom fines proportional to any missed emissions target.",
          "Transfer ownership of domestic power stations to an international UN energy board.",
          "Submit progressively stronger, more ambitious climate pledges without backsliding.",
        ],
        answerIndex: 3,
        hints: [
          "Think about how a mechanical ratchet only turns forward, never backward.",
          "Remember that Paris NDCs rely on transparent progression rather than UN courtroom fines.",
        ],
        explanation:
          "Under the 5-year ratchet mechanism, countries review collective progress in a Global Stocktake and submit strengthened, more ambitious NDCs rather than backsliding. A classic misconception is assuming the UN imposes automatic courtroom fines on countries that miss voluntary pledges.",
      },
      {
        id: "solving-climate-crisis-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-green-plan-action",
        question: "Alongside planting 1 million more trees, how does Singapore's 'City in Nature' pillar aim to expand everyday access to green space by 2030?",
        options: [
          "Expanding nature parks by 50% so every household lives within a 10-minute walk of a park.",
          "Converting public HDB rooftops into cattle pastures to expand domestic meat supplies.",
          "Replacing naturalised park rivers with straight concrete storm drains in every town.",
          "Doubling coastal expressways so residents can drive to offshore islands in 10 minutes.",
        ],
        answerIndex: 0,
        hints: [
          "Recall the exact park-area expansion percentage and walking-time goal under City in Nature.",
          "Think of walking access to neighbourhood parks rather than highway expansion.",
        ],
        explanation:
          "City in Nature targets expanding nature park area by 50% so every Singapore household lives within a 10-minute walk of a park, alongside restoring mangroves and planting 1 million trees. Confusing this with concrete storm canals or expressways contradicts sponge-city and low-carbon urban design.",
      },
      {
        id: "solving-climate-crisis-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-green-plan-action",
        question: "Singapore requires all newly registered cars and taxis to be cleaner-energy models from 2030. By which later year does Singapore aim to phase out internal combustion engine (ICE) vehicles altogether?",
        options: [
          "By 2032, just two years after the cleaner-energy registration rule starts.",
          "By 2035, halfway between the Green Plan milestone and mid-century.",
          "By 2040, ten years after the cleaner-energy new-registration rule begins.",
          "By 2060, a full decade after Singapore's national net-zero target year.",
        ],
        answerIndex: 2,
        hints: [
          "Distinguish the three Singapore timeline milestones: 2030 (new registrations), ____ (full ICE phase-out) and 2050 (net zero).",
          "It sits ten years after 2030 and ten years before 2050.",
        ],
        explanation:
          "Singapore mandates 100% cleaner-energy new car and taxi registrations from 2030, then aims to phase out internal combustion engine (ICE) vehicles completely by 2040 on the road to net zero in 2050. Mixing up 2030, 2040 and 2050 is a common exam slip.",
      },
      {
        id: "solving-climate-crisis-m2-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-green-plan-action",
        question: "A Year 9 student sets their air-conditioner to 25 °C, walks to the MRT and buys fewer fast-fashion outfits. Beyond lowering their personal emissions, what wider role do these everyday choices play?",
        options: [
          "They immediately shut down natural gas power plants without requiring national laws.",
          "They build market demand for green businesses and signal voters' priorities to leaders.",
          "They remove any need for Singapore's S$100B+ coastal defence plan along East Coast.",
          "They legally force overseas clothing factories to reach net zero under Paris rules.",
        ],
        answerIndex: 1,
        hints: [
          "Think about how millions of everyday consumer and civic choices influence companies and politicians.",
          "Avoid extreme claims that individual habits alone replace national power-grid laws or sea defences.",
        ],
        explanation:
          "Everyday habits like setting air-con to 25 °C, riding the MRT and buying less fast fashion cut personal footprints while growing demand for sustainable businesses and signalling political support for bold climate policy. Claiming individual habits alone close power stations or replace coastal defences exaggerates what individuals can achieve without systemic action.",
      },
    ],
  },

  // =========================================================================
  // PAPER 3: Mastery Evaluation, Trade-offs & Data Calculations (20 MCQs)
  // answerIndex spread: 0:5, 1:5, 2:5, 3:5
  // =========================================================================
  {
    id: "solving-climate-crisis-m3",
    title: "MCQ Paper 3: Mastery Evaluation & Climate Policy Data",
    questions: [
      {
        id: "solving-climate-crisis-m3-q01",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mitigation-strategies",
        question: "A country shifts 100,000 MWh of annual electricity from coal (0.92 t CO₂/MWh) to solar PV (0.04 t CO₂/MWh). How many tonnes of CO₂ are saved per year?",
        options: [
          "4,000 tonnes saved",
          "92,000 tonnes saved",
          "88,000 tonnes saved",
          "96,000 tonnes saved",
        ],
        answerIndex: 2,
        hints: [
          "First find the net CO₂ saving per MWh: 0.92 − 0.04.",
          "Multiply 0.88 tonnes/MWh by 100,000 MWh.",
        ],
        explanation:
          "Switching saves 0.92 − 0.04 = 0.88 t CO₂ per MWh. Over 100,000 MWh, total annual savings = 100,000 × 0.88 = 88,000 tonnes. Answering 92,000 ignores solar's small 0.04 lifecycle manufacturing footprint, while 96,000 mistakenly adds instead of subtracting.",
      },
      {
        id: "solving-climate-crisis-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mitigation-strategies",
        question: "Why can critics warn that relying heavily on Carbon Capture and Storage (CCS) creates a 'moral hazard'?",
        options: [
          "Because CCS pumps pure oxygen underground, instantly triggering destructive earthquakes everywhere.",
          "Because CCS produces electricity cheaper than sunlight, forcing wind farms to close globally.",
          "Because CCS removes too much CO₂ from air, plunging Earth into a rapid polar ice age.",
          "Because promising future CCS may be used as an excuse to delay retiring fossil fuels today.",
        ],
        answerIndex: 3,
        hints: [
          "Think about how fossil-fuel companies might argue for keeping coal/gas plants open if CCS is promised.",
          "CCS is vital for hard-to-abate cement/steel, yet remains costly and tiny compared to total global CO₂.",
        ],
        explanation:
          "While CCS has a legitimate role in hard-to-abate industries like cement and steel, over-promising expensive future CCS risks creating a 'moral hazard' — delaying immediate, cheaper transitions to solar, wind and efficiency today.",
      },
      {
        id: "solving-climate-crisis-m3-q03",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "adaptation-strategies",
        question: "A resort builds a steep vertical concrete sea wall to protect its beachfront. What unintended coastal side effect often occurs along unprotected beaches immediately downdrift?",
        options: [
          "Reflected wave energy and blocked sand transport accelerate erosion on neighbouring unprotected coasts.",
          "Healthy mangrove forests sprout spontaneously across deep offshore shipping channels within days.",
          "Sea levels drop by two metres along the adjacent shoreline due to thermal ocean contraction.",
          "Coral bleaching reverses immediately because concrete walls lower tropical water temperatures.",
        ],
        answerIndex: 0,
        hints: [
          "Think of a limitation of hard coastal engineering from Section 2.",
          "Waves bouncing off rigid concrete scour beach sand and starve downdrift coasts of sediment.",
        ],
        explanation:
          "Rigid concrete sea walls reflect wave energy downward and interrupt natural sediment drift, often accelerating scouring and erosion along unprotected neighbouring shorelines — one key reason engineers increasingly pair walls with soft nature-based buffers.",
      },
      {
        id: "solving-climate-crisis-m3-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "adaptation-strategies",
        question: "Why do coastal planners increasingly prefer 'hybrid' defences (planting mangroves in front of a raised dike) over building an extra-tall bare concrete sea wall?",
        options: [
          "Mangroves completely stop global warming so sea levels never rise another millimetre.",
          "Mangroves cut incoming wave energy 50–70%, allowing shorter, cheaper walls plus blue-carbon storage.",
          "Mangroves grow fully mature in 48 hours and require zero coastal space in busy ports.",
          "Bare concrete walls cannot block tides unless mangrove trees are planted directly on top of concrete.",
        ],
        answerIndex: 1,
        hints: [
          "Compare the wave-dissipating power of mangroves with the construction/maintenance bill of ultra-tall concrete walls.",
          "Also recall the extra ecological and carbon-sink co-benefits.",
        ],
        explanation:
          "Living mangroves dissipate 50–70% of wave energy before waves hit the dike behind them, lowering construction/maintenance costs while supporting fisheries and storing blue carbon — uniting soft and hard engineering strengths.",
      },
      {
        id: "solving-climate-crisis-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "international-agreements",
        question: "Why did the 2015 Paris Agreement win participation from ~195 nations after the 1997 Kyoto Protocol struggled to secure universal backing?",
        options: [
          "Paris exempted all high-income countries from submitting any national emissions plans.",
          "Paris deployed international UN police forces to shut down non-compliant coal mines.",
          "Paris let every nation set voluntary bottom-up NDCs with 5-year reviews rather than top-down caps.",
          "Paris abolished all national carbon taxes in exchange for planting coastal sea walls.",
        ],
        answerIndex: 2,
        hints: [
          "Compare Kyoto's rigid top-down HIC-only caps with Paris's bottom-up voluntary NDC structure.",
          "This design brought HICs, NEEs and LICs into one shared framework.",
        ],
        explanation:
          "Unlike Kyoto's top-down caps restricted to developed nations (which major emitters exited or avoided), Paris invited all ~195 nations to submit self-determined voluntary NDCs backed by transparent 5-year stocktakes.",
      },
      {
        id: "solving-climate-crisis-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "singapore-green-plan-action",
        question: "An industrial facility in Singapore emits 60,000 tonnes of CO₂ per year. How much MORE annual carbon tax (in S$) will it pay when the tax rises from S$25/tonne to S$45/tonne?",
        options: [
          "S$1,500,000 extra per year",
          "S$2,700,000 extra per year",
          "S$600,000 extra per year",
          "S$1,200,000 extra per year",
        ],
        answerIndex: 3,
        hints: [
          "First find the tax INCREASE per tonne: S$45 − S$25 = S$20/tonne.",
          "Multiply S$20/tonne by 60,000 tonnes.",
        ],
        explanation:
          "The tax rises by S$45 − S$25 = S$20 per tonne, so 60,000 × S$20 = S$1,200,000 extra per year. S$1.5M is the old tax bill at S$25/t and S$2.7M is the total new bill at S$45/t rather than the increase.",
      },
      {
        id: "solving-climate-crisis-m3-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "singapore-green-plan-action",
        question: "Singapore's solar capacity grew from 0.4 GWp in 2020 toward a target of 2.0 GWp by 2030. What percentage increase does this represent?",
        options: [
          "400% increase",
          "500% increase",
          "160% increase",
          "80% increase",
        ],
        answerIndex: 0,
        hints: [
          "Find the rise: 2.0 − 0.4 = 1.6 GWp.",
          "Divide 1.6 by the original 0.4 GWp, then multiply by 100. (Careful: growing 5× is NOT a 500% increase!)",
        ],
        explanation:
          "Increase = 2.0 − 0.4 = 1.6 GWp. Percentage increase = (1.6 ÷ 0.4) × 100 = 400%. Choosing 500% confuses a 5-fold final total (500% OF original) with the percentage *increase* (+400%).",
      },
      {
        id: "solving-climate-crisis-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "singapore-green-plan-action",
        question: "Today, over 90% of Singapore's electricity comes from natural gas. Why does transitioning from petrol cars to EVs STILL cut CO₂ emissions now AND cut even more over time?",
        options: [
          "EV batteries generate free nuclear electricity inside each car without plugging into the grid.",
          "Electric motors are far more energy-efficient than petrol engines, and EVs get cleaner as solar/imports grow.",
          "Petrol engines emit pure water vapour whereas EV tyres absorb CO₂ directly from asphalt roads.",
          "Natural gas power plants release zero CO₂ when burning methane for urban street lighting.",
        ],
        answerIndex: 1,
        hints: [
          "Compare the efficiency of an electric motor (~85–90%) against a petrol engine (~25–30%), plus think about future grid decarbonisation.",
          "As Singapore adds ≥2 GWp solar and ASEAN clean imports, every EV already on the road gets cleaner automatically!",
        ],
        explanation:
          "Electric motors convert ~85–90% of battery energy into motion (versus ~25–30% for petrol engines), cutting emissions even on a gas grid — and unlike petrol cars locked into fossil fuel forever, EVs grow progressively cleaner as solar and ASEAN clean imports expand.",
      },
      {
        id: "solving-climate-crisis-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "international-agreements",
        question: "Why does the 'Just Transition' matter when coal-dependent regions close mines and coal power stations to meet Paris targets?",
        options: [
          "It requires coal workers to pay higher personal taxes than renewable energy executives.",
          "It prevents solar and wind farms from ever hiring former industrial technicians.",
          "It retrains fossil-fuel workers and invests in local clean-energy jobs to keep climate policy fair and supported.",
          "It allows every coal-exporting nation to opt out of Paris climate reporting permanently.",
        ],
        answerIndex: 2,
        hints: [
          "Think about what happens politically and socially if a coal town loses its main employer with no support.",
          "'Just' means fair — protecting livelihoods during the shift to green energy.",
        ],
        explanation:
          "A Just Transition supports coal and oil workers through retraining, social protection and clean-energy investment in affected regions — making rapid decarbonisation socially fair and politically durable.",
      },
      {
        id: "solving-climate-crisis-m3-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "singapore-green-plan-action",
        question: "Why does Singapore pair coastal protection (Long Island) with its '30 by 30' indoor/vertical agri-tech goal (the original Green Plan food target, replaced in 2025 by 2035 targets) under the Resilient Future pillar?",
        options: [
          "Because indoor vertical farms physically block storm-surge waves along East Coast beaches.",
          "Because Singapore wants to export 90% of its vegetables to desert countries across Africa.",
          "Because vertical farms require zero electricity and replace solar panels on HDB rooftops.",
          "Because coastal defences protect local land while local food production buffers global climate harvest shocks.",
        ],
        answerIndex: 3,
        hints: [
          "Recall Singapore's TWO distinct vulnerabilities: 30% low-lying land AND >90% imported food!",
          "Long Island tackles coastal flooding; '30 by 30' tackles global food-supply shocks.",
        ],
        explanation:
          "Climate resilience requires tackling both local physical hazards (coastal flooding via Long Island) and imported supply-chain risks (raising local food production — originally 30% of nutritional needs by 2030, now 20% of fibre and 30% of protein by 2035 — so climate droughts abroad do not trigger severe food shortages).",
      },
      {
        id: "solving-climate-crisis-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mitigation-strategies",
        question: "Why does cutting a country's electricity demand through insulation, LEDs and smart district cooling accelerate the transition to renewables?",
        options: [
          "Lower total demand means fewer solar farms, turbines and grid batteries are needed to reach 100% clean power.",
          "Using less electricity causes wind speeds and daily tropical sunshine hours to increase automatically.",
          "Building insulation absorbs methane directly from urban streets and converts it into liquid hydrogen.",
          "LED bulbs operate only when connected directly to underground geothermal steam reservoirs.",
        ],
        answerIndex: 0,
        hints: [
          "Remember: 'the cleanest kilowatt-hour is the one never wasted'.",
          "Think how much easier it is to power a smaller total energy load using clean renewables.",
        ],
        explanation:
          "Improving energy efficiency shrinks the total electricity a society needs, making it far faster, cheaper and less land-intensive for solar, wind and batteries to replace fossil fuels completely.",
      },
      {
        id: "solving-climate-crisis-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "adaptation-strategies",
        question: "Why can relying exclusively on hard engineering (such as ever-taller sea walls) become unsustainable for low-income coastal countries over a 100-year horizon?",
        options: [
          "Concrete sea walls melt instantly whenever tropical ocean temperatures exceed 26.5 °C.",
          "Escalating sea-level rise demands hugely expensive repeated height upgrades and maintenance that LICs cannot afford.",
          "Sea walls cause global atmospheric CO₂ to double every decade through concrete evaporation.",
          "Hard engineering is legally forbidden by the Paris Agreement for all countries south of the equator.",
        ],
        answerIndex: 1,
        hints: [
          "Think about capital cost, ongoing maintenance, rising baseline seas and LIC budgets.",
          "What happens if an expensive wall is eventually overtopped (recall Japan 2011 or rising storm surges)?",
        ],
        explanation:
          "Hard coastal structures carry huge upfront and ongoing upgrade costs as seas continue climbing, straining LIC budgets and risking catastrophic flooding if overtopped — which is why combining soft mangroves, early warnings and managed retreat is vital.",
      },
      {
        id: "solving-climate-crisis-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "singapore-green-plan-action",
        question: "Floating solar farms like Singapore's 60 MWp Tengeh Reservoir installation offer TWO special advantages over land-based solar farms in a dense city-state. What are they?",
        options: [
          "They block all coastal tsunamis and generate electricity exclusively during midnight rainstorms.",
          "They replace freshwater reservoirs with seawater and eliminate the need for MRT rail networks.",
          "They conserve scarce urban land while cooling panels over water to boost electrical efficiency.",
          "They filter plastic microfibres chemically while injecting liquid CO₂ beneath reservoir rock.",
        ],
        answerIndex: 2,
        hints: [
          "Think about land scarcity in ~735 km² Singapore AND how heat affects solar panel performance.",
          "Also consider reduced water evaporation from the shaded reservoir!",
        ],
        explanation:
          "Floating solar panels avoid competing for scarce urban land (for housing, parks or industry) AND benefit from natural evaporative cooling over water, boosting solar panel efficiency by ~5–15% while reducing reservoir evaporation.",
      },
      {
        id: "solving-climate-crisis-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "international-agreements",
        question: "At COP27 and COP28, vulnerable nations secured a historic 'Loss and Damage Fund'. How does Loss and Damage differ from ordinary mitigation or adaptation funding?",
        options: [
          "It exclusively finances new offshore oil exploration across wealthy European coastlines.",
          "It pays only for rooftop solar panels installed inside high-income capital cities.",
          "It replaces all national coastal adaptation plans with mandatory space-based sunshades.",
          "It helps vulnerable nations recover from irreversible climate harms that adaptation could not prevent.",
        ],
        answerIndex: 3,
        hints: [
          "Think of the three pillars of UN climate action: Mitigation (preventing warming), Adaptation (preparing), and Loss & Damage (when impacts exceed adaptation limits).",
          "Examples: destroyed coastal villages, permanently salinised farmland or lost islands.",
        ],
        explanation:
          "Loss and Damage addresses irreversible climate harm — such as permanently submerged land, wiped-out harvests or extreme storm destruction — that goes beyond what vulnerable LICs and SIDS can adapt away.",
      },
      {
        id: "solving-climate-crisis-m3-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-green-plan-action",
        question: "How does expanding Singapore's MRT rail network to about 360 km by the early 2030s connect systemic policy directly to individual climate action?",
        options: [
          "It bans all pedestrians from walking outdoors during tropical afternoon showers.",
          "It makes low-carbon commuting fast, affordable and convenient so individuals choose transit over cars.",
          "It eliminates the need for Singapore to import any clean electricity via the ASEAN Power Grid.",
          "It raises personal petrol consumption by encouraging longer private highway commutes.",
        ],
        answerIndex: 1,
        hints: [
          "Think about how government infrastructure makes the 'green choice' the easiest everyday habit.",
          "Goal: 8 in 10 households within a 10-minute walk of an MRT station.",
        ],
        explanation:
          "When government investment puts 8 in 10 households within a 10-minute walk of an MRT station, choosing low-carbon public transport becomes faster and cheaper than driving — showing how systemic action unlocks widespread individual action.",
      },
      {
        id: "solving-climate-crisis-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "singapore-green-plan-action",
        question: "A Singapore refinery currently pays S$1,000,000/year in carbon tax at S$25/tonne. If Singapore raises its carbon tax to S$50/tonne by 2030, by what percentage must the refinery cut its annual CO₂ emissions just to keep its annual tax bill unchanged?",
        options: [
          "By 50% of its current emissions",
          "By 25% of its current emissions",
          "By 100% of its current emissions",
          "By 75% of its current emissions",
        ],
        answerIndex: 0,
        hints: [
          "Notice that the tax rate per tonne doubles from S$25/tonne to S$50/tonne.",
          "If each tonne costs twice as much, what fraction of your original tonnage can you emit to pay the exact same total bill?",
        ],
        explanation:
          "Because the carbon tax doubles from S$25/t to S$50/t, the refinery must halve its annual emissions (a 50% cut, from 40,000 t down to 20,000 t) to keep its annual bill at S$1,000,000. Choosing 25% mistakenly uses the S$25 rate rise as a percentage rather than calculating the proportional doubling.",
      },
      {
        id: "solving-climate-crisis-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "adaptation-strategies",
        question: "Before naturalisation, a 2.7 km concrete monsoon canal like Bishan–Ang Mo Kio Park held 50,000 m³ of storm runoff. Converting it into a meandering sponge-city river boosted flood storage capacity by 40%. What is its new storage capacity?",
        options: [
          "20,000 m³ of storm runoff",
          "54,000 m³ of storm runoff",
          "70,000 m³ of storm runoff",
          "90,000 m³ of storm runoff",
        ],
        answerIndex: 2,
        hints: [
          "First calculate 40% of 50,000 m³ to find the extra storage gained.",
          "Remember to ADD that extra 20,000 m³ onto the original 50,000 m³ capacity.",
        ],
        explanation:
          "A 40% expansion adds 0.40 × 50,000 = 20,000 m³, raising total flood storage to 50,000 + 20,000 = 70,000 m³. A frequent student slip is stopping at 20,000 m³ (the added capacity alone) or adding 40,000 directly to get 90,000 m³.",
      },
      {
        id: "solving-climate-crisis-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mitigation-strategies",
        question: "A canteen uses 200 kg of beef each month (27 kg CO₂-equivalent per kg). If it replaces 50% of that beef with lentils (1 kg CO₂-equivalent per kg), how many kg of CO₂-equivalent are saved monthly?",
        options: [
          "2,600 kg CO₂-equivalent saved",
          "2,700 kg CO₂-equivalent saved",
          "5,200 kg CO₂-equivalent saved",
          "2,800 kg CO₂-equivalent saved",
        ],
        answerIndex: 0,
        hints: [
          "Find how many kilograms of beef are switched: 50% of 200 kg = 100 kg.",
          "Subtract lentils' small footprint first (27 − 1 = 26 kg saved per kg switched), then multiply by 100.",
        ],
        explanation:
          "Replacing 50% switches 100 kg of food, saving 27 − 1 = 26 kg CO₂-equivalent per kg, for a monthly saving of 100 × 26 = 2,600 kg CO₂-equivalent. Selecting 2,700 kg forgets to subtract lentils' 1 kg footprint, while 5,200 kg mistakenly switches all 200 kg instead of 50%.",
      },
      {
        id: "solving-climate-crisis-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "international-agreements",
        question: "Beyond diplomatic peer pressure, how did the Paris Agreement's clear 1.5 °C / well below 2 °C benchmark accelerate global mitigation across energy markets?",
        options: [
          "It banned private companies from funding grid battery research across HICs.",
          "It fixed identical government electricity tariffs inside all 195 signatory nations.",
          "It required solar manufacturers to donate panels free of charge to UN agencies.",
          "It sent a clear market signal to investors, driving solar and battery costs down over 80%.",
        ],
        answerIndex: 3,
        hints: [
          "Think about what investors do when ~195 governments signal a long-term shift away from fossil fuels.",
          "Recall how mass clean-tech investment affected solar and battery prices after 2015.",
        ],
        explanation:
          "By uniting ~195 countries around a long-term 1.5 °C / <2 °C decarbonisation trajectory, Paris created a powerful market signal that attracted massive clean-tech investment and helped push solar and battery prices down by over 80%. Paris does not dictate global electricity prices or mandate free panel donations.",
      },
      {
        id: "solving-climate-crisis-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "adaptation-strategies",
        question: "With roughly one-third of the Netherlands below sea level, why did Dutch engineers pair coastal dikes and polders with 'Room for the River' (deliberately lowering selected floodplains)?",
        options: [
          "To drain wetlands permanently so farmers can grow desert crops in coastal deltas.",
          "To let swollen storm-fed rivers spread safely across floodplains without bursting city dikes.",
          "To raise concrete river walls taller so storm runoff accelerates straight into ports.",
          "To pump salty seawater inland to power hydroelectric dams during winter surges.",
        ],
        answerIndex: 1,
        hints: [
          "Think about what happens to river water pressure when you squeeze a swollen river between ever-taller narrow walls.",
          "Giving a river designated space to expand lowers peak flood levels near dense towns.",
        ],
        explanation:
          "'Room for the River' lowers designated floodplains so swollen rivers can spread out safely during extreme rainfall, relieving pressure on urban dikes. Relying only on taller narrow concrete walls can trap and speed runoff, increasing catastrophic breach risk downstream.",
      },
    ],
  },

  // =========================================================================
  // PAPER 4: Clean Energy, Carbon Sinks & Food Systems (20 MCQs)
  // answerIndex spread: 0:5, 1:5, 2:5, 3:5
  // =========================================================================
  {
    id: "solving-climate-crisis-m4",
    title: "MCQ Paper 4: Clean Energy, Carbon Sinks & Food Systems",
    questions: [
      {
        id: "solving-climate-crisis-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "mitigation-strategies",
        question: "In the climate bathtub analogy, turning down the tap represents cutting emissions at the source. What does 'widening the drain' represent?",
        options: [
          "Building taller concrete sea walls along low-lying urban harbours.",
          "Expanding natural carbon sinks like forests and engineered removals like CCS.",
          "Installing bright reflective roof coatings across dense tropical flats.",
          "Constructing elevated concrete cyclone shelters for coastal villages.",
        ],
        answerIndex: 1,
        hints: [
          "Think about which process removes CO₂ *out* of the atmospheric bathtub.",
          "Sea walls, cool roofs and cyclone shelters are all adaptation rather than carbon sinks.",
        ],
        explanation:
          "Widening the drain represents expanding carbon removal sinks — such as afforestation, reforestation, mangroves, peatlands and CCS — to pull CO₂ out of the atmosphere. A frequent misconception is classifying sea walls or cyclone shelters as part of the carbon drain, when they are adaptation defences.",
      },
      {
        id: "solving-climate-crisis-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "mitigation-strategies",
        question: "Why is decarbonising the electricity and heating grid treated as the #1 mitigation lever worldwide?",
        options: [
          "Because power stations are the only source of methane in urban atmospheres.",
          "Because electricity generation is legally controlled by a single UN agency.",
          "Because solar panels can instantly replace every coastal sea wall globally.",
          "Because burning coal, oil and gas for power and heat forms the largest share of CO₂.",
        ],
        answerIndex: 3,
        hints: [
          "Think about which sector currently releases the single largest share of global CO₂.",
          "Clean electricity also unlocks zero-tailpipe EVs and cleaner heating/cooling.",
        ],
        explanation:
          "Electricity and heating from coal, oil and gas make up the single largest share of global CO₂ emissions, so transitioning grids to solar, wind, hydro and nuclear cuts emissions at the biggest source while powering clean transport. Confusing electricity CO₂ with urban methane misidentifies the main gas involved.",
      },
      {
        id: "solving-climate-crisis-m4-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mitigation-strategies",
        question: "When a nation reaches 'net-zero emissions', which two hard-to-abate sectors are most commonly cited as leaving tiny unavoidable emissions that require carbon-removal offsets?",
        options: [
          "Long-haul aviation and industrial cement production",
          "Residential LED lighting and urban bicycle commuting",
          "Rooftop solar generation and municipal rainwater harvesting",
          "Public MRT rail lines and permeable park pavements",
        ],
        answerIndex: 0,
        hints: [
          "Which industries rely on ultra-dense jet fuel or chemical limestone reactions that are very hard to electrify?",
          "Eliminate clean technologies like LEDs, MRT rail and rooftop solar.",
        ],
        explanation:
          "Aviation and cement (alongside heavy steel) are hard-to-abate sectors where tiny unavoidable emissions remain even after rapid electrification, requiring equivalent carbon removals via sinks or CCS to hit net zero. Students sometimes confuse hard-to-abate industry with easily electrified lighting or rail transit.",
      },
      {
        id: "solving-climate-crisis-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mitigation-strategies",
        question: "Alongside grid-scale lithium batteries, how does 'pumped hydro' storage help stabilise an electricity grid powered heavily by solar and wind?",
        options: [
          "By burning extra coal underground whenever solar farms produce daytime surpluses.",
          "By pumping salty ocean water onto city roofs to cool buildings during midday heat.",
          "By pumping water uphill with surplus clean power and releasing it through turbines later.",
          "By diverting monsoon rivers into underground limestone vaults to absorb methane gas.",
        ],
        answerIndex: 2,
        hints: [
          "Think of a giant water battery using gravity between a lower reservoir and an upper reservoir.",
          "Surplus noon solar lifts water up; night-time demand lets water flow back down through generators.",
        ],
        explanation:
          "Pumped hydro acts like a giant gravitational battery: surplus solar or wind electricity pumps water into an upper reservoir, then releases it back downhill through hydroelectric turbines whenever wind or sunlight drops. Confusing it with burning backup coal misses how clean storage solves intermittency.",
      },
      {
        id: "solving-climate-crisis-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mitigation-strategies",
        question: "Why can Iceland supply steady, low-carbon geothermal power year-round while a flat city-state like Singapore cannot replicate geothermal energy?",
        options: [
          "Geothermal plants require shallow volcanic or tectonic heat sources that Singapore lacks.",
          "Geothermal turbines operate only where winter air temperatures stay below freezing.",
          "Singapore lacks seawater needed to spin underground geothermal steam generators.",
          "Geothermal power emits excessive CO₂ under humid equatorial weather conditions.",
        ],
        answerIndex: 0,
        hints: [
          "Connect back to tectonic geography: where does Iceland sit relative to plate margins?",
          "Geothermal energy taps natural underground volcanic heat rather than cold air or seawater.",
        ],
        explanation:
          "Iceland sits on the volcanically active Mid-Atlantic Ridge with abundant shallow geothermal heat, whereas Singapore sits far from active volcanic margins and lacks accessible geothermal reservoirs. Thinking geothermal requires freezing winter air is a common geographical misconception.",
      },
      {
        id: "solving-climate-crisis-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mitigation-strategies",
        question: "Which major 21st-century disaster intensified public safety worries about expanding nuclear fission reactors as a climate mitigation tool?",
        options: [
          "The 1970 Cyclone Bhola storm surge in coastal Bangladesh",
          "The 2015 Nepal earthquake across the Kathmandu Valley",
          "The 1997 Kyoto climate treaty dispute across Europe",
          "The 2011 Fukushima nuclear accident in Japan",
        ],
        answerIndex: 3,
        hints: [
          "Connect back to your Tsunami & Japan 2011 case study!",
          "A massive tsunami overtopped coastal barriers and triggered meltdowns at a coastal nuclear power plant.",
        ],
        explanation:
          "The 2011 Fukushima nuclear disaster in Japan highlighted safety and radioactive-contamination risks alongside high upfront costs and radioactive waste storage, slowing public support for nuclear fission in several countries. Cyclone Bhola (1970) and Nepal (2015) were weather and earthquake disasters unrelated to nuclear plants.",
      },
      {
        id: "solving-climate-crisis-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mitigation-strategies",
        question: "Why do geographers stress pairing Electric Vehicle (EV) adoption with a rapid shift to renewable electricity grids?",
        options: [
          "Because EV batteries physically break down if charged using natural gas or coal power.",
          "Because EVs charged from solar or wind slash lifecycle CO₂ far more than coal-charged EVs.",
          "Because petrol cars automatically stop emitting exhaust once wind farms open nearby.",
          "Because renewable grids eliminate the need for any public MRT lines or cycling paths.",
        ],
        answerIndex: 1,
        hints: [
          "Trace where an EV's electricity comes from before it enters the car battery.",
          "Compare total lifecycle emissions of an EV charged on coal versus one charged on solar/wind.",
        ],
        explanation:
          "EVs produce zero tailpipe CO₂, yet their overall climate benefit depends heavily on how the charging electricity is generated: charging EVs from solar and wind slashes lifecycle emissions far more than charging from coal. Thinking EV batteries cannot charge on fossil grids confuses operational chemistry with lifecycle emissions.",
      },
      {
        id: "solving-climate-crisis-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mitigation-strategies",
        question: "Why does expanding high-capacity MRT rail networks and cycling lanes cut transport energy demand even further than swapping every petrol car for a private EV?",
        options: [
          "Because underground trains generate extra electricity whenever doors open at stations.",
          "Because cycling lanes prevent urban trees from absorbing CO₂ along main boulevards.",
          "Because mass rail transit and cycling use far less energy per passenger than individual cars.",
          "Because private EVs release more tailpipe methane than older diesel freight lorries.",
        ],
        answerIndex: 2,
        hints: [
          "Compare moving 1,000 commuters inside one electric MRT train versus moving 1,000 heavy private cars.",
          "Think about energy efficiency per passenger-kilometre.",
        ],
        explanation:
          "High-capacity MRT trains and cycling lanes move far more people per unit of electricity and road space than private vehicles, slashing total transport energy demand even below private EVs. Claiming private EVs emit tailpipe methane confuses electric motors with fossil combustion or agriculture.",
      },
      {
        id: "solving-climate-crisis-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mitigation-strategies",
        question: "After Carbon Capture and Storage (CCS) traps industrial CO₂ from a cement or steel smokestack and compresses it into liquid form, where is it stored long term?",
        options: [
          "Inside shallow coastal fish ponds behind newly restored mangrove belts.",
          "Inside open-air concrete storage tanks built atop residential housing estates.",
          "Released directly into upper-stratosphere clouds using high-altitude balloons.",
          "Injected deep underground into depleted oil/gas reservoirs or porous saline aquifers.",
        ],
        answerIndex: 3,
        hints: [
          "Think of deep, sealed geological rock formations that already trapped oil, gas or salty water for millions of years.",
          "Focus on the 'Storage' part of Carbon Capture and Storage.",
        ],
        explanation:
          "CCS compresses captured CO₂ into a dense liquid and injects it deep underground into sealed depleted oil and gas reservoirs or porous saline aquifers to keep it out of the atmosphere. Open-air tanks or shallow coastal ponds could never securely store industrial volumes of pressurised CO₂.",
      },
      {
        id: "solving-climate-crisis-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mitigation-strategies",
        question: "A country proposes converting 40% of its prime arable farmland into fast-growing pine plantations solely to offset power-plant CO₂. What major drawback does this plan risk?",
        options: [
          "Competing with food farming for fertile land, shrinking harvests and raising food prices.",
          "Causing pine trees to release more CO₂ during daytime photosynthesis than coal plants.",
          "Stopping rainfall permanently across surrounding agricultural river basins within weeks.",
          "Violating the Paris Agreement's ban on counting forest sinks toward net-zero goals.",
        ],
        answerIndex: 0,
        hints: [
          "Recall the key limitations of mass afforestation: slow growth, wildfire risk and land competition.",
          "What happens to national food supplies if huge areas of good cropland become timber plantations?",
        ],
        explanation:
          "Large-scale afforestation requires vast land area; converting fertile cropland into carbon-offset plantations competes directly with food farming, risking food shortages and higher food prices. Trees absorb CO₂ during photosynthesis rather than releasing net CO₂, and Paris allows forest sinks as a supplement — not a substitute for cutting fossil fuels.",
      },
      {
        id: "solving-climate-crisis-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mitigation-strategies",
        question: "Roughly what share of global human greenhouse gas emissions comes from agriculture and food systems?",
        options: [
          "Less than 2%, making dietary shifts irrelevant to global climate mitigation",
          "Nearly 80%, far larger than all global electricity, industry and transport combined",
          "Approximately a quarter (around 25%), making food waste and diets major levers",
          "Exactly 0%, because biological farming never emits greenhouse gases into air",
        ],
        answerIndex: 2,
        hints: [
          "Think of cattle methane, flooded rice paddies, deforestation for pasture and rotting food waste.",
          "Recall the fraction cited in the guide: roughly one-____ of global emissions.",
        ],
        explanation:
          "Agriculture drives roughly a quarter (~25%) of global greenhouse gas emissions, meaning cutting food waste, shifting toward plant-rich diets, adding red seaweed to cattle feed and improving rice cultivation are essential mitigation levers. Assuming agriculture emits under 2% severely underestimates food-system emissions.",
      },
      {
        id: "solving-climate-crisis-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mitigation-strategies",
        question: "How does 'alternate wetting and drying' in tropical rice paddies cut agricultural methane (CH₄) emissions?",
        options: [
          "By flooding rice terraces twice as deeply so methane stays dissolved permanently.",
          "By periodically draining flooded fields so oxygen curbs anaerobic methane bacteria.",
          "By replacing rice seedlings with imported beef cattle during dry monsoon months.",
          "By burning dried rice straw across fields to convert methane into clean nitrogen.",
        ],
        answerIndex: 1,
        hints: [
          "Methane-producing microbes thrive in waterlogged, oxygen-free (anaerobic) mud.",
          "What happens to those microbes when farmers allow paddy soil to dry and aerate periodically?",
        ],
        explanation:
          "Continuous flooding creates oxygen-free mud where anaerobic bacteria generate large amounts of methane; periodically draining rice paddies (alternate wetting and drying) lets oxygen enter the soil and sharply cuts CH₄ emissions while saving water. Flooding fields even deeper worsens anaerobic methane output.",
      },
      {
        id: "solving-climate-crisis-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mitigation-strategies",
        question: "Why does throwing edible food waste into landfill bins worsen near-term global warming more intensely than preventing waste in the first place?",
        options: [
          "Rotting food buried without oxygen in landfills emits potent short-lived methane (CH₄).",
          "Landfill food waste reflects outgoing sunlight back toward the Sun during summer.",
          "Discarded vegetables react with rainwater to create radioactive nuclear waste products.",
          "Food waste cools underground soil so deeply that global glaciers stop melting rapidly.",
        ],
        answerIndex: 0,
        hints: [
          "Think about how organic waste decomposes when buried under layers of rubbish with little oxygen.",
          "Which powerful short-lived greenhouse gas escapes from rotting landfill food?",
        ],
        explanation:
          "When uneaten food is buried in oxygen-poor landfills, anaerobic decomposition releases methane (CH₄), which traps ~80× more heat per tonne than CO₂ over 20 years — on top of wasting all the energy and land used to grow that food. Thinking landfill food reflects sunlight confuses biological decay with surface albedo.",
      },
      {
        id: "solving-climate-crisis-m4-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mitigation-strategies",
        question: "A power plant generates 200,000 MWh/year from coal (0.90 t CO₂/MWh). How many MORE tonnes of CO₂ per year are saved by switching 100% to offshore wind (0.02 t/MWh) instead of switching 100% to natural gas (0.40 t/MWh)?",
        options: [
          "100,000 tonnes more saved per year",
          "176,000 tonnes more saved per year",
          "80,000 tonnes more saved per year",
          "76,000 tonnes more saved per year",
        ],
        answerIndex: 3,
        hints: [
          "Compare the emission factors of natural gas (0.40 t/MWh) and offshore wind (0.02 t/MWh).",
          "Multiply the extra saving per MWh (0.40 − 0.02 = 0.38 t/MWh) by 200,000 MWh.",
        ],
        explanation:
          "Switching coal to natural gas saves (0.90 − 0.40) × 200,000 = 100,000 t/yr, whereas switching coal to offshore wind saves (0.90 − 0.02) × 200,000 = 176,000 t/yr — saving 176,000 − 100,000 = 76,000 tonnes MORE per year. Selecting 80,000 tonnes ignores wind's 0.02 t/MWh lifecycle footprint, while 176,000 gives total wind savings rather than the difference.",
      },
      {
        id: "solving-climate-crisis-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "adaptation-strategies",
        question: "Which trio of coastal ecosystems captures and stores 'blue carbon' while also helping buffer shorelines against climate impacts?",
        options: [
          "Concrete breakwaters, steel storm gates and granite riprap jetties",
          "Alpine glaciers, desert sand dunes and high-altitude granite plateaus",
          "Coastal mangroves, underwater seagrasses and tidal salt marshes",
          "Offshore oil rigs, deep-sea shipping lanes and reclaimed container ports",
        ],
        answerIndex: 2,
        hints: [
          "Blue carbon is biological carbon locked away in vegetated coastal ecosystems and muddy sediments.",
          "Eliminate man-made concrete/steel structures and inland mountains or deserts.",
        ],
        explanation:
          "Coastal mangroves, seagrasses and tidal salt marshes are Earth's primary 'blue carbon' ecosystems, locking vast stores of organic carbon in waterlogged coastal soils while buffering wave energy and supporting marine nurseries. Concrete breakwaters and ports are hard artificial structures, not blue-carbon habitats.",
      },
      {
        id: "solving-climate-crisis-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-green-plan-action",
        question: "Under Singapore's Energy Reset pillar, approximately how many households can Singapore's 2030 target of at least 2 GWp of solar capacity supply?",
        options: [
          "About 35,000 households",
          "About 350,000 households",
          "About 3,500,000 households",
          "About 10,000 households",
        ],
        answerIndex: 1,
        hints: [
          "Recall the exact Energy Reset figure paired with Singapore's ≥2 GWp solar target.",
          "Think in the hundreds of thousands — not tens of thousands and not millions.",
        ],
        explanation:
          "Expanding solar deployment to at least 2 gigawatt-peak (2 GWp) by 2030 across HDB rooftops, industrial roofs and floating reservoirs can power roughly 350,000 Singapore households. Confusing 350,000 with 35,000 or 3.5 million misstates the figure by a factor of ten.",
      },
      {
        id: "solving-climate-crisis-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mitigation-strategies",
        question: "Beyond slashing tailpipe CO₂ emissions, what immediate local health co-benefit do dense cities gain when buses, cars and freight shift from petrol and diesel to electric power?",
        options: [
          "Higher daytime urban temperatures from electric motor exhaust gases.",
          "Complete elimination of flash flooding along paved inner-city streets.",
          "Lower electricity demand across coastal desalination and water plants.",
          "Cleaner urban air with sharply reduced toxic exhaust pollution along roads.",
        ],
        answerIndex: 3,
        hints: [
          "Think about what petrol and diesel exhaust pipes pump out right beside pavements and schools.",
          "Electric motors have no tailpipe combustion fumes.",
        ],
        explanation:
          "Shifting cars, buses and freight to electric vehicles removes tailpipe combustion fumes, delivering cleaner urban air and better respiratory health right away alongside climate mitigation. Claiming EVs eliminate flash flooding confuses transport mitigation with sponge-city flood adaptation.",
      },
      {
        id: "solving-climate-crisis-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "singapore-green-plan-action",
        question: "Singapore's 60 MWp Tengeh Floating Solar Farm spans roughly 45 football fields across a freshwater reservoir. Which essential municipal service does its clean electricity directly power?",
        options: [
          "Singapore's five local water-treatment plants",
          "All international passenger aircraft departing Changi Airport",
          "Every heavy petrochemical refinery located on Jurong Island",
          "All cross-border freight trains running across mainland Malaysia",
        ],
        answerIndex: 0,
        hints: [
          "Notice which national water agency (PUB) operates Tengeh Reservoir.",
          "Its 60 MWp output cleanly runs local freshwater treatment infrastructure.",
        ],
        explanation:
          "The 60 MWp Tengeh Floating Solar Farm generates enough clean electricity to power Singapore's five local water-treatment plants, making Singapore's waterworks one of the greenest in the world. Expecting one 60 MWp solar farm to power international aviation or all petrochemical refineries vastly overestimates its output.",
      },
      {
        id: "solving-climate-crisis-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "international-agreements",
        question: "Earth's atmospheric CO₂ concentration has climbed past 420 ppm. At the point when humanity achieves global net-zero CO₂ emissions, what happens to atmospheric CO₂ stock?",
        options: [
          "Atmospheric CO₂ drops back to 280 ppm within twelve months automatically.",
          "Inflows equal outflows, halting further net build-up of atmospheric CO₂.",
          "Atmospheric CO₂ doubles immediately as deep oceans release stored carbon.",
          "Global sea levels drop instantly by two metres across equatorial oceans.",
        ],
        answerIndex: 1,
        hints: [
          "Recall the climate bathtub diagram: Net Zero = Inflow equals Outflow.",
          "Does stopping a bathtub from filling instantly empty all the water already inside it?",
        ],
        explanation:
          "At net zero, human CO₂ inflows equal carbon-sink outflows, stabilising the atmospheric CO₂ stock so it stops climbing further. A widespread misconception is thinking net zero instantly resets CO₂ to pre-industrial 280 ppm or stops locked-in sea-level rise overnight.",
      },
      {
        id: "solving-climate-crisis-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "adaptation-strategies",
        question: "Why does draining coastal mangroves or clearing tropical peatlands create a double climate setback compared with conserving them?",
        options: [
          "It raises ocean surface albedo while stopping solar panels from operating.",
          "It cools regional air too rapidly while eliminating agricultural water needs.",
          "It ends future carbon uptake AND releases vast stored carbon back into air.",
          "It turns natural floodplains into storm-proof concrete walls automatically.",
        ],
        answerIndex: 2,
        hints: [
          "Think about BOTH what living mangroves/peatlands absorb each year AND what sits locked inside their muddy soils.",
          "Disturbing waterlogged organic soils exposes centuries of trapped carbon to oxygen.",
        ],
        explanation:
          "Intact mangroves and peatlands act as massive natural carbon sinks; clearing or draining them destroys ongoing photosynthesis uptake AND oxidises centuries of buried organic carbon back into the atmosphere (while removing natural flood buffers). Thinking drained wetlands automatically form storm-proof defences reverses how coastal ecosystems protect shorelines.",
      },
    ],
  },

  // =========================================================================
  // PAPER 5: Coastal Defences, Farming & Urban Resilience (20 MCQs)
  // answerIndex spread: 0:5, 1:5, 2:5, 3:5
  // =========================================================================
  {
    id: "solving-climate-crisis-m5",
    title: "MCQ Paper 5: Coastal Defences, Farming & Urban Resilience",
    questions: [
      {
        id: "solving-climate-crisis-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "adaptation-strategies",
        question: "Which trio of engineering landmarks are all hard-engineered tidal storm-surge barriers protecting major coastal cities?",
        options: [
          "Tengeh Floating Solar Farm, Sungei Buloh reserve and Pulau Ubin wetlands",
          "Bishan–Ang Mo Kio Park, Hulhumalé island and Sahel drip-irrigated farms",
          "Marina Barrage (Singapore), Thames Barrier (London) and Maeslantkering (Netherlands)",
          "Semakau Landfill, Jurong Island refineries and the regional ASEAN Power Grid",
        ],
        answerIndex: 2,
        hints: [
          "Look for moveable steel/concrete tidal gates built across coastal estuaries and harbours.",
          "Eliminate nature reserves, sponge parks and clean-energy installations.",
        ],
        explanation:
          "Marina Barrage (Singapore), the Thames Barrier (London) and Maeslantkering (Netherlands) are moveable hard-engineered storm-surge barriers shielding dense urban coasts from high tides and surges. Students often confuse tidal barriers with nature-based parks like Bishan–Ang Mo Kio or energy sites like Tengeh Reservoir.",
      },
      {
        id: "solving-climate-crisis-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "adaptation-strategies",
        question: "By roughly how much can combining urban shade trees, cool reflective white roofs, vertical green facades and breezy wind corridors lower a city's Urban Heat Island temperature?",
        options: [
          "By roughly 2–4 °C",
          "By roughly 15–20 °C",
          "By roughly 0.05–0.1 °C",
          "By roughly 30–35 °C",
        ],
        answerIndex: 0,
        hints: [
          "Think of a meaningful yet realistic tropical street-level cooling range.",
          "Recall the exact figure cited for urban cooling in the adaptation guide.",
        ],
        explanation:
          "Combining street shade trees, high-albedo white roofs, vertical green facades and breezy wind corridors can cut the Urban Heat Island effect by roughly 2–4 °C, sharply easing heatwave stress and air-conditioning demand. Expecting 15–20 °C or 30–35 °C cooling wildly overstates what passive urban design can achieve.",
      },
      {
        id: "solving-climate-crisis-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "adaptation-strategies",
        question: "Even though dense mangroves absorb 50–70% of incoming wave energy, why can ultra-dense urban shipping ports rarely rely on mangrove restoration ALONE?",
        options: [
          "Because mangrove trees release corrosive salt that dissolves concrete ships.",
          "Because coastal mangroves cannot absorb any CO₂ from tropical atmospheres.",
          "Because mangroves increase storm wave heights whenever sea levels climb.",
          "Because mangroves need wide coastal space, take years to grow and cannot alone halt multi-metre surges.",
        ],
        answerIndex: 3,
        hints: [
          "Evaluate the practical limitations of soft coastal engineering inside crowded container ports.",
          "Think about available shoreline width, tree growth time and extreme surge height.",
        ],
        explanation:
          "Mangrove restoration requires wide coastal space and years to mature, and cannot on its own block multi-metre storm surges along compact, ultra-high-value urban ports — which is why hybrid defences or hard barriers remain necessary there. Mangroves reduce wave energy and store blue carbon rather than amplifying waves.",
      },
      {
        id: "solving-climate-crisis-m5-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "adaptation-strategies",
        question: "Beyond damping wave energy and storing blue carbon, how do dense mangrove root systems help muddy coastlines keep pace with gradual sea-level rise?",
        options: [
          "Their leaves freeze tidal water into protective ice ridges along tropical bays.",
          "Their tangled roots trap suspended sediment, gradually building coastal land upward.",
          "Their trunks pump underground freshwater upward to lower nearby ocean levels.",
          "Their branches block rain clouds so river deltas never receive monsoon runoff.",
        ],
        answerIndex: 1,
        hints: [
          "Notice what happens when muddy tidal water slows down inside a dense maze of stilt roots.",
          "Slower water drops its silt and mud particles on the floor of the wetland.",
        ],
        explanation:
          "Tangled mangrove roots slow tidal currents and trap suspended river and marine sediment, naturally accreting (building up) coastal ground elevation over time while creating fish nurseries. Mangroves do not lower global sea levels or block monsoon rainfall.",
      },
      {
        id: "solving-climate-crisis-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "adaptation-strategies",
        question: "Why did Singapore pioneer Dutch-style polder engineering at Pulau Tekong instead of solely piling imported fill sand up above high-tide height?",
        options: [
          "Because polders eliminate all need for drainage pumps or protective coastal dikes.",
          "Because polders convert salty coastal ocean water directly into drinking water.",
          "Because enclosing lower reclaimed land with dikes and pumps drastically cuts fill-sand demand.",
          "Because polders grow dense tropical mangroves inside sealed underground concrete tanks.",
        ],
        answerIndex: 2,
        hints: [
          "Think about how much imported fill sand traditional reclamation needs as sea levels rise.",
          "In a polder, the interior land sits lower than high tide behind a strong outer dike.",
        ],
        explanation:
          "Traditional land reclamation requires vast quantities of costly imported sand to raise entire islands above sea level; a polder rings lower-elevation land with raised dikes and internal drainage pumps, saving huge volumes of fill sand while defending against rising seas. Thinking a polder needs no pumps misses its defining mechanism.",
      },
      {
        id: "solving-climate-crisis-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "adaptation-strategies",
        question: "Which pairing correctly matches a climate-adapted crop variety to the specific region where it tackles the dominant local climate hazard?",
        options: [
          "Frost-tolerant wheat in Singapore; glacier-fed barley across the Maldives",
          "Drought-tolerant maize and millet in the Sahel; salt-tolerant rice in coastal Bangladesh",
          "Salt-tolerant coffee in Iceland; drought-tolerant olives in Norway's fjords",
          "Flood-tolerant cactus in London; permafrost-tolerant bananas across the Netherlands",
        ],
        answerIndex: 1,
        hints: [
          "Match the semi-arid African dryland region with drought crops, and the low-lying Asian delta with brackish saltwater soils.",
          "Recall the two named farming case studies from Section 2.",
        ],
        explanation:
          "Plant breeders developed drought-tolerant maize and millet for hotter dry spells in the semi-arid Sahel, and salt-tolerant rice varieties for brackish, seawater-intruded coastal paddies in Bangladesh. Matching coastal deltas with drought cactus or Arctic regions with tropical crops mismatches hazards and climates.",
      },
      {
        id: "solving-climate-crisis-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "adaptation-strategies",
        question: "Why does traditional open-channel flood irrigation waste so much scarce water in hot, semi-arid farming regions?",
        options: [
          "Roughly half the exposed surface water evaporates in scorching heat before reaching crop roots.",
          "Open channels chemically convert freshwater into unusable salt brine inside soil pores.",
          "Flood channels prevent sunlight from reaching plant leaves during afternoon photosynthesis.",
          "Gravity forces water inside open ditches to flow uphill away from planted seedbeds.",
        ],
        answerIndex: 0,
        hints: [
          "Picture water sitting in wide, shallow, sun-baked trenches under 40 °C tropical heat.",
          "Compare that loss with drip irrigation pipes delivering droplets straight to roots.",
        ],
        explanation:
          "In hot semi-arid regions, roughly half of the water poured into wide open flood channels evaporates into the air before crops can absorb it — which is why piping droplets straight to roots via drip irrigation cuts water demand by 50–70%. Open channels lose water through evaporation, not chemical conversion into brine.",
      },
      {
        id: "solving-climate-crisis-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "adaptation-strategies",
        question: "Alongside satellites, SMS alerts and elevated shelters, what human community network helped Bangladesh slash modern cyclone deaths to under 100?",
        options: [
          "Private cruise liners evacuating rural villagers across the Indian Ocean",
          "International soldiers building concrete dikes overnight during each storm",
          "Foreign airline crews airlifting delta farmers onto Himalayan mountain ridges",
          "Roughly 76,000 trained community volunteers spreading megaphone and door-to-door alerts",
        ],
        answerIndex: 3,
        hints: [
          "Not every rural coastal household owns a smartphone or hears a distant siren.",
          "Recall the exact grassroots network trained after Cyclone Bhola (1970).",
        ],
        explanation:
          "Bangladesh trained roughly 76,000 local community volunteers equipped with megaphones, flags and radio/SMS updates to warn neighbours and guide families into elevated shelters before landfall — proving social organisation is just as vital as satellites. Thinking cruise liners or airlifts evacuated millions ignores how rural preparedness actually works.",
      },
      {
        id: "solving-climate-crisis-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "adaptation-strategies",
        question: "What does 'managed retreat' mean as a coastal adaptation strategy, and what is its main human challenge?",
        options: [
          "Draining coastal wetlands to build hotels, which lowers local property tax revenue.",
          "Relocating vulnerable homes inland, which can uproot communities and spark local opposition.",
          "Extending concrete sea walls further offshore, which prevents ships from docking safely.",
          "Pumping river floodwater into deep mines, which reduces seasonal farm irrigation supplies.",
        ],
        answerIndex: 1,
        hints: [
          "Think of the word 'retreat': moving people and infrastructure back from an eroding, flooding shoreline.",
          "Consider how residents feel when asked to leave ancestral homes, fisheries or businesses.",
        ],
        explanation:
          "Managed retreat deliberately relocates vulnerable coastal homes and infrastructure inland or onto higher ground rather than defending unsustainable shorelines forever; while often cheaper long term, it is socially and politically sensitive because residents may lose livelihoods and historic communities. Extending concrete walls offshore is hard defence, not retreat.",
      },
      {
        id: "solving-climate-crisis-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "adaptation-strategies",
        question: "How do urban planners use 'wind corridors' to adapt dense tropical cities to intensifying heatwaves?",
        options: [
          "By installing giant electric fans on skyscraper rooftops powered by natural gas.",
          "By sealing narrow urban alleys with glass roofs to block all incoming sea breezes.",
          "By aligning building heights and open green avenues so cool breezes flush trapped heat.",
          "By constructing solid concrete blast walls along coastlines to deflect warm monsoon air.",
        ],
        answerIndex: 2,
        hints: [
          "Think about how dense walls of tightly packed skyscrapers trap stagnant hot air between streets.",
          "Designers leave clear pathways for prevailing coastal breezes to pass through estates.",
        ],
        explanation:
          "Wind corridors carefully align building spacing, staggered heights and green open avenues so prevailing breezes penetrate dense urban estates and flush out trapped Urban Heat Island warmth passively. Blocking sea breezes with solid coastal walls or sealed glass roofs would worsen heat build-up.",
      },
      {
        id: "solving-climate-crisis-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "adaptation-strategies",
        question: "A tropical city normally draws 80 million litres/day from rain-fed reservoirs. During a severe climate drought, reservoir supply drops by 25%, so planners expand NEWater wastewater recycling to cover 60% of the shortfall and desalination for the rest. How many million litres/day must NEWater supply?",
        options: [
          "12 million litres/day",
          "48 million litres/day",
          "8 million litres/day",
          "20 million litres/day",
        ],
        answerIndex: 0,
        hints: [
          "First find the drought shortfall: 25% of 80 million litres/day = 20 million litres/day.",
          "Next find NEWater's share of that shortfall: 60% of 20 million litres/day.",
        ],
        explanation:
          "A 25% reservoir drop creates a shortfall of 0.25 × 80 = 20 million litres/day, and NEWater covers 60% of that shortfall: 0.60 × 20 = 12 million litres/day (with desalination providing the remaining 8 million litres/day). Selecting 48 million litres/day wrongly takes 60% of the entire 80 million supply instead of 60% of the shortfall.",
      },
      {
        id: "solving-climate-crisis-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "adaptation-strategies",
        question: "An offshore storm wave carrying 400 kJ of energy strikes a healthy mangrove belt that absorbs 55% of incoming wave energy. How many kJ of wave energy are ABSORBED by the mangroves?",
        options: [
          "180 kJ absorbed",
          "200 kJ absorbed",
          "280 kJ absorbed",
          "220 kJ absorbed",
        ],
        answerIndex: 3,
        hints: [
          "Notice the question asks for energy ABSORBED by the mangroves, not energy remaining behind them.",
          "Compute 55% of 400 kJ (0.55 × 400).",
        ],
        explanation:
          "Mangroves absorb 0.55 × 400 = 220 kJ of wave energy, leaving only 180 kJ to strike the shore or dike behind. Selecting 180 kJ gives the remaining energy passing through rather than the energy absorbed, while 200 kJ and 280 kJ mistakenly apply 50% or 70%.",
      },
      {
        id: "solving-climate-crisis-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-green-plan-action",
        question: "Approximately what percentage of Singapore's total land area sits less than 5 metres above sea level, making coastal defence a top national priority?",
        options: [
          "Approximately 5% of Singapore's land area",
          "Approximately 12% of Singapore's land area",
          "Approximately 30% of Singapore's land area",
          "Approximately 85% of Singapore's land area",
        ],
        answerIndex: 2,
        hints: [
          "Recall Singapore's low-lying coastal risk metric cited in the Green Plan discovery opener.",
          "Nearly one-third of the island sits under 5 m elevation.",
        ],
        explanation:
          "Roughly 30% of Singapore's land area lies less than 5 metres above sea level, explaining why the Resilient Future pillar budgets S$100 billion+ over the next century for polders, Marina Barrage, raised land standards and Long Island. Guessing 5% understates Singapore's vulnerability, while 85% overstates it.",
      },
      {
        id: "solving-climate-crisis-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-green-plan-action",
        question: "Why did Singapore planners favour reclaiming ~800 hectares of raised offshore land ('Long Island') over simply building a 3-metre vertical concrete wall along East Coast Park?",
        options: [
          "A bare wall blocks ocean views for single-use defence, whereas Long Island adds a reservoir and 20 km of parks.",
          "A bare concrete wall cannot stand in tropical seawater for longer than six months without melting.",
          "Reclaiming Long Island eliminates all need for Singapore to import electricity or cut industrial emissions.",
          "Building an offshore island costs zero Singapore dollars because coral reefs form the entire barrier naturally.",
        ],
        answerIndex: 0,
        hints: [
          "Compare a single-purpose concrete wall blocking the beach with multi-purpose urban design.",
          "Remember what gets enclosed *behind* the raised ~800 ha offshore island.",
        ],
        explanation:
          "A 3-metre concrete wall would sever East Coast Park from the sea while serving only one purpose; Long Island shields low-lying East Coast from rising seas AND creates a major new coastal freshwater reservoir plus ~20 km of waterfront parks. Long Island is expensive engineered adaptation, not free or a substitute for mitigation.",
      },
      {
        id: "solving-climate-crisis-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-green-plan-action",
        question: "Because land-scarce Singapore imports over 90% of its food, which farming approach anchored its original '30 by 30' Resilient Future food-security target (replaced in 2025 by 2035 targets)?",
        options: [
          "Clearing Bukit Timah forest to graze free-range beef cattle for local supermarkets",
          "Scaling up high-tech indoor and vertical agri-tech farms maximising yield per square metre",
          "Banning all international food imports immediately regardless of local crop harvests",
          "Flooding coastal parks with seawater to farm traditional open-field wheat crops",
        ],
        answerIndex: 1,
        hints: [
          "Think about how a tiny ~735 km² island can grow 30% of its nutritional needs without clearing nature reserves.",
          "Stacking crops upward indoors multiplies yield per unit of land.",
        ],
        explanation:
          "Singapore's original '30 by 30' goal aimed to produce 30% of nutritional needs locally by 2030 (replaced in 2025 by targets of 20% of fibre and 30% of protein by 2035) using space-efficient indoor and vertical agri-tech farms, buffering Singapore against climate-driven harvest shocks abroad. Clearing nature reserves or banning imports outright would harm ecosystems and threaten food supply.",
      },
      {
        id: "solving-climate-crisis-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "adaptation-strategies",
        question: "Why do adaptation economists often rank satellite early-warning systems and elevated cyclone shelters as the highest-return first investment for low-income coastal deltas?",
        options: [
          "They completely stop sea-level rise and storm surges from ever reaching coastal villages.",
          "They replace agricultural irrigation systems by capturing cyclone rain inside shelters.",
          "They generate exportable electricity that immediately pays off national foreign debts.",
          "They cost a tiny fraction of mega-sea walls yet slash storm mortality by over 99% rapidly.",
        ],
        answerIndex: 3,
        hints: [
          "Compare the cost and speed of Bangladesh's warning network + shelters against multi-billion-dollar concrete barriers.",
          "Think about lives saved per dollar spent.",
        ],
        explanation:
          "Early-warning satellites, SMS/volunteer alerts and elevated shelters cost far less than concrete mega-barriers yet cut cyclone death tolls from >300,000 (1970) to <100 in modern Bangladesh — delivering immense life-saving resilience rapidly. Claiming shelters stop storm surges physically confuses evacuation preparedness with coastal barriers.",
      },
      {
        id: "solving-climate-crisis-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "adaptation-strategies",
        question: "A coastal town must defend 8 km of shoreline. A bare concrete sea wall costs S$15 million/km, whereas restoring mangroves (S$2.5 million/km) in front of a shorter dike (S$7.5 million/km) costs S$10 million/km combined. How much total money does the hybrid option save across all 8 km?",
        options: [
          "S$40 million saved",
          "S$80 million saved",
          "S$20 million saved",
          "S$60 million saved",
        ],
        answerIndex: 0,
        hints: [
          "Find the cost saved per kilometre first: S$15M − (S$2.5M + S$7.5M) = S$5M/km.",
          "Multiply S$5 million/km across the full 8 km coastline.",
        ],
        explanation:
          "The bare wall costs 8 × S$15M = S$120M, while the hybrid defence costs 8 × (S$2.5M + S$7.5M) = S$80M — saving S$120M − S$80M = S$40 million total (plus adding fisheries and blue carbon). Choosing S$80 million reports the hybrid project's total cost rather than the money saved, while S$20M and S$60M isolate just one component.",
      },
      {
        id: "solving-climate-crisis-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mitigation-strategies",
        question: "Which climate action delivers adaptation ONLY (shielding society from impacts) without simultaneously cutting or removing atmospheric greenhouse gases?",
        options: [
          "Planting 1 million shade trees across urban streets and public housing estates",
          "Restoring coastal mangrove forests along muddy shorelines and tidal estuaries",
          "Building a mechanical steel storm-surge barrier across a low-lying harbour mouth",
          "Replacing coal-fired power generators with offshore wind farms and grid batteries",
        ],
        answerIndex: 2,
        hints: [
          "Apply the Cause Test to all four choices: which one does NOT cut or absorb CO₂?",
          "Remember that trees and mangroves are win–win strategies (BOTH mitigation and adaptation), while wind farms are mitigation.",
        ],
        explanation:
          "A mechanical storm-surge barrier (like Marina Barrage or the Thames Barrier) is pure adaptation — it blocks high tides and surges without cutting or removing greenhouse gases. Urban trees and coastal mangroves deliver BOTH adaptation and mitigation (carbon uptake), while offshore wind is pure mitigation.",
      },
      {
        id: "solving-climate-crisis-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "singapore-green-plan-action",
        question: "Which two coastal locations in Singapore are specifically named under the Green Plan 2030's City in Nature pillar for coastal mangrove restoration?",
        options: [
          "Marina Barrage and Tengeh Reservoir",
          "Jurong Island and Changi Airport",
          "Bishan–Ang Mo Kio Park and Semakau Landfill",
          "Sungei Buloh and Pulau Ubin",
        ],
        answerIndex: 3,
        hints: [
          "Think of Singapore's famous wetland reserve in the northwest and its rustic offshore island in the northeast.",
          "Eliminate engineered concrete/reservoir sites like Marina Barrage, Tengeh Reservoir and Semakau.",
        ],
        explanation:
          "Under City in Nature, Singapore restores coastal mangroves at Sungei Buloh and Pulau Ubin, protecting shorelines naturally while storing blue carbon and supporting biodiversity. Marina Barrage and Tengeh Reservoir are engineered hard/energy sites, while Bishan–Ang Mo Kio Park is an inland naturalised river park.",
      },
      {
        id: "solving-climate-crisis-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "international-agreements",
        question: "Why do climate scientists warn that adaptation reaches hard physical and financial limits if global warming climbs unchecked beyond 2.5–3 °C?",
        options: [
          "Because countries legally lose permission to build sea walls once temperatures pass 2.5 °C.",
          "Because multi-metre sea-level rise and extreme heat can overwhelm sea walls and exceed what societies can afford.",
          "Because renewable solar panels stop converting sunlight into power whenever air exceeds 30 °C.",
          "Because higher global warming immediately freezes ocean thermal expansion and ends coastal erosion.",
        ],
        answerIndex: 1,
        hints: [
          "Recall the bathtub analogy: what happens if you only mop the floor while leaving the tap wide open?",
          "Think of low-lying atolls like the Maldives, runaway permafrost feedbacks and escalating engineering bills.",
        ],
        explanation:
          "If unchecked emissions push warming past 2.5–3 °C, runaway feedbacks, coral collapse, unbearable wet-bulb heat and multi-metre sea-level rise can physically overwhelm barriers and bankrupt adaptation budgets — proving adaptation cannot replace rapid mitigation. Warming accelerates rather than halts ocean thermal expansion.",
      },
    ],
  },

  // =========================================================================
  // PAPER 6: COP Treaties, Climate Finance & Singapore Policy (20 MCQs)
  // answerIndex spread: 0:5, 1:5, 2:5, 3:5
  // =========================================================================
  {
    id: "solving-climate-crisis-m6",
    title: "MCQ Paper 6: COP Treaties, Climate Finance & Singapore Policy",
    questions: [
      {
        id: "solving-climate-crisis-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "international-agreements",
        question: "Every year, nearly 200 nations meet at a major United Nations climate summit abbreviated as COP. What does 'COP' stand for?",
        options: [
          "Coalition of Ocean Protectors",
          "Committee on Oil Production",
          "Council of Polar Scientists",
          "Conference of the Parties",
        ],
        answerIndex: 3,
        hints: [
          "Countries that signed the UN climate treaty are legally called 'Parties'.",
          "COP21 in Paris (2015) was the 21st annual gathering of those treaty signatories.",
        ],
        explanation:
          "COP stands for 'Conference of the Parties' — the annual UN summit where ~195 treaty signatories negotiate mitigation targets, adaptation and climate finance. Students sometimes guess 'Coalition of Ocean Protectors' or 'Council of Polar Scientists', overlooking the diplomatic meaning of treaty 'Parties'.",
      },
      {
        id: "solving-climate-crisis-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "international-agreements",
        question: "On the Paris Agreement temperature benchmark scale, approximately how much global average warming above pre-industrial levels has Earth already reached today?",
        options: [
          "About +0.2 °C",
          "About +1.3 °C",
          "About +2.7 °C",
          "About +4.0 °C",
        ],
        answerIndex: 1,
        hints: [
          "Earth is already close to, yet still below, the 1.5 °C Paris aspirational limit.",
          "Compare observed warming today against current 2100 pledge projections (~2.5–2.7 °C).",
        ],
        explanation:
          "Global average temperatures have already risen by roughly +1.3 °C (long-term average) above pre-industrial levels — dangerously close to the 1.5 °C Paris aspiration. Selecting +2.7 °C confuses *today's* observed warming with the *projected 2100* warming under current inadequate NDC pledges (the Ambition Gap).",
      },
      {
        id: "solving-climate-crisis-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "singapore-green-plan-action",
        question: "In which year was the Singapore Green Plan 2030 officially launched as a whole-of-nation sustainability blueprint?",
        options: [
          "2021",
          "2015",
          "2005",
          "2030",
        ],
        answerIndex: 0,
        hints: [
          "It was launched nine years before its 2030 target year.",
          "Do not confuse its launch year with the 2015 Paris Agreement or the 2030 target deadline.",
        ],
        explanation:
          "The Singapore Green Plan 2030 was launched in 2021 to set clear decade-long milestones supporting Singapore's pledge to reach net-zero emissions by 2050. Answering 2015 confuses it with the Paris Agreement, while 2030 is the target year rather than the launch year.",
      },
      {
        id: "solving-climate-crisis-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "international-agreements",
        question: "At UN COP summits, developing nations frequently cite the principle of 'common but differentiated responsibilities'. What does this principle mean?",
        options: [
          "Only Small Island Developing States are responsible for cutting global CO₂ emissions.",
          "Every country must cut identical absolute tonnes of CO₂ regardless of wealth or history.",
          "All nations share climate responsibility, but wealthy historical emitters must cut faster and provide finance.",
          "High-income countries are exempt from clean-energy targets until all NEEs finish industrialising.",
        ],
        answerIndex: 2,
        hints: [
          "Break down both halves: 'common' (every nation participates) vs 'differentiated' (fairness based on history and wealth).",
          "Connect this to HIC historical cumulative CO₂ since 1750 and climate finance.",
        ],
        explanation:
          "'Common but differentiated responsibilities' recognises that all nations share Earth's atmosphere, yet wealthy HICs produced the largest share of historical cumulative CO₂ and have greater financial capacity — so they should decarbonise fastest and support LICs/NEEs with finance and clean tech. Requiring identical cuts from impoverished nations ignores climate justice.",
      },
      {
        id: "solving-climate-crisis-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "international-agreements",
        question: "How is international climate finance ($100 billion+/year from HICs to LICs and SIDS) intended to help developing countries 'leapfrog' during economic growth?",
        options: [
          "By building new coal power grids first before converting them decades later.",
          "By funding direct adoption of clean solar and wind grids without repeating fossil-fuel pollution.",
          "By halting electricity expansion in rural villages until global CO₂ falls to zero.",
          "By paying developing nations to abandon agriculture and import all food by air.",
        ],
        answerIndex: 1,
        hints: [
          "Think of how many developing nations jumped straight to mobile phones without laying landline copper wires everywhere.",
          "Apply that same 'skipping the outdated stage' idea to clean electricity!",
        ],
        explanation:
          "Climate finance helps LICs and SIDS 'leapfrog' straight to affordable solar, wind and battery grids — growing their economies and ending energy poverty without first locking into decades of polluting coal infrastructure. Building new coal plants first is the opposite of leapfrogging.",
      },
      {
        id: "solving-climate-crisis-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "international-agreements",
        question: "When High-Income Countries fall short of delivering their promised $100 billion+/year in climate finance, what diplomatic consequence commonly stalls COP summits?",
        options: [
          "LICs and NEEs lose trust and resist committing to steeper, costlier emissions cuts in updated NDCs.",
          "The United Nations automatically dissolves the Paris Agreement and reinstates the Kyoto Protocol.",
          "Low-income island states immediately halt all local coastal adaptation projects permanently.",
          "Global solar panel and lithium battery manufacturing stops operating across every continent.",
        ],
        answerIndex: 0,
        hints: [
          "Think about trust and fairness when one side breaks a major financial promise in negotiations.",
          "Why would an industrialising NEE hesitate to commit to costly rapid decarbonisation if promised support fails to arrive?",
        ],
        explanation:
          "Unmet HIC climate finance pledges erode diplomatic trust at COP, making NEEs and LICs reluctant to pledge steeper, costlier NDC cuts without reliable funding for clean-energy transitions and adaptation. Shortfalls stall ambition rather than legally dissolving the Paris Agreement.",
      },
      {
        id: "solving-climate-crisis-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "international-agreements",
        question: "Country R emitted 450 Mt of CO₂ in 2015 and pledges a 40% reduction by 2030 in its Paris NDC. How many Mt of CO₂ must Country R CUT per year by 2030?",
        options: [
          "270 Mt of CO₂ cut",
          "410 Mt of CO₂ cut",
          "112.5 Mt of CO₂ cut",
          "180 Mt of CO₂ cut",
        ],
        answerIndex: 3,
        hints: [
          "Read the exact question carefully: it asks for the amount CUT, NOT the remaining 2030 target cap!",
          "Calculate 40% of 450 Mt (0.40 × 450).",
        ],
        explanation:
          "A 40% reduction from 450 Mt equals 0.40 × 450 = 180 Mt of CO₂ cut each year (leaving a remaining target cap of 270 Mt). Selecting 270 Mt falls for the classic reversal trap of giving the remaining cap when the question asked for the amount cut, while 410 Mt wrongly subtracts 40 instead of 40%.",
      },
      {
        id: "solving-climate-crisis-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "international-agreements",
        question: "Country T emitted 320 Mt of CO₂ in 2015 and commits to a 2030 Paris NDC target cap of 224 Mt. What percentage reduction below 2015 levels does this represent?",
        options: [
          "70% reduction",
          "42.9% reduction",
          "30% reduction",
          "24% reduction",
        ],
        answerIndex: 2,
        hints: [
          "First find the tonnes cut: 320 − 224 = 96 Mt.",
          "Divide the cut (96 Mt) by the ORIGINAL 2015 baseline (320 Mt), then multiply by 100.",
        ],
        explanation:
          "Country T cuts 320 − 224 = 96 Mt below its 2015 baseline, giving a percentage reduction of (96 ÷ 320) × 100 = 30%. Choosing 70% reports the *remaining* share (224 ÷ 320) instead of the reduction, while 42.9% mistakenly divides 96 by the new cap (224) rather than the original baseline (320).",
      },
      {
        id: "solving-climate-crisis-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-green-plan-action",
        question: "Singapore raised its carbon tax from an initial S$5/tonne to S$25/tonne in 2024 and S$45/tonne in 2026–27. What target range does it aim to reach by 2030?",
        options: [
          "S$50–80 per tonne of CO₂",
          "S$10–15 per tonne of CO₂",
          "S$150–200 per tonne of CO₂",
          "S$0 per tonne once solar reaches 2 GWp",
        ],
        answerIndex: 0,
        hints: [
          "Recall Singapore's rising carbon-pricing staircase under Energy Reset.",
          "It steps up smoothly above S$45/tonne into a specific 2030 target band.",
        ],
        explanation:
          "Singapore's carbon tax rises progressively from S$5/t → S$25/t (2024) → S$45/t (2026–27) → targeting S$50–80/t by 2030 so industries have a clear, predictable signal to decarbonise. Dropping the tax to S$0 or S$10–15/t would weaken the incentive to cut emissions.",
      },
      {
        id: "solving-climate-crisis-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-green-plan-action",
        question: "Under Singapore's Energy Reset plan to import up to ~30% low-carbon electricity via the ASEAN Power Grid, which regional neighbours are identified as clean-power suppliers?",
        options: [
          "Iceland, Norway, Switzerland and the United Kingdom",
          "Japan, South Korea, New Zealand and Mongolia",
          "Brazil, Peru, Argentina and coastal Chile",
          "Laos, Malaysia, Indonesia and Cambodia",
        ],
        answerIndex: 3,
        hints: [
          "Look at the regional bloc name: ASEAN (Association of Southeast Asian Nations).",
          "Which Southeast Asian neighbours possess major hydropower, solar or wind capacity?",
        ],
        explanation:
          "Singapore's ASEAN Power Grid imports draw on regional Southeast Asian partners — including Laos, Malaysia, Indonesia and Cambodia — that possess abundant hydro, solar and wind potential Singapore lacks. Countries like Norway or Iceland are far too distant for regional Southeast Asian grid interconnection.",
      },
      {
        id: "solving-climate-crisis-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-green-plan-action",
        question: "Under the Sustainable Living pillar of the Singapore Green Plan 2030, by what percentage does Singapore aim to cut daily waste sent to Semakau Landfill by 2030?",
        options: [
          "By 10%",
          "By 30%",
          "By 75%",
          "By 100%",
        ],
        answerIndex: 1,
        hints: [
          "Notice this exact same percentage also appears in Singapore's original '30 by 30' food target and ASEAN clean-power import share!",
          "Aiming to extend the lifespan of Singapore's only offshore landfill.",
        ],
        explanation:
          "Sustainable Living targets cutting daily waste sent to Semakau Landfill by 30% by 2030 through waste reduction, circularity and recycling, conserving scarce landfill space and cutting emissions. Assuming 100% confuses a 30% 2030 reduction milestone with immediate zero landfilling.",
      },
      {
        id: "solving-climate-crisis-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-green-plan-action",
        question: "By expanding the MRT rail network to about 360 km by the early 2030s, what proportion of Singapore households does the Sustainable Living pillar aim to place within a 10-minute walk of a station?",
        options: [
          "4 in 10 households (40%)",
          "6 in 10 households (60%)",
          "8 in 10 households (80%)",
          "2 in 10 households (20%)",
        ],
        answerIndex: 2,
        hints: [
          "Compare the park target (every household within 10 minutes) with the MRT target (___ in 10 households within 10 minutes).",
          "A very high majority of Singapore residents will be within an easy walk of rapid rail.",
        ],
        explanation:
          "Expanding the MRT network to 360 km aims to bring 8 in 10 households (80%) within a 10-minute walk of an MRT station by the early 2030s, making low-carbon commuting convenient across the island. Confusing 80% with 40% or 60% understates the network's planned reach.",
      },
      {
        id: "solving-climate-crisis-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-green-plan-action",
        question: "A refinery in Singapore currently emits 35,000 tonnes of CO₂/year. If it cuts its emissions by 20% before Singapore sets a S$80/tonne carbon tax in 2030, what will its new annual carbon tax bill be?",
        options: [
          "S$2,800,000 per year",
          "S$560,000 per year",
          "S$1,260,000 per year",
          "S$2,240,000 per year",
        ],
        answerIndex: 3,
        hints: [
          "First find the refinery's remaining emissions after a 20% cut: 0.80 × 35,000 = 28,000 tonnes.",
          "Now multiply 28,000 tonnes by the S$80/tonne rate.",
        ],
        explanation:
          "After a 20% cut, remaining emissions are 0.80 × 35,000 = 28,000 tonnes/year. At S$80/t, the annual carbon tax bill is 28,000 × S$80 = S$2,240,000. Choosing S$2,800,000 forgets to apply the 20% emissions cut, while S$560,000 reports only the tax *saved* rather than the bill still paid.",
      },
      {
        id: "solving-climate-crisis-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "singapore-green-plan-action",
        question: "Suppose 620,000 trees have been planted toward Singapore's City in Nature goal of 1,000,000 more trees (2020–2030). What percentage of the target STILL remains to be planted?",
        options: [
          "62% still remaining",
          "38% still remaining",
          "48% still remaining",
          "28% still remaining",
        ],
        answerIndex: 1,
        hints: [
          "Read carefully: does it ask for the percentage ALREADY planted or STILL REMAINING?",
          "Subtract 620,000 from 1,000,000 first, then express that remainder as a percentage.",
        ],
        explanation:
          "Remaining trees = 1,000,000 − 620,000 = 380,000, which is (380,000 ÷ 1,000,000) × 100 = 38% still to plant. Selecting 62% gives the proportion *already* completed instead of the remaining share.",
      },
      {
        id: "solving-climate-crisis-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "international-agreements",
        question: "A coalition of wealthy nations commits US$120 billion per year in post-2025 international climate finance. If 45% is allocated to coastal and drought adaptation and 15% to the Loss and Damage Fund, how much remains each year for clean-energy mitigation in LICs?",
        options: [
          "US$48 billion per year",
          "US$72 billion per year",
          "US$54 billion per year",
          "US$40 billion per year",
        ],
        answerIndex: 0,
        hints: [
          "Add the percentages already allocated (45% + 15% = 60%) to find what percentage remains for mitigation.",
          "Calculate 40% of US$120 billion (0.40 × 120).",
        ],
        explanation:
          "Adaptation (45%) plus Loss and Damage (15%) take 60% of the budget, leaving 40% for clean-energy mitigation: 0.40 × US$120B = US$48 billion/year. Choosing US$72 billion gives the combined adaptation and Loss and Damage share instead of the remainder, while US$40 billion mistakenly applies 40% to the older US$100 billion pledge.",
      },
      {
        id: "solving-climate-crisis-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "singapore-green-plan-action",
        question: "Suppose Singapore uses 50,000,000 MWh of electricity per year and imports 30% via the ASEAN Power Grid (0.04 t CO₂/MWh) to replace local natural gas generation (0.40 t CO₂/MWh). How many tonnes of CO₂ are saved each year?",
        options: [
          "6,000,000 tonnes saved",
          "18,000,000 tonnes saved",
          "5,400,000 tonnes saved",
          "12,600,000 tonnes saved",
        ],
        answerIndex: 2,
        hints: [
          "First find the imported electricity volume: 30% of 50,000,000 MWh = 15,000,000 MWh.",
          "Subtract clean imports' small lifecycle footprint from natural gas (0.40 − 0.04 = 0.36 t/MWh), then multiply by 15,000,000 MWh.",
        ],
        explanation:
          "Importing 30% replaces 15,000,000 MWh of gas electricity, saving 0.40 − 0.04 = 0.36 t CO₂/MWh for a total saving of 15,000,000 × 0.36 = 5,400,000 tonnes of CO₂/year. Selecting 6,000,000 tonnes ignores the 0.04 t/MWh lifecycle footprint, while 12,600,000 tonnes mistakenly applies the remaining 70% share instead of the imported 30%.",
      },
      {
        id: "solving-climate-crisis-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "singapore-green-plan-action",
        question: "Which concluding statement best expresses a balanced Year 9 geographical judgement on individual action versus systemic action in solving climate change?",
        options: [
          "Individual recycling alone can close global coal stations without government laws.",
          "Systemic government and corporate policies are the primary driver, while individual habits play a vital supporting role.",
          "Everyday choices like commuting by MRT or eating less beef have zero influence on culture or demand.",
          "Governments should avoid setting carbon taxes or EV mandates and rely purely on student volunteers.",
        ],
        answerIndex: 1,
        hints: [
          "Avoid extreme one-sided answers that dismiss either governments OR individual citizens entirely.",
          "Ask which level delivers planetary speed/scale, and how everyday choices reinforce it.",
        ],
        explanation:
          "The strongest balanced judgement recognises that systemic government and corporate action (clean grids, carbon taxes, 360 km MRT, EV rules) is the primary driver for planetary speed and scale, while individual habits and civic pressure play a vital supporting role in driving adoption and political will. One-sided answers lose evaluation marks.",
      },
      {
        id: "solving-climate-crisis-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "international-agreements",
        question: "Although Paris Agreement NDCs carry no international courtroom fines, why do analysts argue that legally mandatory transparent reporting still creates real pressure?",
        options: [
          "Because transparent reports allow the UN to confiscate national offshore oil tankers automatically.",
          "Because reporting forces every signatory country to adopt identical domestic petrol prices immediately.",
          "Because transparent emissions inventories physically absorb CO₂ from industrial smokestacks.",
          "Because public stocktakes expose laggards to diplomatic peer pressure, investor shifts and voter scrutiny.",
        ],
        answerIndex: 3,
        hints: [
          "Think about what happens to a country's international reputation and investor confidence when public data shows it breaking its own climate pledge.",
          "Remember Paris traded legal fines for universal participation plus transparency.",
        ],
        explanation:
          "Mandatory transparent emissions reporting and 5-year Global Stocktakes publicly expose countries that fall behind, applying diplomatic peer pressure, steering green capital toward leaders and empowering domestic voters to hold governments accountable. Paris does not confiscate tankers or set uniform global petrol prices.",
      },
      {
        id: "solving-climate-crisis-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mitigation-strategies",
        question: "Why do climate strategists reject relying on ANY single mitigation measure (such as solar panels alone, CCS alone or tree planting alone) to reach global net zero?",
        options: [
          "Because international law forbids any nation from using more than one clean energy source.",
          "Because solar, CCS and forests each emit more methane than coal power stations.",
          "Because each tool faces distinct limits — intermittency, high cost or land competition — requiring a combined portfolio.",
          "Because mitigation becomes unnecessary once cities paint building roofs bright white.",
        ],
        answerIndex: 2,
        hints: [
          "Match each mitigation tool to its core limitation: solar (intermittency), CCS (cost/scale), afforestation (land/wildfires).",
          "No single silver bullet solves power, transport, heavy industry and agriculture simultaneously.",
        ],
        explanation:
          "Every mitigation tool has trade-offs — solar/wind face intermittency, CCS is costly and small-scale, and afforestation competes for land and faces wildfire risk — so reaching net zero demands combining renewables, batteries, efficiency, electrified transit, selective CCS, methane cuts and nature sinks. Cool roofs are adaptation and never replace mitigation.",
      },
      {
        id: "solving-climate-crisis-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "adaptation-strategies",
        question: "Which major strategic vulnerability still remains even if Singapore achieves every single domestic target in the Singapore Green Plan 2030?",
        options: [
          "Reliance on ASEAN neighbours for ~30% clean power imports, foreign farms for most of its food and global CO₂ cuts to cap sea rise.",
          "Complete inability to build any rooftop solar panels because Singapore lacks equatorial sunlight.",
          "Total absence of public rail stations within walking distance of urban HDB residential estates.",
          "Immediate loss of all coastal freshwater storage once East Coast's Long Island project opens.",
        ],
        answerIndex: 0,
        hints: [
          "Check the numbers: up to ~30% imported power, local food targets that still leave most food imported and global sea-level rise.",
          "Even an exemplary small city-state remains interconnected with regional and global climate action.",
        ],
        explanation:
          "Even if Singapore meets every 2030 target, its tiny ~735 km² area means it still relies on ASEAN cooperation for ~30% clean electricity imports, overseas farms for most of its food and deep global Paris cuts to stop runaway multi-metre sea-level rise. Long Island *adds* a freshwater reservoir rather than removing freshwater storage.",
      },
    ],
  },
];
