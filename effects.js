// Default effect layout for studio.html. It loads for the Curilla art and clips
// (any image or clip whose name matches "match") until you place your own effects with E;
// your saved per-image layout always wins. "Clear" in the panel goes back to an empty layout,
// and deleting the saved layout (localStorage key "sd-fx:<name>") brings these defaults back.
//
// Positions are fractions of art/curilla-chamber.png (1672x941, same framing as the Kling loop).
// emit: t = steam | flame | glow, s = size, a = strength (1 = normal).
// No rain: it's a clear moonlit night and the window pane is open. "Embers" are a few sparks off the candles.
window.DEFAULT_FX = {
  match: /curilla-/i,
  aspect: 1672 / 941,
  fx: {
    emit: [
      { t: "flame", x: .124, y: .058, s: .5, a: .7 },   // candelabra, 5 candles
      { t: "flame", x: .145, y: .023, s: .5, a: .7 },
      { t: "flame", x: .160, y: .082, s: .5, a: .7 },
      { t: "flame", x: .176, y: .045, s: .5, a: .7 },
      { t: "flame", x: .194, y: .074, s: .5, a: .7 },
      { t: "glow",  x: .160, y: .070, s: 1.1, a: .5 },  // candelabra glow on the stone
      { t: "flame", x: .642, y: .659, s: .6, a: .8 },   // candle on the side table
      { t: "glow",  x: .642, y: .680, s: .9, a: .45 },
      { t: "steam", x: .305, y: .372, s: .6, a: .45 },  // tea cup (thin wisp on top of Kling's steam)
      { t: "glow",  x: .907, y: .132, s: .5, a: .3 },   // moon
      { t: "glow",  x: .789, y: .430, s: .3, a: .35 },  // torches on the ramparts
      { t: "glow",  x: .852, y: .436, s: .3, a: .35 },
      { t: "glow",  x: .889, y: .452, s: .3, a: .35 },
    ],
    rain: [],
  },
  settings: { dust: 45, embers: 5, snow: 0 },   // dust drifting in the window light
  // Knightsong albums: the studio adds 12 more embers and a warm gold glow from above.
  metal: { settings: { dust: 50, embers: 8 }, glow: 1.2 },
};
