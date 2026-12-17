# Design rules (apply to every page)

## Phones
- Use real proportions: width:height about 0.48 (iPhone class), bezel about 3.5% of the width, outer corner radius about 17% of the width, screen radius = outer radius minus bezel.
- Show the phone at full size. Never shrink or squash a phone to fit its container; let the container crop the bottom instead. Show the top (status area, Dynamic Island), crop the bottom.
- Never render a whole tiny phone with a rounded base inside a larger frame. If the phone does not fit, crop it, or drop it.
- Screens must use a real screenshot at the correct aspect (about 0.45 to 0.46), cropped with object-fit: cover and object-position: top.

## Showcases
- Radius tokens: shell 48, frame 36, panel 20, control 12; outer radius = inner radius + inset.
- Widgets are product-grade: 14-15px/600 titles, 12.5-13px grey descriptions, real controls (toggles, fields, pills), oversized and allowed to crop at the tile edge. Place them on photographic or dark tiles, not flat pastel.
- Sample data is always labelled. No invented clients, prices or statistics.
