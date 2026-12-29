# Calendar Wallpaper

A monthly calendar with 12 color themes, oversized typography, and soft diagonal shadows. Browse the months in your browser or export a full year as 12 PNG wallpapers.

![January 2027 calendar with silver arcs on a red background](docs/preview.png)

## Preview in your browser

Download or clone the repository, then open `wallpaper.html` in your browser. The file contains all the styles and calendar logic, so the preview works offline without installation or a local server.

The calendar opens to **January 2027** by default. Use the arrow keys to change months. The calendar does not follow your device’s date.

| Key | Action |
| --- | --- |
| ← | Previous month |
| → | Next month |

You can navigate across years. For example, press → in December 2027 to open January 2028. Reload the page to return to the starting month.

To choose a starting month, add `year` and `month` to the file URL. For example, `wallpaper.html?year=2028&month=2` opens February 2028. Use month numbers from 1 to 12.

## Export PNG wallpapers

Exporting requires Node.js, pnpm, and Playwright’s Chromium browser. The project has been tested with Node.js 22.23.4 and pnpm 12.31.0.

Run these commands once from the project directory to install the dependencies and Chromium.

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
```

Run the following command to generate all 12 wallpapers.

```sh
pnpm run generate
```

The generator saves 12 images at **2560 × 1664 pixels** in `output/`, from `1.png` for January through `12.png` for December. Each export overwrites files with the same names. Git ignores the output directory.

## Customization

| Setting | How to change it |
| --- | --- |
| Export year | Set `YEAR` in `generate.mjs`. The default is 2027. |
| PNG dimensions | Adjust `width` and `height` under `viewport` in `generate.mjs`. |
| Monthly colors | Edit the shadow and light color pair for each month in `THEMES` in `wallpaper.html`. |

Your browser selection only affects the preview. The generator always exports all 12 months of the year specified by `YEAR`.
