# Time by numbers

A wall clock that paints itself by numbers. It grew out of a paint-by-number timer in a workshop slide deck.

**Live at [clock.btrbot.com](https://clock.btrbot.com/)**

## How to read it

Three rings of hand-drawn, numbered fields, painted in clockwise from the top with a bristle brush:

| Ring | Fields | Painted over | Washes off |
| --- | --- | --- | --- |
| **Hours**, outside | 12, one for each hour | twelve hours | at noon and midnight |
| **Minutes**, middle | 12, one for every five minutes | the hour | every hour |
| **Seconds**, inside | 12, one for every five seconds | the minute | every minute |

- Each ring works like a clock hand: the painted part shows how far the time has got. The digits and the
  date sit in the middle.
- When a ring is full, its paint fades away and a new ring is drawn with new fields and new numbers. Every
  minute, hour and half day gets its own painting. The same time always gets the same painting, so a reload
  carries on where the clock was.
- At noon and midnight all three rings fill up and wash off together.
- The paint follows the day: more deep violets at night, more lavender, amber and cream around midday. In
  the hours ring, each hour's field takes the colours of that hour.
- From 22:00 to 07:00 the background goes dark.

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
- [clock.btrbot.com/?debug=1](https://clock.btrbot.com/?debug=1) adds a status line: frames per second, uptime, errors, how far each ring is painted.

Opening `index.html` straight from disk works too.

## Settings

Add these to the address, for example `https://clock.btrbot.com/?lang=no&night=21-6`.

| Setting | What it does |
| --- | --- |
| `lang=no` / `lang=is` | Date in Norwegian or Icelandic. English if left out. |
| `h12=1` | 12-hour clock, with am or pm on the date line. |
| `date=0` | No date line. |
| `night=21-6` | When it goes dark (also `21:30-6:45`). `night=off` keeps it light all the time. |
| `theme=dark` / `theme=light` | Always dark, or always light. |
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
  of seconds painting takes about 35 ms of work.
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

- `RINGS` sets the size of each ring, how often its fields are split in two, and what it counts.
- The five paints are in `NUM`. Each is hue, saturation and lightness.
- How often each paint is used, by time of day, is in `weightsFor`.
- The day and night colours of the background, outlines and digits are in the `<style>` block at the top.
