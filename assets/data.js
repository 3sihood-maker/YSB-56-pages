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
     note      : optional short note shown on the home page card.
   Page order below = print order. Don't change the ids (they match the files).
   ========================================================================== */

/* The three Good News versions are shared by the page 52–53 spread */
var GOOD_NEWS = [
  { name: "Ball",  src: "prototypes/good-news/ball.html" },
  { name: "Track", src: "prototypes/good-news/track.html" },
  { name: "Pool",  src: "prototypes/good-news/pool.html" }
];

window.YSB_PAGES = [
  { id: "front-cover", label: "Front Cover", title: "Youth Sports New Testament", assigned: "", prototype: "prototypes/front-cover/index.html", note: "" },

  { id: "01", label: "Page 1",  title: "This book belongs to…",                      assigned: "", prototype: "", note: "" },
  { id: "02", label: "Page 2",  title: "Hey! Welcome",                               assigned: "", prototype: "", note: "" },
  { id: "03", label: "Page 3",  title: "Is God even interested in sports?",          assigned: "", prototype: "", note: "" },
  { id: "04", label: "Page 4",  title: "What's inside",                              assigned: "", prototype: "", note: "" },
  { id: "05", label: "Page 5",  title: "What is the Bible?",                         assigned: "", prototype: "", note: "" },
  { id: "06", label: "Page 6",  title: "Why was Jesus so important?",                assigned: "", prototype: "", note: "" },
  { id: "07", label: "Page 7",  title: "Why read this book?",                        assigned: "Dave", prototype: "", note: "" },
  { id: "08", label: "Page 8",  title: "The Bible … worth reading",                  assigned: "", prototype: "", note: "" },
  { id: "09", label: "Page 9",  title: "Jesus is ultimately putting everything right", assigned: "", prototype: "", note: "" },
  { id: "10", label: "Page 10", title: "Does the New Testament say anything about sports?", assigned: "", prototype: "prototypes/page-10/index.html", note: "" },
  { id: "11", label: "Page 11", title: "Real, and a bit extra",                      assigned: "", prototype: "", note: "" },
  { id: "12", label: "Page 12", title: "Read with a friend",                         assigned: "", prototype: "", note: "" },
  { id: "13", label: "Page 13", title: "How to study this book",                     assigned: "", prototype: "", note: "" },
  { id: "14", label: "Page 14", title: "After reading the passage",                  assigned: "", prototype: "", note: "" },
  { id: "15", label: "Page 15", title: "When you read the Bible with a friend …",    assigned: "", prototype: "", note: "" },
  { id: "16", label: "Page 16", title: "Keep the conversation going",                assigned: "", prototype: "", note: "" },
  { id: "17", label: "Page 17", title: "The Favourite Verse",                        assigned: "", prototype: "", note: "" },
  { id: "18", label: "Page 18", title: "Things to Look Up",                          assigned: "Caitie & Annabelle", prototype: "", note: "" },
  { id: "19", label: "Page 19", title: "Young Athletes Following Jesus",             assigned: "", prototype: "", note: "" },
  { id: "20", label: "Page 20", title: "Baba — Blind Soccer",                        assigned: "", prototype: "prototypes/page-20-baba/index.html", note: "" },
  { id: "21", label: "Page 21", title: "Alo — Soccer",                               assigned: "", prototype: "", note: "" },
  { id: "22", label: "Page 22", title: "Yazi — Athletics",                           assigned: "", prototype: "", note: "" },
  { id: "23", label: "Page 23", title: "Jessica — Cricket",                          assigned: "", prototype: "prototypes/page-23-jessica/index.html", note: "" },
  { id: "24", label: "Page 24", title: "Samara — Swimming",                          assigned: "Caitie & Annabelle", prototype: "", note: "" },
  { id: "25", label: "Page 25", title: "Sean — Frisbee",                             assigned: "", prototype: "prototypes/page-25-sean/index.html", note: "" },
  { id: "26", label: "Page 26", title: "Ernest — Soccer",                            assigned: "", prototype: "", note: "" },
  { id: "27", label: "Page 27", title: "Natsumi — Basketball",                       assigned: "", prototype: "", note: "" },
  { id: "28", label: "Page 28", title: "Tai — Futsal",                               assigned: "", prototype: "", note: "" },
  { id: "29", label: "Page 29", title: "Benjii — Gamer",                             assigned: "Roy & Alec", prototype: "", link: "https://claude.ai/artifact/DX2DbmE5sf6VauEVeA9iqm", note: "" },
  { id: "30", label: "Page 30", title: "Volodis — Modern Dance",                     assigned: "", prototype: "", note: "" },
  { id: "31", label: "Page 31", title: "Selin — Powerlifting",                       assigned: "Holly", prototype: "", link: "https://claude.ai/artifact/DsXjCKizY6BfW2N9xY8tER", note: "" },
  { id: "32", label: "Page 32", title: "Nurbas — Table Tennis",                      assigned: "", prototype: "", note: "" },
  { id: "33", label: "Page 33", title: "Helena — Floorball",                         assigned: "", prototype: "", note: "" },
  { id: "34", label: "Page 34", title: "Teamwork, Unity, and Friendship (spread, left)",  assigned: "", prototype: "", note: "" },
  { id: "35", label: "Page 35", title: "Teamwork, Unity, and Friendship (spread, right)", assigned: "", prototype: "", note: "" },
  { id: "36", label: "Page 36", title: "Louie — Soccer",                             assigned: "", prototype: "", note: "" },
  { id: "37", label: "Page 37", title: "Mayalen — Touch Rugby",                      assigned: "", prototype: "", note: "" },
  { id: "38", label: "Page 38", title: "Omar — Soccer",                              assigned: "", prototype: "", note: "" },
  { id: "39", label: "Page 39", title: "Carrin — Modern Pentathlon",                 assigned: "", prototype: "", note: "" },
  { id: "40", label: "Page 40", title: "Darius — Soccer",                            assigned: "", prototype: "", note: "" },
  { id: "41", label: "Page 41", title: "Tian-Le — Badminton",                        assigned: "", prototype: "", note: "" },
  { id: "42", label: "Page 42", title: "Juliette — Basketball",                      assigned: "", prototype: "", note: "" },
  { id: "43", label: "Page 43", title: "Nurbu — Soccer",                             assigned: "Pen", prototype: "", note: "" },
  { id: "44", label: "Page 44", title: "Identity in Christ (spread, left)",          assigned: "", prototype: "", note: "" },
  { id: "45", label: "Page 45", title: "…not in performance (spread, right)",        assigned: "", prototype: "", note: "" },
  { id: "46", label: "Page 46", title: "Ehab — Soccer",                              assigned: "", prototype: "", note: "" },
  { id: "47", label: "Page 47", title: "Enzo — Cricket",                             assigned: "", prototype: "", note: "" },
  { id: "48", label: "Page 48", title: "Sofija — Snowboarding",                      assigned: "", prototype: "prototypes/page-48-sofija/index.html", note: "" },
  { id: "49", label: "Page 49", title: "José — Soccer",                              assigned: "", prototype: "", note: "" },
  { id: "50", label: "Page 50", title: "Aaliya — Volleyball",                        assigned: "", prototype: "", note: "" },
  { id: "51", label: "Page 51", title: "Next Steps",                                 assigned: "Roy", prototype: "", link: "https://claude.ai/artifact/YK2eFvCTjusKfmKzYAvjGW", note: "" },
  { id: "52", label: "Page 52", title: "What is the Good News of Jesus? (spread, left)",  assigned: "", prototype: GOOD_NEWS, note: "" },
  { id: "53", label: "Page 53", title: "What is the Good News of Jesus? (spread, right)", assigned: "", prototype: GOOD_NEWS, note: "" },
  { id: "54", label: "Page 54", title: "Prayer",                                     assigned: "Alec", prototype: "", link: "https://claude.ai/artifact/GK8dYcoto7VHKSVQ8MVW4f", note: "" },
  { id: "55", label: "Page 55", title: "Today I will put my trust in Jesus Christ",  assigned: "Alec", prototype: "", link: "https://claude.ai/artifact/GK8dYcoto7VHKSVQ8MVW4f", note: "" },
  { id: "56", label: "Page 56", title: "I put my trust in Jesus",                    assigned: "", prototype: "", note: "" },

  { id: "back-cover", label: "Back Cover", title: "Welcome, sports fans", assigned: "", prototype: "", note: "" }
];

/* ==========================================================================
   OTHER PROTOTYPES — ideas that aren't tied to one print page.
   Same fields: prototype (path in this site) or link (hosted elsewhere).
   ========================================================================== */
window.YSB_OTHER = [
  { id: "locker-room", title: "Locker Room idea", assigned: "Annabelle", prototype: "", link: "https://claude.ai/artifact/6TvfyDjvoUSW1y8d9ruWxw", note: "" }
];
