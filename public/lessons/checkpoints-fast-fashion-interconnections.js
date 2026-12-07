/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'fast-fashion-interconnections';
  var TTS_LANG = 'en-GB';
  var CP = {
  "cold": {
    "title": "The $15 World Tour",
    "words": [
      [
        "Fast fashion",
        "Rapid, cheap clothing production driving frequent purchases and quick disposal."
      ],
      [
        "Microplastic fibres",
        "Tiny synthetic plastic strands shed from clothes during laundry washes."
      ],
      [
        "Choropleth map",
        "Thematic map shading areas by rate or density on a colour scale."
      ],
      [
        "Percentage change",
        "Difference divided by the original Old value, multiplied by 100."
      ],
      [
        "Virtual water",
        "Hidden freshwater embedded across farming, dyeing and producing a garment."
      ]
    ],
    "qs": [
      {
        "q": "Why does switching from cotton to virgin polyester NOT automatically solve fast fashion's environmental footprint?",
        "o": [
          "Polyester requires more desert river irrigation than conventional cotton",
          "Polyester is made from crude oil (CO₂), sheds marine microplastic fibres and takes 200+ years to decay",
          "Polyester can only be manufactured in high-income countries",
          "Polyester dissolves immediately during cold-water laundry washes"
        ],
        "a": 1,
        "e": "Polyester saves cotton irrigation water, but it comes from crude oil (fossil CO₂), sheds marine microfibres when washed, and takes over 200 years to break down."
      },
      {
        "q": "If global clothing output doubles from 50 billion to 100 billion garments, what is the true percentage increase?",
        "o": [
          "+50%",
          "+75%",
          "+100%",
          "+200%"
        ],
        "a": 2,
        "e": "Percentage change always divides by the ORIGINAL (Old) value: ((100 − 50) ÷ 50) × 100 = +100%."
      }
    ]
  },
  "chains": {
    "title": "Globalisation & garment supply chains",
    "words": [
      [
        "Globalisation",
        "Growing interconnection and interdependence of places through trade, tech and TNCs."
      ],
      [
        "Transnational Corporation (TNC)",
        "Giant company operating design, manufacturing and retail across multiple countries."
      ],
      [
        "Spatial division of labour",
        "Splitting production stages worldwide where each step is cheapest or most profitable."
      ],
      [
        "Containerisation",
        "Standardised steel intermodal containers slashing port delays and sea-freight costs."
      ],
      [
        "Footloose capital",
        "TNCs rapidly shifting orders between supplier countries to keep factory costs thin."
      ],
      [
        "Micro-seasons",
        "Fast-fashion cycle dropping up to 52 new clothing collections every year."
      ]
    ],
    "qs": [
      {
        "q": "A fast-fashion jacket retails in Singapore for $40, and the factory stitcher receives 2.5% of the retail price. How much does the stitcher earn per jacket?",
        "o": [
          "$0.40",
          "$1.00",
          "$2.50",
          "$10.00"
        ],
        "a": 1,
        "e": "Convert 2.5% to 0.025 and multiply by $40: 0.025 × $40 = $1.00 per jacket (doubling pay to $2.00 would add only $1.00 to the price)."
      },
      {
        "q": "How did standardised shipping containers (TEUs) accelerate long-distance garment outsourcing?",
        "o": [
          "They allow containers to move seamlessly between ships, cranes, trains and lorries, cutting freight to cents per shirt",
          "They automatically dye and stitch raw cotton while crossing the ocean",
          "They guarantee factory workers at least 50% of a garment's retail price",
          "They restrict global clothing trade exclusively to overland railways"
        ],
        "a": 0,
        "e": "Intermodal steel containers move between ships, cranes, trains and lorries without unpacking individual boxes, slashing freight to pennies per garment."
      }
    ]
  },
  "impacts": {
    "title": "Environmental & social impacts",
    "words": [
      [
        "Aral Sea disaster",
        "Central Asian lake that shrank ~90% after rivers were diverted for cotton."
      ],
      [
        "Toxic textile dyes",
        "Untreated azo dyes and heavy metals causing ~20% of industrial water pollution."
      ],
      [
        "Rana Plaza (2013)",
        "Dhaka factory collapse on 24 April 2013 killing 1,134 garment workers."
      ],
      [
        "Multiplier effect",
        "Local wages spent on shops, schools and services boosting wider development."
      ],
      [
        "Textile landfill",
        "Exported unsold and charity waste piling up in Atacama and Accra."
      ]
    ],
    "qs": [
      {
        "q": "A teenager buys 8 cotton T-shirts (2,700 L each) and 2 pairs of jeans (7,500 L each). What is the total virtual water footprint?",
        "o": [
          "10,200 litres",
          "21,600 litres",
          "36,600 litres",
          "54,000 litres"
        ],
        "a": 2,
        "e": "8 × 2,700 = 21,600 L for T-shirts, plus 2 × 7,500 = 15,000 L for jeans, totalling 36,600 litres (over 33 years of drinking water at 3 L/day)."
      },
      {
        "q": "Why do ethical geographers oppose a blanket boycott of all garments made in Bangladesh despite tragedies like Rana Plaza?",
        "o": [
          "Because Bangladesh exports zero clothing to high-income countries",
          "Because the sector employs >4 million people (mostly women) and generates >80% of Bangladesh's export earnings",
          "Because all Bangladesh factories already pay workers 60% of the retail price",
          "Because garment dyeing produces no wastewater pollution in Dhaka"
        ],
        "a": 1,
        "e": "A total boycott would push millions of workers into deeper poverty; ethical pressure targets living wages, transparency and legally binding safety accords."
      }
    ]
  },
  "solutions": {
    "title": "Sustainable & circular fashion",
    "words": [
      [
        "Slow fashion",
        "Buying fewer durable, timeless garments and wearing each item much longer."
      ],
      [
        "Cost per wear",
        "Garment price divided by total times worn; durable items win over time."
      ],
      [
        "Upcycling",
        "Transforming discarded fabric into higher-value designs rather than rags."
      ],
      [
        "Fairtrade Cotton",
        "Certification guaranteeing farmers a minimum price plus a community premium."
      ],
      [
        "Greenwashing",
        "Misleading eco-friendly marketing hiding unchanged high-volume polluting practices."
      ],
      [
        "Extended Producer Responsibility",
        "Laws making brands legally and financially responsible for garment end-of-life waste."
      ]
    ],
    "qs": [
      {
        "q": "Maya buys a $12 shirt and wears it 4 times; Ravi buys a durable $48 shirt and wears it 60 times. How do their costs per wear compare?",
        "o": [
          "Maya pays $3.00/wear while Ravi pays $0.80/wear — Ravi is nearly 4× cheaper per wear",
          "Maya pays $0.80/wear while Ravi pays $3.00/wear",
          "Both pay exactly $1.20 per wear",
          "Maya's shirt has a lower environmental footprint because its sticker price is lower"
        ],
        "a": 0,
        "e": "$12 ÷ 4 = $3.00/wear for Maya, whereas $48 ÷ 60 = $0.80/wear for Ravi — nearly 4× cheaper and over 90% smaller footprint."
      },
      {
        "q": "Brand X launches a tiny 50-shirt 'Conscious Line' using 20% recycled polyester while releasing 1,000 new weekly styles and hiding factory lists. What is this?",
        "o": [
          "Extended Producer Responsibility (EPR)",
          "A legally binding safety accord",
          "Closed-loop Fairtrade certification",
          "Greenwashing"
        ],
        "a": 3,
        "e": "Highlighting a tiny 'eco' capsule to distract from massive linear overproduction and secret supply chains is classic greenwashing."
      }
    ]
  },
  "mapsgraphs": {
    "title": "Thematic maps & TEA graph analysis",
    "words": [
      [
        "Proportional symbol map",
        "Map scaling circles or bars to show true totals regardless of land area."
      ],
      [
        "Internal variation",
        "Regional rich-poor differences hidden by one national choropleth average."
      ],
      [
        "Trend (T)",
        "Overall direction or correlation shown across a graph's main pattern."
      ],
      [
        "Evidence (E)",
        "At least two exact values with units from both axes, plus change."
      ],
      [
        "Anomaly (A)",
        "Data point breaking the main trend, quoted with its exact value."
      ]
    ],
    "qs": [
      {
        "q": "Which map type best shows total US$ billions of garment trade for small-area hubs like Singapore or Bangladesh without area distortion?",
        "o": [
          "A choropleth map shading national averages",
          "A proportional symbol map with circles scaled to total value",
          "A blank outline political map without a key",
          "A scatter graph without labelled axes"
        ],
        "a": 1,
        "e": "Proportional symbol maps scale circles or bars to true total magnitude, so tiny-area trade hubs like Singapore and Bangladesh stand out clearly."
      },
      {
        "q": "On the 2000–2024 global clothing output graph (50 bn in 2000 → 125 bn in 2024, dipping to 80 bn in 2020), what is the Anomaly (A) in a 3-mark TEA answer?",
        "o": [
          "The overall steep upward trend from 2000 to 2024",
          "The +150% increase between 2000 and 2024",
          "The sharp dip in 2020 to 80 billion garments during COVID-19 lockdowns",
          "The label written along the horizontal axis"
        ],
        "a": 2,
        "e": "The Anomaly (A) identifies the outlier breaking the main upward trend — 2020's sharp dip to 80 billion garments during global lockdowns."
      }
    ]
  },
  "numpeel": {
    "title": "Geo-numeracy & PEEL evaluations",
    "words": [
      [
        "N-O-O mnemonic",
        "New minus Old, over Old — always divide by the starting value."
      ],
      [
        "Mean",
        "Sum of all values divided by count; sensitive to extreme outliers."
      ],
      [
        "Median",
        "Middle value once sorted in order; resistant to extreme outliers."
      ],
      [
        "Range",
        "Maximum value minus minimum value, measuring total data spread."
      ],
      [
        "PEEL evaluation",
        "Point, Evidence, Explain, Link across both sides plus a weighed conclusion."
      ]
    ],
    "qs": [
      {
        "q": "A factory's monthly output over 5 months (thousands of shirts) is 40, 44, 48, 36, 52. What are the Mean and the percentage rise from Month 1 (40) to Month 5 (52)?",
        "o": [
          "Mean = 44 thousand; Percentage rise = +30%",
          "Mean = 48 thousand; Percentage rise = +12%",
          "Mean = 44 thousand; Percentage rise = +23%",
          "Mean = 40 thousand; Percentage rise = +52%"
        ],
        "a": 0,
        "e": "Sum = 220, so Mean = 220 ÷ 5 = 44 thousand. Using N-O-O: ((52 − 40) ÷ 40) × 100 = (12 ÷ 40) × 100 = +30%."
      },
      {
        "q": "Four garment workers earn $110, $115, $120 and $125 per month, while one director earns $3,030. Which average best represents typical worker pay, and why?",
        "o": [
          "The Mean ($700), because it includes every single salary evenly",
          "The Range ($2,920), because it shows the director's income clearly",
          "The Median ($120), because it resists distortion from the extreme director outlier",
          "The Mode, because every value appears twice"
        ],
        "a": 2,
        "e": "One $3,030 outlier pulls the Mean up to $700, whereas the Median ($120) stays centred on typical worker pay."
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
