(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var COLORS = [
    'pink', 'blue', 'paper', 'green', 'orange', 'paper',
    'pink', 'green', 'blue', 'orange', 'pink', 'paper', 'blue'
  ];
  var INTRO_MARKS = ['R', '✳', 'G', 'F', '/', '58', '+', '02', '≋', 'DZ', '•', '×', '!'];
  var COL_GROUPS = [
    [0, 1],
    [2, 3, 4],
    [5, 6],
    [7, 8, 9],
    [10, 11, 12]
  ];
  var AREAS = [
    'name', 'face', 'craft', 'tape', 'wave', 'work',
    'skate', 'stack', 'notes', 'git', 'years', 'off', 'hello'
  ];
  var FREQS = [220, 330, 440, 392, 262, 392, 330, 494];
  var PORTRAIT_MQ = window.matchMedia('(max-aspect-ratio: 11/10)');
  var REDUCED_MQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  var COL_GAP = 32;

  var data = window.PORTFOLIO_DATA;
  var wallEl;
  var spreadEl;
  var homeTiles = [];

  /* Spread state */
  var selectedIndex = null;
  var currentTopic = null;
  var isTransitioning = false;
  var currentLayoutMode = null;
  var pageIndex = 0;
  var pageCount = 1;

  /* Demo state */
  var tapeSteps = [true, false, true, true, false, false, true, false];
  var tapeBpm = 110;
  var tapePlaying = false;
  var audioCtx = null;
  var schedulerTimer = null;
  var nextNoteTime = 0;
  var currentStep = 0;
  var visualTimers = [];
  var activePadEls = [];
  var activePlayBtn = null;

  var signalCycles = 3;

  var kickflipDamping = 5;
  var kickflipRaf = null;
  var activeBoardGroup = null;

  var githubAbort = null;

  /* Contact form preserved state */
  var draftEmail = '';
  var draftMessage = '';
  var draftStatus = '';

  /* Intro cover state */
  var introCleanup = null;

  function prefersReducedMotion() {
    return REDUCED_MQ.matches;
  }

  function isPortrait() {
    return PORTRAIT_MQ.matches;
  }

  function validGithubUsername() {
    var u = (data && data.profile && data.profile.githubUsername || '').trim();
    return /^[A-Za-z0-9-]{1,39}$/.test(u) ? u : '';
  }

  function configuredEmail() {
    return (data && data.profile && data.profile.contactEmail || '').trim();
  }

  function getStory(topicKey) {
    var story = data.stories[topicKey];
    if (topicKey === 'github' && validGithubUsername() && story.configured) {
      return story.configured;
    }
    return story;
  }

  /* ---- Waveform SVG ---- */
  function drawWaveform(svg, f) {
    svg.setAttribute('viewBox', '0 0 240 78');
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var frag = document.createDocumentFragment();
    for (var i = 0; i < 52; i++) {
      var u = i / 51;
      var h = 6 + 68 * Math.abs(Math.sin(u * f * Math.PI) * Math.cos(u * Math.PI * 1.35));
      var x = 4.62 * i;
      var y = 39 - h / 2;
      var rect = document.createElementNS(SVG_NS, 'rect');
      rect.setAttribute('x', x.toFixed(2));
      rect.setAttribute('y', y.toFixed(2));
      rect.setAttribute('width', '3');
      rect.setAttribute('height', h.toFixed(2));
      rect.setAttribute('fill', 'currentColor');
      frag.appendChild(rect);
    }
    svg.appendChild(frag);
  }

  /* ---- Live London clock ---- */
  function startClock() {
    var clockEl = document.getElementById('london-clock');
    if (!clockEl) return;
    var tz = (data && data.profile && data.profile.timeZone) || 'Europe/London';
    var fmt;
    try {
      fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: tz,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
    } catch (e) {
      fmt = new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
    }
    function tick() {
      var str = fmt.format(new Date());
      clockEl.textContent = str;
      clockEl.setAttribute('datetime', str);
    }
    tick();
    window.setInterval(tick, 10000);
  }

  /* ---- Sync editable profile fields to home intro tile ---- */
  function syncProfileToHome() {
    if (!data || !data.profile) return;
    var introTile = homeTiles[0];
    if (!introTile) return;
    var locSpan = introTile.querySelector('.meta > span');
    if (locSpan && data.profile.location) {
      locSpan.textContent = data.profile.location;
    }
    var bigEl = introTile.querySelector('.intro-big');
    if (bigEl && data.profile.firstName && data.profile.lastName) {
      bigEl.textContent = '';
      bigEl.appendChild(document.createTextNode(data.profile.firstName));
      var burst = document.createElement('span');
      burst.className = 'burst';
      burst.setAttribute('aria-hidden', 'true');
      bigEl.appendChild(burst);
      bigEl.appendChild(document.createElement('br'));
      bigEl.appendChild(document.createTextNode(data.profile.lastName));
    }
  }

  /* ---- Intro cascade ---- */
  function runIntroIfFresh() {
    if (prefersReducedMotion()) return;
    var seen = false;
    try {
      seen = window.sessionStorage.getItem('ramziPrinted') === '1';
      window.sessionStorage.setItem('ramziPrinted', '1');
    } catch (e) {
      seen = false;
    }
    if (seen) return;

    var cover = document.createElement('div');
    cover.className = 'intro-cover grid-layer';
    cover.setAttribute('aria-hidden', 'true');

    var maskEls = new Array(13);
    COL_GROUPS.forEach(function (indices, cIdx) {
      var col = document.createElement('div');
      col.className = 'col col-' + (cIdx + 1);
      indices.forEach(function (i) {
        var mask = document.createElement('div');
        var color = COLORS[(3 * i + 4) % 13];
        mask.className = 'mask tile--' + color;
        mask.setAttribute('data-area', AREAS[i]);
        var mark = document.createElement('span');
        mark.className = 'mask-mark';
        mark.textContent = INTRO_MARKS[i];
        mask.appendChild(mark);
        col.appendChild(mask);
        maskEls[i] = mask;
      });
      cover.appendChild(col);
    });

    document.body.insertBefore(cover, document.querySelector('.grain'));

    var vw = window.innerWidth || 1;
    var vh = window.innerHeight || 1;
    var order = homeTiles.map(function (el, i) {
      var r = el.getBoundingClientRect();
      return { i: i, score: r.left / vw + 0.65 * (r.top / vh) };
    });
    order.sort(function (a, b) {
      return a.score - b.score || a.i - b.i;
    });

    var anims = [];
    order.forEach(function (entry, j) {
      var i = entry.i;
      var delay = 135 + 68 * j;
      var axis = i % 2 === 0 ? 'Y' : 'X';
      var a1 = maskEls[i].animate(
        [
          { transform: 'perspective(1100px) rotate' + axis + '(0deg)' },
          { transform: 'perspective(1100px) rotate' + axis + '(90deg)' }
        ],
        { delay: delay, duration: 200, easing: 'ease-in', fill: 'both' }
      );
      var a2 = homeTiles[i].animate(
        [
          { transform: 'perspective(1100px) rotate' + axis + '(-90deg)' },
          { transform: 'perspective(1100px) rotate' + axis + '(0deg)' }
        ],
        {
          delay: delay + 200,
          duration: 360,
          easing: 'cubic-bezier(0.14, 0.82, 0.25, 1)',
          fill: 'backwards'
        }
      );
      anims.push(a1, a2);
    });

    var cleaned = false;
    function finishIntro() {
      if (cleaned) return;
      cleaned = true;
      window.removeEventListener('keydown', onInterrupt, true);
      window.removeEventListener('pointerdown', onInterrupt, true);
      window.removeEventListener('resize', onInterrupt, true);
      anims.forEach(function (a) {
        try { a.cancel(); } catch (e) {}
      });
      homeTiles.forEach(function (t) {
        t.style.transform = '';
      });
      if (cover.parentNode) cover.parentNode.removeChild(cover);
      introCleanup = null;
    }

    function onInterrupt() {
      finishIntro();
    }

    introCleanup = finishIntro;
    window.addEventListener('keydown', onInterrupt, true);
    window.addEventListener('pointerdown', onInterrupt, true);
    window.addEventListener('resize', onInterrupt, true);

    Promise.all(
      anims.map(function (a) {
        return a.finished.catch(function () {});
      })
    ).then(finishIntro);
  }

  /* ---- Demo teardown ---- */
  function stopTapeAudio() {
    if (schedulerTimer !== null) {
      window.clearInterval(schedulerTimer);
      schedulerTimer = null;
    }
    visualTimers.forEach(function (id) {
      window.clearTimeout(id);
    });
    visualTimers = [];
    tapePlaying = false;
    if (audioCtx) {
      var ctx = audioCtx;
      audioCtx = null;
      try { ctx.close(); } catch (e) {}
    }
    activePadEls.forEach(function (p) {
      p.classList.remove('is-step');
    });
    if (activePlayBtn) {
      activePlayBtn.textContent = 'Lire';
      activePlayBtn.setAttribute('aria-pressed', 'false');
    }
  }

  function stopKickflip() {
    if (kickflipRaf !== null) {
      window.cancelAnimationFrame(kickflipRaf);
      kickflipRaf = null;
    }
  }

  function abortGithub() {
    if (githubAbort) {
      try { githubAbort.abort(); } catch (e) {}
      githubAbort = null;
    }
  }

  function teardownDemos() {
    stopTapeAudio();
    stopKickflip();
    abortGithub();
    activePadEls = [];
    activePlayBtn = null;
    activeBoardGroup = null;
  }

  /* ---- Pocket Tape Web Audio scheduler ---- */
  function startTapeAudio() {
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    stopTapeAudio();
    var ctx = new AudioCtx();
    audioCtx = ctx;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(function () {});
    }
    tapePlaying = true;
    currentStep = 0;
    nextNoteTime = ctx.currentTime + 0.03;
    if (activePlayBtn) {
      activePlayBtn.textContent = 'Stop';
      activePlayBtn.setAttribute('aria-pressed', 'true');
    }

    function schedule() {
      if (!tapePlaying || audioCtx !== ctx) return;
      var now = ctx.currentTime;
      if (nextNoteTime < now) {
        nextNoteTime = now + 0.01;
      }
      while (nextNoteTime < now + 0.11) {
        var stepIdx = currentStep;
        var t = nextNoteTime;
        if (tapeSteps[stepIdx]) {
          var osc = ctx.createOscillator();
          var gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(FREQS[stepIdx], t);
          gain.gain.setValueAtTime(0, t);
          gain.gain.linearRampToValueAtTime(0.13, t + 0.012);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.26);
        }
        (function (idx, targetCtx) {
          var waitMs = Math.max(0, (t - ctx.currentTime) * 1000);
          var tid = window.setTimeout(function () {
            if (!tapePlaying || audioCtx !== targetCtx) return;
            activePadEls.forEach(function (pad, pi) {
              pad.classList.toggle('is-step', pi === idx);
            });
          }, waitMs);
          visualTimers.push(tid);
        })(stepIdx, ctx);

        currentStep = (currentStep + 1) % 8;
        nextNoteTime += 30 / tapeBpm;
      }
    }

    schedule();
    schedulerTimer = window.setInterval(schedule, 25);
  }

  /* ---- Kickflip physics ---- */
  function runJump() {
    if (!activeBoardGroup) return;
    stopKickflip();
    var board = activeBoardGroup;
    var d = kickflipDamping;
    var endTime = 0.48 + 5 / d;
    var start = performance.now();
    var reduced = prefersReducedMotion();

    function frame(now) {
      var t = (now - start) / 1000;
      if (t >= endTime) {
        board.setAttribute('transform', 'translate(160 76)');
        kickflipRaf = null;
        return;
      }
      var h;
      if (t < 0.48) {
        h = 58 * Math.sin(Math.PI * t / 0.48);
      } else {
        var u = t - 0.48;
        h = 53 * Math.exp(-d * u) * Math.abs(Math.sin(14 * u));
      }
      var rot = reduced ? 0 : 360 * Math.max(0, 1 - t / 0.48);
      board.setAttribute(
        'transform',
        'translate(160 ' + (76 - h).toFixed(2) + ') rotate(' + rot.toFixed(2) + ')'
      );
      kickflipRaf = window.requestAnimationFrame(frame);
    }

    kickflipRaf = window.requestAnimationFrame(frame);
  }

  /* ---- Layout placement calculation ---- */
  function getPlacement(s, portrait) {
    var cols = s <= 1 ? '2-3' : s <= 4 ? '4-5' : '1-2';
    var sheet;
    var reserved;
    if (portrait) {
      if (s === 7) {
        sheet = 'top3';
        reserved = [0, 1, 9, 10];
      } else if (s === 3 || s === 4 || s === 6 || s === 8 || s === 11 || s === 12) {
        sheet = 'top4';
        reserved = [0, 1, 2, 5, 9, 10];
      } else {
        sheet = 'bot3';
        reserved = [3, 4, 6, 8, 11, 12];
      }
    } else {
      sheet = s === 7 ? 'top3' : (s === 3 || s === 4 || s === 6 || s === 8 || s === 11 || s === 12) ? 'top4' : 'bot3';
      if (s <= 1) {
        reserved = [2, 3, 4, 5, 6];
      } else if (s <= 4) {
        reserved = [7, 8, 9, 10, 11, 12];
      } else {
        reserved = [0, 1, 2, 3, 4];
      }
    }
    return { cols: cols, sheet: sheet, reserved: new Set(reserved) };
  }

  /* ---- Build a single supporting block inside a back cell ---- */
  function renderBlock(cell, block, ctxRefs) {
    if (!block) return;

    if (block.type === 'title') {
      var h2 = document.createElement('h2');
      h2.className = 'back-title fit-text';
      h2.textContent = block.text;
      cell.appendChild(h2);
      return;
    }

    if (block.type === 'fact') {
      var p = document.createElement('div');
      p.className = 'back-fact fit-text';
      p.textContent = block.text;
      cell.appendChild(p);
      return;
    }

    if (block.type === 'photo') {
      var img = document.createElement('img');
      img.src = block.src;
      img.alt = block.alt || '';
      cell.appendChild(img);
      return;
    }

    if (block.type === 'topic') {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pill';
      btn.textContent = block.label;
      btn.addEventListener('click', function () {
        switchTopic(block.to);
      });
      cell.appendChild(btn);
      return;
    }

    if (block.type === 'external') {
      var a = document.createElement('a');
      a.className = 'ext';
      a.href = block.href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = block.label;
      cell.appendChild(a);
      return;
    }

    if (block.type === 'wave') {
      var svg = document.createElementNS(SVG_NS, 'svg');
      svg.setAttribute('class', 'back-svg');
      svg.setAttribute('aria-hidden', 'true');
      drawWaveform(svg, block.f || 5);
      cell.appendChild(svg);
      return;
    }

    if (block.type === 'code') {
      var code = document.createElement('div');
      code.className = 'back-code';
      code.textContent = block.text;
      cell.appendChild(code);
      return;
    }

    if (block.type === 'meter') {
      var m = document.createElement('div');
      m.className = 'meter';
      var num = document.createElement('div');
      num.className = 'meter-num';
      num.textContent = block.value + '%';
      var lbl = document.createElement('div');
      lbl.className = 'meter-label';
      lbl.textContent = block.label;
      var track = document.createElement('div');
      track.className = 'meter-track';
      var fill = document.createElement('div');
      fill.className = 'meter-fill';
      fill.style.width = block.value + '%';
      track.appendChild(fill);
      m.appendChild(num);
      m.appendChild(lbl);
      m.appendChild(track);
      cell.appendChild(m);
      return;
    }

    if (block.type === 'control') {
      if (block.kind === 'buttons') {
        var grid = document.createElement('div');
        grid.className = 'pads';
        activePadEls = [];
        for (var k = 0; k < 8; k++) {
          (function (idx) {
            var pad = document.createElement('button');
            pad.type = 'button';
            pad.className = 'pad';
            pad.textContent = String(idx + 1);
            pad.setAttribute('aria-label', 'Pas ' + (idx + 1));
            pad.setAttribute('aria-pressed', tapeSteps[idx] ? 'true' : 'false');
            pad.addEventListener('click', function () {
              tapeSteps[idx] = !tapeSteps[idx];
              pad.setAttribute('aria-pressed', tapeSteps[idx] ? 'true' : 'false');
            });
            grid.appendChild(pad);
            activePadEls.push(pad);
          })(k);
        }
        cell.appendChild(grid);
        return;
      }

      if (block.kind === 'play') {
        var playBtn = document.createElement('button');
        playBtn.type = 'button';
        playBtn.className = 'pill';
        playBtn.textContent = tapePlaying ? 'Stop' : 'Lire';
        playBtn.setAttribute('aria-pressed', tapePlaying ? 'true' : 'false');
        playBtn.addEventListener('click', function () {
          if (tapePlaying) {
            stopTapeAudio();
          } else {
            startTapeAudio();
          }
        });
        activePlayBtn = playBtn;
        cell.appendChild(playBtn);
        return;
      }

      if (block.kind === 'signal') {
        var sigSvg = document.createElementNS(SVG_NS, 'svg');
        sigSvg.setAttribute('class', 'back-svg');
        sigSvg.setAttribute('role', 'img');
        sigSvg.setAttribute('aria-label', 'Waveform');
        drawWaveform(sigSvg, signalCycles);
        ctxRefs.signalSvg = sigSvg;
        cell.appendChild(sigSvg);
        return;
      }

      if (block.kind === 'board') {
        var bSvg = document.createElementNS(SVG_NS, 'svg');
        bSvg.setAttribute('class', 'back-svg');
        bSvg.setAttribute('viewBox', '0 0 320 92');
        bSvg.setAttribute('role', 'img');
        bSvg.setAttribute('aria-label', 'Skateboard motion study');

        var ground = document.createElementNS(SVG_NS, 'line');
        ground.setAttribute('x1', '5');
        ground.setAttribute('y1', '90');
        ground.setAttribute('x2', '315');
        ground.setAttribute('y2', '90');
        ground.setAttribute('stroke', 'currentColor');
        ground.setAttribute('stroke-width', '1');
        bSvg.appendChild(ground);

        var grp = document.createElementNS(SVG_NS, 'g');
        grp.setAttribute('transform', 'translate(160 76)');
        var deck = document.createElementNS(SVG_NS, 'path');
        deck.setAttribute('d', 'M-40 -6 Q-37 0 -28 0 L28 0 Q37 0 40 -6');
        deck.setAttribute('fill', 'none');
        deck.setAttribute('stroke', 'currentColor');
        deck.setAttribute('stroke-width', '6');
        grp.appendChild(deck);

        var w1 = document.createElementNS(SVG_NS, 'circle');
        w1.setAttribute('cx', '-21');
        w1.setAttribute('cy', '8');
        w1.setAttribute('r', '5');
        w1.setAttribute('fill', 'currentColor');
        grp.appendChild(w1);

        var w2 = document.createElementNS(SVG_NS, 'circle');
        w2.setAttribute('cx', '21');
        w2.setAttribute('cy', '8');
        w2.setAttribute('r', '5');
        w2.setAttribute('fill', 'currentColor');
        grp.appendChild(w2);

        bSvg.appendChild(grp);
        activeBoardGroup = grp;
        cell.appendChild(bSvg);
        return;
      }

      if (block.kind === 'jump') {
        var jBtn = document.createElement('button');
        jBtn.type = 'button';
        jBtn.className = 'pill';
        jBtn.textContent = 'Sauter';
        jBtn.addEventListener('click', runJump);
        cell.appendChild(jBtn);
        return;
      }

      if (block.kind === 'landings') {
        var wrap = document.createElement('div');
        wrap.className = 'landings';
        wrap.setAttribute('role', 'group');
        wrap.setAttribute('aria-label', 'Amorti à la réception');
        var opts = [
          { label: 'Souple', d: 2 },
          { label: 'Moyen', d: 5 },
          { label: 'Ferme', d: 10 }
        ];
        var buttons = [];
        opts.forEach(function (opt) {
          var lb = document.createElement('button');
          lb.type = 'button';
          lb.className = 'landing-btn';
          lb.textContent = opt.label;
          lb.setAttribute('aria-pressed', kickflipDamping === opt.d ? 'true' : 'false');
          lb.addEventListener('click', function () {
            kickflipDamping = opt.d;
            buttons.forEach(function (other, idx) {
              other.setAttribute('aria-pressed', opts[idx].d === opt.d ? 'true' : 'false');
            });
            runJump();
          });
          buttons.push(lb);
          wrap.appendChild(lb);
        });
        cell.appendChild(wrap);
        return;
      }
    }

    if (block.type === 'stepper') {
      var st = document.createElement('div');
      st.className = 'stepper';
      var val = document.createElement('div');
      val.className = 'stepper-val';
      val.setAttribute('aria-live', 'polite');

      var row = document.createElement('div');
      row.className = 'stepper-row';
      var dec = document.createElement('button');
      dec.type = 'button';
      dec.className = 'step-btn';
      dec.textContent = '−';
      var incBtn = document.createElement('button');
      incBtn.type = 'button';
      incBtn.className = 'step-btn';
      incBtn.textContent = '+';

      if (block.kind === 'tempo') {
        dec.setAttribute('aria-label', 'Diminuer le tempo');
        incBtn.setAttribute('aria-label', 'Augmenter le tempo');
        function syncTempo() {
          val.textContent = tapeBpm + ' bpm';
          dec.disabled = tapeBpm <= 70;
          incBtn.disabled = tapeBpm >= 160;
        }
        dec.addEventListener('click', function () {
          if (tapeBpm > 70) {
            tapeBpm = Math.max(70, tapeBpm - 5);
            syncTempo();
          }
        });
        incBtn.addEventListener('click', function () {
          if (tapeBpm < 160) {
            tapeBpm = Math.min(160, tapeBpm + 5);
            syncTempo();
          }
        });
        syncTempo();
      } else {
        dec.setAttribute('aria-label', 'Diminuer les cycles');
        incBtn.setAttribute('aria-label', 'Augmenter les cycles');
        function formatCycles(v) {
          var sVal = Number(v.toFixed(1));
          return String(sVal) + ' cycles';
        }
        function syncCycles() {
          val.textContent = formatCycles(signalCycles);
          dec.disabled = signalCycles <= 1;
          incBtn.disabled = signalCycles >= 12;
          if (ctxRefs.signalSvg) {
            drawWaveform(ctxRefs.signalSvg, signalCycles);
          }
        }
        dec.addEventListener('click', function () {
          if (signalCycles > 1) {
            signalCycles = Math.max(1, Math.round((signalCycles - 0.5) * 10) / 10);
            syncCycles();
          }
        });
        incBtn.addEventListener('click', function () {
          if (signalCycles < 12) {
            signalCycles = Math.min(12, Math.round((signalCycles + 0.5) * 10) / 10);
            syncCycles();
          }
        });
        syncCycles();
      }

      row.appendChild(dec);
      row.appendChild(incBtn);
      st.appendChild(val);
      st.appendChild(row);
      cell.appendChild(st);
      return;
    }

    if (block.type === 'repos') {
      var username = validGithubUsername();
      var list = document.createElement('div');
      list.className = 'repo-list';

      var curatedFallback = [
        { name: 'LotusDate', language: 'Rust' },
        { name: 'MultiProjects', language: 'Dart' },
        { name: 'android-cli-agent', language: 'Rust' }
      ];

      function appendRepoLink(name, lang) {
        var aLink = document.createElement('a');
        aLink.className = 'ext';
        aLink.href =
          'https://github.com/' +
          encodeURIComponent(username) +
          '/' +
          encodeURIComponent(name);
        aLink.target = '_blank';
        aLink.rel = 'noopener noreferrer';
        aLink.textContent = lang ? name + ' · ' + lang : name;
        list.appendChild(aLink);
      }

      function renderFallback() {
        list.textContent = '';
        curatedFallback.forEach(function (repo) {
          appendRepoLink(repo.name, repo.language);
        });
      }

      renderFallback();
      cell.appendChild(list);

      abortGithub();
      if (typeof AbortController !== 'undefined') {
        githubAbort = new AbortController();
      }
      var signal = githubAbort ? githubAbort.signal : undefined;
      window.fetch(
        'https://api.github.com/users/' + encodeURIComponent(username) + '/repos?sort=pushed&per_page=12',
        { signal: signal }
      )
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.json();
        })
        .then(function (repos) {
          if (!Array.isArray(repos) || repos.length === 0) return;
          if (!list.isConnected) return;
          var skip = { 'Connacri': true, 'Connacri.github.io': true, 'Porfolio': true };
          var filtered = repos.filter(function (repo) {
            return repo && !repo.fork && typeof repo.name === 'string' && repo.name && !skip[repo.name] && repo.size > 0;
          });
          if (!filtered.length) return;
          list.textContent = '';
          filtered.slice(0, 3).forEach(function (repo) {
            appendRepoLink(repo.name, repo.language || '');
          });
          if (!list.firstChild) renderFallback();
        })
        .catch(function () {
          /* Keep curated fallback links on network error, abort or rate limit. */
        });
      return;
    }

    if (block.type === 'field') {
      var label = document.createElement('label');
      label.className = 'field';
      var textSpan = document.createElement('span');
      textSpan.className = 'field-label';
      if (block.kind === 'email') {
        textSpan.textContent = 'Votre e-mail';
        var input = document.createElement('input');
        input.type = 'email';
        input.name = 'email';
        input.required = true;
        input.autocomplete = 'email';
        input.maxLength = 150;
        input.setAttribute('form', 'contact-form');
        input.value = draftEmail;
        input.addEventListener('input', function () {
          draftEmail = input.value;
        });
        ctxRefs.emailInput = input;
        label.appendChild(textSpan);
        label.appendChild(input);
      } else {
        textSpan.textContent = 'Votre projet';
        var ta = document.createElement('textarea');
        ta.name = 'message';
        ta.required = true;
        ta.maxLength = 1500;
        ta.setAttribute('form', 'contact-form');
        ta.value = draftMessage;
        ta.addEventListener('input', function () {
          ta.setCustomValidity('');
          draftMessage = ta.value;
        });
        ctxRefs.messageInput = ta;
        label.appendChild(textSpan);
        label.appendChild(ta);
      }
      cell.appendChild(label);
      return;
    }

    if (block.type === 'submit') {
      var emailAddr = configuredEmail();
      var subBtn = document.createElement('button');
      subBtn.type = 'submit';
      subBtn.className = 'pill';
      subBtn.setAttribute('form', 'contact-form');
      subBtn.textContent = emailAddr ? 'Envoyer' : 'Enregistrer';
      cell.appendChild(subBtn);
      return;
    }

    if (block.type === 'status') {
      var stEl = document.createElement('div');
      stEl.className = 'status-text';
      stEl.setAttribute('aria-live', 'polite');
      var configured = configuredEmail();
      var initialMsg = configured
        ? 'Ouvre votre messagerie avant envoi.'
        : 'Mode démo : télécharge un brouillon.';
      stEl.textContent = draftStatus || initialMsg;
      ctxRefs.statusEl = stEl;
      cell.appendChild(stEl);
    }
  }

  /* ---- Build the entire spread DOM ---- */
  function buildSpreadDOM(s, topicKey, openedByKey) {
    var portrait = isPortrait();
    currentLayoutMode = portrait ? 'portrait' : 'wide';
    var placement = getPlacement(s, portrait);
    var story = getStory(topicKey);
    var titleBlock = story.blocks[0];
    var titleText = titleBlock && titleBlock.text ? titleBlock.text : topicKey;

    spreadEl.innerHTML = '';
    spreadEl.setAttribute('data-cols', placement.cols);
    spreadEl.setAttribute('data-sheet', placement.sheet);
    spreadEl.setAttribute('aria-label', titleText);

    var ctxRefs = {};

    /* Semantic form element for contact topic */
    if (topicKey === 'hello') {
      var form = document.createElement('form');
      form.id = 'contact-form';
      form.style.position = 'absolute';
      form.style.width = '0';
      form.style.height = '0';
      form.style.overflow = 'hidden';
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var em = ctxRefs.emailInput;
        var ms = ctxRefs.messageInput;
        var st = ctxRefs.statusEl;
        if (!em || !ms) return;
        if (!em.checkValidity()) {
          em.reportValidity();
          em.focus();
          return;
        }
        if (ms.value.trim().length === 0) {
          ms.setCustomValidity('Veuillez décrire votre projet.');
          ms.reportValidity();
          ms.focus();
          return;
        }
        ms.setCustomValidity('');
        var body = ms.value + '\n\nRépondre à : ' + em.value;
        var addr = configuredEmail();
        if (addr && /^[^\s@?&]+@[^\s@?&]+$/.test(addr)) {
          var addrParts = addr.split('@');
          var mailto =
            'mailto:' +
            encodeURIComponent(addrParts[0]) +
            '@' +
            encodeURIComponent(addrParts[1]) +
            '?subject=' +
            encodeURIComponent('Contact projet — Portfolio') +
            '&body=' +
            encodeURIComponent(body);
          var link = document.createElement('a');
          link.href = mailto;
          link.style.display = 'none';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        } else {
          var blob = new Blob([body], { type: 'text/plain;charset=utf-8' });
          var url = URL.createObjectURL(blob);
          var dl = document.createElement('a');
          dl.href = url;
          dl.download = 'projet-brouillon.txt';
          dl.style.display = 'none';
          document.body.appendChild(dl);
          dl.click();
          document.body.removeChild(dl);
          window.setTimeout(function () {
            URL.revokeObjectURL(url);
          }, 1000);
          draftStatus = 'Brouillon enregistré.';
          if (st) st.textContent = draftStatus;
        }
      });
      spreadEl.appendChild(form);
    }

    var backCells = new Array(13);
    var closeBtn = null;
    var blockCursor = 0;

    COL_GROUPS.forEach(function (indices, cIdx) {
      var col = document.createElement('div');
      col.className = 'col col-' + (cIdx + 1);
      indices.forEach(function (j) {
        var cell = document.createElement('div');
        cell.setAttribute('data-i', String(j));
        cell.setAttribute('data-area', AREAS[j]);

        if (j === s) {
          cell.className = 'back back--selected';
          closeBtn = document.createElement('button');
          closeBtn.type = 'button';
          closeBtn.className = 'pill' + (openedByKey ? ' is-key-focus' : '');
          closeBtn.setAttribute('aria-label', 'Fermer et revenir au portfolio');
          var xSpan = document.createElement('span');
          xSpan.className = 'close-x';
          xSpan.setAttribute('aria-hidden', 'true');
          xSpan.textContent = '×';
          closeBtn.appendChild(xSpan);
          closeBtn.appendChild(document.createTextNode('Fermer'));
          closeBtn.addEventListener('blur', function () {
            closeBtn.classList.remove('is-key-focus');
          });
          closeBtn.addEventListener('click', closeSpread);
          cell.appendChild(closeBtn);
        } else if (placement.reserved.has(j)) {
          cell.className = 'back back--blank';
          cell.setAttribute('aria-hidden', 'true');
        } else {
          var color = COLORS[(j + 2 * s) % 13];
          cell.className = 'back back--' + color;
          var block = story.blocks[blockCursor];
          blockCursor += 1;
          renderBlock(cell, block, ctxRefs);
        }

        col.appendChild(cell);
        backCells[j] = cell;
      });
      spreadEl.appendChild(col);
    });

    /* Reading sheet */
    var sheet = document.createElement('article');
    sheet.className = 'sheet';
    sheet.setAttribute('aria-label', titleText);

    var inner = document.createElement('div');
    inner.className = 'sheet-inner';

    var prose = document.createElement('div');
    prose.className = 'prose';
    story.article.forEach(function (para) {
      var p = document.createElement('p');
      var pipeIdx = para.indexOf('|');
      if (pipeIdx !== -1) {
        var strong = document.createElement('strong');
        strong.className = 'subhead';
        strong.textContent = para.slice(0, pipeIdx);
        p.appendChild(strong);
        p.appendChild(document.createTextNode(para.slice(pipeIdx + 1)));
      } else {
        p.textContent = para;
      }
      prose.appendChild(p);
    });

    prose.addEventListener(
      'wheel',
      function (e) {
        e.preventDefault();
      },
      { passive: false }
    );
    prose.addEventListener('scroll', function () {
      var expected = pageIndex * (prose.clientWidth + COL_GAP);
      if (Math.abs(prose.scrollLeft - expected) > 1) {
        prose.scrollLeft = expected;
      }
    });

    var pager = document.createElement('div');
    pager.className = 'pager';
    pager.hidden = true;

    var backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'pager-btn';
    backBtn.textContent = 'Préc.';

    var countEl = document.createElement('span');
    countEl.className = 'pager-count';
    countEl.setAttribute('aria-live', 'polite');
    countEl.textContent = '1 / 1';

    var nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'pager-btn';
    nextBtn.textContent = 'Suiv.';

    backBtn.addEventListener('click', function () {
      goPage(pageIndex - 1, backBtn, nextBtn);
    });
    nextBtn.addEventListener('click', function () {
      goPage(pageIndex + 1, nextBtn, backBtn);
    });

    pager.appendChild(backBtn);
    pager.appendChild(countEl);
    pager.appendChild(nextBtn);

    inner.appendChild(prose);
    inner.appendChild(pager);
    sheet.appendChild(inner);
    spreadEl.appendChild(sheet);

    return {
      backCells: backCells,
      sheet: sheet,
      closeBtn: closeBtn,
      prose: prose,
      pager: pager,
      backBtn: backBtn,
      nextBtn: nextBtn,
      countEl: countEl
    };
  }

  /* ---- Binary-search text fitting for titles & short fact cells ---- */
  function fitShortLabels() {
    var nodes = Array.prototype.slice.call(spreadEl.querySelectorAll('.fit-text'));
    if (!nodes.length) return;

    var items = [];
    for (var idx = 0; idx < nodes.length; idx++) {
      var el = nodes[idx];
      var parent = el.parentElement;
      if (!parent || parent.clientHeight === 0 || parent.clientWidth === 0) continue;
      items.push({
        el: el,
        lo: 6,
        hi: Math.min(155, parent.clientHeight * 0.74),
        maxH: parent.clientHeight * 0.93
      });
    }
    if (!items.length) return;

    for (var step = 0; step < 9; step++) {
      /* Batch writes */
      for (var w = 0; w < items.length; w++) {
        var mid = (items[w].lo + items[w].hi) / 2;
        items[w].mid = mid;
        items[w].el.style.fontSize = mid + 'px';
      }
      /* Batch reads */
      for (var r = 0; r < items.length; r++) {
        var it = items[r];
        var fits =
          it.el.scrollWidth <= it.el.clientWidth &&
          it.el.scrollHeight <= it.maxH;
        if (fits) {
          it.lo = it.mid;
        } else {
          it.hi = it.mid;
        }
      }
    }

    /* Final batch write: 98% of highest passing size rounded down to 0.1 */
    for (var f = 0; f < items.length; f++) {
      var finalSize = Math.floor(items[f].lo * 0.98 * 10) / 10;
      items[f].el.style.fontSize = finalSize + 'px';
    }
  }

  /* ---- Pagination measurement ---- */
  function paginateArticle() {
    var prose = spreadEl.querySelector('.prose');
    var pager = spreadEl.querySelector('.pager');
    if (!prose || !pager) return;
    var backBtn = pager.children[0];
    var countEl = pager.children[1];
    var nextBtn = pager.children[2];

    pager.hidden = true;
    prose.scrollLeft = 0;

    if (prose.scrollWidth > prose.clientWidth + 2) {
      pager.hidden = false;
    }

    var cw = prose.clientWidth;
    var sw = prose.scrollWidth;
    if (cw > 0) {
      pageCount = Math.max(1, Math.round((sw + COL_GAP) / (cw + COL_GAP)));
    } else {
      pageCount = 1;
    }

    if (pageCount <= 1) {
      pager.hidden = true;
      pageIndex = 0;
      prose.scrollLeft = 0;
      return;
    }

    pager.hidden = false;
    pageIndex = Math.max(0, Math.min(pageIndex, pageCount - 1));
    prose.scrollLeft = pageIndex * (prose.clientWidth + COL_GAP);
    countEl.textContent = (pageIndex + 1) + ' / ' + pageCount;
    backBtn.disabled = pageIndex === 0;
    nextBtn.disabled = pageIndex >= pageCount - 1;
  }

  function goPage(nextIdx, pressedBtn, otherBtn) {
    var prose = spreadEl.querySelector('.prose');
    var pager = spreadEl.querySelector('.pager');
    if (!prose || !pager || pager.hidden) return;
    var clamped = Math.max(0, Math.min(nextIdx, pageCount - 1));
    if (clamped === pageIndex) return;
    pageIndex = clamped;
    prose.scrollLeft = pageIndex * (prose.clientWidth + COL_GAP);
    var backBtn = pager.children[0];
    var countEl = pager.children[1];
    var nextBtn = pager.children[2];
    countEl.textContent = (pageIndex + 1) + ' / ' + pageCount;
    backBtn.disabled = pageIndex === 0;
    nextBtn.disabled = pageIndex >= pageCount - 1;
    if (pressedBtn && pressedBtn.disabled && otherBtn) {
      otherBtn.focus({ preventScroll: true });
    }
  }

  /* ---- Open spread from home ---- */
  function openSpread(s, topicKey, openedByKey) {
    if (isTransitioning || selectedIndex !== null) return;
    if (introCleanup) introCleanup();

    selectedIndex = s;
    currentTopic = topicKey;
    pageIndex = 0;
    draftStatus = '';

    var vw = window.innerWidth || 1;
    var vh = window.innerHeight || 1;
    var rects = homeTiles.map(function (t) {
      return t.getBoundingClientRect();
    });

    wallEl.inert = true;
    wallEl.setAttribute('aria-hidden', 'true');

    var built = buildSpreadDOM(s, topicKey, openedByKey);
    spreadEl.hidden = false;

    fitShortLabels();
    paginateArticle();

    if (built.closeBtn) {
      built.closeBtn.focus({ preventScroll: true });
    }

    if (prefersReducedMotion()) {
      wallEl.classList.add('wall--covered');
      return;
    }

    isTransitioning = true;
    var xs = rects[s].left;
    var ys = rects[s].top;
    var anims = [];

    for (var i = 0; i < 13; i++) {
      var delay = 290 * Math.hypot((rects[i].left - xs) / vw, (rects[i].top - ys) / vh);
      var dir = i < s ? -1 : 1;
      var outAnim = homeTiles[i].animate(
        [
          { transform: 'perspective(1100px) rotateY(0deg)' },
          { transform: 'perspective(1100px) rotateY(' + (dir * 90) + 'deg)' }
        ],
        { delay: delay, duration: 185, easing: 'ease-in', fill: 'both' }
      );
      var inAnim = built.backCells[i].animate(
        [
          { transform: 'perspective(1100px) rotateY(' + (-dir * 90) + 'deg)' },
          { transform: 'perspective(1100px) rotateY(0deg)' }
        ],
        {
          delay: delay + 185,
          duration: 270,
          easing: 'cubic-bezier(0.16, 0.72, 0.32, 1)',
          fill: 'backwards'
        }
      );
      anims.push(outAnim, inAnim);
    }

    var sheetAnim = built.sheet.animate(
      [{ opacity: 0 }, { opacity: 1 }],
      { delay: 380, duration: 270, easing: 'ease-out', fill: 'backwards' }
    );
    anims.push(sheetAnim);

    Promise.all(
      anims.map(function (a) {
        return a.finished.catch(function () {});
      })
    ).then(function () {
      wallEl.classList.add('wall--covered');
      anims.forEach(function (a) {
        try { a.cancel(); } catch (e) {}
      });
      isTransitioning = false;
    });
  }

  /* ---- Switch topic inside open spread ---- */
  function switchTopic(nextTopic) {
    if (isTransitioning || selectedIndex === null) return;
    teardownDemos();
    currentTopic = nextTopic;
    pageIndex = 0;
    draftStatus = '';

    var built = buildSpreadDOM(selectedIndex, nextTopic, false);
    fitShortLabels();
    paginateArticle();

    if (built.closeBtn) {
      built.closeBtn.focus({ preventScroll: true });
    }

    if (prefersReducedMotion()) return;

    isTransitioning = true;
    var anims = [];
    anims.push(
      built.sheet.animate(
        [{ opacity: 0 }, { opacity: 1 }],
        { duration: 320, easing: 'ease-out', fill: 'backwards' }
      )
    );

    var staggerIdx = 0;
    for (var i = 0; i < 13; i++) {
      if (i === selectedIndex) continue;
      anims.push(
        built.backCells[i].animate(
          [
            { transform: 'perspective(1000px) rotateX(85deg)' },
            { transform: 'perspective(1000px) rotateX(0deg)' }
          ],
          {
            delay: staggerIdx * 12,
            duration: 360,
            easing: 'ease-out',
            fill: 'backwards'
          }
        )
      );
      staggerIdx += 1;
    }

    Promise.all(
      anims.map(function (a) {
        return a.finished.catch(function () {});
      })
    ).then(function () {
      anims.forEach(function (a) {
        try { a.cancel(); } catch (e) {}
      });
      isTransitioning = false;
    });
  }

  /* ---- Close spread back to home poster ---- */
  function closeSpread() {
    if (isTransitioning || selectedIndex === null) return;
    teardownDemos();

    var s = selectedIndex;
    wallEl.classList.remove('wall--covered');

    function finishClose() {
      spreadEl.hidden = true;
      spreadEl.innerHTML = '';
      spreadEl.removeAttribute('data-cols');
      spreadEl.removeAttribute('data-sheet');
      spreadEl.removeAttribute('aria-label');
      homeTiles.forEach(function (t) {
        t.style.transform = '';
      });
      wallEl.inert = false;
      wallEl.removeAttribute('aria-hidden');
      selectedIndex = null;
      currentTopic = null;
      currentLayoutMode = null;
      isTransitioning = false;
      if (homeTiles[s]) {
        homeTiles[s].focus({ preventScroll: true });
      }
    }

    if (prefersReducedMotion()) {
      finishClose();
      return;
    }

    isTransitioning = true;
    var vw = window.innerWidth || 1;
    var vh = window.innerHeight || 1;
    var rects = homeTiles.map(function (t) {
      return t.getBoundingClientRect();
    });
    var xs = rects[s].left;
    var ys = rects[s].top;

    var backCells = new Array(13);
    spreadEl.querySelectorAll('.back').forEach(function (el) {
      var idx = parseInt(el.getAttribute('data-i'), 10);
      backCells[idx] = el;
    });
    var sheet = spreadEl.querySelector('.sheet');
    var anims = [];

    if (sheet) {
      anims.push(
        sheet.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 115,
          easing: 'ease-out',
          fill: 'forwards'
        })
      );
    }

    for (var i = 0; i < 13; i++) {
      var delay = 290 * Math.hypot((rects[i].left - xs) / vw, (rects[i].top - ys) / vh);
      var dir = i < s ? 1 : -1;
      if (backCells[i]) {
        anims.push(
          backCells[i].animate(
            [
              { transform: 'perspective(1100px) rotateY(0deg)' },
              { transform: 'perspective(1100px) rotateY(' + (dir * 90) + 'deg)' }
            ],
            { delay: delay, duration: 185, easing: 'ease-in', fill: 'both' }
          )
        );
      }
      anims.push(
        homeTiles[i].animate(
          [
            { transform: 'perspective(1100px) rotateY(' + (-dir * 90) + 'deg)' },
            { transform: 'perspective(1100px) rotateY(0deg)' }
          ],
          {
            delay: delay + 185,
            duration: 270,
            easing: 'cubic-bezier(0.16, 0.72, 0.32, 1)',
            fill: 'backwards'
          }
        )
      );
    }

    Promise.all(
      anims.map(function (a) {
        return a.finished.catch(function () {});
      })
    ).then(function () {
      anims.forEach(function (a) {
        try { a.cancel(); } catch (e) {}
      });
      finishClose();
    });
  }

  /* ---- Resize & orientation handling ---- */
  var resizeRaf = null;
  function handleResize() {
    if (selectedIndex === null) return;
    if (resizeRaf !== null) window.cancelAnimationFrame(resizeRaf);
    resizeRaf = window.requestAnimationFrame(function () {
      resizeRaf = null;
      if (selectedIndex === null) return;
      var nextMode = isPortrait() ? 'portrait' : 'wide';
      if (nextMode !== currentLayoutMode) {
        var wasFocusedField = null;
        if (document.activeElement && document.activeElement.name) {
          wasFocusedField = document.activeElement.name;
        }
        var wasPlaying = tapePlaying;
        if (wasPlaying) stopTapeAudio();
        stopKickflip();
        abortGithub();
        buildSpreadDOM(selectedIndex, currentTopic, false);
        if (wasPlaying) startTapeAudio();
        if (wasFocusedField) {
          var fieldEl = spreadEl.querySelector('[name="' + wasFocusedField + '"]');
          if (fieldEl) fieldEl.focus({ preventScroll: true });
        }
      }
      fitShortLabels();
      paginateArticle();
    });
  }

  /* ---- Keyboard navigation inside open spread ---- */
  function handleKeydown(e) {
    if (selectedIndex === null || isTransitioning) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeSpread();
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    var active = document.activeElement;
    if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA')) return;

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goPage(pageIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPage(pageIndex - 1);
    }
  }

  /* ---- Init ---- */
  function init() {
    wallEl = document.getElementById('wall');
    spreadEl = document.getElementById('spread');
    if (!wallEl || !spreadEl || !data) return;

    homeTiles = Array.prototype.slice.call(wallEl.querySelectorAll('.tile'));
    homeTiles.sort(function (a, b) {
      return parseInt(a.getAttribute('data-i'), 10) - parseInt(b.getAttribute('data-i'), 10);
    });

    syncProfileToHome();

    var homeWave = document.getElementById('home-waveform');
    if (homeWave) {
      drawWaveform(homeWave, 3);
    }

    startClock();

    homeTiles.forEach(function (tile) {
      tile.addEventListener('click', function (e) {
        var idx = parseInt(tile.getAttribute('data-i'), 10);
        var topic = tile.getAttribute('data-topic');
        var openedByKey = e.detail === 0;
        openSpread(idx, topic, openedByKey);
      });
    });

    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeydown);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        if (selectedIndex !== null) {
          fitShortLabels();
          paginateArticle();
        }
      });
    }

    runIntroIfFresh();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
