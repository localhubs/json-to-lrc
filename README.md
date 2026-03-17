# JSON to LRC Converter - Moises

Convert lyrics JSON from moises app files to LRC format with word-level timestamps.

## Features

- **Drag & Drop** - Drop JSON files directly onto the page
- **Time Offset** - Adjust timestamps (add/subtract seconds)
- **Dark Mode** - Toggle between light/dark themes
- **Batch Conversion** - Convert multiple JSON files at once
- **Copy to Clipboard** - One-click copy button
- **Custom Filename** - Specify your own output filename
- **Audio Preview** - Load and play audio alongside lyrics
- **Karaoke Lyrics** - Real-time karaoke-style lyrics display with word highlighting
- **Auto-scroll** - Lyrics auto-scroll to currently playing line

## LRC Output Format

The converted LRC file uses the following format:
- First timestamp per line: `[mm:ss.xx]` (in brackets)
- Remaining timestamps: `<mm:ss.xx>` (in angle brackets)

Example:
```
[00:14.03]There's <00:14.44>a <00:14.76>song <00:15.15>that's <00:15.57>inside
[00:22.94]It's <00:23.37>the <00:23.71>one <00:24.14>that <00:24.55>I've
```

## JSON Input Format

The input JSON should have the following structure:
```json
[
  {"id":1,"line_id":1,"start":14.04,"end":14.04,"text":"<SOL>"},
  {"id":2,"line_id":1,"start":14.04,"end":14.45,"text":"There's"},
  {"id":3,"line_id":1,"start":14.45,"end":14.55,"text":"a"},
  ...
  {"id":9,"line_id":1,"start":18.15,"end":19.53,"text":"soul"},
  {"id":10,"line_id":1,"start":19.53,"end":19.53,"text":"<EOL>"}
]
```

- `<SOL>` - Start of line marker
- `<EOL>` - End of line marker
- `start` - Word start time in seconds
- `end` - Word end time in seconds

## Usage

### GUI Version (Recommended)

1. Open `gui.html` in a web browser
2. Drag & drop a JSON file or click to browse
3. Optionally load an audio file for sync testing
4. Click "Convert" to generate LRC
5. Download or copy the output

### Command Line

```bash
node convert.js
```

Requires `lyrics.json` in the same directory and outputs to `output.lrc`.

## Files

- `gui.html` - GUI version (open in browser)
- `convert.js` - Node.js CLI version
- `lyrics.json` - Sample input file

## Credits

Created by: Rodelio Millares  
Email: dheluxe24@gmail.com  
GitHub: github.com/localhubs
