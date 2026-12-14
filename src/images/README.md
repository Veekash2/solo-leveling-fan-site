# Image slots

**Easiest way:** run `npm run dev`, open the site, and drag an image onto any card, the hero gate or the
gallery (or use the "Add image" button). It is saved here with the right name. Replacing an image keeps the
old file as `<name>.replaced-<time>`. The drop controls only exist on the local dev server.

Or copy files in by hand:

Put your own image files here. They show up on the site automatically
(while `npm run dev` is running, new files appear without a restart).
Any of `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif` works. File names are not case-sensitive.
If a slot has no file, the site shows its built-in silhouette art instead.

| Where on the site        | File to add                           |
|--------------------------|---------------------------------------|
| Hero (inside the gate)   | `hero.jpg`                            |
| Sung Jinwoo card         | `hunters/jinwoo.jpg`                  |
| Cha Hae-in card          | `hunters/haein.jpg`                   |
| Yoo Jinho card           | `hunters/jinho.jpg`                   |
| Go Gunhee card           | `hunters/gunhee.jpg`                  |
| Choi Jong-in card        | `hunters/jongin.jpg`                  |
| Thomas Andre card        | `hunters/thomas.jpg`                  |
| Igris card               | `shadows/igris.jpg`                   |
| Iron card                | `shadows/iron.jpg`                    |
| Tank card                | `shadows/tank.jpg`                    |
| Tusk card                | `shadows/tusk.jpg`                    |
| Beru card                | `shadows/beru.jpg`                    |
| Gallery                  | `gallery/<any name>.jpg` (as many as you like) |

Gallery images are sorted by file name, and the name becomes the caption:
`gallery/01-red-gate.jpg` shows first, captioned "red gate".

Sizes that fit best: hunter cards 16:10 (e.g. 1280×800), shadow cards square,
hero square. Images are cropped to fill the slot.

Only use images you have the right to use. Official manga, webtoon and anime art
is copyrighted; if you publish this site, get permission or use images you are
allowed to share.
