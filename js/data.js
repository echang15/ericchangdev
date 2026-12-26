/* ==========================================================================
   EC-82 // ERIC CHANG — Curated Profile, Career, Repo & Interest Data
   Live GitHub API enriches repository counts, stars, and update dates on load.
   ========================================================================== */

window.EC_DATA = {
  profile: {
    name: 'Eric Chang',
    handle: 'echang15',
    domain: 'ericchang.dev',
    avatar: 'https://avatars.githubusercontent.com/u/15504383?v=4',
    linkedin: 'https://www.linkedin.com/in/echang15/',
    github: 'https://github.com/echang15',
    origin: 'Born in NJ · Raised in Delaware · UD ’04 Blue Hen',
    headline: 'People-First Mentor · Technical Enablement Expert · Prolific Inventor · Builder of Interactive Things',
    bio: 'Passionate mentor who cares deeply about people — living for those “a-ha” moments and helping others break out of their comfort zones. Driving AI adoption and engineering modernisation for 20,000+ engineers at Barclays after 17 years and 13 patents at JPMorganChase. Off the clock: smart home builds (Home Assistant, ESP32, WLED, walnut-framed Raspberry Pi smart mirror), ice hockey, karate black belt, guitar, woodworking, cooking, former homebrewer (beer, cider & wine), haptic sim racing, retired pro photographer (50+ weddings), and former sponsored video game player.'
  },

  career: [
    {
      id: 'barclays',
      ch: 'CH 04',
      org: 'Barclays',
      shortOrg: 'Barclays',
      role: 'Technical Enablement Expert',
      period: '2023 — Present',
      accomplishments: [
        'Run the Global Expert Engineer Programme',
        'Drive AI adoption across 20,000+ engineers globally',
        'Lead hands-on Technical Enablement workshops and talks',
        'Champion Engineering Modernisation across enterprise teams'
      ]
    },
    {
      id: 'jpmc',
      ch: 'CH 03',
      org: 'JPMorganChase',
      shortOrg: 'JPMorganChase',
      role: 'Expert Engineer & Prolific Inventor',
      period: '2006 — 2023 (17 yrs)',
      accomplishments: [
        'Graduate of the Expert Engineer Program (2017)',
        '13 Total Patents — named Prolific Inventor',
        'Designed the developer new hire curriculum & led New Hire Orientation',
        'Led billion-dollar+ enterprise infrastructure programmes',
        'Drove the Leadership Engineering Advancement Program (LEAP)'
      ]
    },
    {
      id: 'topline',
      ch: 'CH 02',
      org: 'Top Line Express',
      shortOrg: 'Top Line',
      role: 'IT Infrastructure Transformer',
      period: '2004 — 2006',
      accomplishments: [
        'First real post-grad role in fast-paced logistics',
        'Transformed the entire company IT infrastructure from the ground up',
        'Wore every hat — networking, systems, support, and operations',
        'Learned the real-world value of every dollar and minute of downtime'
      ]
    },
    {
      id: 'ud',
      ch: 'CH 01',
      org: 'University of Delaware',
      shortOrg: 'UD ’04',
      role: 'B.S. Alumni & Guest Speaker',
      period: '2000 — 2004',
      accomplishments: [
        'Sponsored video gamer — $50 a month!',
        'Returned 20 years later to lecture students on "The Unwritten Syllabus"',
        'Built lifelong friendships and foundational grit',
        'Survived Discrete Math (and Cannon Hall legends)'
      ]
    }
  ],

  syllabusLessons: [
    {
      num: 'RULE 01 // MINDSET',
      text: 'Be the Doctor, not the Waiter. Don’t just take feature orders — diagnose the real pain and prescribe the cure.'
    },
    {
      num: 'RULE 02 // OWNERSHIP',
      text: 'You are the manager of your own career. In college there’s a rubric; in the real world, you write your own.'
    },
    {
      num: 'RULE 03 // GROWTH',
      text: 'Always try to be the dumbest person in the room. If you’re the smartest, you’re in the wrong room.'
    },
    {
      num: 'RULE 04 // COMPOUNDING',
      text: 'Hard work beats raw talent, and habits — good or bad — compound faster than you think.'
    },
    {
      num: 'RULE 05 // PRIORITIES',
      text: 'When everything is Top Urgent, nothing is Top Urgent. Triage by recoverability and lead with the answer (BLUF).'
    },
    {
      num: 'RULE 06 // PRESENTING',
      text: 'Know your Three I’s before every talk: Inspire, Influence, or Inform — and use the Power of the Pause.'
    }
  ],

  skills: [
    'Technical Enablement',
    'AI Adoption at Scale',
    'Engineering Modernisation',
    '13 Patents · Prolific Inventor',
    'Enterprise Infrastructure',
    'Executive Coaching & Talks',
    'Smart Home & IoT',
    'Web & Game Prototyping'
  ],

  /* Curated catalog of Eric's public repos (auto-enriched by live GitHub API) */
  repos: [
    {
      name: 'Race-hub',
      title: 'Race Hub',
      category: 'sim',
      featured: true,
      language: 'C#',
      stars: 0,
      forks: 0,
      description: 'SimHub plugin turning Automobilista 2 & Assetto Corsa Rally telemetry into a TV-broadcast dashboard, mounted rig display, hot-seat leaderboard, and WLED house lighting.',
      url: 'https://github.com/echang15/Race-hub',
      liveUrl: null
    },
    {
      name: 'light-show',
      title: 'WLED Light Show',
      category: 'sim',
      featured: true,
      language: 'Python',
      stars: 0,
      forks: 0,
      description: 'Music-synchronised light show driving WLED strips, a 64×64 LED matrix, and Philips Hue from a live web UI — with an interactive browser demo choreographed to Trans-Siberian Orchestra.',
      url: 'https://github.com/echang15/light-show',
      liveUrl: 'https://echang15.github.io/light-show/'
    },
    {
      name: 'revit-model',
      title: 'Revit Markup to Specs',
      category: 'web',
      featured: true,
      language: 'Python',
      stars: 0,
      forks: 0,
      description: 'Turns architects’ redline markups into human-reviewed Revit edits via Gemini and Model MCP — with a live interactive browser demo walking through specs on a sample 3-story townhouse.',
      url: 'https://github.com/echang15/revit-model',
      liveUrl: 'https://echang15.github.io/revit-model/'
    },
    {
      name: 'roma-racing',
      title: 'Roma Horizon',
      category: 'games',
      featured: true,
      language: 'TypeScript',
      stars: 0,
      forks: 0,
      description: '3D Three.js arcade checkpoint racer starring a Giallo Modena Ferrari Roma across Sunset Coast, Neon Metro, and Alpine Dusk — with real twin-turbo V8 audio, turbo boost, and synthwave radio.',
      url: 'https://github.com/echang15/roma-racing',
      liveUrl: 'https://echang15.github.io/roma-racing/'
    },
    {
      name: 'Snapshot',
      title: 'Snapshot Hockey Trainer',
      category: 'sim',
      featured: true,
      language: 'JavaScript',
      stars: 0,
      forks: 0,
      description: 'Camera-tracked hockey shooting trainer where you rip real pucks at a projected 3D goalie — with shot-speed tracking, stickhandling deke detection, shootout & H-O-R-S-E modes, and a local arena announcer.',
      url: 'https://github.com/echang15/Snapshot',
      liveUrl: null
    },
    {
      name: 'MMM-Dad-Jokes',
      title: 'MMM-Dad-Jokes',
      category: 'sim',
      featured: true,
      language: 'JavaScript',
      stars: 23,
      forks: 12,
      description: 'Open-source MagicMirror² module serving fresh dad jokes from icanhazdadjoke.com with configurable fade animations and word filters. 23 stars & 12 forks!',
      url: 'https://github.com/echang15/MMM-Dad-Jokes',
      liveUrl: null
    },
    {
      name: 'mainframe-meltdown',
      title: 'Mainframe Meltdown',
      category: 'games',
      featured: true,
      language: 'JavaScript',
      stars: 0,
      forks: 0,
      description: '8-bit tower defense game where you deploy AI agents to stop threats before they hit the mainframe — procedural pixel art, Matrix rain, and synthesized soundtrack.',
      url: 'https://github.com/echang15/mainframe-meltdown',
      liveUrl: 'https://echang15.github.io/mainframe-meltdown/'
    },
    {
      name: 'cs2-dash',
      title: 'CS2 Stadium Broadcast',
      category: 'sim',
      featured: true,
      language: 'JavaScript',
      stars: 0,
      forks: 0,
      description: 'Real-time 1080p stadium-grade Counter-Strike 2 presenter dashboard for 5 Humans vs 10 Bots matches, with multi-PC Game State Integration and WLED effects.',
      url: 'https://github.com/echang15/cs2-dash',
      liveUrl: null
    },
    {
      name: 'ud_talk',
      title: 'The Unwritten Syllabus',
      category: 'talks',
      featured: true,
      language: 'Vue',
      stars: 0,
      forks: 0,
      description: 'Interactive Slidev career lecture delivered at the University of Delaware covering 20 years of lessons from Top Line Express, JPMorganChase, and Barclays.',
      url: 'https://github.com/echang15/ud_talk',
      liveUrl: 'https://echang15.github.io/ud_talk/'
    },
    {
      name: 'guitars',
      title: 'My Guitar Collection',
      category: 'web',
      featured: true,
      language: 'HTML',
      stars: 0,
      forks: 0,
      description: 'Two decades of pointy headstocks and Floyd Roses — interactive static archive of Jacksons, Charvels, Vola, Strandberg, LTD, and Fender Strats.',
      url: 'https://github.com/echang15/guitars',
      liveUrl: 'https://echang15.github.io/guitars/'
    },
    {
      name: 'cricket-defender',
      title: 'Test-Driven Delivery',
      category: 'games',
      featured: true,
      language: 'TypeScript',
      stars: 0,
      forks: 0,
      description: 'Browser arcade cricket game where you bat against the Legacy Codebase pushing commits straight at Production. 60 seconds and a test suite.',
      url: 'https://github.com/echang15/cricket-defender',
      liveUrl: 'https://echang15.github.io/cricket-defender/'
    },
    {
      name: 'stump-hero',
      title: 'STUMP — Hammer & Nail',
      category: 'games',
      featured: true,
      language: 'JavaScript',
      stars: 0,
      forks: 0,
      description: '8-bit backyard physics game about living with however you catch a tumbling hammer mid-air before swinging at the nail.',
      url: 'https://github.com/echang15/stump-hero',
      liveUrl: 'https://echang15.github.io/stump-hero/'
    },
    {
      name: 'credit-racer',
      title: 'Credit Racer',
      category: 'games',
      featured: false,
      language: 'JavaScript',
      stars: 0,
      forks: 0,
      description: '8-bit speed-run browser arcade game built with Vite and retro CRT styling.',
      url: 'https://github.com/echang15/credit-racer',
      liveUrl: 'https://echang15.github.io/credit-racer/'
    },
    {
      name: 'slideshow_karaoke',
      title: 'Slideshow Karaoke',
      category: 'talks',
      featured: true,
      language: 'JavaScript',
      stars: 0,
      forks: 0,
      description: 'Toastmasters-inspired improv speaking party game: speakers improvise a 90-second talk across guaranteed-unique surprise slides with countdown ring and audio cues.',
      url: 'https://github.com/echang15/slideshow_karaoke',
      liveUrl: 'https://echang15.github.io/slideshow_karaoke/'
    },
    {
      name: 'executive-gauntlet',
      title: 'The Friday Counterfeit',
      category: 'talks',
      featured: true,
      language: 'HTML',
      stars: 0,
      forks: 0,
      description: 'Interactive briefing dossier and facilitator command hub for a leadership crisis simulation (45m / 80m / 3hr editions) at Bleu Hen Hospitality Group — practicing BLUF, triage, and owning bad news.',
      url: 'https://github.com/echang15/executive-gauntlet',
      liveUrl: 'https://echang15.github.io/executive-gauntlet/'
    },
    {
      name: 'hacs-simracing',
      title: 'SimHub Lap Tracker Card',
      category: 'sim',
      featured: false,
      language: 'JavaScript',
      stars: 0,
      forks: 0,
      description: 'HACS-compatible Home Assistant Lovelace card built with LitElement displaying live sim-racing lap records, dynamic car imagery, and glowing track maps.',
      url: 'https://github.com/echang15/hacs-simracing',
      liveUrl: null
    },
    {
      name: 'simhub-mqtt',
      title: 'SimHub MQTT Plugin',
      category: 'sim',
      featured: false,
      language: 'C#',
      stars: 0,
      forks: 0,
      description: 'Custom SimHub C# plugin publishing multi-driver personal bests and recent lap telemetry straight to Home Assistant via MQTT Auto-Discovery.',
      url: 'https://github.com/echang15/simhub-mqtt',
      liveUrl: null
    },
    {
      name: 'rad_racer',
      title: 'Rad Racer Homage',
      category: 'games',
      featured: false,
      language: 'GDScript',
      stars: 0,
      forks: 0,
      description: 'Pseudo-3D retro arcade racing game built in Godot 4.6 with raster road shaders, day/night transitions, nitrous boost, and classic arcade leaderboard.',
      url: 'https://github.com/echang15/rad_racer',
      liveUrl: null
    },
    {
      name: 'avery-music-label-maker',
      title: 'Avery Label Sheet Maker',
      category: 'web',
      featured: true,
      language: 'HTML',
      stars: 0,
      forks: 0,
      description: 'Zero-dependency browser tool turning any image into a print-ready 600-DPI PDF sheet across 12 Avery templates (or custom sizes) with live Letter preview, fit/rotation, alignment nudges, and partial-sheet offsets — 100% client-side.',
      url: 'https://github.com/echang15/avery-music-label-maker',
      liveUrl: 'https://echang15.github.io/avery-music-label-maker/'
    },
    {
      name: 'autobio',
      title: 'Autobiography',
      category: 'talks',
      featured: false,
      language: 'HTML',
      stars: 0,
      forks: 0,
      description: 'Personal chapter-by-chapter autobiography capturing growing up the child of immigrants in the United States, published as a handcrafted static site.',
      url: 'https://github.com/echang15/autobio',
      liveUrl: 'https://echang15.github.io/autobio/'
    },
    {
      name: 'scotty-doesnt-know',
      title: 'Does Scotty Have an Opinion?',
      category: 'games',
      featured: false,
      language: 'HTML',
      stars: 0,
      forks: 0,
      description: 'A magic 8-ball with one job: every answer is some flavor of "yes." Zero dependencies, infinite opinion counter.',
      url: 'https://github.com/echang15/scotty-doesnt-know',
      liveUrl: 'https://echang15.github.io/scotty-doesnt-know/'
    },
    {
      name: 'knights-hockey',
      title: 'Knights Hockey',
      category: 'web',
      featured: true,
      language: 'TypeScript',
      stars: 0,
      forks: 0,
      description: 'NHL-style hockey team portal (deknightshockey.com) with schedules, scores, skater/goalie stats, game-day availability, and admin UI running serverless on AWS for pennies/month.',
      url: 'https://github.com/echang15/knights-hockey',
      liveUrl: null,
      siteUrl: 'https://deknightshockey.com'
    },
    {
      name: 'local-photo-wall',
      title: 'Local Photo Wall',
      category: 'sim',
      featured: true,
      language: 'Python',
      stars: 0,
      forks: 0,
      description: 'Raspberry Pi photo collage wall proxy with an interactive multi-monitor simulator — switch between Gallery, 2×2 Quad, 3×2 Studio & Kiosk layouts with live conflict-free photo leasing, SMB caching, and Ghibli-inspired sample art.',
      url: 'https://github.com/echang15/local-photo-wall',
      liveUrl: 'https://echang15.github.io/local-photo-wall/'
    },
    {
      name: 'Merrit-house',
      title: 'Merritt House · Pi Tap Board',
      category: 'sim',
      featured: false,
      language: 'Python',
      stars: 0,
      forks: 0,
      description: 'Raspberry Pi 4 touchscreen beer board for the kitchen kegerator showing live taps, label art, ABV/IBU, tasting notes, and Wi-Fi phone management.',
      url: 'https://github.com/echang15/Merrit-house',
      liveUrl: null
    },
    {
      name: 'Guitar-collection',
      title: 'Guitar Collection App',
      category: 'web',
      featured: false,
      language: 'Python',
      stars: 0,
      forks: 0,
      description: 'Self-hosted Docker & SQLite web app for cataloging guitars, woods, pickups, HEIC photos, purchase history, and exporting the static web showcase.',
      url: 'https://github.com/echang15/Guitar-collection',
      liveUrl: null
    },
    {
      name: 'nfc-asset-tracker',
      title: 'NFC Asset Tracker',
      category: 'sim',
      featured: true,
      language: 'Python',
      stars: 0,
      forks: 0,
      description: 'Self-hosted Python + SQLite scan station (with interactive browser demo) for checking laptops, cameras, and tools in/out by tapping NFC tags and ID badges — with sound/color feedback and an admin dashboard.',
      url: 'https://github.com/echang15/nfc-asset-tracker',
      liveUrl: 'https://echang15.github.io/nfc-asset-tracker/'
    },
    {
      name: 'pillow-test',
      title: 'Knights Hype Video Engine',
      category: 'web',
      featured: true,
      language: 'Python',
      stars: 0,
      forks: 0,
      description: 'Programmatic Python & Pillow video renderer with a custom procedural audio beat synthesizer that builds animated Knights hockey hype MP4 videos from photos and scenes.',
      url: 'https://github.com/echang15/pillow-test',
      liveUrl: null
    },
    {
      name: 'cisco_emu',
      title: 'Cisco 6509 IOS Emulator',
      category: 'web',
      featured: false,
      language: 'JavaScript',
      stars: 0,
      forks: 1,
      description: 'Browser-based interactive terminal emulator recreating the classic Cisco Catalyst 6509 network switch IOS command-line experience.',
      url: 'https://github.com/echang15/cisco_emu',
      liveUrl: null
    },
    {
      name: 'rapidprototyping-django',
      title: 'Rapid Prototyping w/ Django',
      category: 'web',
      featured: false,
      language: 'Python',
      stars: 1,
      forks: 4,
      description: 'Workshop codebase and starter templates for rapid full-stack prototyping with Python and Django.',
      url: 'https://github.com/echang15/rapidprototyping-django',
      liveUrl: null
    }
  ],

  guitars: [
    { short: 'Custom Shop Soloist', name: 'Jackson Custom Shop Soloist', spec: 'Blue burst flame top · Pointy headstock royalty' },
    { short: '93 USA Dinky', name: '1993 Jackson USA Dinky', spec: 'California Sunset graphic · USA shred classic' },
    { short: '90 Kelly Pro', name: '1990 Jackson Kelly Professional', spec: 'Satin black · Offset angular riff machine' },
    { short: 'Charvel MIJ Strat', name: 'Charvel MIJ Strat', spec: 'Aqua blue quilt · Made in Japan superstrat' },
    { short: 'San Dimas Model 1', name: 'Charvel San Dimas Model 1', spec: 'Metallic red · 80s rock & metal ergonomics' },
    { short: 'Vola Ares', name: 'Vola Ares', spec: 'Teal quilt · Japanese-crafted modern shredder' },
    { short: 'Strandberg Boden', name: 'Strandberg Boden', spec: 'Teal burst · Headless ergonomic EndurNeck' },
    { short: 'LTD M1000', name: 'LTD M1000', spec: 'White · High-gain Floyd Rose workhorse' }
  ],

  taps: [
    { num: 1, beer: 'Hammerhead IPA', brewery: 'Big Oyster Brewery (DE)', abv: '6.4%' },
    { num: 2, beer: 'Lucky 7 Porter', brewery: 'Evolution Craft Brewing Co.', abv: '5.8%' },
    { num: 3, beer: 'Up & Out Hazy IPA', brewery: '2SP Brewing Company', abv: '6.0%' }
  ],

  smartHomePresets: [
    { id: 'amber', name: 'AMBER TUBE', colors: ['#f59e0b', '#fbbf24', '#ea580c', '#d97706'] },
    { id: 'rink', name: 'ICE RINK', colors: ['#38bdf8', '#0ea5e9', '#e0f2fe', '#0284c7'] },
    { id: 'race', name: 'RACE FLAG', colors: ['#22c55e', '#f59e0b', '#ef4444', '#22c55e'] },
    { id: 'mint', name: 'CRT PHOSPHOR', colors: ['#10b981', '#34d399', '#059669', '#6ee7b7'] }
  ],

  smartHomeNodes: [
    { id: 'ha', name: 'Home Assistant Core', meta: 'MQTT + HACS · 24/7', on: true },
    { id: 'esp32', name: 'Custom ESP32 Chips', meta: 'Sensors · Relays · Telemetry', on: true },
    { id: 'wled', name: 'WLED House & Rig Strips', meta: 'Race Hub + CS2 Synced', on: true },
    { id: 'pi', name: 'Raspberry Pi Smart Mirror', meta: 'Walnut Frame · Family Info Hub', on: true }
  ],

  hobbies: [
    'Smart Home Lab — running Home Assistant, building custom ESP32 chips, WLED lighting setups, and a custom walnut-framed Raspberry Pi + LCD smart mirror family hub',
    'Photography — retired pro with 50+ weddings (fancy hotels and drunk brides to intimate backyard ceremonies), plywood-box family collages, Milky Way chases, and mountain hikes for golden light',
    'Karate — earned my Black Belt through years of kata, sparring, and discipline',
    'Homebrewing — brewed beer, cider, and wine with friends, chasing Guinness clones & favorite Hefeweizens (now pouring craft kegs at Merritt Brew House)',
    'Woodworking — custom cabinets, desks, bookcases, and cutting boards in walnut, maple, and purpleheart — including custom order requests from across the pond in London (survived 1 major router vs. pinky incident)',
    'Cooking — sous vide (cooking with science), self-taught French technique, pellet grill, strong opinions on cooking oils, and Team Garlic for life',
    'Ice Hockey — hitting the ice & running the serverless Knights Hockey portal (deknightshockey.com)',
    'Guitar — two decades of pointy headstocks, Floyd Roses, and high-gain riffs',
    'Gaming & Esports — former sponsored video game player ($50/mo at UD ’04!) + CS2 5v10 broadcast dashboards',
    'Sim Racing — custom-built racing cockpit wired with haptics everywhere for immersion (transporting to different worlds, not chasing the fastest lap)'
  ],

  woodSpecies: [
    {
      id: 'walnut',
      short: 'WALNUT',
      name: 'American Black Walnut',
      janka: 1010,
      metric: '1,010 lbf Janka',
      swatch: '#5c4033',
      grain: 'Rich chocolate heartwood — favorite for desks, cabinets, bookcases, and cutting boards.',
      joinery: 'Cabinets · Desks · Cutting Boards'
    },
    {
      id: 'maple',
      short: 'MAPLE',
      name: 'Hard Rock Maple',
      janka: 1450,
      metric: '1,450 lbf Janka',
      swatch: '#d6b687',
      grain: 'Tight creamy grain — go-to hardwood for end-grain cutting boards, bookcases, and clean contrast.',
      joinery: 'Cutting Boards · Bookcases'
    },
    {
      id: 'purpleheart',
      short: 'PURPLEHEART',
      name: 'South American Purpleheart',
      janka: 2520,
      metric: '2,520 lbf Janka',
      swatch: '#6b2d4e',
      grain: 'Dense exotic accent lumber that makes cutting boards pop — tough on bits, unmistakable finish.',
      joinery: 'Statement Cutting Boards · Accents'
    },
    {
      id: 'shop',
      short: 'THE BUILDS',
      name: 'Cabinets, Desks, Boards & London Orders',
      janka: 1200,
      metric: 'PINKY: SURVIVED',
      swatch: '#8f623d',
      grain: 'Custom cabinets, desks, bookcases, and plenty of cutting boards — even fulfilling custom order requests from across the pond in London — plus surviving one major router vs. pinky incident.',
      joinery: 'Custom Orders To London · Respect The Bit'
    }
  ],

  cookModes: [
    {
      id: 'sousvide',
      short: 'SOUS VIDE',
      title: 'Sous Vide — Cooking With Science',
      surfaceLabel: 'Water Bath',
      surface: '131.5°F',
      targetLabel: 'Precision',
      target: '±0.1°F',
      note: 'Where it all started: precision immersion circulation to nail edge-to-edge perfection before a blazing-hot finish.'
    },
    {
      id: 'french',
      short: 'FRENCH',
      title: 'Self-Taught French Technique',
      surfaceLabel: 'Pan / Fond',
      surface: '350°F',
      targetLabel: 'Finish',
      target: 'BUTTER',
      note: 'Taught myself classical French cooking — building fond, pan sauces, reductions, and basting with butter, thyme, and garlic.'
    },
    {
      id: 'pellet',
      short: 'PELLET GRILL',
      title: 'Pellet Grill Low & Slow',
      surfaceLabel: 'Pit Temp',
      surface: '225°F',
      targetLabel: 'Target Probe',
      target: '203°F',
      note: 'Dialed-in wood pellet smoke and steady PID control until the bark sets and it probes like warm butter.'
    },
    {
      id: 'oils',
      short: 'OILS & GARLIC',
      title: 'Strong Oil Opinions · Team Garlic',
      surfaceLabel: 'Avocado Smoke',
      surface: '520°F',
      targetLabel: 'Garlic Rule',
      target: 'HEART',
      note: 'Right oil for the right heat: avocado for screaming sears, clarified butter for browning, good EVOO strictly for finishing — and Team Garlic for life.'
    }
  ],

  photoFrames: [
    {
      id: 'weddings',
      short: '50+ WEDDINGS',
      title: 'Fancy Hotels to Backyard Vows',
      exposure: '50+ WEDDINGS · FULL FRAME · RAW',
      note: '50+ weddings captured across the entire spectrum — from fancy hotels and hilariously drunk brides to laid-back backyard ceremonies and raw, emotional intimate moments.'
    },
    {
      id: 'box',
      short: 'PLYWOOD BOX',
      title: 'Families In A Plywood Box',
      exposure: 'f/5.6 · 1/200s · ISO 100 · STROBE',
      note: 'Literally shoving whole families into a custom-built plywood box to stitch together playful, larger-than-life studio box collages.'
    },
    {
      id: 'milkyway',
      short: 'MILKY WAY',
      title: 'Waiting On The Milky Way',
      exposure: 'f/1.8 · 20s · ISO 3200 · 14mm',
      note: 'Patience in the dark — scouting clear skies and waiting out the night for that single crisp exposure of the Milky Way.'
    },
    {
      id: 'mountains',
      short: 'MOUNTAINS',
      title: 'Hiking Mountains For The Light',
      exposure: 'f/1.4 · 1/2000s · ISO 100 · 35mm',
      note: 'Hauling full-frame glass up mountain trails — from Colorado peaks to ridgelines — to catch five minutes of unforgettable golden-hour light.'
    },
    {
      id: 'icerink',
      short: 'ICE RINK',
      title: 'Weddings On The Ice Rink',
      exposure: 'f/2.0 · 1/640s · ISO 1600 · 70–200mm',
      note: 'Bringing two worlds together — capturing wedding moments right on the ice under harsh arena lighting without missing a single beat.'
    },
    {
      id: 'venues',
      short: 'WINERIES & ZOOS',
      title: 'Wineries, Zoos & Wild Backdrops',
      exposure: 'f/1.8 · 1/1000s · ISO 200 · 85mm',
      note: 'Golden vineyard rows, barrel-room candids, and unscripted wildlife cameos at the zoo — everywhere a standard ballroom could never go.'
    }
  ],

  fallbackDadJokes: [
    'Why do programmers prefer dark mode? Because light attracts bugs.',
    'I told my wife she was drawing her eyebrows too high. She looked surprised.',
    'A SQL query walks into a bar, walks up to two tables and asks: "Can I join you?"',
    'I used to hate facial hair, but then it grew on me.',
    'Why don’t skeletons fight each other? They don’t have the guts.',
    'What’s a guitar player’s favorite kind of cheese? Shredded.',
    'I’m reading a book on anti-gravity. It’s impossible to put down.'
  ],

  languageColors: {
    JavaScript: '#f59e0b',
    TypeScript: '#38bdf8',
    'C#': '#22c55e',
    Python: '#60a5fa',
    HTML: '#e84a27',
    CSS: '#f97316',
    Vue: '#34d399',
    GDScript: '#94a3b8'
  }
};
