import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // PAPER P3 — Written Exam Practice: Greenhouse Physics, Causes & Evidence
  // =========================================================================
  {
    id: "climate-change-science-impacts-p3",
    title: "Written Paper 3 — Greenhouse Physics, Causes & Scientific Evidence",
    questions: [
      {
        id: "climate-change-science-impacts-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "greenhouse-effect-causes",
        marks: 2,
        question: "Distinguish clearly between **weather** and **climate**, and explain why one unusually chilly winter week in London does not disprove global warming. (2 marks)",
        hints: [
          "Compare the exact timescales: hours or days versus at least 30 years.",
          "Explain why one local cold snap cannot overturn multi-decade global temperature records.",
        ],
        modelAnswer:
          "Weather refers to short-term atmospheric conditions changing over hours or days, whereas climate is the long-term average pattern of temperature, rainfall and wind recorded over at least 30 years. A single chilly week in one city is only a brief local fluctuation and cannot overturn the multi-decade global warming trend of roughly +1.2 °C since pre-industrial times.",
        markScheme: [
          {
            point: "Contrasts short-term atmospheric conditions (hours/days) with long-term average patterns measured over at least 30 years.",
            keywords: ["hours", "days", "30 years", "long-term average"],
          },
          {
            point: "Explains that one cold snap is local/temporary and climate change is identified in multi-decade global trends (+1.2 °C).",
            keywords: ["local", "fluctuation", "multi-decade", "global", "1.2", "trend"],
          },
        ],
        commonError: "Calling climate 'long-term weather' without stating the 30-year averaging standard, or failing to address the global vs local scale of the cold week.",
      },
      {
        id: "climate-change-science-impacts-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "greenhouse-effect-causes",
        marks: 2,
        question: "Explain why the **natural greenhouse effect** is essential for life on Earth, quoting Earth's average surface temperatures with and without an atmosphere. (2 marks)",
        hints: [
          "Quote both figures: −18 °C without an atmosphere versus +15 °C with natural greenhouse gases (a 33 °C difference).",
          "Name naturally occurring greenhouse gases (such as H₂O and CO₂) keeping liquid water and ecosystems viable.",
        ],
        modelAnswer:
          "Naturally occurring gases such as water vapour (H₂O), carbon dioxide (CO₂) and methane (CH₄) trap enough outgoing heat to raise Earth's surface by 33 °C — from a frozen −18 °C without an atmosphere up to a habitable +15 °C. This natural warmth maintains liquid oceans and liveable conditions for ecosystems, unlike the harmful human-enhanced warming added since 1750.",
        markScheme: [
          {
            point: "Quotes accurate surface temperatures (−18 °C without atmosphere vs +15 °C with it, adding 33 °C of warmth).",
            keywords: ["-18", "+15", "33", "frozen"],
          },
          {
            point: "Explains naturally occurring greenhouse gases (H₂O, CO₂, CH₄) keep water liquid and planetary conditions habitable.",
            keywords: ["water vapour", "habitable", "liquid", "naturally occurring", "ecosystems"],
          },
        ],
        commonError: "Writing that the greenhouse effect itself is bad and must be stopped completely, instead of separating the vital natural effect (+33 °C) from human-enhanced warming.",
      },
      {
        id: "climate-change-science-impacts-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "greenhouse-effect-causes",
        marks: 3,
        question: "Using molecular structure, explain why trace gases such as CO₂ (~0.042% of dry air) and CH₄ control Earth's temperature while nitrogen (78%) and oxygen (21%) do not. (3 marks)",
        hints: [
          "Compare two-atom molecules (N₂ and O₂) with three-atom or larger molecules (CO₂, H₂O, CH₄).",
          "Explain how bond vibrations interact with outgoing long-wave infrared radiation.",
          "State why this means even tiny trace concentrations (<0.1% of dry air) strongly regulate surface warmth.",
        ],
        modelAnswer:
          "Nitrogen (N₂) and oxygen (O₂) are symmetric two-atom molecules that cannot vibrate in ways that absorb outgoing heat, making 99% of dry air completely transparent to infrared radiation. By contrast, tri-atomic and larger molecules such as carbon dioxide, water vapour and methane bend and stretch at the exact frequencies of Earth's outgoing long-wave infrared energy. Because only these vibrating trace gases absorb and re-emit outgoing thermal radiation back downward, even a rise from 280 ppm to over 420 ppm strongly alters planetary warmth.",
        markScheme: [
          {
            point: "Identifies N₂ and O₂ as symmetric two-atom molecules transparent to infrared radiation.",
            keywords: ["symmetric", "two-atom", "transparent", "do not absorb"],
          },
          {
            point: "Explains that tri-atomic/larger greenhouse molecules (CO₂, H₂O, CH₄) bend and stretch/vibrate at outgoing long-wave infrared frequencies.",
            keywords: ["tri-atomic", "vibrate", "bend", "stretch", "long-wave", "infrared"],
          },
          {
            point: "Concludes that absorbing and re-emitting outgoing thermal energy lets tiny trace concentrations control planetary temperature.",
            keywords: ["re-emit", "trace", "280", "420", "thermal"],
          },
        ],
        commonError: "Claiming CO₂ is heavier than nitrogen/oxygen and sinks to trap heat like a physical lid, rather than explaining infrared bond vibration versus molecular transparency.",
      },
      {
        id: "climate-change-science-impacts-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "greenhouse-effect-causes",
        marks: 3,
        question: "A classmate writes: 'Global warming happens because CFCs punch a hole in the ozone layer, allowing extra incoming sunlight to heat Earth.' Identify **three** scientific errors in this claim and give the correct explanation for each. (3 marks)",
        hints: [
          "Error 1: Which chemicals actually drive global warming (not CFCs alone) and what environmental issue do CFCs cause?",
          "Error 2: Which type of harmful radiation passes through a thinned stratospheric ozone layer?",
          "Error 3: Does the enhanced greenhouse effect let in extra incoming light, or trap outgoing heat?",
        ],
        modelAnswer:
          "First, global warming is not caused by the ozone hole: CFCs caused stratospheric ozone thinning, whereas climate change is driven primarily by human emissions of CO₂, CH₄ and N₂O from fossil fuels, farming and deforestation. Second, ozone thinning allows extra harmful ultraviolet (UV) radiation — not extra heat — to reach the ground. Third, warming does not happen because extra incoming sunlight enters; instead, greenhouse gases let short-wave solar light pass in and then absorb and re-emit outgoing long-wave infrared heat in the troposphere.",
        markScheme: [
          {
            point: "Corrects cause/gases: CFCs caused stratospheric ozone depletion, whereas warming is driven by CO₂, CH₄ and N₂O.",
            keywords: ["stratospheric", "co2", "ch4", "n2o", "depletion", "fossil fuels"],
          },
          {
            point: "Corrects radiation type of ozone thinning: lets in harmful ultraviolet (UV) radiation, not excess heat.",
            keywords: ["ultraviolet", "uv"],
          },
          {
            point: "Corrects greenhouse mechanism: traps outgoing long-wave infrared heat in the troposphere rather than letting in extra sunlight.",
            keywords: ["long-wave", "infrared", "outgoing", "re-emit", "troposphere"],
          },
        ],
        commonError: "Correcting only the ozone hole misconception while repeating the mistake that greenhouse gases trap 'incoming sunlight' instead of outgoing long-wave infrared heat.",
      },
      {
        id: "climate-change-science-impacts-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "greenhouse-effect-causes",
        marks: 3,
        question: "Explain why tropical deforestation in the Amazon or Southeast Asian peat forests delivers a **'double blow'** to the enhanced greenhouse effect, naming at least two economic activities driving forest clearance. (3 marks)",
        hints: [
          "Name two concrete economic drivers from Section 1 (e.g. cattle ranching, palm oil plantations, timber logging).",
          "Blow 1: What happens to carbon stored in tree trunks and peat when forests are burned or left to rot?",
          "Blow 2: What ongoing natural climate service is lost once living trees are removed?",
        ],
        modelAnswer:
          "Tropical forests and peatlands are cleared largely for cattle ranching, palm oil plantations and commercial timber extraction. The first blow occurs immediately when cut trees and drained peat burn or decay, releasing massive stores of locked carbon straight into the atmosphere as CO₂. The second blow is long-term: destroying living rainforest removes a vital carbon sink that previously absorbed atmospheric CO₂ every year through photosynthesis.",
        markScheme: [
          {
            point: "Names at least two accurate economic drivers (cattle ranching, palm oil, or timber logging).",
            keywords: ["cattle", "palm oil", "timber", "ranching", "logging"],
          },
          {
            point: "Explains blow 1: burning or decaying trees/peat releases stored carbon directly into the air as CO₂.",
            keywords: ["stored carbon", "burn", "decay", "releases", "co2"],
          },
          {
            point: "Explains blow 2: clearing removes a living carbon sink that absorbed CO₂ through photosynthesis.",
            keywords: ["carbon sink", "photosynthesis", "absorbed", "sink"],
          },
        ],
        commonError: "Describing only one half of the 'double blow' (for example mentioning only lost oxygen/photosynthesis while forgetting the stored carbon released when trees burn or rot).",
      },
      {
        id: "climate-change-science-impacts-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "greenhouse-effect-causes",
        marks: 4,
        question: "Explain why neither **solar output variations** nor **major explosive volcanic eruptions** (such as Mount Pinatubo in 1991) can explain rapid global warming since 1978, using specific scientific evidence for each. (4 marks)",
        hints: [
          "Solar output: mention the 11-year sunspot cycle and what satellite measurements since 1978 show about solar energy.",
          "Volcanoes (temperature effect): explain what stratospheric sulphur dioxide (SO₂) forms and whether it warms or cools Earth.",
          "Volcanoes (CO₂ scale): compare annual volcanic CO₂ output (~0.2–0.3 billion tonnes) against human fossil fuels (~37 billion tonnes).",
        ],
        modelAnswer:
          "Sunspot activity fluctuates on a short 11-year cycle and occasionally over centuries (like the Maunder Minimum), yet continuous satellite measurements since 1978 show total solar energy has remained flat or dipped slightly while global temperatures climbed sharply — ruling out the Sun as the driver. Major explosive volcanoes cannot explain warming either because they inject sulphur dioxide (SO₂) high into the stratosphere, forming reflective sulphate aerosols that bounce sunlight back to space and cause short-term global cooling of roughly 0.5 °C for 1–3 years. Moreover, all volcanoes combined emit roughly 0.2–0.3 billion tonnes of CO₂ annually — less than 1% of humanity's ~37 billion tonnes from fossil fuels.",
        markScheme: [
          {
            point: "Notes solar variation operates on 11-year sunspot cycles (or Maunder Minimum) and cites satellite data showing solar energy flat/dipping since 1978.",
            keywords: ["11-year", "sunspot", "satellite", "flat", "dipped", "maunder"],
          },
          {
            point: "Explains explosive eruptions blast SO₂ into the stratosphere forming reflective sulphate aerosols.",
            keywords: ["so2", "sulphur dioxide", "sulfur dioxide", "stratosphere", "sulphate", "sulfate", "aerosol"],
          },
          {
            point: "States these aerosols reflect sunlight to cause short-term cooling (~0.5 °C for 1–3 years), opposite to warming.",
            keywords: ["cooling", "0.5", "1–3", "1-3", "reflect"],
          },
          {
            point: "Compares CO₂ scale: all volcanoes emit <1% (~0.2–0.3 Gt) of human annual fossil-fuel CO₂ (~37 Gt).",
            keywords: ["1%", "0.2", "0.3", "37", "less than 1"],
          },
        ],
        commonError: "Claiming volcanoes cause warming because lava is hot, or stating solar output is weak without citing the post-1978 satellite divergence.",
      },
      {
        id: "climate-change-science-impacts-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "evidence-climate-change",
        marks: 3,
        question: "Explain how **tree rings (dendrochronology)** and **historical phenology** (such as Kyoto's cherry blossom diaries) provide proxy evidence of climate change, and identify one limitation of relying on Kyoto's record alone. (3 marks)",
        hints: [
          "Tree rings: state what wide rings versus narrow rings reveal, and how ancient timbers extend the timeline.",
          "Kyoto phenology: explain what phenology studies and how peak blossom dates have shifted since 812 CE / 1900.",
          "Limitation: think about spatial scale (one city) and local urban heat island growth.",
        ],
        modelAnswer:
          "Trees add one annual growth ring whose width records past growing conditions: wide rings indicate warmer, wetter years while narrow rings signal cold or drought stress, and overlapping ancient timbers extends records back several thousand years. Phenology tracks the timing of seasonal biological events, and Kyoto's 1,200-year court diaries (since 812 CE) show peak cherry blossoms jumping markedly earlier from stable mid-April dates into late March since 1900. However, one city's blossom diary cannot prove global warming alone because local urban heat islands and regional weather shifts can warm a single city independently, so global instrumental and satellite cross-checks are essential.",
        markScheme: [
          {
            point: "Explains tree rings: wider rings = warmer/wetter growth, narrow rings = cold/drought stress (extended via overlapping timbers).",
            keywords: ["wide", "narrow", "drought", "timbers", "thousand"],
          },
          {
            point: "Explains phenology / Kyoto diaries: timing of seasonal biological events showing peak blooms advancing markedly earlier (mid-April to late March).",
            keywords: ["seasonal", "biological", "earlier", "mid-april", "late march", "812", "1,200"],
          },
          {
            point: "Identifies limitation: a single city reflects local scale / urban heat islands and must be combined with global records.",
            keywords: ["local", "urban heat", "single city", "spatial", "global"],
          },
        ],
        commonError: "Reversing tree-ring width (claiming narrow rings mean warm wet weather) or forgetting to explain why a single city's bloom record cannot prove a global trend on its own.",
      },
      {
        id: "climate-change-science-impacts-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "evidence-climate-change",
        marks: 4,
        question: "Pre-industrial CO₂ in **1750** stood at **280 ppm**, and by **2024** Mauna Loa's Keeling Curve reached **420 ppm**. (a) Calculate the **percentage increase** from 1750 to 2024, showing working. (b) Explain what causes the Keeling Curve's regular yearly 'sawtooth' zigzag. (c) Explain why this modern CO₂ trajectory rules out Milankovitch orbital cycles as the main cause. (4 marks)",
        hints: [
          "(a) Compute (420 − 280) ÷ 280 × 100 — be sure to divide by the ORIGINAL 1750 value!",
          "(b) Think of Northern Hemisphere forests breathing CO₂ in during summer growth and releasing it in winter decay.",
          "(c) Compare both the speed (centuries vs 26,000–100,000 years) and the height (420 ppm vs the 800,000-year natural 180–300 ppm ceiling).",
        ],
        modelAnswer:
          "(a) The absolute rise is 420 − 280 = 140 ppm. Dividing by the original 1750 concentration gives (140 ÷ 280) × 100 = 50% increase. (b) The yearly sawtooth cycle happens because Northern Hemisphere forests draw down atmospheric CO₂ during spring and summer photosynthesis, then release CO₂ back during autumn and winter leaf decay. (c) Ice cores prove natural orbital cycles shifted CO₂ slowly over tens of thousands of years (26,000–100,000-year cycles) and never exceeded roughly 280–300 ppm across 800,000 years, whereas surging past 420 ppm in under three centuries is far too rapid and far above the natural ceiling to be orbital.",
        markScheme: [
          {
            point: "Shows valid percentage working dividing 140 ppm by the original 280 ppm baseline.",
            keywords: ["140", "/ 280", "÷ 280", "original"],
          },
          {
            point: "Arrives at the exact answer of 50% increase.",
            keywords: ["50%"],
          },
          {
            point: "Explains the annual sawtooth zigzag via seasonal Northern Hemisphere forest photosynthesis (summer drawdown) vs winter decay/release.",
            keywords: ["photosynthesis", "northern hemisphere", "summer", "winter", "decay"],
          },
          {
            point: "Rules out orbital cycles using both pace (centuries vs tens of thousands of years) and concentration exceeding the 800,000-year ~280–300 ppm ceiling.",
            keywords: ["800,000", "300", "ceiling", "tens of thousands", "too rapid", "centuries"],
          },
        ],
        commonError: "Dividing 140 by the new 2024 value (420) to get 33.3% instead of dividing by the original 280 ppm (50%), or blaming Mauna Loa volcanic eruptions for the yearly sawtooth wiggle.",
      },
      {
        id: "climate-change-science-impacts-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "evidence-climate-change",
        marks: 4,
        question: "Satellite measurements of Arctic late-summer sea-ice extent show: **1980: 8.0 million km²**, **1990: 6.4 million km²**, **1996: 7.8 million km²**, **2005: 5.6 million km²**, **2012: 3.6 million km²**, **2023: 4.4 million km²**. Use the **TEA** framework to describe the pattern shown AND calculate the **percentage decrease** from 1980 to 2023. (4 marks)",
        hints: [
          "T (Trend): state the overall direction (steep downward decline) over the four decades.",
          "E (Evidence): quote at least two values with years and units (million km²).",
          "A (Anomaly): highlight the sharp temporary rebound in 1996 (7.8 million km²) or the extreme plunge in 2012 (3.6 million km²).",
          "Calculation: find (8.0 − 4.4) ÷ 8.0 × 100.",
        ],
        modelAnswer:
          "Overall, Arctic late-summer sea-ice cover shows a steep downward trend across the four decades. Supporting evidence shows extent shrinking from 8.0 million km² in 1980 down to 5.6 million km² by 2005 and 4.4 million km² in 2023 (an absolute loss of 3.6 million km²). Clear anomalies interrupt the decline: sea ice rebounded sharply to 7.8 million km² in 1996, and plunged to an extreme low of 3.6 million km² in 2012 before a minor recovery. Calculating the percentage drop from 1980 to 2023 gives (3.6 ÷ 8.0) × 100 = 45% decrease.",
        markScheme: [
          {
            point: "Trend (T): clearly identifies a strong/steep overall downward trend or shrinking ice cover.",
            keywords: ["downward", "decline", "shrinking", "falling", "decreases"],
          },
          {
            point: "Evidence (E): quotes at least two accurate figures with years and units (million km²) or notes the 3.6 million km² loss.",
            keywords: ["3.6", "million km", "2005", "4.4", "8.0"],
          },
          {
            point: "Anomaly (A): identifies a clear exception — the 1996 rebound (7.8 million km²) or the 2012 extreme plunge (3.6 million km²).",
            keywords: ["rebound", "anomal", "exception", "plunge", "extreme low", "1996", "2012"],
          },
          {
            point: "Correctly calculates the 45% percentage decrease ((3.6 ÷ 8.0) × 100).",
            keywords: ["45%"],
          },
        ],
        commonError: "Dividing the 3.6 million km² drop by the 2023 figure (4.4) to get 81.8% instead of dividing by the original 1980 value (8.0), or omitting the Anomaly element of TEA.",
      },
      {
        id: "climate-change-science-impacts-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "greenhouse-effect-causes",
        marks: 5,
        question: "'Burning fossil fuels is the only human activity that significantly drives modern climate change.' Evaluate this statement by weighing fossil fuels against **two other** major anthropogenic drivers, including their specific greenhouse gases and warming potencies. (5 marks)",
        hints: [
          "Give a clear judgement: fossil fuels are the *largest* driver (>75% of global GHG emissions), so the statement is partly supported, yet calling them the 'only' significant driver is incorrect.",
          "Explain fossil fuels accurately (coal, oil, natural gas, cement → CO₂ rising 280 → 420+ ppm, >75% of global GHG emissions).",
          "Detail agriculture/livestock: cattle digestion and flooded rice paddies emit CH₄ (~28–30× CO₂ over 100 yrs; ~80× over 20 yrs), while nitrogen fertilisers emit N₂O (~273× CO₂).",
          "Detail deforestation/land-use change (Amazon/peat forests → releases stored CO₂ and removes carbon sinks).",
        ],
        modelAnswer:
          "I disagree with the word 'only': burning coal, oil and natural gas is by far the largest single driver of modern warming, yet agriculture and deforestation also contribute substantially. On one hand, power stations, factories, cement production, cars and aircraft emit massive volumes of CO₂ — driving atmospheric levels from 280 ppm to over 420 ppm and accounting for over 75% of global greenhouse gas emissions. On the other hand, agriculture releases far more potent gases per tonne: ruminant livestock (cattle and sheep) and flooded rice paddies emit methane (CH₄), which traps roughly 28–30 times more heat than CO₂ over 100 years (and ~80 times over 20 years), while synthetic nitrogen fertilisers emit nitrous oxide (N₂O), roughly 273 times more potent than CO₂. Furthermore, clearing tropical rainforests and Southeast Asian peatlands delivers a double blow by releasing stored carbon and removing photosynthetic carbon sinks. Therefore, while phasing out fossil fuels is the top priority, tackling farming emissions and halting deforestation are also essential.",
        markScheme: [
          {
            point: "Gives a clear balanced evaluation rejecting 'only' while acknowledging fossil fuels are the single largest driver.",
            keywords: ["disagree", "largest", "not the only", "substantially", "essential"],
          },
          {
            point: "Details fossil fuel sources (coal, oil, gas, cement/transport) and dominance (>75% of global GHG emissions; CO₂ 280→420+ ppm).",
            keywords: ["75%", "420", "cement", "coal", "280"],
          },
          {
            point: "Details agricultural methane (cattle/livestock and flooded rice paddies) with potency (~28–30× over 100 yrs or ~80× over 20 yrs).",
            keywords: ["cattle", "livestock", "rice", "ch4", "28", "80"],
          },
          {
            point: "Details agricultural nitrous oxide (synthetic nitrogen fertilisers, ~273× CO₂) OR deforestation double blow (releases CO₂ + removes carbon sink).",
            keywords: ["fertiliser", "fertilizer", "n2o", "273", "deforestation", "carbon sink"],
          },
          {
            point: "Includes a clear second non-fossil driver (both agriculture AND deforestation addressed) leading to a justified conclusion.",
            keywords: ["therefore", "peat", "rainforest", "photosynth", "double blow"],
          },
        ],
        commonError: "Agreeing completely that only fossil fuels matter, or naming farming and deforestation without quoting specific greenhouse gases (CH₄, N₂O, CO₂) and their potency figures.",
      },
    ],
  },

  // =========================================================================
  // PAPER P4 — Written Exam Practice: Feedback Loops, Oceans & Unequal Impacts
  // =========================================================================
  {
    id: "climate-change-science-impacts-p4",
    title: "Written Paper 4 — Feedback Loops, Ocean Systems & Unequal Impacts",
    questions: [
      {
        id: "climate-change-science-impacts-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "physical-impacts",
        marks: 2,
        question: "Define **albedo** and explain why dark open ocean water (albedo ~0.06) heats up far more rapidly under sunlight than fresh Arctic snow and sea ice (albedo ~0.85). (2 marks)",
        hints: [
          "State what albedo measures on a 0-to-1 scale (fraction of incoming solar radiation reflected).",
          "Compare how much sunlight fresh ice reflects (~85%) versus how much dark open seawater absorbs (over 90%).",
        ],
        modelAnswer:
          "Albedo is the fraction of incoming short-wave solar radiation reflected by a surface (from 0 meaning full absorption to 1 meaning complete reflection). Bright snow and ice reflect roughly 85% of sunlight back to space (absorbing only ~15%), whereas dark open seawater reflects just ~6% and absorbs over 90% of incoming solar energy, warming rapidly.",
        markScheme: [
          {
            point: "Accurately defines albedo as the fraction/proportion of incoming solar radiation reflected by a surface (0 to 1 scale).",
            keywords: ["fraction", "reflect", "incoming", "0 to 1", "reflectivity"],
          },
          {
            point: "Contrasts reflection vs absorption: ice reflects ~85% while dark seawater absorbs over 90% (or ~94%) of solar energy.",
            keywords: ["85%", "90%", "94%", "absorbs", "15%"],
          },
        ],
        commonError: "Reversing albedo by claiming dark ocean water has a higher albedo than bright white snow.",
      },
      {
        id: "climate-change-science-impacts-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "physical-impacts",
        marks: 2,
        question: "Explain why climate scientists treat a **'positive' feedback loop** as a major threat rather than a good outcome, illustrating your answer with one named climate example. (2 marks)",
        hints: [
          "Clarify the scientific meaning of 'positive' (self-reinforcing / self-amplifying, not beneficial).",
          "Briefly sketch either the ice–albedo loop or the permafrost–methane loop.",
        ],
        modelAnswer:
          "In systems science, 'positive' means self-reinforcing or self-amplifying rather than beneficial — an initial temperature rise triggers physical changes that accelerate warming even further. For example, in the permafrost–methane loop, Arctic heat thaws frozen ground so microbes release stored CH₄ and CO₂, thickening the greenhouse blanket and triggering yet more thawing.",
        markScheme: [
          {
            point: "Clarifies that 'positive' means self-amplifying / self-reinforcing warming rather than helpful or beneficial.",
            keywords: ["self-amplifying", "self-reinforcing", "amplif", "accelerates", "not beneficial"],
          },
          {
            point: "Names and correctly summarises one climate positive feedback example (ice–albedo melt or permafrost–methane thaw).",
            keywords: ["permafrost", "methane", "albedo", "dark ocean", "thaws", "sea ice"],
          },
        ],
        commonError: "Assuming 'positive feedback' means a helpful process that cools Earth down or improves agricultural yields.",
      },
      {
        id: "climate-change-science-impacts-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "physical-impacts",
        marks: 4,
        question: "Trace the **ice–albedo positive feedback loop** step by step to explain why **Arctic amplification** causes the Arctic to warm 3–4 times faster than the global average. (4 marks)",
        hints: [
          "Structure your answer as a clear 4-step closed loop so the examiner sees why it feeds back on itself.",
          "Step 1–2: initial warming melts high-albedo white sea ice and snow.",
          "Step 3–4: darker low-albedo ocean/land absorbs extra short-wave solar energy → regional warming accelerates → melts even more ice.",
        ],
        modelAnswer:
          "First, initial global warming raises polar temperatures and melts bright white sea ice and snow cover across the far north (shrinking ~12–13% per decade). Second, melting removes high-albedo reflective ice (~0.85) and exposes much darker open ocean water and tundra with a very low albedo (~0.06). Third, this darker surface absorbs far more incoming short-wave solar radiation instead of reflecting it to space, transferring intense extra heat into polar seas and air. Finally, that extra heat melts even more surrounding ice in a self-reinforcing spiral, making the region warm 3–4 times faster than Earth's global average.",
        markScheme: [
          {
            point: "Step 1: Initial warming melts bright snow cover and sea ice (shrinking ~12–13% per decade).",
            keywords: ["melts", "snow", "sea ice", "12–13%", "12-13%"],
          },
          {
            point: "Step 2: Replaces high-albedo ice (~0.85) with exposed dark open ocean/land having low albedo (~0.06).",
            keywords: ["dark", "low albedo", "lower albedo", "0.85", "0.06"],
          },
          {
            point: "Step 3: Darker surface absorbs much more incoming short-wave solar radiation instead of reflecting it.",
            keywords: ["absorbs", "short-wave", "solar", "reflect"],
          },
          {
            point: "Step 4: Closes the loop — extra heat melts even more ice in a self-reinforcing cycle driving faster regional warming.",
            keywords: ["self-reinforcing", "spiral", "more ice", "extra heat", "cycle"],
          },
        ],
        commonError: "Writing a one-way chain ('ice melts and ocean gets darker') without closing the loop to show how absorbed solar energy causes further melting.",
      },
      {
        id: "climate-change-science-impacts-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "physical-impacts",
        marks: 3,
        question: "Explain how global warming simultaneously intensifies **extreme storm rainfall / tropical cyclones** in wet regions AND **prolonged droughts / megafires** in dry regions (such as Australia 2019–20 or Canada 2023). (3 marks)",
        hints: [
          "Quote the Clausius–Clapeyron moisture rule (~7% more water vapour held per +1 °C of warming).",
          "Explain tropical storms using warm ocean fuel (>26.5 °C), evaporation and latent heat.",
          "Explain droughts and megafires by showing how warmer air pulls moisture faster out of soils and vegetation.",
        ],
        modelAnswer:
          "Under the Clausius–Clapeyron relationship, air holds roughly 7% more water vapour for every +1 °C of warming. Over warm tropical oceans (>26.5 °C), higher sea temperatures boost evaporation and latent heat energy, powering cyclones with stronger peak winds and releasing heavier extreme downpours when moist air lifts and condenses. Meanwhile, over dry continental interiors, that same warmer air has greater drying power, pulling moisture faster from soils and forests to lengthen fire seasons and fuel destructive megafires.",
        markScheme: [
          {
            point: "States the ~7% extra water vapour capacity per +1 °C warming (Clausius–Clapeyron relationship).",
            keywords: ["7%", "clausius", "water vapour", "water vapor", "moisture"],
          },
          {
            point: "Explains stronger tropical cyclones / downpours via warmer oceans (>26.5 °C), greater evaporation and latent heat.",
            keywords: ["26.5", "evaporation", "latent heat", "peak winds", "condens"],
          },
          {
            point: "Explains worse droughts / megafires via warmer air pulling moisture faster from soils and drying vegetation/lengthening fire seasons.",
            keywords: ["soils", "drying", "pulls moisture", "vegetation", "fire seasons"],
          },
        ],
        commonError: "Assuming a warmer, moister atmosphere makes the entire planet wetter evenly and forgetting increased evaporative soil drying in arid regions.",
      },
      {
        id: "climate-change-science-impacts-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "physical-impacts",
        marks: 3,
        question: "Surface ocean pH has dropped from ~8.2 to ~8.1 since pre-industrial times. Explain what drives this chemical shift, why a 0.1 change means roughly a **30% rise in acidity**, and how it harms calcifying marine life. (3 marks)",
        hints: [
          "Chemical driver: oceans absorb ~25–30% of human CO₂ emissions → CO₂ + H₂O → H₂CO₃ (carbonic acid).",
          "Mathematical reason: explain the logarithmic pH scale (and note seawater is still >7, slightly alkaline).",
          "Biological impact: fewer carbonate ions weaken calcium carbonate shells and skeletons (corals, oysters, pteropods, plankton).",
        ],
        modelAnswer:
          "Oceans absorb roughly 25–30% of human CO₂ emissions, which dissolves in seawater to form weak carbonic acid (H₂CO₃) and release extra hydrogen ions (H⁺). Because the pH scale is logarithmic (each full 1-unit drop multiplies H⁺ acidity tenfold), a seemingly tiny fall of 0.1 represents roughly a 30% increase in acidity even though seawater stays slightly alkaline above pH 7. Extra H⁺ ions bind with carbonate ions, reducing the building blocks needed by corals, oysters, pteropods and marine plankton to construct strong calcium carbonate shells and skeletons.",
        markScheme: [
          {
            point: "Explains chemical cause: oceans absorb ~25–30% of CO₂, reacting with seawater to form carbonic acid (H₂CO₃) and releasing H⁺ ions.",
            keywords: ["25–30%", "25-30%", "carbonic acid", "h2co3", "hydrogen"],
          },
          {
            point: "Explains the logarithmic pH scale: a 1-unit shift is 10× acidity, so 0.1 equals ~30% more acidity (while staying slightly alkaline >7).",
            keywords: ["logarithmic", "tenfold", "10", "alkaline"],
          },
          {
            point: "Explains biological harm: depletes carbonate ions, weakening calcium carbonate shells/skeletons of corals, oysters, pteropods or plankton.",
            keywords: ["carbonate", "oysters", "pteropods", "plankton", "shells", "skeletons"],
          },
        ],
        commonError: "Claiming seawater has turned strongly acidic below pH 7, or blaming ocean acidification on warm water instead of dissolved CO₂.",
      },
      {
        id: "climate-change-science-impacts-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "impacts-on-people",
        marks: 4,
        question: "Using specific facts from the **Maldives**, explain how sea-level rise and marine heatwaves create linked **physical, freshwater and economic** threats for Small Island Developing States (SIDS), and name one costly adaptation built there. (4 marks)",
        hints: [
          "Physical exposure: quote ~1,200 coral islands, average elevation ~1.5 m, and 80% < 1 m above sea level (plus coastal erosion / no high inland retreat).",
          "Freshwater threat: explain saltwater intrusion contaminating shallow underground freshwater lenses.",
          "Economic threat: link coral bleaching and beach erosion to reef fishing and tourism (>25% of GDP).",
          "Adaptation: name the artificial raised island constructed from pumped seabed sand.",
        ],
        modelAnswer:
          "Comprising roughly 1,200 low-lying coral islands averaging just 1.5 metres high — with 80% of land under 1 metre above sea level — the archipelago faces severe coastal erosion and whole-island loss with no elevated inland area for retreat. Rising seas and storm overwash push seawater into fragile underground freshwater lenses (saltwater intrusion), contaminating drinking water supplies before islands submerge. Meanwhile, marine heatwaves bleach protective coral reefs, simultaneously accelerating wave erosion and damaging coastal fisheries and dive tourism that provide over 25% of national GDP. To cope, the government dredged seabed sand to build Hulhumalé, an expensive artificial island raised roughly 2 metres above sea level to house tens of thousands of residents.",
        markScheme: [
          {
            point: "Cites physical elevation stats (~1,200 coral islands, ~1.5 m average, 80% < 1 m) and coastal erosion / lack of inland retreat.",
            keywords: ["80%", "1 metre", "1 m", "1,200", "1.5", "erosion", "atolls"],
          },
          {
            point: "Explains saltwater intrusion contaminating shallow underground freshwater lenses.",
            keywords: ["saltwater intrusion", "freshwater lens", "drinking water", "contaminat"],
          },
          {
            point: "Links coral bleaching / reef damage to fisheries and tourism (>25% of GDP).",
            keywords: ["bleaching", "25%", "gdp", "tourism", "fisheries", "fishing"],
          },
          {
            point: "Names and describes Hulhumalé (artificial island raised ~2 m using pumped/dredged seabed sand).",
            keywords: ["hulhumal", "artificial island", "2 metres", "2 m", "seabed sand"],
          },
        ],
        commonError: "Writing vague impacts like 'people lose houses' without quoting the 80% <1 m figure, freshwater lens salinisation, >25% tourism GDP, or Hulhumalé.",
      },
      {
        id: "climate-change-science-impacts-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "impacts-on-people",
        marks: 4,
        question: "Explain how climate change creates unequal **human health risks**, referring to **two named mosquito-borne diseases** (with their vectors and regions) and **extreme heatwaves** inside cities. (4 marks)",
        hints: [
          "Mechanism for vectors: warmer temperatures and heavier rainfall speed up breeding cycles and expand habitats.",
          "Disease 1: Aedes mosquitoes spreading dengue fever in Singapore and Southeast Asia (compounded by Singapore warming ~2× global rate).",
          "Disease 2: Anopheles mosquitoes spreading malaria uphill into previously cool East African highlands.",
          "Heatwaves: contrast low-income outdoor construction/farm workers and elderly residents without air conditioning against cooled office workers.",
        ],
        modelAnswer:
          "Warmer air and heavier downpours speed up insect breeding cycles and expand habitats into zones previously too cool for disease vectors. In Singapore and Southeast Asia — where global warming combines with the Urban Heat Island effect to warm nights roughly twice as fast as the global average — Aedes mosquitoes breed faster and fuel major dengue fever outbreaks. In East Africa, rising temperatures allow Anopheles mosquitoes to push malaria uphill into previously cool highland communities with limited immunity. At the same time, extreme heatwaves cut safe outdoor working hours and risk heatstroke most severely among low-income construction and agricultural labourers as well as elderly urban residents lacking air conditioning.",
        markScheme: [
          {
            point: "Explains how warmer temperatures and heavier rainfall accelerate vector breeding cycles and expand habitable zones.",
            keywords: ["breeding", "rainfall", "downpours", "expand", "habitats"],
          },
          {
            point: "Links Aedes mosquitoes accurately to dengue fever in Singapore / Southeast Asia.",
            keywords: ["aedes", "dengue", "singapore", "southeast asia"],
          },
          {
            point: "Links Anopheles mosquitoes accurately to malaria spreading into warming East African highlands.",
            keywords: ["anopheles", "malaria", "east africa", "highland"],
          },
          {
            point: "Explains unequal urban heat stress harming low-income outdoor construction/farm workers and elderly residents without air conditioning.",
            keywords: ["outdoor", "construction", "elderly", "air conditioning", "heatstroke"],
          },
        ],
        commonError: "Swapping the two vectors (linking Aedes to malaria or Anopheles to dengue) or ignoring how heatwaves hit low-income outdoor workers and elderly residents disproportionately.",
      },
      {
        id: "climate-change-science-impacts-p4-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "impacts-on-people",
        marks: 4,
        question: "Explain why **climate-driven migration** is rising in both **the Sahel** and **Bangladesh**, describe where most displaced families relocate, and explain why the term **'climate refugee'** poses a legal problem today. (4 marks)",
        hints: [
          "Sahel push factors: erratic rainfall, prolonged drought, desertification, crop failure, livestock loss and water conflict.",
          "Bangladesh push factors: repeated delta flooding, cyclone surges and salinisation ruining rice paddies.",
          "Destination: most families migrate internally to overcrowded urban slums before cross-border moves.",
          "Legal gap: cite the 1951 UN Refugee Convention's focus on war/persecution rather than environmental displacement.",
        ],
        modelAnswer:
          "Across Mali, Niger, Chad, Burkina Faso and Sudan, hotter droughts and desertification destroy rain-fed subsistence crops and grazing pastures, driving hunger, water conflict and displacement. Along the Ganges–Brahmaputra–Meghna delta, repeated cyclone storm surges, coastal inundation and rice-paddy salinisation ruin rural livelihoods and could uproot 15–20 million or more people under a 1-metre rise. Most displaced households move internally within their own borders into overcrowded urban slums rather than immediately abroad. When families do cross international borders, the 1951 UN Refugee Convention creates a legal gap because it defines refugees around war and persecution and does not formally recognise environmental or climate displacement.",
        markScheme: [
          {
            point: "Explains Sahel migration drivers (drought, desertification, crop failure, livestock deaths or water conflict).",
            keywords: ["desertification", "drought", "crop", "livestock", "pastures", "mali", "niger"],
          },
          {
            point: "Explains Bangladesh migration drivers (delta flooding, cyclone storm surges, rice-paddy salinisation, 15–20M+ risk).",
            keywords: ["delta", "salinisation", "rice", "storm surges", "15–20", "15-20"],
          },
          {
            point: "Notes most displaced families migrate internally first, often into overcrowded urban slums.",
            keywords: ["internally", "slums", "overcrowded", "own borders"],
          },
          {
            point: "Explains the legal gap under the 1951 Refugee Convention (covers persecution/war, does not formally recognise climate refugees).",
            keywords: ["1951", "convention", "persecution", "does not formally", "legal gap"],
          },
        ],
        commonError: "Assuming most climate migrants fly directly to wealthy Western countries, or believing international law already guarantees automatic asylum to 'climate refugees'.",
      },
      {
        id: "climate-change-science-impacts-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "impacts-on-people",
        marks: 4,
        question: "Apply the formula **vulnerability = exposure × sensitivity ÷ adaptive capacity** to compare coastal flood risk in **Singapore** and **Bangladesh**, citing at least two place-specific statistics for each country. (4 marks)",
        hints: [
          "Compare exposure using exact statistics: Singapore (~30% of land <5 m: East Coast, Marina Bay, Changi) vs Bangladesh (flat Ganges–Brahmaputra delta; 1 m rise floods ~10–15% of land).",
          "Compare sensitivity: Singapore imports >90% of food (indirect shock) whereas Bangladesh has >170M people heavily reliant on coastal delta rice farming (15–20M+ at risk).",
          "Compare adaptive capacity: Singapore's S$100B+ century-long coastal budget and urban drainage vs rural poverty and limited state funding along Bangladesh's vast coast.",
        ],
        modelAnswer:
          "Both nations exhibit high physical exposure: roughly 30% of Singapore lies below 5 metres (including East Coast, Marina Bay and Changi), while a 1-metre rise in Bangladesh's flat Ganges–Brahmaputra–Meghna delta could submerge 10–15% of national land. However, livelihood sensitivity differs sharply: Bangladesh's population exceeds 170 million and depends heavily on salt-sensitive rural rice paddies (putting 15–20 million+ residents at risk of displacement), whereas Singapore's urban economy faces indirect supply shocks from importing over 90% of its food rather than local delta farm loss. Most decisively, dividing by adaptive capacity widens the gap: wealthy Singapore can invest S$100 billion or more in sea walls, barrages and drainage, whereas rural delta farmers possess minimal insurance and limited public engineering funds despite growing cyclone shelters. Consequently, overall human vulnerability is dramatically higher in rural Bangladesh.",
        markScheme: [
          {
            point: "Cites at least two accurate Singapore statistics (~30% <5 m, East Coast/Marina Bay/Changi, >90% food imports, or S$100B+ coastal budget).",
            keywords: ["30%", "5 metres", "90%", "100 billion", "s$100"],
          },
          {
            point: "Cites at least two accurate Bangladesh statistics (>170M population, 10–15% land submerged at 1 m, 15–20M+ displaced, or ~0.3% CO₂).",
            keywords: ["170 million", "10–15%", "10-15%", "15–20", "15-20"],
          },
          {
            point: "Contrasts sensitivity accurately (dense rural rice-farming dependence and salinisation vs urban food-import exposure).",
            keywords: ["rice", "salin", "rural", "import", "livelihood"],
          },
          {
            point: "Applies adaptive capacity explicitly as the denominator (wealth/engineering/drainage lowering HIC vulnerability vs limited LIC funds/insurance).",
            keywords: ["denominator", "barrages", "drainage", "insurance", "dividing", "cyclone shelters"],
          },
        ],
        commonError: "Focusing only on sea walls (adaptive capacity) without citing place-specific exposure and sensitivity statistics for both countries.",
      },
      {
        id: "climate-change-science-impacts-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "impacts-on-people",
        marks: 6,
        question: "'Physical geography — such as low elevation or a semi-arid climate — is more important than economic development in determining how severely climate change harms a country's people.' Assess this statement using at least **three** named case studies (from the Maldives, Bangladesh, the Sahel and Singapore). (6 marks)",
        hints: [
          "State a clear balanced thesis: physical geography sets the baseline hazard, yet economic development often decides survival and displacement — though extreme physical limits can challenge wealth too.",
          "Argue FOR physical geography: cite the Maldives (80% <1 m, no high ground to retreat) and the Sahel (semi-arid belt south of the Sahara hit by desertification) — plus Singapore's real physical exposure (~30% <5 m, >90% food imports).",
          "Argue FOR economic development: contrast wealthy Singapore (S$100B+ coastal defences, cooling, diversified imports) with LIC Bangladesh (1 m floods 10–15%, displacing 15–20M+ rural rice farmers) and rain-fed Sahel communities lacking irrigation or safety nets.",
          "Conclude with an explicit synthesis showing how physical exposure and economic adaptive capacity interact together.",
        ],
        modelAnswer:
          "Physical geography and economic development interact closely, so physical location alone does not decide human suffering — although extreme physical limits can eventually overwhelm even expensive adaptation. Supporting the statement, physical setting creates unavoidable baseline hazards: in the Maldives, 80% of its land sits below 1 metre above sea level, exposing freshwater lenses to saltwater intrusion and coral tourism (>25% of GDP) to bleaching with almost zero high ground for retreat; likewise, the Sahel's semi-arid belt south of the Sahara is inherently vulnerable to erratic rainfall, severe drought and desertification. Even wealthy Singapore cannot escape its coastal and tropical geography, with ~30% of land under 5 metres, rising dengue risk and over 90% food-import dependence. Challenging the statement, economic development powerfully shapes how badly hazards harm people: despite comparable low-lying coastal risk, Singapore can fund S$100 billion or more in coastal barrages, drainage and healthcare, whereas rural Bangladesh's densely populated delta (>170 million people) relies directly on unprotected rice paddies where a 1-metre rise could flood 10–15% of land, salinise farms and displace 15–20 million+ residents. Similarly, poverty in Mali, Niger and Chad leaves subsistence farmers without irrigation or social safety nets when droughts strike, driving hunger and climate migration. Overall, economic development is usually more decisive in the short to medium term because wealth builds adaptive capacity, yet for ultra-low atoll nations like the Maldives, extreme physical geography ultimately poses existential limits unless global emissions are cut sharply.",
        markScheme: [
          {
            point: "Establishes a clear, balanced evaluative stance weighing physical exposure against economic development.",
            keywords: ["interact", "overall", "alone does not", "balance", "existential"],
          },
          {
            point: "Argues FOR physical geography using accurate place evidence (e.g. Maldives 80% <1 m / saltwater / no inland retreat, or Sahel semi-arid desertification).",
            keywords: ["80%", "1 metre", "freshwater", "desertification", "semi-arid", "retreat"],
          },
          {
            point: "Demonstrates physical exposure still affects wealthy states (Singapore ~30% <5 m, dengue/urban heat, or >90% food imports).",
            keywords: ["30%", "5 metres", "dengue", "90%"],
          },
          {
            point: "Argues FOR economic development via HIC adaptive capacity (Singapore S$100B+ barrages, drainage, healthcare).",
            keywords: ["100 billion", "s$100", "barrages", "adaptive capacity", "drainage"],
          },
          {
            point: "Contrasts LIC economic sensitivity/poverty using Bangladesh (delta, >170M, 10–15% flooded, rice salinisation, 15–20M+ displaced) AND/OR Sahel subsistence farming lacking irrigation/safety nets.",
            keywords: ["170 million", "10–15%", "10-15%", "salin", "subsistence", "safety nets", "irrigation"],
          },
          {
            point: "Reaches a justified concluding verdict synthesising short/medium-term wealth advantages with long-term physical limits requiring global emissions cuts.",
            keywords: ["short to medium", "ultimately", "emissions", "decisive", "therefore"],
          },
        ],
        commonError: "Writing a one-sided essay (only describing physical hazards or only listing wealth differences) or describing fewer than three named case studies without concrete statistics.",
      },
    ],
  },
];
