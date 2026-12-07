/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'plate-tectonics-margins';
  var TTS_LANG = 'en-GB';
  var CP = {
  "cold": {
    "title": "The Volcano on Mount Everest",
    "words": [
      [
        "Tectonic plate",
        "A giant rigid slab of lithosphere drifting slowly across Earth's surface."
      ],
      [
        "Collision margin",
        "Two buoyant continental plates crashing upward into fold mountains without volcanoes."
      ],
      [
        "Conservative margin",
        "Two plates sliding sideways past each other, causing earthquakes without volcanoes."
      ],
      [
        "Mantle",
        "Earth's mostly solid silicate layer that flows slowly like warm toffee."
      ],
      [
        "Pacific Ring of Fire",
        "A 40,000 km belt around the Pacific rich in volcanoes and earthquakes."
      ]
    ],
    "qs": [
      {
        "q": "Why was Ryan wrong to put erupting volcanoes on Mount Everest and the San Andreas Fault?",
        "o": [
          "Because neither the Himalayas (collision) nor the San Andreas Fault (conservative) produces active volcanoes",
          "Because both locations sit on constructive mid-ocean ridges underwater",
          "Because earthquakes never occur near fold mountains or strike-slip faults",
          "Because volcanoes only ever erupt in the centre of stable continents"
        ],
        "a": 0,
        "e": "Collision margins (Himalayas) and conservative margins (San Andreas Fault) generate powerful earthquakes but zero active volcanoes."
      },
      {
        "q": "What actually decides which crust sinks when oceanic and continental plates meet?",
        "o": [
          "Total thickness, so thick continental crust always sinks first",
          "Density, because thin basaltic oceanic crust is denser than thick continental crust",
          "Surface temperature, because oceans cool rocks below freezing",
          "Plate width, because wider continents are always pulled down by gravity"
        ],
        "a": 1,
        "e": "Oceanic crust is denser (~3.0 g/cm³) than continental crust (~2.7 g/cm³), so denser oceanic crust sinks."
      }
    ]
  },
  "layers": {
    "title": "Inside the Earth & two types of crust",
    "words": [
      [
        "Inner core",
        "Solid iron-nickel centre kept solid by crushing overlying pressure at 5,000–6,000 °C."
      ],
      [
        "Outer core",
        "Liquid iron-nickel layer whose swirling flow generates Earth's magnetic field."
      ],
      [
        "Asthenosphere",
        "Semi-molten, ductile upper mantle zone on which rigid tectonic plates move."
      ],
      [
        "Lithosphere",
        "Brittle crust plus rigid uppermost mantle, broken into moving tectonic plates."
      ],
      [
        "Oceanic crust",
        "Thin, dense (~3.0 g/cm³), young dark basalt crust that can subduct."
      ],
      [
        "Continental crust",
        "Thick, buoyant (~2.7 g/cm³), ancient granite crust that cannot subduct."
      ]
    ],
    "qs": [
      {
        "q": "Why does Earth's inner core remain solid even though its temperature reaches about 5,500 °C?",
        "o": [
          "Iron inside Earth has a much lower density than rock at the surface",
          "Earth's magnetic field freezes the inner core into a permanent crystal",
          "Crushing pressure from over 5,000 km of overlying rock squeezes iron-nickel atoms solid",
          "Cold ocean water sinks down through trenches and cools the centre"
        ],
        "a": 2,
        "e": "Immense overlying pressure forces iron and nickel atoms so tightly together that the inner core stays solid."
      },
      {
        "q": "Why is Pacific oceanic basalt always under 200 million years old while Canadian granite can be 3 billion years old?",
        "o": [
          "Basalt dissolves rapidly in seawater after two hundred million years",
          "Continental granite forms fresh every million years at mid-ocean ridges",
          "Oceanic plates never move, so they erode away completely",
          "Denser oceanic crust subducts and recycles into the mantle, whereas buoyant continental crust stays afloat"
        ],
        "a": 3,
        "e": "Link density → subduction → age: dense basaltic oceanic crust subducts and recycles, while buoyant continental granite survives billions of years."
      }
    ]
  },
  "engines": {
    "title": "Why tectonic plates move & plate math",
    "words": [
      [
        "Radioactive decay",
        "Heat-releasing breakdown inside Earth's core and mantle powering plate motion."
      ],
      [
        "Convection currents",
        "Hotter less-dense mantle rock rising, spreading sideways, cooling, and sinking."
      ],
      [
        "Ridge push",
        "Gravity sliding newly cooled oceanic lithosphere downhill away from elevated ridges."
      ],
      [
        "Slab pull",
        "Cold dense subducting oceanic slab yanking the trailing plate—strongest driving force."
      ],
      [
        "Plate speed shortcut",
        "1 cm/yr for 1 million years equals 10 km (1 km = 100,000 cm)."
      ]
    ],
    "qs": [
      {
        "q": "Which driving force do modern geologists recognise as the single strongest engine of plate motion?",
        "o": [
          "Slab pull, where cold dense oceanic crust sinks steeply and pulls the trailing plate",
          "Ocean tides pulling the continents sideways twice every day",
          "Ridge push alone, because mid-ocean ridges are taller than the Himalayas",
          "Wind friction blowing across the Pacific Ocean surface"
        ],
        "a": 0,
        "e": "Convection currents, ridge push, and slab pull all act together, with slab pull recognised as the strongest force."
      },
      {
        "q": "The Atlantic Ocean widens by 2.5 cm per year. How many kilometres wider does it become in 4 million years?",
        "o": [
          "10 km",
          "100 km",
          "250 km",
          "1,000 km"
        ],
        "a": 1,
        "e": "2.5 cm/yr × 4,000,000 yr = 10,000,000 cm = 100,000 m = 100 km (or shortcut: 2.5 × 4 × 10 km = 100 km)."
      }
    ]
  },
  "divtrans": {
    "title": "Constructive & conservative margins",
    "words": [
      [
        "Constructive margin",
        "Plates pull apart so rising basaltic magma cools into new oceanic crust."
      ],
      [
        "Decompression melting",
        "Pressure dropping beneath thinning lithosphere, causing hot mantle rock to partially melt."
      ],
      [
        "Shield volcano",
        "Broad, gentle-sloped volcano built by runny basaltic lava at constructive margins."
      ],
      [
        "Conservative margin",
        "Plates slide sideways past each other; crust is neither created nor destroyed."
      ],
      [
        "Stick-slip cycle",
        "Jagged plates lock via friction, build pressure, then fracture releasing seismic waves."
      ]
    ],
    "qs": [
      {
        "q": "Which landforms and volcano type form at a constructive margin such as Iceland on the Mid-Atlantic Ridge?",
        "o": [
          "Deep ocean trenches and violent, steep-sided composite volcanoes",
          "Towering continental fold mountains with zero volcanic eruptions",
          "Mid-ocean ridges, rift valleys, and gentle shield volcanoes with runny basaltic lava",
          "Strike-slip fault scarps with powerful earthquakes and no magma"
        ],
        "a": 2,
        "e": "Diverging plates trigger decompression melting, creating new basaltic crust, mid-ocean ridges, rift valleys, and effusive shield volcanoes."
      },
      {
        "q": "Which statement about conservative (transform) margins like California's San Andreas Fault is correct?",
        "o": [
          "Plates must always move in strictly opposite directions to trigger earthquakes",
          "Subducting oceanic slabs melt beneath California to feed active volcanoes",
          "New oceanic basalt crust is constantly constructed along the fault valley",
          "Plates can slide in opposite directions OR the same direction at different speeds, causing shallow quakes and NO volcanoes"
        ],
        "a": 3,
        "e": "Conservative margins conserve crust, can move opposite or same-direction at different speeds, and trigger fierce stick-slip quakes with no volcanoes."
      }
    ]
  },
  "destcoll": {
    "title": "Destructive & collision margins",
    "words": [
      [
        "Subduction",
        "Denser oceanic crust plunging downward into the mantle beneath another plate."
      ],
      [
        "Ocean trench",
        "Deep V-shaped seafloor dip formed where a subducting oceanic slab bends down."
      ],
      [
        "Flux melting",
        "Seawater squeezed from a sinking slab lowering the mantle's melting point."
      ],
      [
        "Composite volcano",
        "Steep-sided explosive stratovolcano fed by thick, sticky, gas-trapping viscous magma."
      ],
      [
        "Benioff zone",
        "Angled friction zone along a sinking slab generating shallow-to-deep megathrust quakes."
      ],
      [
        "Fold mountains",
        "Crust and sediments crumpled upward where tectonic plates converge."
      ]
    ],
    "qs": [
      {
        "q": "Where the oceanic Nazca Plate meets the continental South American Plate, what sequence of features forms?",
        "o": [
          "Oceanic subduction, deep ocean trench, flux melting of viscous magma, explosive composite volcanoes, and Andes fold mountains",
          "Two continental plates crumpling upward with zero ocean trench and zero active volcanoes",
          "Plates pulling apart to build gentle shield volcanoes with runny basaltic lava",
          "Horizontal sliding that creates offset rivers and zero magma generation"
        ],
        "a": 0,
        "e": "At a destructive oceanic-continental margin, denser oceanic crust subducts to form a trench, flux-melted viscous magma, explosive composite volcanoes, and fold mountains."
      },
      {
        "q": "Why do the Himalayas have devastating earthquakes like Nepal 2015 (M7.8) yet NO active volcanoes?",
        "o": [
          "The Himalayas sit far away from any tectonic plate boundary",
          "Two buoyant continental plates collide so neither can subduct to trigger mantle flux melting",
          "The Indian Plate is made of runny basalt that cools before erupting",
          "Oceanic crust sinks so slowly under Tibet that magma freezes underground"
        ],
        "a": 1,
        "e": "Both Indian and Eurasian continental plates (~2.7 g/cm³) are too buoyant to subduct, so crust buckles into fold mountains with quakes but no volcanoes."
      }
    ]
  },
  "global": {
    "title": "Global distribution, TEA & hotspots",
    "words": [
      [
        "TEA framework",
        "Describe maps using Trend (pattern), Evidence (places/numbers), and Anomaly (exceptions)."
      ],
      [
        "Pacific Ring of Fire",
        "40,000 km Pacific horseshoe hosting ~75% of volcanoes and ~80–90% of quakes."
      ],
      [
        "Intra-plate hotspot",
        "Volcanic zone far inside a plate above a stationary superheated mantle plume."
      ],
      [
        "Mantle plume",
        "Fixed rising column of superheated mantle rock burning through a moving plate."
      ],
      [
        "Sunda Plate",
        "Stable tectonic plate whose interior shelters Singapore ~500 km from Sumatra's trench."
      ]
    ],
    "qs": [
      {
        "q": "In the Hawaiian Islands chain, why is Big Island (southeast) actively erupting while Kauaʻi (northwest) is 5 million years old and extinct?",
        "o": [
          "The mantle plume drifts southeast across a completely stationary Pacific Plate",
          "Kauaʻi sits on a conservative fault while Big Island sits on a collision margin",
          "The mantle plume stays stationary while the Pacific Plate drifts northwest, carrying older islands off the magma supply",
          "Ocean waves have cooled Kauaʻi's lava chamber faster than Big Island's"
        ],
        "a": 2,
        "e": "The stationary Hawaiian hotspot acts like a blowtorch beneath the northwest-moving Pacific Plate, building an age-ordered island chain."
      },
      {
        "q": "Extinct Kauaʻi lies 500 km northwest of the active Hawaiian hotspot and is 5 million years old. What is the Pacific Plate's average speed?",
        "o": [
          "1 cm/year",
          "5 cm/year",
          "25 cm/year",
          "10 cm/year"
        ],
        "a": 3,
        "e": "500 km = 50,000,000 cm; dividing by 5,000,000 years gives 10 cm/year (shortcut: 500 ÷ 5 ÷ 10 = 10 cm/year)."
      }
    ]
  }
};

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
