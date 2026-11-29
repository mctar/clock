# Time by numbers

A wall clock that paints itself by numbers. It grew out of a paint-by-number timer in a workshop slide deck.
It paints in six styles (oil, watercolour, crayon, cut paper, mosaic and ink) with seven palettes, on light,
toned, dark or black paper. A seventh style, Renaissance, drops the numbers: a polymath fills the rings with
drawings. Tap the digits to choose.

**Live at [clock.btrbot.com](https://clock.btrbot.com/)**

## How to read it

Three rings of hand-drawn, numbered fields, painted in clockwise from the top:

| Ring | Fields | Painted over | Washes off |
| --- | --- | --- | --- |
| **Hours**, outside | 12, one for each hour | twelve hours | at noon and midnight |
| **Minutes**, middle | 12, one for every five minutes | the hour | every hour |
| **Seconds**, inside | 12, one for every five seconds | the minute | every minute |

- Each ring works like a clock hand: the painted part shows how far the time has got. The digits and the
  date sit in the middle.
- Fresh paint is wet and shiny. The gloss dries in about ten seconds on the seconds ring, and over minutes
  on the other two, so the shine always shows where "now" is.
- When a ring is full, water sweeps round it clockwise from twelve and washes the paint off, leaving a faint
  stain that fades. A new ring is drawn with new fields and new numbers. Every minute, hour and half day gets
  its own painting. The same time always gets the same painting, so a reload carries on where the clock was.
- At noon and midnight all three rings fill up and wash off together.
- The paint follows the day: darker paints at night, lighter and warmer ones around midday. In the hours
  ring, each hour's field takes the colours of that hour.
- From 22:00 to 07:00 the background goes dark, unless you choose a paper that stays the same (see below).

## Styles and palettes

Tap the digits in the middle. The digits make way for a small menu: the styles in words, the palettes as
little rings of their five paints, and the papers as a row of dots. The clock repaints around the menu as soon
as you choose. Tap anywhere else, or wait twelve seconds, and the digits come back. Nothing else on the clock is
touchable, and nothing is shown until you tap.

| Style | What it looks like | Own palette |
| --- | --- | --- |
| **Oil** | Bristle brushwork on linen. Long sweeps along the ring or short strokes across it, each stroke running dry at the end, with a thick edge of paint. The printed number shows faintly through. | Dusk: violets, rose, amber, cream |
| **Watercolour** | See-through washes on rough white paper. They darken where they overlap and dry with a darker edge, the pigment settles into specks, and the numbers show through. | Harbour: navy, slate, sea green, coral, sand |
| **Crayon** | A firm line round each field, then diagonal hatching and a lighter pass across it. The wax skips over the paper's tooth. | Orchard: deep green, leaf, mustard, tomato, cream |
| **Cut paper** | One flat piece of coloured paper per field, laid down clockwise, with a soft shadow. The easiest to read from across a room. | Bauhaus: near-black, cobalt, red, yellow, stone |
| **Mosaic** | Tiles set one at a time in rows that follow the ring, with grout between. | Clay: umber, terracotta, ochre, sage, bone |
| **Ink** | Broad ink strokes in greys that dry into white streaks, on fibrous paper, with a small red seal at the end of each hour. | Sumi: ink greys with a touch of vermilion |
| **Renaissance** | No fields and no numbers: a polymath's notebook drawn with a quill on laid paper. See below. | Codex: iron-gall ink, sepia, red chalk, ochre, white chalk |
| **Daily** | A different style for each day of the week, with its own palette: Renaissance on Sunday, then oil, watercolour, crayon, cut paper, mosaic and ink. It changes at midnight, when all three rings wash off anyway. | |

Any palette goes with any style. Choosing a style also brings back its own palette; choose a palette after
that to mix. The fields and numbers stay the same whichever style and palette you pick. Only the medium changes.

### Paper

The dots under the palettes choose the paper, from light to black:

| Dot | Paper |
| --- | --- |
| Half light, half dark | **Auto**: light by day, dark from 22:00 to 07:00. The default. |
| Light | **Paper**: light all the time. |
| Mid-tone | **Toned**: a mid-tone paper, like the tinted sheets old masters drew on. Softer than white in a dim room, and both the dark and the light paints show on it. |
| Dark | **Dark**: the night paper, all the time. |
| Black | **Black**: true black, without grain. Best on an OLED screen or in a dark room. |

How light the paper is, is your choice. Its colour comes from the palette: Harbour has a cool white and a slate
blue, Clay a bone white and a brown-black, Codex parchment and Venetian blue. The dots show the papers of the
palette you have, so they change when you choose another palette. Each style's own palette keeps the paper it
always had. On dark paper the darkest paint is lifted a little, so it doesn't sink into the background.

### Renaissance

Each ring is a band of a notebook page, laid out first with a compass. The pen goes round clockwise, one study for
each twelfth of the ring, and it is always at "now": fresh ink lies darker until it soaks in, with a bead of ink
at the tip of the quill. Behind the pen the polymath goes back to earlier studies: hatches the shadows on the study
before, then finishes the one before that with a touch of red chalk and a few lines of mirror writing.

- **What it draws**: gears that mesh, solids turned in the air, compass constructions, the golden spiral, water
  curling into whirlpools, sprigs with their leaves and veins, trees, feathers, a ball and the shadow it casts,
  a pulley, a tiled floor in perspective, the moon, stars. All of it is generated; none of it is copied from a
  real drawing.
- **What it is curious about follows the day**: plants and water in the morning, light, shadow and geometry
  around midday, machines in the afternoon, the sky in the evening and at night. The ball is lit from where the
  sun is at that hour, and the moon is drawn at its real phase.
- **The seconds ring** is one quick line each minute: water curling, a coiled spring, a vine with its leaves, an
  arcade of round arches, or a line of writing.
- **Hatching** runs one way all over the page, down to the right, as a left-handed draughtsman's does.
- **On dark paper** it draws in white chalk, as on the blue paper Venetian artists used. On toned paper the
  light parts are heightened with white chalk. When Auto turns the paper dark at night, the page is drawn again in
  chalk halfway through the paper's slow fade.
- Any palette works with it (the darkest paint is the ink, the most colourful the chalk), and Codex works with
  the other styles too: oil in sepia and red chalk looks like an old master's underpainting.

### Keeping the choice

The choice is saved on the tablet, so it survives reloads and restarts. A `style`, `palette` or `theme` in the
address takes precedence over the menu, so leave them out of Fully's Start URL if you want to choose on the clock.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole clock in one file. No network, no libraries, no fonts to download. |
| `sw.js` | Keeps a copy of the clock on the tablet, so it still loads and reloads without a network. |
| `CNAME` | The custom domain for GitHub Pages. |

## Try it

- [clock.btrbot.com/?at=11:59:50](https://clock.btrbot.com/?at=11:59:50) shows noon, when all three rings wash off together.
- [clock.btrbot.com/?at=23:50&speed=60](https://clock.btrbot.com/?at=23:50&speed=60) runs time 60 times faster, across midnight.
- [clock.btrbot.com/?at=23:30](https://clock.btrbot.com/?at=23:30) shows the night colours.
- Each style: [oil](https://clock.btrbot.com/?style=oil), [watercolour](https://clock.btrbot.com/?style=watercolour),
  [crayon](https://clock.btrbot.com/?style=crayon), [cut paper](https://clock.btrbot.com/?style=paper),
  [mosaic](https://clock.btrbot.com/?style=mosaic), [ink](https://clock.btrbot.com/?style=ink),
  [renaissance](https://clock.btrbot.com/?style=renaissance).
- [clock.btrbot.com/?style=renaissance&at=11:59:30](https://clock.btrbot.com/?style=renaissance&at=11:59:30) shows a whole
  morning's notebook page just before noon; [with theme=toned](https://clock.btrbot.com/?style=renaissance&theme=toned&at=11:59:30)
  on toned paper; [at=23:59:30](https://clock.btrbot.com/?style=renaissance&at=23:59:30) the evening's, in chalk.
- [clock.btrbot.com/?debug=1](https://clock.btrbot.com/?debug=1) adds a status line: style, frames per second, how many
  milliseconds of work each second takes, uptime, errors, how far each ring is painted.

Opening `index.html` straight from disk works too.

## Settings

Add these to the address, for example `https://clock.btrbot.com/?lang=no&night=21-6`.

| Setting | What it does |
| --- | --- |
| `style=ink` | Paint in one style: `oil`, `watercolour`, `crayon`, `paper` (cut paper), `mosaic`, `ink`, `renaissance`, or `daily` for a different one each day of the week. Overrides the menu. |
| `palette=harbour` | Paint with one palette: `dusk`, `harbour`, `orchard`, `clay`, `bauhaus`, `sumi`, `codex`. Left out: the style's own. Overrides the menu. |
| `theme=black` | The paper: `auto` (light by day, dark at night), `light`, `toned`, `dark` or `black`. Overrides the menu. |
| `lang=no` / `lang=is` | Date and menu in Norwegian or Icelandic. English if left out. |
| `h12=1` | 12-hour clock, with am or pm on the date line. |
| `date=0` | No date line. |
| `night=21-6` | When Auto goes dark (also `21:30-6:45`). `night=off` keeps it light all the time. |
| `fps=15` | How many times a second the seconds ring is painted (default 25). Lower it if an old tablet runs warm or stutters. |

## Putting it on the Android tablet

Use **Fully Kiosk Browser**, a free app from the Play Store made for wall tablets. It keeps the screen
on, starts by itself after a power cut, and shows nothing but the page. The free version has everything the clock needs.

### 1. Set up Fully

1. Set the **Start URL** to `https://clock.btrbot.com/`, with any settings added, for example
   `https://clock.btrbot.com/?lang=no`.
2. Turn on **Keep Screen On**.
3. Turn on **autostart on boot**, so the clock comes back by itself after a power cut or restart.
4. Under the auto-reload settings, turn on **reload after a page load error**.
5. Set the screen brightness to what the room needs. Lower is kinder to the screen and the battery.

The first time the clock opens, it saves a copy of itself on the tablet. After that it keeps running, and
reloading, without the network.

Fully PLUS (paid) adds a kiosk mode that locks the tablet to the clock, restarts Fully automatically after
a crash, and can switch the screen off at set hours. The clock doesn't need any of these, but locking and
crash restart help in a shared space. See the [feature list](https://www.fully-kiosk.com/docs/en/features/all).

### 2. Set up the tablet

- **Keep it plugged in for good.** If the tablet has a battery protection setting that stops charging at
  about 85% (Samsung calls it Protect battery), turn it on. A battery held at 100% for years wears out and
  can swell. Check the back of the tablet for bulging now and then.
- **Turn off system updates** and app auto-updates for Fully. An update can restart the tablet or change things.
- **Turn on Do Not Disturb** so no notifications pop up over the clock.
- **Exclude Fully from battery optimisation** (in the app's battery settings), so Android never puts it to sleep.
- **Keep Wi-Fi on.** The clock takes its time from the tablet, and the tablet sets its clock from the network.
- **Extra safeguard:** in Developer options, turn on **Stay awake** so the screen never sleeps while charging.

### Without the web address

The clock also runs as a file on the tablet. On Android 11 and newer, Fully may only read files in its own
folder: copy `index.html` by USB cable into `Android/data/de.ozerov.fully/files/` and use
`file:///sdcard/Android/data/de.ozerov.fully/files/index.html` as the Start URL. On Android 10 and older
the Download folder works. Fully explains the rules in its help on
[local files](https://www.fully-kiosk.com/docs/en/faq/localfiles) and
[scoped storage](https://www.fully-kiosk.com/docs/en/faq/scoped).

## Updating the clock

Change `index.html`, commit and push. GitHub Pages publishes it within a minute or two. The tablet picks up
the new version the next time the page loads, at the latest during the nightly reload at 03:30. Because the
saved copy is only used when the network is down, an update is never stuck behind an old copy.

How it is hosted: the GitHub repo `mctar/clock` publishes from `main` with GitHub Pages. In Cloudflare,
`clock.btrbot.com` is a CNAME record pointing to `mctar.github.io`, set to DNS only (grey cloud).

## How it keeps running for years

- **The time is read fresh from the tablet on every frame.** Nothing is counted up, so nothing drifts.
  Summer time and clock corrections are handled: if the clock is set back, the rings are painted again.
- **Painting has a time limit for each frame**, and the seconds ring always goes first. A slow tablet catches
  up a little more slowly; it never freezes.
- **The seconds ring has its own small layer.** The part of the screen that changes 25 times a second is
  kept small, so an old tablet doesn't redraw the whole face every frame. On a 2026 laptop, a whole minute
  of seconds painting takes 1 to 8 ms of work, depending on the style, and the clock as a whole uses about
  1% of one processor core. In Renaissance, a whole twelve-hour notebook page is drawn up in under 3 ms and
  painted in about 7 ms. The debug line (`?debug=1`) shows the work per second on the tablet itself.
- **Effects that change over time are cheap.** The gloss of fresh paint is redrawn about twelve times a
  second on the small seconds layer and every second and a half on the rest. The paper grain is one small
  image made at start. The wash is a few sweeps of an eraser over a copy of the old paint.
- **A watchdog restarts the heartbeat** if it ever stops.
- **Errors are counted.** 20 in an hour and the painting starts fresh. At 60, the clock shows digits only,
  then tries painting again after an hour without errors. Showing the time always comes first.
- **Every night at 03:30 the page reloads** to start clean. It first checks that it can load itself again,
  so it never reloads into an error page or a Wi-Fi login page.
- **It works without a network** once it has been opened, because it keeps a copy of itself on the tablet.
- **Nothing builds up.** Each ring is wiped when it washes off, and the memory the wash uses is given back.
- **It asks the screen to stay on**, where the browser supports that.
- **The face shifts a few pixels at midnight**, so no pixel shows the same thing for years. That matters
  on OLED screens.
- **The code is plain old JavaScript (ES5).** It passes an ES5 parser check, so the older Android WebView
  that Fully uses can run it.

## Changing the look

Everything is in `index.html`:

- `RINGS` sets the size of each ring, how often its fields are split in two, what it counts, its brush
  size, how long its paint stays wet, and the size of its mosaic tiles.
- `PALETTES` holds the palettes: five paints each, darkest first, as hue, saturation and lightness.
- `PAPERS` holds each palette's papers: by day, toned and by night, with the colours of the digits, the date
  and the lines. Black is the night on true black.
- `STYLES` sets each style's own palette, paper grain, gloss, dried edge, how far the paint strays over the
  line, and how strongly the outlines and numbers show by day and by night.
- Each style's marks are made in `genOil`, `genWater`, `genCrayon`, `genPaper`, `genMosaic` and `genInk`,
  and drawn by the `draw…` functions under them.
- How often each paint is used, by time of day, is in `weightsFor`.
- The Renaissance studies are made in `genGears`, `genSolid`, `genCompass`, `genGolden`, `genVortex`, `genSprig`,
  `genTree`, `genFeather`, `genSphere`, `genMoon`, `genStars`, `genPulley` and `genPersp`. `STUDIES` sets how likely
  each one is at each time of day, `makeStudies` plans the pen's day, and `lineOfMinute` draws the seconds ring.
