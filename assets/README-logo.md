PRM RentCar - Logo files

Files created:
- `assets/prm-rentcar-logo.svg` (square, viewBox 0 0 1024 1024)
- `assets/prm-rentcar-logo-horizontal.svg` (horizontal, viewBox 0 0 1200 320)

Notes:
- Both SVGs use a gradient from `#2bb3a3` (tosca) to `#1f8f82` (dark green) matching the navbar.
- The SVGs are vector and scale crisply. Use them directly for web (SVG) and export PNG for raster needs.

Exporting PNG (1024x1024 transparent PNG):

If you have Inkscape installed (recommended), run in PowerShell from project root:

```powershell
# Export square SVG to 1024x1024 PNG
inkscape .\assets\prm-rentcar-logo.svg --export-type=png --export-filename=.\assets\prm-rentcar-logo-1024.png --export-width=1024 --export-height=1024

# Export horizontal SVG to a transparent PNG (e.g., for previews)
inkscape .\assets\prm-rentcar-logo-horizontal.svg --export-type=png --export-filename=.\assets\prm-rentcar-logo-horizontal-1024.png --export-width=1024
```

If you have ImageMagick (`magick`) installed, you can rasterize using:

```powershell
magick convert .\assets\prm-rentcar-logo.svg -background none -resize 1024x1024 .\assets\prm-rentcar-logo-1024.png
```

If you want, I can attempt to run the above export commands here (if Inkscape/ImageMagick exist in the environment). Tell me to proceed and which tool to try.

Responsive navbar versions:
- Use `prm-rentcar-logo-horizontal.svg` for the navbar; it is compact and optimized for horizontal layout.
- For small screens, you can use a smaller PNG/SVG or hide `RentCar` text and keep only the icon (I can create an "icon-only" SVG if needed).

Want me to:
- Try exporting PNG files here now (I will check if Inkscape/ImageMagick are available), or
- Create an icon-only SVG optimized for tiny navbars (favicons / mobile)?
