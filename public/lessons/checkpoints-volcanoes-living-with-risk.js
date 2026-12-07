/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'volcanoes-living-with-risk';
  var TTS_LANG = 'en-GB';
  var CP = {
  "cold": {
    "title": "The Lava-Proof Villa",
    "words": [
      [
        "Viscosity",
        "How thick, sticky, and resistant to flowing molten rock is."
      ],
      [
        "Shield volcano",
        "A wide, gently sloped volcano built by runny basaltic lava."
      ],
      [
        "Composite volcano",
        "A steep cone built from viscous magma and alternating ash layers."
      ],
      [
        "Pyroclastic flow",
        "A superheated avalanche of volcanic gas, ash, and rock racing downslope."
      ],
      [
        "Lahar",
        "A fast volcanic mudflow formed when loose ash mixes with water."
      ]
    ],
    "qs": [
      {
        "q": "Why did Plate tell Ryan to shred his brochure about volcano shapes?",
        "o": [
          "Because shield volcanoes only exist at conservative plate margins",
          "Because shield volcanoes are wide and gentle from runny basalt, while steep composite cones explode",
          "Because composite volcanoes never release volcanic gas or ash plumes",
          "Because all active volcanoes have identical 30-degree slope angles"
        ],
        "a": 1,
        "e": "Ryan swapped the two shapes: shield volcanoes have gentle slopes from runny basaltic lava, while composite cones are steep and explosive from high-viscosity magma."
      },
      {
        "q": "Why would Ryan's flat-roofed villa and concrete wall fail in a steep volcanic valley?",
        "o": [
          "Because slow lava flows travel faster than aeroplanes down valleys",
          "Because volcanic ash is lighter than air and lifts buildings upward",
          "Because 700 °C pyroclastic flows vault walls, lahars rush valleys, and wet ash crushes flat roofs",
          "Because concrete melts instantly at normal room temperature"
        ],
        "a": 2,
        "e": "Slow lava rarely kills, whereas 100+ km/h pyroclastic flows vault barriers, lahars channel down valleys, and heavy wet ash buckles flat roofs."
      }
    ]
  },
  "shapes": {
    "title": "Shield vs composite volcanoes",
    "words": [
      [
        "Silica (SiO₂)",
        "A rock mineral forming tangled chains that increase magma viscosity."
      ],
      [
        "Basaltic lava",
        "Very hot, low-silica, runny lava that builds broad shield volcanoes."
      ],
      [
        "Effusive eruption",
        "A gentle, non-explosive eruption of steady lava rivers and fountains."
      ],
      [
        "Stratovolcano",
        "Another name for a composite volcano built from alternating ash and lava layers."
      ],
      [
        "Andesitic magma",
        "Cooler, high-silica, sticky magma that traps gas at subduction margins."
      ],
      [
        "SHIELD vs CONE",
        "Memory hook linking gentle spreading shields against clogged explosive cones."
      ]
    ],
    "qs": [
      {
        "q": "A volcano 180 km inland from an oceanic trench has 32° slopes, 64% silica, and alternating ash and andesite bands. What type is it?",
        "o": [
          "A composite volcano (stratovolcano) with infrequent, violently explosive eruptions",
          "A shield volcano with frequent, non-explosive runny basaltic lava rivers",
          "A conservative fault cone with zero gas or ash emissions",
          "A mid-ocean hotspot shield with 2° to 10° gentle flanks"
        ],
        "a": 0,
        "e": "An oceanic trench (subduction margin), high silica (64%), steep 32° slopes, and alternating ash/lava bands are classic traits of an explosive composite stratovolcano."
      },
      {
        "q": "Why does high-silica magma produce steep, explosive composite volcanoes instead of flat shields?",
        "o": [
          "High-silica magma is much hotter and runnier than basaltic lava",
          "Silica dissolves volcanic gases completely so no pressure ever builds",
          "High-silica lava flows hundreds of kilometres before cooling flat",
          "Tangled silica chains create high viscosity, trapping gas pressure and cooling quickly near the vent"
        ],
        "a": 3,
        "e": "Higher silica links into tangled molecular chains, increasing viscosity so magma cools steeply near the vent and traps gases until violent explosion."
      }
    ]
  },
  "hazards": {
    "title": "Primary & secondary volcanic hazards",
    "words": [
      [
        "Primary hazard",
        "A volcanic danger emerging directly from the eruption itself."
      ],
      [
        "Secondary hazard",
        "A knock-on volcanic impact triggered afterwards by water, weather, or infrastructure."
      ],
      [
        "Tephra",
        "Solid volcanic rock fragments blasted airborne, from bombs to jagged glass ash."
      ],
      [
        "Pyroclastic flow",
        "A primary 300–700 °C avalanche of gas, ash, and rock moving over 100 km/h."
      ],
      [
        "Lahar",
        "A secondary mudflow moving 40–70 km/h when rain or melted ice mobilises ash."
      ],
      [
        "Direct-from-vent test",
        "Rule checking whether a hazard erupted directly or was triggered later."
      ]
    ],
    "qs": [
      {
        "q": "Three weeks after Mount Merapi erupts, heavy monsoon rain washes loose ash down the Kali Putih valley burying 40 homes. How is this classified?",
        "o": [
          "A basaltic lava flow, which is a primary hazard",
          "A pyroclastic flow, which is a primary hazard",
          "A lahar (volcanic mudflow), which is a secondary hazard triggered later by rainfall",
          "A toxic carbon dioxide cloud, which is a primary hazard"
        ],
        "a": 2,
        "e": "Loose ash mobilised weeks later by heavy rain down a river channel is a lahar — a secondary hazard because water triggered it after the eruption."
      },
      {
        "q": "A village lies 12 km down-valley and a pyroclastic flow races at 144 km/h. How many minutes does it take to reach the village?",
        "o": [
          "12 minutes",
          "5 minutes",
          "30 minutes",
          "2 minutes"
        ],
        "a": 1,
        "e": "Time = distance ÷ speed = 12 ÷ 144 = 1/12 hour; 1/12 × 60 = 5 minutes — far too fast to outrun once started."
      }
    ]
  },
  "whylive": {
    "title": "Why 800 million live near volcanoes",
    "words": [
      [
        "Risk perception",
        "Weighing immediate everyday rewards more heavily than rare future disasters."
      ],
      [
        "Fertile volcanic soil",
        "Mineral-rich soil formed only after volcanic ash and basalt weather over time."
      ],
      [
        "Geothermal energy",
        "Renewable electricity and heating produced using underground volcanic heat and steam."
      ],
      [
        "F-G-T-M",
        "Four economic pull factors: Fertile soils, Geothermal energy, Tourism, and Mining."
      ],
      [
        "F-P-M",
        "Three social factors: Family ties, Poverty, and Monitoring trust or dormancy."
      ],
      [
        "Kawah Ijen",
        "East Java volcano where miners carry 70–90 kg baskets of yellow sulphur."
      ]
    ],
    "qs": [
      {
        "q": "Rice yield rises from 4.5 tonnes per hectare on non-volcanic soil to 7.2 tonnes per hectare near Mount Merapi. What is the percentage increase?",
        "o": [
          "27% higher yield",
          "37.5% higher yield",
          "45% higher yield",
          "60% higher yield"
        ],
        "a": 3,
        "e": "Increase = 7.2 − 4.5 = 2.7 tonnes/ha; 2.7 ÷ 4.5 = 0.6; 0.6 × 100 = 60% higher yield on weathered volcanic soil."
      },
      {
        "q": "How does Iceland use its volcanic setting on the Mid-Atlantic Ridge to benefit residents economically?",
        "o": [
          "Geothermal energy generates 25–30% of its electricity and heats 85–90% of its homes",
          "Fresh hot lava is spread directly onto fields to harvest three rice crops per year",
          "Pyroclastic flows power wind turbines across Europe",
          "Residents stay only because they have no awareness of volcanic risk"
        ],
        "a": 0,
        "e": "Underground magma heats groundwater into steam, providing Iceland with 25–30% of its electricity and heating roughly 85–90% of homes."
      }
    ]
  },
  "predict": {
    "title": "Monitoring & predicting eruptions",
    "words": [
      [
        "Harmonic tremor",
        "Continuous rhythmic small earthquakes recorded by seismometers as rising magma cracks rock."
      ],
      [
        "Seismometer",
        "An instrument detecting earthquake swarms and harmonic tremors beneath a volcano."
      ],
      [
        "Tiltmeter",
        "A precision slope sensor detecting ground bulging as rising magma inflates flanks."
      ],
      [
        "Gas spectrometer",
        "A sensor measuring spikes in sulphur dioxide (SO₂) escaping from fumaroles."
      ],
      [
        "S-T-G-T",
        "Four monitoring checks: Shake, Tilt, Gas, and Temperature used together."
      ]
    ],
    "qs": [
      {
        "q": "Why can scientists warn residents days before major volcanic eruptions like Merapi 2010, unlike earthquakes?",
        "o": [
          "Volcanoes erupt on an exact 10-year calendar schedule worldwide",
          "Rising magma leaves measurable signs — tremors, flank bulge, SO₂ spikes, and heat — over days or weeks",
          "Earthquakes happen only on the deep ocean floor where sensors cannot reach",
          "Volcanic magma moves instantly in less than one second without shaking rock"
        ],
        "a": 1,
        "e": "Rising magma physically fractures rock, swells flanks, releases SO₂ gas, and heats craters over days or weeks, unlike faults snapping abruptly in seconds."
      },
      {
        "q": "Over 48 hours, harmonic tremors jump from 5 to 180/hr, flanks bulge 9 cm, and SO₂ triples. What is the priority action?",
        "o": [
          "Wait another month until lava visibly overflows the rim",
          "Switch off the seismometers because rain may have caused the readings",
          "Raise the alert to Red Warning, enforce an exclusion zone, and evacuate residents immediately",
          "Invite tourists closer to inspect the swelling flank"
        ],
        "a": 2,
        "e": "Three independent S-T-G-T sensors confirming rising pressurised magma mean an explosive eruption is imminent — declare an exclusion zone and evacuate immediately."
      }
    ]
  },
  "protect": {
    "title": "Protect, prepare & the 3 Ps",
    "words": [
      [
        "The 3 Ps",
        "Volcanic hazard management strategy: Predict, Protect, and Prepare."
      ],
      [
        "Exclusion zone",
        "A legally restricted danger perimeter cleared of people before a predicted eruption."
      ],
      [
        "Sabo dam",
        "A reinforced concrete check-dam trapping boulders and slowing small valley lahars."
      ],
      [
        "Steep-pitched roof",
        "A reinforced angled roof letting dense wet volcanic ash slide safely off."
      ],
      [
        "Four-tier alert scale",
        "Warning levels stepping from Normal to Advisory, Watch, and Warning/Evacuate."
      ]
    ],
    "qs": [
      {
        "q": "What is the critical limit of concrete sabo dams and diversion barriers around composite volcanoes?",
        "o": [
          "They can slow small lahars or divert slow lava, but can never stop a major pyroclastic flow",
          "They stop 700 °C pyroclastic flows completely so evacuation is unnecessary",
          "They prevent volcanic ash from entering the stratosphere",
          "They reduce magma viscosity inside the underground chamber"
        ],
        "a": 0,
        "e": "Sabo dams trap boulders and slow small mudflows, and earthen barriers divert slow lava, but nothing stops a huge 100+ km/h pyroclastic flow — evacuation stays essential."
      },
      {
        "q": "Why did planners add livestock evacuation plans after Mount Merapi's 2010 eruption?",
        "o": [
          "Because cattle can predict harmonic tremors faster than seismometers",
          "Because livestock are used to build concrete sabo dams",
          "Because ash masks cannot be worn by human residents",
          "So farmers do not sneak past roadblocks into the exclusion zone to feed their cattle"
        ],
        "a": 3,
        "e": "During the 2010 Merapi eruption, some farmers snuck back past police roadblocks for their cows; including livestock shelters protects livelihoods and saves lives."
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
