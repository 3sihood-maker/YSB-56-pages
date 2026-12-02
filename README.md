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
| `assets/data.js` | **The only file you edit**: who is assigned to each page, and where its prototype lives |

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

## Other prototypes

Ideas that aren't tied to one print page live in `window.YSB_OTHER` at the bottom of `assets/data.js`. They're listed on `other.html`, which is linked from the home page and from the bulb button in the bottom bar.

## Viewing

- Bottom bar: Home, Previous, jump-to-page menu, Next, Other prototypes, and the phone-frame toggle.
- The phone-frame toggle is remembered in that browser. It defaults to on for wide screens and off for phones.
- Left/right arrow keys move between pages. On a phone you can swipe across a print page.

## Deploying on Netlify

There's no build step. Drag this whole folder into Netlify (Sites → *Add new site* → *Deploy manually*), or point a Netlify site at it with the publish directory set to the folder root.
