THE BLACK HOLE PALACE — Updated browser game project

FILES
- index.html: game page
- style.css: visual design and responsive layout
- game.js: story, characters, portrait puzzle, hints, quiz, rescue and boss encounter
- assets/: character art and haunted mansion background

RUN
1. Extract the ZIP.
2. Keep index.html, style.css, game.js and the assets folder together.
3. Open index.html in a modern browser.

PORTRAIT PUZZLE
- Tap one tile, then another tile to swap them. Tiles do not slide.
- Arrange 1, 2, 3 / 4, 5, 6 / 7, 8, empty.
- The empty square is 0.
- Three hints are available. A hint tells you the next useful swap but does not perform it.
- The Continue button unlocks only after the puzzle is solved.

CONTROLS
- Story choices are selected by tapping/clicking buttons.
- Keyboard arrows/WASD and on-screen directional controls are placeholders for future free-roam movement.

NOTE
This is a browser-playable prototype, not an Android APK. The character images are static art, not animated sprite sheets. To make an APK, package the web project using Android WebView or Capacitor and test on devices.

LATEST UPDATE:
- Fixed the game screen vertical scrolling so the puzzle Continue button is visible after solving.
- Added the Portrait Witch image to Challenge 1.
- Challenge 2 now has exactly three general-knowledge questions.
- Wrong quiz options can be retried; all three answers must be correct to continue to the rescue and final escape sequence.
