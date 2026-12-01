// Character skins for studio.html. The music and albums are the same for every skin.
// No URL parameter = the default skin (clips.js + effects.js, unchanged).
// ?skin=alt = the alternate character: its own still (or clips), default effects and name.
//   still  = painted key art, shown with a slow "breathing" zoom when there are no clips
//   clips  = optional Kling clips (same format as clips.js); if set, they replace the still
//   fx     = default effect layout for the still (same format as effects.js, positions are
//            fractions of the art); "match" must match the still's file name
window.SKINS = {
  default: { name: "Curilla" },
  alt: {
    name: "Claidie",
    still: "art/claidie-chamber.jpg",
    clips: [],
    fx: {
      match: /claidie-chamber/i,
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
          { t: "steam", x: .308, y: .358, s: .7, a: .8 },   // tea cup (the still has no steam motion)
          { t: "glow",  x: .907, y: .132, s: .5, a: .3 },   // moon
          { t: "glow",  x: .789, y: .430, s: .3, a: .35 },  // torches on the ramparts
          { t: "glow",  x: .852, y: .436, s: .3, a: .35 },
          { t: "glow",  x: .889, y: .452, s: .3, a: .35 },
        ],
        rain: [],
      },
      settings: { dust: 45, embers: 5, snow: 0 },
      metal: { settings: { dust: 50, embers: 8 }, glow: 1.2 },
    },
  },
};

// Pick the skin from ?skin=, then add a small Character switch at the top of the panel.
(() => {
  const params = new URLSearchParams(location.search);
  const key = window.SKINS[params.get("skin")] && params.get("skin") !== "default" ? params.get("skin") : "default";
  const skin = window.SKINS[key];
  window.SKIN = key;
  if (key !== "default") {
    if (skin.clips && skin.clips.length) window.CLIPS = skin.clips;
    else { window.CLIPS = []; window.SKIN_STILL = skin.still; }
    if (skin.fx) window.DEFAULT_FX = skin.fx;
  }
  const panel = document.querySelector(".panel");
  if (!panel) return;
  const row = document.createElement("div");
  row.className = "row"; row.style.marginBottom = "8px";
  const label = document.createElement("span"); label.textContent = "Character"; row.append(label);
  for (const k of Object.keys(window.SKINS)) {
    const b = document.createElement("button");
    b.textContent = window.SKINS[k].name;
    if (k === key) b.className = "on";
    b.onclick = () => {
      if (k === key) return;
      const p = new URLSearchParams(location.search);
      if (k === "default") p.delete("skin"); else p.set("skin", k);
      const q = p.toString();
      location.href = location.pathname + (q ? "?" + q : "") + location.hash;
    };
    row.append(b);
  }
  panel.prepend(row);
})();
