/* ==========================================================================
   YSB TEAM PROTOTYPE DISPLAY — the only file you need to edit
   --------------------------------------------------------------------------
   For each page:
     assigned  : team member's name, e.g. "AZ"  (leave "" if nobody yet)
     prototype : path to their prototype, e.g. "prototypes/page-20/index.html"
                 (relative to the site root). Leave "" until it's delivered —
                 the print page shows instead.
                 Several versions of one page? Use a list:
                 [ { name: "Ball", src: "prototypes/x/ball.html" }, { name: "Track", src: "..." } ]
     link      : optional. A prototype hosted somewhere else (e.g. a Claude
                 artifact link) that hasn't been copied into this site yet.
                 The page shows an "Open prototype" button instead.
                 Once the files are in prototypes/, set prototype and remove link.
     note      : notes about what's been made, overlaps with other pages, where it
                 came from. Shown in the notes box on the page and on the home card.
     compareWith: optional list of other page ids whose print text also counts
                 as "not new" for the New text highlighter (e.g. the other half of a spread).
     Versions in a list can be in this site (src) or hosted elsewhere (link),
     and can carry their own "by" name.
   Page order below = print order. Don't change the ids (they match the files).
   ========================================================================== */

/* The three Good News versions are shared by the page 52–53 spread */
var GOOD_NEWS = [
  { name: "Ball",  src: "prototypes/good-news/ball.html" },
  { name: "Track", src: "prototypes/good-news/track.html" },
  { name: "Pool",  src: "prototypes/good-news/pool.html" }
];

