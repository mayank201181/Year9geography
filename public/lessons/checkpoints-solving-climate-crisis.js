/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'solving-climate-crisis';
  var TTS_LANG = 'en-GB';
  var CP = {
  "cold": {
    "title": "The Mop-Only Climate Plan",
    "words": [
      [
        "Mitigation",
        "Cutting or removing greenhouse gases to tackle the root cause of warming."
      ],
      [
        "Adaptation",
        "Adjusting coasts, farms and cities to live safely with climate impacts."
      ],
      [
        "Alternative-energy disadvantaged",
        "Having scarce land, low wind and no large rivers or geothermal heat."
      ],
      [
        "Ambition Gap",
        "Gap between Paris 1.5 °C goal and ~2.5–2.7 °C current pledges."
      ],
      [
        "Paris Agreement (2015)",
        "Global climate treaty using voluntary national pledges with no legal fines."
      ]
    ],
    "qs": [
      {
        "q": "Why was Ryan wrong to label concrete sea walls as climate mitigation?",
        "o": [
          "Because concrete absorbs too much carbon dioxide from seawater",
          "Because sea walls are adaptation that protect coasts without cutting greenhouse gases",
          "Because sea walls only work during earthquakes and tsunamis",
          "Because mitigation means building taller barriers around low-lying islands"
        ],
        "a": 1,
        "e": "Sea walls and polders are adaptation (coping with impacts); mitigation cuts or removes greenhouse gases at the source."
      },
      {
        "q": "Why can Singapore NOT rely on giant local hydroelectric dams and vast wind farms?",
        "o": [
          "Because Singapore refuses to invest in renewable electricity",
          "Because tropical sunlight prevents wind turbines from spinning",
          "Because Singapore covers ~735 km², has low average winds, and lacks large rivers or geothermal heat",
          "Because international treaties ban small island states from building dams"
        ],
        "a": 2,
        "e": "Singapore is alternative-energy disadvantaged (~735 km², low winds, no large rivers or geothermal heat)."
      }
    ]
  },
  "mitigate": {
    "title": "Mitigation: turning down the tap",
    "words": [
      [
        "Net zero",
        "Slashing emissions near zero and balancing remainders with equal carbon removal."
      ],
      [
        "Intermittency",
        "Variable solar and wind output needing batteries, pumped hydro or smart grids."
      ],
      [
        "Carbon Capture & Storage",
        "Trapping industrial CO₂ from smokestacks and injecting it deep underground."
      ],
      [
        "Afforestation",
        "Planting new forests on land that had no recent forest cover."
      ],
      [
        "Reforestation",
        "Replanting trees on land where forests were recently cleared."
      ],
      [
        "Methane (CH₄)",
        "Short-lived gas (~12 years) trapping ~80× more heat over 20 years."
      ]
    ],
    "qs": [
      {
        "q": "A town shifts 40% of 500,000 MWh/yr (200,000 MWh) from coal (0.90 t CO₂/MWh) to solar (0.05 t CO₂/MWh). How much CO₂ is saved each year?",
        "o": [
          "170,000 tonnes of CO₂/year",
          "200,000 tonnes of CO₂/year",
          "180,000 tonnes of CO₂/year",
          "85,000 tonnes of CO₂/year"
        ],
        "a": 0,
        "e": "Saving per MWh = 0.90 − 0.05 = 0.85 tonnes. Total saved = 200,000 × 0.85 = 170,000 tonnes of CO₂/year."
      },
      {
        "q": "Why can CCS and tree planting NOT replace rapid fossil-fuel phase-out?",
        "o": [
          "Because trees release methane during photosynthesis",
          "Because CCS only removes water vapour from power stations",
          "Because solar panels cannot operate alongside forests",
          "Because CCS is expensive and small-scale, while trees take decades, compete with farmland and face wildfire risk"
        ],
        "a": 3,
        "e": "CCS is expensive and tiny in global scale, and trees alone cannot offset ~37 billion tonnes of annual CO₂ without threatening farmland or losing carbon to wildfires."
      }
    ]
  },
  "adapt": {
    "title": "Adaptation: coasts, farms & sponge cities",
    "words": [
      [
        "Resilience",
        "Ability of communities, coasts and cities to survive and recover from climate shocks."
      ],
      [
        "Polder",
        "Low-lying reclaimed land ringed by raised dikes and drained by mechanical pumps."
      ],
      [
        "Blue carbon",
        "Carbon captured and stored long-term by coastal mangroves, seagrasses and marshes."
      ],
      [
        "Drip irrigation",
        "Piping water slowly straight to plant roots, cutting farm water use 50–70%."
      ],
      [
        "Sponge city",
        "Urban design using permeable paving, rain gardens and parks to absorb storms."
      ],
      [
        "Hybrid coastal defence",
        "Layering living mangroves in front of a sea wall or dike."
      ]
    ],
    "qs": [
      {
        "q": "Why is mangrove restoration praised as a rare win–win climate strategy?",
        "o": [
          "It replaces concrete dams while generating hydroelectric electricity",
          "It eliminates the need for early-warning cyclone alerts",
          "Dense roots absorb 50–70% of wave energy (adaptation) while wet mud stores blue carbon (mitigation)",
          "It works instantly overnight with zero coastal space needed"
        ],
        "a": 2,
        "e": "Mangroves cut incoming wave energy by 50–70% (soft coastal adaptation) AND store vast blue carbon (mitigation)."
      },
      {
        "q": "A Sahel farm using 12,000 litres/day upgrades to drip irrigation, cutting water use by 60%. What is its new daily water use?",
        "o": [
          "7,200 litres/day",
          "4,800 litres/day",
          "6,000 litres/day",
          "2,400 litres/day"
        ],
        "a": 1,
        "e": "60% saved = 7,200 L/day, so new daily water use = 12,000 − 7,200 = 4,800 L/day (40% of 12,000)."
      }
    ]
  },
  "paris": {
    "title": "Global cooperation: COP & Paris 2015",
    "words": [
      [
        "Global commons",
        "Shared planetary resource like Earth's atmosphere where CO₂ mixes across borders."
      ],
      [
        "Free-rider problem",
        "Avoiding costly domestic cuts while enjoying climate benefits paid for by others."
      ],
      [
        "NDC pledge",
        "Each nation's voluntary bottom-up plan setting out its own emissions cuts."
      ],
      [
        "5-year ratchet",
        "Global Stocktake cycle pushing every country to tighten pledges every 5 years."
      ],
      [
        "Climate finance",
        "Wealthy nations pledging $100B+/year to help poorer states decarbonise and adapt."
      ],
      [
        "Loss and Damage Fund",
        "COP27/28 fund helping vulnerable nations recover from irreversible climate disasters."
      ]
    ],
    "qs": [
      {
        "q": "Country K emitted 240 Mt of CO₂ in 2015 and pledges a 35% NDC cut by 2030. What is its maximum 2030 emissions cap?",
        "o": [
          "84 Mt of CO₂/year",
          "205 Mt of CO₂/year",
          "120 Mt of CO₂/year",
          "156 Mt of CO₂/year"
        ],
        "a": 3,
        "e": "A 35% cut is 84 Mt, so the 2030 target cap is 240 − 84 = 156 Mt (65% of 240 Mt). Never stop at the cut!"
      },
      {
        "q": "Which statement gives an accurate, balanced evaluation of the 2015 Paris Agreement?",
        "o": [
          "It united ~195 nations behind well below 2 °C (aiming 1.5 °C), yet voluntary NDCs carry no legal fines and leave a ~2.5–2.7 °C ambition gap",
          "It imposes strict million-dollar legal fines that guarantee warming stops at 1.2 °C",
          "Only wealthy high-income countries are allowed to submit NDC pledges under Paris",
          "It replaced climate finance with local sea-wall construction rules"
        ],
        "a": 0,
        "e": "Paris achieves near-universal participation (~195 parties) and 5-year reviews, but voluntary NDCs have no fines and current pledges head for ~2.5–2.7 °C."
      }
    ]
  },
  "sgplan": {
    "title": "Singapore Green Plan 2030",
    "words": [
      [
        "City in Nature",
        "Planting 1 million trees, growing parks 50% and restoring coastal mangroves."
      ],
      [
        "Energy Reset",
        "Deploying ≥2 GWp solar, ASEAN imports, 2030 cleaner cars and 60,000 chargers."
      ],
      [
        "Carbon tax",
        "Rising CO₂ fee from S$25 to S$45 to S$50–80/tonne by 2030."
      ],
      [
        "Long Island",
        "Proposed ~800 ha East Coast raised barrier, freshwater reservoir and 20 km parks."
      ],
      [
        "Sustainable Living",
        "Expanding MRT to 360 km, cutting Semakau waste 30% and saving water."
      ],
      [
        "Tengeh floating solar",
        "60 MWp reservoir solar farm saving scarce land while water cools panels."
      ]
    ],
    "qs": [
      {
        "q": "An industrial plant emits 40,000 tonnes of CO₂/year. How much MORE carbon tax does it pay at S$45/t than at S$25/t?",
        "o": [
          "S$1,800,000 extra/year",
          "S$800,000 extra/year",
          "S$1,000,000 extra/year",
          "S$200,000 extra/year"
        ],
        "a": 1,
        "e": "Tax rises by S$45 − S$25 = S$20/tonne. Extra annual bill = 40,000 × S$20 = S$800,000/year."
      },
      {
        "q": "Which Singapore Green Plan 2030 policy achieves BOTH mitigation and adaptation?",
        "o": [
          "Building the Pulau Tekong coastal polder",
          "Expanding the MRT network to 360 km",
          "City in Nature: planting 1 million more trees and restoring coastal mangroves",
          "Requiring all new car registrations from 2030 to be cleaner-energy models"
        ],
        "a": 2,
        "e": "Planting 1 million trees and restoring mangroves absorbs CO₂ (mitigation) while shading streets and buffering storm waves (adaptation)."
      }
    ]
  },
  "action": {
    "title": "Individual vs systemic action",
    "words": [
      [
        "Individual action",
        "Everyday habits like MRT travel, 25 °C air-con and cutting food waste."
      ],
      [
        "Systemic action",
        "Government laws, carbon pricing, clean grids, MRT lines and corporate reform."
      ],
      [
        "EV–grid synergy",
        "Electric cars automatically get cleaner each year as solar and clean imports grow."
      ],
      [
        "PEEL judgement",
        "Systemic policy leads at scale while individual choices play a vital supporting role."
      ]
    ],
    "qs": [
      {
        "q": "Why does an electric vehicle in Singapore cut MORE CO₂ over time even though today's grid is >90% natural gas?",
        "o": [
          "As ≥2 GWp solar and ASEAN clean power imports join the grid, the exact same EV runs cleaner every year",
          "Electric vehicles absorb carbon dioxide through their exhaust pipes",
          "Battery cars automatically turn into hydrogen cars after five years",
          "Natural gas stops emitting CO₂ when used to charge electric vehicles"
        ],
        "a": 0,
        "e": "Individual EV adoption pairs with systemic grid decarbonisation: as solar and ASEAN clean imports grow, every EV on the road becomes cleaner automatically."
      },
      {
        "q": "What is the strongest Year 9 PEEL conclusion on individual versus systemic climate action?",
        "o": [
          "Individual recycling alone is enough to hit net zero by 2050 without government laws",
          "Individual choices make zero difference and should be abandoned completely",
          "Only international fines can solve climate change, not local policies",
          "Systemic government and corporate action is the primary driver for scale, with individual choices playing a vital supporting role"
        ],
        "a": 3,
        "e": "A balanced PEEL judgement credits individual habits for shifting culture and demand while proving systemic policy and infrastructure are indispensable for planetary scale."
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
