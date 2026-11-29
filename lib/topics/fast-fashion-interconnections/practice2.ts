import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // PAPER P3 — Written Paper 3: TNC Supply Chains, Ecological Footprints & Rana Plaza
  // =========================================================================
  {
    id: "fast-fashion-interconnections-p3",
    title: "Written Paper 3 — TNC Supply Chains, Ecological Footprints & Rana Plaza",
    questions: [
      {
        id: "fast-fashion-interconnections-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "global-garment-chains",
        marks: 2,
        question: "Define the term 'Transnational Corporation (TNC)' and name ONE real fast-fashion TNC operating globally.",
        hints: [
          "Focus on the size of the company and the fact that it operates across multiple countries.",
          "Recall global clothing retailers named in the guide (such as Inditex/Zara, H&M or Shein).",
        ],
        modelAnswer:
          "A Transnational Corporation (TNC) is a giant business enterprise that owns, controls or operates stages such as design, production and retail across multiple countries. Real fast-fashion examples include Inditex (Zara), H&M and ultra-fast online retailer Shein.",
        markScheme: [
          {
            point: "Accurately defines a TNC as a giant/large company operating across multiple countries",
            keywords: ["giant", "large company", "multiple countries", "national borders", "across countries"],
          },
          {
            point: "Names one valid fast-fashion TNC example (Inditex/Zara, H&M, or Shein)",
            keywords: ["zara", "inditex", "h&m", "shein"],
          },
        ],
        commonError: "Calling a TNC a small local shop or forgetting to provide a specific named fast-fashion company for the second mark.",
      },
      {
        id: "fast-fashion-interconnections-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "global-garment-chains",
        marks: 2,
        question: "Describe how clothing collection schedules shifted after the 1990s and state the resulting change in annual global garment output between 2000 and 2020.",
        hints: [
          "Compare the traditional pre-1990s seasonal count (2–4) with modern weekly micro-seasons (52).",
          "State both the direction and the approximate volume reached by 2020 (~100 billion items/year).",
        ],
        modelAnswer:
          "Before the 1990s, brands typically launched just 2 to 4 seasonal ranges per year, whereas modern fast-fashion brands shifted to 52 micro-seasons per year with weekly or daily new drops. Driven by rapid impulse buying, annual global clothing output roughly doubled between 2000 and 2020 to over 100 billion garments per year.",
        markScheme: [
          {
            point: "Contrasts pre-1990s 2–4 seasonal collections with modern 52 micro-seasons/year",
            keywords: ["52", "micro-season", "weekly", "2 to 4", "2–4"],
          },
          {
            point: "States global production roughly doubled to over 100 billion garments per year",
            keywords: ["doubled", "100 billion", "100 bn"],
          },
        ],
        commonError: "Writing vaguely that 'brands make more clothes now' without quoting the shift from 2–4 seasons to 52 micro-seasons or the doubling to >100 billion garments/year.",
      },
      {
        id: "fast-fashion-interconnections-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "global-garment-chains",
        marks: 3,
        question: "Compare the economic roles of HICs and NEEs/LICs in the fast-fashion spatial division of labour, referring to where the retail price of a $20 T-shirt is captured.",
        hints: [
          "Identify which high-profit corporate and creative stages stay in HICs (Spain, UK, USA, Sweden) and their share of a $20 shirt.",
          "Contrast this with the resource- and labour-intensive stages outsourced to NEEs/LICs (India, Bangladesh, Vietnam).",
          "Quote the garment stitcher's wage share (~2%–3%, or $0.40–$0.60) to highlight the unequal split.",
        ],
        modelAnswer:
          "HICs such as Spain, Sweden, the UK and the USA retain high-skill design, global marketing, corporate headquarters and mall retail, capturing roughly 50%–60% ($10–$12) of a typical $20 T-shirt's retail price. By contrast, NEEs and LICs such as India, Uzbekistan, Bangladesh and Vietnam carry out raw cotton farming, spinning, wet dyeing and bulk stitching because of sunny climates, lower wages and looser regulatory enforcement. As a result, the garment stitcher typically receives just 2%–3% ($0.40–$0.60), showing how value concentrates in HICs while social and ecological costs are externalised onto producing nations.",
        markScheme: [
          {
            point: "Identifies HIC stages (design, branding, HQ, retail) capturing ~50%–60% ($10–$12) of retail value",
            keywords: ["design", "branding", "50%", "60%", "55%", "$10", "$12"],
          },
          {
            point: "Identifies NEE/LIC stages (fibre farming, dyeing, stitching) placed there for lower wages/climate/clusters",
            keywords: ["stitch", "dye", "farming", "bangladesh", "vietnam", "india", "lower wage"],
          },
          {
            point: "Highlights unequal value capture: garment worker earns only ~1%–3% ($0.40–$0.60) while costs are externalised",
            keywords: ["1%", "2%", "3%", "0.40", "0.60", "externalis", "unequal"],
          },
        ],
        commonError: "Listing countries without comparing the specific supply-chain stages or forgetting to contrast HIC retail share (~50%–60%) against worker pay (~1%–3%).",
      },
      {
        id: "fast-fashion-interconnections-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "fast-fashion-impacts",
        marks: 3,
        question: "Explain step by step how desert cotton irrigation caused Central Asia's Aral Sea disaster and triggered severe health problems for communities living kilometres away.",
        hints: [
          "Name the two rivers diverted by Soviet planners to irrigate cotton across Uzbekistan and Kazakhstan.",
          "State the ~90% shrinkage and explain what happened to water salinity and local fishing ports.",
          "Connect the exposed dry seabed (coated in salt and pesticides) to wind-blown dust storms and human illness.",
        ],
        modelAnswer:
          "Starting in the 1960s, planners diverted the Amu Darya and Syr Darya rivers into open desert canals to irrigate huge cotton plantations in arid Uzbekistan and Kazakhstan. Starved of freshwater inflow, the Aral Sea shrank by roughly 90%, tripling water salinity, destroying native fish stocks and stranding fishing trawlers up to 100 km inland. Decades of agricultural cotton pesticides and heavy salts remained exposed across the dried lakebed, where strong steppe winds whipped them into toxic dust storms causing widespread respiratory and kidney illnesses kilometres away.",
        markScheme: [
          {
            point: "Names diversion of Amu Darya and Syr Darya rivers for arid desert cotton irrigation",
            keywords: ["amu darya", "syr darya", "divert", "canal", "uzbekistan", "kazakhstan"],
          },
          {
            point: "Describes ~90% lake shrinkage, tripled salinity and collapse of local fisheries/ports",
            keywords: ["90%", "salinity", "salt", "fish", "trawler"],
          },
          {
            point: "Explains wind blowing toxic pesticide- and salt-laced dust off the exposed seabed causing respiratory/kidney illness",
            keywords: ["dust storm", "pesticide", "respiratory", "kidney", "seabed", "lakebed"],
          },
        ],
        commonError: "Stopping after stating 'the lake dried up' without naming the Amu Darya and Syr Darya rivers or tracing how pesticide-laced seabed dust storms caused respiratory illness.",
      },
      {
        id: "fast-fashion-interconnections-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "fast-fashion-impacts",
        marks: 3,
        question: "Explain how textile wet processing and domestic laundry pollute BOTH freshwater rivers near factories and distant marine food chains.",
        hints: [
          "Quote fashion's share of global industrial wastewater (~20%) and name toxic chemicals or Dhaka's Buriganga River.",
          "Identify that over 60% of modern garments contain oil-based synthetic plastics (polyester, nylon, acrylic).",
          "Trace how household washing releases microplastic fibres into rivers, oceans and marine organisms.",
        ],
        modelAnswer:
          "Textile dyeing and finishing generate roughly 20% of all global industrial water pollution, discharging untreated azo dyes and toxic heavy metals such as chromium and lead into rivers near factory belts — turning Dhaka's Buriganga River black or violet, killing aquatic life and contaminating drinking water. Meanwhile, over 60% of modern clothes contain crude-oil plastics such as polyester, nylon and acrylic. Every domestic laundry load agitates these synthetic fabrics and sheds hundreds of thousands of invisible microplastic fibres that pass through drains into oceans and accumulate inside marine food webs.",
        markScheme: [
          {
            point: "Dyeing/finishing causes ~20% of global industrial wastewater, releasing toxic azo dyes and heavy metals (chromium/lead)",
            keywords: ["20%", "industrial", "azo", "chromium", "lead", "heavy metal", "toxic dye"],
          },
          {
            point: "Names river impact (e.g., Dhaka's Buriganga River turning black/violet, killing aquatic life or contaminating drinking water)",
            keywords: ["buriganga", "dhaka", "black", "violet", "aquatic", "drinking water"],
          },
          {
            point: "Links >60% synthetic/polyester garments to shedding hundreds of thousands of plastic microfibres per wash into marine food chains",
            keywords: ["60%", "polyester", "nylon", "microfibre", "microfiber", "microplastic", "marine"],
          },
        ],
        commonError: "Writing vaguely that 'fast fashion pollutes water' without distinguishing industrial heavy-metal dye effluent in rivers (Buriganga) from household synthetic microfibres entering ocean food webs.",
      },
      {
        id: "fast-fashion-interconnections-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "fast-fashion-impacts",
        marks: 3,
        question: "Explain why exporting unwanted HIC 'charity' and unsold clothing bales creates severe environmental waste burdens in Ghana and Chile.",
        hints: [
          "Cite Kantamanto Market in Accra, Ghana (~15 million items/week; ~40% unusable waste).",
          "Cite Chile's Atacama Desert (~39,000 tonnes/year arriving via Iquique port).",
          "Explain why flimsy synthetic fast-fashion items cannot be resold and take centuries to break down.",
        ],
        modelAnswer:
          "Rapid micro-season overproduction leaves HICs with far more discarded and unsold clothing than local thrift shops can absorb, so millions of bales are exported overseas. In Accra, Ghana, Kantamanto Market receives roughly 15 million garments every week, yet around 40% are too stained, flimsy or poorly stitched to resell — clogging city drains and coastal beaches despite skilled local tailors. Similarly, roughly 39,000 tonnes per year of unsold and unwanted garments pile up in Chile's Atacama Desert, where oil-based synthetic fabrics persist for over 200 years while leaching dyes and microplastics.",
        markScheme: [
          {
            point: "Explains HIC oversupply of flimsy, low-quality fast-fashion garments exceeding local charity demand",
            keywords: ["oversupply", "flimsy", "poor quality", "stained", "unsellable", "too poor"],
          },
          {
            point: "Cites Ghana case study: Kantamanto Market (Accra) receiving ~15 million garments/week with ~40% dumped on drains/beaches",
            keywords: ["kantamanto", "accra", "15 million", "40%", "drain", "beach"],
          },
          {
            point: "Cites Chile case study: Atacama Desert (~39,000 tonnes/year) and/or synthetics taking 200+ years to decompose while leaking dyes/microplastics",
            keywords: ["atacama", "39,000", "39000", "iquique", "200", "centuries", "microplastic"],
          },
        ],
        commonError: "Assuming donated charity clothes are all gratefully worn overseas or blaming Ghanaian tailors instead of HIC fast-fashion oversupply and poor synthetic durability.",
      },
      {
        id: "fast-fashion-interconnections-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "fast-fashion-impacts",
        marks: 4,
        question: "Outline what caused the 2013 Rana Plaza tragedy in Dhaka, Bangladesh, and explain why the resulting Bangladesh Accord proved far more effective than voluntary brand pledges.",
        hints: [
          "Give the exact date (24 April 2013), building details (illegally extended 8-storey complex with ignored cracks) and casualties (1,134 deaths, >2,500 injured).",
          "Explain why earlier voluntary brand codes failed to stop safety neglect.",
          "Describe two key features of the Bangladesh Accord (>200 global brands, legally binding, independent engineer inspections, verified repairs).",
        ],
        modelAnswer:
          "On 24 April 2013, the illegally extended eight-storey Rana Plaza garment complex in Dhaka collapsed after factory owners ignored visible structural cracks reported the previous day and ordered workers back inside to meet tight TNC deadlines — killing 1,134 workers and injuring over 2,500. Earlier voluntary brand pledges had failed because companies could quietly cut corners whenever order costs tightened without legal penalty. Following global outrage, over 200 international brands signed the legally binding Bangladesh Accord on Fire and Building Safety. Because the Accord funded independent structural, fire and electrical engineers to inspect factories and enforce verified, publicly tracked repairs, it improved workplace safety far more reliably than voluntary checklists.",
        markScheme: [
          {
            point: "Details cause of collapse: illegally extended 8-storey building where owners ignored structural cracks reported the day before",
            keywords: ["crack", "eight-storey", "8-storey", "illegally", "ignored", "ordered"],
          },
          {
            point: "States exact impact: 24 April 2013, killing 1,134 workers and injuring over 2,500",
            keywords: ["24 april", "1,134", "1134", "2,500", "2500"],
          },
          {
            point: "Explains failure of voluntary codes (brands could ignore them with no legal penalty under cost pressure)",
            keywords: ["no legal", "quietly", "ignore", "checklist", "unenforce", "cut corners"],
          },
          {
            point: "Explains Bangladesh Accord effectiveness: >200 brands legally bound to fund independent engineer inspections and verified public repairs",
            keywords: ["200", "legally binding", "independent", "engineer", "inspect", "repair"],
          },
        ],
        commonError: "Describing Rana Plaza as a natural disaster or stating that 'brands promised to be nicer' without specifying that the Bangladesh Accord was legally binding with independent engineering inspections.",
      },
      {
        id: "fast-fashion-interconnections-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "global-garment-chains",
        marks: 4,
        question: "Explain how 'footloose capital' creates an uneven power balance between fast-fashion TNCs and garment-exporting LICs, and suggest why one country raising minimum wages alone struggles to solve exploitation.",
        hints: [
          "Define 'footloose capital' (TNCs rarely own factories directly and can relocate orders rapidly).",
          "Explain how this pressures supplier factories over wages, shift hours and building safety.",
          "Explain the risk of order cancellation / relocation ('race to the bottom') if just one country raises pay unilaterally.",
          "Suggest what multi-country or buyer-side solution is needed instead.",
        ],
        modelAnswer:
          "Footloose capital means global clothing TNCs rarely own overseas stitching plants directly and can shift contracts rapidly from one supplier country to another whenever local costs rise. Because LIC factories depend heavily on huge TNC orders, buyers can dictate razor-thin prices and urgent lead times — pressuring factory owners to keep wages at poverty levels (~1%–3% of retail price), enforce 12–14 hour overtime shifts and skimp on safety maintenance. If a single exporting nation raises its legal minimum wage unilaterally, footloose brands can cancel contracts and move orders to cheaper competing nations, triggering a 'race to the bottom' and costing local jobs. Overcoming this trap requires coordinated international living-wage standards and legally binding buyer agreements applied across all brands simultaneously.",
        markScheme: [
          {
            point: "Defines footloose capital: TNCs do not own factories and can swiftly shift orders between countries",
            keywords: ["rarely own", "shift orders", "move contracts", "relocate", "not tied"],
          },
          {
            point: "Explains power imbalance: pressures suppliers into razor-thin costs, 12–14 hour shifts, poverty wages or safety neglect",
            keywords: ["razor-thin", "12–14", "12-14", "overtime", "poverty", "safety", "pressure"],
          },
          {
            point: "Explains unilateral trap: one country raising wages alone risks TNCs moving to cheaper rivals ('race to the bottom')",
            keywords: ["race to the bottom", "cancel", "cheaper", "competing", "lose jobs", "rival"],
          },
          {
            point: "Suggests coordinated international or buyer-side binding standards across all brands/countries",
            keywords: ["international", "binding", "coordinated", "all brands", "global standard", "accord"],
          },
        ],
        commonError: "Assuming LIC governments can simply double minimum wages overnight with no risk, ignoring how footloose TNCs can shift orders to cheaper countries unless international rules apply.",
      },
      {
        id: "fast-fashion-interconnections-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "fast-fashion-impacts",
        marks: 4,
        question: "Calculate the total virtual water embedded in an annual purchase of 5 conventional cotton T-shirts (2,700 L each) and 3 pairs of cotton jeans (7,500 L each). Then evaluate whether replacing every cotton garment with virgin polyester solves fashion's environmental impact.",
        hints: [
          "Show separate working for 5 × 2,700 L and 3 × 7,500 L, then add them carefully.",
          "Acknowledge ONE genuine environmental advantage of virgin polyester compared with cotton.",
          "Explain TWO distinct environmental harms caused by virgin polyester (crude oil/carbon + marine microfibres/landfill persistence).",
          "End with a clear evaluative judgement explaining why it is a geographical trade-off rather than a complete fix.",
        ],
        modelAnswer:
          "Virtual water for 5 cotton T-shirts = 5 × 2,700 = 13,500 litres. Virtual water for 3 pairs of jeans = 3 × 7,500 = 22,500 litres. Combined total = 13,500 + 22,500 = 36,000 litres of freshwater. Replacing all cotton with virgin polyester would substantially reduce agricultural river irrigation and water stress in dry basins like the Aral Sea. However, virgin polyester is refined from non-renewable crude oil — driving fossil-fuel carbon emissions — sheds hundreds of thousands of marine microplastic fibres during every laundry cycle, and takes over 200 years to decompose in landfills. Therefore, simply swapping cotton for virgin polyester does NOT solve fashion's footprint; it creates a classic geographical trade-off, making slow fashion and wearing fewer clothes longer far more effective.",
        markScheme: [
          {
            point: "Correct total virtual water calculation: 5×2,700 (13,500 L) + 3×7,500 (22,500 L) = 36,000 litres",
            keywords: ["36,000", "36000", "13,500", "22,500"],
          },
          {
            point: "Notes environmental benefit of polyester: uses far less agricultural irrigation water than cotton",
            keywords: ["less water", "irrigation", "water stress", "aral sea"],
          },
          {
            point: "Explains environmental harms of virgin polyester: fossil crude oil/CO₂ emissions, marine microfibre shedding, or 200+ year landfill persistence",
            keywords: ["crude oil", "fossil", "microfibre", "microfiber", "microplastic", "200", "centuries"],
          },
          {
            point: "Reaches clear evaluative judgement: fibre-swapping is a geographical trade-off, not a complete solution (buying less/wearing longer matters more)",
            keywords: ["trade-off", "trade off", "not solve", "does not", "slow fashion", "wearing"],
          },
        ],
        commonError: "Writing only the calculation without evaluating the fibre trade-off, or claiming that switching from cotton to polyester automatically eliminates fast fashion's environmental damage.",
      },
      {
        id: "fast-fashion-interconnections-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "global-garment-chains",
        marks: 6,
        question: "'Standardised containerisation and offshore outsourcing have benefited HIC consumers and brands far more than workers in LICs and NEEs.' To what extent do you agree? Use balanced PEEL paragraphs with named case studies.",
        hints: [
          "Open with a clear nuanced judgement ('I agree to a large extent, although…').",
          "PEEL 1 (Agreeing): explain how HIC TNCs capture ~50%–60% retail share and offer bargain $15–$20 clothes via cheap container shipping, while workers earn ~1%–3% and suffered Rana Plaza (2013, 1,134 deaths) and Buriganga dye pollution.",
          "PEEL 2 (Counter-argument): explain genuine LIC/NEE gains — Bangladesh's >4 million garment jobs (mostly empowering women), >80% of export earnings and the multiplier effect raising literacy and healthcare.",
          "Conclude by weighing why gains are heavily uneven yet ethical reform (living wages, binding accords) beats reversing global trade.",
        ],
        modelAnswer:
          "I agree to a large extent that HIC brands and shoppers have captured the lion's share of financial gains from globalised garment chains, although outsourced manufacturing has also delivered crucial development benefits in LICs and NEEs. On one hand, standardised intermodal containers slashed sea-freight costs to pennies per garment, enabling HIC TNCs such as Inditex/Zara and H&M to keep high-margin design and retail at home — absorbing 50%–60% ($10–$12) of a $20 T-shirt while offering HIC shoppers cheap 52-micro-season wardrobes. Meanwhile, footloose buyer power squeezed stitcher wages down to just 1%–3% ($0.40–$0.60), externalising severe harm onto producing countries through 12–14 hour shifts, toxic dye discharges into Dhaka's Buriganga River, and fatal building neglect at Rana Plaza on 24 April 2013 (1,134 deaths). On the other hand, offshore garment manufacturing has brought transformative economic positives: in Bangladesh, the ready-made garment sector employs over 4 million people — the majority women gaining financial independence — and generates over 80% of national export earnings, driving rises in literacy, healthcare and poverty reduction through the multiplier effect. Furthermore, post-2013 pressure produced the legally binding Bangladesh Accord signed by over 200 brands, improving factory safety. Overall, the distribution of benefits remains sharply unequal in favour of HIC brands and consumers, but the best geographical response is NOT a destructive boycott; rather, living wages, supply-chain transparency and binding regulation must ensure LIC workers share fairly in the wealth they stitch.",
        markScheme: [
          {
            point: "Clear evaluative opening thesis stating extent with nuance",
            keywords: ["large extent", "partially", "although", "however", "uneven"],
          },
          {
            point: "PEEL 1 (HIC gains): container shipping cuts freight to pennies; HIC brands capture ~50%–60% retail share and bargain 52-micro-season goods",
            keywords: ["50%", "60%", "pennies", "cents", "micro-season", "profit", "brand"],
          },
          {
            point: "PEEL 1 (LIC/NEE harms): 1%–3% worker wages, 12–14 hr shifts, Rana Plaza 2013 (1,134 deaths) and/or Buriganga river pollution",
            keywords: ["rana plaza", "1,134", "1134", "buriganga", "1%", "2%", "3%", "externalis"],
          },
          {
            point: "PEEL 2 (Counter-argument evidence): Bangladesh's >4 million jobs (mostly women) and >80% of export earnings",
            keywords: ["4 million", "women", "80%", "export"],
          },
          {
            point: "PEEL 2 (Causal explanation): multiplier effect raising literacy, healthcare and poverty reduction (and/or Bangladesh Accord safety gains)",
            keywords: ["multiplier", "literacy", "healthcare", "poverty", "independence", "accord"],
          },
          {
            point: "Weighed conclusion judging unequal gains while arguing for living wages/binding reform over boycotts",
            keywords: ["unequal", "boycott", "living wage", "binding", "transparen", "reform"],
          },
        ],
        commonError: "Writing a purely one-sided essay claiming LIC workers receive zero benefits — forgetting Bangladesh's >4 million mostly female jobs, >80% export share and local multiplier effect.",
      },
    ],
  },

  // =========================================================================
  // PAPER P4 — Written Paper 4: Circular Solutions, Geo-Skills & Balanced Evaluation
  // =========================================================================
  {
    id: "fast-fashion-interconnections-p4",
    title: "Written Paper 4 — Circular Solutions, Geo-Skills & Balanced Evaluation",
    questions: [
      {
        id: "fast-fashion-interconnections-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "sustainable-slow-fashion",
        marks: 2,
        question: "State TWO practical wardrobe or laundry habits an individual can adopt to lower the environmental footprint of clothing they already own.",
        hints: [
          "Think about how long clothes are worn or repaired (e.g., wearing 2× longer halves footprint per wear).",
          "Think about energy- and microfibre-saving laundry habits (cold cycles, line-drying, microfibre filter bags).",
        ],
        modelAnswer:
          "First, wearing existing garments twice as long and mending loose hems or buttons cuts their carbon and water footprint per wear by roughly 50% with zero new manufacturing. Second, washing clothes less frequently on cold cycles, line-drying instead of tumble-drying and using microfibre-catching wash bags or filters reduces electricity emissions and traps synthetic plastic fibres.",
        markScheme: [
          {
            point: "Valid wardrobe longevity habit (wearing clothes longer / 2× longer cutting footprint by 50%, mending/repairing, swapping)",
            keywords: ["twice as long", "50%", "mend", "repair", "swap", "longer"],
          },
          {
            point: "Valid laundry care habit (washing less often, cold cycles, line-drying instead of tumble-drying, or microfibre-catching bags/filters)",
            keywords: ["cold", "line-dry", "line dry", "tumble", "microfibre", "microfiber", "filter", "less often"],
          },
        ],
        commonError: "Suggesting 'buy lots of brand-new organic cotton clothes every month' instead of extending the life and reducing the washing impact of garments already in the wardrobe.",
      },
      {
        id: "fast-fashion-interconnections-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "sustainable-slow-fashion",
        marks: 2,
        question: "Distinguish between 'upcycling' and 'downcycling' discarded textiles, including one concrete example of each.",
        hints: [
          "Focus on whether the redesigned product has HIGHER value ('up-') or LOWER grade/value ('down-').",
          "Include one concrete example for upcycling (patchwork jackets/bags) and one for downcycling (wiping rags or insulation).",
        ],
        modelAnswer:
          "Upcycling creatively transforms damaged or discarded fabric into a higher-value new product, such as Kantamanto tailors or designers stitching vintage denim scraps into boutique patchwork jackets or tote bags. By contrast, downcycling mechanically shreds old garments into lower-grade, weaker materials such as industrial wiping rags or stuffing insulation.",
        markScheme: [
          {
            point: "Defines upcycling as transforming waste textiles into higher-value items with an example (e.g., patchwork jacket, bag, bespoke design)",
            keywords: ["higher-value", "higher value", "patchwork", "boutique", "tote", "redesign", "creative"],
          },
          {
            point: "Defines downcycling as shredding textiles into lower-grade products with an example (e.g., wiping rags or insulation)",
            keywords: ["lower-grade", "lower grade", "lower value", "shred", "rag", "insulation"],
          },
        ],
        commonError: "Confusing both terms with simple charity donation or forgetting to contrast value gain (upcycling) against quality loss (downcycling) with examples.",
      },
      {
        id: "fast-fashion-interconnections-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "sustainable-slow-fashion",
        marks: 3,
        question: "Explain how Fairtrade Cotton certification supports rural farmers in LICs and NEEs, and explain ONE environmental limitation of relying on organic cotton alone.",
        hints: [
          "State BOTH financial pillars of Fairtrade: the Fairtrade Minimum Price and the Fairtrade Premium.",
          "Explain how organic cotton helps soils and farmworkers' lungs by removing synthetic pesticides.",
          "Identify what biological resource even organic cotton still heavily demands unless rain-fed.",
        ],
        modelAnswer:
          "Fairtrade Cotton guarantees smallholder farmers a Fairtrade Minimum Price, acting as a financial safety net that protects household incomes whenever global cotton prices crash. On top of this, buyers pay a Fairtrade Premium that farming cooperatives invest democratically in community schools, clinics and clean water. While organic cotton removes toxic synthetic pesticides and chemical fertilisers — protecting soil microbes and farmworkers' lungs — it still requires large volumes of freshwater and farmland unless wholly rain-fed, meaning fibre choice alone cannot offset mass overproduction.",
        markScheme: [
          {
            point: "Fairtrade Minimum Price shielding individual farmers from global commodity price crashes",
            keywords: ["minimum price", "safety net", "price crash", "market crash"],
          },
          {
            point: "Fairtrade Premium funding community-chosen schools, health clinics or clean water",
            keywords: ["premium", "school", "clinic", "clean water", "community"],
          },
          {
            point: "Limitation of organic cotton: despite avoiding synthetic pesticides, it still needs heavy freshwater and farmland unless rain-fed",
            keywords: ["water", "rain-fed", "land", "thirsty", "pesticide", "overproduction"],
          },
        ],
        commonError: "Mentioning only 'Fairtrade pays farmers more' without naming the Minimum Price and Community Premium, or falsely claiming organic cotton uses zero irrigation water.",
      },
      {
        id: "fast-fashion-interconnections-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "sustainable-slow-fashion",
        marks: 3,
        question: "Explain how a geographer can identify 'greenwashing' by a fast-fashion TNC, and explain how full Tier 1–3 supply-chain transparency counters it.",
        hints: [
          "Describe the tell-tale signs of greenwashing (tiny 'Conscious Line', vague eco-slogans, secret factories, unchanged weekly overproduction).",
          "Name what full Tier 1–3 factory transparency reveals (from stitching plants back through dye houses to fibre mills).",
          "Explain who uses published lists (journalists, unions, shoppers) and what they can verify.",
        ],
        modelAnswer:
          "Geographers spot greenwashing when a brand promotes vague eco-slogans or a tiny 'Conscious Line' (for example, 50 shirts containing 20% recycled polyester) while concealing factory addresses and still releasing thousands of cheap micro-season styles weekly. By contrast, genuine supply-chain transparency requires publishing complete Tier 1–3 factory lists ('Who Made My Clothes?') covering stitching plants, wet dye mills and raw yarn suppliers. Open public lists allow independent journalists, trade unions and shoppers to audit wages, building safety and river wastewater treatment rather than trusting unverified marketing.",
        markScheme: [
          {
            point: "Identifies greenwashing signs: tiny token eco/conscious range or vague slogans masking unchanged mass weekly overproduction and secrecy",
            keywords: ["conscious", "tiny", "misleading", "overproduction", "secret", "slogan", "token"],
          },
          {
            point: "Explains Tier 1–3 transparency covers public lists of stitching factories, dye mills and raw fibre suppliers ('Who Made My Clothes?')",
            keywords: ["tier 1", "factory list", "dye", "public", "who made my clothes"],
          },
          {
            point: "Explains how transparency counters greenwashing: journalists, unions and shoppers can independently verify wages, safety and wastewater",
            keywords: ["journalist", "union", "verify", "audit", "wastewater", "wage"],
          },
        ],
        commonError: "Defining greenwashing vaguely as 'polluting rivers with green dye' instead of misleading eco-marketing used to disguise unchanged linear overproduction.",
      },
      {
        id: "fast-fashion-interconnections-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "year9-geo-skills",
        marks: 3,
        question: "Compare choropleth maps and proportional symbol maps by explaining what type of geographical variable each displays best and identifying ONE limitation of proportional symbol maps.",
        hints: [
          "Pair choropleth maps with regional rates/densities per area or per person (e.g., water stress or ecological footprint per capita).",
          "Pair proportional symbol maps with raw total magnitudes independent of land area (e.g., US$ billions of garment exports).",
          "Give a clear drawback of proportional symbols (overlapping circles in crowded belts, difficulty reading exact figures without a key).",
        ],
        modelAnswer:
          "Choropleth maps shade entire regions on a graduated colour scale and are best suited to continuous rates, percentages or per-capita averages — such as water stress or ecological footprint per person — giving an immediate visual pattern. Proportional symbol maps scale circles or bars directly to raw total magnitudes — such as total annual garment exports in US$ billions — so compact high-trade nations like Singapore or Bangladesh stand out fairly without land-area distortion. However, a key limitation of proportional symbol maps is that large symbols often overlap in dense regional clusters (such as South and Southeast Asia) and exact numerical figures are difficult to judge without a detailed key.",
        markScheme: [
          {
            point: "Choropleth maps: best for shaded regional rates, densities or per-capita averages (e.g., water stress, footprint per capita)",
            keywords: ["rate", "density", "per capita", "per person", "graduated", "water stress"],
          },
          {
            point: "Proportional symbol maps: best for total magnitudes independent of land area (e.g., garment exports in US$ billions, helping tiny Singapore/Bangladesh stand out)",
            keywords: ["total", "magnitude", "land area", "singapore", "bangladesh", "export", "circle"],
          },
          {
            point: "Limitation of proportional symbols: large circles overlap in dense clusters and/or exact values are hard to read without a key",
            keywords: ["overlap", "cluster", "dense", "hard to read", "exact", "key"],
          },
        ],
        commonError: "Swapping the two map types (using a choropleth for raw export totals) or giving a choropleth limitation ('hides internal national variation') when asked specifically for a proportional symbol limitation.",
      },
      {
        id: "fast-fashion-interconnections-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "year9-geo-skills",
        marks: 3,
        question: "A garment hub recorded monthly certified-safe factory audits over 6 months: 18, 22, 24, 26, 30, 36. Calculate (a) the arithmetic mean, (b) the median, and (c) the range, showing your working.",
        hints: [
          "For the mean, sum all 6 values and divide by 6.",
          "For an EVEN-sized sorted dataset (6 values), average the 3rd and 4th middle values to find the median.",
          "For the range, subtract the smallest value (18) from the largest value (36).",
        ],
        modelAnswer:
          "(a) Arithmetic mean: sum = 18 + 22 + 24 + 26 + 30 + 36 = 156 audits; mean = {{156 / 6}} = 26 audits per month. (b) Median: the six values are already sorted in ascending order, so the median lies halfway between the 3rd value (24) and 4th value (26): {{(24 + 26) / 2}} = 25 audits. (c) Range = Maximum − Minimum = 36 − 18 = 18 audits.",
        markScheme: [
          {
            point: "Correct arithmetic mean = 26 (showing sum 156 ÷ 6)",
            keywords: ["156", "26"],
          },
          {
            point: "Correct median = 25 (averaging the 3rd and 4th values: (24 + 26) ÷ 2)",
            keywords: ["25", "halfway", "middle"],
          },
          {
            point: "Correct range = 18 (36 − 18)",
            keywords: ["36 - 18", "36 − 18", "18 audits", "range = 18", "range: 18"],
          },
        ],
        commonError: "Picking either 24 or 26 instead of averaging the two middle numbers (25) for an even-sized dataset, or confusing range with mean.",
      },
      {
        id: "fast-fashion-interconnections-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "year9-geo-skills",
        marks: 4,
        question: "A line graph records a European city's annual textile waste sent to incineration (thousand tonnes): 2016 = 80; 2018 = 92; 2020 = 70; 2022 = 104; 2024 = 120. Write a complete T-E-A description (including percentage change) and suggest ONE geographical reason for the anomaly.",
        hints: [
          "Trend (T): state the overall direction across 2016–2024.",
          "Evidence (E): quote start and end values with units (thousand tonnes) AND compute ((120 − 80) ÷ 80) × 100.",
          "Anomaly (A): identify the year that breaks the upward trend (2020 = 70 thousand tonnes).",
          "Add one plausible real-world explanation for why shopping waste dipped temporarily in 2020.",
        ],
        modelAnswer:
          "Trend: Overall, textile waste sent to incineration shows a strong upward trend between 2016 and 2024. Evidence: Annual waste climbed from 80 thousand tonnes in 2016 to 120 thousand tonnes in 2024 — an increase of 40 thousand tonnes, or +50% ({{(120 - 80) / 80 * 100}}). Anomaly: The year 2020 stands out as a clear anomaly, dropping sharply from 92 thousand tonnes in 2018 down to 70 thousand tonnes before rebounding steeply. Reason: COVID-19 lockdowns temporarily closed high-street retail stores and reduced social outings, lowering short-term garment purchasing and disposal during 2020.",
        markScheme: [
          {
            point: "Trend: identifies a strong/steady overall upward trend from 2016 to 2024",
            keywords: ["upward", "rising", "increas", "climbed", "overall rise"],
          },
          {
            point: "Evidence: quotes start/end values with units (80 to 120 thousand tonnes) and calculates +40 thousand tonnes / +50% increase",
            keywords: ["50%", "40 thousand", "thousand tonnes", "120"],
          },
          {
            point: "Anomaly: explicitly identifies 2020 dipping sharply to 70 thousand tonnes as the outlier",
            keywords: ["anomaly", "outlier", "70", "dip", "drop"],
          },
          {
            point: "Plausible reason for the 2020 dip (COVID-19 lockdowns closing shops or curbing clothing purchases)",
            keywords: ["covid", "lockdown", "pandemic", "closed", "shop"],
          },
        ],
        commonError: "Omitting units ('thousand tonnes'), calculating percentage increase wrongly by dividing 40 by 120 (+33.3% instead of +50%), or forgetting to mention the 2020 anomaly altogether.",
      },
      {
        id: "fast-fashion-interconnections-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "sustainable-slow-fashion",
        marks: 4,
        question: "A cheap polyester hoodie costs $16, emits 10 kg CO₂e and is worn 8 times. A durable organic-cotton hoodie costs $84, emits 14 kg CO₂e and is worn 70 times. Compare both their cost per wear and CO₂e per wear, and explain ONE socioeconomic barrier that stops low-income families buying the durable hoodie.",
        hints: [
          "Calculate Cost per wear = Price ÷ Wears for both hoodies ($16 ÷ 8 vs $84 ÷ 70).",
          "Calculate CO₂e per wear = Total CO₂e ÷ Wears for both hoodies (10 ÷ 8 vs 14 ÷ 70).",
          "Compare the numbers explicitly (which is cheaper and lower carbon per wear?).",
          "Explain the upfront affordability barrier and mention how thrifting or repair bonuses make circular fashion equitable.",
        ],
        modelAnswer:
          "For the cheap polyester hoodie, cost per wear is {{16 / 8}} = $2.00 per wear and carbon footprint is {{10 / 8}} = 1.25 kg CO₂e per wear. For the durable organic-cotton hoodie, cost per wear is {{84 / 70}} = $1.20 per wear and carbon footprint is {{14 / 70}} = 0.20 kg CO₂e per wear. Thus the durable hoodie is $0.80 cheaper per wear and produces over six times less CO₂e per wear. However, a major socioeconomic barrier is the steep upfront price tag ($84 versus $16): low-income families on tight weekly budgets often cannot afford $84 at once even if it saves money over several years — highlighting why affordable thrift platforms (such as Refash or Cloop), France's repair bonus and EPR regulation are essential for fair sustainability.",
        markScheme: [
          {
            point: "Accurately calculates cost per wear for both: fast-fashion $2.00/wear vs durable $1.20/wear ($0.80 cheaper per wear)",
            keywords: ["2.00", "$2", "1.20", "$1.2", "0.80"],
          },
          {
            point: "Accurately calculates CO₂e per wear for both: fast-fashion 1.25 kg vs durable 0.20 kg (or 0.2 kg) CO₂e/wear",
            keywords: ["1.25", "0.20", "0.2 kg", "0.2"],
          },
          {
            point: "Explicit comparison confirming the durable hoodie beats fast fashion on BOTH long-term cost and emissions per wear",
            keywords: ["cheaper per wear", "six times", "6×", "lower", "better value"],
          },
          {
            point: "Explains upfront affordability barrier for tight household budgets (and/or role of thrifting/repair subsidies)",
            keywords: ["upfront", "afford", "budget", "thrift", "repair bonus", "subsid"],
          },
        ],
        commonError: "Comparing only the upfront tag price ($16 vs $84) or total CO₂e (10 kg vs 14 kg) without dividing by wears, or blaming low-income shoppers instead of acknowledging the upfront cost barrier.",
      },
      {
        id: "fast-fashion-interconnections-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "year9-geo-skills",
        marks: 4,
        question: "At a small garment workshop, five stitchers earn monthly salaries of $115, $120, $125, $135 and $145, while the factory director earns $2,360. Calculate both the arithmetic mean and the median salary across all six staff, and evaluate which average a geographer should report for typical worker pay.",
        hints: [
          "Add all six salaries carefully (notice the five stitchers total $640; adding $2,360 gives $3,000!), then divide by 6.",
          "With 6 sorted salaries, find the midpoint between the 3rd ($125) and 4th ($135) values for the median.",
          "Compare BOTH averages against what the five actual garment stitchers take home ($115–$145).",
          "Name why the extreme outlier distorts one average while leaving the other unaffected.",
        ],
        modelAnswer:
          "Sum of all six salaries = 115 + 120 + 125 + 135 + 145 + 2,360 = $3,000. Dividing by 6 staff gives an arithmetic mean of {{3000 / 6}} = $500 per month. Sorting the six values in ascending order (115, 120, 125, 135, 145, 2,360), the median sits halfway between the 3rd value ($125) and 4th value ($135): {{(125 + 135) / 2}} = $130 per month. A geographer should report the median ($130) rather than the mean ($500) because the single extreme anomaly of the director's $2,360 salary heavily skews the mean upward to nearly four times what any stitcher actually earns, whereas the median resists outliers and gives an honest summary of typical worker pay.",
        markScheme: [
          {
            point: "Correct arithmetic mean = $500 (total $3,000 ÷ 6)",
            keywords: ["3,000", "3000", "500"],
          },
          {
            point: "Correct median = $130 (midpoint of $125 and $135)",
            keywords: ["130"],
          },
          {
            point: "Selects the median ($130) as the fairer/more representative average for typical worker pay",
            keywords: ["median", "representative", "fairer", "honest", "typical"],
          },
          {
            point: "Explains WHY: the extreme $2,360 outlier skews/distorts the mean upward above every stitcher's wage, while median resists anomalies",
            keywords: ["outlier", "anomaly", "skew", "distort", "resist", "four times"],
          },
        ],
        commonError: "Dividing by 5 instead of 6 for the mean, forgetting to average the two middle values for an even count, or claiming 'the mean is always better because it uses every number'.",
      },
      {
        id: "fast-fashion-interconnections-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "sustainable-slow-fashion",
        marks: 6,
        question: "'Switching to greener fabrics — such as organic cotton, recycled polyester and closed-loop Tencel — is enough on its own to make the global fashion industry sustainable.' To what extent do you agree? Write a balanced PEEL evaluation with a weighed conclusion.",
        hints: [
          "Open with a clear stance ('I agree only to a limited extent' / 'I disagree to a large extent').",
          "PEEL 1 (Agreeing — benefits of better materials): cite organic cotton (no synthetic pesticides), closed-loop Tencel (~99% recycled water/solvents) and rPET (diverts plastic bottles).",
          "PEEL 2 (Counter-argument — fibre trade-offs & volume/social limits): cite organic cotton's water/land demand, rPET still shedding marine microfibres, hard-to-recycle blends, >100 billion garments/52 micro-seasons waste (Atacama/Ghana) and unchanged ~1%–3% worker pay.",
          "Conclude by weighing why cutting total volume (slow fashion, wearing 2× longer = −50%) plus binding laws (EPR, Bangladesh Accord, Fairtrade) are decisive alongside better materials.",
        ],
        modelAnswer:
          "I agree only to a limited extent that greener fabrics can solve fast fashion's crisis: better materials are an important piece of the puzzle, yet they cannot make an overproducing linear system sustainable on their own. On one hand, switching raw fibres delivers measurable environmental improvements. Organic cotton eliminates synthetic pesticides and chemical fertilisers, protecting soil health, rivers and farmworkers' lungs; closed-loop lyocell (Tencel) recycles roughly 99% of water and solvents inside sealed pulp mills; and recycled polyester (rPET) diverts plastic bottles from landfill while lowering virgin crude-oil demand. On the other hand, every fabric carries real trade-offs and material swaps leave mass volume and labour exploitation untouched. Organic cotton still demands substantial land and freshwater unless rain-fed, rPET remains petroleum plastic that still sheds marine microfibres in every wash and takes centuries to break down, and mixed cotton–polyester blends remain costly to recycle. Even worse, pumping out over 100 billion items across 52 micro-seasons still generates vast waste mountains in Chile's Atacama Desert (~39,000 tonnes/year) and Accra's Kantamanto Market (~40% unsellable) while leaving factory stitchers on ~1%–3% wages without binding protections. Overall, material innovation helps reduce impact per item, but cutting total consumption through slow fashion (wearing clothes twice as long halves footprint per wear), repair and thrifting, alongside Fairtrade wages, supply-chain transparency and binding Extended Producer Responsibility (EPR) laws, is far more decisive for achieving genuine global sustainability.",
        markScheme: [
          {
            point: "Clear evaluative opening thesis taking a nuanced stance ('limited extent' / 'disagree to a large extent')",
            keywords: ["limited extent", "disagree", "partially", "piece of the puzzle", "on their own"],
          },
          {
            point: "PEEL 1 (Material benefits): cites concrete advantages of organic cotton (no synthetic pesticides), Tencel (~99% closed-loop water/solvents) and/or rPET (diverts bottles)",
            keywords: ["pesticide", "99%", "solvent", "bottle", "virgin", "soil"],
          },
          {
            point: "PEEL 2 (Fibre trade-offs): explains limits — organic cotton still needs water/land, rPET still sheds marine microfibres, or blends are hard to recycle",
            keywords: ["microfibre", "microfiber", "still sheds", "rain-fed", "blend", "trade-off"],
          },
          {
            point: "PEEL 2 (Volume & social limits): links unchanged 52 micro-seasons / >100 billion output to waste dumps (Atacama/Ghana) and low worker wages (~1%–3%)",
            keywords: ["100 billion", "52", "atacama", "kantamanto", "ghana", "1%", "3%", "wage"],
          },
          {
            point: "Causal explanation of why volume reduction and structural regulation beat material swaps alone",
            keywords: ["overproduction", "linear", "untouched", "volume", "cut total", "halves", "twice as long"],
          },
          {
            point: "Weighed conclusion integrating slow fashion (wearing longer, repair/thrifting) with binding laws (EPR, Accord, Fairtrade, transparency)",
            keywords: ["slow fashion", "epr", "extended producer", "fairtrade", "accord", "transparen", "decisive"],
          },
        ],
        commonError: "Agreeing wholeheartedly with the quote without spotting fibre trade-offs (rPET still sheds microfibres; organic cotton still uses water) or ignoring that >100 billion garments/year and worker wages remain unsolved by fabric swaps alone.",
      },
    ],
  },
];
