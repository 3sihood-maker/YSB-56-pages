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

The prototype then takes over that page. The top bar shows **PROTOTYPE** with the page number, plus a **View print version** button. That button swaps to the print page, and a **← Back to prototype** button swaps back, so the two can be compared.

## Viewing

- Bottom bar: Home, Previous, jump-to-page menu, Next, and the phone-frame toggle.
- The phone-frame toggle is remembered in that browser. It defaults to on for wide screens and off for phones.
- Left/right arrow keys move between pages. On a phone you can swipe across a print page.

## Deploying on Netlify

There's no build step. Drag this whole folder into Netlify (Sites → *Add new site* → *Deploy manually*), or point a Netlify site at it with the publish directory set to the folder root.
