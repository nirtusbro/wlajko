/* =========================================================================
   VLAJKO PORTFOLIO — CONTENT
   Every text on the site lives here. Edit this file to change copy,
   add images or fill in project cases. No build step needed.
   ========================================================================= */

window.SITE = {
  person: {
    fullName: "Vladimir Kondžulović",
    nickname: "Vlajko",
    handle: "wlajkolija",
    email: "wladakondzulovic@yahoo.com",
    phone: "+381 64 033 60 60",
    phoneHref: "+381640336060",
    instagram: { label: "wlajkolija @ Instagram", url: "https://www.instagram.com/wlajkolija/" },
    // TODO: paste the real LinkedIn profile URL
    linkedin: { label: "Vladimir Kondžulović @ LinkedIn", url: "https://www.linkedin.com/" }
  },

  /* ---------------------------------------------------------------- HOME */
  home: {
    hello: "Hello",
    intro: "My name is Vladimir Kondžulović and this is my portfolio.",
    callMe: "pls, call me",
    nameStory:
      "My full name is reserved for my parents & IDs. Most of my colleagues and people from the industry know me by this nickname - stuck since my first days as an intern.",
    experience: {
      long: "long",
      word: "experience",
      short: "short",
      photoSlots: true,
      paragraphs: [
        "Without any knowledge of the creative industry and by pure coincidence I ended up in the largest creative agency in the Balkan region at the moment.",
        "It didn’t take me long to show my everlasting desire to create, diverse skills and exceptional work ethic. Thanks to the guidance of some of the best people in the advertising industry I quickly progressed to my current position."
      ]
    }
  },

  /* ----------------------------------------------------------- TIMELINE */
  // Newest first. Each step can get a photo: add photo: "assets/img/…".
  // Without one, an empty grey frame keeps its place (set
  // home.experience.photoSlots to false to hide the empty frames).
  timeline: [
    { company: "McCann Belgrade", role: "Senior Copywriter", period: "JUL 2021 – PRESENT" },
    { company: "McCann Belgrade", role: "Copywriter", period: "JUL 2020 – JUN 2021" },
    { company: "Agency Drive", role: "Copywriter", period: "APR 2019 – JUN 2020" },
    { company: "McCann Belgrade", role: "Digital Copywriter", period: "OCT 2018 – MAR 2019" },
    { company: "McCann Belgrade", role: "Social Media Assistant", period: "OCT 2017 – SEP 2018" },
    { company: "McCann Belgrade", role: "Digital Copywriter Intern", period: "MAY 2017 – SEP 2017" }
  ],

  /* ------------------------------------------------------------ CONTACT */
  contact: {
    before: "here’s how you can",
    word: "contact me",
    thanks: "thank you",
    thanksSub: "for your attention!",
    outro: [
      "I really hope you like what you’ve seen. Unfortunately, there are a lot of things that didn’t fit into this presentation or they are, simply, just a great story to tell.",
      "And that’s something I’m great at – storytelling."
    ]
  },

  /* --------------------------------------------------------------- WORK
     size:  "big" (green in the brief), "mid" (yellow), "small" (the rest)
     shape: card silhouette — "rect" | "arch" | "archDown" | "circle" | "pill"
     bg/fg: card colours. Use a palette pair (blue + yellow, pink + forest,
            red + cyan, lime + violet) or a base colour (ink, paper) with one colour.
     cover: thumbnail image (front of the card). Without one the card shows its line.
     back:  image shown when the card flips on hover (optional)
     Fill `text`, `contribution`, `media` as cases come in.            */
  work: {
    title: "work",
    // Short intro at the top of the Work page (the "clients" slide in the brief)
    // The mosaic, row by row, top to bottom (slugs from projects below).
    // full = one wide tile, big = two equal tall ones, pair = two equal
    // (a little lower), split = wide + narrow,
    // row = small tiles side by side. A project left out here is added
    // at the end in pairs.
    layout: [
      ["big", "till-death-do-us-part", "stay-clean"],
      ["full", "the-crumb-of-patience"],
      ["pair", "5ica-postpaid", "swear-on-the-law"],
      ["full", "so-good-so-maxi"],
      ["pair", "skrati-pricu", "youth-tariffs"],
      ["split", "delulu", "ovo-sve-znas"],
      ["full", "misc"],
      ["split small", "prsti", "to-je-televizija"],
      ["pair small", "zimska", "last-seen"]
    ],
    // The work section on the home page: the most important projects.
    teaser: [
      ["row tall", "stay-clean", "till-death-do-us-part", "the-crumb-of-patience"]
    ],
    clients: {
      before: "these were some of my",
      word: "clients",
      text: "I had an opportunity to work on the biggest names in their respective industries and acquire versatile knowledge that gives me a comprehensive perspective in my work."
    }
  },

  projects: [
    {
      slug: "till-death-do-us-part", client: "AŽC", title: "Till Death Do Us Part", local: "Dok nas smrt ne rastavi",
      size: "big", shape: "rect", bg: "#2E00FF", fg: "#D1FF00",
      text: [], contribution: [], media: []
    },
    {
      slug: "stay-clean", client: "EXIT", title: "Stay Clean", local: "Stay Clean",
      size: "big", shape: "rect", bg: "#013A17", fg: "#FEC5E8",
      cover: "assets/img/exit-stage.jpg", back: "assets/img/kv-butt.jpg",
      partner: "EXIT Festival × Ministry of Health",
      // Case video: an embed URL (Vimeo: https://player.vimeo.com/video/<id>)
      video: { label: "CASE VIDEO", embed: "https://player.vimeo.com/video/749079505?title=0&byline=0&portrait=0&dnt=1" },
      hero: "assets/img/stayclean-hero.jpg",
      // The story under the hero, under "About project". A line can also be { label, text }.
      text: [
        "Drug misuse had been tackled by numerous campaigns in Serbia, with little to no success. Pop culture makes drugs look cool, the police are inefficient, government institutions have no prevention protocols and the law doesn’t allow any kind of substance testing.",
        "To prevent drug use and educate potential first-time users, we launched a campaign before the start of the EXIT Festival. It revolved around one question: <strong>Da li znaš odakle dolazi tvoja roba? / Do you know where your drugs come from?</strong> Explicit key visuals showed the naked truth – literally: the body parts that could be used for drug smuggling. A brutal truth about the origin of drugs, told in a graphic, disgusting, yet honest way.",
        "The campaign was both praised and hated, but literally no one could ignore it. It reached everyone and brought them to <strong>stayclean.rs</strong>, where the Ministry of Health provided educational material on the subject. The debate was on, and drug misuse became the number one topic in Serbia during the festival."
      ],
      contribution: ["Creative Idea & Key Message", "Website Concept", "Social Media Content"],
      // The materials, row by row, like the Work page: full = one wide,
      // pair / trio = side by side at the same height (ratio = their shape),
      // panel = small pieces (posts) side by side on a grey panel,
      // kvs = two key visuals side by side and a wide one under them, all
      // on one screen; ooh = the width of the screen: two pictures on the
      // left one under the other, a tall one on the right,
      // web = the site's screens: two, then three under them,
      // screen = one picture on a dark band the width and height of the screen,
      // video = the case video, break = a little extra space.
      // band = a colour behind the row, the width of the screen, to set
      // segments apart (wide: true = the row almost to the screen's edges;
      // closing: true = the punchline sits in this band, under the row;
      // even: true = the same narrow frame of colour on every side).
      media: [
        { kind: "kvs", band: "#FFFFFF", items: [
          { src: "assets/img/kv-briefs.jpg", alt: "Key visual with dirty briefs: Do you know where your drugs come from?" },
          { src: "assets/img/kv-butt.jpg", alt: "Key visual: Da li znaš odakle dolazi tvoja roba?" },
          { src: "assets/img/kv-sneakers.jpg", alt: "Key visual with dirty sneakers: Da li znaš odakle dolazi tvoja roba?" } ] },
        { kind: "video" },
        { kind: "web", band: "var(--lime)", wide: true, items: [
          { src: "assets/img/web-pills.jpg", alt: "stayclean.rs: a cartoon body drops pills" },
          { src: "assets/img/web-sneakers.jpg", alt: "stayclean.rs: sneakers with tongues" },
          { src: "assets/img/web-comb.jpg", alt: "stayclean.rs: combing through briefs" },
          { src: "assets/img/web-peach.jpg", alt: "stayclean.rs: an interactive screen" },
          { src: "assets/img/web-info.jpg", alt: "stayclean.rs: Now seriously #stayclean, the info page" } ] },
        { kind: "ooh", items: [
          { src: "assets/img/ooh-citylight.jpg", alt: "Ambient OOH: a citylight asks Do you know where your drugs come from? Look here, a peephole." },
          { src: "assets/img/ooh-peephole-eye.jpg", alt: "Through the peephole: a hairy behind. #stayclean" },
          { src: "assets/img/magazine-mockup.jpg", alt: "Print: a magazine with dirty briefs and a ribbon bookmark: Do you know where your drugs come from? #stayclean" } ] },
        // TODO: toilet.jpg ("the question printed inside a toilet bowl") is out of the layout for now
        { kind: "screen", items: [
          { src: "assets/img/tongues.jpg", alt: "Social posts: briefs, a sneaker, poop and a dark stain on tongues" } ] },
        { kind: "full", ratio: "16/9", band: "var(--lime)", even: true, items: [
          { src: "assets/img/case-board.jpg", alt: "Case board: the website and the buzz around the campaign" } ] }
      ]
    },
    {
      slug: "the-crumb-of-patience", client: "Plazma", title: "The Crumb of Patience", local: "Mrvica strpljenja",
      size: "big", shape: "arch", bg: "#FEC5E8", fg: "#013A17",
      text: [], contribution: [], media: []
    },
    {
      slug: "5ica-postpaid", client: "mts", title: "5ica Postpaid", local: "5ica",
      size: "mid", shape: "rect", bg: "#0111ED", fg: "#FEEE12",
      text: [], contribution: [], media: []
    },
    {
      slug: "swear-on-the-law", client: "AŽC", title: "Swear on the Law", local: "Zakuni se u zakon",
      size: "mid", shape: "circle", bg: "#D20001", fg: "#2DFFFE",
      text: [], contribution: [], media: []
    },
    {
      slug: "so-good-so-maxi", client: "MAXI", title: "SO GOOD. SO MAXI.", local: "Tako dobro. Tako MAXI.",
      size: "big", shape: "archDown", bg: "#D1FF00", fg: "#2E00FF",
      text: [], contribution: [], media: []
    },
    {
      slug: "skrati-pricu", client: "poslovi.infostud", title: "Skrati priču", local: "Skrati priču",
      size: "mid", shape: "rect", bg: "#0A0A0A", fg: "#D1FF00",
      video: { label: "VIDEO", embed: "https://www.youtube.com/embed/52K5DzW8d0U?rel=0" },
      hero: "assets/img/sp-hero.jpg",
      text: [
        "We often choose not to bother our family and friends with problems at work. But, there are people around whom we feel free to talk about anything, even jobs – our hairdressers.",
        "Based on this insight, we created a campaign Skrati priču / Cut the Talk featuring 4 inspiring characters & stories based on true events for the leading employment website in Serbia.",
        "In each one of them, every person could recognize themselves. Because the frustrations of our heroes were also their own!"
      ],
      contribution: ["Creative Idea & Key Message", "Scripts Co-Creation w/ Vladimir Simić", "Social Media Content"],
      // heroes = a slider on a flat band one screen high, one hero a slide,
      // the head big in the middle, the name under it
      // (nameImg = the name as set on the visuals); quad = one screen in four
      // (2 + 2): a cut-out on its colour (bg), pictures filling their quarter,
      // a pair of visuals side by side on a colour (phones: true = as phone
      // screens), an empty quarter (empty: true); screen + cover: true = one
      // picture filling the whole screen; phones = 9:16 visuals
      // as phone screens on a dark band one screen high; frame = how wide the even band's frame is;
      // squares = 2 + 2. Each fits one screen.
      media: [
        // one screen in two: the characters looping on the campaign's orange, the
        // other half waits for content
        { kind: "quad", halves: true, items: [
          { video: "assets/img/sp-heroes.mp4", bg: "#F27025", alt: "The four characters in a loop: Koleginica, Lepa, Putnik, Baksuz" },
          { empty: true, alt: "Coming soon" } // TODO: something for the empty half
        ] },
        { kind: "video" },
        { kind: "web", band: "var(--lime)", wide: true, items: [
          { src: "assets/img/web-pills.jpg", alt: "stayclean.rs: a cartoon body drops pills" },
          { src: "assets/img/web-sneakers.jpg", alt: "stayclean.rs: sneakers with tongues" },
          { src: "assets/img/web-comb.jpg", alt: "stayclean.rs: combing through briefs" },
          { src: "assets/img/web-peach.jpg", alt: "stayclean.rs: an interactive screen" },
          { src: "assets/img/web-info.jpg", alt: "stayclean.rs: Now seriously #stayclean, the info page" } ] },
        { kind: "ooh", items: [
          { src: "assets/img/ooh-citylight.jpg", alt: "Ambient OOH: a citylight asks Do you know where your drugs come from? Look here, a peephole." },
          { src: "assets/img/ooh-peephole-eye.jpg", alt: "Through the peephole: a hairy behind. #stayclean" },
          { src: "assets/img/magazine-mockup.jpg", alt: "Print: a magazine with dirty briefs and a ribbon bookmark: Do you know where your drugs come from? #stayclean" } ] },
        // TODO: toilet.jpg ("the question printed inside a toilet bowl") is out of the layout for now
        { kind: "screen", items: [
          { src: "assets/img/tongues.jpg", alt: "Social posts: briefs, a sneaker, poop and a dark stain on tongues" } ] },
        { kind: "full", ratio: "16/9", band: "var(--lime)", even: true, items: [
          { src: "assets/img/case-board.jpg", alt: "Case board: the website and the buzz around the campaign" } ] }
      ]
    },
    {
      slug: "the-crumb-of-patience", client: "Plazma", title: "The Crumb of Patience", local: "Mrvica strpljenja",
      size: "big", shape: "arch", bg: "#FEC5E8", fg: "#013A17",
      text: [], contribution: [], media: []
    },
    {
      slug: "5ica-postpaid", client: "mts", title: "5ica Postpaid", local: "5ica",
      size: "mid", shape: "rect", bg: "#0111ED", fg: "#FEEE12",
      text: [], contribution: [], media: []
    },
    {
      slug: "swear-on-the-law", client: "AŽC", title: "Swear on the Law", local: "Zakuni se u zakon",
      size: "mid", shape: "circle", bg: "#D20001", fg: "#2DFFFE",
      text: [], contribution: [], media: []
    },
    {
      slug: "so-good-so-maxi", client: "MAXI", title: "SO GOOD. SO MAXI.", local: "Tako dobro. Tako MAXI.",
      size: "big", shape: "archDown", bg: "#D1FF00", fg: "#2E00FF",
      text: [], contribution: [], media: []
    },
    {
      slug: "skrati-pricu", client: "poslovi.infostud", title: "Skrati priču", local: "Skrati priču",
      size: "mid", shape: "rect", bg: "#0A0A0A", fg: "#D1FF00",
      video: { label: "VIDEO", embed: "https://www.youtube.com/embed/52K5DzW8d0U?rel=0" },
      hero: "assets/img/sp-hero.jpg",
      text: [
        "We often choose not to bother our family and friends with problems at work. But, there are people around whom we feel free to talk about anything, even jobs – our hairdressers.",
        "Based on this insight, we created a campaign Skrati priču / Cut the Talk featuring 4 inspiring characters & stories based on true events for the leading employment website in Serbia.",
        "In each one of them, every person could recognize themselves. Because the frustrations of our heroes were also their own!"
      ],
      contribution: ["Creative Idea & Key Message", "Scripts Co-Creation w/ Vladimir Simić", "Social Media Content"],
      // heroes = a slider on a flat band one screen high, one hero a slide,
      // the head big in the middle, the name under it
      // (nameImg = the name as set on the visuals); quad = one screen in four
      // (2 + 2): a cut-out on its colour (bg), pictures filling their quarter,
      // a pair of visuals side by side on a colour (phones: true = as phone
      // screens), an empty quarter (empty: true); screen + cover: true = one
      // picture filling the whole screen; phones = 9:16 visuals
      // as phone screens on a dark band one screen high; frame = how wide the even band's frame is;
      // squares = 2 + 2. Each fits one screen.
      media: [
        { kind: "heroes", band: "#F27025", items: [
          { src: "assets/img/sp-head-baksuz.png", name: "Baksuz", nameImg: "assets/img/sp-name-baksuz.png", alt: "Baksuz: blue curls, crossed-out eyes" },
          { src: "assets/img/sp-head-putnik.png", name: "Putnik", nameImg: "assets/img/sp-name-putnik.png", alt: "Putnik: a safari hat and a moustache" },
          { src: "assets/img/sp-head-koleginica.png", name: "Koleginica", nameImg: "assets/img/sp-name-koleginica.png", alt: "Koleginica: red hair, spiral eyes" },
          { src: "assets/img/sp-head-lepa.png", name: "Lepa", nameImg: "assets/img/sp-name-lepa.png", alt: "Lepa: big black curls and earrings" } ] },
        { kind: "video" },
        // one screen in four: the device on the campaign's orange and a still
        // from the film; two visuals (without the call to action) on black
        // and a pattern of heads
        { kind: "quad", items: [
          { src: "assets/img/sp-sticker.png", bg: "#F27025", alt: "Ne žali se frizeru na šefa. Potraži novi posao na poslovi.infostud.com" },
          { src: "assets/img/sp-still-lepa.jpg", alt: "A still from the film: Lepa at the hairdresser's, Sutra dajem otkaz, ne mogu više!" },
          { bg: "#0A0A0A", phones: true, pair: [
            { src: "assets/img/sp-veze-nocta.jpg", alt: "Ako su ti veze poznanika prekardašile" },
            { src: "assets/img/sp-mirises-nocta.jpg", alt: "Ako ne „mirišeš“ kolege u kancelariji" } ] },
          { src: "assets/img/sp-putnik-pattern.jpg", alt: "Putnik's head again and again on blue" } ] },
        { kind: "full", ratio: "1673/940", band: "#82C6F8", even: true, frame: "clamp(40px, 5vw, 96px)", items: [
          { src: "assets/img/sp-frizer.jpg", alt: "The hairdresser in his salon, leaning on the chair" } ] },
        // the stickers, the whole screen
        { kind: "screen", cover: true, items: [
          { src: "assets/img/sp-stickers.jpg", alt: "Two stickers: Ako ti je na poslu kao na robiji, Ako ti je više muka od praznih obećanja" } ] },
        // one screen in four again: two scenes from the film, the other two
        // visuals on black, and a quarter left empty for now
        // TODO: something for the empty quarter
        { kind: "quad", items: [
          { src: "assets/img/sp-still-konj.jpg", alt: "A still from the film, the horse: Žena konj, radim ko konj, vučem ko konj!" },
          { empty: true, alt: "Coming soon" },
          { bg: "#0A0A0A", pair: [
            { src: "assets/img/sp-otkaz.jpg", alt: "Ako se namunjavaš da daš otkaz već neko vreme" },
            { src: "assets/img/sp-penzija.jpg", alt: "Ako ne želiš da dočekaš penziju na istom mestu" } ] },
          { src: "assets/img/sp-still-mozak.jpg", alt: "A still from the film, the hairdresser: meni dođe da se bacim kroz prozor..." } ] }
      ]
    },
    {
      slug: "youth-tariffs", client: "mts", title: "Youth Tariffs", local: "Youth Tariffs",
      size: "mid", shape: "arch", bg: "#FEC5E8", fg: "#013A17",
      text: [], contribution: [], media: []
    },
    {
      slug: "delulu", client: "Guarana", title: "Delulu", local: "Delulu",
      size: "mid", shape: "rect", bg: "#D20001", fg: "#F4F2EE",
      text: [], contribution: [], media: []
    },
    {
      slug: "ovo-sve-znas", client: "Erste Bank", title: "Ovo sve znaš", local: "Ovo sve znaš",
      size: "small", shape: "pill", bg: "#FEEE12", fg: "#0111ED",
      text: [], contribution: [], media: []
    },
    {
      slug: "misc", client: "Various clients", title: "MISC", local: "misc.",
      size: "big", shape: "rect", bg: "#0A0A0A", fg: "#F4F2EE",
      text: ["Odds, ends and one-liners: smaller jobs that still deserve a look."],
      // Smaller pieces from the brief presentation that have no card of their own
      items: [
        { client: "Krka", title: "Bol je prava napast" },
        { client: "mts", title: "Copy/Paste" },
        { client: "Mega Maxi", title: "Tragač za akcijama" }
      ],
      contribution: [], media: []
    },
    {
      slug: "prsti", client: "rmx", title: "PRŠTI", local: "PRŠTI",
      size: "small", shape: "rect", bg: "#2DFFFE", fg: "#D20001",
      text: [], contribution: [], media: []
    },
    {
      slug: "zimska", client: "Plazma", title: "Zimska", local: "Zimska idila",
      size: "small", shape: "circle", bg: "#013A17", fg: "#FEC5E8",
      text: [], contribution: [], media: []
    },
    {
      slug: "last-seen", client: "EXIT", title: "Last Seen", local: "Last Seen",
      size: "small", shape: "rect", bg: "#0A0A0A", fg: "#F4F2EE",
      text: [], contribution: [], media: []
    },
    {
      slug: "to-je-televizija", client: "mts", title: "To je televizija", local: "To je televizija",
      size: "small", shape: "pill", bg: "#0111ED", fg: "#F4F2EE",
      text: [], contribution: [], media: []
    }
  ],

  /* ---------------------------------------------------------- ACCOLADES
     project: slug of the related project (links the row and shows the
     award on that project's page)                                     */
  accolades: [
    { year: "2026", show: "Kampanje sa svrhom", category: "Best of festival", result: "Golden Grand Prix", project: "till-death-do-us-part", credit: "AŽC / Dok nas smrt ne rastavi" },
    { year: "2026", show: "Kampanje sa svrhom", category: "Gender", result: "Grand Prix", project: "till-death-do-us-part", credit: "AŽC / Dok nas smrt ne rastavi" },
    { year: "2026", show: "Balcannes", category: "Miscellaneous", result: "Gold", project: "till-death-do-us-part", credit: "AŽC / Dok nas smrt ne rastavi" },
    { year: "2026", show: "Effie Europe", category: "Crisis Response / Critical Pivot", result: "Bronze", project: "the-crumb-of-patience", credit: "Plazma / Mrvica strpljenja" },
    { year: "2026", show: "Effie", category: "Non-Profit", result: "Bronze", project: "till-death-do-us-part", credit: "AŽC / Dok nas smrt ne rastavi" },
    { year: "2026", show: "Golden Drum", category: "Creative Effectiveness: Non-Profit", result: "Bronze", project: "till-death-do-us-part", credit: "AŽC / Dok nas smrt ne rastavi" },
    // TODO: the year (from a "this year's" post)
    { year: "2026", show: "CIM Forum", category: "Positive Change", result: "Silver", project: "till-death-do-us-part", credit: "AŽC / Dok nas smrt ne rastavi" },
    { year: "2026", show: "Disrupt Awards", category: "Disrupt Star", result: "", project: "till-death-do-us-part", credit: "AŽC / Dok nas smrt ne rastavi" },
    { year: "2026", show: "AcademIAA", category: "Lecturer, Kreativa module", result: "", project: "", credit: "IAA Srbija" },
    { year: "2026", show: "Kaktus", category: "CSR Integrated Campaign", result: "", project: "till-death-do-us-part", credit: "AŽC / Dok nas smrt ne rastavi" },
    { year: "2026", show: "Kaktus", category: "Public Relations", result: "", project: "till-death-do-us-part", credit: "AŽC / Dok nas smrt ne rastavi" },
    { year: "2025", show: "UEPS", category: "OOH Campaign", result: "Gold", project: "till-death-do-us-part", credit: "AŽC / Dok nas smrt ne rastavi" },
    { year: "2025", show: "UEPS", category: "Creative Efficiency", result: "Gold", project: "the-crumb-of-patience", credit: "Plazma / Mrvica strpljenja" },
    { year: "2025", show: "Kaktus", category: "Brand awareness integrated campaign", result: "", project: "the-crumb-of-patience", credit: "Plazma / Mrvica strpljenja" },
    { year: "2025", show: "Effie", category: "Timely Opportunity", result: "Grand Prix", project: "the-crumb-of-patience", credit: "Plazma / Mrvica strpljenja" },
    { year: "2025", show: "Effie", category: "Commerce & Shopper: Crisis Response", result: "Gold", project: "the-crumb-of-patience", credit: "Plazma / Mrvica strpljenja" },
    { year: "2025", show: "Effie", category: "Timely Opportunity", result: "Gold", project: "the-crumb-of-patience", credit: "Plazma / Mrvica strpljenja" },
    { year: "2025", show: "Effie", category: "Positive change", result: "Silver", project: "swear-on-the-law", credit: "AŽC / Zakuni se u zakon" },
    { year: "2025", show: "Effie", category: "Small budget", result: "Bronze", project: "swear-on-the-law", credit: "AŽC / Zakuni se u zakon" },
    { year: "2025", show: "Balcannes", category: "Advertising Design", result: "Bronze", project: "the-crumb-of-patience", credit: "Plazma / Mrvica strpljenja" },
    { year: "2024", show: "Kampanje sa svrhom", category: "Social", result: "Grand Prix", project: "swear-on-the-law", credit: "AŽC / Zakuni se u zakon" },
    { year: "2024", show: "IAB Mixx", category: "Jury Member", result: "", project: "", credit: "" },
    { year: "2023", show: "IAB Mixx", category: "Best in Video Advertising", result: "", project: "skrati-pricu", credit: "poslovi.infostud / Skrati priču" },
    { year: "2022", show: "Disrupt Awards", category: "Education & Employment Award", result: "", project: "skrati-pricu", credit: "poslovi.infostud / Skrati priču" },
    { year: "2022", show: "Young Kaktus", category: "Competition", result: "Finalist", project: "", credit: "w/ Sandra Milojević" },
    { year: "2022", show: "Kaktus", category: "Execution Award", result: "", project: "skrati-pricu", credit: "poslovi.infostud / Skrati priču" },
    { year: "2021", show: "UEPS", category: "Best Actor Performance Award", result: "", project: "so-good-so-maxi", credit: "Maxi / So good for holidays" },
    { year: "2019", show: "SoMo Borac", category: "Digital Mix Award", result: "", project: "stay-clean", credit: "EXIT Festival / Stay Clean" },
    { year: "2019", show: "Golden Drum", category: "Public & Community Relations", result: "Shortlist", project: "stay-clean", credit: "Exit Festival / Stay Clean" },
    { year: "2019", show: "Golden Drum", category: "Integrated Campaign", result: "Shortlist", project: "stay-clean", credit: "Exit Festival / Stay Clean" },
    { year: "2019", show: "Balcannes", category: "Top 25 Regional Projects", result: "", project: "stay-clean", credit: "Exit Festival / Stay Clean" },
    { year: "2019", show: "Kaktus", category: "Digital Integrated Campaign Award", result: "", project: "stay-clean", credit: "Exit Festival / Stay Clean" },
    { year: "2019", show: "Young Lions Competition", category: "Print Category", result: "Winner", project: "", credit: "w/ Ikonija Zdravković" }
  ]
};
