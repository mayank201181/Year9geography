import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "fast-fashion-interconnections-m1",
    title: "MCQ Paper 1 — Supply Chains, Impacts & Geo-Skills Basics",
    questions: [
      {
        id: "fast-fashion-interconnections-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "global-garment-chains",
        question: "Why do fast-fashion TNCs headquartered in HICs usually outsource stitching and dyeing to countries like Bangladesh, Vietnam and India?",
        options: [
          "Lower labour costs, dense textile clusters and lower factory overheads increase profits",
          "HIC countries legally forbid operating sewing machines inside European or Asian cities",
          "Cotton plants can only be woven into wearable fabric within 100 km of the Equator",
          "Exporting garments from distant factories always doubles the shop retail price",
        ],
        answerIndex: 0,
        explanation:
          "TNCs split their supply chains to place labour-intensive stitching where wages, factory rents and regulatory costs are much lower, while keeping high-margin design and branding in HICs.",
        hints: [
          "Think about the 'spatial division of labour' between HIC headquarters and NEE/LIC garment hubs.",
          "Compare factory wages in Europe/USA with wages in Bangladesh or Vietnam.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "global-garment-chains",
        question: "How did standardised containerisation transform global clothing supply chains?",
        options: [
          "It forced TNCs to build stitching factories directly next to European shopping malls",
          "It slashed port handling time and cut sea-freight cost to pennies per garment",
          "It eliminated the need for textile dyeing or cotton irrigation across Asia",
          "It required every T-shirt to be shipped individually by express cargo aeroplane",
        ],
        answerIndex: 1,
        explanation:
          "Intermodal steel containers move smoothly between ships, cranes, trains and lorries, slashing transport cost and time so long-distance outsourcing became far cheaper than domestic HIC manufacturing.",
        hints: [
          "Think about moving standardised steel TEU boxes smoothly from ship to truck without unpacking.",
          "How did cheaper, faster sea freight make global outsourcing profitable?",
        ],
      },
      {
        id: "fast-fashion-interconnections-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "global-garment-chains",
        question: "Roughly what share of a typical $20 fast-fashion T-shirt's retail price goes directly to the garment worker's wage?",
        options: [
          "About 50%–60% ($10–$12)",
          "About 25%–30% ($5–$6)",
          "About 1%–3% ($0.20–$0.60)",
          "About 15%–20% ($3–$4)",
        ],
        answerIndex: 2,
        explanation:
          "On a typical $20 fast-fashion T-shirt, brand retail overhead, marketing and profit capture ~50%–60%, raw fabric takes ~15%–20%, and the garment worker stitching it typically receives just ~1%–3% ($0.20–$0.60).",
        hints: [
          "Remember where the biggest chunk of a $20 retail price goes: brand retail overhead and profit (~55%).",
          "The worker's wage is only a tiny single-digit percentage of the shop price.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "fast-fashion-impacts",
        question: "Approximately how much freshwater is needed across farming and processing to produce ONE conventional cotton T-shirt?",
        options: [
          "About 27 litres",
          "About 270 litres",
          "About 27,000 litres",
          "About 2,700 litres",
        ],
        answerIndex: 3,
        explanation:
          "Producing one conventional cotton T-shirt consumes roughly 2,700 litres of freshwater — enough drinking water for one person for about 2.5 years.",
        hints: [
          "It is equivalent to roughly 2.5 years of drinking water for one person (~3 L/day × 900 days).",
          "Watch the number of zeroes carefully: not 270 and not 27,000!",
        ],
      },
      {
        id: "fast-fashion-interconnections-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fast-fashion-impacts",
        question: "What caused Central Asia's Aral Sea to shrink by roughly 90% since the 1960s?",
        options: [
          "Diverting the Amu Darya and Syr Darya rivers to irrigate vast desert cotton farms",
          "Tectonic plate subduction opening a deep ocean trench beneath the lake bed",
          "Pumping Aral Sea water across pipelines to supply European desalination plants",
          "Dumping untreated synthetic polyester microfibres directly into coastal harbours",
        ],
        answerIndex: 0,
        explanation:
          "Soviet planners diverted the two rivers feeding the Aral Sea (Amu Darya and Syr Darya) into open desert canals to irrigate cotton, starving the lake of water, tripling salinity and leaving toxic dust storms.",
        hints: [
          "Think about the thirsty natural fibre crop grown across arid Uzbekistan and Kazakhstan.",
          "Which two rivers normally fed the Aral Sea before irrigation canals diverted them?",
        ],
      },
      {
        id: "fast-fashion-interconnections-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fast-fashion-impacts",
        question: "Why do synthetic garments such as polyester fleece and nylon sportswear pose a growing threat to marine ecosystems?",
        options: [
          "They dissolve rapidly into fertile organic compost inside coastal salt marshes",
          "Washing them sheds thousands of tiny plastic microfibres into rivers and food chains",
          "Manufacturing polyester requires more river irrigation water than growing desert cotton",
          "Polyester garments sink directly into oceanic trenches during container-ship crossings",
        ],
        answerIndex: 1,
        explanation:
          "Polyester and nylon are oil-based plastics. Every domestic laundry cycle releases hundreds of thousands of microscopic plastic fibres that pass through treatment plants into oceans and marine food webs.",
        hints: [
          "Remember what polyester is chemically made from: crude oil (plastic).",
          "What tiny pollutants come loose every time synthetic clothes tumble in a washing machine?",
        ],
      },
      {
        id: "fast-fashion-interconnections-m1-q07",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "fast-fashion-impacts",
        question: "What happened at Rana Plaza in Dhaka, Bangladesh on 24 April 2013?",
        options: [
          "A coastal tsunami flooded Bangladesh's main container-shipping terminal",
          "A major cotton irrigation dam burst across the Ganges–Brahmaputra delta",
          "An eight-storey garment factory building collapsed, killing 1,134 workers",
          "All European fashion TNCs permanently shut down their Asian retail stores",
        ],
        answerIndex: 2,
        explanation:
          "Despite visible structural cracks reported the day before, workers were ordered back into the illegally extended eight-storey Rana Plaza building, which collapsed killing 1,134 people and injuring over 2,500.",
        hints: [
          "Recall the landmark 2013 industrial tragedy that exposed deadly building-safety neglect in fast fashion.",
          "It led over 200 brands to sign the legally binding Bangladesh Safety Accord.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainable-slow-fashion",
        question: "What does the 'slow fashion' movement prioritise?",
        options: [
          "Delivering 52 micro-seasons a year using express cargo flights from factories",
          "Replacing all natural fabrics with disposable single-wear synthetic blends",
          "Exporting unworn seasonal store stock to desert landfills every January",
          "Buying fewer durable, ethically made garments worn far longer and repaired",
        ],
        answerIndex: 3,
        explanation:
          "Slow fashion counters rapid overconsumption by focusing on timeless design, higher durability, ethical wages, repair, swapping and keeping clothes in use far longer.",
        hints: [
          "Contrast 'fast fashion' (high volume, disposable trends) with its opposite.",
          "Think about durability, repair and buying fewer better-made pieces.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainable-slow-fashion",
        question: "Which example best illustrates 'greenwashing' by a fast-fashion TNC?",
        options: [
          "Advertising a tiny 'eco' range while hiding factories and expanding weekly overproduction",
          "Publishing full Tier 1–3 factory addresses alongside audited living-wage reports",
          "Paying into a legally binding structural-safety fund and cutting output by 40%",
          "Offering free lifetime garment mending and take-back refurbishment in all stores",
        ],
        answerIndex: 0,
        explanation:
          "Greenwashing uses eco-friendly slogans or a tiny token 'conscious' line to distract shoppers while the core business continues mass overproduction and opaque supply chains.",
        hints: [
          "Greenwashing is misleading eco-marketing rather than genuine systemic reform.",
          "Spot the option where marketing claims clash with unchanged overproduction and secrecy.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainable-slow-fashion",
        question: "How does Fairtrade Cotton certification directly support cotton farmers in LICs and NEEs?",
        options: [
          "It replaces all rural smallholder farmers with automated European indoor factories",
          "It guarantees a Fairtrade Minimum Price plus a community premium for schools or clinics",
          "It removes all safety and environmental inspections to lower international yarn prices",
          "It requires cotton farmers to ship raw bales exclusively by high-speed air freight",
        ],
        answerIndex: 1,
        explanation:
          "Fairtrade protects farmers against global price crashes via a guaranteed Fairtrade Minimum Price and provides an extra Fairtrade Premium invested democratically in local healthcare, education or clean water.",
        hints: [
          "Recall the two financial pillars of Fairtrade: a price safety net and a community fund.",
          "Think about how a guaranteed floor price protects rural smallholders when global cotton prices crash.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m1-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "year9-geo-skills",
        question: "What do the three letters T-E-A stand for when describing a geographical graph?",
        options: [
          "Total, Equation, Axis",
          "Time, Elevation, Area",
          "Trend, Evidence, Anomaly",
          "Table, Estimate, Average",
        ],
        answerIndex: 2,
        explanation:
          "TEA ensures complete graph descriptions: Trend (overall direction/correlation), Evidence (exact data values, units and changes), and Anomaly (any outlier breaking the main pattern).",
        hints: [
          "Start with the big-picture pattern, prove it with numbers, then spot the odd-one-out.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "year9-geo-skills",
        question: "What is the main limitation of using a world choropleth map to display national ecological footprints?",
        options: [
          "Choropleth maps cannot display more than two countries on the same page",
          "Choropleth maps only work for plotting volcanic earthquakes along plate margins",
          "Choropleth maps forbid using darker shading for higher numerical values",
          "Choropleth maps average whole countries and hide major internal regional inequalities",
        ],
        answerIndex: 3,
        explanation:
          "Because a choropleth map shades each whole country one uniform colour based on its national average, it hides sharp variations between wealthy megacities and poorer rural provinces inside the same country.",
        hints: [
          "Think about shading all of India or China one single uniform colour.",
          "Does every region inside a giant country share the exact same average value?",
        ],
      },
      {
        id: "fast-fashion-interconnections-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "year9-geo-skills",
        question: "Annual clothing output rose from 50 billion garments in 2000 to 100 billion garments in 2020. What was the percentage increase?",
        options: [
          "+100%",
          "+50%",
          "+200%",
          "+25%",
        ],
        answerIndex: 0,
        explanation:
          "Percentage change = {{(New - Old) / Old * 100}} = {{(100 - 50) / 50 * 100}} = +100%. Dividing by 100 (the new value) gives the classic trap answer of 50%!",
        hints: [
          "Use the N-O-O formula: ((New − Old) ÷ Old) × 100.",
          "Doubling a quantity is ALWAYS a +100% increase, never +50%.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "year9-geo-skills",
        question: "In a PEEL evaluation paragraph, what does the second 'E' (Explain) require you to do?",
        options: [
          "Copy the exact wording of the exam question twice to fill more lines",
          "Develop a causal chain showing HOW and WHY your evidence leads to an impact",
          "List five unrelated vocabulary terms without connecting them to the topic",
          "Draw a shaded choropleth map inside the margin of your essay answer",
        ],
        answerIndex: 1,
        explanation:
          "Point states your argument, Evidence provides a named case study or statistic, Explain builds the cause-and-effect link ('this leads to… which means…'), and Link ties directly back to 'to what extent'.",
        hints: [
          "PEEL = Point, Evidence, Explain, Link.",
          "Think about connectives like 'because', 'therefore' and 'this leads to…'.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fast-fashion-impacts",
        question: "Which two locations are famous geographical case studies of exported fast-fashion textile waste piles?",
        options: [
          "Marina Barrage (Singapore) and the Mid-Atlantic Ridge (Iceland)",
          "The Himalayas (Nepal) and the Nile Delta (Egypt)",
          "The Atacama Desert (Chile) and Kantamanto / Accra (Ghana)",
          "The San Andreas Fault (USA) and Mount Fuji (Japan)",
        ],
        answerIndex: 2,
        explanation:
          "Tens of thousands of tonnes of unsold or discarded HIC garments accumulate annually in Chile's arid Atacama Desert and around Accra's Kantamanto second-hand market and beaches in Ghana.",
        hints: [
          "One is an arid South American desert; the other is a West African capital's giant second-hand clothing hub.",
          "Think of Chile and Ghana rather than tectonic or river-dam case studies.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "global-garment-chains",
        question: "On a typical $20 fast-fashion T-shirt, which cost component absorbs the LARGEST single share (roughly 50%–60%, or $10–$12)?",
        options: [
          "Garment stitcher wages and factory overtime pay",
          "Raw cotton farming and woven fabric supply",
          "Ocean container shipping and port customs fees",
          "Brand retail overhead, store rent, marketing and profit",
        ],
        answerIndex: 3,
        explanation:
          "On a typical $20 fast-fashion T-shirt, brand retail overhead, store rent, marketing and profit capture roughly 50%–60% ($10–$12). A common trap is assuming raw cotton or factory wages take the biggest share, when raw fabric is ~15%–20% and worker wages are just 2%–3% ($0.40–$0.60).",
        hints: [
          "Think about which HIC-based stage sits at the top of the value chain and pays mall rents and global advertising.",
          "Raw cotton and fabric take ~15%–20%, and worker wages take just ~2%–3%.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fast-fashion-impacts",
        question: "Which river near Dhaka's garment factory belt is famous for turning black or violet from untreated textile dyes and heavy metals such as chromium and lead?",
        options: [
          "The Buriganga River in Bangladesh",
          "The Syr Darya River in Central Asia",
          "The Rhine River near Rotterdam Port",
          "The Loa River across northern Chile",
        ],
        answerIndex: 0,
        explanation:
          "Dhaka's Buriganga River receives untreated industrial textile dyes and heavy metals (chromium and lead), turning its water dark violet or black and poisoning aquatic life. Students often confuse it with the Syr Darya, which was diverted for cotton irrigation feeding the Aral Sea rather than Dhaka's dye mills.",
        hints: [
          "Locate the river running beside Dhaka, Bangladesh's main garment manufacturing hub.",
          "Do not confuse Dhaka's dye-polluted river with the two rivers diverted from the Aral Sea.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m1-q18",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "fast-fashion-impacts",
        question: "Roughly what proportion of modern garments contain oil-based synthetic fibres such as polyester, nylon or acrylic?",
        options: [
          "Fewer than 10% of garments",
          "Roughly 20% to 25% of garments",
          "Over 60% of modern garments",
          "Almost 99% of modern garments",
        ],
        answerIndex: 2,
        explanation:
          "Over 60% of modern clothing contains synthetic plastics (polyester, nylon or acrylic) made from crude oil, fuelling marine microfibre pollution. Students commonly mix this up with fashion's ~20% share of industrial wastewater pollution or ~8%–10% share of carbon emissions.",
        hints: [
          "More than half of clothes hanging in fast-fashion malls today are made from oil-based plastics.",
          "Carefully separate the synthetic fibre share (>60%) from the wastewater share (~20%).",
        ],
      },
      {
        id: "fast-fashion-interconnections-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainable-slow-fashion",
        question: "How does closed-loop lyocell (such as Tencel) cut the environmental footprint of fibre production compared with conventional wet textile processing?",
        options: [
          "It manufactures plastic threads directly from deep-sea crude oil",
          "It relies on open-canal desert cotton irrigation without rainfall",
          "It burns all leftover dye wastewater inside coastal power stations",
          "It recycles roughly 99% of water and solvents inside closed pulp mills",
        ],
        answerIndex: 3,
        explanation:
          "Closed-loop lyocell (Tencel) processes wood pulp in sealed systems that capture and reuse roughly 99% of water and non-toxic solvents instead of dumping effluent into rivers. A frequent misconception is mistaking Tencel for a petroleum plastic or conventional irrigated cotton.",
        hints: [
          "Think about what the phrase 'closed-loop' means for water and chemical solvents inside a mill.",
          "Nearly all (about 99%) of the processing liquid is captured and reused rather than discharged.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m1-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "year9-geo-skills",
        question: "When calculating percentage change with the N-O-O formula, which value MUST always be placed in the denominator?",
        options: [
          "The new ending value after the change occurred",
          "The original starting (Old) value before the change",
          "The arithmetic mean of the starting and ending values",
          "The difference obtained by subtracting Old from New",
        ],
        answerIndex: 1,
        explanation:
          "Percentage change is {{(New - Old) / Old * 100}}%: dividing by the original starting (Old) value measures change relative to where you began. The single most common exam mistake is dividing by the New ending value (which wrongly turns doubling from 50 to 100 into +50% instead of +100%).",
        hints: [
          "Unpack the mnemonic N-O-O: 'New minus Old, over ____'.",
          "Remember why doubling from 50 to 100 is +100%, not +50%.",
        ],
      },
    ],
  },
  {
    id: "fast-fashion-interconnections-m2",
    title: "MCQ Paper 2 — Case Studies, Slow Fashion & Geo-Numeracy",
    questions: [
      {
        id: "fast-fashion-interconnections-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "global-garment-chains",
        question: "What does shifting from 4 seasonal collections to '52 micro-seasons' per year achieve for a fast-fashion TNC?",
        options: [
          "It cuts total global textile production in half every decade",
          "It gives cotton farmers twelve months of extra rest between harvests",
          "It slows down container ships to reduce international fuel spending",
          "It pushes weekly trend turnover and rapid repeat impulse purchases",
        ],
        answerIndex: 3,
        explanation:
          "Dropping new styles every week creates constant artificial scarcity ('buy now before it's gone') and makes clothes feel outdated rapidly, driving up sales volume and waste.",
        hints: [
          "Notice there are 52 weeks in a year — what does a new 'season' every week do to shopper behaviour?",
          "Compare buying seasonal basics twice a year versus seeing brand-new trends drop every Friday.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "global-garment-chains",
        question: "A pair of fast-fashion trainers retails for $80. If the factory stitchers earn 2% of the retail price, how much goes to stitcher wages per pair?",
        options: [
          "$1.60",
          "$16.00",
          "$0.80",
          "$4.00",
        ],
        answerIndex: 0,
        explanation:
          "2% of $80 = 0.02 × 80 = $1.60. ($16.00 is 20%, a tenfold decimal slip; $0.80 is 1%.)",
        hints: [
          "First find 1% of $80 by dividing by 100 ($0.80).",
          "Multiply 1% by 2 to get 2%.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fast-fashion-impacts",
        question: "A student buys 4 conventional cotton T-shirts (2,700 L each) and 1 pair of jeans (7,500 L). What is the combined virtual water footprint?",
        options: [
          "10,200 litres",
          "18,300 litres",
          "15,600 litres",
          "21,000 litres",
        ],
        answerIndex: 1,
        explanation:
          "4 T-shirts = 4 × 2,700 = 10,800 L. Add 1 pair of jeans (7,500 L): 10,800 + 7,500 = 18,300 litres. (10,200 L only counts 1 T-shirt + 1 jeans.)",
        hints: [
          "Calculate 4 × 2,700 first.",
          "Add 7,500 to your T-shirt subtotal.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fast-fashion-impacts",
        question: "Why do geographers argue AGAINST a total consumer boycott of Bangladeshi-made clothing after disasters like Rana Plaza?",
        options: [
          "Bangladesh no longer operates any textile factories or export ports today",
          "Boycotting clothes instantly forces TNCs to double every factory worker's salary",
          "Over 4 million workers (mostly women) rely on garment jobs for family income and exports",
          "All Bangladeshi garment factories are now completely automated with zero human workers",
        ],
        answerIndex: 2,
        explanation:
          "Bangladesh's garment sector employs >4 million people (mostly women gaining economic independence) and generates >80% of export revenue. Pulling orders out harms workers; staying while enforcing binding safety and living-wage agreements improves lives.",
        hints: [
          "Think about the positive economic side of the garment industry in Bangladesh.",
          "What happens to 4 million families if global brands simply walk away overnight?",
        ],
      },
      {
        id: "fast-fashion-interconnections-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fast-fashion-impacts",
        question: "Approximately what share of global carbon emissions and global industrial wastewater pollution is attributed to the fashion industry?",
        options: [
          "~1% of global carbon emissions and ~2% of industrial wastewater",
          "~45% of global carbon emissions and ~80% of industrial wastewater",
          "~25% of global carbon emissions and ~1% of industrial wastewater",
          "~8%–10% of global carbon emissions and ~20% of industrial wastewater",
        ],
        answerIndex: 3,
        explanation:
          "The UN estimates fashion generates ~8%–10% of global carbon emissions (more than international flights and maritime shipping combined) and ~20% of global industrial wastewater pollution from dyeing and finishing.",
        hints: [
          "Fashion's carbon share is roughly one-tenth (~8%–10%), and its industrial wastewater share is roughly one-fifth (~20%).",
          "It emits more carbon than international aviation and shipping combined, while wet-dyeing drives wastewater pollution.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainable-slow-fashion",
        question: "A cheap jacket costs $24 and is worn 6 times. A durable jacket costs $75 and is worn 50 times. How do their costs per wear compare?",
        options: [
          "Cheap jacket: $4.00/wear vs Durable jacket: $1.50/wear",
          "Cheap jacket: $1.50/wear vs Durable jacket: $4.00/wear",
          "Cheap jacket: $6.00/wear vs Durable jacket: $2.50/wear",
          "Cheap jacket: $4.00/wear vs Durable jacket: $3.00/wear",
        ],
        answerIndex: 0,
        explanation:
          "Cost per wear = Price ÷ Wears. Cheap jacket: {{24 / 6}} = $4.00/wear. Durable jacket: {{75 / 50}} = $1.50/wear — over twice as good value per wear!",
        hints: [
          "Use Cost per wear = Price ÷ Number of wears.",
          "Compute 24 ÷ 6 and 75 ÷ 50 carefully.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainable-slow-fashion",
        question: "If you keep a T-shirt twice as long — wearing it 40 times instead of 20 times — how does its virtual water footprint per wear change?",
        options: [
          "It doubles (+100%)",
          "It halves (−50%)",
          "It falls by 20%",
          "It stays completely unchanged",
        ],
        answerIndex: 1,
        explanation:
          "Spreading the same 2,700 L production footprint across 40 wears (67.5 L/wear) instead of 20 wears (135 L/wear) cuts the water footprint per wear exactly in half (−50%).",
        hints: [
          "Compare 2,700 ÷ 20 with 2,700 ÷ 40.",
          "Doubling the denominator cuts a fraction in half!",
        ],
      },
      {
        id: "fast-fashion-interconnections-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainable-slow-fashion",
        question: "Why was the 2013 Bangladesh Accord on Fire and Building Safety far more effective than previous voluntary brand pledges?",
        options: [
          "It allowed brands to keep all factory safety inspection reports strictly secret",
          "It closed every garment factory in Dhaka permanently for ten years",
          "It was legally binding, required independent inspections and funded verified repairs",
          "It shifted all responsibility for factory safety onto individual HIC shoppers",
        ],
        answerIndex: 2,
        explanation:
          "Unlike voluntary codes brands could quietly ignore, the Bangladesh Accord legally bound >200 TNCs to fund independent structural, electrical and fire inspections with public progress tracking.",
        hints: [
          "Think about the crucial difference between a 'voluntary promise' and a 'legally binding agreement'.",
          "Remember that independent engineers inspected factories and brands had to fund verified structural repairs.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainable-slow-fashion",
        question: "What is the key difference between 'upcycling' and 'downcycling' old clothing?",
        options: [
          "Upcycling burns textiles for electricity, whereas downcycling buries them in deserts",
          "Upcycling requires crude oil, whereas downcycling grows organic cotton in fields",
          "Upcycling ships garments overseas, whereas downcycling sells them in HIC malls",
          "Upcycling transforms waste fabric into higher-value items, whereas downcycling makes lower-grade rags",
        ],
        answerIndex: 3,
        explanation:
          "Upcycling creatively redesigns discarded textiles into higher-value garments or bags (e.g., Kantamanto tailors or patchwork designers), whereas downcycling shreds fibres into lower-grade insulation or wiping rags.",
        hints: [
          "Look at the prefixes 'up-' (higher value) versus 'down-' (lower grade/value).",
          "Patchwork redesigning into boutique jackets raises value; shredding into cleaning rags lowers value.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "year9-geo-skills",
        question: "Five textile hubs record monthly water pollution scores of: 18, 22, 26, 24, 30. What is the arithmetic mean?",
        options: [
          "24",
          "26",
          "12",
          "25",
        ],
        answerIndex: 0,
        explanation:
          "Sum = 18 + 22 + 26 + 24 + 30 = 120. Divide by 5 values: {{120 / 5}} = 24. (12 is the range: 30 − 18.)",
        hints: [
          "Add all five numbers together first.",
          "Divide the sum by 5.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "year9-geo-skills",
        question: "A factory cuts its wastewater discharge from 800,000 L/day to 600,000 L/day after installing closed-loop dyeing. What is the percentage decrease?",
        options: [
          "33.3% decrease",
          "25% decrease",
          "20% decrease",
          "75% decrease",
        ],
        answerIndex: 1,
        explanation:
          "Decrease = 800,000 − 600,000 = 200,000 L. Divide by the ORIGINAL value (800,000): {{200000 / 800000 * 100}} = 25% decrease. (Dividing by 600,000 gives the classic trap of 33.3%!)",
        hints: [
          "Find the decrease: 800,000 − 600,000 = 200,000.",
          "Always divide by the ORIGINAL value (800,000), not 600,000!",
        ],
      },
      {
        id: "fast-fashion-interconnections-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "year9-geo-skills",
        question: "Which thematic map technique is BEST for comparing the total US$ value of garment exports from China, Bangladesh, Vietnam and tiny Singapore without land area distorting the visual?",
        options: [
          "A plain political boundary outline map with no key",
          "An unweighted choropleth map shaded by total land area",
          "A proportional symbol map using circles scaled to export value",
          "A topographic contour map showing elevation above sea level",
        ],
        answerIndex: 2,
        explanation:
          "Proportional symbol maps scale circles or bars directly to total export value, so tiny high-trade hubs like Singapore or compact Bangladesh are represented fairly rather than hidden by small land area.",
        hints: [
          "Choropleth maps work best for rates/densities per area or per person; which map shows total magnitudes best?",
          "Think about scaled circles placed over each country.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "year9-geo-skills",
        question: "Monthly wages at a small garment firm are: $120, $125, $130, $135 and $2,490 (owner). Why is the MEDIAN ($130) a much fairer summary of typical worker pay than the MEAN ($600)?",
        options: [
          "The median always produces a larger dollar figure than the arithmetic mean",
          "The mean cannot legally be calculated when a dataset has five numbers",
          "The median ignores all four garment workers and measures only the owner's pay",
          "The extreme $2,490 anomaly pulls the mean far above what any worker actually earns",
        ],
        answerIndex: 3,
        explanation:
          "The arithmetic mean ($3,000 ÷ 5 = $600) is heavily skewed upward by the single $2,490 outlier, making pay look nearly five times higher than reality. The median ($130) resists extreme anomalies.",
        hints: [
          "Compare $600 with what the four actual garment stitchers earn ($120–$135).",
          "Which average is distorted by one extreme outlier?",
        ],
      },
      {
        id: "fast-fashion-interconnections-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sustainable-slow-fashion",
        question: "A brand switches from virgin polyester to recycled polyester (rPET) made from plastic bottles. Which environmental impact STILL remains a concern with rPET clothing?",
        options: [
          "Washing rPET clothes still sheds synthetic microplastic fibres into waterways",
          "Producing rPET requires diverting Central Asian rivers to irrigate cotton fields",
          "Recycled polyester rots into methane gas within three days of wearing",
          "rPET fabrics cannot be dyed without using twice as much freshwater as cotton",
        ],
        answerIndex: 0,
        explanation:
          "rPET lowers virgin petroleum use and diverts bottles from landfill, yet it is still plastic — meaning every wash still sheds marine microfibres and the garment remains non-biodegradable at end-of-life.",
        hints: [
          "Remember what rPET is still chemically made of: PET plastic!",
          "Does recycling a plastic bottle into fleece stop microfibre shedding in a washing machine?",
        ],
      },
      {
        id: "fast-fashion-interconnections-m2-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "global-garment-chains",
        question: "What does 'footloose capital' mean when describing fast-fashion TNCs?",
        options: [
          "Factories must stay tied forever to the exact mountain valley where wool is sheared",
          "Brands can rapidly shift garment orders to cheaper countries if wages or rules rise",
          "Container ships abandon fixed port routes and drift freely on monsoon currents",
          "Garment workers can freely relocate to HIC headquarters whenever they choose",
        ],
        answerIndex: 1,
        explanation:
          "Because TNCs rarely own the factories directly, they can quickly move contracts from one country to another if wages or taxes rise — creating a 'race to the bottom' unless international standards apply.",
        hints: [
          "Think of 'footloose' as not tied down to one fixed location.",
          "How does the threat of moving orders elsewhere keep factory wages artificially low?",
        ],
      },
      {
        id: "fast-fashion-interconnections-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "global-garment-chains",
        question: "Why does the fast-fashion spatial division of labour locate raw cotton farming in countries such as India and Uzbekistan rather than Northern Europe?",
        options: [
          "Northern European nations have higher container-port fees than inland Central Asia",
          "Cotton crops require freezing winter snowpack throughout the growing season",
          "Warm, sunny climates in those regions suit cotton growth alongside lower farm costs",
          "Fashion design headquarters are legally banned from operating near cotton fields",
        ],
        answerIndex: 2,
        explanation:
          "Raw cotton thrives in warm, sunny climates such as India, Uzbekistan, China and the southern USA, making those regions natural Stage 2 fibre suppliers. Students often assume outsourcing is driven only by factory wages, forgetting that physical climate dictates where raw cotton can be farmed.",
        hints: [
          "Think about the physical geography requirements of growing cotton plants.",
          "Look back at Stage 2 ('Raw Fibre Farming') of the supply-chain table.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fast-fashion-impacts",
        question: "Between 2000 and 2020, global clothing production roughly doubled to over 100 billion garments per year. What happened to the average number of times a garment is worn before disposal over the same period?",
        options: [
          "It plunged by over a third as disposable micro-seasons expanded",
          "It doubled because modern fast-fashion stitching grew far stronger",
          "It stayed completely constant at roughly fifty wears per garment",
          "It tripled as shoppers mended and repaired old synthetic clothes",
        ],
        answerIndex: 0,
        explanation:
          "As fast-fashion TNCs expanded to 52 micro-seasons and doubled output past 100 billion garments/year, average wears per garment dropped by over a third (down to roughly 7–10 wears for many fast-fashion items). A frequent misconception is assuming higher production meant clothes were kept longer rather than discarded faster.",
        hints: [
          "Compare rising production volume with how long trendy bargain garments stay in wardrobes.",
          "Think about the linear 'take–make–wear-7-times–dump' fast-fashion model.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainable-slow-fashion",
        question: "Which set of household laundry habits reduces BOTH electricity emissions and marine microplastic shedding from synthetic sportswear?",
        options: [
          "Boiling sportswear on hot wash cycles and tumble-drying daily",
          "Washing clothes after every brief wear using extra chemical bleach",
          "Replacing cotton shirts with disposable polyester jerseys each week",
          "Washing less often on cold cycles, line-drying and using microfibre filters",
        ],
        answerIndex: 3,
        explanation:
          "Cold washes and line-drying cut household energy emissions, while washing less frequently and using microfibre-catching wash bags or filters traps synthetic plastic fibres before they enter drains. Many students focus only on buying new eco-fabrics and overlook how hot tumble-drying and frequent washing inflate an existing garment's footprint.",
        hints: [
          "Consider both energy use (heating water and tumble-drying) and plastic fibre release during agitation.",
          "Look for the care routine that avoids heat and catches shed synthetic fibres.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "year9-geo-skills",
        question: "Six garment dye houses treat daily wastewater volumes (in thousand litres) of: 14, 18, 20, 24, 28, 34. What is the MEDIAN volume treated?",
        options: [
          "20 thousand litres",
          "23 thousand litres",
          "22 thousand litres",
          "24 thousand litres",
        ],
        answerIndex: 2,
        explanation:
          "For an even-sized sorted dataset (6 values), the median is the average of the two middle values (3rd and 4th): {{(20 + 24) / 2}} = 22 thousand litres. Common exam errors are picking only one of the middle numbers (20 or 24) or computing the arithmetic mean (138 ÷ 6 = 23) instead of the median.",
        hints: [
          "Check that the six values are already in ascending order.",
          "When there are 6 values (an even count), find the midpoint between the 3rd and 4th numbers.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m2-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainable-slow-fashion",
        question: "What is the main role of the European Union's upcoming Digital Product Passports in regulating fashion TNCs?",
        options: [
          "To block all garment shipments arriving from Asian container ports",
          "To record verifiable material, supply-chain and repair data for each garment",
          "To exempt fast-fashion brands from paying waste collection fees",
          "To allow TNCs to destroy unsold seasonal clothing without reporting it",
        ],
        answerIndex: 1,
        explanation:
          "Digital Product Passports attach traceable fibre composition, factory origin and repair/recycling data to garments, tackling greenwashing and making circular recycling feasible. Students sometimes confuse EU regulation with trade bans, when the policy actually enforces transparency and accountability across supply chains.",
        hints: [
          "Think about what a 'passport' proves — verified identity, origin and history.",
          "How does traceable fibre and factory data help both shoppers and textile recyclers?",
        ],
      },
    ],
  },
  {
    id: "fast-fashion-interconnections-m3",
    title: "MCQ Paper 3 — Trade-Offs, TEA Graphs & Evaluation",
    questions: [
      {
        id: "fast-fashion-interconnections-m3-q01",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "fast-fashion-impacts",
        question: "Why did diverting rivers to irrigate cotton around the Aral Sea trigger a SECOND disaster — respiratory illness among local communities — even kilometres away from the shrinking shore?",
        options: [
          "Rising sea levels flooded desert villages with cold Arctic freshwater",
          "Increased fish populations polluted coastal air with natural methane gas",
          "Wind blew salt and toxic cotton-pesticide dust off the exposed dry lakebed",
          "New tropical rainforests growing on the seabed trapped heavy humid smog",
        ],
        answerIndex: 2,
        explanation:
          "As the Aral Sea evaporated, agricultural pesticides and heavy salts that had washed off cotton fields lay exposed on the dry seabed. High steppe winds whipped them into toxic dust storms causing respiratory and kidney illnesses.",
        hints: [
          "Think about what settled on the bottom of the lake after decades of cotton-farm runoff.",
          "What happens when strong winds sweep across thousands of square kilometres of dry salty mud?",
        ],
      },
      {
        id: "fast-fashion-interconnections-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sustainable-slow-fashion",
        question: "How does an Extended Producer Responsibility (EPR) law in Europe shift incentives for fast-fashion TNCs?",
        options: [
          "It bans citizens from repairing or reselling second-hand jackets privately",
          "It pays brands extra government cash for every extra million T-shirts produced",
          "It removes customs checks on exported charity clothing shipped to West Africa",
          "It charges brands fees per garment to fund collection, repair and textile recycling",
        ],
        answerIndex: 3,
        explanation:
          "EPR applies the 'polluter pays' principle: brands pay higher fees for short-lived, unrecyclable blended garments and lower fees for durable, repairable circular designs — rewarding sustainable design financially.",
        hints: [
          "Look closely at the name: Extended PRODUCER Responsibility.",
          "Who pays for a garment's end-of-life waste management under EPR?",
        ],
      },
      {
        id: "fast-fashion-interconnections-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "year9-geo-skills",
        question: "A scatter graph plots GDP per capita (x-axis) against textile waste per person (y-axis) across 20 countries. Almost all dots rise steadily from bottom-left to top-right, EXCEPT Country Q which has high GDP ($65,000) yet low waste (4 kg/person). Which TEA summary is strongest?",
        options: [
          "Strong positive correlation overall, rising with GDP, with Country Q ($65,000; 4 kg) as a clear anomaly",
          "Negative correlation overall because one wealthy country creates less textile waste than others",
          "No pattern exists on the graph because Country Q does not sit directly on the trend line",
          "The graph proves GDP always decreases whenever nations recycle old winter coats",
        ],
        answerIndex: 0,
        explanation:
          "A top TEA summary captures the overall positive correlation (Trend), cites concrete figures (Evidence), and specifically highlights Country Q ($65,000; 4 kg/person) as the Anomaly — one outlier does not erase a strong overall correlation!",
        hints: [
          "Dots rising from bottom-left to top-right show a positive correlation.",
          "How should you handle Country Q using the 'A' in TEA?",
        ],
      },
      {
        id: "fast-fashion-interconnections-m3-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "year9-geo-skills",
        question: "A student writes for a 6-mark 'To what extent' question: 'Fast fashion is totally bad because it wastes 2,700 L of water per shirt and caused Rana Plaza, so it should be banned completely.' Why would this answer NOT reach the top mark band?",
        options: [
          "It mentions specific numbers and a named Bangladeshi case study",
          "It is completely one-sided, ignoring economic benefits and lacking a weighed evaluation",
          "It uses too many technical geography terms like water footprint and Rana Plaza",
          "It agrees too cautiously instead of writing only one short sentence",
        ],
        answerIndex: 1,
        explanation:
          "Even with accurate facts, 'To what extent' essays require balanced PEEL arguments covering BOTH sides (e.g., >4 million jobs and >80% export earnings in Bangladesh, plus reform alternatives) leading to a weighed conclusion.",
        hints: [
          "What does the command phrase 'To what extent' ALWAYS demand?",
          "Check whether the student examined both costs and benefits before judging.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "fast-fashion-impacts",
        question: "Why is organic cotton generally better for farmworkers and soils than conventional cotton, yet NOT a complete zero-impact miracle?",
        options: [
          "Organic cotton is spun from crude oil and therefore releases marine plastic microfibres",
          "Organic cotton cannot be sewn in factories located inside Bangladesh or Vietnam",
          "It avoids toxic synthetic pesticides, but still needs large amounts of land and water",
          "It uses three times more synthetic chemical fertiliser than conventional cotton",
        ],
        answerIndex: 2,
        explanation:
          "Organic cotton eliminates hazardous synthetic pesticides (protecting soil microbes, rivers and farmers' health), yet cotton remains a thirsty crop unless rain-fed, and its lower yields per hectare can require slightly more farmland.",
        hints: [
          "Think about what organic farming removes (synthetic pesticides) versus what a cotton plant still biologically needs (water and land).",
          "Unless it is rain-fed, cotton remains a water-intensive crop even without chemical sprays.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "global-garment-chains",
        question: "Which example best demonstrates global 'interdependence' in the fashion industry?",
        options: [
          "A self-sufficient village weaving wool solely from its own sheep for local winter use",
          "An isolated island banning all container ships from entering its coastal harbour",
          "A museum displaying medieval silk robes woven inside the same city centuries ago",
          "A drought in Indian cotton fields raising fabric costs in Dhaka factories and Singapore malls",
        ],
        answerIndex: 3,
        explanation:
          "Interdependence means places rely on one another so an event in one country (an Indian drought) ripples directly through factories in Bangladesh and retail prices in Singapore.",
        hints: [
          "Look for a chain where a shock in one country directly affects workers and shoppers in two other countries.",
          "Interdependence connects distant farms, stitching hubs and retail markets into one linked web.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m3-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sustainable-slow-fashion",
        question: "Why are mixed-fibre fast-fashion fabrics (such as 60% cotton / 40% polyester blends) much harder to recycle into new cloth than 100% pure cotton or 100% wool?",
        options: [
          "Intertwined natural and plastic fibres are costly and difficult to separate chemically",
          "Pure 100% cotton garments cannot be shredded or spun into recycled yarn at all",
          "Blended cotton-polyester shirts dissolve instantly when exposed to rainwater",
          "International trade laws ban recycling any garment containing more than one colour",
        ],
        answerIndex: 0,
        explanation:
          "Mechanically shredding a cotton–polyester blend produces weak mixed pulp, and chemically separating plant cellulose from plastic polymers is expensive — which is why circular fashion promotes mono-material design!",
        hints: [
          "Imagine trying to un-bake flour and plastic beads once spun tightly into the exact same thread.",
          "Circular design favours 'mono-materials' (single fibre types) for easy recycling.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "year9-geo-skills",
        question: "A city's textile recycling rate rises from 12% in 2020 to 18% in 2025. What is the relative PERCENTAGE INCREASE (not percentage-point increase)?",
        options: [
          "6% increase",
          "50% increase",
          "33.3% increase",
          "150% increase",
        ],
        answerIndex: 1,
        explanation:
          "Change = 18 − 12 = 6 percentage points. Divide by the original rate (12): {{6 / 12 * 100}} = 50% relative increase! (6 is percentage points; 33.3% wrongly divides by 18.)",
        hints: [
          "Be careful: 18 − 12 = 6 is the percentage-point change.",
          "For relative percentage increase, compute ((18 − 12) ÷ 12) × 100.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sustainable-slow-fashion",
        question: "France introduced a government 'repair bonus' paying €6–€25 toward fixing torn clothes and worn shoes at certified tailors. Which economic barrier does this policy directly overcome?",
        options: [
          "It bans French consumers from ever washing cotton clothes in cold water",
          "It forces European ports to import twice as many cheap polyester garments",
          "It closes the price gap where mending used to cost almost as much as buying a cheap new item",
          "It replaces every local tailor shop with automated fast-fashion warehouses",
        ],
        answerIndex: 2,
        explanation:
          "Because ultra-fast fashion is artificially cheap, paying a tailor $15 to fix a zip on a $18 jacket felt irrational to shoppers. Subsidising repairs makes circular mending cheaper than linear replacement while creating local jobs.",
        hints: [
          "Think about why shoppers often throw away a $15 shirt with a broken zip instead of paying a tailor $12.",
          "How does subsidising the repair price change that everyday decision?",
        ],
      },
      {
        id: "fast-fashion-interconnections-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "year9-geo-skills",
        question: "When reading a climate graph of a cotton-growing desert basin (like Uzbekistan near the Aral Sea), what two features would you expect to see?",
        options: [
          "High rainfall bars above 250 mm every month and a flat temperature line at 28°C",
          "Freezing temperatures below −10°C year-round with constant monsoon downpours",
          "Zero seasonal temperature range and heavy rainfall concentrated in every summer week",
          "Very low rainfall bars (under 200 mm/year total) and a wide seasonal temperature swing",
        ],
        answerIndex: 3,
        explanation:
          "Continental arid basins like Uzbekistan have very low annual rainfall (making cotton wholly dependent on river irrigation) alongside hot summers above 30°C and cold winters (wide temperature range).",
        hints: [
          "Remember Uzbekistan is an arid continental interior — NOT equatorial Singapore!",
          "Low precipitation explains why cotton required massive river diversions from the Amu Darya.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "fast-fashion-impacts",
        question: "Why do ~40% of second-hand clothing bales arriving at Ghana's Kantamanto Market end up dumped as waste rather than resold?",
        options: [
          "Ultra-fast fashion items are often stained, synthetic or poorly stitched and fall apart quickly",
          "Ghanaian tailors lack the skill to repair, alter or upcycle donated garments",
          "Local residents in Accra legally forbid buying or wearing second-hand T-shirts",
          "All garments shipped from Europe arrive brand new in sealed luxury wooden boxes",
        ],
        answerIndex: 0,
        explanation:
          "Kantamanto actually has thousands of highly skilled local upcyclers and tailors, but the sheer volume and flimsy quality of modern fast-fashion synthetics means ~40% of arriving bales are unsellable waste.",
        hints: [
          "Think about the declining fabric quality of modern ultra-fast fashion versus older durable clothes.",
          "Kantamanto tailors are extraordinarily skilled — the problem is the quality and volume shipped from HICs.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m3-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "year9-geo-skills",
        question: "A dataset of garment factory daily outputs (in hundreds) is: 12, 19, 15, 28, 16. What is the RANGE of this dataset?",
        options: [
          "18",
          "16",
          "15",
          "40",
        ],
        answerIndex: 1,
        explanation:
          "Range = Maximum − Minimum = 28 − 12 = 16 (hundred garments). (18 is the arithmetic mean: 90 ÷ 5 = 18; 40 is the sum of max + min.)",
        hints: [
          "Find the largest number (28) and the smallest number (12).",
          "Range = Maximum − Minimum.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "global-garment-chains",
        question: "Why does the Port of Singapore play a strategic role in global fast-fashion supply chains even though Singapore has very few large garment stitching factories?",
        options: [
          "Singapore grows most of Asia's irrigated raw cotton on vertical indoor rooftops",
          "All European fashion brands are legally required to register their design studios in Jurong",
          "It is a world-leading container transshipment hub linking Asian factories to global markets",
          "Singapore supplies free coal electricity to dye houses across Bangladesh and India",
        ],
        answerIndex: 2,
        explanation:
          "As one of the world's busiest container transshipment hubs along the Strait of Malacca, the Port of Singapore consolidates and transfers containerised garments from South and Southeast Asian factories onto mega-vessels bound for Europe, Australia and the Americas.",
        hints: [
          "Think about Singapore's position on global maritime trade routes and containerisation.",
          "Most goods passing through PSA Singapore are transferred from feeder vessels onto mega-container ships.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sustainable-slow-fashion",
        question: "Why does the motto 'the most sustainable garment is the one already in your wardrobe' capture circular-fashion science better than buying a brand-new 'organic' T-shirt every month?",
        options: [
          "Old clothes absorb carbon dioxide straight out of bedroom air every night",
          "Organic cotton T-shirts emit ten times more microplastic fibres than virgin polyester",
          "Existing garments cannot be washed, so they use zero household tap water forever",
          "Wearing existing clothes avoids ALL new farming water, dyeing chemicals and factory energy",
        ],
        answerIndex: 3,
        explanation:
          "Even certified organic or recycled new garments still require land, water, dye, factory energy and shipping. Extending the life of clothes already made avoids 100% of new manufacturing impacts.",
        hints: [
          "Compare zero new manufacturing inputs against producing a brand-new shirt (even an organic one).",
          "Extending existing garment life avoids fresh cotton farming, dye-house energy and shipping completely.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "year9-geo-skills",
        question: "When evaluating 'To what extent can consumers alone make fast fashion sustainable?', which concluding sentence earns the highest Year 9 Geography evaluation mark?",
        options: [
          "Consumers shift demand through slow fashion, yet binding EPR and safety laws remain decisive for global scale",
          "Consumers are completely responsible for everything, so governments and TNCs do not need any laws",
          "Fast fashion uses lots of water and dyes, and graphs should always be described using TEA",
          "Neither consumers nor governments can ever change how clothes are designed, made or recycled",
        ],
        answerIndex: 0,
        explanation:
          "A top evaluative conclusion weighs BOTH sides explicitly — crediting consumer slow-fashion demand signals while explaining why mandatory laws (EPR, Bangladesh Accord) are decisive to reform the whole industry fairly at scale.",
        hints: [
          "Look for the conclusion that weighs BOTH sides and states clearly which lever carries greater decisive weight and why.",
          "Avoid one-sided extremes or off-topic statements.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "global-garment-chains",
        question: "What do geographers mean when they state that fast-fashion TNCs 'externalise' the true cost of a bargain $15 T-shirt?",
        options: [
          "They display garment price tags exclusively on outside shop windows",
          "They shift ecological damage and low-wage burdens onto distant places outside the retail price",
          "They pay extra voluntary bonuses to overseas farmers for restoring rivers",
          "They include full wastewater cleanup and living-wage funds in every price tag",
        ],
        answerIndex: 1,
        explanation:
          "Externalising costs means leaving real social and ecological damages (river dye pollution, depleted water basins, poverty wages) off the retail price tag so distant communities and ecosystems pay instead. A common trap is assuming a $15 shop price means production was genuinely cheap rather than subsidised by hidden damage.",
        hints: [
          "Think about the word 'external' — costs pushed OUTSIDE the company's own balance sheet.",
          "Who actually pays for the polluted Buriganga River or poverty wages when a shirt sells for $15?",
        ],
      },
      {
        id: "fast-fashion-interconnections-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "fast-fashion-impacts",
        question: "How does Bangladesh's ready-made garment sector create a positive 'multiplier effect' inside local communities?",
        options: [
          "By multiplying weekly micro-season trends in European online fashion apps",
          "By shifting all factory tax revenues directly back to European headquarters",
          "By replacing every rural primary school with automated polyester mills",
          "By circulating formal worker wages into local shops, schooling and healthcare",
        ],
        answerIndex: 3,
        explanation:
          "Formal wages earned by >4 million garment workers (mainly women) are spent locally on food, housing, schooling and healthcare, stimulating further jobs and raising literacy and living standards via the multiplier effect. Students often confuse this economic linkage with negative profit leakage back to HIC headquarters.",
        hints: [
          "Trace what happens when a garment worker spends her monthly wage in neighbourhood markets and schools.",
          "Remember how one formal job supports additional local services and poverty reduction.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sustainable-slow-fashion",
        question: "Why do transparency campaigners ('Who Made My Clothes?') push TNCs to publish full Tier 1–3 factory lists rather than naming only final stitching factories (Tier 1)?",
        options: [
          "Severe dye pollution and labour abuses often hide upstream in Tier 2 dye mills and Tier 3 farms",
          "Final stitching factories in Bangladesh never employ human workers or face building risks",
          "Publishing only Tier 1 factories automatically eliminates all microfibre shedding in oceans",
          "Upstream cotton farms and textile mills already operate entirely inside European cities",
        ],
        answerIndex: 0,
        explanation:
          "While Tier 1 covers final cut-and-sew factories, major chemical dyeing discharges (Tier 2) and cotton-farm or spinning abuses (Tier 3) happen further upstream; full Tier 1–3 lists let unions and journalists verify every stage. A common trap is thinking a clean Tier 1 list proves the entire supply chain is ethical.",
        hints: [
          "Remember that stitching is only ONE stage of a garment's four-country journey.",
          "Where do wet textile dyeing (~20% of industrial wastewater) and raw cotton farming occur?",
        ],
      },
      {
        id: "fast-fashion-interconnections-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "year9-geo-skills",
        question: "A proportional symbol map plots total national garment export earnings (US$ billions) across South and Southeast Asia. What is the main visual drawback a reader is likely to face?",
        options: [
          "Compact hubs such as Singapore or Bangladesh become invisible due to small land area",
          "Large scaled circles can overlap in crowded regions and exact figures are hard to read without a key",
          "Proportional circles force every country to share one uniform shaded average colour",
          "Scaled symbols can only display negative correlation trends across desert climates",
        ],
        answerIndex: 1,
        explanation:
          "Proportional symbol maps excel at showing true totals independent of land area, yet in dense regions with major neighbouring exporters (such as China, India, Bangladesh and Vietnam) oversized circles overlap and obscure exact readings. Students often mix up this limitation with choropleth maps' weakness of hiding internal national averages.",
        hints: [
          "Picture placing large scaled circles over India, Bangladesh, Vietnam and China on the same regional map.",
          "Do not confuse proportional symbol limitations with choropleth map limitations!",
        ],
      },
      {
        id: "fast-fashion-interconnections-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "year9-geo-skills",
        question: "A student ends a 6-mark PEEL evaluation on fast fashion with: 'In conclusion, fast fashion also links to earthquakes in Nepal and volcanic hazards.' Why would an examiner penalise this concluding sentence?",
        options: [
          "Conclusions should never state which factor carries the greatest overall weight",
          "PEEL paragraphs require quoting at least ten unrelated global topics at the end",
          "It introduces random off-topic content instead of weighing the arguments already evaluated",
          "Examiners forbid writing the phrase 'In conclusion' inside a Year 9 geography essay",
        ],
        answerIndex: 2,
        explanation:
          "A top PEEL conclusion synthesises the arguments already presented — deciding which factor matters most (e.g., short-term vs long-term or combining regulation with slow fashion) — without introducing random new topics. Treating the conclusion as a dumping ground for extra unrelated facts weakens the final judgement.",
        hints: [
          "Recall Step 4 of the PEEL evaluation guide for 'To what extent' questions.",
          "What should a weighed conclusion do instead of tacking on brand-new unrelated topics?",
        ],
      },
    ],
  },
  {
    id: "fast-fashion-interconnections-m4",
    title: "MCQ Paper 4 — Supply Chains, Externalities & Water Footprints",
    questions: [
      {
        id: "fast-fashion-interconnections-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "global-garment-chains",
        question: "Before fast fashion expanded in the 1990s, roughly how many seasonal clothing collections did mainstream fashion brands typically release per year?",
        options: [
          "Around 52 weekly micro-season collections",
          "Around 12 to 24 monthly collections",
          "Around 2 to 4 seasonal collections",
          "Only 1 collection every three years",
        ],
        answerIndex: 2,
        explanation:
          "Until the 1990s, fashion brands released just 2 to 4 seasonal collections per year (such as Spring/Summer and Autumn/Winter), before modern fast-fashion TNCs accelerated to 52 micro-seasons/year. A common slip is confusing the historic 2–4 seasons with today's 52 micro-seasons.",
        hints: [
          "Think about the traditional calendar seasons before weekly fast-fashion drops began.",
          "Contrast the pre-1990s seasonal rhythm with today's 52 micro-seasons per year.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "global-garment-chains",
        question: "Which trio of global container ports illustrates Stage 4 (Global Shipping & Logistics) in the fast-fashion supply chain?",
        options: [
          "Port of Shanghai, Port of Singapore and Rotterdam",
          "Aral Sea Port, Kantamanto Beach and Dhaka River",
          "Atacama Dry Port, Madrid Hub and Stockholm Quay",
          "Buriganga Wharf, Semakau Landfill and Iquique Dunes",
        ],
        answerIndex: 0,
        explanation:
          "Mega-ports such as the Port of Shanghai, the Port of Singapore and Rotterdam handle standardised steel containers (TEUs) that move garments cheaply between Asian factory belts and European or global malls. Students sometimes confuse shipping logistics hubs with inland case-study waste sites like Atacama or Kantamanto.",
        hints: [
          "Look for three real-world maritime container mega-ports spanning East Asia, Southeast Asia and Europe.",
          "Eliminate inland waste dumps, deserts and rivers.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "fast-fashion-impacts",
        question: "Approximately how much freshwater is consumed to produce ONE pair of conventional cotton jeans?",
        options: [
          "Roughly 500 to 900 litres",
          "Roughly 2,700 litres",
          "Roughly 39,000 litres",
          "Roughly 7,500 to 10,000 litres",
        ],
        answerIndex: 3,
        explanation:
          "Heavy denim cotton farming and wet indigo dyeing mean one pair of jeans requires roughly 7,500–10,000 litres of freshwater — roughly three to four times a single cotton T-shirt (~2,700 L). A classic exam mix-up is quoting the T-shirt figure (2,700 L) when asked specifically about jeans.",
        hints: [
          "Denim uses far heavier cotton fabric and extra wet dyeing compared with a lightweight T-shirt.",
          "2,700 L is the T-shirt figure — jeans use roughly three times as much!",
        ],
      },
      {
        id: "fast-fashion-interconnections-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "fast-fashion-impacts",
        question: "Which two Central Asian countries share the shrinking basin of the Aral Sea?",
        options: [
          "Bangladesh and Vietnam",
          "Uzbekistan and Kazakhstan",
          "Chile and Ghana",
          "India and Cambodia",
        ],
        answerIndex: 1,
        explanation:
          "The Aral Sea lies on the border between Uzbekistan and Kazakhstan in arid Central Asia, where cotton irrigation diverted the Amu Darya and Syr Darya rivers. Students occasionally confuse the Aral Sea basin with South/Southeast Asian stitching hubs (Bangladesh, Vietnam) or waste case studies (Chile, Ghana).",
        hints: [
          "Locate the arid inland Central Asian basin where Soviet cotton irrigation occurred.",
          "Both country names end in '-stan'.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "global-garment-chains",
        question: "A $15 cotton T-shirt bought in a Singapore mall has often travelled over 25,000 km across four countries. Which pair of globalisation drivers makes that long-distance journey profitable for TNCs?",
        options: [
          "Low-wage offshore stitching clusters paired with standardised container shipping",
          "High HIC factory wage mandates paired with express individual air-mail delivery",
          "Local mall cotton farming paired with domestic European coal power stations",
          "Strict global living-wage treaties paired with banning all international trade",
        ],
        answerIndex: 0,
        explanation:
          "Outsourcing labour-intensive stitching to low-wage NEE/LIC clusters (where workers earn ~1%–3% of retail price) combined with standardised steel containers (cutting ocean freight to cents per garment) outweighs the cost of shipping 25,000 km. Assuming long distance always makes foreign production costlier ignores containerisation's economics.",
        hints: [
          "Recall the two main engines of globalisation highlighted in the supply-chain discovery section.",
          "How can shipping a shirt 25,000 km cost less than sewing it near the shopping mall?",
        ],
      },
      {
        id: "fast-fashion-interconnections-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "global-garment-chains",
        question: "On a typical $20 fast-fashion T-shirt, raw cotton and fabric account for roughly 15%–20% of the shop price. Approximately how many dollars does this fabric share represent?",
        options: [
          "About $0.40 to $0.60",
          "About $10.00 to $12.00",
          "About $3.00 to $4.00",
          "About $7.50 to $9.00",
        ],
        answerIndex: 2,
        explanation:
          "15% of $20 = $3.00 and 20% of $20 = $4.00, so raw cotton and fabric cost roughly $3–$4 on a $20 T-shirt. Students often confuse this with the worker's wage ($0.40–$0.60, or 2%–3%) or brand retail overhead and profit ($10–$12, or 50%–60%).",
        hints: [
          "Compute 15% of $20 and 20% of $20 (remember 10% of $20 is $2).",
          "Keep fabric (15%–20%) separate from retail/profit (50%–60%) and worker pay (2%–3%).",
        ],
      },
      {
        id: "fast-fashion-interconnections-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fast-fashion-impacts",
        question: "Producing one conventional cotton T-shirt consumes roughly 2,700 litres of freshwater. Roughly how long does that volume equal in drinking water for one person (at ~3 L/day)?",
        options: [
          "About 3 months of drinking water",
          "About 2.5 years of drinking water",
          "About 10 years of drinking water",
          "About 3 weeks of drinking water",
        ],
        answerIndex: 1,
        explanation:
          "At ~3 litres/day, 2,700 litres supplies {{2700 / 3}} = 900 days of drinking water — roughly 2.5 years (since 2.5 × 365 ≈ 912 days). Guessing a few weeks or months severely underestimates the hidden 'virtual water' embedded in a single cotton shirt.",
        hints: [
          "Divide 2,700 litres by 3 litres per day to find the number of days (900 days).",
          "Convert 900 days into years (365 days ≈ 1 year).",
        ],
      },
      {
        id: "fast-fashion-interconnections-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fast-fashion-impacts",
        question: "When the Rana Plaza garment complex collapsed in Dhaka on 24 April 2013, 1,134 workers lost their lives. Roughly how many additional workers were injured?",
        options: [
          "Fewer than 150 workers",
          "Roughly 500 workers",
          "Roughly 1,000 workers",
          "Over 2,500 workers",
        ],
        answerIndex: 3,
        explanation:
          "The 2013 Rana Plaza collapse killed 1,134 workers and injured over 2,500, leaving many permanently unable to work. Remembering only the death toll (1,134) without the >2,500 injured understates the full human trauma of the disaster in PEEL case-study answers.",
        hints: [
          "More than twice as many workers survived with injuries as were killed.",
          "Recall the paired Rana Plaza statistic: 1,134 deaths and over ____ injured.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fast-fashion-impacts",
        question: "Why did the collapse of the eight-storey Rana Plaza building provoke global outrage specifically against factory management and weak oversight?",
        options: [
          "A surprise magnitude-9 earthquake struck Dhaka without any prior warning",
          "Workers had refused free safety training offered by European fashion CEOs",
          "Owners ordered stitchers back inside an illegally extended building despite visible cracks",
          "Monsoon floodwaters washed away the entire industrial district overnight",
        ],
        answerIndex: 2,
        explanation:
          "Visible structural cracks had been reported in the illegally extended eight-storey building the day before, yet owners threatened wage loss and ordered workers back inside to meet tight brand deadlines. Blaming a natural hazard ignores that Rana Plaza was a preventable human-made safety failure.",
        hints: [
          "Think about what happened the DAY BEFORE the building fell on 24 April 2013.",
          "Was Rana Plaza caused by an earthquake/flood, or by ignored human safety warnings?",
        ],
      },
      {
        id: "fast-fashion-interconnections-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fast-fashion-impacts",
        question: "Approximately how many tonnes of unsold or discarded fast-fashion clothing are dumped EVERY YEAR in Chile's Atacama Desert?",
        options: [
          "Around 39,000 tonnes per year",
          "Around 2,700 tonnes per year",
          "Around 1,134 tonnes per year",
          "Around 390 tonnes per year",
        ],
        answerIndex: 0,
        explanation:
          "Roughly 39,000 tonnes of unsold and discarded fast-fashion garments arrive annually via Iquique port and pile up in Chile's arid Atacama Desert. A common recall trap is swapping in other topic statistics such as 2,700 (T-shirt litres) or 1,134 (Rana Plaza deaths).",
        hints: [
          "Eliminate numbers belonging to T-shirt virtual water (2,700) and Rana Plaza fatalities (1,134).",
          "It is tens of thousands of tonnes — just under 40,000 tonnes annually.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fast-fashion-impacts",
        question: "Roughly how many second-hand garments arrive EVERY WEEK from HICs at Kantamanto Market in Accra, Ghana?",
        options: [
          "About 150,000 garments per week",
          "About 15 million garments per week",
          "About 1.5 million garments per week",
          "About 4 million garments per week",
        ],
        answerIndex: 1,
        explanation:
          "Kantamanto Market in Accra receives roughly 15 million second-hand garments every single week from HICs — a scale so vast that ~40% cannot be resold and clog local drains and beaches. Students often confuse this figure with Bangladesh's >4 million garment workforce.",
        hints: [
          "This hub is one of the largest second-hand textile markets on Earth, receiving millions of items weekly.",
          "Do not mix up Kantamanto's weekly garment inflow with Bangladesh's 4 million workers.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fast-fashion-impacts",
        question: "Roughly how long can discarded synthetic garments made from oil-based polyester or nylon take to break down in open landfills such as the Atacama Desert?",
        options: [
          "Roughly 6 to 12 months",
          "Roughly 3 to 5 years",
          "Roughly 15 to 25 years",
          "Over 200 years (centuries)",
        ],
        answerIndex: 3,
        explanation:
          "Because polyester, nylon and acrylic are petroleum-derived plastics rather than natural plant fibres, discarded synthetic garments persist in landfills for over 200 years (centuries), leaking dyes and microplastics. Assuming all cloth rots like cotton or food scraps is a frequent misconception.",
        hints: [
          "Remember that polyester is chemically a plastic similar to plastic bottles.",
          "How many centuries does plastic waste persist in an arid landfill?",
        ],
      },
      {
        id: "fast-fashion-interconnections-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainable-slow-fashion",
        question: "What is a 'capsule wardrobe' in the slow-fashion movement?",
        options: [
          "A small, coordinated collection of timeless, durable clothes worn repeatedly for years",
          "A vacuum-sealed plastic bag used by TNCs to air-freight 52 weekly micro-seasons",
          "A promotional fast-fashion range containing 20% recycled polyester and secret factories",
          "A charity shipping container exporting unwanted synthetic clothing to West Africa",
        ],
        answerIndex: 0,
        explanation:
          "A capsule wardrobe replaces impulse micro-season buying with a streamlined set of durable, versatile staples worn dozens or hundreds of times, slashing waste and cost per wear. Students sometimes confuse a personal slow-fashion 'capsule wardrobe' with a brand's marketing 'eco-capsule' used for greenwashing.",
        hints: [
          "Think of slow-fashion minimalism: fewer, mix-and-match, long-lasting staples.",
          "Distinguish a consumer's durable wardrobe strategy from a brand's token 'Conscious Line'.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainable-slow-fashion",
        question: "How do Singapore circular-fashion platforms such as Refash and Cloop help lower the city-state's textile footprint?",
        options: [
          "By burning unsold shopping-mall garments faster to clear retail racks",
          "By importing extra weekly ultra-fast synthetic collections from overseas factories",
          "By keeping wearable garments circulating via thrifting and swaps away from Semakau Landfill",
          "By replacing every cotton school uniform in Singapore with virgin polyester",
        ],
        answerIndex: 2,
        explanation:
          "Thrift retailers like Refash and clothing-swap/collection initiatives like Cloop extend garment lifespans locally in Singapore, avoiding new manufacturing impacts and diverting wearable textiles from incineration and Semakau Landfill. Thinking circular hubs simply export trash overseas misses their local reuse loop.",
        hints: [
          "Recall the Singapore real-world case study in the sustainable fashion section.",
          "Where does Singapore's incinerated solid waste end up if garments are not reused?",
        ],
      },
      {
        id: "fast-fashion-interconnections-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainable-slow-fashion",
        question: "Roughly how many global fashion brands signed the legally binding Bangladesh Accord on Fire and Building Safety following the 2013 Rana Plaza disaster?",
        options: [
          "Fewer than 15 global brands",
          "Exactly 52 global brands",
          "Around 80 global brands",
          "Over 200 global brands",
        ],
        answerIndex: 3,
        explanation:
          "Over 200 global brands signed the legally binding Bangladesh Accord, funding independent structural, fire and electrical inspections across thousands of factories. Students occasionally confuse this number with 52 (micro-seasons per year) or 80 (>80% of Bangladesh's export earnings).",
        hints: [
          "Watch out for number mix-ups: 52 is micro-seasons and 80% is Bangladesh's export share.",
          "Hundreds of major international clothing brands joined the binding Accord.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "year9-geo-skills",
        question: "A garment stitcher earns $0.75 in labour wages for sewing a cotton shirt that sells in an overseas mall for $30. What percentage of the shop price does the worker receive?",
        options: [
          "0.25%",
          "2.5%",
          "25%",
          "4.0%",
        ],
        answerIndex: 1,
        explanation:
          "Worker share = {{0.75 / 30 * 100}} = 2.5% of the retail price — right inside the typical 1%–3% fast-fashion range. Common numeracy traps include misplacing a decimal point (0.25% or 25%) or dividing 30 by 0.75 (= 40) and mistaking it for 4.0%.",
        hints: [
          "Set up the fraction (Worker Wage ÷ Retail Price) × 100 = (0.75 ÷ 30) × 100.",
          "Simplify: 75 ÷ 30 = 2.5!",
        ],
      },
      {
        id: "fast-fashion-interconnections-m4-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "year9-geo-skills",
        question: "If one pair of denim jeans embeds 8,100 litres of virtual water (within the typical 7,500–10,000 L range) and one cotton T-shirt embeds 2,700 litres, how many cotton T-shirts match the water footprint of 2 pairs of jeans?",
        options: [
          "2 cotton T-shirts",
          "3 cotton T-shirts",
          "4 cotton T-shirts",
          "6 cotton T-shirts",
        ],
        answerIndex: 3,
        explanation:
          "One pair of jeans uses {{8100 / 2700}} = 3 T-shirts' worth of freshwater, so 2 pairs of jeans (16,200 L) equal 2 × 3 = 6 cotton T-shirts. The classic trap is stopping at 3 T-shirts (matching only ONE pair of jeans instead of TWO).",
        hints: [
          "First find how many T-shirts equal ONE pair of jeans: 8,100 ÷ 2,700.",
          "Multiply that result by 2 for TWO pairs of jeans.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "global-garment-chains",
        question: "How did the shift to 52 micro-seasons and ultra-fast online drops directly worsen working conditions inside supplier factories in Bangladesh and Cambodia?",
        options: [
          "Tight turnaround deadlines and razor-thin order prices drove 12–14 hour shifts and safety neglect",
          "Weekly online drops forced TNCs to build luxury air-conditioned dormitories for every worker",
          "Shorter fashion cycles eliminated all overtime because machines replaced every human seamstress",
          "Micro-seasons doubled factory profit margins so owners voluntarily halved daily shift lengths",
        ],
        answerIndex: 0,
        explanation:
          "Dropping new styles every week compresses delivery lead times while footloose TNCs demand low prices, pressuring factory owners to enforce exhausting 12–14 hour shifts, poverty wages and cut corners on structural safety. Assuming higher retail sales automatically raise worker pay ignores the structural buyer-power squeeze.",
        hints: [
          "Connect rapid weekly store drops to the pressure placed on distant stitching factories.",
          "Think about shift length (12–14 hours) and building maintenance when deadlines tighten.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "fast-fashion-impacts",
        question: "Beyond shrinking the Aral Sea's surface area by ~90%, how did cutting off the Amu Darya and Syr Darya rivers transform the water remaining in the lake?",
        options: [
          "The remaining lake water became pure freshwater suitable for drinking without treatment",
          "Rapid evaporation tripled water salinity, killing native fish and collapsing fishing ports",
          "Lower water levels cooled the desert basin enough to create permanent coastal glaciers",
          "Fresh river sediment filled the lakebed with fertile rainforest soil within five years",
        ],
        answerIndex: 1,
        explanation:
          "Without steady freshwater inflows to balance desert evaporation, dissolved salts concentrated until salinity roughly tripled, wiping out native fish stocks and stranding fishing trawlers up to 100 km inland. Students sometimes think a shrinking lake merely gets smaller without noticing the lethal spike in salinity.",
        hints: [
          "What happens to salt concentration when water evaporates from a closed lake receiving almost no river water?",
          "Connect rising salt levels to the fate of the Aral Sea's once-thriving fishing ports.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "year9-geo-skills",
        question: "A geographer shades countries from pale blue (low) to dark navy (extreme) to show 'Percentage of Freshwater Withdrawn for Agriculture'. Which map type is used, and why does it suit this variable?",
        options: [
          "A proportional symbol map, because shaded national polygons hide total rainfall volumes",
          "A contour relief map, because dark navy shading measures elevation above sea level",
          "A choropleth map, because graduated area shading cleanly displays regional percentage rates",
          "A scatter graph, because shading countries plots two continuous variables on perpendicular axes",
        ],
        answerIndex: 2,
        explanation:
          "Graduated colour shading across whole regions is a choropleth map, which works best for rates, densities or percentages (such as % water stress or footprint per capita) rather than raw totals. A frequent exam confusion is mixing up choropleth maps (area rates) with proportional symbol maps (scaled circles for totals).",
        hints: [
          "Notice two key clues: graduated colour shading across whole countries + a PERCENTAGE rate.",
          "Which thematic map shades whole regions from light to dark for rates or densities?",
        ],
      },
    ],
  },
  {
    id: "fast-fashion-interconnections-m5",
    title: "MCQ Paper 5 — Circular Fashion, Ethical Trade & Geo-Numeracy",
    questions: [
      {
        id: "fast-fashion-interconnections-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sustainable-slow-fashion",
        question: "Under Fairtrade Cotton certification, what is the specific purpose of the 'Fairtrade Premium' paid on top of the guaranteed crop price?",
        options: [
          "To reimburse HIC retail brands for their mall store rent and marketing campaigns",
          "To fund community-chosen projects such as local schools, health clinics and clean water",
          "To subsidise air-freight shipping of fast-fashion micro-seasons to European capitals",
          "To purchase synthetic chemical fertilisers and pesticides for desert cotton estates",
        ],
        answerIndex: 1,
        explanation:
          "The Fairtrade Premium is an extra sum paid on top of the Fairtrade Minimum Price and invested democratically by farming cooperatives into schools, clinics or clean water. Students sometimes confuse it with a corporate marketing budget or with the Minimum Price itself, which shields individual incomes from market crashes.",
        hints: [
          "Fairtrade has two separate financial tools: a Minimum Price and a community Premium.",
          "Think about shared local infrastructure like schools, clinics and clean water.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sustainable-slow-fashion",
        question: "Which slow-fashion choice lets a student wear a formal suit or gown for a single graduation evening without triggering new cotton farming or dyeing?",
        options: [
          "Ordering three ultra-fast polyester outfits online and discarding two",
          "Buying a brand-new conventional cotton tuxedo worn once before landfill",
          "Purchasing a cheap blended outfit from a weekly micro-season flash sale",
          "Renting an existing formal garment so it stays in circulation across many users",
        ],
        answerIndex: 3,
        explanation:
          "Renting formal outfits shares one durable garment across dozens of wearers, extending its active life with zero new fibre farming, dyeing or manufacturing emissions. Buying a brand-new outfit for a single night creates huge cost per wear and unnecessary textile waste.",
        hints: [
          "Think about clothes you only ever need for ONE special occasion.",
          "Which circular model lets many different people reuse the same high-quality outfit?",
        ],
      },
      {
        id: "fast-fashion-interconnections-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "year9-geo-skills",
        question: "Which basic geographical summary statistic is found by subtracting the Minimum value from the Maximum value to show the spread of a dataset?",
        options: [
          "The range of the dataset",
          "The arithmetic mean of the dataset",
          "The median middle value of the dataset",
          "The relative percentage increase",
        ],
        answerIndex: 0,
        explanation:
          "Range = Maximum − Minimum, measuring the total spread between the highest and lowest observations. Students often confuse the range (spread) with averages such as the arithmetic mean (sum ÷ count) or median (sorted middle value).",
        hints: [
          "Mean and median measure central tendency ('typical' value); which statistic measures SPREAD?",
          "Recall the formula: Maximum value − Minimum value.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "global-garment-chains",
        question: "In the supply chain of a synthetic polyester windbreaker, which stage relies directly on petrochemical plants refining crude oil?",
        options: [
          "Stage 1: Design, trend forecasting and brand headquarters in HICs",
          "Stage 4: Standardised steel container transfers at maritime mega-ports",
          "Stage 2: Raw fibre manufacturing to create synthetic plastic polymers",
          "Stage 5: Digital e-commerce retail inside wealthy urban shopping centres",
        ],
        answerIndex: 2,
        explanation:
          "At Stage 2 (Raw Fibre Farming / Oil), natural cotton comes from sunny agricultural regions whereas synthetic fibres like polyester, nylon and acrylic come from petrochemical plants refining crude oil. A frequent misconception is forgetting that synthetic cloth begins at oil refineries rather than farms.",
        hints: [
          "Unlike cotton, polyester does not grow on a farm — what raw resource is it made from?",
          "Look at Stage 2 of the spatial division of labour table.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainable-slow-fashion",
        question: "A cheap fast-fashion jacket costs $20 and lasts 5 wears ($4.00/wear). A durable slow-fashion jacket costs $120. At least how many times must the $120 jacket be worn to achieve a LOWER cost per wear than the cheap jacket?",
        options: [
          "More than 6 wears",
          "More than 12 wears",
          "More than 20 wears",
          "More than 30 wears",
        ],
        answerIndex: 3,
        explanation:
          "At 30 wears, the $120 jacket costs {{120 / 30}} = $4.00 per wear — matching the cheap jacket ($20 ÷ 5 = $4.00/wear). Therefore wearing it more than 30 times makes it strictly cheaper per wear! A common trap is dividing $120 by $20 to get 6 wears without factoring in the 5 wears per cheap jacket (6 × 5 = 30).",
        hints: [
          "First find how many wears give the EXACT same $4.00/wear on a $120 jacket: solve 120 ÷ wears = 4.",
          "Do not stop at $120 ÷ $20 = 6 — each $20 jacket is worn 5 times!",
        ],
      },
      {
        id: "fast-fashion-interconnections-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainable-slow-fashion",
        question: "A cotton hoodie has a production footprint of 18 kg CO₂e. If a student wears it 90 times instead of 15 times, what is its NEW carbon footprint per wear?",
        options: [
          "1.2 kg CO₂e per wear",
          "0.2 kg CO₂e per wear",
          "1.0 kg CO₂e per wear",
          "5.0 kg CO₂e per wear",
        ],
        answerIndex: 1,
        explanation:
          "Footprint per wear = Total CO₂e ÷ Number of wears = {{18 / 90}} = 0.2 kg CO₂e per wear. Common traps include computing the old footprint at 15 wears (18 ÷ 15 = 1.2 kg), finding the reduction (1.2 − 0.2 = 1.0 kg), or inverting the fraction (90 ÷ 18 = 5.0 kg).",
        hints: [
          "Use Footprint per wear = Total CO₂e ÷ New number of wears.",
          "Divide 18 kg by 90 wears — watch that you do not divide 90 by 18!",
        ],
      },
      {
        id: "fast-fashion-interconnections-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainable-slow-fashion",
        question: "A closed-loop Tencel mill starts with 10,000 litres of processing water and recycles 99% of it internally. How many litres of fresh make-up water are needed for the next batch?",
        options: [
          "9,900 litres",
          "1,000 litres",
          "100 litres",
          "10 litres",
        ],
        answerIndex: 2,
        explanation:
          "If 99% of the water is recycled, only 100% − 99% = 1% needs replacing: 1% of 10,000 L = 0.01 × 10,000 = 100 litres. A classic trap is giving 9,900 L (the recycled share instead of the remaining 1%) or slipping a decimal place to 1,000 L (10%) or 10 L (0.1%).",
        hints: [
          "If 99% is recycled, what percentage is lost and must be topped up? (1%.)",
          "Calculate 1% of 10,000 litres by dividing by 100.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fast-fashion-impacts",
        question: "When dye factories discharge untreated wastewater containing chromium and lead into a river belt, what is the direct ecological and human consequence downstream?",
        options: [
          "Heavy metals kill aquatic ecosystems and contaminate local drinking water supplies",
          "Heavy metals act as organic nutrients that boost river fish stocks and farm yields",
          "Chromium evaporates harmlessly into clean rainfall before reaching downstream towns",
          "Untreated dye water neutralises plastic microfibres and restores clear blue streams",
        ],
        answerIndex: 0,
        explanation:
          "Heavy metals such as chromium and lead alongside toxic azo dyes poison aquatic organisms, turn rivers like Dhaka's Buriganga dark black or violet, and contaminate groundwater and drinking supplies for riverside communities. Treating textile dye effluent as merely cosmetic colouring misses its severe chemical toxicity.",
        hints: [
          "Think about the Buriganga River case study in Dhaka, Bangladesh.",
          "Chromium and lead are toxic heavy metals — how do they affect river life and local drinking water?",
        ],
      },
      {
        id: "fast-fashion-interconnections-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fast-fashion-impacts",
        question: "At Chile's Atacama Desert textile dump rate of roughly 39,000 tonnes per year, approximately how many tonnes of discarded fast-fashion clothing accumulate over 5 years?",
        options: [
          "7,800 tonnes",
          "156,000 tonnes",
          "390,000 tonnes",
          "195,000 tonnes",
        ],
        answerIndex: 3,
        explanation:
          "5 years × 39,000 tonnes/year = 195,000 tonnes of textile waste (easily checked via 5 × 40,000 − 5 × 1,000 = 200,000 − 5,000 = 195,000). Common errors include dividing instead of multiplying (7,800 t), multiplying by 4 years (156,000 t), or multiplying by 10 years (390,000 t).",
        hints: [
          "Multiply the annual rate (39,000 tonnes) by 5 years.",
          "Mental shortcut: compute (5 × 40,000) minus (5 × 1,000).",
        ],
      },
      {
        id: "fast-fashion-interconnections-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "year9-geo-skills",
        question: "Annual irrigated cotton output in a Central Asian basin fell from 250,000 tonnes in 2015 to 150,000 tonnes in 2025 as water shortages worsened. What was the percentage decrease?",
        options: [
          "66.7% decrease",
          "60% decrease",
          "40% decrease",
          "100% decrease",
        ],
        answerIndex: 2,
        explanation:
          "Decrease = 250,000 − 150,000 = 100,000 tonnes. Divide by the ORIGINAL 2015 value (250,000): {{100000 / 250000 * 100}} = 40% decrease. Classic exam traps are dividing by the new value 150,000 (giving 66.7%) or reporting the remaining share 150,000 ÷ 250,000 = 60%.",
        hints: [
          "Subtract 150,000 from 250,000 to find the drop (100,000 tonnes).",
          "Divide 100,000 by the ORIGINAL value (250,000), never by 150,000!",
        ],
      },
      {
        id: "fast-fashion-interconnections-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "year9-geo-skills",
        question: "A Singapore clothing swap hub recorded monthly garments exchanged across five months: 320, 410, 380, 490, 400. What is the arithmetic MEAN number of garments swapped per month?",
        options: [
          "400 garments",
          "380 garments",
          "170 garments",
          "500 garments",
        ],
        answerIndex: 0,
        explanation:
          "Sum = 320 + 410 + 380 + 490 + 400 = 2,000 garments. Divide by 5 months: {{2000 / 5}} = 400 garments/month. Common traps are taking the middle unsorted number (380), computing the range (490 − 320 = 170), or dividing the sum by 4 instead of 5 (500).",
        hints: [
          "Add all five monthly totals together carefully (notice 320 + 380 = 700 and 410 + 490 = 900!).",
          "Divide the total sum (2,000) by 5 months.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "year9-geo-skills",
        question: "Safety engineers recorded the number of electrical hazards fixed across five garment factories: 45, 62, 38, 91, 54. What is the RANGE of hazards fixed?",
        options: [
          "58 hazards",
          "53 hazards",
          "54 hazards",
          "129 hazards",
        ],
        answerIndex: 1,
        explanation:
          "Range = Maximum − Minimum = 91 − 38 = 53 hazards. Students frequently lose easy marks by computing the arithmetic mean (290 ÷ 5 = 58), finding the median (54), or accidentally adding Maximum + Minimum (91 + 38 = 129).",
        hints: [
          "Scan the five values for the single highest number (91) and single lowest number (38).",
          "Subtract Minimum from Maximum: 91 − 38.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "year9-geo-skills",
        question: "A fashion retailer raises the share of certified organic cotton across its clothing range from 5% in 2021 to 9% in 2025. What is the RELATIVE percentage increase?",
        options: [
          "+4% relative increase",
          "+44.4% relative increase",
          "+80% relative increase",
          "+180% relative increase",
        ],
        answerIndex: 2,
        explanation:
          "The percentage-point rise is 9 − 5 = 4 points. Divide by the original 2021 rate (5): {{4 / 5 * 100}} = +80% relative increase! Common pitfalls are stopping at 4 percentage points (+4%), dividing by the new rate 9 (+44.4%), or computing 9 ÷ 5 × 100 (+180%) without subtracting the original 5.",
        hints: [
          "Do not stop at 9 − 5 = 4 — that is only the percentage-point difference.",
          "Apply ((New − Old) ÷ Old) × 100 = (4 ÷ 5) × 100.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainable-slow-fashion",
        question: "Why does washing synthetic sportswear less frequently and air-drying it on a line instead of tumble-drying cut its life-cycle impact in TWO separate ways?",
        options: [
          "It turns polyester fibres back into biodegradable cotton and raises factory wages",
          "It eliminates cotton irrigation in Central Asia and doubles weekly mall deliveries",
          "It dissolves plastic fibres into clean water while warming household laundry rooms",
          "It lowers household electricity carbon emissions and reduces plastic microfibre shedding",
        ],
        answerIndex: 3,
        explanation:
          "Skipping hot wash cycles and energy-hungry tumble-dryers cuts household electricity CO₂ emissions, while reducing laundry frequency lowers mechanical abrasion that breaks microscopic plastic fibres off polyester and nylon fabrics. Thinking laundry habits only affect electricity overlooks microfibre release.",
        hints: [
          "Identify one energy/carbon benefit (tumble-dryer electricity) and one water-pollution benefit (synthetic fibres).",
          "Remember what tumbles off polyester and nylon sportswear every wash cycle.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sustainable-slow-fashion",
        question: "How do legally binding industry laws (such as the Bangladesh Accord and European EPR rules) solve the 'collective action problem' in global fashion?",
        options: [
          "They allow polluting brands to opt out while rewarding secret supply chains",
          "They require every brand to meet the same rules so ethical brands are not undercut by polluters",
          "They ban consumers from repairing clothes so factories can boost seasonal output",
          "They shift all factory repair costs onto low-paid garment stitchers in LICs",
        ],
        answerIndex: 1,
        explanation:
          "Without binding rules, an ethical brand paying for safe factories and wastewater cleanup gets undercut by cheaper polluting rivals — the collective action problem. Mandatory accords and EPR laws enforce the same floor across all TNCs simultaneously. Confusing regulation with voluntary opt-in pledges misses why law levels the playing field.",
        hints: [
          "Why might a single brand hesitate to raise factory safety spending if its competitors refuse to do the same?",
          "How do universal binding rules stop unethical polluters from undercutting ethical brands?",
        ],
      },
      {
        id: "fast-fashion-interconnections-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "global-garment-chains",
        question: "On a $50 jacket, HIC brand overhead/profit takes 56% ($28), fabric takes 18% ($9), factory overhead/shipping/taxes take 24% ($12), and stitcher wages take 2% ($1). If the TNC reduces its retail share by just 2 percentage points to pay stitchers 4% instead, what happens?",
        options: [
          "Stitcher wages double from $1.00 to $2.00 per jacket while the $50 shop price stays unchanged",
          "The shop price must jump from $50 to $100 so the retail store can avoid bankruptcy",
          "Stitcher wages rise by just $0.02 per jacket while fabric costs fall to zero dollars",
          "Brand retail revenue disappears completely because 2 percentage points wipes out all profit",
        ],
        answerIndex: 0,
        explanation:
          "Shifting just 2 percentage points ($1.00) from the brand's 56% share ($28 → $27) into stitcher wages raises worker pay from 2% ($1.00) to 4% ($2.00) — a 100% pay rise with zero change to the $50 shop tag! Many students mistakenly think doubling garment worker wages would double the retail price.",
        hints: [
          "Calculate 4% of $50 and compare it with 2% of $50.",
          "Check the sum of shares after shifting 2% from retail (54% + 18% + 24% + 4% = 100%).",
        ],
      },
      {
        id: "fast-fashion-interconnections-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "fast-fashion-impacts",
        question: "Why do geographers warn that dropping unwanted fast-fashion clothes into HIC charity bins fails to solve global textile waste?",
        options: [
          "Charity shops refuse to accept any cotton or wool garments made in Europe",
          "Oversupply exports millions of flimsy items overseas where ~40% end up dumped in places like Ghana",
          "Charity bins incinerate 100% of donated clothing immediately on the street corner",
          "Donating clothes forces cotton farmers in Uzbekistan to irrigate twice as much desert",
        ],
        answerIndex: 1,
        explanation:
          "Because HIC shoppers discard far more cheap, flimsy garments than local thrift shops can sell, excess bales are exported to hubs like Kantamanto Market in Accra, Ghana (~15 million items/week), where ~40% are unusable waste clogging beaches and drains. Believing charity donation erases overproduction is a major misconception.",
        hints: [
          "Recall the 'Never Write ❌' misconception about charity bins in the guide.",
          "Trace what happens to donated clothes once local HIC charity shops are already overflowing.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "year9-geo-skills",
        question: "A line graph shows a nation's garment exports: 2010 = $12 bn, 2018 = $30 bn, 2020 = $21 bn, 2024 = $36 bn. Which sentence BEST earns full marks for the 'E' (Evidence) component of TEA?",
        options: [
          "Exports generally went up over the years except for one dip in the middle",
          "Exports rose from 12 to 36, which is a 66.7% increase overall",
          "Exports rose from $12 billion in 2010 to $36 billion in 2024, an increase of $24 billion (+200%)",
          "The year 2020 stands out as an anomaly dropping down to $21 billion",
        ],
        answerIndex: 2,
        explanation:
          "Strong 'E' (Evidence) quotes exact values with units from BOTH axes ($12 billion in 2010 to $36 billion in 2024) and accurately calculates change: {{(36 - 12) / 12 * 100}} = +200%. Common mistakes are writing vague trends with no numbers, omitting units (years/$ billion), or dividing 24 by the NEW value 36 to get +66.7%!",
        hints: [
          "Check every candidate for exact values, BOTH axis units (years + US$ billion) and accurate % change.",
          "Calculate ((36 − 12) ÷ 12) × 100 carefully — never divide by 36!",
        ],
      },
      {
        id: "fast-fashion-interconnections-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "year9-geo-skills",
        question: "Seven households record annual clothing waste (kg/year): 6, 8, 9, 10, 11, 12, 84. Which average is MORE representative of a typical household here, and why?",
        options: [
          "The median (10 kg), because the extreme 84 kg outlier pulls the mean up to 20 kg",
          "The mean (20 kg), because it is twice as high as the median and includes every value",
          "The range (78 kg), because subtracting minimum from maximum gives the middle household",
          "The median (11 kg), because ignoring the lowest household always fixes outliers",
        ],
        answerIndex: 0,
        explanation:
          "Six of the seven households produce 6–12 kg/year, so the sorted middle value — median = 10 kg — accurately reflects typical waste, whereas the 84 kg anomaly inflates the arithmetic mean (140 ÷ 7 = 20 kg) above six out of seven households! Assuming the mean is always superior to the median is a classic exam mistake.",
        hints: [
          "Compute both the mean (sum ÷ 7) and the sorted middle value (4th of 7).",
          "Compare the mean (20 kg) against the first six households (6–12 kg).",
        ],
      },
      {
        id: "fast-fashion-interconnections-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sustainable-slow-fashion",
        question: "Why is banning the destruction of unsold clothing stock — alongside Extended Producer Responsibility (EPR) — more effective than voluntary brand sustainability pledges?",
        options: [
          "It lets brands secretly burn overproduced inventory whenever seasonal sales drop",
          "It removes all safety rules from Bangladeshi stitching factories to save electricity",
          "It forces HIC shoppers to pay higher taxes every time they mend a torn shirt",
          "It closes the legal waste loophole and makes brands pay financially for excess unrecyclable stock",
        ],
        answerIndex: 3,
        explanation:
          "Banning the destruction of unsold garments removes the quick disposal loophole used to protect luxury or fast-fashion scarcity, while EPR charges brands per-item fees that fund collection, repair and recycling. Relying on voluntary pledges fails because brands can quietly abandon them when profits tighten.",
        hints: [
          "Think about what brands used to do with millions of unsold garments to protect brand pricing.",
          "Combine a legal ban on destroying stock with EPR's 'polluter pays' financial fees.",
        ],
      },
    ],
  },
  {
    id: "fast-fashion-interconnections-m6",
    title: "MCQ Paper 6 — Synoptic Synthesis, TEA Graphs & Exam Trap Mastery",
    questions: [
      {
        id: "fast-fashion-interconnections-m6-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "global-garment-chains",
        question: "Which pairing accurately matches a fast-fashion supply-chain stage with its typical location AND key locational advantage?",
        options: [
          "Raw cotton farming in Sweden — cold polar climate and high retail wages",
          "Bulk garment stitching in Spain — weak labour laws and lowest global pay",
          "Mega-port shipping in Uzbekistan — deep ocean access along the Strait of Malacca",
          "Design, branding and HQ in HICs like Spain or UK — skilled graduates and media hubs",
        ],
        answerIndex: 3,
        explanation:
          "HICs such as Spain, Sweden, the UK and USA host design, branding and HQ because of skilled fashion graduates, media hubs and affluent retail markets. Students sometimes scramble stages and places — for example, forgetting Uzbekistan is landlocked arid cotton farmland rather than a container seaport.",
        hints: [
          "Check BOTH the geographic location and the economic/physical reason in each pair.",
          "Remember Uzbekistan is landlocked in Central Asia, while Spain/UK/Sweden are HIC design hubs.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m6-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fast-fashion-impacts",
        question: "The global fashion industry generates roughly 8%–10% of all carbon emissions. How does this share compare with international transport according to UN estimates?",
        options: [
          "It is less than half of international maritime shipping emissions alone",
          "It exceeds international aviation and maritime shipping emissions combined",
          "It equals zero carbon emissions whenever clothes are made from cotton",
          "It is roughly identical to global air freight from Singapore alone",
        ],
        answerIndex: 1,
        explanation:
          "At ~8%–10% of global carbon emissions, the fashion industry emits more greenhouse gases than international flights and maritime shipping combined — driven by fossil-fuel polyester manufacturing, coal-powered textile mills, dyeing heat and global distribution. Many students wrongly assume only shipping causes fashion's carbon footprint.",
        hints: [
          "Recall the surprising UN transport benchmark cited alongside fashion's ~8%–10% carbon share.",
          "It is LARGER than both major forms of global cross-border transport added together!",
        ],
      },
      {
        id: "fast-fashion-interconnections-m6-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainable-slow-fashion",
        question: "A sportswear brand advertises its '100% Recycled Polyester Fleece' as 'zero ocean impact'. Which scientific fact exposes this claim as misleading?",
        options: [
          "Recycled polyester uses more Central Asian river irrigation than conventional cotton",
          "Recycled polyester rots rapidly into toxic heavy metals inside bedroom wardrobes",
          "Recycled polyester is still synthetic PET plastic that sheds marine microfibres when washed",
          "Recycled polyester cannot be transported inside standard steel shipping containers",
        ],
        answerIndex: 2,
        explanation:
          "Although rPET diverts plastic bottles from landfill and lowers virgin crude-oil extraction, chemically it remains synthetic plastic — meaning domestic washing still sheds plastic microfibres into rivers and marine food chains. Believing 'recycled' automatically equals 'zero impact' is a classic greenwashing trap.",
        hints: [
          "Look closely at the bold claim: 'zero OCEAN impact'.",
          "What happens to any synthetic polyester fleece inside a washing machine?",
        ],
      },
      {
        id: "fast-fashion-interconnections-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "year9-geo-skills",
        question: "A student writes: 'Global garment production dropped from 100 billion in 2016 to 80 billion in 2020, which is a 25% decrease.' What error did the student make?",
        options: [
          "They divided the 20 billion drop by the NEW value (80) instead of the ORIGINAL value (100)",
          "They forgot to add 100 billion and 80 billion before dividing by two",
          "They divided by the ORIGINAL value (100), which always overestimates decreases",
          "They should have calculated the range (20 billion) instead of a percentage",
        ],
        answerIndex: 0,
        explanation:
          "True percentage decrease = {{(100 - 80) / 100 * 100}} = 20%. Dividing the 20-billion drop by the NEW value (80) yields {{20 / 80 * 100}} = 25% — the #1 numeracy mistake flagged in Year 9 Geography exams!",
        hints: [
          "Check both fractions: 20 ÷ 100 versus 20 ÷ 80.",
          "Remember N-O-O: ALWAYS divide by the Old (starting) value!",
        ],
      },
      {
        id: "fast-fashion-interconnections-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "global-garment-chains",
        question: "Apart from lower wages, why do dense textile clusters in Bangladesh, Vietnam and Cambodia remain highly attractive to fast-fashion TNCs operating 52 micro-seasons?",
        options: [
          "Dense clusters eliminate all ocean shipping distance to London and New York",
          "Clusters guarantee every factory runs 100% on zero-emission closed-loop water",
          "Locating spinning, dyeing and stitching plants nearby speeds up rapid order turnaround",
          "Dense clusters legally exempt TNCs from paying store rent inside HIC shopping malls",
        ],
        answerIndex: 2,
        explanation:
          "Having yarn spinners, dye houses, trim suppliers and stitching plants clustered closely together slashes internal transport delays and lets TNCs turn trend sketches into finished containers rapidly across 52 micro-seasons. Focusing solely on hourly wage ignores how industrial clustering enables fast-fashion speed.",
        hints: [
          "Think about what a 'dense textile cluster' puts right next door to stitching factories.",
          "Why does rapid proximity between fabric dyeing and garment sewing matter for weekly trend drops?",
        ],
      },
      {
        id: "fast-fashion-interconnections-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fast-fashion-impacts",
        question: "Comparing conventional cotton against virgin polyester, which statement accurately pairs ONE environmental strength with ONE environmental weakness of conventional cotton?",
        options: [
          "Cotton uses zero agricultural water, yet sheds plastic microfibres in every wash",
          "Cotton is refined from crude oil, yet decomposes into soil within one week",
          "Cotton causes zero dye wastewater pollution, yet takes 200+ years to rot in desert dumps",
          "Cotton is a biodegradable natural fibre, yet demands massive irrigation water and often synthetic pesticides",
        ],
        answerIndex: 3,
        explanation:
          "Conventional cotton avoids fossil crude oil and plastic microfibre shedding because it is a biodegradable plant fibre, YET growing and dyeing it consumes ~2,700 L per T-shirt (driving disasters like the Aral Sea shrinkage) and typically uses heavy synthetic pesticides. Students often wrongly label one fibre 'all good' and the other 'all bad'.",
        hints: [
          "Compare natural plant fibre properties (biodegradable, no plastic microfibres) against cotton farming inputs.",
          "Watch out for options that swap cotton's traits with polyester's traits!",
        ],
      },
      {
        id: "fast-fashion-interconnections-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sustainable-slow-fashion",
        question: "How does the 'Fairtrade Minimum Price' help cotton farmers differently from the 'Fairtrade Premium'?",
        options: [
          "The Minimum Price shields individual farmer income from price crashes, while the Premium funds shared community facilities",
          "The Minimum Price pays for overseas shipping containers, while the Premium pays HIC store rents",
          "The Minimum Price bans organic farming methods, while the Premium funds synthetic fertiliser imports",
          "The Minimum Price sets the highest shop tag allowed, while the Premium subsidises ultra-fast micro-seasons",
        ],
        answerIndex: 0,
        explanation:
          "Fairtrade works via two distinct mechanisms: the Minimum Price sets an income safety floor protecting individual farmers when world cotton prices crash, while the separate Fairtrade Premium funds collective community priorities (schools, clinics, clean water). Merging them into a single concept loses precision in exam answers.",
        hints: [
          "Contrast individual household income stability versus democratic community-wide projects.",
          "Which one protects against global commodity price crashes, and which builds clinics or schools?",
        ],
      },
      {
        id: "fast-fashion-interconnections-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "year9-geo-skills",
        question: "A geographer needs TWO separate world maps: Map 1 for 'Average Textile Waste per Person (kg/capita)' and Map 2 for 'Total National Garment Export Earnings (US$ billions)'. Which map pairing is MOST appropriate?",
        options: [
          "Map 1: Proportional symbols · Map 2: Choropleth map",
          "Map 1: Choropleth map · Map 2: Proportional symbol map",
          "Map 1: Climate graph · Map 2: Choropleth map",
          "Map 1: Scatter graph · Map 2: Topographic contour map",
        ],
        answerIndex: 1,
        explanation:
          "Choropleth shading works best for per-capita rates or densities (kg per person), whereas proportional symbol circles display raw total magnitudes (US$ billions) without letting large land areas overshadow compact trade hubs like Bangladesh or Singapore. Reversing the two is a classic geo-skills exam trap.",
        hints: [
          "Match RATES/PER-CAPITA data to one thematic map type, and RAW TOTALS to the other.",
          "Remember: proportional symbols stop tiny Singapore or compact Bangladesh from disappearing!",
        ],
      },
      {
        id: "fast-fashion-interconnections-m6-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "global-garment-chains",
        question: "A steel shipping container delivers 10,000 T-shirts retailing at $20 each ($200,000 total sales). If ocean container freight costs $1,000 for the whole box while HIC brand retail and profit absorb 55% of sales, how many times larger is the brand/retail share than the ocean shipping cost?",
        options: [
          "110 times larger",
          "55 times larger",
          "200 times larger",
          "11 times larger",
        ],
        answerIndex: 0,
        explanation:
          "HIC brand/retail share = 55% of $200,000 = $110,000. Comparing against $1,000 total container freight gives {{110000 / 1000}} = 110 times larger — vividly illustrating why standardised containerisation cuts sea freight to pennies ($0.10/shirt)! Traps include dividing by $2,000 (55×), comparing total sales instead of the 55% share (200×), or dropping a zero (11×).",
        hints: [
          "First compute 55% of the $200,000 total retail value ($110,000).",
          "Divide that brand/retail amount by the $1,000 container shipping cost.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m6-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "fast-fashion-impacts",
        question: "Over a year, a shopper buys 10 conventional cotton T-shirts (2,700 L of virtual water each) and wears each shirt 9 times before discarding it. What is the average virtual water footprint PER WEAR across these shirts?",
        options: [
          "27,000 litres per wear",
          "3,000 litres per wear",
          "270 litres per wear",
          "300 litres per wear",
        ],
        answerIndex: 3,
        explanation:
          "Total water = 10 × 2,700 = 27,000 L across 10 × 9 = 90 total wears: {{27000 / 90}} = 300 L/wear (matching {{2700 / 9}} = 300 L/wear per shirt). Common traps are quoting total annual water (27,000 L), dividing total water by 9 instead of 90 wears (3,000 L), or dividing 2,700 by 10 shirts (270 L).",
        hints: [
          "Total wears across 10 shirts worn 9 times each = 90 wears.",
          "Divide total water (27,000 L) by total wears (90) — or simply divide 2,700 L by 9 wears!",
        ],
      },
      {
        id: "fast-fashion-interconnections-m6-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "fast-fashion-impacts",
        question: "Accra's Kantamanto Market receives roughly 15 million second-hand garments every week from HICs, and about 40% are too damaged or flimsy to resell. Roughly how many UNUSABLE waste garments arrive there each week?",
        options: [
          "9 million garments per week",
          "1.5 million garments per week",
          "6 million garments per week",
          "4 million garments per week",
        ],
        answerIndex: 2,
        explanation:
          "40% of 15 million = 0.40 × 15,000,000 = 6 million unusable garments arriving every single week! Students commonly fall for the complement trap of 9 million (the 60% that ARE resold or upcycled), 1.5 million (10%), or confuse 40% with 4 million.",
        hints: [
          "Find 10% of 15 million (= 1.5 million), then multiply by 4 for 40%.",
          "Make sure you calculate the 40% UNUSABLE share, not the 60% resold share (9 million)!",
        ],
      },
      {
        id: "fast-fashion-interconnections-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sustainable-slow-fashion",
        question: "A shopper compares buying a new $16 fast-fashion shirt worn 4 times against paying $4 to mend a torn shirt already in their wardrobe and wearing it 16 more times. How much LOWER is the cost per wear of mending?",
        options: [
          "$12.00 lower per wear",
          "$3.75 lower per wear",
          "$0.25 lower per wear",
          "$3.00 lower per wear",
        ],
        answerIndex: 1,
        explanation:
          "New shirt cost/wear = {{16 / 4}} = $4.00/wear. Mended shirt cost/wear = {{4 / 16}} = $0.25/wear. Saving per wear = $4.00 − $0.25 = $3.75 lower per wear (plus zero new farming or dyeing emissions!). Traps include giving the upfront difference ($12.00) or stopping at the mended shirt's rate ($0.25).",
        hints: [
          "Calculate BOTH costs per wear first: $16 ÷ 4 and $4 ÷ 16.",
          "Subtract the smaller cost per wear ($0.25) from the larger one ($4.00).",
        ],
      },
      {
        id: "fast-fashion-interconnections-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "year9-geo-skills",
        question: "Four garment factories have a mean safety inspection score of 70. After a fifth factory is inspected, the new mean across all 5 factories rises to 74. What score did the fifth factory earn?",
        options: [
          "78",
          "72",
          "86",
          "90",
        ],
        answerIndex: 3,
        explanation:
          "Original 4-factory sum = 4 × 70 = 280. New 5-factory sum = 5 × 74 = 370. Therefore the 5th factory scored 370 − 280 = 90! A frequent trap is adding just +4 to 74 (= 78), forgetting the 5th score must raise the average of ALL FIVE factories by 4 points (70 + 5 × 4 = 90).",
        hints: [
          "Work backwards from Mean to Total Sum for BOTH 4 factories and 5 factories.",
          "Compute (5 × 74) − (4 × 70).",
        ],
      },
      {
        id: "fast-fashion-interconnections-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "year9-geo-skills",
        question: "A scatter graph plots 'Average Garment Price (US$)' on the x-axis against 'Average Wears Before Disposal' on the y-axis, showing a strong positive correlation — EXCEPT Country M, where garments average just $12 yet are worn 45 times. Which geographical explanation best accounts for Country M's anomaly?",
        options: [
          "A strong local culture of home mending, tailoring and second-hand reuse extends clothing life",
          "Low-price synthetic garments in Country M magically repair torn seams automatically during washing",
          "One anomalous country proves there is zero link between price and durability across all other nations",
          "Shoppers in Country M throw garments away after 2 wears and import 52 micro-seasons weekly",
        ],
        answerIndex: 0,
        explanation:
          "An anomaly sitting well ABOVE the wears trend line despite low average prices is best explained by active repair, tailoring, thrift swapping and care habits extending garment lifespans. Thinking a single anomaly invalidates the whole positive correlation is a classic TEA graph error.",
        hints: [
          "Country M wears inexpensive clothes FAR LONGER (45 times) than expected from the main trend.",
          "Which cultural or economic habits keep affordable clothes wearable for years?",
        ],
      },
      {
        id: "fast-fashion-interconnections-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sustainable-slow-fashion",
        question: "Rank these three actions from MOST effective to LEAST effective at reducing fashion's overall environmental footprint: (X) buying brand-new recycled-polyester hoodies, (Y) wearing existing wardrobe clothes twice as long, (Z) relying on a TNC's unverified voluntary eco-pledge.",
        options: [
          "X (most effective) → Z → Y (least effective)",
          "Z (most effective) → Y → X (least effective)",
          "Y (most effective) → X → Z (least effective)",
          "X (most effective) → Y → Z (least effective)",
        ],
        answerIndex: 2,
        explanation:
          "Y ranks first because wearing existing garments twice as long avoids 50% of all new farming, dyeing and carbon impacts; X ranks second because rPET diverts bottles yet still requires energy and sheds plastic microfibres; Z ranks last because unverified voluntary pledges carry high greenwashing risk with no enforcement.",
        hints: [
          "Apply the circular hierarchy: 'the most sustainable garment is the one already in your wardrobe'.",
          "Compare verifiable fibre recycling (with microfibre trade-offs) against unverified voluntary marketing pledges.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "fast-fashion-impacts",
        question: "Why does Bangladesh's ready-made garment sector require a balanced 'both sides' evaluation rather than a simplistic one-sided verdict in Year 9 Geography?",
        options: [
          "Because Bangladesh exports zero clothing today and relies wholly on tourism",
          "Because it combines severe labour/safety harms like Rana Plaza with >4 million jobs and >80% of exports",
          "Because Rana Plaza caused zero casualties once voluntary brand pledges were announced",
          "Because garment factories in Dhaka operate exclusively as government-owned non-profit schools",
        ],
        answerIndex: 1,
        explanation:
          "Mature geographical evaluation holds real trade-offs together: severe negatives (Rana Plaza 2013 killing 1,134, poverty wages, Buriganga dye pollution) exist alongside >4 million formal jobs (mostly empowering women) and >80% of export earnings lifting families out of poverty. Ignoring either side caps exam essays in lower bands.",
        hints: [
          "Recall BOTH halves of the Bangladesh case study from the guide.",
          "Balance human safety/exploitation costs against vital employment and export earnings.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "year9-geo-skills",
        question: "Which sentence serves as the STRONGEST 'Link' sentence closing a PEEL paragraph arguing that TNCs and laws hold more power than individual shoppers?",
        options: [
          "Therefore, because footloose TNCs dictate sourcing and pricing, shoppers alone can reform fast fashion only to a limited extent",
          "In addition, cotton T-shirts use 2,700 litres of freshwater and jeans use roughly 7,500 litres",
          "Fast fashion is bad for rivers and also affects the Aral Sea in Central Asia",
          "However, a choropleth map shades countries using darker colours for higher ecological footprints",
        ],
        answerIndex: 0,
        explanation:
          "The 'L' (Link) sentence explicitly connects the paragraph's causal explanation back to the exam question's command phrase ('to what extent') using evaluative wording ('only to a limited extent'). Ending a paragraph with a random new statistic or unrelated skill breaks the PEEL argument chain.",
        hints: [
          "Look for the sentence that uses a causal connective ('Therefore…') AND directly answers 'to what extent'.",
          "Eliminate sentences that simply drop unrelated facts instead of tying back to the question.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "global-garment-chains",
        question: "Why can a unilateral minimum-wage rise in just ONE garment-exporting LIC struggle to fix global labour exploitation unless paired with international agreements?",
        options: [
          "Raising factory wages instantly stops container ships from docking at the Port of Singapore",
          "Higher wages force cotton plants to absorb twice as much freshwater during irrigation",
          "Garment stitchers refuse wage rises because they prefer working 14-hour overtime shifts",
          "Footloose TNCs can shift orders rapidly to cheaper supplier countries, creating a race to the bottom",
        ],
        answerIndex: 3,
        explanation:
          "Because fast-fashion TNCs rarely own supplier factories ('footloose capital'), raising wages in one country alone risks brands moving contracts to cheaper competitors — a 'race to the bottom' that requires coordinated international accords and buyer-side rules. Assuming one nation can easily dictate terms to global TNCs ignores buyer power.",
        hints: [
          "Recall how 'footloose capital' operates when costs rise in one supplier country.",
          "Think about the 'race to the bottom' among competing garment-exporting countries.",
        ],
      },
      {
        id: "fast-fashion-interconnections-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "year9-geo-skills",
        question: "A world choropleth map shades all of China one uniform medium colour for ecological footprint per capita. Why should a geographer avoid assuming a rural western farmer and a wealthy Shanghai shopper share that exact footprint?",
        options: [
          "Choropleth maps only measure total export volume and never measure per-capita rates",
          "Uniform shading proves that every province inside China has identical income and retail spending",
          "Choropleth maps average an entire country into one colour, concealing huge urban–rural inequalities",
          "Choropleth maps distort results by drawing overlapping circles across neighbouring coastal ports",
        ],
        answerIndex: 2,
        explanation:
          "Because a choropleth map applies one national average shade across an entire country, it masks sharp internal inequalities between wealthy coastal cities (like Shanghai) and lower-consumption rural regions. Confusing overlapping circles (proportional symbols) with national averaging (choropleth) mixes up the two map limitations.",
        hints: [
          "Recall the key limitation of choropleth maps highlighted in the discovery problem for India/China.",
          "Does a single national average reflect rich coastal megacities and poor rural provinces equally?",
        ],
      },
      {
        id: "fast-fashion-interconnections-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sustainable-slow-fashion",
        question: "Which combined strategy integrates ALL THREE action levels of sustainable circular fashion (citizen, brand and government)?",
        options: [
          "Buying 52 micro-seasons online, donating polyester monthly and keeping Tier 2 dye mills secret",
          "Building a repaired capsule wardrobe, adopting Fairtrade transparent mono-materials, and enforcing EPR laws with repair bonuses",
          "Switching wholly to virgin polyester, boycotting all Bangladeshi factories and removing customs checks",
          "Printing green leaf logos on plastic bags while cutting inspection budgets across supplier hubs",
        ],
        answerIndex: 1,
        explanation:
          "Lasting systemic transformation links Citizen slow-fashion habits (repaired capsule wardrobe), Brand accountability (Fairtrade, transparent Tier 1–3 supply chains, recyclable mono-materials) and Government regulation (EPR fees, repair bonuses, binding accords). Relying on greenwashing, boycotts or virgin plastics ignores root causes across all three scales.",
        hints: [
          "Check each choice for THREE distinct pillars: Citizen habit + Brand design/ethics + Government law.",
          "Remember why combining inner-loop habits with binding laws beats single-level fixes.",
        ],
      },
    ],
  },
];
