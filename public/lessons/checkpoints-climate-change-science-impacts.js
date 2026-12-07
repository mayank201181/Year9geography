/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'climate-change-science-impacts';
  var TTS_LANG = 'en-GB';
  var CP = {
  "cold": {
    "title": "The Ozone Hole Heater",
    "words": [
      [
        "Weather",
        "Short-term atmospheric conditions measured over hours or days, like a sudden thunderstorm."
      ],
      [
        "Climate",
        "Long-term average pattern of temperature, rainfall, and wind measured over 30+ years."
      ],
      [
        "Ozone depletion",
        "CFC chemicals thinning stratospheric ozone, letting in harmful ultraviolet light — not warming."
      ],
      [
        "Positive feedback",
        "A self-amplifying spiral where initial warming triggers changes causing even faster warming."
      ],
      [
        "Sulphate aerosols",
        "Reflective stratospheric droplets from explosive volcanoes that briefly cool Earth for 1–3 years."
      ]
    ],
    "qs": [
      {
        "q": "Why was Ryan wrong to claim a cool thunderstorm on Orchard Road means global warming has paused?",
        "o": [
          "One thunderstorm is short-term weather, whereas climate change is measured over 30-year global trends",
          "Thunderstorms only happen when global temperatures fall below zero degrees Celsius",
          "Singapore has no climate because it sits near the Equator",
          "Weather lasts thirty years while climate changes every afternoon"
        ],
        "a": 0,
        "e": "Weather is short-term (hours or days); climate is the 30-year average pattern, so one cool storm never disproves global warming."
      },
      {
        "q": "What does the word 'positive' mean in a climate positive feedback loop?",
        "o": [
          "A helpful change that protects Arctic sea ice from melting",
          "A self-amplifying spiral that makes warming accelerate even faster",
          "A process that permanently cools the atmosphere after volcanic eruptions",
          "A rise in stratospheric ozone blocking incoming ultraviolet rays"
        ],
        "a": 1,
        "e": "In science and geography, positive feedback means self-amplifying — NOT good news."
      }
    ]
  },
  "blanket": {
    "title": "Weather, climate & the greenhouse blanket",
    "words": [
      [
        "Short-wave radiation",
        "Incoming visible solar energy passing freely through greenhouse gases to warm Earth."
      ],
      [
        "Long-wave infrared",
        "Outgoing heat radiation emitted by Earth and absorbed by greenhouse gas molecules."
      ],
      [
        "Natural greenhouse effect",
        "Essential heat-trapping blanket adding 33 °C, lifting Earth from −18 °C to +15 °C."
      ],
      [
        "Enhanced greenhouse effect",
        "Extra human-driven warming as added greenhouse gases trap more heat in the troposphere."
      ],
      [
        "Troposphere",
        "Earth's lower atmosphere where extra greenhouse gases trap outgoing infrared heat."
      ]
    ],
    "qs": [
      {
        "q": "Why is Venus (465 °C) hotter than Mercury's sunlit side (430 °C) even though Venus is nearly twice as far from the Sun?",
        "o": [
          "Venus orbits closer to the Sun during half of every year",
          "Venus has giant active volcanoes covering its entire surface in lava",
          "Venus has a crushing 96% CO₂ atmosphere trapping outgoing long-wave infrared heat",
          "Venus has an ozone hole letting extra ultraviolet sunlight strike the ground"
        ],
        "a": 2,
        "e": "Venus's dense 96% CO₂ blanket lets incoming short-wave sunlight in while trapping outgoing long-wave infrared heat."
      },
      {
        "q": "How does the enhanced greenhouse effect differ from the hole in the ozone layer?",
        "o": [
          "The ozone hole traps infrared heat while greenhouse gases let in ultraviolet light",
          "Both are caused by carbon dioxide destroying stratospheric ozone",
          "Neither process involves radiation from the Sun or Earth's surface",
          "Greenhouse gases trap outgoing long-wave infrared heat, whereas CFC ozone depletion lets in UV light"
        ],
        "a": 3,
        "e": "Climate change is driven by GHGs (CO₂, CH₄, N₂O) trapping outgoing infrared heat; ozone depletion is caused by CFCs letting in UV rays."
      }
    ]
  },
  "causes": {
    "title": "Natural vs human causes & CO₂ math",
    "words": [
      [
        "Milankovitch cycles",
        "Slow orbital shape, axial tilt, and wobble shifts pacing ice ages over millennia."
      ],
      [
        "Fossil fuels",
        "Buried coal, oil, and natural gas releasing over 75% of human greenhouse emissions."
      ],
      [
        "Methane (CH₄)",
        "Potent gas from cattle, sheep, and rice paddies — 28–30× stronger than CO₂."
      ],
      [
        "Nitrous oxide (N₂O)",
        "Powerful greenhouse gas from artificial nitrogen fertilisers — about 273× stronger than CO₂."
      ],
      [
        "Carbon sink",
        "Living system like a rainforest that absorbs atmospheric CO₂ through photosynthesis."
      ]
    ],
    "qs": [
      {
        "q": "Give the scientific reason why volcanoes do NOT explain modern global warming since 1750.",
        "o": [
          "Big explosive eruptions cause short-term sulphate aerosol cooling, and volcanoes emit under 1% of human CO₂",
          "Volcanoes emit zero carbon dioxide and only erupt beneath the Pacific Ocean",
          "Volcanic ash absorbs all greenhouse gases permanently out of the troposphere",
          "No major volcanic eruptions have occurred on Earth since 1750"
        ],
        "a": 0,
        "e": "Mount Pinatubo (1991) cooled Earth ~0.5 °C via SO₂ sulphate aerosols, and all volcanoes emit <1% of humanity's annual CO₂."
      },
      {
        "q": "Atmospheric CO₂ rose from 280 ppm in 1750 to 420 ppm in 2024. What is the percentage increase?",
        "o": [
          "33%",
          "50%",
          "140%",
          "67%"
        ],
        "a": 1,
        "e": "Change = 420 − 280 = 140 ppm. Divide by the ORIGINAL 280 ppm: (140 ÷ 280) × 100 = 50%."
      }
    ]
  },
  "evidence": {
    "title": "Ice cores, T-E-A & rising sea levels",
    "words": [
      [
        "Climate proxy",
        "Natural indirect archive like ice cores, tree rings, or bloom diaries revealing past climate."
      ],
      [
        "Ice core",
        "Deep Antarctic ice cylinder preserving 800,000 years of trapped ancient air bubbles."
      ],
      [
        "Thermal expansion",
        "Warming ocean water expanding in volume — driving ~40–50% of global sea-level rise."
      ],
      [
        "Dendrochronology",
        "Reading past climate from annual tree rings — wide for warm/wet, narrow for drought."
      ],
      [
        "Phenology",
        "Study of seasonal biological timing, such as Kyoto's earlier cherry blossom blooms."
      ],
      [
        "TEA framework",
        "Describing graphs using Trend, Evidence (two dated values with units), and Anomaly."
      ]
    ],
    "qs": [
      {
        "q": "Which TWO mechanisms directly drive global mean sea-level rise (20–24 cm since 1900)?",
        "o": [
          "Melting floating Arctic sea ice and heavier equatorial rainfall",
          "Ocean tides pulling water higher and underwater earthquakes",
          "Thermal expansion of warming ocean water AND melting land ice (glaciers and ice sheets)",
          "Volcanic lava displacing seawater and stronger trade winds"
        ],
        "a": 2,
        "e": "Thermal expansion (~40–50%) and melting land ice (~50–60%) directly raise sea level; floating sea ice already displaces its own mass."
      },
      {
        "q": "If global sea level rises at 4.5 mm/year for 50 years, how many centimetres (cm) does it rise?",
        "o": [
          "2.25 cm",
          "4.5 cm",
          "225 cm",
          "22.5 cm"
        ],
        "a": 3,
        "e": "4.5 mm/yr × 50 yrs = 225 mm. Divide by 10 to convert millimetres to centimetres: 225 ÷ 10 = 22.5 cm."
      }
    ]
  },
  "feedbacks": {
    "title": "Feedback loops, oceans & extreme weather",
    "words": [
      [
        "Albedo",
        "How strongly a surface reflects sunlight — fresh ice ~0.85 versus dark ocean ~0.06."
      ],
      [
        "Arctic amplification",
        "Arctic warming 3 to 4 times faster than Earth's average due to ice–albedo feedback."
      ],
      [
        "Permafrost",
        "Ground frozen continuously for 2+ years, storing 1,400–1,600 billion tonnes of carbon."
      ],
      [
        "Coral bleaching",
        "Marine heatwaves (+1–2 °C) forcing corals to expel symbiotic zooxanthellae algae and starve."
      ],
      [
        "Ocean acidification",
        "Dissolved CO₂ forming carbonic acid, lowering ocean pH (8.2 to 8.1) and weakening shells."
      ]
    ],
    "qs": [
      {
        "q": "How do coral bleaching and ocean acidification differ in their root causes?",
        "o": [
          "Coral bleaching is caused by marine heat stress expelling symbiotic algae, whereas acidification is caused by dissolved CO₂ forming carbonic acid",
          "Coral bleaching is caused by dissolved CO₂, whereas acidification is caused solely by warmer seawater",
          "Both are caused by melting floating sea ice lowering ocean salinity",
          "Ocean acidification happens only during tropical cyclones above 26.5 °C"
        ],
        "a": 0,
        "e": "Bleaching is triggered by +1–2 °C heatwaves expelling zooxanthellae algae; acidification is caused by absorbed CO₂ lowering pH."
      },
      {
        "q": "Global average temperature rises by 1.2 °C and the Arctic warms 3.5 times faster. What is the Arctic temperature rise?",
        "o": [
          "2.3 °C",
          "4.2 °C",
          "4.7 °C",
          "3.6 °C"
        ],
        "a": 1,
        "e": "Arctic warming = 1.2 °C × 3.5 = 4.2 °C, amplified by the ice–albedo positive feedback loop."
      }
    ]
  },
  "people": {
    "title": "Climate injustice: four places compared",
    "words": [
      [
        "Climate injustice",
        "Lowest-emitting LICs and small island states suffering the harshest climate impacts."
      ],
      [
        "Adaptive capacity",
        "Wealth, engineering, healthcare, and governance a society uses to reduce climate danger."
      ],
      [
        "Salinisation",
        "Saltwater contaminating coastal freshwater lenses and fertile farmland such as rice paddies."
      ],
      [
        "Desertification",
        "Semi-arid land like the Sahel degrading into dry wasteland under hotter droughts."
      ],
      [
        "Disease vector",
        "Insects like Aedes and Anopheles mosquitoes whose breeding expands in warmer, wetter climates."
      ]
    ],
    "qs": [
      {
        "q": "Why does Singapore face lower human danger than the Maldives or Bangladesh despite ~30% of its land lying under 5 m?",
        "o": [
          "Singapore sits inland far from the coast and produces all of its own food",
          "Singapore has experienced zero warming and no urban heat island effect",
          "Singapore has high adaptive capacity, including a S$100 billion+ coastal defence budget, drainage, and cooling",
          "Sea levels do not rise near the Equator"
        ],
        "a": 2,
        "e": "Vulnerability = Exposure × Sensitivity ÷ Adaptive Capacity. Singapore's high wealth and engineering defences sharply cut risk."
      },
      {
        "q": "An HIC emits 14 tonnes of CO₂ per person per year, while a Sahel LIC emits 0.7 tonnes. How many times greater is the HIC's per-capita emission?",
        "o": [
          "2 times greater",
          "10 times greater",
          "14 times greater",
          "20 times greater"
        ],
        "a": 3,
        "e": "14 ÷ 0.7 = 140 ÷ 7 = 20 times greater CO₂ emitted per person."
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