window.YSB_PAGES = [
  { id: "front-cover", label: "Front Cover", title: "Youth Sports New Testament", assigned: "Si", prototype: "prototypes/front-cover/index.html", note: "Animated title cover: “youth SPORTS BIBLE” lettering with a ball flying through a burst of colour. From the GST demo site (ysb-demo.netlify.app). Note it says “Bible” where print says “New Testament”." },

  { id: "01", label: "Page 1",  title: "This book belongs to…",                      assigned: "", prototype: "", note: "" },
  { id: "02", label: "Page 2",  title: "Hey! Welcome",                               assigned: "", prototype: "", note: "" },
  { id: "03", label: "Page 3",  title: "Is God even interested in sports?",          assigned: "", prototype: "", note: "" },
  { id: "04", label: "Page 4",  title: "What's inside",                              assigned: "", prototype: "", note: "" },
  { id: "05", label: "Page 5",  title: "What is the Bible?",                         assigned: "", prototype: "", note: "" },
  { id: "06", label: "Page 6",  title: "Why was Jesus so important?",                assigned: "", prototype: "", note: "" },
  { id: "07", label: "Page 7",  title: "Why read this book?",                        assigned: "Dave", prototype: "", note: "Dave is working on this page." },
  { id: "08", label: "Page 8",  title: "The Bible … worth reading",                  assigned: "", prototype: "", note: "" },
  { id: "09", label: "Page 9",  title: "Jesus is ultimately putting everything right", assigned: "", prototype: "", note: "" },
  { id: "10", label: "Page 10", title: "Does the New Testament say anything about sports?", assigned: "Si", prototype: "prototypes/page-10/index.html", note: "“Does the New Testament say anything about … SPORTS?”, a scroll-through version of page 10 with video and photo cut-outs. From the October experiments (ysb-experiments.netlify.app)." },
  { id: "11", label: "Page 11", title: "Real, and a bit extra",                      assigned: "", prototype: "", note: "" },
  { id: "12", label: "Page 12", title: "Read with a friend",                         assigned: "", prototype: "", note: "" },
  { id: "13", label: "Page 13", title: "How to study this book",                     assigned: "", prototype: "", note: "" },
  { id: "14", label: "Page 14", title: "After reading the passage",                  assigned: "", prototype: "", note: "" },
  { id: "15", label: "Page 15", title: "When you read the Bible with a friend …",    assigned: "", prototype: "", note: "" },
  { id: "16", label: "Page 16", title: "Keep the conversation going",                assigned: "", prototype: "", note: "" },
  { id: "17", label: "Page 17", title: "The Favourite Verse",                        assigned: "", prototype: "", note: "" },
  { id: "18", label: "Page 18", title: "Things to Look Up",                          assigned: "Caitie & Annabelle", prototype: [ { name: "Study Nook", by: "Annabelle", link: "https://claude.ai/artifact/Kr1PgVFtYin7obkuRmrwMy#locker" } ], note: "Annabelle’s “Things to Look Up – Study Nook”: the page as a corkboard in a study. Team feedback: fun and “clicky”, and easy to read without being overwhelming. Hosted on Claude, so it opens in a new tab. Caitie & Annabelle are also working on Samara (page 24)." },
  { id: "19", label: "Page 19", title: "Young Athletes Following Jesus",             assigned: "", prototype: "", note: "" },
  { id: "20", label: "Page 20", title: "Baba — Blind Soccer",                        assigned: "Si", prototype: "prototypes/page-20-baba/index.html", note: "Baba’s story on layered torn paper: touch the paper to interact, then “Read on”. From the October experiments (ysb-experiments.netlify.app)." },
  { id: "21", label: "Page 21", title: "Alo — Soccer",                               assigned: "", prototype: "", note: "" },
  { id: "22", label: "Page 22", title: "Yazi — Athletics",                           assigned: "", prototype: "", note: "" },
  { id: "23", label: "Page 23", title: "Jessica — Cricket",                          assigned: "Si", prototype: "prototypes/page-23-jessica/index.html", note: "Jessica’s story, page by page, on a patterned rug background, with a “Next” button. From the GST demo site (ysb-demo.netlify.app)." },
  { id: "24", label: "Page 24", title: "Samara — Swimming",                          assigned: "Caitie & Annabelle", prototype: "", note: "Caitie & Annabelle are working on this page (and Things to Look Up, page 18)." },
  { id: "25", label: "Page 25", title: "Sean — Frisbee",                             assigned: "Si", prototype: "prototypes/page-25-sean/index.html", note: "Sean’s frisbee story: tap anywhere to read on, or switch to the whole page. From the October experiments (ysb-experiments.netlify.app)." },
  { id: "26", label: "Page 26", title: "Ernest — Soccer",                            assigned: "", prototype: "", note: "" },
  { id: "27", label: "Page 27", title: "Natsumi — Basketball",                       assigned: "", prototype: "", note: "" },
  { id: "28", label: "Page 28", title: "Tai — Futsal",                               assigned: "", prototype: "", note: "" },
  { id: "29", label: "Page 29", title: "Benjii — Gamer",                             assigned: "Roy & Alec", prototype: "", link: "https://claude.ai/artifact/DX2DbmE5sf6VauEVeA9iqm", note: "Roy and Alec’s Benjii (gamer) page. Hosted on Claude; the files haven’t been copied into this site yet." },
  { id: "30", label: "Page 30", title: "Volodis — Modern Dance",                     assigned: "Libby", prototype: "", note: "Libby has chosen Volodis. Her idea: add a quick “dance with me” dance number to the page, set in a 3D hall with a stage; she’s brainstorming it with Jane and Holly. First attempt is stage 1 of 3. Her share link isn’t opening for others yet, so it will be added once it’s shared publicly." },
  { id: "31", label: "Page 31", title: "Selin — Powerlifting",                       assigned: "Holly", prototype: [ { name: "Lift with joy", by: "Holly", link: "https://claude.ai/artifact/DsXjCKizY6BfW2N9xY8tER?sk=-xCkRyEtEhc-tnz27KELxg" } ], note: "Holly’s “Selin – lift with joy”: a game that also carries the point of Selin’s testimony, how much the Bible means to her and encouraging others, with a chalk moment and the different lifts explained. Team feedback: the second lift took a while to work out; on the last screen the list of encouragements covers the figure, so spread the words along the bottom. Holly has another small tester for Selin on the way. Hosted on Claude, so it opens in a new tab." },
  { id: "32", label: "Page 32", title: "Nurbas — Table Tennis",                      assigned: "Jane", prototype: [ { name: "Outdoor table", by: "Jane", link: "https://claude.ai/artifact/9yd7zetfJCRqrzCJuhfhCj" }, { name: "Arena", by: "Jane", link: "https://claude.ai/artifact/5zfhD9uQw9hseo8UMLb8wc" } ], note: "Jane is trying two settings for Nurbas’ testimony: an outdoor table (familiar, relatable) and an arena (elite, aspirational). The team preferred the outdoor version, so it’s now Jane’s main one and is being polished: better sound effects, fixed title flicker and bat-and-ball contact, and more random rallies before each new piece of text. Work in progress. Hosted on Claude, so both open in a new tab." },
  { id: "33", label: "Page 33", title: "Helena — Floorball",                         assigned: "", prototype: "", note: "" },
  { id: "34", label: "Page 34", title: "Teamwork, Unity, and Friendship (spread, left)",  assigned: "", prototype: "", note: "" },
  { id: "35", label: "Page 35", title: "Teamwork, Unity, and Friendship (spread, right)", assigned: "", prototype: "", note: "" },
  { id: "36", label: "Page 36", title: "Louie — Soccer",                             assigned: "Pen", prototype: "https://louiefromthebench.netlify.app/", note: "Pen’s Louie page. It lives on its own site (louiefromthebench.netlify.app) and is shown here in the frame. If it doesn’t load in the frame, use the open-in-new-tab button at the top right. The New text highlighter can’t check pages on another site." },
  { id: "37", label: "Page 37", title: "Mayalen — Touch Rugby",                      assigned: "", prototype: "", note: "" },
  { id: "38", label: "Page 38", title: "Omar — Soccer",                              assigned: "", prototype: "", note: "" },
  { id: "39", label: "Page 39", title: "Carrin — Modern Pentathlon",                 assigned: "", prototype: "", note: "" },
  { id: "40", label: "Page 40", title: "Darius — Soccer",                            assigned: "", prototype: "", note: "" },
  { id: "41", label: "Page 41", title: "Tian-Le — Badminton",                        assigned: "", prototype: "", note: "" },
  { id: "42", label: "Page 42", title: "Juliette — Basketball",                      assigned: "", prototype: "", note: "" },
  { id: "43", label: "Page 43", title: "Nurbu — Soccer",                             assigned: "Pen", prototype: "", note: "Pen is working on this page." },
  { id: "44", label: "Page 44", title: "Identity in Christ (spread, left)",          assigned: "", prototype: "", note: "" },
  { id: "45", label: "Page 45", title: "…not in performance (spread, right)",        assigned: "", prototype: "", note: "" },
  { id: "46", label: "Page 46", title: "Ehab — Soccer",                              assigned: "", prototype: "", note: "" },
  { id: "47", label: "Page 47", title: "Enzo — Cricket",                             assigned: "", prototype: "", note: "" },
  { id: "48", label: "Page 48", title: "Sofija — Snowboarding",                      assigned: "Si", prototype: "prototypes/page-48-sofija/index.html", note: "Sofija’s snowboarding story in a 3D snow scene (uses three.js, so it needs internet). From the GST demo site (ysb-demo.netlify.app)." },
  { id: "49", label: "Page 49", title: "José — Soccer",                              assigned: "", prototype: "", note: "" },
  { id: "50", label: "Page 50", title: "Aaliya — Volleyball",                        assigned: "", prototype: "", note: "" },
  { id: "51", label: "Page 51", title: "Next Steps",                                 assigned: "Roy", prototype: "", link: "https://claude.ai/artifact/YK2eFvCTjusKfmKzYAvjGW", note: "Roy’s interactive Next Steps: six step cards from print page 51, each opening a panel (prayer coach, “who could you ask” message builder, find a church, invite a teammate, “where are you today?” slider). Overlap: step 2 opens his own version of Prayer (page 54) and step 6 leads to Paul’s story (page 55), so Roy’s prototype also covers 54–55. Alec has a separate version of those two pages." },
  { id: "52", label: "Page 52", title: "What is the Good News of Jesus? (spread, left)",  assigned: "Si", prototype: GOOD_NEWS, compareWith: ["53"], note: "Three alternate versions of the “What is the Good News of Jesus?” spread, all by Si. Ball: the six gospel points wrapped onto a 3D basketball you turn and tap. Track: run a 200 m race; each collage rises off the track as you reach it. Pool: the same idea, swum. Each one covers the whole spread, so the same three versions appear on pages 52 and 53. All use 3D (three.js), so the “New text” highlighter can’t read their words." },
  { id: "53", label: "Page 53", title: "What is the Good News of Jesus? (spread, right)", assigned: "Si", prototype: GOOD_NEWS, compareWith: ["52"], note: "Three alternate versions of the “What is the Good News of Jesus?” spread, all by Si. Ball: the six gospel points wrapped onto a 3D basketball you turn and tap. Track: run a 200 m race; each collage rises off the track as you reach it. Pool: the same idea, swum. Each one covers the whole spread, so the same three versions appear on pages 52 and 53. All use 3D (three.js), so the “New text” highlighter can’t read their words." },
  { id: "54", label: "Page 54", title: "Prayer",                                     assigned: "Alec & Roy", prototype: [ { name: "Alec", by: "Alec", link: "https://claude.ai/artifact/GK8dYcoto7VHKSVQ8MVW4f" }, { name: "Roy (in Next Steps)", by: "Roy", link: "https://claude.ai/artifact/YK2eFvCTjusKfmKzYAvjGW" } ], compareWith: ["55"], note: "Two alternate versions. Alec’s Prayer & Response covers pages 54 and 55. Roy built the same two pages inside his Next Steps prototype (page 51): open it, tap step 2 “Talk to God”, then “Prayer (page 54)”. Step 6 leads on to Paul’s story (page 55). Use the switcher at the top to see each one." },
  { id: "55", label: "Page 55", title: "Today I will put my trust in Jesus Christ",  assigned: "Alec & Roy", prototype: [ { name: "Alec", by: "Alec", link: "https://claude.ai/artifact/GK8dYcoto7VHKSVQ8MVW4f" }, { name: "Roy (in Next Steps)", by: "Roy", link: "https://claude.ai/artifact/YK2eFvCTjusKfmKzYAvjGW" } ], compareWith: ["54"], note: "Two alternate versions. Alec’s Prayer & Response covers pages 54 and 55. Roy built the same two pages inside his Next Steps prototype (page 51): open it, tap step 2 “Talk to God”, then “Prayer (page 54)”. Step 6 leads on to Paul’s story (page 55). Use the switcher at the top to see each one." },
  { id: "56", label: "Page 56", title: "I put my trust in Jesus",                    assigned: "", prototype: "", note: "" },

  { id: "back-cover", label: "Back Cover", title: "Welcome, sports fans", assigned: "", prototype: "", note: "" }
];

