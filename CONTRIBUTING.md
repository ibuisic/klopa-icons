# How to make a new icon

## Steps

1. Look in [`index.html`](index.html) to see if the dish already has an icon.
2. Copy [`template.svg`](template.svg) to `icons/name-of-the-dish.svg`. Use small letters, numbers and hyphens: `stuffed-peppers.svg`. A Balkan dish without a common English name keeps its own, without accents: `cevapi.svg`.
3. Change the `<title>`. Accents are welcome here, with a short explanation when the name says little to a foreigner: `Sarma (cabbage rolls)`.
4. Draw the dish, by hand in a text editor or in a program such as Inkscape or Figma. After a drawing program, move the shapes into a clean copy of the template.
5. Run `node build.mjs`. It checks all icons and adds the new one to `icons.json` and `index.html`. It needs only [Node.js](https://nodejs.org), nothing to install.
6. Open `index.html` and compare the new icon with the ones around it.

## Style

- **One dish, one idea.** Decide what makes the dish easy to recognise and draw that large. Goulash is meat in red sauce, a Karađorđe schnitzel is the roll with kajmak running out.
- **Canvas:** 120 × 120, transparent background. Keep about 5 units free at the edges.
- **Outline:** `#2b1b14`, 4.5 wide, round corners. Smaller parts, such as a slice of sausage, use 3 or 2.5.
- **Details:** at most three kinds, as short thick lines without an outline. One light curve at the top left is the highlight.
- **Flat colors:** no gradients, shadows, filters, text or pictures.
- **Face:** copy it from the template without changes. Only move it, and scale it between 0.7 and 1.15. It is the last thing in the file, and nothing dark lies behind the eyes.
- **Chef hat:** only on places where food is made, such as `bakery.svg`, never on a dish.
- **Small size:** the icon must still be clear at 40 × 40.

### Colors

Start with these. Another warm, slightly muted shade is fine when the food needs it.

| Use | Colors |
|---|---|
| Outline, eyes | `#2b1b14` |
| Plate, blue bowl | `#d9e8ee` `#a9d3e2` |
| Cream bowl, cream, cheese | `#fdf3d0` `#fdf0c4` `#fffdf7` |
| Dough, crust | `#e6ab5a` `#d98f45` `#a56d10` |
| Yellow cheese, egg | `#f8d364` `#f6bf3f` |
| Meat, chocolate | `#a9623c` `#8a5630` `#6e3f22` |
| Tomato, pepper | `#d9534a` `#d9483b` `#f2968c` |
| Leaves, vegetables | `#8cba6a` `#7eae57` `#6f9f4b` |
| Cheeks | `#f79f9f` |
| Steam | `#b9aca0` |

## With an AI assistant

Give it `template.svg`, two or three icons similar to the dish, and this text:

```
Draw an SVG icon of [DISH]. It is recognised by [WHAT MAKES IT DIFFERENT].
Follow the style in CONTRIBUTING.md and the attached icons exactly: start from
template.svg, 120 x 120 view box, #2b1b14 outline 4.5 wide with round corners,
flat warm colors, no gradients or text. Copy the face without changes and put
it last. Use as few shapes as possible: it must be clear at 40 x 40.
Return only the SVG file.
```

Always look at the result, large and at 40 × 40. The first try often has too many details, or shapes that look like a second pair of eyes. Say what is wrong and ask for a new version.

Do not ask for a copy of an existing icon, logo, brand or the style of a named artist.

## Before you send it

- [ ] `node build.mjs` reports no problems
- [ ] The dish is clear without its name, also at 40 × 40
- [ ] It does not look like another icon in the set
- [ ] You made it yourself or with an AI assistant, and did not copy it from anyone

Open a pull request with one dish or a small group. If you cannot draw, open an issue with the name of the dish, a short description and what makes it different.

By sending an icon you agree that Ivan Buišić may publish it under [CC BY-NC 4.0](LICENSE) and also license it for [commercial use](COMMERCIAL.md), without payment to you.
