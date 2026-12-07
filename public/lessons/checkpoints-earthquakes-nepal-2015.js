/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "The Earthquake Crystal Ball",
    "words": [
      [
        "Focus",
        "Underground point along a fault where rock first ruptures."
      ],
      [
        "Epicentre",
        "Point on Earth's surface directly above the underground focus."
      ],
      [
        "Logarithmic scale",
        "Each +1.0 step multiplies wave amplitude 10× and energy ≈32×."
      ],
      [
        "Secondary effect",
        "Knock-on hazard triggered afterward by shaking, like an avalanche."
      ],
      [
        "Aseismic design",
        "Engineering that lets buildings flex and absorb seismic energy safely."
      ]
    ],
    "qs": [
      {
        "q": "Why did Plate stamp 'IMPOSSIBLE!' on Ryan's Quake Predictor 3000?",
        "o": [
          "Seismometers only work underwater near ocean trenches",
          "Scientists cannot predict the exact date, time, or size of an earthquake",
          "Earthquakes only happen on Tuesdays at 3 pm",
          "Volcanoes block all seismic signals underground"
        ],
        "a": 1,
        "e": "Buried fault stress snaps in milliseconds without reliable precursors, so exact prediction is impossible."
      },
      {
        "q": "Why does an aseismic building survive shaking better than Ryan's rigid glued tower?",
        "o": [
          "It is built completely rigid so it never moves at all",
          "It floats on liquid lava beneath the crust",
          "It flexes and absorbs seismic energy instead of snapping",
          "It stops tectonic plates from moving underneath it"
        ],
        "a": 2,
        "e": "Rigid brittle masonry snaps under shear, whereas aseismic design lets structures bend and absorb energy."
      }
    ]
  },
  "waves": {
    "title": "Stick-slip faults, focus & seismic waves",
    "words": [
      [
        "Stick-slip cycle",
        "Plates move, friction locks the fault, stress builds, rock snaps."
      ],
      [
        "P-waves",
        "Fastest push-pull seismic waves (~6 km/s) crossing solids and liquids."
      ],
      [
        "S-waves",
        "Slower side-to-side waves (~3.5 km/s) travelling through solids only."
      ],
      [
        "Surface waves",
        "Rolling ground waves causing the worst building collapse."
      ],
      [
        "Focus (hypocentre)",
        "Exact underground fault point where seismic rupture begins."
      ],
      [
        "Shallow focus",
        "Rupture under 70 km deep producing far heavier surface shaking."
      ]
    ],
    "qs": [
      {
        "q": "Which seismic wave arrives first and can travel through BOTH solids and liquids?",
        "o": [
          "P-waves (fast push-pull waves at ~6 km/s)",
          "S-waves (side-to-side waves at ~3.5 km/s)",
          "Rolling surface waves",
          "Tsunami ocean waves"
        ],
        "a": 0,
        "e": "P-waves travel fastest (~6 km/s) and pass through both solid rock and liquid layers, whereas S-waves travel through solids only."
      },
      {
        "q": "Two M7.0 earthquakes strike: one at 12 km depth and one at 350 km depth. Which causes harsher surface shaking?",
        "o": [
          "The 350 km deep quake because waves speed up downward",
          "Both shake equally because they share the same magnitude",
          "The 12 km shallow-focus quake because waves lose far less energy",
          "Neither shakes the surface unless a volcano erupts"
        ],
        "a": 2,
        "e": "Shallow-focus quakes (< 70 km) have a short path to the surface, so seismic waves lose far less energy before hitting buildings."
      }
    ]
  },
  "scales": {
    "title": "Logarithmic magnitude vs Mercalli scale",
    "words": [
      [
        "Moment Magnitude",
        "Objective logarithmic scale measuring total energy released at the focus."
      ],
      [
        "Seismometer",
        "Instrument recording seismic waves on a seismograph trace."
      ],
      [
        "Modified Mercalli (I–XII)",
        "Subjective Roman-numeral scale of observed local shaking and damage."
      ],
      [
        "Liquefaction",
        "Waterlogged soft mud behaving like liquid during strong shaking."
      ],
      [
        "Amplitude vs energy",
        "+1.0 gives 10× wave amplitude and ≈32× energy; +2.0 gives 100× and 1,000×."
      ]
    ],
    "qs": [
      {
        "q": "Compared with an M5.0 earthquake, how much bigger are an M7.0 earthquake's wave amplitude and energy released?",
        "o": [
          "2× amplitude and 2× energy",
          "20× amplitude and 64× energy",
          "100× amplitude and 1,000× energy",
          "1,000× amplitude and 100× energy"
        ],
        "a": 2,
        "e": "+2.0 steps on the logarithmic Moment Magnitude scale multiplies amplitude by 10² (100×) and energy by 31.623² (1,000×)."
      },
      {
        "q": "Why did Town X (Mercalli X) suffer far worse damage than Town Y (Mercalli V) in the same M6.8 earthquake?",
        "o": [
          "Town X had a higher Moment Magnitude number than Town Y",
          "Town X sat on soft mud that amplified waves and had weak unreinforced brick",
          "Modified Mercalli only counts earthquakes over M7.0",
          "Town Y had no seismic waves reach its solid bedrock"
        ],
        "a": 1,
        "e": "One quake has one Moment Magnitude but many Mercalli intensities, because soft mud amplifies waves (and can liquefy) while weak brick collapses."
      }
    ]
  },
  "nepal": {
    "title": "Nepal 2015: causes, primary & secondary",
    "words": [
      [
        "Collision margin",
        "Indian Plate ramming Eurasian Plate (~4.5 cm/yr); quakes, no volcanoes."
      ],
      [
        "Gorkha M7.8",
        "25 April 2015 quake with a very shallow 8–15 km focus."
      ],
      [
        "Primary effects",
        "Direct shaking damage: ~9,000 dead, 3.5M homeless, Durbar Square collapsed."
      ],
      [
        "Secondary effects",
        "Knock-on hazards: Everest/Langtang avalanches, road landslides, ~$5B loss."
      ],
      [
        "LIC vulnerability",
        "Dense unreinforced brick homes on Kathmandu's soft ancient lake-bed clay."
      ]
    ],
    "qs": [
      {
        "q": "Which of these 2015 Nepal earthquake impacts is a SECONDARY effect?",
        "o": [
          "Collapse of Kathmandu's Dharahara Tower during shaking",
          "Over 600,000 unreinforced homes broken by ground waves",
          "Avalanches on Mount Everest and in Langtang Valley",
          "Over 7,000 school buildings cracking during the 60-second tremor"
        ],
        "a": 2,
        "e": "Avalanches and landslides were triggered afterward as knock-on slope failures, making them secondary effects."
      },
      {
        "q": "Nepal's ~$5 billion economic loss out of a ~$20 billion annual GDP equals roughly what share of its GDP?",
        "o": [
          "2.5% of annual GDP",
          "10% of annual GDP",
          "25% of annual GDP (estimates 25–35%)",
          "75% of annual GDP"
        ],
        "a": 2,
        "e": "5 ÷ 20 × 100 = 25% (estimates 25–35% of annual GDP), a devastating proportional shock for a Low-Income Country."
      }
    ]
  },
  "respond": {
    "title": "Nepal 2015: immediate vs long-term",
    "words": [
      [
        "Aid bottlenecks",
        "Single-runway Tribhuvan Airport, landslide-cut roads, and scarce helicopters."
      ],
      [
        "Immediate responses",
        "Hours–weeks life-saving aid: SAR teams, tents, water, Safety Check."
      ],
      [
        "Long-term responses",
        "Months–years rebuilding: seismic codes, mason training, schools, heritage."
      ],
      [
        "Build Back Better",
        "NRA staged $3,000 grants and 50,000+ masons trained in safe building."
      ],
      [
        "Operation Lionheart",
        "Singapore's 55-strong SCDF rescue contingent plus SAF airlift aid."
      ]
    ],
    "qs": [
      {
        "q": "Which pair correctly matches an IMMEDIATE response and a LONG-TERM response in Nepal 2015?",
        "o": [
          "Immediate: training 50,000 masons · Long-term: Facebook Safety Check",
          "Immediate: international SAR & emergency tents · Long-term: seismic codes & rebuilding schools",
          "Immediate: rebuilding Araniko Highway · Long-term: clean drinking water",
          "Immediate: restoring Durbar Square · Long-term: mobile field hospitals"
        ],
        "a": 1,
        "e": "Immediate responses (hours–weeks) save lives with SAR, tents, and water; long-term responses (months–years) rebuild safer codes and schools."
      },
      {
        "q": "What was one key DRAWBACK of paying Nepal's ~$3,000 housing grants in three engineer-inspected stages?",
        "o": [
          "Builders refused to use any timber or concrete at all",
          "Waiting for engineers in remote mountain valleys delayed permanent rehousing",
          "It stopped international charities from donating tents",
          "It caused the single runway at Tribhuvan Airport to close"
        ],
        "a": 1,
        "e": "Staged inspections enforced real seismic bands, but waiting for inspectors left remote families in iron shelters through winters and monsoons."
      }
    ]
  },
  "manage": {
    "title": "Reducing risk: Predict, Protect & Prepare",
    "words": [
      [
        "Seismic gap",
        "Locked fault stretch overdue to slip, used for 30-year probabilities."
      ],
      [
        "Early Warning (EEW)",
        "Detects fast P-waves after rupture to warn 5–60 s before S-waves."
      ],
      [
        "Base isolation",
        "Flexible rubber-and-lead foundation pads decoupling a building from ground motion."
      ],
      [
        "Cross-bracing",
        "Diagonal steel X-frames stopping walls twisting and shearing."
      ],
      [
        "LIC appropriate tech",
        "Low-cost horizontal timber ring-beams and lightweight corrugated roofs."
      ],
      [
        "Prepare",
        "Drop, Cover, Hold On drills, 72-hour whistle kits, and bolted shelves."
      ]
    ],
    "qs": [
      {
        "q": "An earthquake ruptures 210 km from a city (P-waves 6.0 km/s, S-waves 3.5 km/s). What is the gap between P- and S-wave arrivals at the city?",
        "o": [
          "10 seconds (45 s minus 35 s)",
          "25 seconds (60 s minus 35 s)",
          "60 seconds (95 s minus 35 s)",
          "95 seconds (60 s plus 35 s)"
        ],
        "a": 1,
        "e": "S-waves take 210 ÷ 3.5 = 60 s and P-waves take 210 ÷ 6.0 = 35 s, leaving a 25-second gap at the city (up to 60 s from an epicentre sensor)."
      },
      {
        "q": "Which earthquake-protection upgrade saves the most lives per dollar in rural Nepalese villages?",
        "o": [
          "Installing $50 million tuned mass dampers on top of mud huts",
          "Waiting for daily earthquake date predictions before evacuating",
          "Horizontal timber or concrete ring-beams, lightweight roofs, and mason training",
          "Building thicker unreinforced mud-brick walls with heavy stone roofs"
        ],
        "a": 2,
        "e": "Affordable appropriate technology — timber ring-beams, lighter corrugated roofs, and trained local masons — protects far more LIC families per dollar."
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
