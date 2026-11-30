import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // PAPER P3 — Written Exam Practice: Footprints, Circular Systems & Food
  // =========================================================================
  {
    id: "consumption-food-water-p3",
    title: "Written Paper 3 — Footprints, Circular Systems & Global Food Security",
    questions: [
      {
        id: "consumption-food-water-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "consumption-circular-economy",
        marks: 2,
        question: "Define ecological footprint and biocapacity, naming the shared measurement unit used by geographers for both.",
        hints: [
          "Explain one indicator as human demand (resources + CO₂ absorption) and the other as nature's regenerative supply.",
          "Include the standard unit — global hectares (gha) — and Earth's typical biocapacity (~1.6 gha per person).",
        ],
        modelAnswer:
          "Ecological footprint is the biologically productive area of land and sea required to supply the resources a person or country consumes and absorb its carbon dioxide waste. Biocapacity is the capacity of Earth's ecosystems to regenerate biological resources and absorb waste (roughly 1.6 gha per person globally), and both are measured in global hectares (gha).",
        markScheme: [
          {
            point: "Accurately defines ecological footprint as productive land/sea area supplying consumed resources and absorbing CO₂ waste",
            keywords: ["productive", "supply", "carbon dioxide", "absorb", "waste"],
          },
          {
            point: "Accurately defines biocapacity as ecosystems' regenerative capacity and names global hectares (gha)",
            keywords: ["regenerate", "global hectares", "gha", "1.6"],
          },
        ],
        commonError: "Confusing ecological footprint with a nation's physical land borders or forgetting to name the unit global hectares (gha).",
      },
      {
        id: "consumption-food-water-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "consumption-circular-economy",
        marks: 2,
        question: "Explain what Earth Overshoot Day signifies when it falls in late July or early August each year, citing humanity's current annual resource demand in planet Earths.",
        hints: [
          "Think of Earth's 12-month regenerative biocapacity as an annual ecological budget.",
          "State humanity's current global consumption level (~1.7 Earths per year) and what happens after that date.",
        ],
        modelAnswer:
          "Earth Overshoot Day marks the date when humanity's yearly resource demand surpasses what Earth's ecosystems can regenerate over an entire twelve-month period. Reaching overshoot by late July or early August shows that humanity currently consumes roughly 1.7 Earths each year, operating in ecological deficit for the remaining months.",
        markScheme: [
          {
            point: "Explains the date marks when annual consumption exceeds Earth's 12-month regenerative capacity",
            keywords: ["twelve-month", "12-month", "12 months", "regenerate", "surpasses", "exceeds"],
          },
          {
            point: "Cites humanity's current demand of ~1.7 Earths and links it to running an ecological deficit",
            keywords: ["1.7", "ecological deficit", "deficit"],
          },
        ],
        commonError: "Misinterpreting an earlier Earth Overshoot Day as positive progress, or omitting the ~1.7 Earths benchmark.",
      },
      {
        id: "consumption-food-water-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "consumption-circular-economy",
        marks: 3,
        question: "Country R has 10 million residents with an ecological footprint of 7.2 gha/person, while Country S has 150 million residents with a footprint of 1.2 gha/person. Calculate BOTH countries' total national ecological footprints and explain why geographers must distinguish per-capita from total footprints.",
        hints: [
          "Multiply population by per-capita footprint for each country: 10M × 7.2 and 150M × 1.2.",
          "Notice which country creates the bigger national total versus which has the higher lifestyle intensity per person.",
          "Link your explanation to comparing smaller HICs (like Singapore or the UK) with populous NEEs (like India).",
        ],
        modelAnswer:
          "Country R has a total footprint of 72 million gha (10 million × 7.2), whereas Country S has a larger total footprint of 180 million gha (150 million × 1.2). Geographers separate per-capita from total figures because populous NEEs like India can produce a huge national total while each individual lives within Earth's sustainable 1.6 gha limit, whereas smaller HICs like Singapore or the UK drive far greater resource intensity per resident (4–8 times higher than LICs).",
        markScheme: [
          {
            point: "Correctly calculates Country R's total footprint as 72 million gha (72,000,000 gha)",
            keywords: ["72 million", "72,000,000", "72m"],
          },
          {
            point: "Correctly calculates Country S's total footprint as 180 million gha (180,000,000 gha)",
            keywords: ["180 million", "180,000,000", "180m"],
          },
          {
            point: "Explains that large populations inflate NEE national totals even when individual lifestyles stay below 1.6 gha, whereas HIC per-person intensity is far higher",
            keywords: ["populous", "india", "1.6", "intensity", "lifestyle", "per resident", "individual"],
          },
        ],
        commonError: "Judging sustainability purely by national totals and wrongly blaming populous NEEs for consuming more per person than HICs.",
      },
      {
        id: "consumption-food-water-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "consumption-circular-economy",
        marks: 3,
        question: "Explain how exporting discarded electronics (e-waste) from High-Income Countries to informal scrapyards such as Agbogbloshie in Ghana creates environmental and human-health injustice.",
        hints: [
          "Describe what informal workers physically do to discarded cables and circuit boards to recover valuable metals.",
          "Name specific toxic pollutants released into air, soil and water.",
          "Explain why shifting wealthy nations' linear consumption burdens onto LICs/NEEs is geographically unjust.",
        ],
        modelAnswer:
          "Much short-lived electronic waste from HIC linear consumption is shipped to informal dismantling hubs like Agbogbloshie, where unprotected workers burn plastic-coated cables in open fires to recover copper. Burning releases toxic lead, dioxins and heavy metals that poison workers' lungs and leach into surrounding soil and groundwater. This creates sharp environmental injustice because HIC consumers enjoy cheap frequent gadget upgrades while LIC and NEE communities absorb the toxic pollution and health costs.",
        markScheme: [
          {
            point: "Describes informal processing: workers burn plastic cable coatings without safety protection to recover copper",
            keywords: ["burn", "cable", "copper", "unprotected", "dismantl"],
          },
          {
            point: "Identifies specific toxic pollutants (lead, dioxins, heavy metals) contaminating air, soil and groundwater",
            keywords: ["lead", "dioxin", "heavy metal", "groundwater", "soil", "fume"],
          },
          {
            point: "Explains the geographical injustice: HICs gain consumption benefits while offloading pollution and health harm onto LICs/NEEs",
            keywords: ["injustice", "offload", "burden", "health cost", "absorb", "shift"],
          },
        ],
        commonError: "Describing only general litter without naming copper burning, specific toxins (lead/dioxins) or the unfair HIC-to-LIC burden shift.",
      },
      {
        id: "consumption-food-water-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "consumption-circular-economy",
        marks: 4,
        question: "A dense city wants to slow down how quickly its landfill fills (like Singapore's Semakau Landfill, projected to fill around 2035). Explain why policies higher up the circular hierarchy—such as modular repairability and bottle deposit-return schemes—outperform relying solely on voluntary kerbside recycling.",
        hints: [
          "State two limitations of ordinary kerbside recycling (energy use, material degradation/downcycling, or contamination).",
          "Explain how modular design and repair preserve embodied energy, water and minerals.",
          "Explain how refundable bottle deposit schemes generate clean, uncontaminated streams for high-grade closed-loop recovery.",
        ],
        modelAnswer:
          "Voluntary mixed-bin recycling still consumes processing energy, suffers food-waste contamination and degrades plastics over repeated cycles (downcycling), so substantial residual waste and incineration ash still reach landfill. Moving higher up the circular hierarchy by enforcing modular right-to-repair design keeps laptops and appliances working far longer, preserving the embodied energy, water and mined minerals already invested during manufacturing. Meanwhile, refundable deposit-return schemes give consumers a clear financial incentive to return clean, sorted drink containers, raising recovery rates dramatically for closed-loop bottle-to-bottle reuse. Together, designing waste out upfront and capturing clean loops directly extends finite landfill capacity.",
        markScheme: [
          {
            point: "Identifies drawbacks of kerbside recycling alone: energy demand, plastic degradation (downcycling) or mixed-bin contamination",
            keywords: ["downcycl", "degrad", "contaminat", "incineration ash", "mixed-bin"],
          },
          {
            point: "Explains how modular repair extends product lifespan and preserves embodied energy, water and minerals",
            keywords: ["embodied", "lifespan", "durable", "mineral", "longer"],
          },
          {
            point: "Explains how deposit-return incentives yield clean sorted streams for closed-loop bottle-to-bottle recovery",
            keywords: ["incentive", "sorted", "closed-loop", "bottle-to-bottle", "uncontaminated"],
          },
          {
            point: "Links upstream waste prevention directly to cutting landfill/ash volume and extending finite landfill life",
            keywords: ["upfront", "prevent", "extend", "finite", "ash"],
          },
        ],
        commonError: "Arguing that kerbside recycling is useless instead of explaining why repair, reuse and clean deposit loops preserve higher material value.",
      },
      {
        id: "consumption-food-water-p3-q06",
        kind: "written",
        difficulty: "warmup",
        guideRef: "global-food-security",
        marks: 2,
        question: "State the UN FAO definition of food security and explain the key difference between the pillars of Availability and Access.",
        hints: [
          "Include physical, social and economic access at all times to sufficient, safe and nutritious food.",
          "Contrast whether enough food exists in markets (Availability) with whether households can actually afford or reach it (Access).",
        ],
        modelAnswer:
          "According to the UN FAO, food security exists when all people, at all times, have physical, social and economic access to sufficient, safe and nutritious food for an active, healthy life. Availability means enough food is grown or imported into a region, whereas Access means families actually have the income, transport and peaceful conditions needed to buy or obtain that available food.",
        markScheme: [
          {
            point: "States the FAO definition accurately: all people, at all times, sufficient, safe and nutritious food for an active healthy life",
            keywords: ["all times", "sufficient", "nutritious", "healthy life"],
          },
          {
            point: "Clearly distinguishes Availability (food exists/is supplied) from Access (affordability/income/physical reach)",
            keywords: ["grown", "income", "afford", "obtain", "buy"],
          },
        ],
        commonError: "Defining food security solely as 'growing enough food inside a country' while ignoring affordability, nutrition and stability.",
      },
      {
        id: "consumption-food-water-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "global-food-security",
        marks: 3,
        question: "Explain why 1 kg of beef (~60 kg CO₂e) produces roughly ten times the greenhouse-gas emissions of 1 kg of chicken (~6 kg CO₂e) and sixty times the emissions of 1 kg of peas or lentils (~1 kg CO₂e).",
        hints: [
          "Point 1: Explain cattle biology — ruminant digestion releases a potent greenhouse gas.",
          "Point 2: Explain land-use change — vast pasture and feed-crop demands often drive deforestation.",
          "Point 3: Contrast chickens (non-ruminant feed efficiency) and peas/lentils (low-input nitrogen-fixing crops).",
        ],
        modelAnswer:
          "Cattle are ruminant livestock that release large quantities of methane (CH₄) during digestion, a greenhouse gas far more potent in the short term than carbon dioxide. Raising beef herds also requires vast areas of grazing pasture and feed crops, frequently driving deforestation that releases stored carbon from cleared forests. By contrast, chickens do not emit ruminant methane and convert feed far more efficiently, while peas and lentils are low-input nitrogen-fixing crops grown directly for human plates with minimal land and energy.",
        markScheme: [
          {
            point: "Explains ruminant cattle digestion emitting potent methane (CH₄)",
            keywords: ["methane", "ch4", "ch₄", "ruminant", "digestion"],
          },
          {
            point: "Explains extensive pasture/feed-crop land requirements and linked deforestation emissions",
            keywords: ["pasture", "grazing", "deforestation", "land use", "forest"],
          },
          {
            point: "Contrasts poultry (no ruminant methane / efficient feed conversion) and legumes (low-input nitrogen-fixing crops)",
            keywords: ["nitrogen-fixing", "low-input", "efficient", "non-ruminant", "directly"],
          },
        ],
        commonError: "Blaming beef's huge carbon footprint on refrigerated trucking distance instead of ruminant methane and pasture land use.",
      },
      {
        id: "consumption-food-water-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "global-food-security",
        marks: 4,
        question: "A supermarket compares 500 kg of air-freighted green beans (11 kg CO₂e/kg) with 500 kg of sea-shipped lentils (1.2 kg CO₂e/kg) that both travel 9,000 km. Calculate the total CO₂e saved by choosing the lentils and explain the geographical reason for this massive gap despite identical distance.",
        hints: [
          "Calculate total CO₂e for 500 kg of beans (500 × 11) and 500 kg of lentils (500 × 1.2).",
          "Subtract to find the net saving in kg CO₂e.",
          "Compare the carbon intensity per tonne-km of air freight (~50× higher) versus ocean container ships.",
        ],
        modelAnswer:
          "The 500 kg of air-freighted green beans emit 5,500 kg CO₂e (500 × 11), while 500 kg of sea-shipped lentils emit 600 kg CO₂e (500 × 1.2), saving 4,900 kg CO₂e. Even though both shipments travel the exact same 9,000 km distance, transport mode transforms the carbon cost: flying perishable produce burns huge quantities of aviation fuel and emits roughly 50 times more CO₂ per tonne-km than ocean shipping. By contrast, giant container vessels spread their fuel across tens of thousands of tonnes of sturdy cargo, keeping sea-freight emissions tiny per kilogram.",
        markScheme: [
          {
            point: "Correctly calculates emissions for both batches (5,500 kg CO₂e vs 600 kg CO₂e)",
            keywords: ["5,500", "5500", "600"],
          },
          {
            point: "Correctly calculates the net carbon saving as 4,900 kg CO₂e",
            keywords: ["4,900", "4900"],
          },
          {
            point: "Explains the ~50× carbon penalty per tonne-km of air freight burning aviation fuel for perishables",
            keywords: ["50 times", "50x", "50×", "aviation", "perishable"],
          },
          {
            point: "Explains why ocean container ships are carbon-efficient: fuel distributed across tens of thousands of tonnes",
            keywords: ["container", "tens of thousands", "spread", "distribut", "efficient"],
          },
        ],
        commonError: "Reporting only the per-kilogram difference (9.8 kg CO₂e) without multiplying by 500 kg, or failing to state the ~50× air-vs-sea ratio.",
      },
      {
        id: "consumption-food-water-p3-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "global-food-security",
        marks: 4,
        question: "Using Malaysia's 2022 chicken export ban as evidence, explain why Singapore's high reliance on imported food creates vulnerability, and explain how the Singapore Food Agency combines global diversification with non-vegetable agri-tech to strengthen resilience.",
        hints: [
          "Cite Singapore's import share (>90% of food, <1% land for farming) and Malaysia's ~one-third share of Singapore's chicken supply.",
          "Explain how importing from >180 countries buffers single-supplier shocks.",
          "Describe TWO non-vegetable agri-tech pillars of Singapore's local production drive: closed-containment aquaculture and alternative proteins.",
        ],
        modelAnswer:
          "With less than 1% of its land available for farming, Singapore imports over 90% of its food, leaving consumers exposed to external trade shocks. When Malaysia temporarily halted live poultry exports in 2022—having supplied roughly one-third of Singapore's chickens—hawker stalls and shops faced immediate supply squeezes and price pressure. To build resilience, the Singapore Food Agency diversifies imports across more than 180 partner countries (rapidly sourcing chilled or frozen poultry from places like Brazil, Thailand and Indonesia). Alongside trade diversity, its local production drive (the '30 by 30' goal, replaced in 2025 by 2035 targets) expands space-saving local protein technologies, including closed-containment recirculating aquaculture that shields fish from algae blooms and oil spills, plus low-footprint alternative proteins made via plant-based processing and precision fermentation.",
        markScheme: [
          {
            point: "Cites Singapore's >90% import dependence (<1% farmland) and how Malaysia's 2022 ban (~1/3 of chicken supply) caused immediate disruption",
            keywords: ["90%", "1%", "one-third", "price", "squeeze", "disrupt"],
          },
          {
            point: "Explains import diversification across >180 countries to switch suppliers quickly during trade shocks",
            keywords: ["180", "diversif", "brazil", "thailand", "indonesia", "partner"],
          },
          {
            point: "Explains closed-containment aquaculture protecting farmed fish from coastal algae blooms and oil spills",
            keywords: ["aquaculture", "recirculating", "algae bloom", "oil spill", "tank"],
          },
          {
            point: "Explains alternative proteins (plant-based and precision fermentation) delivering nutrition with tiny land/water footprints",
            keywords: ["alternative protein", "precision fermentation", "plant-based", "tiny", "30 by 30"],
          },
        ],
        commonError: "Describing only indoor vertical lettuce farms when the question specifically asks for non-vegetable agri-tech pillars alongside import diversification.",
      },
      {
        id: "consumption-food-water-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "global-food-security",
        marks: 6,
        question: "'Changing what we eat and cutting food waste will reduce global food emissions far more effectively than banning long-distance food imports.' To what extent do you agree? Use specific carbon-footprint evidence and PEEL paragraphs.",
        hints: [
          "Open with a clear nuanced judgement ('strongly agree, with one crucial transport caveat').",
          "Paragraph 1 (For diet & waste): cite transport's tiny ~6%–10% share, beef (~60 kg CO₂e) vs lentils (~1 kg CO₂e) / tofu (~3 kg), heated UK winter greenhouses vs Spanish field tomatoes, and cutting ~one-third global food waste.",
          "Paragraph 2 (Nuance / Counter-argument): identify the air-freight exception (~50× more CO₂ per tonne-km than ships for flown berries/beans) plus import-dependent cities like Singapore.",
          "Conclude by weighing why dietary change, waste reduction and ending air freight together beat blanket import bans.",
        ],
        modelAnswer:
          "I strongly agree with this statement, with the important caveat that curbing air-freighted produce still matters alongside diet and waste reforms. First, life-cycle evidence proves that WHAT we eat and HOW it is farmed dwarf food miles, because transport accounts for only 6%–10% of global food emissions. Swapping 1 kg of methane-intensive local beef (~60 kg CO₂e) or dairy cheese (~21 kg CO₂e) for sea-shipped lentils (~1 kg CO₂e) or tofu (~3 kg CO₂e) slashes emissions dramatically, while open-field Spanish tomatoes trucked 1,600 km emit less than local UK tomatoes grown in gas-heated winter glasshouses. Second, eliminating a major portion of the roughly one-third of all food lost or wasted avoids wasted farming emissions and cuts methane from rotting landfill waste while strengthening food availability. On the other hand, blanket dismissal of transport ignores the major air-freight exception: flying delicate out-of-season berries or green beans emits roughly 50 times more CO₂ per tonne-km than ocean container ships (~11 kg CO₂e/kg total). Moreover, banning long-distance imports outright would endanger food security for land-scarce nations like Singapore (>90% imported from >180 countries) without solving livestock methane. Overall, prioritising plant-rich diets and cutting food waste—while specifically phasing out air freight rather than efficient container shipping—delivers far larger and fairer climate gains than banning food imports.",
        markScheme: [
          {
            point: "States a clear nuanced thesis/judgement agreeing strongly while noting a specific transport caveat",
            keywords: ["strongly agree", "largely agree", "caveat", "partially", "overall"],
          },
          {
            point: "Uses quantitative transport vs food-type evidence: transport is ~6%–10% while beef (~60 kg) / cheese (~21 kg) vastly exceed lentils (~1 kg) or tofu (~3 kg)",
            keywords: ["6%", "10%", "60 kg", "21 kg", "lentil", "tofu", "methane"],
          },
          {
            point: "Includes farming-method evidence (heated winter greenhouses vs sunny imported field crops) OR cutting ~one-third global food waste / landfill methane",
            keywords: ["one-third", "landfill", "greenhouse", "glasshouse", "spanish"],
          },
          {
            point: "Provides counter-argument/caveat: air freight emits ~50× more CO₂ per tonne-km than container ships for perishables",
            keywords: ["air freight", "air-freight", "50 times", "50×", "berries", "container ship"],
          },
          {
            point: "Evaluates trade-off of banning imports outright (threatens food security in land-scarce importers like Singapore >90% imported)",
            keywords: ["singapore", "90%", "180", "food security", "land-scarce"],
          },
          {
            point: "Reaches a weighed final judgement integrating diet, waste reduction and targeting air freight over blanket import bans",
            keywords: ["prioritis", "fairer", "phasing out", "larger", "conclu", "overall"],
          },
        ],
        commonError: "Writing a one-sided essay that either claims 'food miles always matter most' or forgets the ~50× air-freight exception altogether.",
      },
    ],
  },

  // =========================================================================
  // PAPER P4 — Written Exam Practice: Water Scarcity, Rivers & Singapore Taps
  // =========================================================================
  {
    id: "consumption-food-water-p4",
    title: "Written Paper 4 — Global Water Scarcity, Transboundary Rivers & Singapore's Water Future",
    questions: [
      {
        id: "consumption-food-water-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "global-water-scarcity",
        marks: 2,
        question: "Describe how Earth's total water volume is divided between saline water and freshwater, and explain why less than 1% of freshwater is readily accessible at the surface.",
        hints: [
          "State the exact saline (~97.5%) and freshwater (~2.5%) shares of total water.",
          "Account for where the other ~99% of freshwater is locked away (~69% frozen in ice/glaciers and ~30% underground in aquifers).",
        ],
        modelAnswer:
          "Roughly 97.5% of all water on Earth is salty ocean water, leaving only about 2.5% as freshwater. Within that small freshwater share, approximately 69% is frozen inside glaciers and ice caps and about 30% lies underground in aquifers, leaving only around 0.3% (under 1%) easily accessible in surface rivers and lakes.",
        markScheme: [
          {
            point: "States ~97.5% saline ocean water and ~2.5% freshwater accurately",
            keywords: ["97.5%", "2.5%"],
          },
          {
            point: "Explains ~69% is frozen in glaciers/ice caps and ~30% is groundwater/aquifers, leaving ~0.3% (<1%) in surface rivers and lakes",
            keywords: ["69%", "glacier", "30%", "aquifer", "groundwater", "0.3%"],
          },
        ],
        commonError: "Claiming all 2.5% of Earth's freshwater is immediately available for drinking, or mixing up 71% surface water coverage with 97.5% saline volume.",
      },
      {
        id: "consumption-food-water-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "global-water-scarcity",
        marks: 2,
        question: "State the three Falkenmark annual renewable freshwater thresholds (in m³ per person per year) for water stress, water scarcity and absolute scarcity, and classify a nation with 1,250 m³/person/year.",
        hints: [
          "Recall the three cut-off numbers in descending order: 1,700, 1,000, and 500 m³/person/year.",
          "Check which interval contains 1,250 m³/person/year.",
        ],
        modelAnswer:
          "Hydrologists classify water stress below 1,700 m³ per person per year, water scarcity below 1,000 m³ per person per year, and absolute water scarcity below 500 m³ per person per year. Because 1,250 m³ sits below 1,700 m³ yet above 1,000 m³, the nation experiences water stress.",
        markScheme: [
          {
            point: "Accurately states all three thresholds: <1,700 (stress), <1,000 (scarcity), <500 (absolute scarcity)",
            keywords: ["1,700", "1700", "1,000", "1000", "500"],
          },
          {
            point: "Correctly classifies 1,250 m³/person/year as experiencing water stress (between 1,000 and 1,700)",
            keywords: ["water stress", "between 1,000", "above 1,000", "below 1,700"],
          },
        ],
        commonError: "Misclassifying 1,250 m³ as water scarcity by confusing the 1,700 m³ stress cut-off with the 1,000 m³ scarcity cut-off.",
      },
      {
        id: "consumption-food-water-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "global-water-scarcity",
        marks: 3,
        question: "Explain the geographical paradox that arid Qatar (<80 mm rain/year) provides near-100% clean running water while equatorial Democratic Republic of the Congo (>1,500 mm rain/year) leaves millions without safe tap water.",
        hints: [
          "Classify Qatar's scarcity type (physical scarcity) and explain how national wealth overcomes it via desalination.",
          "Classify the DRC's scarcity type (economic scarcity) despite equatorial rainfall and the Congo River.",
          "Conclude what this proves about the role of capital, infrastructure and governance in water security.",
        ],
        modelAnswer:
          "Qatar experiences severe physical water scarcity because its arid desert climate receives under 80 mm of annual rain, yet high national wealth lets it fund energy-intensive seawater desalination and modern piped networks to supply nearly every resident. By contrast, the Democratic Republic of the Congo enjoys abundant equatorial rainfall (>1,500 mm) and the vast Congo River, but suffers economic water scarcity because poverty, conflict and underfunded treatment plants and pipes prevent households reaching safe water. Together, this contrast proves that water security depends not only on physical climate but also on financial capital, engineering infrastructure and stable governance.",
        markScheme: [
          {
            point: "Links Qatar to physical water scarcity overcome by national wealth funding seawater desalination and piped networks",
            keywords: ["physical", "desalination", "wealth", "arid", "desert"],
          },
          {
            point: "Links DRC to economic water scarcity: abundant rain/Congo River exist, yet poverty, conflict or weak pipes/treatment block access",
            keywords: ["economic", "congo river", "poverty", "underfunded", "pipes", "treatment"],
          },
          {
            point: "Synthesises the paradox: clean water access depends on capital, infrastructure and governance as much as climate/rainfall",
            keywords: ["governance", "capital", "infrastructure", "not only", "climate"],
          },
        ],
        commonError: "Assuming high rainfall automatically produces water security or forgetting to name physical versus economic water scarcity.",
      },
      {
        id: "consumption-food-water-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "global-water-scarcity",
        marks: 3,
        question: "Over a weekend, a shopper buys 2 cotton T-shirts (2,700 L each) and eats meals containing 0.5 kg of beef (15,400 L/kg) plus 0.4 kg of rice (2,500 L/kg). Calculate the total virtual water embedded in these items and explain why exporting thirsty crops from dry regions worsens water insecurity.",
        hints: [
          "Calculate each item separately: 2 × 2,700 for T-shirts, 0.5 × 15,400 for beef, and 0.4 × 2,500 for rice.",
          "Sum all three volumes carefully in litres.",
          "Explain how exporting irrigated goods drains scarce local rivers and non-renewable fossil aquifers in dry nations.",
        ],
        modelAnswer:
          "The two cotton T-shirts embed 5,400 L (2 × 2,700), the 0.5 kg of beef embeds 7,700 L (0.5 × 15,400), and the 0.4 kg of rice embeds 1,000 L (0.4 × 2,500), giving a combined total of 14,100 litres of virtual water. When arid regions grow irrigated cotton, beef or luxury fruit for overseas markets, they effectively export scarce freshwater embedded inside those goods. This shifts foreign consumer demand directly onto dry watersheds, accelerating river depletion and mining non-renewable fossil aquifers faster than rain can recharge them.",
        markScheme: [
          {
            point: "Shows accurate subtotals: 5,400 L (T-shirts), 7,700 L (beef) and 1,000 L (rice)",
            keywords: ["5,400", "5400", "7,700", "7700", "1,000"],
          },
          {
            point: "Correctly sums the combined total virtual water to 14,100 litres",
            keywords: ["14,100", "14100"],
          },
          {
            point: "Explains that exporting thirsty goods exports scarce virtual water, depleting local rivers and non-renewable fossil aquifers in arid watersheds",
            keywords: ["aquifer", "fossil", "deplet", "watershed", "recharge", "export"],
          },
        ],
        commonError: "Forgetting to multiply beef by 0.5 kg or rice by 0.4 kg, or leaving out the explanation of aquifer depletion in exporting dry basins.",
      },
      {
        id: "consumption-food-water-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "global-water-scarcity",
        marks: 4,
        question: "Explain why modernising farm irrigation—such as switching from open flood irrigation to precision drip irrigation—is one of the highest-impact water-security strategies in dry NEEs and LICs, citing global sector water shares.",
        hints: [
          "State the global withdrawal breakdown: agriculture ~70%, industry ~20%, domestic ~10%.",
          "Explain why open flood irrigation wastes huge volumes in hot, semi-arid climates (evaporation and seepage).",
          "Explain how drip pipes deliver water directly to roots (saving 30%–60%) while maintaining or boosting crop yields.",
        ],
        modelAnswer:
          "Agriculture withdraws roughly 70% of all freshwater globally, far exceeding industry (~20%) and domestic households (~10%), so improving farm efficiency produces the largest national savings. Traditional open flood canals soak bare soil across hot, dry fields, losing massive amounts of water to surface evaporation and seepage before crops can absorb it. Switching to drip irrigation delivers tiny, targeted droplets slowly straight to plant root zones, cutting agricultural water use by 30%–60% while protecting soil from waterlogging and often raising harvest yields. This frees up precious river and aquifer water for growing cities and reduces pressure on stressed transboundary basins.",
        markScheme: [
          {
            point: "Cites global freshwater withdrawal shares: agriculture ~70% versus industry (~20%) and domestic (~10%)",
            keywords: ["70%", "20%", "10%", "agriculture"],
          },
          {
            point: "Explains why open flood irrigation loses huge volumes in dry climates via evaporation and seepage",
            keywords: ["evaporation", "seepage", "bare soil", "flood canal", "open"],
          },
          {
            point: "Explains how drip irrigation targets plant roots directly, cutting farm water use by ~30%–60% while protecting/boosting yields",
            keywords: ["root", "droplet", "30%", "60%", "yield"],
          },
          {
            point: "Connects agricultural water savings to wider water security (relieving aquifers, rivers or urban supply pressure)",
            keywords: ["aquifer", "cities", "free", "pressure", "transboundary", "basin"],
          },
        ],
        commonError: "Writing only about taking shorter household showers while ignoring agriculture's dominant ~70% share of global freshwater withdrawals.",
      },
      {
        id: "consumption-food-water-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "water-management-singapore",
        marks: 3,
        question: "Explain how Singapore's Marina Barrage (opened 2008) functions as a 'three-in-one' engineering project, and describe one challenge that climate-change sea-level rise creates for its flood-control operation.",
        hints: [
          "Detail all three functions: freshwater reservoir (Tap 1), tidal flood barrier protecting low-lying areas (Chinatown/Boat Quay), and public recreation park.",
          "Think about how crest gates drain storm runoff at low tide versus when higher ocean tides block gravity outflow.",
        ],
        modelAnswer:
          "First, the 350 m dam across Marina Channel created Singapore's downtown freshwater reservoir (its 15th reservoir), boosting Tap 1 Local Catchment capacity across two-thirds of the island. Second, it provides tidal flood control via nine crest gates and giant drainage pumps that shield low-lying districts like Chinatown and Boat Quay, while its green rooftop lawn and calm basin offer urban recreation and watersports. However, climate-driven sea-level rise reduces the window when storm rainwater can drain to the sea by gravity during low tide, forcing giant pumps to run more frequently and consume extra electricity whenever heavy monsoon downpours coincide with higher ocean tides.",
        markScheme: [
          {
            point: "Explains Tap 1 water supply function: 350 m dam creating downtown freshwater Marina Reservoir",
            keywords: ["350", "reservoir", "local catchment", "15th", "freshwater"],
          },
          {
            point: "Explains both flood control (crest gates/pumps protecting Chinatown & Boat Quay) AND urban lifestyle/recreation",
            keywords: ["crest gate", "chinatown", "boat quay", "rooftop", "recreation", "watersport"],
          },
          {
            point: "Explains sea-level rise challenge: higher tides block gravity drainage during storms, requiring heavier/costlier pumping",
            keywords: ["gravity", "high tide", "higher ocean", "pump", "monsoon", "electricity"],
          },
        ],
        commonError: "Listing the three functions in one brief bullet without naming flood gates/districts or omitting how rising seas interfere with gravity drainage.",
      },
      {
        id: "consumption-food-water-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "water-management-singapore",
        marks: 3,
        question: "Explain TWO distinct vulnerabilities of Singapore's Tap 2 (Imported Water) under the 1962 Water Agreement, and explain how PUB's 2060 targets for NEWater and Desalination prepare Singapore for the treaty's expiry.",
        hints: [
          "Name the source (Johor River, up to 250 MGD) and expiry date (2061).",
          "Give one physical vulnerability (droughts/dry spells in Johor) and one human/political vulnerability (geopolitical reliance / treaty expiry).",
          "Cite PUB's 2060 targets (~55% NEWater + ~30% Desalination = 85% weather-independent supply).",
        ],
        modelAnswer:
          "Under the 1962 Water Agreement, Singapore may draw up to 250 MGD from Malaysia's Johor River, yet this tap faces physical climate risk because prolonged El Niño dry spells in Johor shrink river levels and treatment output. It also carries geopolitical vulnerability because reliance on a foreign neighbour leaves Singapore exposed to cross-border disputes and the scheduled treaty expiry in 2061. To achieve complete water self-sufficiency beforehand, PUB plans to scale weather-independent NEWater to ~55% and Desalination to ~30% of 2060 demand (85% combined alongside Local Catchment), eliminating dependence on external imports.",
        markScheme: [
          {
            point: "Identifies physical vulnerability: Johor River supply (up to 250 MGD) shrinks during El Niño droughts or dry spells",
            keywords: ["250", "johor", "drought", "el niño", "dry spell", "river level"],
          },
          {
            point: "Identifies geopolitical vulnerability: reliance on a neighbouring nation and treaty expiry in 2061",
            keywords: ["geopolitical", "2061", "neighbour", "dispute", "foreign"],
          },
          {
            point: "Cites PUB's 2060 targets (~55% NEWater + ~30% Desalination = 85% weather-independent) to guarantee self-sufficiency before expiry",
            keywords: ["55%", "30%", "85%", "self-sufficien", "weather-independent"],
          },
        ],
        commonError: "Forgetting the exact 2061 expiry date (confusing it with 2030) or mentioning only political risk while ignoring drought risk in Johor.",
      },
      {
        id: "consumption-food-water-p4-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "water-management-singapore",
        marks: 4,
        question: "Explain why PUB directs most NEWater to semiconductor wafer-fabrication plants and commercial air-conditioning cooling while blending only a small share into reservoirs (indirect potable use), instead of pumping it directly to household taps.",
        hints: [
          "Start by clarifying NEWater's purity (M-R-U process exceeds WHO drinking-water standards).",
          "Explain the industrial/economic fit: why wafer-fab plants specifically demand ultra-pure water.",
          "Explain the reservoir knock-on effect: supplying industry with NEWater frees potable reservoir water for homes.",
          "Explain indirect potable use: why blending small volumes into reservoirs during dry spells boosts public confidence.",
        ],
        modelAnswer:
          "Although NEWater purified via Microfiltration, Reverse Osmosis and UV disinfection is actually cleaner than WHO drinking standards, PUB supplies most of it directly to high-tech industry. Semiconductor wafer-fabrication factories and commercial cooling towers require ultra-pure water free of dissolved minerals, making NEWater an ideal economic match without extra factory purification. Channeling NEWater to industry frees up vast volumes of conventional treated reservoir water for domestic drinking taps. Finally, blending a small fraction into reservoirs during dry spells—followed by natural mixing and standard waterworks treatment (indirect potable use)—reassures residents and overcomes the psychological 'yuck factor'.",
        markScheme: [
          {
            point: "Clarifies NEWater is ultra-clean and exceeds WHO drinking-water standards (not unsafe)",
            keywords: ["who", "cleaner", "ultra-pure", "exceed", "microfiltration", "reverse osmosis"],
          },
          {
            point: "Explains economic/industrial fit: wafer-fab factories need ultra-pure mineral-free water for chip manufacturing and cooling",
            keywords: ["mineral", "chip", "economic", "factory", "match", "cooling"],
          },
          {
            point: "Explains domestic benefit: supplying industry with NEWater frees up conventional potable reservoir water for homes",
            keywords: ["frees up", "free up", "potable", "domestic", "conventional"],
          },
          {
            point: "Explains psychological benefit of indirect potable use: blending in reservoirs and re-treating overcomes the 'yuck factor' and builds public trust",
            keywords: ["yuck", "psycholog", "reassur", "trust", "confidence", "natural mixing"],
          },
        ],
        commonError: "Wrongly claiming NEWater goes to factories because it still contains bacteria or is unsafe for humans to drink.",
      },
      {
        id: "consumption-food-water-p4-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "water-management-singapore",
        marks: 4,
        question: "Explain how Singapore's dual-mode Keppel Marina East Desalination Plant saves electricity during wet weather, and explain TWO environmental or economic trade-offs that still limit seawater desalination globally.",
        hints: [
          "Describe the two water sources next to Keppel Marina East (Marina Reservoir freshwater vs Singapore Strait seawater).",
          "Link lower dissolved salt content in reservoir water to lower RO pumping pressure and electricity savings.",
          "Explain Trade-off 1 (high energy/cost/carbon emissions) and Trade-off 2 (dense hypersaline brine harming seabed marine life).",
        ],
        modelAnswer:
          "Located beside both Marina Reservoir and the Singapore Strait, Keppel Marina East operates in dual mode: during wet periods when the reservoir is full, it draws low-salinity freshwater instead of ocean water, switching to seawater desalination only during dry spells. Because reservoir freshwater contains far less dissolved salt than seawater, pushing it through Reverse Osmosis membranes requires much lower pressure and cuts electricity bills. Globally, however, coastal desalination still carries steep economic and carbon trade-offs because forcing salty seawater through RO membranes demands heavy electricity (often fossil-fuelled), raising water costs and CO₂ emissions. Environmentally, extracting pure H₂O leaves behind dense, concentrated salty brine that sinks to the ocean floor, depleting dissolved oxygen and damaging seabed habitats unless carefully diffused offshore.",
        markScheme: [
          {
            point: "Explains dual-mode switching: treats Marina Reservoir freshwater in wet spells and switches to seawater during droughts",
            keywords: ["marina reservoir", "wet", "dry spell", "drought", "switch", "strait"],
          },
          {
            point: "Explains why freshwater mode saves energy: lower dissolved salt requires less RO pumping pressure and less electricity",
            keywords: ["salinity", "less dissolved salt", "lower pressure", "less pressure", "electricity bill"],
          },
          {
            point: "Explains economic/climate trade-off: seawater RO is energy-intensive, raising electricity cost and fossil-fuel CO₂ emissions",
            keywords: ["energy-intensive", "cost", "co₂", "co2", "carbon", "fossil"],
          },
          {
            point: "Explains marine environmental trade-off: concentrated salty brine sinks to the seabed, lowering oxygen and harming marine habitats",
            keywords: ["brine", "sinks", "seabed", "oxygen", "marine", "diffus"],
          },
        ],
        commonError: "Describing only how desalination works without explaining why dual-mode freshwater saves pressure/energy or omitting seabed brine impacts.",
      },
      {
        id: "consumption-food-water-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "global-water-scarcity",
        marks: 6,
        question: "'International river-basin treaties and joint management are more effective than unilateral mega-dams or costly desalination plants in securing long-term water supplies across water-scarce regions.' To what extent do you agree? Refer to named examples such as the River Nile (GERD) and Singapore.",
        hints: [
          "Open with a balanced thesis comparing governance/treaties across shared river basins against physical limits where engineered taps are indispensable.",
          "Paragraph 1 (For treaties/joint management): use Ethiopia's GERD on the Blue Nile vs downstream Egypt (>90% Nile reliance, drought-filling fears, Nile Delta salinisation) plus Mekong / Tigris–Euphrates; cite >260 transboundary basins needing shared flow data and binding drought protocols.",
          "Paragraph 2 (For engineering / limits of treaties): show why treaties alone cannot create new water in an arid desert (Qatar) or tiny island without rivers (Singapore's 2061 Johor treaty expiry -> needing NEWater & Desalination + WELS/130 L demand management).",
          "Conclude with a weighed judgement explaining when cooperation beats unilateral engineering and why durable water security needs BOTH governance and efficient technology.",
        ],
        modelAnswer:
          "I partially agree: across shared international river basins, binding hydro-diplomacy is essential to prevent conflict and protect millions downstream, yet treaties alone cannot overcome extreme physical scarcity or tiny island geography without engineered supply and demand management. On one hand, over 260 major river basins cross national borders (including the Nile, Mekong and Tigris–Euphrates), so unilateral mega-dams easily trigger insecurity. Along the Blue Nile, Ethiopia's Grand Ethiopian Renaissance Dam (GERD) generates vital renewable hydroelectricity upstream, but unilateral filling threatens downstream Egypt—which depends on the Nile for over 90% of its freshwater—with reduced flows, failed harvests and Nile Delta salinisation. Legally binding basin treaties with transparent flow data and coordinated drought-release schedules prevent diplomatic crises far more peacefully and affordably than downstream nations turning to costly desalination. On the other hand, treaties cannot conjure water where nature supplies too little or political agreements eventually expire. Wealthy arid nations like Qatar (<80 mm rain) and tiny dense islands like Singapore (~735 km², facing the 2061 expiry of its 1962 Johor Water Agreement) must invest in weather-independent engineering—such as Singapore's closed-loop NEWater (~55% by 2060) and dual-mode desalination (~30%)—paired with demand conservation like WELS ticks, smart meters and a 130 L/person/day target. Ultimately, cooperative basin treaties are the most effective foundation along transboundary rivers, while engineered circular supplies and demand cuts remain indispensable where physical or geographic limits cap natural water.",
        markScheme: [
          {
            point: "States a balanced evaluative thesis distinguishing shared river basins from physically constrained islands/deserts",
            keywords: ["partially agree", "to some extent", "on one hand", "ultimately", "depends"],
          },
          {
            point: "Uses transboundary scale & Nile/GERD evidence: >260 shared basins; Ethiopia's hydroelectricity vs Egypt's >90% Nile dependence, crop loss or delta salinisation",
            keywords: ["260", "90%", "hydroelectric", "salinis", "delta", "mekong"],
          },
          {
            point: "Explains specific hydro-diplomacy mechanisms: binding treaties, shared hydrological data and coordinated dam-filling/drought releases",
            keywords: ["binding", "flow data", "transparent", "drought-release", "coordinated", "commission"],
          },
          {
            point: "Argues counter-case where treaties are insufficient: physical limits in arid Qatar (<80 mm) or Singapore's tiny land (~735 km²) and 2061 Johor treaty expiry",
            keywords: ["2061", "johor", "qatar", "735", "80 mm", "expire"],
          },
          {
            point: "Evaluates engineered & demand-side solutions: Singapore's NEWater (~55%), Desalination (~30%) paired with WELS / smart meters / 130 L target",
            keywords: ["newater", "55%", "wels", "130", "smart meter", "dual-mode"],
          },
          {
            point: "Delivers a weighed final judgement integrating cooperative governance with circular engineering and conservation",
            keywords: ["foundation", "indispensable", "ultimately", "cooperative", "circular", "conclu"],
          },
        ],
        commonError: "Discussing only the River Nile without evaluating why small or arid states like Singapore and Qatar still require engineered supply and demand management.",
      },
    ],
  },
];
