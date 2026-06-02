TECHFEST IIT BOMBAY — Assets: Fonts
=====================================

Drop local custom font files here if self-hosting instead of using Google Fonts CDN.

Recommended font files (download from Google Fonts or fontsquirrel.com):
  Orbitron-Regular.woff2
  Orbitron-Bold.woff2
  Orbitron-ExtraBold.woff2
  Rajdhani-Regular.woff2
  Rajdhani-SemiBold.woff2
  Rajdhani-Bold.woff2
  SpaceGrotesk-Regular.woff2
  SpaceGrotesk-Medium.woff2
  SpaceGrotesk-SemiBold.woff2

To activate, add @font-face blocks at the TOP of css/style.css
BEFORE the existing :root {} block:

  @font-face {
    font-family: 'Orbitron';
    src: url('../assets/fonts/Orbitron-Bold.woff2') format('woff2');
    font-weight: 700;
    font-display: swap;
  }

Then remove the Google Fonts <link> tags from index.html.

Benefits of self-hosting:
  ✓ Works offline / without internet
  ✓ Faster local development
  ✓ Better privacy (no third-party requests)
