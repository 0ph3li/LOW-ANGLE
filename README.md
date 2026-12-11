# LOW ANGLE ローアングル

> **sneakers, shot from the floor.**
> 2-18-5 nishi-shinsaibashi · amerikamura · osaka · facing triangle park
> 12:00 — 21:00 · closed wednesdays (we stand up on wednesdays)

Nobody sees your shoes from above, except you, looking down. So at LOW ANGLE we lie on the floor.

**LOW ANGLE** is a fictional sneaker shop in Amerikamura, Osaka, across the street from Triangle Park. Every pair on the shelf is photographed with the lens **4 cm off the ground**, so the shoe is bigger than the building behind it. Everyone who buys a pair walks thirty steps to the park, sits on the ledge and gets a **ground shot**: a street snap taken from their shoes. The staff spend the day lying down. The doormat says `GET LOWER`.

The website is the shop's magazine: ***LOW ANGLE vol.04***, a 2001 Japanese street sneaker magazine you can shop. Every screen is a page, every page has its number in the running head, and everything moves the way a magazine is printed.

concept, design & code by **ghostly.grl ♥**

---

## contents

- [the magazine](#the-magazine)
- [the motion](#the-motion)
- [the pages](#the-pages): [cover](#cover--indexhtml) · [pairs](#pairs--pairshtml) · [ground shots](#ground-shots--ground-shotshtml) · [the floor](#the-floor--the-floorhtml) · [visit](#visit--visithtml) · [your box](#your-box--boxhtml)
- [always on](#always-on)
- [things to find](#things-to-find)
- [images](#images)
- [run it](#run-it)
- [structure](#structure)
- [stack](#stack)

---

## the magazine

Loud, packed and printed in process colours, with cover lines everywhere, starburst prices, callout arrows and katakana. Each section of the site gets its own page colour, like the sections of a real issue.

| ink | | where |
|---|---|---|
| paper | `#f7f4ec` | the magazine stock |
| process black | `#111111` | type, frames, the night pages |
| cover red | `#ec1c24` | the cover, the back cover, every price |
| process yellow | `#ffe100` | the catalogue, visit, every sticker |
| cyan | `#00a0e9` | print plate, hours |
| magenta | `#e4007f` | print plate, the floor |
| ranking blue | `#1d4fe0` | the ranking, ground shots |
| kraft | `#c69a68` | your box: shoebox cardboard |

| type | for |
|---|---|
| **Anton** | every headline: the masthead, names, prices, GET DOWN. |
| **Mochiy Pop One** | the Japanese: ローアングル, 特集, 足元スナップ, 床, 来店 |
| **Michroma** | Y2K labels: page numbers, buttons, small caps |
| **Bagel Fat One** | the fat numbers on the cover bursts |
| **Sedgwick Ave Display** | handwriting: reader card names, "see u down there", the signature |
| **Schibsted Grotesk** | body text |
| **Geist Mono** | data, receipts, slot notes |

| page colour | section |
|---|---|
| red | cover · pairs |
| blue | ground shots |
| magenta | the floor |
| yellow | visit |
| kraft | your box |
| red | back cover, on every page |

---

## the motion

Nothing on the site uses stock effects. Every animation comes from two things: **printing a magazine** and **getting down to the floor**.

| | |
|---|---|
| **the press** | the loader. Cyan, magenta and yellow plates land on the paper out of line, slide into register, black goes on last, and the printed sheet lifts off like a page turning |
| **misregistration** | every headline arrives with its colour plates slipped and wobbles back into register |
| **the price gun** | starburst prices get stamped onto the page, every one cut a little differently, like a cheap die |
| **falling** | titles drop and bounce. THE FLOOR falls to the floor, VISIT lies down flat on the pavement as you scroll off it |
| **4 cm** | rulers, lenses and red marks dropping from 170 cm (eye level) to 4 cm (the camera) |
| **the counter** | receipts feed out of the printer line by line, hold tickets get taped on, reader cards get thrown on the pile |

---

## the pages

### cover · `index.html`

The whole issue on one page. You can read the site from here and never open another page.

| page | spread |
|---|---|
| p.001 | **cover**: red, the LOW ANGLE masthead, the cover girl crouched in front of it with her board up. Cover lines get slapped on one by one (特集 everything shot at 4 cm, HOT 6 pairs, 47 kids, 保存版). The callout arrow draws itself to her shoes: "←これ! her own pair. not for sale. we asked." Masthead, girl and cover lines move apart with the mouse |
| p.003 | **contents** 目次: every line opens another page |
| p.008 | **catalogue** 今週の6足: this week's six pairs drop onto the page, the prices are stamped on, 残りわずか / NEW tags. Tap a price and it goes in your box |
| p.016 | **ranking** AMEMURA TOP 5: the most tried-on pairs this month. The bars fill, the counts run, the crown falls on number one |
| p.024 | **SNAP** 足元スナップ: DAIKI 24, bike courier, mid-jump off the Triangle Park steps, plus six street snaps from their shoes |
| p.040 | **the 4 cm rule**: the lens drops 170 → 4 as you read |
| p.048 | **reader card** 読者アンケート: fill it in (name, size, your pair) and it gets thrown onto the counter pile. It stays there next time you come back |
| p.052 | **shop data**: a map of Amemura with Triangle Park, the address, the live Osaka clock and an OPEN / CLOSED burst |
| p.064 | **back cover**: GET DOWN., lowkey the mascot, and the next issue |

### pairs · `pairs.html`

p.008–015, the whole shelf: **eleven pairs**.

- **Opener**: PAIRS, 全11足, and the stock legend from the back of the magazine: ◎ plenty · ○ some · △ last ones · × gone.
- **The toolbar** sticks under the header:
  - brand chips
  - **my size** (remembered between visits)
  - order: catalogue no., price low/high, most tried-on
- **The shelf**: filter, and the cards re-shelve themselves (they slide to their new places). Every card has:
  - the shoe on a halftone colour block
  - its stock chart: one button per Japanese size, marked ◎ ○ △ ×
  - a starburst price
- **Into the box**: pick a size, tap the price, and the burst turns black: `in the box ✓ 24.5`.
- Filter down to nothing and the shelf tells you so. Under the shelf there's an ad for 取り寄せ (we order your size in) and the small print 注意.

### ground shots · `ground-shots.html`

p.024–039, the street snap pages. Every buyer, from their shoes.

- **Opener** (blue): GROUND / SHOTS, 足元スナップ, the counters (**47** buyers · **1** frame each · **4 cm** lens height) and a yellow tape running across: *no retakes · no standing · no posing from the knees up ★*
- **Three features**: KANA 23, SORA 21, RIN 15.
  - Each photo starts zoomed all the way into the shoes and pulls back to the whole person as you scroll.
  - A red dot and "←これ!" mark the shoe, and the callout links to the pair.
  - Each feature has their job, size and pair, and a quote.
- **SHOES ONLY 足元だけ**: a contact sheet of twelve buyers cropped at the ankle. Hover or tap a frame and it lifts to show the rest of them.
- **GET SHOT 撮られ方**: how it works, in three steps, plus **today's real Osaka sunset**, worked out from the date and the park's coordinates. The golden-hour line says when to come for the best ground shot.

### the floor · `the-floor.html`

p.040–051: how the shop works at the height of your laces, and who works there.

- **Opener** (magenta): THE / FLOOR fall in with a bounce, and a giant 床 rises behind them. *scroll — we're going down ↓*
- **THE RULE 4cmの法則**: a yellow ruler sticks to the left side, and its red mark drops as each rule comes up:
  - 170 cm, eye level: we never shoot from here
  - 110, the counter
  - 45, the bench nobody uses
  - 30, the mirror
  - 14 mm, the lens
  - 4 cm, the camera
- **WALK THE FLOOR 店内案内**: the page pins and the shop slides past sideways, thirty steps from the door to the back room. A step counter and a floor bar keep count. The stops:
  - the door (the black cat and the grey dog from next door, who don't buy anything)
  - the ring of shelves under the hanging garden
  - the moss wall where new arrivals rest for a week
  - the stop sign and the mirror
  - the counter covered in buyers' stickers
  - the back room
- **ON THE GROUND スタッフ**: the staff cards drop onto the page, each with a burst of hours spent on the floor:
  - MIKA, owner, 1,280 h
  - GEN, the back room, 940 h, who moves stock in a pink shopping cart
  - OTO, counter and prints, 610 h

### visit · `visit.html`

p.052–063, how to get here. All of it is read off the pavement.

- **Opener** (yellow): VISIT drops in, then lies down flat on the pavement as you scroll away from it. Next to it:
  - the live OPEN / CLOSED burst
  - the Osaka time, and "opens in 8m" / "closes in 3h 12m"
- **THE WAY HERE アメ村地図**: a map of Amemura. Pick your station and the way is walked in **shoe prints**, one sole per step, left and right:
  - **Shinsaibashi**, exit 7: 6 min, 640 steps
  - **Yotsubashi**, exit 6: 4 min, 420 steps
  - **Namba**, exit 25: 9 min, 960 steps

  The steps are counted and the directions only use what's on the ground.
- **LOOK DOWN 目印**: four landmarks, lying on the pavement and picked up as you scroll:
  - the Osaka Castle manhole cover
  - the yellow 6 ft dot nobody ever peeled off
  - the tag wall where the ground shots happen
  - our GET LOWER doormat
- **HOURS 営業時間**: the week on one strip. A red line sits at the exact time in Osaka right now. Wednesday is dashed: stock day, we stand up.
- **BOOK THE FLOOR 予約**: pick a day (Wednesday is off), a time, how many pairs to try and a name. The counter printer feeds out your receipt line by line. It stays booked, and you can cancel it from the receipt.
- **BEFORE YOU COME 来店前に**: lying down (optional), sizes not on the shelf, tax free, payment, dogs, the cat.

### your box · `box.html`

p.064, the last page: everything you picked in the magazine.

- **Opener** (kraft cardboard): the lid lifts, YOUR BOX, how many pairs (足), and the total in a yellow burst.
- **THE PILE 箱の山**: every pair is a **shoebox**, and they drop onto the pile one by one, first in at the bottom. The end label faces you with the shoe, brand, colour, price, barcode and **your size**.
  - Pairs you added from the cover come without a size: their label shakes red until you pick one.
  - **×** slides a box off the pile and the boxes above it fall into the gap.
  - An empty box shows an empty box.
- **THE BILL お会計**: every pair with its size, the ground shot (¥0), and a tax-free toggle for passports.
- **HOLD IT 取り置き**: a name and the day you come. Your pile is kept under the counter for three open days, and a kraft hold ticket gets taped on with a HELD stamp. If you booked a floor slot on the visit page, it knows, and picks that day for you.

Nothing is ever sent anywhere: the box, the size, the booking and the hold live in your browser.

---

## always on

- **Header**: the magazine's running head, with the page number you're on (p.001 → p.068). It hides when you scroll down and comes back when you scroll up. The box counter bumps when something goes in.
- **Cursor**: the red catalogue callout arrow. Its label says what you're pointing at (これ!, the page, the size, "into the box").
- **The press** loader on the cover, once per visit.
- **The back cover** closes every page: GET DOWN., lowkey lying on his stomach, and a link to the next page.
- **Osaka time** everywhere: open/closed, the countdowns, the hours line, today's sunset, which days you can book.
- **Mobile**: every page has its own small layout.
- **Reduced motion** is respected: no pinning, no falling, everything readable.

---

## things to find

- Open the **console**: the editor's note, and the cat reading the magazine on the floor.
- `LA.now()` and `LA.isOpen()` tell you the time at the shop. `LA.box()` shows what's in your box.
- Come on a **Wednesday**: the burst doesn't say closed. It says *standing up*.
- On the visit map, each station has its own route and its own number of steps.
- The receipt on the visit page signs off in handwriting.
- The signature is on every back cover, and after `</html>` in every source file, under an ASCII cat.

---

## images

Every image is a slot. Drop a file into `img/<PAGE>/` with the right name and it appears; `.webp`, `.png` and `.jpg` are all tried, so you never have to rename. An empty slot shows its file name and what it wants on a halftone placeholder.

Originals are kept untouched in `img/_raw/`. The copies the site uses were trimmed and resized: cut-outs to webp, photos to jpg.

| type | means |
|---|---|
| **PHOTO** | a real photograph, cropped by the layout |
| **CUT-OUT** | a photo cut out on a transparent background. The site adds the white sticker edge and the shadow |
| **DRAWING** | an illustration. Only one: the mascot |

### the mascot (DRAWING)

| file | what |
|---|---|
| `HOME/lowkey.webp` | **lowkey**, the shop mascot, lying on his stomach with his soles up. On the back cover of every page. The grey checker in the original was a fake transparency and has been cut out. |

### cover (`img/HOME/`)

| file | type | what |
|---|---|---|
| `cover.webp` | CUT-OUT | the cover girl, skateboard up, sole to the lens |
| `snap.webp` | CUT-OUT | daiki mid-jump, sole to the lens |

### the shelf (`img/PAIRS/`): CUT-OUT, side view, facing right

`air-max-muse` · `1906r` · `mexico-66` · `gel-1130` · `xt-6` · `old-skool` · `samba` · `shox-tl` · `9060` · `gt-2160` · `chuck-70`

The site tilts them a little and sets them on a colour block. `samba` came on white and was cut out by hand. A real transparent PNG would give cleaner edges.

### buyers (`img/SNAPS/`): PHOTO, 3:4 vertical, shot from the shoes

`kenta` (kana) · `mo` · `sora` · `nori` · `aki` · `rin` · `yuna` · `taku` · `hana` · `ren` · `mei` · `joji` (jun)

### the floor (`img/FLOOR/`): PHOTO

| file | what |
|---|---|
| `door` | the open door, a black cat and a grey dog on the step |
| `wall` | the ring: round shelf under hanging plants |
| `shelf` | the moss wall |
| `mirror` | the stop sign and the arched mirror |
| `counter` | the counter covered in stickers |
| `back` | the back room, no-exchanges sign |
| `staff-mika` `staff-gen` `staff-oto` | the staff, 3:4 |

### visit (`img/VISIT/`): PHOTO

| file | what |
|---|---|
| `front` | the moss wall seen from the door. It's the same photo as `FLOOR/shelf`: a real shopfront from the pavement would be better |
| `manhole` | the Chūō-ku manhole cover: Osaka Castle, cherry blossom, waves (shown as a circle) |
| `tiles` | yellow sneakers on a yellow 6 ft sticker |
| `steps` | the tag wall: someone sitting on the ledge |
| `doormat` | GET LOWER, white sneakers, from above |

`box.html` has no slots of its own: the shoeboxes use the shelf cut-outs.

---

## run it

It's a static site: no build step, no dependencies to install. Serve the folder with anything:

```bash
python3 -m http.server 8000
```

then open `http://localhost:8000`. Opening `index.html` straight from the disk works too. Only the fonts and the GSAP / Lenis scripts come from a CDN.

---

## structure

```
LOW ANGLE/
├── index.html          cover: the whole issue
├── pairs.html          the shelf
├── ground-shots.html   street snaps from the shoes
├── the-floor.html      the rule, the walk, the staff
├── visit.html          the way here, hours, book the floor
├── box.html            your box, the bill, the hold
├── css/
│   ├── style.css       shared: ink, type, header, cursor, slots, bursts, back cover
│   └── home · pairs · ground · floor · visit · box .css
├── js/
│   ├── main.js         window.LA: smooth scroll, slots, osaka clock, the box, bursts, cursor, running head
│   └── home · pairs · ground · floor · visit · box .js
├── img/                HOME · PAIRS · SNAPS · FLOOR · VISIT (+ _raw/ originals)
├── VIBES/              the moodboard
└── favicon.svg
```

What's kept in the browser (localStorage, prefix `la-`):

| key | what |
|---|---|
| `la-box` | your box: `id` or `id@size` |
| `la-size` | your size on the shelf |
| `la-cards` | your reader cards on the counter pile |
| `la-visit` | your floor slot |
| `la-hold` | your hold ticket |

---

## stack

- HTML, CSS, vanilla JavaScript
- [GSAP 3.12](https://gsap.com) + ScrollTrigger + Flip
- [Lenis](https://lenis.darkroom.engineering) smooth scroll
- Google Fonts: Anton, Mochiy Pop One, Michroma, Bagel Fat One, Sedgwick Ave Display, Schibsted Grotesk, Geist Mono

---

LOW ANGLE is a fictional shop and the magazine doesn't exist. The brands and shoes are real, the prices are made up. Get down.

```
        /\_/\
       ( o.o )   the cat reads the magazine on the floor.
        > ^ <    every shoe in here was shot from 4 cm.
       /  ♥  \
      (_|   |_)  ghostly.grl ♥
```
