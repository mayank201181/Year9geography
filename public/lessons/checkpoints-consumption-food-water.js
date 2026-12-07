/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'consumption-food-water';
  var TTS_LANG = 'en-GB';
  var CP = {
  "cold": {
    "title": "The Four-Earth Lunchbox",
    "words": [
      [
        "Ecological footprint",
        "Productive land and sea needed to supply resources and absorb CO₂ waste."
      ],
      [
        "Food miles",
        "Distance food travels from farm to plate; transport distance only."
      ],
      [
        "Economic water scarcity",
        "Rain exists in nature, but poverty or missing pipes block safe access."
      ],
      [
        "Physical water scarcity",
        "Arid climate or low rainfall means nature supplies too little water."
      ],
      [
        "NEWater",
        "Ultra-clean reclaimed water serving wafer fabs and topping up Singapore's reservoirs."
      ]
    ],
    "qs": [
      {
        "q": "Why was Ryan wrong to claim local beef has a lower carbon footprint than shipped lentils?",
        "o": [
          "Because container ships run entirely on zero-carbon wind sails",
          "Because beef emits ~60 kg CO₂e/kg versus ~1 kg for lentils, while food miles are only ~6%–10% of food emissions",
          "Because lentils cannot be grown outside tropical climates",
          "Because local food always requires heated glasshouses year-round"
        ],
        "a": 1,
        "e": "What you eat and how it is produced dwarf transport distance: beef emits ~60 kg CO₂e/kg while food miles are only ~6%–10% of global food emissions."
      },
      {
        "q": "Why do millions in the Democratic Republic of the Congo lack safe tap water despite >1,500 mm of annual rainfall?",
        "o": [
          "Because equatorial rainfall evaporates before reaching rivers",
          "Because desalination plants are banned across Central Africa",
          "Because it suffers economic water scarcity — lacking pipes, treatment plants and funding",
          "Because its freshwater is entirely frozen in mountain glaciers"
        ],
        "a": 2,
        "e": "Wet regions like the DRC suffer economic water scarcity: abundant water exists in nature, but poverty and weak infrastructure block safe access."
      }
    ]
  },
  "footprint": {
    "title": "Footprints, overshoot & circular economy",
    "words": [
      [
        "Biocapacity",
        "Nature's capacity to regenerate biological resources (~1.6 gha per person globally)."
      ],
      [
        "Ecological deficit",
        "When a country's ecological footprint exceeds its natural biocapacity."
      ],
      [
        "Earth Overshoot Day",
        "Calendar date when annual human demand passes Earth's yearly regenerative limit."
      ],
      [
        "Linear economy",
        "Take, make, use, dispose model creating rapid landfill and e-waste."
      ],
      [
        "Circular economy",
        "Designing waste out by refusing, reducing, repairing, reusing, remanufacturing, then recycling."
      ],
      [
        "E-waste",
        "Discarded electronics whose informal burning releases toxic lead, dioxins and heavy metals."
      ]
    ],
    "qs": [
      {
        "q": "Country X has an ecological footprint of 4.8 gha/person and local biocapacity of 1.2 gha/person (global biocapacity = 1.6 gha/person). What are its ecological deficit and Earths needed?",
        "o": [
          "Ecological deficit = 3.6 gha/person; 3 Earths needed",
          "Ecological deficit = 6.0 gha/person; 4 Earths needed",
          "Ecological deficit = 3.2 gha/person; 2.5 Earths needed",
          "Ecological deficit = 3.6 gha/person; 4 Earths needed"
        ],
        "a": 0,
        "e": "Deficit = 4.8 − 1.2 = 3.6 gha/person. Earths needed = 4.8 ÷ 1.6 = 3 Earths."
      },
      {
        "q": "A school replaces 120 working laptops after three years because their batteries hold less charge. Which response best climbs the circular hierarchy?",
        "o": [
          "Export all 120 laptops to an informal scrapyard for copper burning",
          "Send the laptops directly to offshore landfill to save maintenance costs",
          "Crush all 120 laptops immediately to recycle the plastic casings",
          "Replace only the worn lithium-ion batteries to extend life, then refurbish and reuse before recycling"
        ],
        "a": 3,
        "e": "A circular economy prioritises repair and reuse to preserve embodied energy, water and minerals before end-of-life recycling."
      }
    ]
  },
  "foodmiles": {
    "title": "Food security & the food miles myth",
    "words": [
      [
        "Food security (FAO)",
        "All people, at all times, having safe, nutritious food access (A-A-U-S)."
      ],
      [
        "A-A-U-S pillars",
        "Availability, Access, Utilisation and Stability of food supplies."
      ],
      [
        "Methane (CH₄)",
        "Potent greenhouse gas from cattle digestion driving beef's ~60 kg CO₂e/kg."
      ],
      [
        "Air freight",
        "Flying delicate perishables; emits ~50× more CO₂ per tonne-km than ships."
      ],
      [
        "Container shipping",
        "Highly carbon-efficient ocean transport for seasonal crops and grains."
      ]
    ],
    "qs": [
      {
        "q": "Why do Spanish field-grown tomatoes trucked 1,600 km to London in January usually have a lower carbon footprint than British tomatoes grown 40 km away?",
        "o": [
          "Because Spanish lorries burn zero fossil fuels on highways",
          "Because British soil releases methane when tomatoes grow",
          "Because heating British glasshouses with gas in winter burns far more fossil fuel than trucking sun-grown crops",
          "Because food miles exclude road transport inside Europe"
        ],
        "a": 2,
        "e": "Food miles only measure distance; heating winter glasshouses burns far more fossil fuel than trucking open-field Spanish tomatoes 1,600 km."
      },
      {
        "q": "A school canteen swaps 10 kg of local beef (60 kg CO₂e/kg) for 10 kg of shipped lentils from 8,000 km away (1.2 kg CO₂e/kg). How much CO₂e is saved?",
        "o": [
          "120 kg CO₂e saved",
          "588 kg CO₂e saved (a 98% cut)",
          "600 kg CO₂e saved",
          "58.8 kg CO₂e saved"
        ],
        "a": 1,
        "e": "Local beef = 10 × 60 = 600 kg CO₂e; shipped lentils = 10 × 1.2 = 12 kg CO₂e. Saving = 600 − 12 = 588 kg CO₂e (98% cut)."
      }
    ]
  },
  "sgfood": {
    "title": "Singapore's high-tech food resilience",
    "words": [
      [
        "Singapore '30 by 30'",
        "2019 SFA goal for 30% local nutritional needs by 2030."
      ],
      [
        "Singapore Food Story 2",
        "Nov 2025 update targeting 20% fibre and 30% protein locally by 2035."
      ],
      [
        "Hydroponics & aeroponics",
        "Soilless vertical farming in nutrient water or mist using 90% less water."
      ],
      [
        "Closed aquaculture",
        "Enclosed recirculating fish tanks shielding seafood from algae blooms and oil spills."
      ],
      [
        "Alternative proteins",
        "Plant-based and precision-fermentation foods needing tiny land and water footprints."
      ]
    ],
    "qs": [
      {
        "q": "Under 'Singapore Food Story 2' (November 2025), which 2035 local production targets replaced the original '30 by 30' goal?",
        "o": [
          "20% of fibre (vegetables, beansprouts, mushrooms) and 30% of protein (eggs, seafood) produced locally",
          "100% of rice and beef produced locally on rooftop farms",
          "50% of all calories imported from a single neighbouring country",
          "30% of fibre and 10% of dairy produced locally by 2030"
        ],
        "a": 0,
        "e": "In November 2025, 'Singapore Food Story 2' replaced '30 by 30' with 2035 targets of 20% local fibre and 30% local protein."
      },
      {
        "q": "What is a major challenge of scaling up indoor LED vertical farms in Singapore?",
        "o": [
          "They require ten times more land than traditional open fields",
          "They cannot grow leafy greens during the monsoon season",
          "They use more freshwater per kilogram than flooded fields",
          "LED grow-lights and climate control consume heavy electricity, making local produce pricier than imports"
        ],
        "a": 3,
        "e": "Vertical farms achieve high yields per m² with up to 90% less water, but high electricity demand makes local greens costlier than cheap imports."
      }
    ]
  },
  "scarcity": {
    "title": "Freshwater, scarcity & virtual water",
    "words": [
      [
        "Accessible freshwater",
        "Less than 1% (~0.3%) of freshwater is readily accessible in surface rivers."
      ],
      [
        "Water stress",
        "Renewable freshwater falling below 1,700 cubic metres per person per year."
      ],
      [
        "Water scarcity",
        "Renewable freshwater dropping below 1,000 m³/person/year (absolute scarcity below 500 m³)."
      ],
      [
        "Virtual water",
        "Hidden supply-chain freshwater embedded in food and goods (~15,400 L/kg beef)."
      ],
      [
        "Transboundary river",
        "Major river basin crossing international borders, such as the Nile or Mekong."
      ],
      [
        "Salinisation",
        "Salt build-up damaging downstream soils or water when river flows shrink."
      ]
    ],
    "qs": [
      {
        "q": "A meal includes 0.25 kg of beef (15,400 L/kg), 0.2 kg of rice (2,500 L/kg) and one cup of coffee (140 L). What is its total virtual water footprint?",
        "o": [
          "2,640 litres",
          "3,990 litres",
          "4,490 litres",
          "18,040 litres"
        ],
        "a": 2,
        "e": "Beef = 0.25 × 15,400 = 3,850 L; rice = 0.2 × 2,500 = 500 L; coffee = 140 L. Total = 3,850 + 500 + 140 = 4,490 litres."
      },
      {
        "q": "Why does Ethiopia's Grand Ethiopian Renaissance Dam (GERD) spark transboundary tension with downstream Egypt?",
        "o": [
          "Because Egypt exports hydroelectric power upstream to Ethiopia",
          "Because Egypt relies on the Nile for over 90% of its freshwater and fears reduced flows, crop failure and salinisation",
          "Because the dam turns Nile water into ocean saltwater upstream",
          "Because Egypt receives over 2,400 mm of tropical rainfall every year"
        ],
        "a": 1,
        "e": "Egypt relies on the River Nile for >90% of its freshwater, so upstream damming raises serious fears of shrinking flow, crop loss and salinisation."
      }
    ]
  },
  "sgtaps": {
    "title": "Singapore's Four National Taps",
    "words": [
      [
        "Four National Taps (L-I-N-D)",
        "Local Catchment, Imported Water (Johor), NEWater and Desalinated Water."
      ],
      [
        "Marina Barrage",
        "2008 350 m dam providing reservoir supply, tidal flood control and recreation."
      ],
      [
        "1962 Water Agreement",
        "Treaty supplying up to 250 MGD from Johor River until 2061."
      ],
      [
        "NEWater stages (M-R-U)",
        "Microfiltration, then Reverse Osmosis, then Ultraviolet (UV) disinfection."
      ],
      [
        "Desalination",
        "Purifying seawater via reverse osmosis; drought-proof but energy-intensive with salty brine."
      ],
      [
        "WELS & 130 L target",
        "Water efficiency ticks and pricing cutting home use toward 130 L/person/day by 2030."
      ]
    ],
    "qs": [
      {
        "q": "Why does Singapore plan for NEWater (~55%) to supply a larger share than Desalination (~30%) by 2060?",
        "o": [
          "Treated used water has far less dissolved salt than seawater, cutting reverse-osmosis energy use and avoiding salty brine",
          "Desalination stops working whenever tropical rainfall increases",
          "NEWater skips Reverse Osmosis and uses only sand filters",
          "Singapore has no access to surrounding seawater along its coast"
        ],
        "a": 0,
        "e": "Reclaimed used water is far less salty than seawater, so NEWater uses much less electricity and avoids concentrated ocean brine discharge."
      },
      {
        "q": "A Singapore household of 4 people cuts daily water use from 145 to 130 L/person/day with WELS showerheads. How many litres do they save in 30 days?",
        "o": [
          "450 litres",
          "600 litres",
          "1,200 litres",
          "1,800 litres"
        ],
        "a": 3,
        "e": "Saving per person = 145 − 130 = 15 L/day; for 4 people = 60 L/day; over 30 days = 60 × 30 = 1,800 litres."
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
