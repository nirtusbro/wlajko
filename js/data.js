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
    // the disc over the title (a mailto link)
    disc: "write me",
    thanks: "thank you",
    thanksSub: "for your attention!",
    outro: [
      "I really hope you like what you’ve seen. Unfortunately, there are a lot of things that didn’t fit into this presentation or they are, simply, just a great story to tell.",
      "And that’s something I’m great at – storytelling."
    ]
  },

  /* -------------------------------------------------------------- PHONE
     The page behind "Phone" on Contact: an album of phone memes and gifs
     in a white, white room. Add to items: { src, ratio, alt } for a picture
     or a gif, { video, ratio, alt } for a clip (it loops, muted); tag puts
     a little search pill by some of its copies.
     A picture fills the room over and over; once: true shows it just once.                  */
  phone: {
    before: "hello?",
    title: "yes, this is",
    items: [
      { src: "assets/img/mim-01.webp", ratio: "811/675", tag: "yes, this is dog", alt: "Hello, yes, this is dog: a black dog on the phone, a hand holding the receiver to its ear" },
      { src: "assets/img/mim-02.webp", ratio: "640/640", once: true, alt: "A blonde girl on a cordless phone rolling her eyes" }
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
      slug: "till-death-do-us-part", client: "AŽC", title: "Till Death Do Us Part", local: "Dok nas smrt ne rastavi", labelLocal: true,
      partner: "Autonomni ženski centar",
      hero: "assets/img/tddup-hero.jpg",
      // the title in the hero, line by line
      heroLines: ["Till Death", "Do Us Part"],
      // the page as black as the rose photo, one piece with the hero
      pageBg: "#000",
      // the red smoke of the case video behind the page, clear of the 8 black block
      aura: { video: "assets/img/td-smoke.mp4", from: ".pc-grid", not: ".pc-hold--over, .pc-hold--join, .pc-flow", to: ".pc-next" },
      cover: "assets/img/td-cover.jpg",
      size: "big", shape: "rect", bg: "#2E00FF", fg: "#D1FF00",
      text: [
        "Weddings in the Balkans are occasions of joy and celebration. Yet for many women, marriage marks the beginning of a cycle of violence that can end in death.",
        "In the past five years, <strong>more than 700 women</strong> across the Balkans have been killed as a result of gender-based violence, <strong>69% of them by current or former partners</strong>. And violence rarely starts with a blow. It starts with jealousy, possessiveness, isolation and control. Early warning signs that are still too often mistaken for love.",
        "To make these signs impossible to ignore, we turned the ultimate symbol of love, hope and a new beginning into a warning. <strong>We turned the white wedding dress black.</strong>",
        "Uniting women’s organisations and fashion designers from eight Balkan countries, Till Death Do Us Part brought <strong>eight black wedding dresses</strong> to life. Each became a tribute to the women whose lives were cut short by partner violence and a reminder of those still at risk.",
        "The campaign launched with simultaneous public performances in front of institutions across <strong>eight Balkan capitals</strong>, followed by appearances at fashion weeks, outdoor advertising, TV spots and digital activations.",
        "Online, the black wedding dress became an educational tool, helping people recognise the early signs of abuse, understand how to intervene, support women at risk and find professional and legal assistance.",
        "Through fashion, we brought femicide into the public eye, reframed marriage as a moment for prevention and turned a wedding dress into a wake-up call."
      ],
      contribution: ["Creative Idea & Key Message"],
      // placeholder = a whole screen waiting for its material (src = a
      // still on it, video = the clip once it is here, bg = its colour;
      // h = a lower block, focus = the part of the clip kept in it;
      // ratio = the clip's own shape, no bands; join = no gap above it;
      // over = laid over the top of the block under it, its black see-through;
      // once = the clip plays once when it comes into view and stays on its
      // last frame); flow: center = a picture held in the middle, through =
      // every photo travels all the way out;
      // per photo: x = vw off the middle, s = size, g = extra gap above (in
      // screens), near = may come on before the one two above has gone; mark = the
      // picture as the line in red corners the size of the screen;
      // frame = a screen in a red [ ] the width of those corners
      // flow = the screen holds still while the photos travel up through
      // it (x = a nudge left or right, in % of the screen's width); the
      // last stops in the middle
      media: [
        // a quote, alone on the screen, after the about
        { kind: "placeholder", headline: true, lead: true, src: "assets/img/td-headline.webp", alt: "“The region united in the fight against femicide.” N1" },
        // the map of the Balkans, the NGOs that took part pinned on their cities
        { kind: "placeholder", cut: true, src: "assets/img/td-map.svg", alt: "Map of the Balkans with the women's organisations that took part: Ljubljana, Zagreb, Belgrade, Sarajevo, Podgorica, Tirana, Skopje and Sofia" },
        // the line being written, a whole screen; it plays once, when it
        // comes into view, and stays on its last frame
        { kind: "placeholder", label: "Smrt, death, in the languages of the region, written by hand, ending in Till death do us part", video: "assets/img/td-ispis.mp4", once: true, h: "54svh", focus: "50% 46%", over: true, bg: "#000" },
        // the white dresses, and a black one falling over one of them
        { kind: "placeholder", label: "White wedding dresses on mannequins, black fabric falls over one and turns it into a black dress", video: "assets/img/td-haljine.mp4", once: true, ratio: "16/9", join: true, bg: "#000" },
        // the card stays in the middle of a still screen while the photos
        // travel up over it, from the bottom edge out through the top
        { kind: "flow", through: true, center: { mark: true, src: "assets/img/td-8black.webp", ratio: "1775/192", alt: "8 black wedding dresses" }, items: [
          { src: "assets/img/td-01.webp", ratio: "1201/1800", x: -12, alt: "A bride in a black wedding dress and veil on a long white staircase, under a blue sky" },
          { src: "assets/img/td-19.webp", ratio: "1800/1200", x: 10, g: .16, alt: "A black veil with a lace edge over a black strapless dress, close up" },
          { src: "assets/img/td-12.webp", ratio: "709/1024", x: -14, s: 1.4, g: .3, alt: "A bride in a black gown and hat alone on a square by a stone bridge" },
          { src: "assets/img/td-09.webp", ratio: "1201/1800", x: 9, alt: "A bride under a long black veil by a street lamp, the veil held out in the wind" },
          { src: "assets/img/td-10.webp", ratio: "1800/1201", x: -12, alt: "A bride in a black gown, the veil flying, before a baroque doorway" },
          { src: "assets/img/td-04.webp", ratio: "936/1385", x: 11, alt: "Black and red roses held against a black wedding dress" },
          { src: "assets/img/td-14.webp", ratio: "1024/683", x: -8, g: .38, alt: "A bride in a black gown, the skirt flying, in a white colonnade" },
          { src: "assets/img/td-18.webp", ratio: "1800/1200", x: 12, g: .52, alt: "A bride in black, the veil streaming against a blue sky" },
          { src: "assets/img/td-16.webp", ratio: "1201/1800", x: -11, alt: "A bride in black satin crossing an empty boulevard, looking back" },
          { src: "assets/img/td-06.webp", ratio: "1800/1201", x: 9, s: 1.12, alt: "A bride in a black wedding dress, the veil caught by the wind, by a stone colonnade" },
          { src: "assets/img/td-15.webp", ratio: "1800/1201", x: 0, s: 1.1, g: .6, alt: "A woman under a black tulle veil on an empty city street" },
          { src: "assets/img/td-05.webp", ratio: "1201/1800", x: 12, alt: "A bride in a black wedding dress and a long veil walking down a staircase" },
          { src: "assets/img/td-07.webp", ratio: "1800/1012", x: 0, s: 1.4, g: .36, near: true, alt: "A bride in a black wedding dress with a bouquet on an empty stone square" }
        ] },
        // two clips on phone screens
        { kind: "handsets", sync: true, bare: true, corners: true, items: [
          { video: "assets/img/td-phone-1.mp4", poster: "assets/img/td-phone-1.jpg" },
          { video: "assets/img/td-phone-2.mp4", poster: "assets/img/td-phone-2.jpg" },
        ] },
        // the case video, red corners round it
        { kind: "placeholder", headline: true, src: "assets/img/td-headline-2.webp", alt: "“Have you spotted the mysterious woman in a black wedding dress on the streets of Belgrade?” Nedeljnik" },
        { kind: "frame", corners: true, youtube: "3vQ9FghP8xM", label: "Till Death Do Us Part, case video" },
        // a collage, a whole screen
        // the Belgrade Fashion Week collage, on its grid of red brackets;
        // the strips over and under the middle frame may run past their edge
        { kind: "board", grid: "assets/img/td-bfw-grid.svg", sheet: [0, -80, 1920, 1378], label: "Belgrade Fashion Week", slots: [
          // left: over and under
          { r: [45, 45, 405, 595], src: "assets/img/td-bfw-1.webp", pos: "50% 35%", alt: "A bride under a black veil with a bouquet of red roses, between white columns" },
          { r: [45, 665, 405, 1035], src: "assets/img/td-bfw-3.webp", pos: "72% 45%", alt: "A bride in a black gown and a long black veil before the Zagreb campaign banner" },
          // the frames over and under the middle, drawn taller for their pictures
          // over the middle: the whole picture on the left, two small ones to come beside it
          { r: [475, -35, 919, 215], src: "assets/img/td-bfw-5.webp", alt: "Three women in front of the campaign wall of the Autonomous Women's Center, Belgrade" },
          { r: [943, -35, 1182, 215], src: "assets/img/td-bfw-8.webp", pos: "50% 40%", alt: "A model in a wide black hat and long black gloves backstage" }, { r: [1206, -35, 1445, 215], src: "assets/img/td-bfw-7.webp", pos: "12% 50%", alt: "A camera screen recording a statement in front of the campaign wall" },
          // the runway film, looping; the title moved down to its left corner
          // so the runway and the screens over it are clear
          { r: [475, 285, 1445, 795], video: "assets/img/td-bfw-9.mp4", poster: "assets/img/td-bfw-9.jpg", alt: "The runway of Belgrade Fashion Week under red light, the campaign film on the screens above" },
          { r: [475, 865, 1445, 1253], src: "assets/img/td-bfw-4.webp", pos: "55% 18%", alt: "A model in a black gown walking among the guests and the cameras" },
          // right: over and under
          { r: [1515, 45, 1875, 425], src: "assets/img/td-bfw-2.webp", pos: "50% 40%", alt: "A woman in a black satin gown on the runway holding a sign: Dok nas smrt ne rastavi" },
          { r: [1515, 495, 1875, 1035], video: "assets/img/td-bfw-6.mp4", poster: "assets/img/td-bfw-6.jpg", pos: "50% 55%", alt: "The audience under a red vault, phones raised to the runway" },
        ] },
        // two cards from the campaign, one under the other
        { kind: "cards", items: [
          { src: "assets/img/td-card-1.webp", alt: "More than 120 children have been left without their mother" },
          { src: "assets/img/td-card-2.webp", alt: "Your reaction can save a life" },
        ] },
        // two phones floating at an angle, the first and third stat posts
        { kind: "float", items: [
          { src: "assets/img/td-post-1.webp", alt: "Over 27k cases of domestic violence reported each year", bg: "#1D1D1B" },
          { src: "assets/img/td-post-3.webp", alt: "In nearly 50% of cases, previous violence wasn’t reported", bg: "#710014" },
        ] },
        // the campaign posts as a deck: one in front, the next peeking out above,
        // the last ones below, flipped through one after another; no two of one
        // colour follow each other, round the whole deck too
        { kind: "deck", items: [
          { src: "assets/img/td-deck-bride.webp", alt: "The woman in the black wedding dress on a Belgrade street" },
          { src: "assets/img/td-deck-report.webp", alt: "How to report violence that is happening right now" },
          { src: "assets/img/td-deck-breaking.webp", alt: "Breaking the silence saves lives" },
          { src: "assets/img/td-deck-support.webp", alt: "How to support a woman experiencing violence" },
          { src: "assets/img/td-deck-longer.webp", alt: "The longer violence goes unreported, the greater the risk of femicide" },
          { src: "assets/img/td-deck-prevent.webp", alt: "Let’s prevent femicide together. Call SOS Hotline: 0800 100 007" },
          { src: "assets/img/td-deck-skopje.webp", alt: "The woman in the black wedding dress in front of the arch in Skopje" },
          { src: "assets/img/td-deck-50.webp", alt: "In nearly 50% of cases, previous violence wasn’t reported" },
          { src: "assets/img/td-deck-smrt.webp", alt: "Till death do us part — let’s prevent femicide together" },
        ] },
        // comments of support, four screens pulled in one after another for ever
        { kind: "social", src: "assets/img/td-social.svg", label: "Comments of support on social media",
          // pictures in the empty frames: screen, frame (in the drawing's order);
          // pad: how far the picture stands clear of the frame's line; marks: it
          // sits inside the frame's corner marks
          fill: [
            { s: 0, f: 0, video: "assets/img/td-social-1.mp4", poster: "assets/img/td-social-1.jpg", pad: 0 },
            { s: 0, f: 1, video: "assets/img/td-social-4.mp4", poster: "assets/img/td-social-4.jpg", marks: true, pad: 10 },
            { s: 0, f: 5, pad: 16, src: "assets/img/td-social-2.webp", alt: "A story: 69% of the women were killed by their partners" },
            { s: 0, f: 6, pad: 16, src: "assets/img/td-social-3.webp", alt: "A story from the show: why the black wedding dress" },
            { s: 2, f: 0, pad: 12, src: "assets/img/td-social-5.webp", alt: "A story: 14 femicides since the start of the year" },
            { s: 2, f: 1, pad: 12, src: "assets/img/td-social-8.webp", alt: "A story: the performer bent over on the stage" },
            { s: 2, f: 2, pad: 10, src: "assets/img/td-social-6.webp", alt: "ELLE Serbia: “Never close the door on her”, on the launch of the campaign" },
            { s: 2, f: 6, pad: 0, src: "assets/img/td-social-9.webp", pos: "64% 50%", alt: "The black wedding dress, close up: the embroidered cape, the hands, the bouquet" },
            { s: 1, f: 0, pad: 2, fit: "contain", src: "assets/img/td-social-10.webp", alt: "“A black wedding dress mourns and warns.” — Ona" },
            { s: 3, f: 6, pad: 2, fit: "contain", src: "assets/img/td-social-11.webp", alt: "Gloria: “Till death do us part”, when a symbol of love becomes a symbol of the fight" },
            { s: 3, f: 4, video: "assets/img/td-social-12.mp4", poster: "assets/img/td-social-12.jpg", marks: true, pad: 10 },
            { s: 3, f: 3, video: "assets/img/td-social-13.mp4", poster: "assets/img/td-social-13.jpg", marks: true, pad: 8, fit: "contain" },
            { s: 3, f: 2, pad: 12, src: "assets/img/td-social-7.webp", alt: "An art performance to raise awareness of femicide" },
          ] },
        // a press quote, smaller, leading into the closing one
        { kind: "press", src: "assets/img/td-vogue-quote.webp", alt: "“The black wedding dress is not a provocation, but a call to open our eyes.”", logo: "assets/img/td-vogue-logo.webp", by: "Vogue" },
        // the closing quote alone on the screen, lettered as in the campaign
        { kind: "quote", text: "Because love should never wear the colors of remorse.", by: "Nataša Pirc Musar, President of Slovenia",
          img: "assets/img/td-quote.webp", byImg: "assets/img/td-quote-by.webp" }
      ]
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
      // the whole project (hero to the end of its sections) lies on the red
      // PVC cutting mat under one light: the wrapper class from
      // css/plazma/plazma.css (see css/plazma/CLAUDE.md); the page round it
      // in the mat's own red
      light: "plazma-light",
      // everything stays where it is: no reveal on scroll anywhere on the page
      still: true,
      // crumbs lying in the big title's shadow (% of the lettering)
      titleCrumbs: [{ n: "01", x: 22, y: 41 }, { n: "06", x: 62, y: 40 }, { n: "05", x: 3, y: 96 }, { n: "10", x: 90, y: 97 }, { n: "02", x: 4, y: 42 }, { n: "05", x: 95, y: 36 }, { n: "01", x: 46, y: 99 }],
      // crumbs on the mat right of About, under Accolades (% of that column)
      sideCrumbs: [{ n: "07", x: 8, y: 64 }, { n: "03", x: 62, y: 70 }, { n: "10", x: 30, y: 84 }, { n: "05", x: 78, y: 91 }],
      // crumbs filling the page where it was bare: side = the About block
      // (in % of the side column), hero = the first screen (in % of it), mN = the Nth row of media (in % of the row)
      fillCrumbs: {
        side: [{ n: "01", x: -28.2, y: 37.7 }, { n: "05", x: -61.5, y: -5.5 }, { n: "08", x: -29.7, y: 87.3 }, { n: "07", x: -138.8, y: -14.3 }, { n: "01", x: -89.4, y: 99.4 }, { n: "06", x: 73.7, y: 2.9 }, { n: "01", x: -29.9, y: 67.5 }, { n: "06", x: 11.3, y: 100.7 }, { n: "10", x: -2, y: -12.1 }, { n: "01", x: -142.2, y: 102.3 }, { n: "06", x: -167.9, y: -13.9 }, { n: "10", x: -180.2, y: 102.1 }, { n: "10", x: 33.1, y: -13.1 }],
        m0: [{ n: "10", x: 91.6, y: 9.5 }, { n: "01", x: 3.1, y: 79.7 }, { n: "07", x: 14.2, y: 81.5 }, { n: "05", x: 27.1, y: 5.1 }, { n: "05", x: 39.1, y: 53.8 }, { n: "03", x: 68.3, y: 30.6 }, { n: "01", x: 55.4, y: 21.3 }, { n: "05", x: 13.9, y: 66.3 }, { n: "06", x: -1.7, y: 17.6 }, { n: "01", x: 10.4, y: 30.5 }, { n: "02", x: 71.7, y: 55.2 }, { n: "01", x: 28, y: 29.2 }, { n: "02", x: 83.7, y: 54 }, { n: "05", x: 46.4, y: 67.2 }, { n: "02", x: 54.7, y: 72.1 }, { n: "07", x: 44.1, y: 41.2 }, { n: "05", x: -0.3, y: 62.3 }, { n: "05", x: 47, y: 2.7 }, { n: "01", x: 60.1, y: 4.1 }],
        m1: [{ n: "10", x: -1.9, y: 70.2 }, { n: "10", x: 83.9, y: 13.5 }, { n: "01", x: 71.7, y: 69.3 }, { n: "05", x: 23.1, y: 9.9 }, { n: "02", x: -2.3, y: 12.2 }],
        m2: [{ n: "05", x: 64.3, y: 13.1 }, { n: "06", x: 91.4, y: 26 }, { n: "05", x: 2.3, y: 12.8 }, { n: "02", x: -2, y: 83.8 }, { n: "03", x: -1.9, y: 41.7 }, { n: "05", x: 91.6, y: 46.4 }, { n: "05", x: 94.5, y: 7.5 }, { n: "10", x: 54.1, y: 87.2 }, { n: "03", x: 72.1, y: 72.4 }, { n: "08", x: -2.3, y: 23.9 }, { n: "05", x: 11.3, y: 2.6 }],
        m4: [{ n: "07", x: 83, y: 46.5 }, { n: "05", x: -1.9, y: 10.4 }, { n: "10", x: 92.4, y: 82 }, { n: "06", x: -1.5, y: 33.3 }, { n: "05", x: 1.6, y: 64.2 }, { n: "10", x: 74.8, y: 9.8 }, { n: "01", x: 64.1, y: 21.9 }, { n: "10", x: 83, y: 35.2 }, { n: "10", x: 95.1, y: 33.8 }, { n: "08", x: 55.3, y: 32.6 }, { n: "08", x: 94.5, y: 56.8 }],
        m5: [{ n: "02", x: 22.5, y: 10.4 }, { n: "05", x: -0.4, y: 86.5 }, { n: "01", x: 38.3, y: 10.7 }, { n: "01", x: 2.8, y: 10 }, { n: "01", x: -2.2, y: 50.9 }],
        m6: [{ n: "05", x: 46.3, y: 54 }, { n: "01", x: 31.1, y: 57.6 }, { n: "05", x: 93.3, y: 53.4 }, { n: "05", x: 1, y: 54.9 }, { n: "01", x: 59.5, y: 57.3 }, { n: "07", x: 77.8, y: 53.6 }, { n: "05", x: 20.3, y: 60.9 }],
        m7: [{ n: "05", x: -1.8, y: 13 }, { n: "10", x: -0.8, y: 71 }],
        m9: [{ n: "01", x: 3.6, y: 33.6 }, { n: "01", x: 83.4, y: 27.1 }, { n: "10", x: 95.1, y: 72.7 }],
        m10: [{ n: "10", x: 51.3, y: 75.1 }, { n: "03", x: 1.3, y: 71.3 }, { n: "08", x: 5.2, y: 90.7 }, { n: "10", x: 88.5, y: 75.4 }, { n: "03", x: 88.9, y: 90.3 }, { n: "08", x: 88.8, y: 69.2 }, { n: "10", x: 14.3, y: 75.3 }, { n: "06", x: 2.2, y: 69.4 }, { n: "10", x: 35, y: 75 }, { n: "05", x: 89.6, y: 92.2 }, { n: "10", x: 2.5, y: 89.6 }, { n: "03", x: 1.8, y: 73.5 }, { n: "08", x: 91.5, y: 93.2 }, { n: "08", x: 92.5, y: 73.8 }, { n: "08", x: 92.3, y: 70.6 }, { n: "01", x: 2.3, y: 75.4 }, { n: "06", x: 88.9, y: 72.8 }, { n: "10", x: 77.2, y: 75.5 }, { n: "03", x: 1, y: 72.5 }, { n: "01", x: 63.3, y: 75.3 }, { n: "05", x: 92.3, y: 89.6 }],
        m11: [{ n: "02", x: -1.9, y: 7.2 }, { n: "02", x: 19.5, y: 69.8 }, { n: "07", x: 46.6, y: 59.1 }, { n: "05", x: 1.6, y: 48.4 }, { n: "05", x: 70.7, y: 46.2 }, { n: "03", x: 38.6, y: 25.3 }, { n: "07", x: 67.1, y: 8.4 }, { n: "06", x: 90.4, y: 58.9 }, { n: "02", x: 11.7, y: 45.7 }],
        hero: [{ n: "06", x: 63, y: 14.7 }, { n: "03", x: 63.2, y: 27.9 }, { n: "08", x: 74.4, y: 14.5 }, { n: "02", x: 35.8, y: 23.1 }, { n: "07", x: 4.9, y: 26.9 }, { n: "05", x: 91.5, y: 11.5 }, { n: "05", x: 21.1, y: 17.7 }, { n: "10", x: 50.6, y: 27.4 }, { n: "01", x: 85, y: 28.7 }, { n: "05", x: 54.6, y: 4.1 }, { n: "10", x: 1.9, y: 71.9 }, { n: "05", x: 12.8, y: 3.9 }, { n: "05", x: 1.1, y: 4.8 }, { n: "03", x: 38.7, y: 3.2 }, { n: "07", x: 24.7, y: 2.4 }, { n: "10", x: 77.3, y: 58.1 }, { n: "08", x: 23.6, y: 58.4 }, { n: "06", x: 39.1, y: 52.5 }, { n: "01", x: 77.6, y: 3.8 }, { n: "03", x: 89.7, y: 57.4 }],
        m3: [{ n: "05", x: 2.3, y: 51.9 }]
      },
      pageBg: "#cb1720",
      // the mat runs under the hero too, the title in white on it
      heroFg: "#fff", heroDark: true,
      // the title in the hero, line by line
      heroLines: ["The Crumb", "of Patience"],
      // the two biscuits hover over the mat, low in the hero, reaching into the About block
      // crumbs on the mat beside them: pick from "01" to "10" (css/plazma/crumbs),
      // placed left or right of the biscuits (at), only the one on the left on a phone
      heroObject: { src: "assets/img/cp-hero-plazma.webp", alt: "Two Plazma biscuits, one across the other",
        crumbs: [{ n: "01", at: "left" }, { n: "02", at: "right" }] },
      size: "big", shape: "arch", bg: "#FEC5E8", fg: "#013A17",
      text: [
        "When a fire at the Bambi factory brought production to a halt, our task was to find the best possible way to break the news to an entire country. Serbia was about to face something it had never quite imagined. <strong>Life without Plazma.</strong>",
        "For generations, Serbia’s most beloved biscuit has been part of our childhoods, our daily rituals and our collective memory. And as the last packs disappeared from store shelves, we were left with nothing but crumbs.",
        "Fortunately, in a country where ground Plazma is just as loved as the biscuit itself, even the crumbs are an iconic brand asset.",
        "We arranged a handful of them around the unmistakable silhouette of the missing biscuit and gave the brand’s long-standing tagline, “All you need,” a new ending.",
        "<strong>ALL YOU NEED IS A CRUMB OF PATIENCE.</strong>",
        "At a time when the wrong words could easily have sparked panic, we stayed true to the warmth and optimism that had made Plazma a household favourite for generations. We wanted to inspire empathy and solidarity, reminding people just how much we all had in common with a biscuit we were suddenly missing.",
        "When production finally resumed, the very first batches were donated to kindergartens across Serbia. After all, we knew exactly who had the least patience to wait."
      ],
      contribution: ["Creative Idea & Key Message"],
      media: [
        // crumbs over a screen and a half of mat, placed by hand, then the key
        // visual, four big cells of the mat (4 x 120 px) higher than the line was
        { kind: "crumbs", h: "calc(150svh - 480px)", items: [
          { n: "03", x: 9, y: 4 }, { n: "06", x: 71, y: 10 }, { n: "10", x: 40, y: 22 },
          { n: "05", x: 88, y: 37 }, { n: "07", x: 16, y: 45 }, { n: "01", x: 58, y: 55 },
          { n: "08", x: 84, y: 66 }, { n: "04", x: 30, y: 78 }, { n: "09", x: 62, y: 90 },
        ] },
        // "KV" written big, over the KV
        { kind: "line", lines: ["KV"], tcrumbs: [{ n: "05", x: 40, y: 86 }, { n: "01", x: 88, y: 78 }, { n: "10", x: 8, y: 92 }], crumbs: [{ n: "03", x: 12, y: 20 }, { n: "10", x: 66, y: 8 }, { n: "06", x: 84, y: 62 }, { n: "01", x: 26, y: 78 }] },
        { kind: "kv", crumbs: [{ n: "02", x: 8, y: 30 }, { n: "08", x: 88, y: 58 }, { n: "09", x: 74, y: 12 }, { n: "07", x: 12, y: 70 }, { n: "05", x: 90, y: 88 }, { n: "10", x: 22, y: 6 }] },
        // "OOH" written big between the KV and the mockup
        { kind: "line", lines: ["OOH"], tcrumbs: [{ n: "10", x: 26, y: 86 }, { n: "05", x: 92, y: 70 }, { n: "01", x: 58, y: 88 }], crumbs: [{ n: "05", x: 20, y: 40 }, { n: "04", x: 70, y: 70 }, { n: "01", x: 8, y: 10 }, { n: "03", x: 86, y: 18 }, { n: "06", x: 36, y: 82 }] },
        // the citylight cut out of its street
        // inCrumbs: a few crumbs bunched on the mat in the photo's empty
        // citylight hole (% of the citylight section), under the photo
        { kind: "city", inCrumbs: [{ n: "06", x: 16, y: 52 }, { n: "10", x: 19.5, y: 57 }, { n: "01", x: 16.5, y: 61 }, { n: "05", x: 21, y: 50 }, { n: "03", x: 20, y: 60 }, { n: "08", x: 23.5, y: 47 }], crumbs: [{ n: "02", x: 52, y: 6 }, { n: "08", x: 88, y: 12 }, { n: "07", x: 60, y: 46 }, { n: "09", x: 70, y: 92 }, { n: "10", x: 2, y: 96 }] },
        // the rest of the roll, for now
        // the billboard cut out of its golden-hour photo
        // inCrumbs (% of the billboard section): in the photo's red hole, some
        // in the shadow along its top and left edges, and a few round the photo
        // Brankova, between the citylight and the billboard
        { kind: "brankova", crumbs: [{ n: "05", left: "calc(50% + 20vw - 40.625% * .4962 + 40.625% * 0.25)", y: 41.2 }, { n: "10", left: "calc(50% + 20vw - 40.625% * .4962 + 40.625% * 0.55)", y: 37.7 }, { n: "01", left: "calc(50% + 20vw - 40.625% * .4962 + 40.625% * 0.38)", y: 58.8 }, { n: "08", left: "calc(50% + 20vw - 40.625% * .4962 + 40.625% * 0.7)", y: 51.8 }, { n: "03", left: "calc(50% + 20vw - 40.625% * .4962 + 40.625% * 0.3)", y: 76.4 }, { n: "06", left: "calc(50% + 20vw - 40.625% * .4962 + 40.625% * 0.58)", y: 71.1 }, { n: "09", x: 40, y: 92 }, { n: "05", x: 1.5, y: 30 }, { n: "10", x: 4, y: 70 }] },
        { kind: "billboard", inCrumbs: [
          { n: "05", x: 33, y: 20.2 }, { n: "01", x: 50, y: 18.3 }, { n: "10", x: 62, y: 16.9 }, { n: "03", x: 29.4, y: 24 },
          { n: "06", x: 29.8, y: 31 }, { n: "07", x: 39, y: 25.5 }, { n: "04", x: 53, y: 23.5 }, { n: "09", x: 45, y: 31.5 },
          { n: "08", x: 65, y: 24 },
          { n: "02", x: 1.5, y: 9 }, { n: "09", x: 80, y: 1.2 }, { n: "10", x: 94, y: 24 }, { n: "05", x: 2, y: 38 },
          { n: "01", x: 18, y: 51.5 }, { n: "03", x: 70, y: 52.5 },
          // left and right of the billboard cutout (it sits 120 px lower: dy)
          { n: "07", x: 8, y: 58, dy: 120 }, { n: "06", x: 19, y: 66, dy: 120 }, { n: "02", x: 4, y: 75, dy: 120 },
          { n: "09", x: 14, y: 85, dy: 120 }, { n: "05", x: 23, y: 92, dy: 120 },
          { n: "04", x: 78, y: 57, dy: 120 }, { n: "10", x: 90, y: 64, dy: 120 }, { n: "08", x: 80, y: 72, dy: 120 },
          { n: "01", x: 92, y: 82, dy: 120 }, { n: "03", x: 77, y: 90, dy: 120 },
          { n: "10", x: 2, y: 62, dy: 120 }, { n: "01", x: 13, y: 72, dy: 120 }, { n: "08", x: 22, y: 79, dy: 120 }, { n: "03", x: 6, y: 88, dy: 120 },
          { n: "06", x: 86, y: 59, dy: 120 }, { n: "05", x: 76, y: 68, dy: 120 }, { n: "02", x: 85, y: 77, dy: 120 }, { n: "07", x: 84, y: 92, dy: 120 }
        ] },
        // the case film: its title, then the screen
        { kind: "line", lines: ["Case video"], tcrumbs: [{ n: "05", x: 6, y: 88 }, { n: "10", x: 19, y: 80 }, { n: "01", x: 33, y: 92 }, { n: "06", x: 46, y: 84 }, { n: "03", x: 57, y: 74 }, { n: "08", x: 68, y: 70 }, { n: "02", x: 77, y: 90 }, { n: "04", x: 88, y: 96 }, { n: "05", x: 99, y: 62 }] },
        { kind: "tv", crumbs: [{ n: "05", x: 2, y: 10 }, { n: "10", x: 4, y: 40 }, { n: "01", x: 1, y: 70 }, { n: "08", x: 5, y: 92 }, { n: "03", x: 84, y: 6 }, { n: "07", x: 83, y: 34 }, { n: "09", x: 80, y: 62 }, { n: "04", x: 82, y: 86 }, { n: "06", x: 30, y: 99 }, { n: "02", x: 66, y: 100 }], src: "https://bunny.potres.si/12101/8/entry/14540/14540_2___mccann-belgrade-plazma-crumb-of-patiencevideo-case-jDh1JrcF.mp4" },
        { kind: "line", lines: ["Gallery"] },
        // the gallery: the diner scenes, slice, birthday, shakes (css/plazma/diner)
        { kind: "diner",
          // crumbs: on the mat round the scenes (% of the whole block), and in each
          // scene in its holes and on its paper (% of that scene)
          crumbs: [{ n: "03", x: 2, y: 3 }, { n: "05", x: 92, y: 5 }, { n: "10", x: 3, y: 16 }, { n: "05", x: 93, y: 18 }, { n: "07", x: 8, y: 25 }, { n: "08", x: 30, y: 27 }, { n: "01", x: 64, y: 28 }, { n: "10", x: 88, y: 30 }, { n: "06", x: 2, y: 82 }, { n: "05", x: 92, y: 84 }, { n: "02", x: 3, y: 93 }, { n: "10", x: 92, y: 96 }],
          slice: [{ n: "05", x: 17.5, y: 40 }, { n: "10", x: 21, y: 44 }, { n: "06", x: 58, y: 10 }, { n: "07", x: 86, y: 28 }, { n: "03", x: 88, y: 66 }, { n: "01", x: 56, y: 76 }, { n: "09", x: 74, y: 90 }],
          // in the hole (on the top photo's height) and on the paper (a screen tall)
          birthday: [{ n: "05", x: 27, top: "calc(100cqw * 941 / 1672 * 0.34)" }, { n: "10", x: 55, top: "calc(100cqw * 941 / 1672 * 0.58)" }, { n: "08", x: 66, top: "calc(100cqw * 941 / 1672 * 0.36)" }, { n: "03", x: 39, top: "calc(100cqw * 941 / 1672 * 0.6)" }, { n: "02", x: 6, top: "calc(100cqw * 941 / 1672 + max(100svh, 100cqw * 941 / 1672) * 0.12)" }, { n: "06", x: 82, top: "calc(100cqw * 941 / 1672 + max(100svh, 100cqw * 941 / 1672) * 0.14)" }, { n: "09", x: 12, top: "calc(100cqw * 941 / 1672 + max(100svh, 100cqw * 941 / 1672) * 0.76)" }, { n: "07", x: 74, top: "calc(100cqw * 941 / 1672 + max(100svh, 100cqw * 941 / 1672) * 0.82)" }, { n: "04", x: 44, top: "calc(100cqw * 941 / 1672 + max(100svh, 100cqw * 941 / 1672) * 0.9)" }, { n: "05", x: 92, top: "calc(100cqw * 941 / 1672 + max(100svh, 100cqw * 941 / 1672) * 0.52)" }],
          shakes: [{ n: "10", x: 6, y: 8 }, { n: "05", x: 38, y: 12 }, { n: "01", x: 4, y: 66 }, { n: "03", x: 42, y: 50 }, { n: "06", x: 26, y: 90 }, { n: "05", x: 69, y: 42 }, { n: "10", x: 82, y: 56 }, { n: "08", x: 85, y: 72 }] },
        { kind: "space", h: "60svh", crumbs: [{ n: "10", x: 46, y: 4 }, { n: "02", x: 24, y: 30 }, { n: "09", x: 80, y: 34 }, { n: "05", x: 62, y: 80 }, { n: "07", x: 40, y: 90 }, { n: "01", x: 88, y: 92 }, { n: "04", x: 14, y: 12 }, { n: "06", x: 58, y: 24 }, { n: "01", x: 84, y: 8 }, { n: "03", x: 34, y: 52 }, { n: "08", x: 76, y: 60 }, { n: "05", x: 8, y: 78 }] }
      ]
    },
    {
      slug: "5ica-postpaid", client: "mts", title: "5ica Postpaid", local: "5ica",
      size: "mid", shape: "rect", bg: "#0111ED", fg: "#FEEE12",
      text: [], contribution: [], media: []
    },
    {
      slug: "swear-on-the-law", client: "AŽC", title: "Swear on the Law", local: "Zakuni se u zakon",
      size: "mid", shape: "circle", bg: "#D20001", fg: "#2DFFFE",
      text: [], contribution: ["Creative Idea & Key Message", "Statements Craft"], media: []
    },
    {
      slug: "so-good-so-maxi", client: "MAXI", title: "SO GOOD. SO MAXI.", local: "Tako dobro. Tako MAXI.",
      size: "big", shape: "archDown", bg: "#D1FF00", fg: "#2E00FF",
      text: [], contribution: [], media: []
    },
    {
      slug: "skrati-pricu", client: "poslovi.infostud", title: "Cut the Talk", local: "Skrati priču", localAbove: true, labelLocal: true,
      cover: "assets/img/sp-cover.jpg",
      size: "mid", shape: "rect", bg: "#0A0A0A", fg: "#D1FF00",
      video: { label: "VIDEO", embed: "https://www.youtube.com/embed/52K5DzW8d0U?rel=0" },
      hero: "assets/img/sp-hero.jpg",
      text: [
        "<strong>“How’s work?”</strong> For many of us, that’s a sore spot – one of those questions that can set off an avalanche of frustration and the stress we try to keep bottled up. And for every reason to be unhappy at work, there’s a reason to doubt we’ll ever find something better.",
        "Together with our long-time partner poslovi.infostud, we set out to inspire people to find the job that’s right for them. The goal: more visits to poslovi.infostud.com, and a position as the first and the right place for job ads – for job seekers and employers alike. Our strategy was simple: the time we waste complaining about our jobs is more than enough to find a new one. So we showed up exactly where those conversations naturally happen.",
        "Looking for a creative way in, we found the people we confide in about everything, work included: our hairdressers. The campaign was built on four stories inspired by real frustrations people in Serbia shared in the hairdresser’s chair. Lines we’ve all heard, or said, a hundred times, wrapped in a bold, striking art direction – in the films and on social media alike. The four characters and their workplace woes became heroes everyone could recognize themselves in. They also visited other places where people vent about work: taxis, restaurants and cafés, through different forms of branding.",
        "The message: go ahead, complain to your hairdresser about your boss, your colleagues or your workload – or use that time to find a new, better job on poslovi.infostud.com."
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
        // one screen in two, a teaser for the film: the characters looping on the
        // campaign's orange VS. the hairdresser's chair, framed like the posts
        { kind: "quad", halves: true, vs: "VS", items: [
          { video: "assets/img/sp-heroes.mp4", bg: "#F27025", alt: "The four characters in a loop: Koleginica, Lepa, Putnik, Baksuz" },
          { src: "assets/img/sp-chair.jpg", bg: "#0A0A0A", photo: true, alt: "The hairdresser's chair" }
        ] },
        { kind: "video" },
        // one screen in four: the device on the campaign's orange and a still
        // from the film; two visuals (without the call to action) on black
        // and a pattern of heads; each picture bordered like the posts are, the
        // block joined to the frizer
        { kind: "quad", framed: true, join: true, items: [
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
        // visuals on black, and a poster in the street; bordered like the first
        { kind: "quad", framed: true, items: [
          { src: "assets/img/sp-still-konj.jpg", alt: "A still from the film, the horse: Žena konj, radim ko konj, vučem ko konj!" },
          { src: "assets/img/sp-street-petao.jpg", alt: "The rooster poster pasted on a window covered in graffiti" },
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
      cover: "assets/img/dl-cover.jpg", coverVideo: "assets/img/dl-cover.mp4",
      // the owl on its tile always sleeps (she is awake only on the project page)
      // the page as black as the owl
      pageBg: "#000",
      size: "mid", shape: "rect", bg: "#D20001", fg: "#F4F2EE",
      hero: "assets/img/dl-hero.jpg",
      // the hero is a looping film (the owl blinking); hero is its still
      heroVideo: "assets/img/dl-hero.mp4",
      // the tip of the beak (on the film's 2048 x 1152 grid) in the middle,
      // "Guarana" just under it
      heroAnchor: { x: 1013.5, y: 1001, w: 2048, h: 1152, gap: 40 },
      text: [
        "The most popular energy drink in Serbia, Guarana, traditionally launches a Limited Edition flavor every year. For the needs of the pitch presentation, our task was to develop a creative idea behind the flavor for the upcoming year.",
        "As Gen Z was the core TG, we found the solulu in delulu – the coping mechanism, a way the Gen Zers boost their self-confidence, and fulfill desires, dreams and passions, regardless of what others think about it. Carpe Diem of the new generation.",
        "The flavor was named <strong>Delulubenica</strong> /meaning delusional watermelon in Serbian/, although the flavor was meant to be nothing like a watermelon.",
        "Unfortunately, the proposal was rejected."
      ],
      contribution: ["Creative Idea, Key Message & LE Brand Name"],
      // sky = a sky-blue stretch we go down through: the segments one under
      // another, a plane between the first two, and the ground (ground: true)
      // at the foot; clouds drift across it (see main.js: sky)
      media: [
        { kind: "sky", bg: "#80D1FF", shade: true, plane: { src: "assets/img/dl-avion.webp", ratio: 1545 / 287, alt: "A little plane pulling a banner: Hvala mili" },
        clouds: ["assets/img/dl-oblak-01.svg", "assets/img/dl-oblak-02.svg", "assets/img/dl-oblak-03.svg"], items: [
          { src: "assets/img/dl-osoba.webp", ratio: "1594/919", alt: "The person that made this is DELULU & thinks this is very nice." },
          { src: "assets/img/dl-definicija.webp", ratio: "1672/941", alt: "Delulu (dih-LOO-loo), adjective, slang. Short for delusional. Believing something is true just because you want it to be. “He liked my story, so obviously we’re getting married. I’m so delulu.”" },
          { src: "assets/img/dl-manifesto.webp", ratio: "964/533", alt: "Manifesto. Ako misliš da kidaš – kidaš. Ako misliš da je realno – jeste. Ako misliš da uvek ima šanse – veruj. Ako si ti ubeđen, ko može da kaže drugačije? Being delulu je skroz okej, dokle god radiš ono što istinski voliš i želiš!" },
          // what Delulubenica is made of, four tiles two by two: watermelon + delulu + a hug + the owl
          { tiles: [
            { src: "assets/img/dl-lubenica.webp", alt: "Watermelon flesh, a row of black seeds" },
            { src: "assets/img/dl-solulu.webp", alt: "Delulu is the solulu, on pastel swirls" },
            { src: "assets/img/dl-zagrljaj.webp", alt: "A big yellow dog hugging a boy" },
            { video: "assets/img/dl-hero.mp4", poster: "assets/img/dl-hero.jpg", alt: "The owl's eyes" } ] },
          // and down to the ground
          { src: "assets/img/dl-zemlja.webp", ratio: "1672/940", ground: true, alt: "Samo uvereno! Novi ukus: Guarana No Sleep Delulubenica, a can on a green hill under a rainbow" } ] },
        // grass = the grass of the ground, with
        // see-through places for the work to come (ph: wide, halves, quad,
        // phones); a film at the foot (flip: upside down)
        { kind: "grass", bg: "#A5E35E", tile: "assets/img/dl-trava.png", tileScale: 600 / 1672,
          items: [
            // the transparent OOH among the towers
            { ph: "wide", src: "assets/img/dl-ooh-providni.webp", alt: "Samo uvereno! Novi ukus. A see-through billboard among the towers: the can in front of a rainbow, clouds along the bottom" },
            // two halves of the same width: the city light, and one to come
            { ph: "halves", items: [
              { src: "assets/img/dl-citylight.webp", alt: "Samo uvereno! Novi ukus. A city light poster by a wall in the sun" },
              { src: "assets/img/dl-stikeri-zid.webp", alt: "A wall of Delulu stickers, layered" } ] },
            { ph: "wide", src: "assets/img/dl-bilbord-2.webp", alt: "Samo uvereno! Novi ukus. A billboard over the street, the can on a green hill" },
            // POSM: one long strip, the shelf on two thirds of it, and the
            // wobbler on the last third, rising out of the strip
            { posm: { shelf: "assets/img/dl-posm-polica.webp", wobbler: "assets/img/dl-wobbler.webp", bg: "#47BAEE",
              alt: "Samo se uveri! Novi ukus. Shelf wobblers by a row of cans in a shop", wobblerAlt: "Keep it delulu! A cloud-shaped wobbler with the can" } },
            // the YouTube preroll serial: the three of them on a screen of
            // their own, talking (x: where a bubble stands, % across them)
            { cut: "assets/img/dl-likovi.webp", ratio: "1074/510", w: "min(72%, calc(52svh * 1074 / 510))", alt: "The characters of the YouTube preroll serial: a fruit, a slice of watermelon and the owl can",
              talk: [
                { x: 17.5, text: "Najgore je kad nam kažu da smo voće, a opšte je poznato da smo mi, lubenice, povrće!" },
                { x: 53.4, text: "Ali, ti nisi lubenica?" },
                { x: 87.3, text: "Sestro, valjda ona zna šta je..." } ] },
            { ph: "wide", src: "assets/img/dl-kiosk.webp", ratio: "3/2", alt: "A kiosk in a park pasted over with posters: the owl on watermelon red, and Samo uvereno! with the can" },
            // stickers, three in a row, with air round them
            { stickers: [
              { src: "assets/img/dl-stiker-glava.webp", alt: "Sticker: Delulu u glavu!" },
              { src: "assets/img/dl-stiker-certified.webp", alt: "Sticker: Certified delulu" },
              { src: "assets/img/dl-stiker-policija.webp", alt: "Sticker: Call delulu police" } ] },
            { ph: "wide", src: "assets/img/dl-story.webp", ratio: "1517/1037", tall: true, alt: "An Instagram story on a phone: Ništa od budžeta? Biće oktobar 6. Samo uvereno!" },
            { cut: "assets/img/dl-objave.webp", ratio: "1/1", w: "min(80%, 88svh)", alt: "Two Instagram posts: Seenovala me? Možda spava 3 dana. To je samo lajk? Udaću se za njega. Samo uvereno!" },
            // tall, as wide as the billboards: a long way down
            { ph: "wide", src: "assets/img/dl-skejt-delulu.webp", ratio: "1086/1448", tall: true, alt: "Delulu. Samo uvereno! A skater at a skate park holding out the can, the owl sticker over his face, stickers on his board" },
            // the last two stuck on the grass like stickers: turned, off centre
            { cut: "assets/img/dl-stiker-duga.webp", apart: true, stuck: { x: "-16", rot: -7 }, ratio: "437/280", w: "min(56%, calc(48svh * 437 / 280))", alt: "Sticker: a rainbow over two clouds" },
            { cut: "assets/img/dl-stiker-sova.webp", apart: true, stuck: { x: "14", rot: 8 }, ratio: "322/388", w: "min(32%, calc(52svh * 322 / 388))", alt: "Sticker: the owl in a slice of watermelon" } ],
          video: { src: "assets/img/dl-hero.mp4", flip: true, alt: "Guarana — the owl, upside down" } }
      ]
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
    { year: "2026", show: "Effie Europe", category: "Crisis Response / Critical Pivot", result: "Bronze", project: "the-crumb-of-patience", credit: "Plazma / Mrvica strpljenja" },
    { year: "2026", show: "Effie", category: "Non-Profit", result: "Bronze", project: "till-death-do-us-part", credit: "AŽC / Dok nas smrt ne rastavi" },
    { year: "2026", show: "Golden Drum", category: "Creative Effectiveness: Non-Profit", result: "Bronze", project: "till-death-do-us-part", credit: "AŽC / Dok nas smrt ne rastavi" },
    { year: "2026", show: "UEPS", category: "Dragan Sakan", result: "New Idea", project: "till-death-do-us-part", credit: "AŽC / Dok nas smrt ne rastavi" },
    { year: "2026", show: "Kampanje sa svrhom", category: "Best of festival", result: "Golden Grand Prix", project: "till-death-do-us-part", credit: "AŽC / Dok nas smrt ne rastavi" },
    { year: "2026", show: "Kampanje sa svrhom", category: "Gender", result: "Grand Prix", project: "till-death-do-us-part", credit: "AŽC / Dok nas smrt ne rastavi" },
    { year: "2026", show: "Balcannes", category: "Miscellaneous", result: "Gold", project: "till-death-do-us-part", credit: "AŽC / Dok nas smrt ne rastavi" },
    { year: "2026", show: "UEPS", category: "Creative Efficiency", result: "Gold", project: "till-death-do-us-part", credit: "AŽC / Dok nas smrt ne rastavi" },
    { year: "2026", show: "UEPS", category: "Best Strategic Use of Media Mix", result: "Gold", project: "till-death-do-us-part", credit: "AŽC / Dok nas smrt ne rastavi" },
    { year: "2026", show: "UEPS", category: "Brand PR", result: "Gold", project: "till-death-do-us-part", credit: "AŽC / Dok nas smrt ne rastavi" },
    { year: "2026", show: "UEPS", category: "BTL: Event", result: "Gold", project: "till-death-do-us-part", credit: "AŽC / Dok nas smrt ne rastavi" },
    { year: "2026", show: "UEPS", category: "BTL: Activities in Non-Standard Locations", result: "Gold", project: "till-death-do-us-part", credit: "AŽC / Dok nas smrt ne rastavi" },
    { year: "2026", show: "UEPS", category: "CSR: Non-Profit Sector", result: "Gold", project: "till-death-do-us-part", credit: "AŽC / Dok nas smrt ne rastavi" },
    { year: "2026", show: "UEPS", category: "E-commerce", result: "Gold", project: "", credit: "Shoppster / Tražiš. Nađeš" },
    { year: "2026", show: "UEPS", category: "Integrated Campaign: Retail, Trade & Services", result: "Bronze", project: "", credit: "Shoppster / Tražiš. Nađeš" },
    { year: "2026", show: "UEPS", category: "Creative Efficiency", result: "Bronze", project: "", credit: "Shoppster / Tražiš. Nađeš" },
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
