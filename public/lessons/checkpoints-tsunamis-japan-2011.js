/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'tsunamis-japan-2011';
  var TTS_LANG = 'en-GB';
  var CP = {
  "cold": {
    "title": "The 40-Metre Tidal Wave",
    "words": [
      [
        "Tsunami",
        "Japanese for harbour wave; displaces the entire ocean column from seafloor to surface."
      ],
      [
        "Submarine megathrust",
        "Giant locked subduction fault snapping vertically upward to launch a tsunami wave train."
      ],
      [
        "Wave train",
        "A series of tsunami waves arriving over hours, not just one wave."
      ],
      [
        "Coastal shoaling",
        "Shallow seabed friction slowing a tsunami so trailing water piles skyward."
      ],
      [
        "% of GDP",
        "Economic loss divided by annual national income, revealing true relative economic shock."
      ]
    ],
    "qs": [
      {
        "q": "Why should geographers never call a tsunami a 'tidal wave'?",
        "o": [
          "Tides are driven by the Moon's gravity, whereas tsunamis come from submarine seafloor displacement",
          "Tsunamis only happen at low tide in the middle of the Atlantic Ocean",
          "Tidal waves are always taller than 40 metres and move faster than light",
          "Tsunamis are caused solely by tropical cyclone winds rippling the sea surface"
        ],
        "a": 0,
        "e": "Tides are controlled by the Moon's gravity; tsunamis are triggered by vertical seafloor displacement such as megathrust subduction quakes."
      },
      {
        "q": "What actually caused over 90% of the ~18,500 deaths in Japan 2011?",
        "o": [
          "Collapse of modern earthquake-proof skyscrapers in central Tokyo",
          "Drowning in the 10–40 m tsunami surge that overtopped coastal seawalls",
          "Volcanic pyroclastic flows erupting from the Japan Trench",
          "Radiation leaks directly cracked open by earthquake shaking alone"
        ],
        "a": 1,
        "e": "Japan's strict aseismic codes kept buildings standing; over 90% of deaths were caused by drowning in the tsunami."
      }
    ]
  },
  "shoaling": {
    "title": "Tsunami generation & coastal shoaling",
    "words": [
      [
        "Destructive margin",
        "Subduction zone where denser oceanic crust sinks and megathrusts snap upward."
      ],
      [
        "Conservative fault",
        "Plates grinding sideways horizontally, rarely lifting water vertically enough for big tsunamis."
      ],
      [
        "Wavelength",
        "Distance between crests; 100–200+ km offshore, compressing sharply near the coast."
      ],
      [
        "S-F-W-H",
        "Shallower depth, Friction slows front, Wavelength shrinks, Height towers to 10–40 m."
      ],
      [
        "Wave speed formula",
        "v = √(g × d), with g ≈ 10 m/s² and depth d in metres."
      ],
      [
        "Coastal drawdown",
        "Sudden sea retreat exposing bare mudflats when a tsunami trough arrives first."
      ]
    ],
    "qs": [
      {
        "q": "In coastal shoaling (S-F-W-H), what slows the front of a tsunami from ~800 km/h down to 30–50 km/h?",
        "o": [
          "Strong offshore wind blowing against the wave crest",
          "Cold deep currents freezing the bottom of the ocean",
          "Friction with the rising shallow seabed, forcing trailing water to pile upward",
          "Gravitational pull from the Moon reversing the tide"
        ],
        "a": 2,
        "e": "Seabed friction in shallow water slows the front of the tsunami, compressing wavelength and forcing water height up to 10–40 m."
      },
      {
        "q": "Using v = √(10 × d), what is a tsunami's speed in shallow coastal water 90 m deep?",
        "o": [
          "9 m/s",
          "90 m/s",
          "200 m/s",
          "30 m/s"
        ],
        "a": 3,
        "e": "Substitute d = 90 m: v = √(10 × 90) = √900 = 30 m/s (108 km/h), far slower than 200 m/s offshore."
      }
    ]
  },
  "tohoku": {
    "title": "Japan 2011: causes & primary impacts",
    "words": [
      [
        "Japan Trench",
        "Destructive subduction margin where the Pacific Plate dives under the Okhotsk microplate."
      ],
      [
        "Magnitude 9.0",
        "Japan's strongest recorded quake on 11 March 2011, snapping the seafloor up 7–10 m."
      ],
      [
        "Coastal subsidence",
        "Eastern Honshu coast sinking by up to 1 metre, lowering coastal seawalls."
      ],
      [
        "Primary impacts",
        "Direct damage from shaking and tsunami: ~18,500 dead/missing and 120,000+ buildings destroyed."
      ],
      [
        "V-shaped bays (rias)",
        "Steep narrow Sanriku inlets like Miyako funnelling waves up to 38–40.5 m."
      ]
    ],
    "qs": [
      {
        "q": "Why did tsunami waves reach 38–40.5 m along the Sanriku coast (such as Miyako) compared with 10–15 m on the flat Sendai plain?",
        "o": [
          "Narrow, steep V-shaped bays (rias) funnelled and compressed seawater sideways and vertically",
          "Sendai had 50-metre seawalls that blocked all waves completely",
          "Sanriku sits on a conservative fault with no oceanic crust nearby",
          "The Pacific Plate only ruptured directly underneath Miyako harbour"
        ],
        "a": 0,
        "e": "Narrow V-shaped bays (rias) squeezed the incoming volume of seawater sideways as well as vertically, amplifying run-up up to 40 m."
      },
      {
        "q": "Why did Japan's existing 6–10 m seawalls fail during the 11 March 2011 Tōhoku tsunami?",
        "o": [
          "They were built out of unreinforced mud mortar that collapsed during shaking",
          "Engineers designed for recent M8 averages, missing geological evidence of rare 1,000-year M9 megathrusts",
          "They were built inland at Sendai Airport instead of on the coast",
          "No earthquake occurred before the tsunami arrived"
        ],
        "a": 1,
        "e": "Planners designed seawalls for ~6–10 m waves from M8 quakes, overlooking ancient sand layers proving rare M9 quakes strike about once every 1,000 years."
      }
    ]
  },
  "secondary": {
    "title": "Fukushima Daiichi & secondary impacts",
    "words": [
      [
        "Secondary impacts",
        "Knock-on disasters triggered afterward, such as nuclear meltdowns, power cuts, and supply shocks."
      ],
      [
        "Fukushima Daiichi",
        "Nuclear plant where a ~15 m wave topped a 5.7 m wall, flooding backup diesels."
      ],
      [
        "Exclusion zone",
        "20 km radioactive evacuation area around Fukushima displacing ~150,000+ residents."
      ],
      [
        "US$235 billion+",
        "World Bank direct loss estimate, making Japan 2011 history's costliest natural disaster."
      ],
      [
        "11-9-40-18.5-235",
        "Anchor stats: 11 March, M9.0, 40 m wave, 18,500 dead/missing, $235B+ cost."
      ]
    ],
    "qs": [
      {
        "q": "What triggered the three nuclear reactor meltdowns at Fukushima Daiichi in March 2011?",
        "o": [
          "The M9.0 earthquake shaking cracked open all three reactor buildings immediately",
          "Operators accidentally turned off the plant's seawall pumps during a drill",
          "A ~14–15 m tsunami overtopped the 5.7 m seawall by 9.3 m, flooding basement diesel cooling generators",
          "Freezing winter snow blocked the turbines two weeks before the earthquake"
        ],
        "a": 2,
        "e": "Reactors shut down safely during shaking; seawater overtopping the 5.7 m wall flooded basement backup generators, disabling cooling pumps."
      },
      {
        "q": "Which of the following lists ONLY secondary impacts of the Japan 2011 disaster?",
        "o": [
          "40 m coastal waves, drowned towns, and submerged Sendai Airport",
          "7–10 m seafloor uplift, 1 m coastal subsidence, and 120,000 collapsed homes",
          "P-wave early warning, Shinkansen auto-braking, and S-net seafloor cables",
          "Fukushima meltdowns, 450,000 people in snowy shelters, 4.4 million without power, and global Toyota/Sony delays"
        ],
        "a": 3,
        "e": "Fukushima meltdowns, cold-shelter displacement, utility blackouts, and global car/tech supply-chain delays were knock-on secondary impacts."
      }
    ]
  },
  "responses": {
    "title": "Japan 2011: immediate & long-term",
    "words": [
      [
        "P-wave early warning",
        "Fast primary seismic waves detected seconds ahead of destructive S-waves, halting 27 Shinkansen."
      ],
      [
        "Miracle of Kamaishi",
        "Annual drills helped 99.8% of ~3,000 Kamaishi pupils evacuate uphill safely."
      ],
      [
        "Immediate responses",
        "Seconds-to-weeks life-saving actions: SMS alerts, 100,000 SDF troops, 2,000+ heated shelters."
      ],
      [
        "Long-term responses",
        "Months-to-years rebuilding: ~400 km taller 14 m seawalls, hillside relocation, S-net sensors."
      ],
      [
        "S-net observatory",
        "150+ Japan Trench seafloor pressure gauges wired by 5,500 km of fibre-optic cable."
      ]
    ],
    "qs": [
      {
        "q": "How did all 27 Shinkansen bullet trains speeding at up to 270 km/h achieve zero passenger deaths during the M9.0 quake?",
        "o": [
          "Sensors detected fast P-waves first and sent near-light-speed alerts to trigger automatic braking before destructive S-waves hit",
          "Bullet trains were already parked in underground bunkers before 14:46",
          "The 14-metre seawalls stopped all seismic waves from reaching railway tracks",
          "Drivers saw coastal drawdown from the train windows and pulled manual brakes"
        ],
        "a": 0,
        "e": "Fast P-waves (~6–8 km/s) triggered electronic radio/fibre alerts 15–60 seconds ahead of destructive S-waves (~3.5–4.5 km/s), stopping all 27 trains safely."
      },
      {
        "q": "Which pair correctly matches one immediate response and one long-term response after Japan 2011?",
        "o": [
          "Immediate: building 14 m concrete seawalls · Long-term: deploying 100,000 SDF rescue troops",
          "Immediate: deploying 100,000 SDF troops in 48 hours · Long-term: relocating homes uphill and wiring 150+ S-net sensors",
          "Immediate: installing 5,500 km of S-net cable · Long-term: broadcasting P-wave SMS alerts",
          "Immediate: banning low red-zone housing · Long-term: opening 2,000 emergency heated shelters"
        ],
        "a": 1,
        "e": "Immediate responses (seconds–weeks) save lives (SDF troops, P-wave alerts, shelters); long-term responses (months–years) reduce future risk (hillside relocation, S-net, 14 m walls)."
      }
    ]
  },
  "hiclic": {
    "title": "HIC vs LIC: Japan 2011 vs Nepal 2015",
    "words": [
      [
        "Aseismic building codes",
        "Enforced base isolation and cross-bracing allowing Japan's skyscrapers to sway safely."
      ],
      [
        "Economic paradox",
        "HICs lose more total dollars ($235B); LICs lose higher % of GDP (25%)."
      ],
      [
        "Aid dependence",
        "LIC Nepal relied heavily on foreign helicopters and NGOs after mountain landslides cut roads."
      ],
      [
        "Disaster Risk Equation",
        "Risk = (Hazard × Exposure × Vulnerability) ÷ Capacity to Cope."
      ],
      [
        "B-E-H-A-G",
        "HIC vs LIC checklist: Buildings, Economy, Healthcare and Warnings, Aid, Geography."
      ]
    ],
    "qs": [
      {
        "q": "How do the economic impacts of Japan 2011 (HIC) and Nepal 2015 (LIC) compare?",
        "o": [
          "Nepal lost 47 times more total US dollars than Japan because of dense insured ports",
          "Both nations lost exactly 10% of their annual GDP despite different magnitudes",
          "Japan lost 47× more total dollars ($235B+ vs $5B), yet Nepal lost a far bigger share of GDP (~25% vs ~4%)",
          "Japan relied entirely on foreign NGOs while Nepal self-funded rapid reconstruction in weeks"
        ],
        "a": 2,
        "e": "Japan lost $235B+ (~4% of $5,875B GDP), whereas Nepal's $5B loss wiped out ~25% of its $20B GDP — over 6× deeper relative shock."
      },
      {
        "q": "Why did Japan 2011 suffer more total deaths (~18,500) than Nepal 2015 (~9,000) despite Japan's much stricter building codes?",
        "o": [
          "Japan's skyscrapers collapsed much faster than unreinforced brick homes in Kathmandu",
          "Japan had no early-warning sensors or Self-Defense Force rescue teams",
          "Nepal experienced a 40-metre coastal tsunami while Japan was landlocked",
          "Physical geography: Japan faced an M9.0 megathrust (~60× more energy) plus a 40 m coastal tsunami, whereas Nepal's M7.8 quake was inland"
        ],
        "a": 3,
        "e": "Always weigh physical geography alongside development: Japan's buildings survived M9.0 shaking, while the extraordinary 40 m tsunami caused >90% of deaths."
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
