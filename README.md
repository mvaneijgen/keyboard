# Keyboards

Mitchel van Eijgen’s handwired boards, build notes, tool links and browser-based QMK combo generator. Static HTML, CSS and JavaScript. No build step.

## Preview

Run `python3 -m http.server 8144 --bind 127.0.0.1` from this folder. Open [localhost](http://127.0.0.1:8144/). Use `?board=small#details` to open the Small 40% notes directly.

## Projects

Edit the project records in [collection.js](collection.js). Each entry has a matching pair of WebP illustrations in `assets`. The renders follow the four finished builds, with a walnut knob added to the Mini Numpad illustration. Each Photo button opens the corresponding build photo. The site defaults to dark mode and remembers the theme locally. The wiring photos come from the [Split Flat](https://github.com/mvaneijgen/mvaneijgen_split_flat) and [Small 40%](https://github.com/mvaneijgen/mvaneijgen_small_40) READMEs. The 60% companion numpad and split encoder variant are linked from their parent projects. Cosmos is a design in progress.

## Generator

[generator.js](generator.js) generates definitions for current QMK. It stores entries in local storage on the current origin. The [original CodePen](https://codepen.io/mvaneijgen/full/LYEVQXp) has separate storage. Use the actual QMK keycodes for your layer. This version supports basic keycodes, including aliases, and excludes custom keycodes and advanced expressions.

Smoke test with J and K set to Escape, add a second combo, and reload. Check duplicate triggers in reverse order, equivalent aliases, a missing output, nine-key configuration guidance and copying the code.

## Hosting

Publish the root of main with GitHub Pages. The intended domain is `keyboard.mvaneijgen.nl`. Point the Cloudflare CNAME `keyboard` to `mvaneijgen.github.io` and set the custom domain in Pages settings. GitHub stores this setting in a CNAME file for branch deployments.

## Credits

The keycode names and aliases in [keycodes.js](keycodes.js) are extracted from [QMK’s keycodes.h](https://github.com/qmk/qmk_firmware/blob/master/quantum/keycodes.h), copyright 2026 QMK, [GPL-2.0-or-later](assets/qmk-license.txt). Local fonts are [Manrope](assets/manrope.txt) and [IBM Plex Mono](assets/ibmplexmono.txt).
