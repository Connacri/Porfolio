/* Editable portfolio profile, stories and supporting tile blocks. */
window.PORTFOLIO_DATA = {
  profile: {
    name: 'Mina Ko',
    firstName: 'MINA',
    lastName: 'KO',
    location: 'London, UK',
    timeZone: 'Europe/London',
    jobTitle: 'Software engineer',
    knowsAbout: ['Web Audio', 'Rust', 'TypeScript', 'Motion design'],
    /* Optional integrations: leave blank for default demo mode. */
    githubUsername: '',
    contactEmail: ''
  },

  stories: {
    intro: {
      article: [
        'I’m the developer teams call when an interface looks sharp yet still feels slightly off the beat.',
        'I work solo out of East London. Most days I sit between a designer’s rough sketch, a player’s stubborn complaint and an ageing laptop struggling to keep a browser smooth.',
        'A percussionist once admitted she kept eyeing the start button just to confirm her tap had registered. Now I test by asking people to run a pattern, look away and tweak it blind.',
        'If you’re sizing me up for a build, open Pocket Tape first. Play a rhythm, read how the scheduler avoids drift and inspect the trade-off. Experience outlines the bigger products I’ve shipped.'
      ],
      blocks: [
        { type: 'title', text: 'Hi, I’m Mina.' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p0.jpg', alt: 'Mina Ko' },
        { type: 'topic', label: 'My projects', to: 'work' },
        { type: 'fact', text: 'East London' },
        { type: 'topic', label: 'Experience', to: 'years' },
        { type: 'topic', label: 'Say hello', to: 'hello' },
        { type: 'wave', f: 5 },
        { type: 'fact', text: 'Bassist. Unhurried.' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p3.jpg', alt: 'Orange telephone cord' }
      ]
    },

    about: {
      article: [
        'The first piece of gear I ever took apart was a 1998 four-track cassette deck whose low notes drifted constantly.',
        'At first I blamed my fretting hand. Then I tracked one held synth chord, lifted my fingers completely and heard the pitch sway by itself. I dabbed paint onto a plastic reel and watched its uneven spin.',
        'After spending July tightening the rubber drive belt, the tuning finally locked in. Strangers to the quirk wouldn’t miss it, yet I did immediately. My earliest audio code added a subtle wobble knob back in.',
        'That same deck still rests on a bracket above my monitor. I track practice sketches on it, and every few months its tiny drift stays in the mix.'
      ],
      blocks: [
        { type: 'title', text: 'First teardown' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p1.jpg', alt: 'Pocket tape player' },
        { type: 'fact', text: '1998 deck' },
        { type: 'topic', label: 'Pocket Tape', to: 'tape' },
        { type: 'wave', f: 5 },
        { type: 'topic', label: 'Recordings', to: 'off' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p0.jpg', alt: 'Mina Ko' },
        { type: 'fact', text: 'Four tracks' },
        { type: 'fact', text: 'East London' }
      ]
    },

    craft: {
      article: [
        'At our first soundcheck I put one trigger in front of the drummer to see if she hits it effortlessly.',
        'When scoping an instrument, I build the tightest loop from launch to sound. Load a patch, pick a voice and fire it twice. I wire live browser audio first before polishing panels, sliders or chrome.',
        'Next I set the trackpad aside. I trace where keyboard focus moves, verify Space never double-fires a pad and check one-handed stop. Then I repeat everything while the viewport repaints a dense waveform.',
        'Each sprint ends with a playable build, a brief note explaining our trade-offs and a script covering the trickiest edge case. That guard rail lets designers iterate without reviving old glitches.'
      ],
      blocks: [
        { type: 'title', text: 'One trigger.' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p1.jpg', alt: 'Pocket tape player' },
        { type: 'topic', label: 'Try a beat', to: 'tape' },
        { type: 'fact', text: 'Tab + Enter' },
        { type: 'topic', label: 'Timing notes', to: 'notes' },
        { type: 'topic', label: 'My tools', to: 'stack' },
        { type: 'wave', f: 5 },
        { type: 'fact', text: 'At soundcheck' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p0.jpg', alt: 'Mina Ko' }
      ]
    },

    tape: {
      article: [
        'I wanted a pocket notebook for those brief moments between catching a groove on the street and losing it.',
        'I built an eight-step sequencer that executes straight in the browser. Its default loop came from tapping a bike bell at a crossing. Pure sine tones handle playback, so audio starts instantly with zero sample fetches.',
        'Try muting step four and lighting up step five. That nudges the pulse forward by an eighth note. Adjust the tempo mid-loop and follow the white bar gliding beneath the pads.',
        'My early prototype drove sound off screen repaints, so any heavy layout frame tripped the rhythm. Separating the two clocks fixed it. Upcoming hits queue slightly early, while visual frames simply catch up cleanly.'
      ],
      blocks: [
        { type: 'title', text: 'Pocket Tape' },
        { type: 'control', kind: 'buttons' },
        { type: 'control', kind: 'play' },
        { type: 'stepper', kind: 'tempo' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p1.jpg', alt: 'Pocket tape player' },
        { type: 'topic', label: 'How it works', to: 'notes' },
        { type: 'fact', text: 'Web Audio' },
        { type: 'topic', label: 'All projects', to: 'work' },
        { type: 'wave', f: 5 }
      ]
    },

    wave: {
      article: [
        'A track preview needed to sit beside a song title on a phone, yet plotting every sample formed one solid block.',
        'For this sketch I replaced recorded audio with a predictable formula. Each of the 52 bars samples a fast sine multiplied against a slower cosine, using absolute values so every bar mirrors cleanly from centre.',
        'Raise the cycle count. The rapid ripples pack tighter across the strip while the wide envelope trough holds steady from the slower wave.',
        'This remains a visual study. Inside a real audio editor I’d retain the loudest peak per slice, because sampling a single instant can skip a sharp snare transient between adjacent bars.'
      ],
      blocks: [
        { type: 'title', text: 'Signal' },
        { type: 'control', kind: 'signal' },
        { type: 'stepper', kind: 'cycles' },
        { type: 'fact', text: '52 bars' },
        { type: 'topic', label: 'All projects', to: 'work' },
        { type: 'topic', label: 'Kickflip', to: 'skate' },
        { type: 'code', text: 'sin(x × cycles)' },
        { type: 'topic', label: 'Pocket Tape', to: 'tape' },
        { type: 'fact', text: 'SVG' }
      ]
    },

    work: {
      article: [
        'Three focused browser experiments I designed and coded to settle real questions from larger client builds.',
        'Pocket Tape · 2026|Can a web sequencer hold steady groove while the UI stays busy? Edit the beat live, then open the timing note for the clock design.',
        'Kickflip · 2025|Why does a brief transition still feel sluggish? I let a skateboard land one identical arc three ways so designers could judge the final frames.',
        'Signal · 2024|How much audio detail survives inside a slim mobile strip? I distilled two intersecting waves into 52 crisp bars and exposed the sampling rule.'
      ],
      blocks: [
        { type: 'title', text: 'Selected work' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p1.jpg', alt: 'Pocket tape player' },
        { type: 'topic', label: 'Pocket Tape', to: 'tape' },
        { type: 'topic', label: 'Kickflip', to: 'skate' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p2.jpg', alt: 'Skater mid-jump' },
        { type: 'topic', label: 'Signal', to: 'wave' },
        { type: 'wave', f: 5 },
        { type: 'fact', text: '2024–26' },
        { type: 'topic', label: 'Contact', to: 'hello' }
      ]
    },

    skate: {
      article: [
        'A designer and I kept trimming an animation’s duration, yet the object still felt sluggish on impact.',
        'I built this motion sketch so we could isolate what snappy meant. Every jump spends exactly 480 milliseconds aloft; only the energy surviving touchdown varies.',
        'Compare the soft setting against the firm one while watching the wheels meet the line. A decaying sine sets each rebound, and damping controls how quickly that remaining bounce dies out.',
        'Keeping the full flight arc while trimming the extra rebound gave the landing real weight and clarity without rushing the airborne spin we already liked.'
      ],
      blocks: [
        { type: 'title', text: 'Kickflip' },
        { type: 'control', kind: 'board' },
        { type: 'control', kind: 'jump' },
        { type: 'control', kind: 'landings' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p2.jpg', alt: 'Skater mid-jump' },
        { type: 'topic', label: 'Read the note', to: 'spring' },
        { type: 'fact', text: '480 ms' },
        { type: 'topic', label: 'All projects', to: 'work' },
        { type: 'code', text: 'exp(−d × t)' }
      ]
    },

    stack: {
      article: [
        'These shares reflect a typical month shipping a rehearsal sampler. The split shifts depending on which layer needs attention next.',
        'TypeScript · 45%|I define pad routing, key bindings and session mutations together so pointer clicks and keyboard shortcuts always share one code path.',
        'Rust · 30%|I write core sample slicing and DSP routines in Rust for fast unit tests, then expose a narrow WebAssembly bridge to the browser.',
        'CSS · 15% and Python · 10%|CSS drives fluid pad geometry and unmistakable focus rings. Small Python scripts synthesize reference tones so I can verify drawn peak positions.'
      ],
      blocks: [
        { type: 'title', text: 'My stack' },
        { type: 'meter', value: 45, label: 'TypeScript' },
        { type: 'meter', value: 30, label: 'Rust' },
        { type: 'meter', value: 15, label: 'CSS' },
        { type: 'meter', value: 10, label: 'Python' },
        { type: 'topic', label: 'GitHub', to: 'github' },
        { type: 'topic', label: 'My projects', to: 'work' },
        { type: 'wave', f: 5 },
        { type: 'fact', text: 'One month' }
      ]
    },

    notes: {
      article: [
        'Steady beats in a browser',
        'At 120 beats per minute an eighth note spans 125 milliseconds. I wired a standard timer to fire each tone, and it sounded effortless until I dragged the window.',
        'Main-thread timers queue behind layout work, so notes arrived late. Highlighting a pad and triggering sound inside the same callback made both appear locked together even as the groove visibly stumbled.',
        'Pocket Tape polls every 25 milliseconds and checks the hardware audio clock for events due within 110 milliseconds. Sound schedules with sample accuracy while the visual highlight updates on the next free frame.',
        'Why cap lookahead at 110? A wider window survives heavier stalls, yet locks in extra beats before a player can flip a pad. Live edits should respond right away.'
      ],
      blocks: [
        { type: 'title', text: 'Steady beats' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p1.jpg', alt: 'Pocket tape player' },
        { type: 'fact', text: '125 ms' },
        { type: 'topic', label: 'Play it', to: 'tape' },
        { type: 'wave', f: 5 },
        { type: 'topic', label: 'Next note', to: 'spring' },
        { type: 'fact', text: '120 bpm' },
        { type: 'fact', text: '01 / 02' },
        { type: 'topic', label: 'Projects', to: 'work' }
      ]
    },

    spring: {
      article: [
        'When a fast bounce feels right?',
        'I once measured jump speed from liftoff to the final resting frame. A skater testing my demo tapped a much earlier moment: the wheels had already landed while the motion lingered.',
        'I split the curve right at touchdown. Half a sine arc guides the board through the air; on impact a second timer starts at zero and scales rebound height by exponential decay.',
        'Soft and firm modes share identical spacing between bounces. Only the visible height of the second hop changes. Raise damping far enough and the trailing tremor nearly vanishes.',
        'Now we audition landing weights side by side before cutting flight duration, giving the designer one clean dial to judge.'
      ],
      blocks: [
        { type: 'title', text: 'Clean landing' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p2.jpg', alt: 'Skater mid-jump' },
        { type: 'fact', text: '480 ms' },
        { type: 'topic', label: 'Try it', to: 'skate' },
        { type: 'code', text: 'exp(−d × t)' },
        { type: 'topic', label: 'First note', to: 'notes' },
        { type: 'fact', text: '02 / 02' },
        { type: 'topic', label: 'Projects', to: 'work' },
        { type: 'wave', f: 5 }
      ]
    },

    github: {
      article: [
        'Three open-source libraries I consult regularly whenever I’m engineering browser audio or interactive tools.',
        'Tone.js|I inspect its transport internals whenever I’m reasoning about musical scheduling. Pocket Tape calls the native Web Audio clock directly so its eight-step source stays tiny.',
        'wasm-bindgen|My go-to reference for passing audio slices between Rust and JavaScript cleanly, especially checking where memory copies happen.',
        'TypeScript|I rely on strict discriminated unions so every session command has an explicit handler. Links here go straight to each project’s upstream repository.'
      ],
      blocks: [
        { type: 'title', text: 'Open source' },
        { type: 'external', label: 'Tone.js', href: 'https://github.com/Tonejs/Tone.js' },
        { type: 'wave', f: 5 },
        { type: 'external', label: 'wasm-bindgen', href: 'https://github.com/wasm-bindgen/wasm-bindgen' },
        { type: 'external', label: 'TypeScript', href: 'https://github.com/microsoft/TypeScript' },
        { type: 'topic', label: 'My stack', to: 'stack' },
        { type: 'topic', label: 'Projects', to: 'work' },
        { type: 'fact', text: 'WASM' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p1.jpg', alt: 'Pocket tape player' }
      ],
      configured: {
        article: [
          'The three public repositories I pushed to most recently.',
          'Each card opens the live code on GitHub, complete with architecture notes and a local command so you can run the build yourself.',
          'For interactive demos right here, open Selected work. The timing note breaks down Pocket Tape’s dual clocks, and the motion note details Kickflip’s landing decay.'
        ],
        blocks: [
          { type: 'title', text: 'GitHub' },
          { type: 'repos' },
          { type: 'wave', f: 5 },
          { type: 'topic', label: 'My stack', to: 'stack' },
          { type: 'topic', label: 'My projects', to: 'work' },
          { type: 'topic', label: 'Contact', to: 'hello' },
          { type: 'fact', text: 'Source code' },
          { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p0.jpg', alt: 'Mina Ko' },
          { type: 'fact', text: 'London' }
        ]
      }
    },

    years: {
      article: [
        'Five years crafting browser tools for musicians—first inside a product studio, and now working independently.',
        '2024–26 · Independent engineer|A practice studio kept dropping Wi-Fi mid-session. I engineered an offline-first sampler owning IndexedDB persistence, tactile pads and Web Audio timing. Our release check was blunt: pull the cable, reload the tab and keep playing.',
        '2021–24 · Front-end engineer|I built multi-track waveform editors and synchronised listening rooms, partnering with designers so players could bracket loops by keyboard and share exact timestamps live.',
        'Next, I’d love to help shape an audio tool or creative editor from rough interaction sketch through launch.'
      ],
      blocks: [
        { type: 'title', text: '21—26' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p0.jpg', alt: 'Mina Ko' },
        { type: 'fact', text: 'Independent' },
        { type: 'topic', label: 'My work', to: 'work' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p1.jpg', alt: 'Pocket tape player' },
        { type: 'topic', label: 'Get in touch', to: 'hello' },
        { type: 'fact', text: 'London, UK' },
        { type: 'topic', label: 'My stack', to: 'stack' },
        { type: 'wave', f: 5 }
      ]
    },

    off: {
      article: [
        'On the night bus home I jot down street sounds worth sampling, though the sharpest moments usually vanish before I return.',
        'Monday · Mare Street|A double-decker rolled across a rattling iron grate—first a muted thud, then a crisp metallic snap. I waited for the next bus and caught both hits.',
        'Wednesday · A telephone cord|I pressed one end against my bass guitar body and flicked the orange coils with a pencil. The pickup captured a long springy shimmer invisible to bare ears.',
        'Friday · Three bicycle bells|I tapped their uneven rhythm into Pocket Tape on the ride home. The synth plays pure sines, yet that pause before the third ring matches my memory.'
      ],
      blocks: [
        { type: 'title', text: 'After hours' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p3.jpg', alt: 'Orange telephone cord' },
        { type: 'fact', text: 'Mare Street' },
        { type: 'topic', label: 'Play the loop', to: 'tape' },
        { type: 'wave', f: 5 },
        { type: 'topic', label: 'First teardown', to: 'about' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p1.jpg', alt: 'Pocket tape player' },
        { type: 'fact', text: 'East London' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p0.jpg', alt: 'Mina Ko' }
      ]
    },

    hello: {
      article: [
        'Tell me what someone needs to play or build, and where the interface slows them down.',
        'A helpful opening note might read “Our drummer can trigger loops with a mouse, yet she needs both hands free. Could we prototype foot-switch support before May rehearsals?”',
        'Mention your target devices or browsers, who else is on the team and any launch window. Sharing a rough prototype or budget range helps me outline a practical first step.',
        'I’m based in London and available for focused prototypes as well as longer engineering partnerships.'
      ],
      blocks: [
        { type: 'title', text: 'Say hello' },
        { type: 'field', kind: 'email' },
        { type: 'field', kind: 'message' },
        { type: 'submit' },
        { type: 'status' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p3.jpg', alt: 'Orange telephone cord' },
        { type: 'fact', text: 'London, UK' },
        { type: 'photo', src: 'https://www.gstatic.com/aistudio/starter-apps/assets/software-engineer-portfolio/p0.jpg', alt: 'Mina Ko' },
        { type: 'wave', f: 5 }
      ]
    }
  }
};
