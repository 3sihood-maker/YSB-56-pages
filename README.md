# YSB Team Prototype Display

A static site showing the Youth Sports New Testament print pages (front cover, pages 1–56, back cover) in print order, with each page replaced by the team's interactive prototype as it is delivered.

## Folders

| Folder | What's in it |
|---|---|
| `index.html` | Home page: intro, progress and a link to every page |
| `pages/` | One page file per print page (`front-cover.html`, `01.html` … `56.html`, `back-cover.html`). You don't need to edit these. |
| `print/` | The print version of each page (from the InDesign PDFs) |
| `thumbs/` | Small images for the home page |
| `prototypes/` | Put the team's prototypes here, one folder per page |
| `assets/data.js` | **The only file you edit**: who is assigned to each page, where its prototype lives, notes, and the links to other prototype sites |
| `assets/library.js` + `others/thumbs/` | The other prototypes from YSB Demo and YSB Experiments |
| `files/` | Guides and documents to read or download |
| `assets/print-text.js` | The print text of each page, used by the New text highlighter |

## Assigning someone to a page

In `assets/data.js`, find the page and fill in `assigned`:

```js
{ id: "20", label: "Page 20", title: "Baba — Blind Soccer", assigned: "AZ", prototype: "", note: "" },
```

Their name then appears in a box beside **PRINT VERSION** at the top of that page and on the home page card.

## Adding a prototype

1. Copy the prototype into its own folder, e.g. `prototypes/page-20/index.html` (plus any images, scripts etc. it needs).
2. In `assets/data.js` set `prototype: "prototypes/page-20/index.html"`.
   A full `https://` URL also works, e.g. a prototype hosted somewhere else.

Several versions of one page (like the Good News ball, track and pool)? Give a list instead:
`prototype: [ { name: "Ball", src: "prototypes/good-news/ball.html" }, … ]`. A switcher appears at the top.

**Hosted on Claude but not copied in yet?** Set `link: "https://claude.ai/artifact/…"`. The page shows an **Open prototype** button that opens it in a new tab. Once the files arrive, copy them into `prototypes/`, set `prototype`, and remove the `link`.

The prototype then takes over that page. The top bar shows **PROTOTYPE** with the page number, plus a **View print version** button. That button swaps to the print page, and a **← Back to prototype** button swaps back, so the two can be compared.

## Notes and alternate versions

Every page's `note` shows in a **Notes** box under the top bar (tap to expand) and on its home page card. Use it to say what's been made, where it came from and what overlaps with other pages.
Versions in a list can each be in this site (`src`) or on Claude (`link`), and can carry their own `by` name. Pages 54–55 work like this: Alec's version and Roy's (built into Next Steps).

## New text highlighter

The **New text** button in the bottom bar compares the words in a prototype with the print page's text (`assets/print-text.js`, extracted from the PDF) and highlights in yellow anything that isn't in the print. A note above the button shows the result: "7 new bits", "No text changed", or "Can't check".
It's approximate. It only works for prototypes copied into this site (not Claude links), and it can't read words drawn in 3D, on a canvas or in images. For spreads, `compareWith` lets the other half's print text count too.

## Other prototypes

Shown under the 56 pages on the home page (and on `other.html`), in three groups: **Team ideas**, **From YSB Demo** and **From YSB Experiments**. They're not counted in the 56 pages; the home page shows their total as "Other prototypes made".
- Team ideas: `window.YSB_OTHER` at the bottom of `assets/data.js`.
- Demo and Experiments: `assets/library.js`, generated from the two sites, with thumbnails in `others/thumbs/`. Anything already in the 56 pages is left out, as are the older Experiments copies of Word Ball, Bible Sizes and Verse Strike.
- `prototype` opens the item in the viewer (phone frame etc.); `link` opens it in a new tab (used for videos and the PDF).

## Files & documents

Guides and papers live in `files/`, with thumbnails in `others/thumbs/doc-*.jpg`, and are listed in `YSB_OTHER` (group `"files"`) in `assets/data.js`. Each has `read` (opens in the browser; Word files have a PDF copy for this), `download` (the original file) and a `note` used as the quick summary. Documents aren't counted as prototypes; the Sweet Spot app is.

## Feedback

Feedback lives in `assets/feedback.js`, as rounds of comments. Each round names the pages it belongs to and has two lists: **good** ("Working well") and **push** ("Try this and push here").

Pages with feedback get a yellow **Feedback** tab on their card on the home page (Other prototypes cards can have one too), and a **Feedback** filter chip shows just those pages. Tapping the tab opens a sheet of paper beside the card: Working well on the front, and Try this and push here on the back (tap **Turn over**). All the rounds for a page are merged onto one sheet, newest comments first, and each comment ends with a faint name and date, like (Pen, Tue 8 Dec). **Copy this text** copies both sides, plus the prototype link and a question, ready to paste into Claude for its thoughts.

A comment is plain text, which takes the round's `from` and `on` (date as YYYY-MM-DD), or `{ "text": "The comment", "by": "Jane", "on": "2026-12-09" }`. To add more feedback, add another `{ }` round for the page.

## Viewing

- Bottom bar: Home, Previous, jump-to-page menu, Next, Other prototypes, and the phone-frame toggle.
- The phone-frame toggle is remembered in that browser. It defaults to on for wide screens and off for phones.
- Left/right arrow keys move between pages. On a phone you can swipe across a print page.

## Deploying on Netlify

There's no build step. Drag this whole folder into Netlify (Sites → *Add new site* → *Deploy manually*), or point a Netlify site at it with the publish directory set to the folder root.
