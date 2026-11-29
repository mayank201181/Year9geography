import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // PAPER P3 — Written Paper 3: Earth's Interior, Crust & Divergent/Transform Margins
  // =========================================================================
  {
    id: "plate-tectonics-margins-p3",
    title: "Written Paper 3 — Earth's Interior & Constructive/Conservative Margins",
    questions: [
      {
        id: "plate-tectonics-margins-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "earths-structure-movement",
        marks: 2,
        question: "State two key differences between Earth's inner core and its outer core.",
        hints: [
          "Compare their physical states (solid vs liquid) despite both being made of iron and nickel.",
          "Add a second contrast such as temperature range, thickness/radius, or which layer generates Earth's magnetic field.",
        ],
        modelAnswer:
          "First, the inner core is solid iron and nickel (kept solid by extreme overlying pressure), whereas the outer core is completely liquid iron and nickel. Second, the inner core is hotter at roughly 5,000–6,000 °C (radius ≈ 1,220 km), whereas the outer core is slightly cooler at 4,000–5,000 °C (≈ 2,200 km thick) and its swirling liquid metal generates Earth's protective magnetic field.",
        markScheme: [
          { point: "Contrasts physical state: solid inner core (due to immense pressure) vs liquid outer core", keywords: ["solid", "liquid", "pressure"] },
          { point: "States a second accurate difference (temperature 5,000–6,000 °C vs 4,000–5,000 °C, size 1,220 km vs 2,200 km, or outer core generating Earth's magnetic field)", keywords: ["magnetic", "5,000", "4,000", "2,200", "1,220"] },
        ],
        commonError: "Claiming the inner core is liquid simply because it is the hottest part of Earth, forgetting that crushing pressure keeps it solid.",
      },
      {
        id: "plate-tectonics-margins-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "earths-structure-movement",
        marks: 2,
        question: "Distinguish between Earth's lithosphere and its asthenosphere in terms of structure and role in plate motion.",
        hints: [
          "State which layers combine to make the rigid lithosphere (typically 70–150 km thick).",
          "Describe the semi-molten, ductile nature of the asthenosphere directly underneath.",
        ],
        modelAnswer:
          "The lithosphere is Earth's rigid outer shell made of the brittle crust fused with the rigid uppermost mantle (typically 70–150 km thick), fractured into moving tectonic plates. Directly beneath it lies the asthenosphere, a weaker, semi-molten, ductile zone of the upper mantle that creeps slowly so the rigid plates above can glide across it.",
        markScheme: [
          { point: "Defines lithosphere as brittle crust plus rigid uppermost mantle, fractured into tectonic plates", keywords: ["brittle", "uppermost", "rigid", "tectonic plates"] },
          { point: "Defines asthenosphere as the semi-molten, ductile upper mantle zone beneath plates enabling movement", keywords: ["semi-molten", "ductile", "weaker", "glide"] },
        ],
        commonError: "Swapping the two terms—calling the asthenosphere the rigid plates or thinking tectonic plates consist only of the crust without the rigid uppermost mantle.",
      },
      {
        id: "plate-tectonics-margins-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "earths-structure-movement",
        marks: 3,
        question: "Explain why seafloor basalt is never older than about 200 million years, whereas continental granite in regions like Canada can survive for billions of years.",
        hints: [
          "Compare the density of oceanic basalt (≈ 3.0 g/cm³) against continental granite (≈ 2.7 g/cm³).",
          "Explain what happens to denser oceanic crust when it reaches a destructive subduction trench.",
          "Contrast this with buoyant continental crust, which cannot sink into the mantle.",
        ],
        modelAnswer:
          "Oceanic crust is made of dark basalt with a higher density (≈ 3.0 g/cm³) than continental granite (≈ 2.7 g/cm³). Because it is denser (and grows even denser as it cools with age), oceanic crust subducts into the mantle at destructive trenches and is continuously recycled within 200 million years. By contrast, lighter continental crust is too buoyant to sink into the mantle, allowing ancient granite blocks to stay at Earth's surface for up to 4 billion years.",
        markScheme: [
          { point: "Compares densities accurately: oceanic crust denser (~3.0 g/cm³) than continental crust (~2.7 g/cm³)", keywords: ["3.0", "2.7", "denser", "higher density"] },
          { point: "Links higher density to subduction and continuous recycling of oceanic crust at trenches", keywords: ["subduct", "recycled", "trenches"] },
          { point: "Explains continental crust is too buoyant to sink and therefore remains at the surface for up to 4 billion years", keywords: ["buoyant", "cannot sink", "too buoyant", "4 billion"] },
        ],
        commonError: "Writing that ocean waves or saltwater erode seafloor basalt away within 200 million years instead of linking density to subduction and crustal recycling.",
      },
      {
        id: "plate-tectonics-margins-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "earths-structure-movement",
        marks: 4,
        question: "Explain step by step how mantle convection currents circulate inside Earth, starting from the internal source of heat.",
        hints: [
          "Identify the ultimate heat source inside the core and mantle (radioactive decay).",
          "Explain why heat moves by convection rather than simple conduction (silicate rock conducts heat poorly).",
          "Trace the density change as heated rock rises and spreads sideways beneath the lithosphere.",
          "Finish the cycle by describing cooling, increasing density, and sinking back down.",
        ],
        modelAnswer:
          "Heat is generated continuously deep inside Earth's core and mantle mainly by radioactive decay (alongside residual formation heat). Because silicate rock conducts heat poorly, hotter mantle rock near the bottom expands, becomes less dense, and creeps slowly upward toward the lithosphere. Once near the top, it spreads sideways beneath the tectonic plates, gradually loses heat, becomes cooler and denser, and sinks back downward into the deeper mantle to complete the convection loop.",
        markScheme: [
          { point: "Identifies radioactive decay in the core/mantle as the primary internal heat source", keywords: ["radioactive", "decay", "residual"] },
          { point: "Notes silicate rock conducts heat poorly, causing heated rock to become less dense and rise slowly", keywords: ["less dense", "rises", "expands", "poorly"] },
          { point: "Describes heated mantle material spreading sideways beneath the rigid lithosphere", keywords: ["sideways", "spreads", "lithosphere"] },
          { point: "Completes the cycle: rock cools, grows denser, and sinks back down into the deeper mantle", keywords: ["cools", "denser", "sinks"] },
        ],
        commonError: "Describing convection as fast boiling liquid lava instead of slow plastic creep of mostly solid silicate rock driven by density changes.",
      },
      {
        id: "plate-tectonics-margins-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "constructive-conservative",
        marks: 3,
        question: "Explain how decompression melting creates gentle shield volcanoes along the Mid-Atlantic Ridge, contrasting the eruption style with destructive margins.",
        hints: [
          "Explain how diverging plates thin the lithosphere and drop pressure on hot upper mantle rock.",
          "Describe the viscosity and silica content of basaltic magma and how volcanic gases behave inside it.",
          "Link runny lava flows to gentle slopes and contrast this with explosive viscous destructive eruptions.",
        ],
        modelAnswer:
          "As two plates pull apart along the Mid-Atlantic Ridge, the lithosphere thins and overlying pressure drops on the hot upper mantle, triggering partial melting called decompression melting. This produces runny, low-viscosity, low-silica basaltic magma that lets gas bubbles escape freely, resulting in frequent effusive (non-explosive) eruptions. Because the fluid lava travels far before cooling, it builds wide, gentle-sloped shield volcanoes—unlike the thick, sticky, gas-trapping magma that causes violent explosive composite cones at destructive margins.",
        markScheme: [
          { point: "Explains plates moving apart thin lithosphere and reduce pressure on hot mantle to trigger melting", keywords: ["pressure", "thins", "pull apart", "diverge"] },
          { point: "Links runny, low-viscosity basaltic magma to easy gas escape and effusive (non-explosive) eruptions", keywords: ["low-viscosity", "runny", "basaltic", "effusive", "escape"] },
          { point: "Links long-flowing lava to wide gentle slopes and contrasts with sticky explosive destructive-margin magma", keywords: ["travels far", "wide", "sticky", "explosive", "composite"] },
        ],
        commonError: "Claiming Mid-Atlantic Ridge or Icelandic volcanoes erupt violently like composite cones instead of producing runny, effusive basaltic lava.",
      },
      {
        id: "plate-tectonics-margins-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "constructive-conservative",
        marks: 4,
        question: "Explain how the East African Rift Valley is forming today and predict how this landscape will change over the next 20 million years if plate motion continues.",
        hints: [
          "Identify the margin type and name the Somali and Nubian sections of the African Plate moving apart.",
          "Describe how stretching thick continental crust drops fault blocks down into a steep-sided rift valley with lakes and volcanism.",
          "Explain what happens once continental crust thins completely and basaltic magma erupts.",
          "Predict seawater flooding in to create a new narrow ocean basin with a central mid-ocean ridge.",
        ],
        modelAnswer:
          "The East African Rift Valley is an active continental constructive (divergent) margin where the Somali and Nubian sections of the African Plate are slowly pulling apart. As continental crust stretches and fractures, central blocks drop down between faults to create a steep-sided rift valley filled with rift lakes and fed by rising magma. If divergence continues over the next 20 million years, the continental crust will thin until basaltic magma forms brand-new oceanic seafloor. Eventually, seawater will flood the deepening valley, turning it into a new narrow ocean basin with a central mid-ocean ridge—much like the Red Sea and early Atlantic Ocean.",
        markScheme: [
          { point: "Identifies constructive/divergent continental margin with Somali and Nubian sections pulling apart", keywords: ["somali", "nubian", "divergent", "constructive", "pulling apart"] },
          { point: "Explains stretching, faulting, and down-dropped blocks creating a rift valley (with lakes/volcanism)", keywords: ["stretches", "fault", "lakes", "magma"] },
          { point: "Predicts continued thinning until rising basaltic magma generates new oceanic crust", keywords: ["thin", "basaltic", "oceanic crust", "seafloor"] },
          { point: "Predicts seawater flooding in to form a new narrow ocean basin and mid-ocean ridge", keywords: ["flood", "ocean basin", "mid-ocean ridge", "red sea", "atlantic"] },
        ],
        commonError: "Confusing a rift valley with a destructive subduction trench or failing to carry the prediction through to ocean-basin flooding.",
      },
      {
        id: "plate-tectonics-margins-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "constructive-conservative",
        marks: 3,
        question: "Explain how two plates moving broadly in the same compass direction can still form a conservative margin that triggers devastating earthquakes, using a named example.",
        hints: [
          "Name California's San Andreas Fault where both the Pacific and North American plates travel northwest.",
          "Explain why travelling at different speeds still produces relative horizontal shear.",
          "Outline friction locking jagged edges, pressure build-up, and sudden stick-slip seismic release (citing 1906 or 1989 if helpful).",
        ],
        modelAnswer:
          "Along California's San Andreas Fault, both the Pacific Plate and the North American Plate move broadly northwest, yet the Pacific Plate travels faster (~3–5 cm/yr relative slip). This speed difference creates continuous sideways shear along the boundary even though the plates are not moving in opposite directions. Jagged rock edges lock through intense friction so elastic pressure accumulates over decades until the fault fractures abruptly in a stick-slip lurch, unleashing powerful shallow earthquakes such as San Francisco 1906 (M7.9) or Loma Prieta 1989 (M6.9).",
        markScheme: [
          { point: "Names the San Andreas Fault (Pacific and North American plates moving broadly northwest)", keywords: ["san andreas", "pacific", "north american", "california"] },
          { point: "Explains that moving at different speeds produces relative sideways horizontal shear", keywords: ["different speeds", "faster", "shear", "sideways"] },
          { point: "Explains stick-slip mechanism: friction locks jagged edges, pressure builds, sudden snap releases shallow seismic waves", keywords: ["friction", "pressure", "stick-slip", "1906", "1989"] },
        ],
        commonError: "Stating that conservative boundaries ONLY exist where two plates move in opposite directions, or omitting the friction → pressure → sudden snap chain.",
      },
      {
        id: "plate-tectonics-margins-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "constructive-conservative",
        marks: 4,
        question: "Compare the landforms, crustal changes, and tectonic hazards of Iceland on the Mid-Atlantic Ridge with those of California along the San Andreas Fault.",
        hints: [
          "Identify the two margin types and contrast whether crust is created or conserved.",
          "Compare characteristic landforms (ridge/shield volcanoes/Silfra Fissure vs offset rivers/linear fault valleys/fault scarps).",
          "Contrast volcanic activity explicitly (effusive basaltic eruptions vs zero volcanoes).",
          "Contrast earthquake severity (usually mild-to-moderate shallow stretching quakes vs powerful shallow stick-slip quakes).",
        ],
        modelAnswer:
          "Iceland sits on a constructive (divergent) margin where diverging plates create brand-new basaltic crust, whereas California's San Andreas Fault is a conservative (transform) margin where crust is neither created nor destroyed. Consequently, Iceland features a mid-ocean ridge, fissures like Silfra, and gentle shield volcanoes, while California exhibits offset rivers, linear fault valleys, and fault scarps. In terms of volcanism, Iceland experiences frequent effusive runny lava eruptions from decompression melting, whereas the San Andreas Fault has zero active volcanoes because neither rifting nor subduction occurs. Finally, although both experience shallow earthquakes, Iceland's stretching tremors are usually mild-to-moderate, whereas locked stick-slip friction in California unleashes devastating quakes like San Francisco 1906 (M7.9).",
        markScheme: [
          { point: "Contrasts margin types and crustal change: constructive creating new crust vs conservative conserving crust", keywords: ["constructive", "conservative", "new", "neither created"] },
          { point: "Contrasts landforms: ridge/fissures/shield volcanoes vs offset rivers/fault valleys/scarps", keywords: ["shield", "silfra", "offset rivers", "scarps", "fault valleys"] },
          { point: "Contrasts volcanism: effusive basaltic eruptions in Iceland vs zero active volcanoes on San Andreas", keywords: ["effusive", "runny", "zero active", "no volcano", "decompression"] },
          { point: "Contrasts earthquakes: usually mild-to-moderate shallow stretching quakes vs powerful shallow stick-slip quakes (e.g. 1906/1989)", keywords: ["mild", "moderate", "stick-slip", "1906", "powerful"] },
        ],
        commonError: "Writing two separate descriptions without direct comparative connectives ('whereas', 'while', 'by contrast') or claiming Iceland has explosive composite cones.",
      },
      {
        id: "plate-tectonics-margins-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "earths-structure-movement",
        marks: 4,
        question: "Explain why the Pacific Plate (~9 cm/yr) moves roughly four times faster than the African Plate (~2 cm/yr), and calculate how far each plate travels over 5 million years.",
        hints: [
          "Identify slab pull as the single strongest tectonic driving force.",
          "Contrast the long subduction trenches ringing the Pacific Plate against the scarcity of subducting oceanic slabs attached to the African Plate.",
          "Use the shortcut 1 cm/year × 1 million years = 10 km to calculate both distances cleanly.",
          "Show clear unit conversions so both distances are expressed in kilometres.",
        ],
        modelAnswer:
          "Modern geologists recognise slab pull—the downward gravitational drag of cold, dense oceanic lithosphere plunging into trenches—as the single strongest driver of plate motion. Because the Pacific Plate is mostly cold oceanic crust bordered by long subduction trenches around the Pacific Ring of Fire, powerful slab pull accelerates it rapidly. By contrast, the African Plate lacks long subducting slabs attached to its edges and relies mainly on weaker ridge push and mantle convection, keeping it slow. Using 1 cm/yr × 1 Myr = 10 km, in 5 million years the Pacific Plate travels 9 × 5 × 10 = 450 km, whereas the African Plate travels only 2 × 5 × 10 = 100 km.",
        markScheme: [
          { point: "Identifies slab pull as the single strongest plate-driving force", keywords: ["slab pull", "strongest", "gravity", "gravitational"] },
          { point: "Links Pacific Plate's speed to cold oceanic lithosphere sinking along Ring of Fire subduction trenches", keywords: ["trenches", "subduction", "ring of fire", "sinking"] },
          { point: "Contrasts African Plate lacking large subducting slabs and relying mostly on weaker ridge push/convection", keywords: ["lacks", "ridge push", "convection", "weaker"] },
          { point: "Calculates both 5-million-year distances accurately: Pacific = 450 km and African = 100 km", keywords: ["450", "100"] },
        ],
        commonError: "Forgetting the unit conversion factor (1 km = 100,000 cm) and writing 45 km and 10 km instead of 450 km and 100 km.",
      },
      {
        id: "plate-tectonics-margins-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "constructive-conservative",
        marks: 4,
        question: "Explain why Earth's overall surface area remains constant despite constant seafloor spreading at mid-ocean ridges, and explain why Iceland rises above sea level while most of the Mid-Atlantic Ridge remains deep underwater.",
        hints: [
          "Link constructive crust creation at mid-ocean ridges with crust destruction at destructive subduction margins.",
          "State explicitly that global creation and destruction balance out over geological time.",
          "Note that almost all of the 16,000 km Mid-Atlantic Ridge lies ~2,500 m below sea level.",
          "Identify the extra geological feature sitting beneath Iceland (a mantle hotspot) that boosts magma volume.",
        ],
        modelAnswer:
          "Earth's surface area remains constant because new basaltic oceanic crust constructed along constructive mid-ocean ridges is balanced over geological time by old, dense oceanic crust being destroyed and recycled into the mantle through subduction at destructive trenches. Along almost all of the 16,000 km Mid-Atlantic Ridge, normal decompression melting builds thinner oceanic crust that stays roughly 2,500 m below sea level. Iceland emerges as dry land because it sits directly above BOTH the diverging constructive boundary AND a stationary mantle hotspot plume. That combined magma supply piles much thicker basaltic rock upward until volcanic islands break the Atlantic surface.",
        markScheme: [
          { point: "Explains new crust created at constructive ridges is balanced by old oceanic crust destroyed via subduction at destructive trenches", keywords: ["balanced", "destroyed", "subduction", "trenches"] },
          { point: "Notes most of the 16,000 km Mid-Atlantic Ridge stays deep (~2,500 m) underwater", keywords: ["2,500", "underwater", "16,000", "thinner"] },
          { point: "Identifies that Iceland sits on BOTH a constructive margin and a mantle hotspot plume", keywords: ["hotspot", "plume", "both"] },
          { point: "Links extra combined magma output to thicker basaltic crust building above sea level", keywords: ["extra", "thicker", "combined", "basaltic"] },
        ],
        commonError: "Saying Earth does not grow because erosion wears down mountains, or claiming Iceland sits above sea level because it is made of buoyant continental granite.",
      },
    ],
  },

  // =========================================================================
  // PAPER P4 — Written Paper 4: Subduction, Collision, Hotspots & Global Patterns
  // =========================================================================
  {
    id: "plate-tectonics-margins-p4",
    title: "Written Paper 4 — Subduction, Hotspots & Global Tectonic Patterns",
    questions: [
      {
        id: "plate-tectonics-margins-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "destructive-collision",
        marks: 2,
        question: "State two landforms created when two oceanic plates converge and the older slab subducts beneath the younger one, giving one named real-world example.",
        hints: [
          "Recall what forms where the older, denser oceanic slab bends steeply downward.",
          "Name the curved chain of volcanoes built on the overriding oceanic plate and cite Japan, Indonesia, or the Mariana Islands.",
        ],
        modelAnswer:
          "When an older, denser oceanic plate subducts beneath a younger oceanic plate, it forms a deep V-shaped ocean trench alongside a curved volcanic island arc built by rising magma. Famous real-world examples include Japan, Indonesia, and the Mariana Islands (beside the Mariana Trench).",
        markScheme: [
          { point: "Names both landforms: deep ocean trench and curved volcanic island arc", keywords: ["trench", "island arc"] },
          { point: "Gives a valid named example (Japan, Indonesia, or Mariana Islands)", keywords: ["japan", "indonesia", "mariana"] },
        ],
        commonError: "Writing 'fold mountains like the Himalayas'—continental fold belts require continental crust, whereas oceanic–oceanic subduction builds volcanic island arcs.",
      },
      {
        id: "plate-tectonics-margins-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "global-hazard-distribution",
        marks: 2,
        question: "Define the Pacific Ring of Fire, stating its approximate length and its share of global active volcanoes and earthquakes.",
        hints: [
          "Describe its shape and location bordering the Pacific Ocean plate margins.",
          "Include the key figures: ~40,000 km long, ~75% of active volcanoes (over 450), and ~80–90% of earthquakes.",
        ],
        modelAnswer:
          "The Pacific Ring of Fire is a 40,000 km horseshoe-shaped belt of active plate boundaries encircling the Pacific Ocean where the Pacific, Nazca, Cocos, and Philippine Sea plates meet surrounding plates. It hosts roughly 75% of the world's active volcanoes (over 450) and generates about 80–90% of global earthquakes.",
        markScheme: [
          { point: "Describes a ~40,000 km horseshoe-shaped belt of plate margins encircling the Pacific Ocean", keywords: ["40,000", "horseshoe", "encircling", "plate boundaries"] },
          { point: "States accurate hazard proportions: ≈ 75% of active volcanoes (>450) and ≈ 80–90% of earthquakes", keywords: ["75%", "450", "80", "90%"] },
        ],
        commonError: "Swapping the percentages (writing 75% of earthquakes and 90% of volcanoes) or describing it simply as 'a circle in the Pacific Ocean' without naming plate boundaries.",
      },
      {
        id: "plate-tectonics-margins-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "destructive-collision",
        marks: 3,
        question: "Explain how flux melting produces explosive magma above a descending oceanic plate, and explain why the resulting volcanoes typically sit 100–200 km inland from the trench.",
        hints: [
          "Explain the chemical role of trapped seawater released from the wet subducting slab (like salt on icy roads).",
          "Describe why the resulting magma becomes sticky (viscous) and traps volcanic gases as it rises through continental crust.",
          "Connect the diagonal subduction angle to the horizontal distance travelled before the slab reaches melting depth.",
        ],
        modelAnswer:
          "As a wet oceanic slab plunges into hot mantle rock, trapped seawater is squeezed out into the overlying mantle wedge. Just as salt lowers ice's melting point, this water lowers the mantle's melting temperature by hundreds of degrees (flux melting), aided by friction heat. Rising magma mixes with silica-rich continental crust to become thick, viscous, and gas-trapping, erupting explosively. Because the oceanic slab descends at a tilted angle rather than straight down, it travels roughly 100–200 km horizontally before reaching the depth (~100 km) where water drives melting—placing volcanoes far inland from the trench.",
        markScheme: [
          { point: "Explains trapped seawater squeezed from the sinking slab lowers the mantle's melting point", keywords: ["seawater", "water", "lowers", "melting point", "melting temperature"] },
          { point: "Explains resulting magma is thick/viscous and silica-rich, trapping gas to erupt violently", keywords: ["viscous", "silica", "sticky", "gas"] },
          { point: "Links diagonal angled subduction descent to horizontal travel before reaching ~100 km melting depth", keywords: ["angle", "angled", "diagonally", "horizontally", "100 km"] },
        ],
        commonError: "Saying 'friction alone melts the plate right inside the ocean trench', which ignores both water-induced flux melting and the angled slab geometry.",
      },
      {
        id: "plate-tectonics-margins-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "destructive-collision",
        marks: 4,
        question: "Explain how the Himalayan Mountains formed and why marine limestone fossils are found near Mount Everest's summit despite the range having no active volcanoes.",
        hints: [
          "Identify the collision margin between the buoyant Indian and Eurasian continental plates.",
          "Explain why neither plate can subduct (both ≈ 2.7 g/cm³) and connect that directly to the absence of volcanoes.",
          "Explain what happened to ancient seabed sediments from the sea that once lay between India and Eurasia.",
          "Note that ongoing convergence (~4.5 cm/yr) keeps pushing the range upward by a few millimetres each year.",
        ],
        modelAnswer:
          "The Himalayas formed at a continental collision margin where the Indian Plate converged northward into the Eurasian Plate at ~4.5 cm/year. Because both plates are thick, low-density continental crust (≈ 2.7 g/cm³), neither is dense enough to subduct into the mantle. Without wet oceanic crust subducting to trigger flux melting, magma chambers cannot feed active surface volcanoes. Instead, ancient ocean-floor marine sediments (including limestone with sea fossils from the former Tethys Sea) trapped between the two continents were compressed, folded, and thrust skyward—lifting seabed rock to 8,849 m as the peaks still grow ~4–5 mm per year.",
        markScheme: [
          { point: "Identifies continental collision margin between Indian and Eurasian plates", keywords: ["collision", "indian", "eurasian"] },
          { point: "Explains both plates are buoyant (~2.7 g/cm³) so neither subducts", keywords: ["buoyant", "2.7", "neither", "subduct"] },
          { point: "Links absence of subduction/flux melting to zero active volcanoes", keywords: ["flux melting", "magma", "no active", "cannot feed"] },
          { point: "Explains trapped ancient seabed sediments folded and thrust skyward (still rising a few mm/yr)", keywords: ["sediments", "folded", "thrust", "tethys", "seabed"] },
        ],
        commonError: "Calling the Himalayas a destructive subduction margin or claiming explosive volcanoes blasted ocean fossils onto Everest's summit.",
      },
      {
        id: "plate-tectonics-margins-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "destructive-collision",
        marks: 3,
        question: "Explain why the Mariana Trench (10,984 m below sea level) is more than two kilometres deeper than Mount Everest is tall (8,849 m), linking crust age, density, and subduction.",
        hints: [
          "Consider how old the western Pacific oceanic crust is by the time it reaches the Mariana Plate.",
          "Link prolonged cooling over >150 million years to extra contraction and higher density.",
          "Explain how extra-dense lithosphere bends steeply downward under gravity, dragging the seafloor to extreme depths.",
        ],
        modelAnswer:
          "By the time Pacific oceanic basalt reaches the Mariana subduction zone, it is ancient and extra-cold, having cooled and contracted over tens of millions of years away from its mid-ocean ridge. This extreme cooling makes the slab unusually dense compared with younger oceanic crust. Under immense gravitational slab pull, the heavy Pacific plate plunges very steeply downward beneath the Mariana Plate, flexing the seabed down to 10,984 m—over 2 km deeper than Everest's 8,849 m peak.",
        markScheme: [
          { point: "States western Pacific oceanic crust is ancient and extra-cold after long cooling", keywords: ["ancient", "extra-cold", "cooled", "contracted"] },
          { point: "Links cooling to unusually high density compared with younger basalt", keywords: ["unusually dense", "denser", "heavy", "high density"] },
          { point: "Links steep gravity-driven subduction beneath the Mariana Plate to flexing seafloor down to 10,984 m", keywords: ["steeply", "slab pull", "mariana plate", "flexing", "gravity"] },
        ],
        commonError: "Describing an ocean trench as a deep crack pulled apart by diverging plates rather than a downward bend caused by steep oceanic subduction.",
      },
      {
        id: "plate-tectonics-margins-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "global-hazard-distribution",
        marks: 4,
        question: "Use the TEA framework to describe the global distribution of earthquakes, clearly noting one key difference from the distribution of active volcanoes.",
        hints: [
          "Trend: uneven, narrow linear belts along plate margins leaving broad interiors quiet.",
          "Evidence: Pacific Ring of Fire (~80–90% of global quakes, e.g. Japan, Chile, Alaska), Alpide belt (Turkey, Iran, Nepal), and Mid-Atlantic Ridge.",
          "Anomaly: rare intra-plate earthquakes occurring away from plate boundaries (plus occasional distant shaking in quiet interiors like Singapore/Australia).",
          "Key difference from volcanoes: earthquakes strike ALL four margin types, including conservative faults (San Andreas) and collision belts (Himalayas) where volcanoes are missing.",
        ],
        modelAnswer:
          "Trend: Earthquakes are unevenly distributed across Earth, clustering tightly in narrow linear belts along tectonic plate margins while vast plate interiors (such as central Australia, Siberia, and eastern Brazil) remain largely quiet. Evidence: Roughly 80–90% of global earthquakes occur around the Pacific Ring of Fire (including Japan, Indonesia, Chile, and California), alongside another major band along the Alpide belt (Turkey, Iran, Nepal) and mild tremors down the Mid-Atlantic Ridge. Anomaly: Occasional intra-plate tremors still happen inside stable plate interiors far from boundaries. Crucially, unlike volcanoes—which occur only on constructive and destructive margins plus hotspots—earthquakes happen along ALL four margin types, including volcano-free conservative faults (San Andreas) and continental collision belts (Himalayas).",
        markScheme: [
          { point: "Trend: uneven, narrow linear belts along plate margins with quiet plate interiors", keywords: ["linear", "unevenly", "interiors", "plate margins"] },
          { point: "Evidence: cites Pacific Ring of Fire (~80–90%) and named belts/places (Alpide/Himalayas, Mid-Atlantic, Japan, Chile, Nepal)", keywords: ["ring of fire", "80", "alpide", "nepal", "japan", "chile"] },
          { point: "Anomaly: acknowledges rare intra-plate earthquakes away from plate boundaries", keywords: ["intra-plate", "exception", "away from", "occasional"] },
          { point: "Contrasts with volcanoes: earthquakes occur on ALL four margins, including conservative (San Andreas) and collision (Himalayas) margins", keywords: ["all four", "conservative", "collision", "san andreas", "himalayas"] },
        ],
        commonError: "Describing only the Pacific Ring of Fire without mentioning the Alpide/Mid-Atlantic belts, forgetting an Anomaly, or failing to state the key all-four-margins difference from volcanoes.",
      },
      {
        id: "plate-tectonics-margins-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "global-hazard-distribution",
        marks: 3,
        question: "Explain why active volcanoes occur along the Mediterranean section of the Alpide belt (Italy and Greece) yet are absent further east along the Himalayan section (Nepal and Tibet).",
        hints: [
          "Recognise that the Alpide belt stretches from southern Europe through Turkey and Iran to Nepal and Tibet.",
          "Explain what type of crust still subducts beneath Italy and Greece to generate magma.",
          "Contrast that with the purely continental Indian–Eurasian collision in Nepal and Tibet.",
        ],
        modelAnswer:
          "Although the entire Alpide belt experiences intense earthquakes from northward plate convergence, the crust types meeting along it differ. In the Mediterranean section (Italy and Greece), small remnants of dense oceanic slabs still subduct beneath overriding plates, releasing trapped seawater to trigger flux melting and feed active volcanoes. Further east in Nepal and Tibet, oceanic crust has already disappeared so two thick, buoyant continental plates (Indian and Eurasian) collide directly—preventing subduction and leaving the Himalayas with zero active volcanoes.",
        markScheme: [
          { point: "Explains small oceanic slabs still subduct in the Mediterranean (Italy/Greece)", keywords: ["oceanic", "subduct", "remnants", "small"] },
          { point: "Links oceanic subduction to water-driven flux melting feeding Mediterranean volcanoes", keywords: ["flux melting", "magma", "seawater", "melting"] },
          { point: "Contrasts Nepal/Tibet as pure continental–continental collision (Indian & Eurasian) with no subduction and zero volcanoes", keywords: ["continental", "collision", "buoyant", "zero", "indian"] },
        ],
        commonError: "Assuming the entire Alpide belt has uniform geology—either claiming the Himalayas have active volcanoes or claiming southern Europe has none.",
      },
      {
        id: "plate-tectonics-margins-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "global-hazard-distribution",
        marks: 4,
        question: "Explain how geologists use the Hawaiian Islands chain—including Big Island, Kauaʻi, and the submarine volcano Kamaʻehuakanaloa—to deduce both the direction and average speed of the Pacific Plate.",
        hints: [
          "State that the mantle plume remains stationary while the overlying Pacific Plate moves like a conveyor belt.",
          "Order the three named sites by age and compass position (emerging SE Kamaʻehuakanaloa → active Big Island → 5 Myr extinct eroded NW Kauaʻi).",
          "Deduce the compass direction of Pacific Plate drift from youngest to oldest.",
          "Show the speed calculation using Kauaʻi's ~500 km distance and ~5 million year age (≈ 10 cm/yr).",
        ],
        modelAnswer:
          "Because the Hawaiian mantle plume stays stationary near the core–mantle boundary, the overlying Pacific Plate acts like a moving conveyor belt, leaving an age-ordered trail of shield volcanoes. Today, active volcanoes (Kīlauea, Mauna Loa) erupt on Big Island while the submarine volcano Kamaʻehuakanaloa grows 35 km further southeast, whereas Kauaʻi lies ~500 km to the northwest and is ~5 million years old, extinct, and deeply eroded. Because progressively older islands trail northwest away from the active southeast end, geologists deduce that the Pacific Plate is drifting northwest. Dividing Kauaʻi's 500 km distance (50,000,000 cm) by 5,000,000 years yields an average Pacific Plate speed of 10 cm/year.",
        markScheme: [
          { point: "States the mantle plume stays stationary while the overlying plate drifts across it", keywords: ["stationary", "conveyor", "drifts", "fixed"] },
          { point: "Sequences SE-to-NW ages: emerging Kamaʻehuakanaloa and active Big Island (SE) vs ~5 Myr extinct eroded Kauaʻi (NW)", keywords: ["southeast", "extinct", "eroded", "5 million", "active"] },
          { point: "Deduces northwest plate motion from the line pointing from youngest/active toward oldest islands", keywords: ["northwest", "direction", "trail"] },
          { point: "Demonstrates speed calculation cleanly: 500 km ÷ 5 Myr = 10 cm/year (using 50,000,000 cm ÷ 5,000,000 yr)", keywords: ["500", "10 cm", "50,000,000"] },
        ],
        commonError: "Reversing the compass direction to southeast by wrongly assuming the hotspot plume moves northwest beneath a stationary Pacific Plate.",
      },
      {
        id: "plate-tectonics-margins-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "destructive-collision",
        marks: 5,
        question: "Compare composite volcanoes at destructive margins with shield volcanoes at constructive margins across tectonic setting, magma properties, gas behaviour, slope shape, and named real-world examples.",
        hints: [
          "Contrast the tectonic melting mechanism (subduction flux melting vs rifting decompression melting).",
          "Contrast magma viscosity and silica content (thick viscous silica-rich vs runny low-viscosity basaltic).",
          "Contrast gas behaviour and eruption violence (trapped pressurised gas → explosive vs escaping gas → effusive).",
          "Contrast landform profile (steep alternating ash and lava cone vs broad gentle slopes).",
          "Provide accurate named examples for both (e.g. Andes/Cotopaxi/Japan vs Iceland/Mid-Atlantic Ridge).",
        ],
        modelAnswer:
          "Composite volcanoes form at destructive subduction margins via water-driven flux melting above a sinking oceanic slab, whereas shield volcanoes form at constructive divergent margins via decompression melting as plates pull apart. Magma at destructive margins mixes with continental rock to become thick, sticky (high-viscosity), and silica-rich, whereas constructive margins erupt runny, low-viscosity basaltic magma. Consequently, composite magma traps expanding gas bubbles until immense pressure blasts violently upward, while shield magma lets gases escape freely in calmer effusive lava flows. In shape, sticky lava cooling quickly near the vent alongside ash layers builds steep-sided composite cones, whereas fast-flowing fluid basalt spreads widely into broad, gently sloping shield profiles. Classic examples are Mount Cotopaxi in the Andes (or Mount Fuji in Japan) for composite volcanoes, compared with Iceland's shield volcanoes along the Mid-Atlantic Ridge.",
        markScheme: [
          { point: "Contrasts tectonic melting process: destructive subduction flux melting vs constructive rifting decompression melting", keywords: ["flux melting", "decompression", "subduction", "pull apart"] },
          { point: "Contrasts magma properties: thick viscous silica-rich vs runny low-viscosity basaltic", keywords: ["viscous", "silica", "runny", "basaltic"] },
          { point: "Contrasts gas and eruption style: trapped gas/explosive vs free gas escape/effusive", keywords: ["traps", "explosive", "escape", "effusive"] },
          { point: "Contrasts cone profile: steep alternating ash/lava sides vs broad gentle slopes", keywords: ["steep", "ash", "gentle", "broad", "wide"] },
          { point: "Gives valid named examples for both (e.g. Andes/Cotopaxi/Fuji/Japan vs Iceland/Mid-Atlantic Ridge)", keywords: ["andes", "cotopaxi", "fuji", "iceland", "mid-atlantic"] },
        ],
        commonError: "Describing only shape without linking silica/viscosity → gas trapping → eruption violence, or giving vague examples like 'America' instead of precise locations.",
      },
      {
        id: "plate-tectonics-margins-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "global-hazard-distribution",
        marks: 6,
        question: "Assess the extent to which a country's tectonic hazard risk depends on the exact type of plate margin it sits near, rather than simply whether it lies near any boundary at all. Use named examples across at least three margin types plus a non-boundary location.",
        hints: [
          "Examine destructive margins (e.g. Japan, Chile/Andes): double hazard of M9.0+ megathrust quakes and violent composite eruptions.",
          "Contrast conservative (California, San Andreas) and collision (Nepal, Himalayas) margins: catastrophic shallow earthquakes (e.g. Nepal 2015 M7.8, San Francisco 1906 M7.9) yet zero active volcanoes.",
          "Contrast constructive margins (Iceland): frequent effusive basaltic lava flows alongside milder shallow earthquakes.",
          "Evaluate non-boundary exceptions: intra-plate hotspots (Hawaii, Yellowstone) face severe volcanism far from margins, while quiet interiors (central Australia, Singapore) face minimal direct ruptures though Singapore still experiences distant Sumatran wave sway.",
          "Finish with a clear, justified overall judgement weighing boundary proximity against specific boundary type.",
        ],
        modelAnswer:
          "Whether a country sits near a plate boundary strongly predicts high tectonic activity overall—roughly 75% of active volcanoes and 80–90% of earthquakes cluster along plate margins such as the Pacific Ring of Fire. However, the exact type of margin dramatically transforms the nature and severity of risk. Countries on destructive subduction margins such as Japan and Chile face a deadly dual threat of giant M9.0+ megathrust earthquakes and violent explosive composite volcanoes. By contrast, populations on collision margins like Nepal (2015, M7.8) or conservative margins like California's San Andreas Fault (San Francisco 1906, M7.9) confront devastating shallow earthquakes yet face zero risk from active volcanoes because neither subduction nor rifting occurs. Meanwhile, Iceland on the constructive Mid-Atlantic Ridge experiences frequent effusive runny basalt eruptions alongside generally milder, shallow stretching tremors. Finally, non-boundary locations prove proximity alone is not the whole story: Hawaii sits 3,500 km inside the Pacific Plate yet experiences active shield eruptions (Kīlauea, Mauna Loa) over a stationary mantle plume, whereas interior locations like central Australia and Singapore avoid direct ruptures—even though Singapore's tall towers still feel gentle swaying from distant Sumatran megathrust waves. Overall, while sitting on a boundary sharply raises baseline hazard exposure, the specific margin type (plus rare hotspots) decisively controls which hazards occur and how violent they are.",
        markScheme: [
          { point: "Acknowledges general boundary concentration with data (e.g. Ring of Fire ~75% volcanoes / ~80–90% earthquakes)", keywords: ["ring of fire", "75%", "80", "90%"] },
          { point: "Analyses destructive margins with named example (Japan/Chile/Andes): megathrust quakes AND explosive composite volcanoes", keywords: ["destructive", "megathrust", "composite", "japan", "chile"] },
          { point: "Contrasts conservative (San Andreas / 1906) and/or collision (Nepal 2015 / Himalayas): devastating shallow quakes with zero active volcanoes", keywords: ["nepal", "san andreas", "collision", "conservative", "zero"] },
          { point: "Contrasts constructive margins (Iceland / Mid-Atlantic): effusive runny basalt eruptions and milder shallow tremors", keywords: ["iceland", "constructive", "effusive", "milder"] },
          { point: "Evaluates non-boundary exceptions: intra-plate hotspot volcanism (Hawaii/Yellowstone) and/or quiet interiors with far-field effects (Australia/Singapore)", keywords: ["hawaii", "hotspot", "singapore", "australia", "plume"] },
          { point: "Reaches a clear, balanced evaluative conclusion weighing boundary proximity against exact boundary type", keywords: ["overall", "decisively", "however", "transforms", "controls"] },
        ],
        commonError: "Listing plate margin definitions descriptively without explicitly evaluating how hazard type and violence change—or forgetting to include a non-boundary case study like Hawaii or Singapore.",
      },
    ],
  },
];
