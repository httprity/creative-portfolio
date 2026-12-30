# Creative Portfolio

Portfolio of UI/UX case studies and Facebook and Instagram carousel designs by **Samprity Haque**, Creative Designer based in Dhaka, Bangladesh.

Each carousel lives in a folder. Open one and it plays as a real-looking post: Facebook carousels swipe card by card, Instagram carousels show one 4:5 slide at a time.

## UI/UX case studies

| Case study | Page | Live website |
| --- | --- | --- |
| Vantyx | `/work/vantyx` | https://vantyx-creative-agency.vercel.app/ |
| Roof & Co. | `/work/roofco` | https://roofco-roofing-service-website.vercel.app/ |
| Licoria Tacos | `/work/licoria` | https://licoria-tacos-shop.vercel.app/ |

All three are concept projects. Edit the text in `work/<id>/index.html`. Layout and the three project themes are in `case.css`. Screenshots and clips were captured from the live websites.

## Carousels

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
├── work/
│   └── <id>/index.html      One page per case study
├── assets/
│   ├── css/
│   │   ├── base.css        Shared fonts, colours, sizes, navigation, buttons
│   │   ├── folder.css      The project folder
│   │   ├── style.css       Home page styles
│   │   └── case.css        Case study styles and themes
│   ├── js/
│   │   ├── projects.js     Carousel data: names, captions, slide list
│   │   ├── opening.js      Scroll-controlled opening scene (GSAP ScrollTrigger)
│   │   ├── vendor/         GSAP 3.15.1, unmodified
│   │   ├── atmosphere.js   Animated rose background (WebGL)
│   │   ├── case.js         Case study clips and enlarge view
│   │   └── main.js         Folders, posts, modal, lightbox, likes
│   ├── images/
│   │   ├── <project-id>/   One folder of slides per carousel
│   │   ├── work/<id>/      Case study screenshots
│   │   └── brand/          Brand assets
│   ├── video/work/         Case study clips
│   ├── fonts/              Case study fonts
│   └── files/
│       └── Samprity_Haque_CV.pdf
└── README.md
```

## Adding a new carousel

1. Make a folder `assets/images/<project-id>/` and put the slides in it, named `01`, `02`, `03` and so on.
2. Add an entry to `assets/js/projects.js` with the same `id`, a name, a colour, a caption and the slide list.
3. Optional: save 760px wide WebP copies of slides 01 to 03 in `thumbs/` for a faster folder preview. Without them the folder uses the full slides.
4. Add `ig: true` for a 4:5 Instagram carousel. Leave it out for a square Facebook carousel.

The list order in `projects.js` is the order of the folders on the page.

## Look and feel

Headings use IM Fell English and everything else uses Geist, both self-hosted under the Open Font License. Colours, type sizes, spacing and timing are variables at the top of `base.css`. The background palettes are the `SCENES` list at the top of `atmosphere.js`. The background stays still for visitors who prefer reduced motion.

The opening scene is one long sticky section. Its length is the `.live` height in `style.css`, the order and timing are in `opening.js`, and each drawing's entry direction and depth are the `data-` values beside it in `index.html`. The crayon drawings are original.

## Run locally

It is a static site with no build step. Serve the folder with any static server:

```
python -m http.server 5178
```

then open http://localhost:5178.
