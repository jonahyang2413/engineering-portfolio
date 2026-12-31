# Engineering portfolio

A one-page portfolio built with HTML, CSS, and vanilla JavaScript. Dark is the default theme. Light mode is available from the navigation.

Everything currently on the page is placeholder content. It is there so the layout, filters, and dialogs can be reviewed. It is not a record of real projects, scores, certificates, or awards.

## View it

Open `index.html` in a browser, or from this folder run:

```bash
python -m http.server 8765
```

Then visit `http://127.0.0.1:8765`.

The typefaces load from Google Fonts. Without a network connection, the page falls back to Palatino, Segoe UI, and Consolas.

## Replace the placeholder content

Search for `Jonah` in `index.html` and in `assets/documents/resume-placeholder.pdf` if you want a different name.

In `index.html`, edit the about paragraph, the interest notes, the contact links, and the resume links.

In `js/projects.js`, replace the `projects`, `experience`, and `credentialGroups` arrays. Each project is one object. Add a `sections` list only for the parts of the case study you want to show. Set `kind` to `digital` or `physical` so the filters keep working.

Put photographs or drawings in `assets/images`. Add an `images` array to each project. For one image, use an array with one entry. Each entry can be a path string, which uses the project's `alt` text, or an object with its own `src` and `alt`:

```js
images: [
  "assets/images/first.jpg",
  { src: "assets/images/second.jpg", alt: "A close-up of the second prototype" }
]
```

The project card uses the first image. The project dialog displays every image in a responsive gallery. Keep the word Sample off any entry that is real, including the label built in `renderProjects`.

Each project can include a `technicalSpecifications` object. Set `listTitle` to `Materials` for a physical build or `Tech Stack` for a digital project, then add bulleted `items`. Add an optional `parameters` array to show a two-column Parameter / Value table:

```js
technicalSpecifications: {
  listTitle: "Materials",
  items: ["Arduino Nano", "N20 motor", "Battery holder"],
  parameters: [
    { parameter: "Controller", value: "Arduino Nano" },
    { parameter: "Power", value: "4 AA batteries" }
  ]
}
```

Omit `parameters` when the project does not need a table.

Replace `assets/documents/resume-placeholder.pdf` with your own PDF and keep the same filename, or update the two resume links in the footer.

When adding the resume, uncomment the div with the `footer-resume` class, align the `footer-contact` div text to the left (inline styling), and replace `grid-template-columns: 1.3fr 0.8fr;` with `grid-template-columns: 1.3fr 0.8fr 0.9fr;` in `responsive.css` in the styling for `footer-grid`.

## Page structure

- About, Experience, Projects, and Credentials are the four sections.
- Project and credential details open in dialogs.
- Experience rows expand in place.
- The figure in About is an interactive sine curve. Arrow keys change the coefficient. The E key switches to Euler's identity.
- Piano and Music opens a one-octave keyboard. The tones are generated in the browser.
- Science and Mathematics opens a small set of elements used in builds.
- The mark in the footer reveals a short note.
