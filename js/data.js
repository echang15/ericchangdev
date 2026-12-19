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
    headline: 'Technical Enablement Expert · Prolific Inventor · Builder of Interactive Things',
    bio: 'Driving AI adoption and engineering modernisation for 20,000+ engineers at Barclays after 17 years and 13 patents at JPMorganChase. Off the clock: smart home builds (Home Assistant, ESP32, WLED, Raspberry Pi smart mirrors), ice hockey, karate black belt, guitar, woodworking, cooking, former homebrewer (beer, cider & wine), sim racing, retired pro wedding photographer (50+ weddings), and former sponsored video game player.'
  },

  career: [
    {
      id: 'barclays',
      ch: 'CH 04',
      org: 'Barclays',
      shortOrg: 'Barclays',
      role: 'Technical Enablement Expert',
      period: '2023 — Present',
      quote: '"Be the change you want to see — and never stop asking why."',
      accomplishments: [
        'Run the Global Expert Engineer Programme',
        'Drive AI adoption across 20,000+ engineers globally',
        'Lead hands-on Technical Enablement workshops and talks',
        'Champion Engineering Modernisation across enterprise teams'
      ],
      lessons: [
        'English and The Queen’s English are definitely not the same.',
        'Be the change you want to see in engineering culture.',
        'Ask for help early — leverage the room.',
        'Always ask "Why?" before jumping to the solution.'
      ]
    },
    {
      id: 'jpmc',
      ch: 'CH 03',
      org: 'JPMorganChase',
      shortOrg: 'JPMorganChase',
      role: 'Expert Engineer & Prolific Inventor',
      period: '2006 — 2023 (17 yrs)',
      quote: '"Intrapreneurship is a safe way to be an entrepreneur — I reinvented myself every 2–3 years without leaving the building."',
      accomplishments: [
        '13 Total Patents — named Prolific Inventor',
        'Led billion-dollar+ enterprise infrastructure programmes',
        'Built and taught New Hire Orientation for incoming engineers',
        'Drove the Leadership Engineering Advancement Program (LEAP)'
      ],
      lessons: [
        'You are the manager of your own career.',
        'Be the Doctor, not the Waiter — diagnose, don’t just take orders.',
        'Networking compounds over decades.',
        'Get involved and give back to the next generation.'
      ]
    },
    {
      id: 'topline',
      ch: 'CH 02',
      org: 'Top Line Express',
      shortOrg: 'Top Line',
      role: 'IT Infrastructure Transformer',
      period: '2004 — 2006',
      quote: '"Tech isn’t just about code; it’s about solving business problems. If the trucks don’t move, nobody gets paid."',
      accomplishments: [
        'First real post-grad role in fast-paced logistics',
        'Transformed the entire company IT infrastructure from the ground up',
        'Wore every hat — networking, systems, support, and operations',
        'Learned the real-world value of every dollar and minute of downtime'
      ],
      lessons: [
        'Clarified exactly what I did NOT want to spend my life doing.',
        'Micromanagement is a disease.',
        'When everything is Top Urgent, nothing is Top Urgent.'
      ]
    },
    {
      id: 'ud',
      ch: 'CH 01',
      org: 'University of Delaware',
      shortOrg: 'UD ’04',
      role: 'B.S. Alumni & Guest Speaker',
      period: '2000 — 2004',
      quote: '"In college you have a rubric. In your career there is no rubric — write your own."',
      accomplishments: [
        'Sponsored video gamer — $50 a month!',
        'Returned 20 years later to lecture students on "The Unwritten Syllabus"',
        'Built lifelong friendships and foundational grit',
        'Survived Discrete Math (and Cannon Hall legends)'
      ],
      lessons: [
        'Hard work beats raw talent.',
        'Habits — good or bad — compound relentlessly.',
        'You can always reinvent yourself.',
        'Nobody actually wins at Jager-Pong.'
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
      name: 'ontap',
      title: 'Merritt Brew House — On Tap',
      category: 'web',
      featured: false,
      language: 'CSS',
      stars: 0,
      forks: 0,
      description: 'Live digital tap list for the home kegerator displaying current beers on draft, breweries, ABV, and tap dates.',
      url: 'https://github.com/echang15/ontap',
      liveUrl: 'https://echang15.github.io/ontap/'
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
      featured: false,
      language: 'Python',
      stars: 0,
      forks: 0,
      description: 'Raspberry Pi photo and video collage wall proxy serving full-resolution media from local paths or SMB/CIFS shares with caching.',
      url: 'https://github.com/echang15/local-photo-wall',
      liveUrl: null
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
    { id: 'pi', name: 'Raspberry Pi Smart Mirrors', meta: 'MagicMirror² + Photo Wall', on: true }
  ],

  hobbies: [
    'Smart Home Lab — running Home Assistant, building custom ESP32 chips, WLED lighting setups, and Raspberry Pi smart mirrors',
    'Wedding Photography — retired pro photographer with 50+ weddings captured across Colorado, ice rinks, wineries, and zoos',
    'Karate — earned my Black Belt through years of kata, sparring, and discipline',
    'Homebrewing — used to homebrew my own beer, cider, and wine (now pouring craft kegs at Merritt Brew House)',
    'Woodworking — shop builds, hardwood joinery, custom furniture & hands-on craft',
    'Cooking — high-heat cast iron searing, slow braises, wok cooking & feeding the crew',
    'Ice Hockey — hitting the ice & running the serverless Knights Hockey portal (deknightshockey.com)',
    'Guitar — two decades of pointy headstocks, Floyd Roses, and high-gain riffs',
    'Gaming & Esports — former sponsored video game player ($50/mo at UD ’04!) + CS2 5v10 broadcast dashboards',
    'Sim Racing — Automobilista 2 & Assetto Corsa Rally telemetry synced to Home Assistant & WLED'
  ],

  woodSpecies: [
    { id: 'walnut', short: 'WALNUT', name: 'American Black Walnut', janka: 1010, swatch: '#5c4033', grain: 'Chocolate heartwood · Straight to figured grain', joinery: 'Dovetails · Rubio Monocoat oil' },
    { id: 'oak', short: 'WHITE OAK', name: 'Quarter-Sawn White Oak', janka: 1360, swatch: '#a68256', grain: 'Ray fleck figure · Rock-solid shop classic', joinery: 'Mortise & Tenon · Hardwax oil' },
    { id: 'maple', short: 'HARD MAPLE', name: 'Hard Rock Maple', janka: 1450, swatch: '#d6b687', grain: 'Tight creamy grain · End-grain butcher block king', joinery: 'End-grain glue-up · Mineral oil + wax' },
    { id: 'cherry', short: 'CHERRY', name: 'American Black Cherry', janka: 950, swatch: '#9c523b', grain: 'Warm amber patina · Darkens beautifully in sunlight', joinery: 'Box joints · Hand-rubbed tung oil' }
  ],

  cookModes: [
    { id: 'sear', short: 'CAST IRON', title: 'High-Heat Cast Iron Sear', surface: '500°F', target: '132°F', note: 'Ripping-hot cast iron, butter baste with garlic & thyme — locking in a deep Maillard crust.' },
    { id: 'smoke', short: 'LOW & SLOW', title: 'Low & Slow Smoke / Braise', surface: '225°F', target: '203°F', note: 'Patience, steady heat, and clean smoke until it probes like warm butter.' },
    { id: 'wok', short: 'WOK HEI', title: 'Carbon Steel Wok', surface: '650°F', target: 'FAST', note: 'Mise en place locked in, screaming-hot carbon steel, and quick tosses for authentic wok hei.' },
    { id: 'roast', short: 'ROAST', title: 'High-Heat Roast & Bake', surface: '425°F', target: '165°F', note: 'Crispy golden edges, balanced seasoning, and serving everything hot off the board.' }
  ],

  photoFrames: [
    {
      id: 'colorado',
      short: 'COLORADO',
      title: 'Colorado Destination Wedding',
      exposure: 'f/1.4 · 1/2000s · ISO 100 · 35mm',
      note: 'Traveled out to Colorado to shoot mountain backdrops, crisp high-altitude golden hour light, and sweeping destination portraits.'
    },
    {
      id: 'icerink',
      short: 'ICE RINK',
      title: 'On The Ice Rink',
      exposure: 'f/2.0 · 1/640s · ISO 1600 · 70–200mm',
      note: 'Bringing two worlds together — shooting wedding moments right on the ice under harsh arena lighting without missing a single beat.'
    },
    {
      id: 'winery',
      short: 'WINERY',
      title: 'Vineyard & Winery Sunset',
      exposure: 'f/1.8 · 1/1000s · ISO 200 · 85mm',
      note: 'Warm sunset rows, barrel-room candids, and golden backlight cutting straight through the vines.'
    },
    {
      id: 'zoo',
      short: 'ZOO',
      title: 'At The Zoo',
      exposure: 'f/2.8 · 1/500s · ISO 400 · 24–70mm',
      note: 'Unscripted wildlife cameos, vibrant outdoor color, and unforgettable wedding portraits you definitely don’t get in a ballroom.'
    },
    {
      id: 'retired',
      short: '50+ WEDDINGS',
      title: 'Retired Pro Behind The Lens',
      exposure: '50+ WEDDINGS · FULL FRAME · RAW',
      note: '50+ weddings shot professionally — mastering high-pressure live timelines, low-light receptions, and once-in-a-lifetime unscripted moments.'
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
