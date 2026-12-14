/* =====================================================================
   DANNY SKILTON: SITE CONTENT
   ---------------------------------------------------------------------
   This is the only file you need to edit to change words or photos.

   Photos live in  photos/<folder>/  with an optional smaller copy in
   photos/<folder>/thumbs/  (same file name). If a thumb is missing the
   site falls back to the full-size file.

   Each photo line looks like:
     { file: "01.jpg", ratio: 1.5, caption: "" },

   ratio   = width divided by height (3:2 landscape = 1.5, 2:3 portrait
             = 0.667). Leave it out and the site measures the photo
             itself, a little more slowly.
   caption = optional. Shown in the full-screen viewer.
   alt     = optional. A plain description for screen readers and Google.

   Projects: "place" and "years" sit under the title. "cover" is the
   photo that appears when the mouse rests on a project's name.

   Keep the commas and quote marks exactly as they are.
   ===================================================================== */

window.SITE = {
  name: "Danny Skilton",
  subtitle: ["Photographer · Filmmaker"],
  // The line Google and link previews show under the site's name.
  description: "Danny Skilton is a director, cinematographer and photographer based in Nairobi, working across documentary and fiction, in the field and on set.",
  email: "djnskilton@gmail.com",
  instagram: { handle: "@dannyjskilton", url: "https://www.instagram.com/dannyjskilton/" },
  location: "Nairobi, Kenya",

  // Long edge, in pixels, of the files in each folder. Used so phones
  // download the small version and large screens the big one.
  imageSizes: { thumb: 800, full: 2400 },

  // true stops right-click saving, dragging and long-press saving of photos,
  // and puts a copyright line under each photo in the full-screen viewer.
  protectImages: true,

  // Seconds between photos in the home page cycle. 0 switches it off.
  homeCycle: 6,

  // Seconds each photo stays in the preview that appears when the mouse
  // rests on a project's name. 0 shows only the cover.
  previewCycle: 3,

  /* ---------- Home: photo cycle (Window-way first) ----------
     Landscape frames fill the band. Upright frames are paired in the
     order they appear here and shown side by side as diptychs.
     The comment after each line is the original file name. */
  home: [
    { file: "01.jpg", ratio: 1.5, title: "Window-way" },  // Home Page_Window-way
    { file: "02.jpg", ratio: 1.5 },  // Home Page_05-2
    { file: "03.jpg", ratio: 1.5 },  // Home Page_06
    { file: "04.jpg", ratio: 1.5, title: "Coral Gardener" },  // Home Page_Coral Gardener
    { file: "05.jpg", ratio: 0.6667, title: "Captain" },  // Home Page_Captain
    { file: "06.jpg", ratio: 0.6667, title: "Cocktail Evening" },  // Home Page_Cocktail Evening
    { file: "07.jpg", ratio: 1.5, title: "Fish Fry" },  // Home Page_Fish Fry
    { file: "08.jpg", ratio: 1.5, title: "Plate-Up" },  // Home Page_Plate-Up
    { file: "09.jpg", ratio: 1.5 },  // Home Page_04
    { file: "10.jpg", ratio: 1.5 },  // Home Page_01
    { file: "11.jpg", ratio: 1.5 },  // Home Page_02
    { file: "12.jpg", ratio: 1.5 },  // Home Page_07
    { file: "13.jpg", ratio: 1.5 },  // Home Page_10
    { file: "14.jpg", ratio: 1.4998, title: "Stu" },  // Stu
    { file: "15.jpg", ratio: 1.5 },  // Home Page_12
    { file: "16.jpg", ratio: 1.25, title: "Tarn", fill: true },  // Tarn
    { file: "17.jpg", ratio: 1.5 },  // Home Page_13
    { file: "18.jpg", ratio: 1.5 },  // Home Page_09
    { file: "19.jpg", ratio: 1.5028 },  // Climbing Kenya_12 (Held Against the Earth no. 9)
  ],

  /* ---------- Work: one entry per project, in menu order ----------
     The comment after each photo is the original file name. The photos
     live in photos/<slug>/.
     text    = paragraphs; [words](https://...) turns words into a link
     client  = who the work was made for (shown as "For" on the page)
     credit  = credit line under every photo of the series and in the
               full-screen viewer, in place of the usual © line */
  projects: [
    {
      slug: "held-against-the-earth",
      title: "Held Against the Earth",
      meta: "Kenya, ongoing",
      place: "Kenya",
      years: "Ongoing",
      text: [
        "Kenya has a small community of climbers. This is a portrait of them and the vertical places they seek out, from Nkadoru Murto to the big alpine routes of Mount Kenya."
      ],
      cover: "23.jpg",
      images: [
        { file: "01.jpg", ratio: 1.5 },  // Climbing Kenya_16
        { file: "02.jpg", ratio: 1.5028 },  // Climbing Kenya_01
        { file: "03.jpg", ratio: 0.6667 },  // Climbing Kenya_02
        { file: "04.jpg", ratio: 1.5 },  // Climbing Kenya_03
        { file: "05.jpg", ratio: 1.5 },  // Climbing Kenya_04
        { file: "06.jpg", ratio: 1.5 },  // Climbing Kenya_06
        { file: "07.jpg", ratio: 0.6667 },  // Climbing Kenya_08
        { file: "08.jpg", ratio: 1.5028 },  // Climbing Kenya_09
        { file: "09.jpg", ratio: 1.5028 },  // Climbing Kenya_12
        { file: "10.jpg", ratio: 1.5 },  // Climbing Kenya_13
        { file: "11.jpg", ratio: 1.5 },  // Climbing Kenya_17
        { file: "12.jpg", ratio: 1.5 },  // Climbing Kenya_19
        { file: "13.jpg", ratio: 1.5 },  // Climbing Kenya_20
        { file: "14.jpg", ratio: 1.5 },  // Climbing Kenya_21
        { file: "15.jpg", ratio: 1.5 },  // Climbing Kenya_22
        { file: "16.jpg", ratio: 1.5 },  // Climbing Kenya_23
        { file: "17.jpg", ratio: 0.8 },  // Climbing Kenya_24
        { file: "18.jpg", ratio: 1.5 },  // Climbing Kenya_25
        { file: "19.jpg", ratio: 1.5 },  // Climbing Kenya_26
        { file: "20.jpg", ratio: 1.5 },  // Climbing Kenya_27
        { file: "21.jpg", ratio: 0.6667 },  // Climbing Kenya_28
        { file: "22.jpg", ratio: 1.5 },  // Climbing Kenya_29
        { file: "23.jpg", ratio: 1.5 },  // Climbing Kenya_30
        { file: "24.jpg", ratio: 1.5 },  // Climbing Kenya_31
        { file: "25.jpg", ratio: 0.6667 },  // Climbing Kenya_32
        { file: "26.jpg", ratio: 1.3333 },  // Climbing Kenya_Mintos Pano
        { file: "27.jpg", ratio: 1.5 },  // Climbing_Cheeks 2
      ],
    },
    {
      slug: "the-third-liberation",
      title: "The Third Liberation",
      meta: "Kenya, 2024–present",
      place: "Kenya",
      years: "2024–present",
      text: [
        "In June 2024, young Kenyans took to the streets against a finance bill and stayed to demand far more: accountability, an end to police violence, a say in the country they are inheriting. Many have called it the third liberation, after independence and the return of multiparty democracy.",
        "Kenya's uprising was among the first of a wave. In the months that followed, young people filled the streets of Bangladesh, Nepal, Indonesia, Madagascar, Morocco and Peru, organising online, without leaders. Their grievances were local, but the pressure behind them often was not. Kenya's finance bill was shaped by the terms of an IMF programme, and the debts it was meant to service tie a generation's prospects to lenders and markets far beyond its reach.",
        "The series follows the June protests of 2024 and 2025, and environmental marches met with the same police violence. It is a record of political action through shared risk and shared responsibility. In a crowd facing tear gas and live fire, each person carries their own exposure and part of everyone else's."
      ],
      cover: "13.jpg",
      images: [
        { file: "09.jpg", ratio: 1.5 },  // TTL_10 (moved to the top)
        { file: "01.jpg", ratio: 1.5 },  // TTL_02
        { file: "02.jpg", ratio: 1.5 },  // TTL_03
        { file: "04.jpg", ratio: 1.5 },  // TTL_05
        { file: "05.jpg", ratio: 1.5 },  // TTL_06
        { file: "06.jpg", ratio: 1.5 },  // TTL_07
        { file: "07.jpg", ratio: 1.5 },  // TTL_08
        { file: "08.jpg", ratio: 1.4093 },  // TTL_09
        { file: "10.jpg", ratio: 1.5 },  // TTL_11
        { file: "11.jpg", ratio: 1.5 },  // TTL_12
        { file: "12.jpg", ratio: 1.5 },  // TTL_13
        { file: "13.jpg", ratio: 1.5 },  // TTL_14
        { file: "14.jpg", ratio: 1.5 },  // TTL_15
        { file: "15.jpg", ratio: 1.5 },  // TTL_16
        { file: "03.jpg", ratio: 1.5 },  // TTL_04 (moved to the end)
      ],
    },
    {
      slug: "wildlife-studies",
      title: "Wildlife Studies, East Africa",
      meta: "East Africa, 2022–present",
      place: "East Africa",
      years: "2022–present",
      text: [
        "A long-term study of East African wildlife, now in its first chapters. It pairs the traditional wildlife portrait with the conservation stories unfolding around it, and sees the ecosystem whole, people and herds included."
      ],
      cover: "15.jpg",
      images: [
        { file: "01.jpg", ratio: 1.5 },  // DWG_01
        { file: "02.jpg", ratio: 1.5 },  // DWG_02
        { file: "03.jpg", ratio: 0.8 },  // DWG_03
        { file: "04.jpg", ratio: 0.6667 },  // DWG_04
        { file: "05.jpg", ratio: 1.5 },  // DWG_05
        { file: "06.jpg", ratio: 1.5 },  // DWG_06
        { file: "07.jpg", ratio: 0.6667 },  // DWG_07
        { file: "08.jpg", ratio: 1.5 },  // DWG_08
        { file: "09.jpg", ratio: 0.6667 },  // DWG_10
        { file: "10.jpg", ratio: 1.5 },  // DWG_11
        { file: "11.jpg", ratio: 1.5 },  // DWG_13
        { file: "18.jpg", ratio: 1.5 },  // Ol jogi Bella Pen
        { file: "19.jpg", ratio: 0.6667 },  // Bella
        { file: "12.jpg", ratio: 1.5 },  // DWG_14
        { file: "13.jpg", ratio: 0.6667 },  // DWG_15
        { file: "14.jpg", ratio: 1.5 },  // DWG_16
        { file: "15.jpg", ratio: 0.6667 },  // DWG_17
        { file: "20.jpg", ratio: 0.6667 },  // DSC07798 (pawprint), Adobe RGB converted to sRGB
        { file: "16.jpg", ratio: 1.25 },  // DWG_18
        { file: "17.jpg", ratio: 0.8 },  // DWG_19
      ],
    },
    {
      slug: "earth-negotiations",
      title: "Earth Negotiations",
      meta: "2025–present",
      place: "",
      years: "2025–present",
      client: "IISD Earth Negotiations Bulletin",
      credit: "Photo by IISD/ENB | Danny Skilton",
    // What Google shows under this page's title. Leave it out to build one from the text.
    description: "Photographs by Danny Skilton from the negotiating floor of the IPCC, IUCN, CITES and the ozone treaty, for the IISD Earth Negotiations Bulletin.",
      text: [
        "The rules for the planet's climate, wildlife and air are negotiated in rooms closed to almost everyone they affect, and reporting from inside is how the rest of the world sees them being made. These photographs are made on the negotiating floor for the [Earth Negotiations Bulletin](https://enb.iisd.org/), at meetings of the IPCC, IUCN, CITES and the ozone treaty, from Addis Ababa to Samarkand."
      ],
      cover: "04.jpg",
      images: [
        { file: "01.jpg", ratio: 1.5 },  // UN II_01
        { file: "02.jpg", ratio: 1.5 },  // UN II_02
        { file: "03.jpg", ratio: 1.5 },  // UN II_03
        { file: "04.jpg", ratio: 1.5 },  // UN II_04
        { file: "05.jpg", ratio: 1.5 },  // UN II_05
        { file: "06.jpg", ratio: 1.5 },  // UN II_06
        { file: "07.jpg", ratio: 1.5 },  // UN II_07
        { file: "08.jpg", ratio: 1.5 },  // UN II_08
        { file: "09.jpg", ratio: 1.5 },  // UN II_09
        { file: "10.jpg", ratio: 1.5 },  // UN II_10
        { file: "11.jpg", ratio: 1.5 },  // UN II_11
        { file: "12.jpg", ratio: 1.5 },  // UN II_12
        { file: "13.jpg", ratio: 1.5 },  // UN II_13
        { file: "14.jpg", ratio: 1.5 },  // UN II_14
        { file: "15.jpg", ratio: 1.5 },  // UN II_15
        { file: "16.jpg", ratio: 1.5 },  // UN II_16
        { file: "17.jpg", ratio: 1.5 },  // UN II_17
        { file: "18.jpg", ratio: 1.5 },  // UN II_18
        { file: "19.jpg", ratio: 1.5 },  // UN II_19
        { file: "20.jpg", ratio: 1.5 },  // UN II_20
        { file: "21.jpg", ratio: 1.5 },  // UN II_21
        { file: "22.jpg", ratio: 1.5 },  // UN II_22
        { file: "23.jpg", ratio: 1.5 },  // UN II_23
        { file: "24.jpg", ratio: 1.5 },  // UN II_24
        { file: "25.jpg", ratio: 1.5 },  // UN II_25
        { file: "26.jpg", ratio: 1.5 },  // UN II_26
        { file: "27.jpg", ratio: 1.5 },  // UN II_27
        { file: "28.jpg", ratio: 1.5 },  // UN II_28
        { file: "29.jpg", ratio: 1.5 },  // UN II_29
        { file: "30.jpg", ratio: 1.5 },  // UN II_30
      ],
    },
    {
      slug: "wizkid",
      title: "Wizkid",
      meta: "Nairobi, 2026",
      place: "Nairobi, Kenya",
      years: "2026",
      credit: "© Danny Skilton / Different Dimension Productions",
      text: [
        "Wizkid on stage in Nairobi. The first chapter of a live music and touring project with Different Dimension Productions."
      ],
      cover: "17.jpg",
      images: [
        { file: "17.jpg", ratio: 1.5 },  // DannySkilton_Live--14 (the header)
        { file: "01.jpg", ratio: 1.5 },  // DannySkilton_Live
        { file: "02.jpg", ratio: 1.5 },  // DannySkilton_Live-
        { file: "03.jpg", ratio: 1.5 },  // DannySkilton_Live--2
        { file: "04.jpg", ratio: 1.5 },  // DannySkilton_Live-1515
        { file: "05.jpg", ratio: 0.6667 },  // DannySkilton_Live--3
        { file: "06.jpg", ratio: 0.6667 },  // DannySkilton_Live--4
        { file: "07.jpg", ratio: 0.6667 },  // DannySkilton_Live--5
        { file: "08.jpg", ratio: 1.5 },  // DannySkilton_Live--6
        { file: "09.jpg", ratio: 1.5 },  // DannySkilton_Live--7
        { file: "10.jpg", ratio: 1.5 },  // DannySkilton_Live--8
        { file: "11.jpg", ratio: 1.5 },  // DannySkilton_Live--9
        { file: "12.jpg", ratio: 1.5 },  // DannySkilton_Live--10
        { file: "13.jpg", ratio: 1.5 },  // DannySkilton_Live--11
        { file: "14.jpg", ratio: 1.5 },  // DannySkilton_Live--12
        { file: "15.jpg", ratio: 0.6667 },  // DannySkilton_Live--13
        { file: "16.jpg", ratio: 1.5 },  // DannySkilton_Live-2426
      ],
    },
    {
      slug: "select-images",
      title: "Select Images",
      meta: "",
      place: "Kenya, Uzbekistan, Thailand, South Africa",
      years: "",
      text: [
        "Single photographs from outside the main series."
      ],
      cover: "02.jpg",
      images: [
        { file: "01.jpg", ratio: 2.346, caption: "Chyulu Hills, Kenya" },  // Chyulu Pano
        { file: "02.jpg", ratio: 1.5 },  // Coral Gardener
        { file: "24.jpg", ratio: 1.5 },  // sea at sunset (Home Page_05-2) (from the home cycle)
        { file: "25.jpg", ratio: 1.5 },  // swimmer by the dhow (Home Page_06) (from the home cycle)
        { file: "03.jpg", ratio: 0.6667, caption: "Lamu, Kenya" },  // Lamu Captain 1.0
        { file: "23.jpg", ratio: 1.5 },  // Window-way (from the home cycle)
        { file: "29.jpg", ratio: 1.5 },  // the Welcome wall (Home Page_04) (from the home cycle)
        { file: "27.jpg", ratio: 1.5 },  // Fish Fry (from the home cycle)
        { file: "28.jpg", ratio: 1.5 },  // Plate-Up (from the home cycle)
        { file: "20.jpg", ratio: 1.5 },  // Fed food arms
        { file: "21.jpg", ratio: 0.6667 },  // Fed food port
        { file: "32.jpg", ratio: 1.5 },  // elephant and ranger (Home Page_07) (from the home cycle)
        { file: "33.jpg", ratio: 1.5 },  // mirror in the vehicle (Home Page_10) (from the home cycle)
        { file: "34.jpg", ratio: 1.5 },  // Stu (from the home cycle)
        { file: "35.jpg", ratio: 1.5 },  // helicopter (Home Page_12) (from the home cycle)
        { file: "36.jpg", ratio: 1.25 },  // Tarn (from the home cycle)
        { file: "37.jpg", ratio: 1.5 },  // valley (Home Page_13) (from the home cycle)
        { file: "07.jpg", ratio: 0.8, caption: "Ololokwe, Kenya" },  // Ololokwe Brush
        { file: "08.jpg", ratio: 0.8, caption: "Ololokwe, Kenya" },  // Ololokwe
        { file: "10.jpg", ratio: 0.8 },  // Cat
        { file: "09.jpg", ratio: 1.5 },  // Kickflip
        { file: "30.jpg", ratio: 1.5 },  // second kickflip (Home Page_01) (from the home cycle)
        { file: "11.jpg", ratio: 1.5, caption: "Uzbekistan" },  // Uzbek Herd
        { file: "12.jpg", ratio: 1.5, caption: "Uzbekistan" },  // Uzbek Herder
        { file: "31.jpg", ratio: 1.5 },  // man with the stick (Home Page_02) (from the home cycle)
        { file: "13.jpg", ratio: 0.6667, caption: "Samarkand, Uzbekistan" },  // Samarkand Dome
        { file: "14.jpg", ratio: 0.6667, caption: "Bangkok, Thailand" },  // Bangkok Bhuddah
        { file: "15.jpg", ratio: 1.5, caption: "Uzbekistan" },  // Uzbek ceiling
        { file: "16.jpg", ratio: 0.6667, caption: "Franschhoek, South Africa" },  // Nocavom Franschhoek mountains
        { file: "17.jpg", ratio: 0.6667, caption: "Franschhoek, South Africa" },  // Nocavom Franschhoek mountains II
        { file: "18.jpg", ratio: 1.5 },  // Nocavom Conference bnw
        { file: "19.jpg", ratio: 0.6667, caption: "Franschhoek, South Africa" },  // Nocavom Franschhoek vinyards
        { file: "26.jpg", ratio: 0.6667, caption: "Franschhoek, South Africa" },  // Cocktail Evening (from the home cycle)
        { file: "22.jpg", ratio: 1.5 },  // grad
      ],
    },
  ],

  /* ---------- Fine Art Prints ----------
     Stand-ins chosen from the portfolio. "folder" says where the photo
     lives, so nothing is stored twice.
     Every print comes in three sizes. `prices` and `editions` are shared
     (smallest size first); each print lists its own `sizes` in the
     photo's shape, so nothing is cropped. Sizes are image sizes, in inches,
     width × height. A print can override `prices` or `editions`. */
  prints: {
    text: [
      "Limited-edition archival pigment prints. Sizes are image sizes; prices are unframed, in US dollars. Write to enquire about framing and delivery."
    ],
    prices: ["$250", "$500", "$1,000"],
    editions: ["Edition of 15", "Edition of 10", "Edition of 5"],
    items: [
      { folder: "wildlife-studies", file: "16.jpg", ratio: 1.25, title: "Herd, Amboseli", from: "Wildlife Studies, East Africa", sizes: ["20 × 16 in", "30 × 24 in", "40 × 32 in"] },  // cattle and giraffes, 5:4
      { folder: "wildlife-studies", file: "09.jpg", ratio: 0.6667, title: "Reticulated giraffe and red-billed oxpeckers, Laikipia", from: "Wildlife Studies, East Africa", sizes: ["12 × 18 in", "20 × 30 in", "30 × 45 in"] },  // giraffe portrait, 2:3
      { folder: "held-against-the-earth", file: "26.jpg", ratio: 1.3333, title: "Mintos Camp, Mount Kenya", from: "Held Against the Earth", sizes: ["20 × 15 in", "32 × 24 in", "40 × 30 in"] },  // mirror lake, 4:3
      { folder: "wildlife-studies", file: "14.jpg", ratio: 1.5, title: "Gerenuk, Laikipia", from: "Wildlife Studies, East Africa", sizes: ["18 × 12 in", "30 × 20 in", "45 × 30 in"] },  // gerenuk, 3:2
      { folder: "wildlife-studies", file: "10.jpg", ratio: 1.5, title: "Hartebeest, Maasai Mara", from: "Wildlife Studies, East Africa", sizes: ["18 × 12 in", "30 × 20 in", "45 × 30 in"] },  // hartebeest, 3:2
    ],
  },

  /* ---------- Film ----------
     Each film gets its own page, opened from its thumbnail.
     slug    = the page's web address, e.g. dannyskilton.com/#urefu-wa-kamba
     still   = thumbnail and poster frame, in photos/film/
     video   = a Vimeo or YouTube link, or an .mp4 file name in photos/film/
     label   = the words on the play button
     text    = the write-up under the film
     bts     = behind-the-scenes photos, in photos/film/bts/ (up to four sit
               in one row; more split into even rows)
     btsBy   = who took them: shown beside "Behind the scenes" (linked) and
               under each photo in the full-screen viewer */
  film: {
    text: [
      "Directing and cinematography across fiction, documentary and commercial work."
    ],
    // Every thumbnail on the Film page is cropped to this shape (2.39:1, the
    // shape of the Hyena still). `pos` on a still picks which part stays in
    // view, e.g. "50% 30%" keeps more of the top. Film pages and the players
    // still show each film in its own shape.
    thumbRatio: 2.39,
    // The reel closes the Film page and plays in place. A Vimeo link works
    // as it is, including private links (vimeo.com/123/abc...).
    reel: {
      title: "Directing and Cinematography Reel",
      year: "2025",
      video: "https://vimeo.com/1071858950/0b64cddec7",
      videoRatio: 1.7778,
      label: "Play reel",
      still: { src: "https://i.vimeocdn.com/video/2000744167-ee119cb3abe7b42b059633b295da764794d1dcee1d2176dda27912ca3d71e33d-d_1920?region=us", thumb: "https://i.vimeocdn.com/video/2000744167-ee119cb3abe7b42b059633b295da764794d1dcee1d2176dda27912ca3d71e33d-d_960?region=us", ratio: 1.7778 },  // Vimeo thumbnail
    },
    items: [
      {
        slug: "how-to-make-a-hyena-laugh",
        title: "How to Make a Hyena Laugh",
        role: "Writer, Director",
        detail: "Horror. Rural Kenya, 1985.",
        status: "In post-production",
        notes: [],
        video: "",
        label: "Play trailer",
        still: { file: "01.jpg", ratio: 2.39 },
        text: [
          "How to Make a Hyena Laugh draws on hyena folklore, and on the dread of a strange place where everyone hears the same sounds in the night."
        ],
        btsBy: { name: "Young-Kyun Park", url: "https://www.instagram.com/young._.parks/" },
        bts: [
          { file: "hyena-01.jpg", ratio: 0.6631 },  // Hyena BTS_01
          { file: "hyena-02.jpg", ratio: 0.6631 },  // Hyena BTS_02
          { file: "hyena-03.jpg", ratio: 0.8158 },  // Hyena BTS_03
          { file: "hyena-04.jpg", ratio: 1.2258 },  // Hyena BTS_04
        ],
      },
      {
        slug: "urefu-wa-kamba",
        title: "Urefu Wa Kamba",
        role: "Director of Photography, Sound Designer",
        detail: "Short fiction.",
        status: "2024",
        notes: [
          "Official Selection, Red Sea International Film Festival 2024",
          "Official Selection, Nairobi Film Festival 2024",
          "Marché du Film, Cannes 2025"
        ],
        video: "https://vimeo.com/1022133735",
        videoRatio: 2.6667,
        label: "Play trailer",
        still: { src: "https://i.vimeocdn.com/video/1941413676-3ddc882374e9dc8f035851609b00fcd9d39ce37663f28ea4cb714e3f43543a9a-d_1920?region=us", thumb: "https://i.vimeocdn.com/video/1941413676-3ddc882374e9dc8f035851609b00fcd9d39ce37663f28ea4cb714e3f43543a9a-d_960?region=us", ratio: 2.6667 },  // frame from the trailer, via Vimeo
        text: [
          "Three sisters burn down their family home. Written and directed by [Mageto Ndege](https://www.instagram.com/mageto_/), Urefu Wa Kamba (The Length of a Rope) follows them onto the road that comes after, with Abdia Ahmed, Nahemo Mohammed Galgalo and Nasteha Moktar."
        ],
        btsBy: { name: "Young-Kyun Park", url: "https://www.instagram.com/young._.parks/" },
        bts: [
          { file: "urefu-01.jpg", ratio: 1.5 },     // Urefu BTS_01
          { file: "urefu-02.jpg", ratio: 0.6667 },  // Urefu BTS_02
          { file: "urefu-03.jpg", ratio: 1.5 },     // Urefu BTS_03
        ],
      },
    ],
  },

  /* ---------- About / Contact ---------- */
  about: {
    portrait: { file: "01.jpg", ratio: 0.6667, alt: "Portrait of Danny Skilton" },
    text: [
      "Danny Skilton is a director, cinematographer and photographer based in Nairobi. He works across documentary and fiction, in the field and on set, and is at home where conditions are demanding: high mountains, remote field sites and closed negotiating rooms.",
      "His fiction draws on folklore and the uncanny. He was director of photography and sound designer on Urefu Wa Kamba, an official selection at the Red Sea International Film Festival, and wrote and directed How to Make a Hyena Laugh, now in post-production.",
      "He is a Digital Editor with IISD's Earth Negotiations Bulletin, covering intergovernmental environmental negotiations, and has worked with UNEP on immersive climate communication and creative direction."
    ],
    commissions: "Available for editorial and documentary commissions, directing and cinematography, work with NGOs and multilateral institutions, expeditions, and print sales.",
    recognition: [
      { year: "2025", what: "Marché du Film, Cannes", work: "Urefu Wa Kamba" },
      { year: "2024", what: "Official Selection, Red Sea International Film Festival", work: "Urefu Wa Kamba" },
      { year: "2024", what: "Official Selection, Nairobi Film Festival", work: "Urefu Wa Kamba" },
      { year: "2019", what: "Best Student Short Film, Kalasha Awards", work: "Unbalanced" },
      { year: "2016", what: "Best Film, Best Directing, Best Editing, 48 Hour Film Project", work: "Traum" },
    ],
    // Clients, shown six at a time under the About text. Logos live in
    // photos/clients/ as black shapes on a clear background; the site greys
    // them. "scale" nudges one that looks too heavy or too light (1 = as is).
    clientsTitle: "Worked with",
    clients: [
      { name: "UN Environment Programme", logo: "unep.png", ratio: 1.375, url: "https://www.unep.org/" },
      { name: "Reuters", logo: "reuters.png", ratio: 3.951, url: "https://www.reuters.com/" },
      { name: "Mammut", logo: "mammut.png", ratio: 1.202, url: "https://www.mammut.com/" },
      { name: "Safaricom", logo: "safaricom.png", ratio: 4.539, url: "https://www.safaricom.co.ke/" },
      { name: "Wizkid", logo: "wizkid.png", ratio: 2.417, url: "https://www.wizkidofficial.com/", scale: 1.35 },
      { name: "IISD Earth Negotiations Bulletin", logo: "iisd.png", ratio: 2.804, url: "https://enb.iisd.org/" },
      { name: "SCARPA", logo: "scarpa.png", ratio: 10.496, url: "https://www.scarpa.com/" },
      { name: "Kenya Wildlife Service", logo: "kws.png", ratio: 2.348, url: "https://www.kws.go.ke/", scale: 0.92 },
      { name: "Ol Jogi Wildlife Conservancy", logo: "ol-jogi.png", ratio: 0.6237, url: "https://oljogi.org/" },
      { name: "Rab", logo: "rab.png", ratio: 1.714, url: "https://rab.equipment/", scale: 1.15 },
      { name: "Sterling Rope", logo: "sterling.png", ratio: 4.118, url: "https://sterlingrope.com/" },
      { name: "American Alpine Club", logo: "aac.png", ratio: 1.0, url: "https://americanalpineclub.org/" },
      { name: "Global Climbing Initiative", logo: "gci.png", ratio: 2.581, url: "https://globalclimbing.org/" },
      { name: "African Ascents", logo: "african-ascents.png", ratio: 3.539, url: "https://www.africanascents.com/", scale: 1.45 },
      { name: "Summit Journal", logo: "summit-journal.png", ratio: 1.0, url: "https://www.summitjournal.com/", scale: 0.82 },
    ],
  },
};