/* ==========================================================================
   OTHER PROTOTYPES — ideas that aren't tied to one print page.
   Not counted in the 56 pages. Shown under the pages on the home page.
   Same fields: prototype (path in this site, or a full URL) or link (opens
   in a new tab), plus group ("team", "files", "demo" or "experiments"),
   cat (a small label), note and thumb (an image path).
   Documents (group "files") use read (a file to open in the browser) and
   download (the file to save), with downloadLabel for the button.
   Team ideas go here. The Demo and Experiments ones are in assets/library.js.
   ========================================================================== */
window.YSB_OTHER = [
  { id: "locker-room", group: "team", cat: "Team idea", title: "Locker Room idea", assigned: "Annabelle", prototype: "", link: "https://claude.ai/artifact/6TvfyDjvoUSW1y8d9ruWxw", note: "Annabelle’s locker room concept. Hosted on Claude; the files haven’t been copied into this site yet." },
  {"id": "leader-journey", "group": "team", "cat": "Team idea · teen leadership", "title": "Your Leader Journey", "assigned": "Roy", "emoji": "🧭", "prototype": "", "link": "https://claude.ai/artifact/Q6SMNtUy8krKKG2S34Hwfi", "note": "A step-by-step guide for teens growing as leaders, with small challenges in five phases from Look to Champion. An idea from the Go Play meetings in Orlando, to help young people own their leadership journey. Roy would like thoughts, especially from Holly. Hosted on Claude, so it opens in a new tab."},
  {"id": "gods-will-for-me", "group": "team", "cat": "Team idea · discernment", "title": "How to Know God’s Will for Me?", "assigned": "Roy", "emoji": "🕊️", "prototype": "", "link": "https://claude.ai/artifact/4HxottBrp4bTb4UmLUUmS2", "note": "Built from Jonathan Lawson’s source document, written to help young people discern God’s direction for their life. Roy suggests it could join the other tools in the YSB. See also Roy’s Find Your Sweet Spot app and Jonathan’s Leader Reflection Guide under Files & documents. Hosted on Claude, so it opens in a new tab."},
  {"id": "sweet-spot", "group": "files", "assigned": "Roy", "cat": "Interactive guide · HTML", "title": "Find Your Sweet Spot: Discerning God’s Will", "prototype": "files/find-your-sweet-spot.html", "download": "files/find-your-sweet-spot.html", "downloadLabel": "Download .html", "thumb": "others/thumbs/doc-find-your-sweet-spot.jpg", "note": "Roy’s interactive phone version of Jonathan’s Leader Reflection Guide. Five sections: Start; Foundations (God’s sovereign, moral and personal will); a tap-to-explore Sweet Spot diagram (what God values, what the world needs, how I’m made) where you add your own words; Five habits for hearing God, with a progress bar; and My journal, which gathers everything you’ve written so you can copy it to a mentor. Notes are saved on the device only."},
  {"id": "leader-reflection-guide", "group": "files", "assigned": "Jonathan", "cat": "Word document · 2 pages", "title": "A Leader Reflection Guide: Discerning God’s Will in your life", "read": "files/leader-reflection-guide-discerning-gods-will.pdf", "download": "files/leader-reflection-guide-discerning-gods-will.docx", "downloadLabel": "Download .docx", "thumb": "others/thumbs/doc-leader-reflection-guide-discerning-gods-will.jpg", "note": "A short guide for leaders. It sets out three kinds of God’s will in the Bible (sovereign, moral and personal), then five practices for discerning a calling: consecration, recognising God’s kingdom direction, reflection, serving while you discern, and pursuing God with others. Its key line: calling is where joy-filled service meets a true and challenging need. Roy’s Sweet Spot app is built from it."},
  {"id": "arcs-of-discovery", "group": "files", "assigned": "Dave", "cat": "Word document · 32 pages · for discussion", "title": "Youth Sports New Testament: arcs of discovery", "read": "files/youth-sports-nt-arcs-of-discovery.pdf", "download": "files/youth-sports-nt-arcs-of-discovery.docx", "downloadLabel": "Download .docx", "thumb": "others/thumbs/doc-youth-sports-nt-arcs-of-discovery.jpg", "note": "A discussion paper (2 Dec 2026) on reading the 56-page front section in different paths that suit Gen Alpha. It breaks the booklet into 50 blocks (introduction, reading help, 29 story blocks, next steps) and sets out 13 arcs, such as Audience of One, Rage quit, The bench and Game-day nerves. Each runs from a question, through a reading step and two to four athletes’ stories, to a next step. It also covers further arcs, CEV links, material still needed, ideas for Gen Alpha and questions for the team."},
  {"id": "motion-graphics-links", "group": "files", "assigned": "Jared", "kind": "Links", "cat": "Links · motion graphics", "title": "Motion graphics and animation with Claude", "read": "https://m.youtube.com/watch?v=7Y656bMpANs&ra=m", "readLabel": "Watch video", "note": "Shared by Jared for future reference. Skill packs on GitHub that help Claude make motion graphics and animation: Motion Graphics Skill (mattypark), Motion Graphics Skills (charlie947), Lottie Motion Design Skill (LottieFiles), GSAP Skills (greensock) and Lemo Opusar. The button opens a YouTube video on turning a PDF into a flipbook animation with Claude."},
  {"id": "builder-pathway", "group": "files", "assigned": "Si", "cat": "PDF · 28 pages", "title": "YSB Builder Pathway", "read": "files/ysb-builder-pathway.pdf", "download": "files/ysb-builder-pathway.pdf", "downloadLabel": "Download PDF", "thumb": "others/thumbs/doc-ysb-builder-pathway.jpg", "note": "A coaching guide for the whole team (Nov 2026), from first prompt to a ship-ready page. It starts with “You are a Creative Producer”, then covers the Christmas fast track (each person takes one existing YSB page to ship-ready by 18 December), a six-level ladder from Curious to Coach, nine skills, starter projects, how to coach, common roadblocks, and how to judge the work and keep it healthy."},
  {"id": "si-ai-process", "group": "files", "assigned": "Si", "cat": "PDF · 24 pages", "title": "The Si-AI Process", "read": "files/the-si-ai-process.pdf", "download": "files/the-si-ai-process.pdf", "downloadLabel": "Download PDF", "thumb": "others/thumbs/doc-the-si-ai-process.jpg", "note": "A field guide (Nov 2026) to how a Creative Producer and AI build YSB pages and games: you produce, AI builds. Part 1 is the big idea (eight steps, two loops). Part 2 is getting the best out of Claude: gathering the kit, briefing, showing what you see, banking the work, a team checklist and how long things take. Part 3 shows what was made for the YSB Demo, with prompts to copy and two case studies."},
  {"id": "coding-ideas", "group": "files", "assigned": "Si", "cat": "PDF · 31 pages · reference", "title": "Coding Ideas and Options: prompt ideas for non-coders", "read": "files/coding-ideas-and-options.pdf", "download": "files/coding-ideas-and-options.pdf", "downloadLabel": "Download PDF", "thumb": "others/thumbs/doc-coding-ideas-and-options.jpg", "note": "A reference library (Sept 2026) for anyone building YSB pages with Claude. A glossary of web terms and effects (animation, CSS and SVG, canvas drawing, 3D and three.js, physics, sound, touch, phone hardware, games and more), each with example prompts and pages where it’s already been used. It ends with a prompt library and a list of things not tried yet. Generated by Claude from the YSB and Deep Till projects, and marked as not yet human-checked."},
  {"id": "ephesus-3d", "group": "team", "cat": "Team idea · 3D", "title": "Ancient Ephesus in 3D", "assigned": "Si", "emoji": "🏛️", "prototype": "", "link": "https://claude.ai/artifact/PWVosJ62ET7kEXL2ir7VLj", "note": "A 3D model of ancient Ephesus that you drag to explore, with captions along the bottom. Hosted on Claude, so it opens in a new tab."},
  {"id": "athlete-cards", "group": "team", "cat": "Team idea", "title": "YSB athlete cards", "assigned": "Si", "emoji": "🃏", "prototype": "", "link": "https://claude.ai/artifact/1cuAQRPYRqMK4dekUEtULC", "note": "Collectible-style cards for the YSB athletes. Hosted on Claude, so it opens in a new tab."},
  {"id": "skate-park", "group": "team", "cat": "Team idea · 3D", "title": "Infinite skate park", "assigned": "Si", "emoji": "🛹", "prototype": "", "link": "https://claude.ai/artifact/6MLLECSiYbB26qW9iyvmdf", "note": "A 3D skate park that never ends. Follow a skater, switch to another, or build a new park. Drag to look around and pinch to zoom. Hosted on Claude, so it opens in a new tab."},
  {"id": "schoolyard-court", "group": "team", "cat": "Team idea · 3D", "title": "Schoolyard court", "assigned": "Si", "emoji": "🏀", "prototype": "", "link": "https://claude.ai/artifact/LVXE7zJjDXHTGepGDapBFq", "note": "A 3D schoolyard basketball court scene. Hosted on Claude, so it opens in a new tab."}
];

