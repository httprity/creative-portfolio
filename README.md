# Creative Portfolio

One-page portfolio of Facebook and Instagram carousel designs by **Samprity Haque**, Creative Designer based in Dhaka, Bangladesh.

Each carousel lives in a folder. Open one and it plays as a real-looking post: Facebook carousels swipe card by card, Instagram carousels show one 4:5 slide at a time.

## Projects

| Project | Type | Platform | Slides |
| --- | --- | --- | --- |
| The Off-Duty Edit | Fashion campaign | Instagram | 5 |
| Off-Duty New Drop | Fashion launch | Instagram | 4 |
| Briefly | News website | Facebook | 6 |
| Serene | Therapy & wellness website | Facebook | 4 |
| Cravial | Restaurant website | Facebook | 4 |
| Mayfield | Real estate website | Facebook | 4 |

## Project structure

```
creative-portfolio/
├── index.html              Page markup (hero, folders, contact)
├── assets/
│   ├── css/
│   │   └── style.css       All styles
│   ├── js/
│   │   ├── projects.js     Carousel data: names, captions, slide list
│   │   └── main.js         Folders, posts, modal, lightbox, likes
│   ├── images/
│   │   ├── <project-id>/   One folder of slides per carousel
│   │   └── brand/          Brand assets
│   └── files/
│       └── Samprity_Haque_CV.pdf
└── README.md
```

## Adding a new carousel

1. Make a folder `assets/images/<project-id>/` and put the slides in it, named `01`, `02`, `03` and so on.
2. Add an entry to `assets/js/projects.js` with the same `id`, a name, a colour, a caption and the slide list.
3. Add `ig: true` for a 4:5 Instagram carousel. Leave it out for a square Facebook carousel.

The list order in `projects.js` is the order of the folders on the page.

## Run locally

It is a static site with no build step. Serve the folder with any static server:

```
python -m http.server 5178
```

then open http://localhost:5178.
