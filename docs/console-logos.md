# Console logos

The logos in `public/consoles/` come from two open icon sets. Each is a single
path that we colour with a brand colour, chosen to keep at least 3:1 contrast
against both a white and a near-black background, so they work in light and
dark.

| File | Icon | Set | Colour |
|------|------|-----|--------|
| `ps4.svg` | PlayStation 4 | Simple Icons | `#0070d1` |
| `ps5.svg` | PlayStation 5 | Simple Icons | `#0070d1` |
| `android.svg` | Android | Simple Icons | `#25a05f` |
| `mac.svg` | Apple | Simple Icons | `#86868b` |
| `nintendo-switch.svg` | Nintendo Switch | Material Design Icons | `#e60012` |
| `xbox-series-x.svg` | Xbox | Material Design Icons | `#107c10` |
| `pc.svg` | Microsoft Windows | Material Design Icons | `#0078d4` |

`xbox360.svg`, `nintendo-switch-2.svg` and `console.svg` (the fallback) are our
own simple badges. No open set has the Xbox 360 or Switch 2 logo.

Each file keeps the original path and changes only the colour and the
`viewBox`, which is cropped to the logo so wide ones such as PlayStation are
not drawn tiny inside a square.

## Sources and licences

- [Simple Icons](https://simpleicons.org) 14.15.0, released under
  [CC0 1.0](https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md).
- [Material Design Icons](https://pictogrammers.com/library/mdi/) 7.4.47 by
  Pictogrammers, released under the
  [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0). The icons
  are used with changes to colour and `viewBox` only.

The licences cover the drawings. The logos themselves are trademarks of Sony,
Microsoft, Nintendo, Apple and Google, and are used here only to identify the
consoles.

## Changing a logo

Replace the file with the same name, keep a `viewBox` that is cropped to the
logo, and check the colour against both backgrounds. Update this table.