/* The groups shown under "Other prototypes", in order */
window.YSB_GROUPS = [
  { id: "team", title: "Team ideas", text: "New ideas from the team that aren’t tied to one print page." },
  { id: "files", title: "Files & documents", text: "Guides, reference documents and discussion papers for the team, plus the Sweet Spot app. Read them in the browser or download a copy." },
  { id: "demo", title: "From YSB Demo", url: "https://ysb-demo.netlify.app/", text: "The asides in the YSB Digital section of the recent GST demo (the most recent work)." },
  { id: "experiments", title: "From YSB Experiments", url: "https://ysb-experiments.netlify.app/", text: "The 50+ prototypes from October. Ones already in the 56 pages, or with a newer version in YSB Demo, are left out." }
];

/* All other prototypes in display order: team, then Demo, then Experiments */
window.ysbIsProto = function (o) { return !!(o.prototype || o.link); };
window.ysbAllOthers = function (prototypesOnly) {
  var all = (window.YSB_OTHER || []).concat(window.YSB_LIBRARY || []);
  if (prototypesOnly) all = all.filter(window.ysbIsProto);
  var order = (window.YSB_GROUPS || []).map(function (g) { return g.id; });
  return all.map(function (o, i) { return { o: o, i: i }; }).sort(function (a, b) {
    return (order.indexOf(a.o.group) - order.indexOf(b.o.group)) || (a.i - b.i);
  }).map(function (x) { return x.o; });
};
