// Residents (character skins) for studio.html. The music and albums are the same for every resident.
// Each entry is self-contained: name, era, still/clips and effect layout. To move a resident to another
// studio, move its entry plus its art/ still (and clips), then update the hub's studios.js.
//   key     = the resident id used in ?skin=<id> (the first entry, "default", is the main look: no parameter)
//   era     = "present" or "past" (Crystal War era; shows a small "CW" tag on the picker)
//   aliases = other ?skin= values that open this resident (old "?skin=alt" links)
//   still   = painted key art, shown with a slow "breathing" zoom when there are no clips
//   clips   = optional Kling clips (same format as clips.js); if set, they replace the still
//   fx      = default effect layout for the still (same format as effects.js, positions are
//             fractions of the art); "match" must match the still's file name
window.SKINS = {
  default: { name: "Curilla", era: "present" },
  claidie: {
    name: "Claidie", era: "present", aliases: ["alt"],
    still: "art/claidie-chamber-v2.jpg",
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

// --- residents engine v2 (same in every studio) ---
// Picks the resident from ?skin=<id> (an entry key, its id, or one of its aliases; "alt" keeps old links working),
// then adds a "Who's home" picker at the top of the panel: pills that scroll sideways, arrows when there are 3+.
(() => {
  const S = window.SKINS, keys = Object.keys(S);
  const want = (new URLSearchParams(location.search).get("skin") || "").toLowerCase();
  const key = keys.find((k) => k === want || (S[k].id || "") === want || (S[k].aliases || []).includes(want)) || "default";
  const skin = S[key];
  window.SKIN = key; window.RESIDENT = skin;
  if (key !== "default") {
    if (skin.clips && skin.clips.length) window.CLIPS = skin.clips;
    else { window.CLIPS = []; window.SKIN_STILL = skin.still; }
    if (skin.fx) window.DEFAULT_FX = skin.fx;
  }
  const panel = document.querySelector(".panel");
  if (!panel || keys.length < 2) return;
  const css = document.createElement("style");
  css.textContent = `
  .residents { display: flex; align-items: center; gap: 6px; margin-bottom: 8px; min-width: 0; }
  .residents > span { flex: none; }
  .residents .strip { display: flex; gap: 6px; overflow-x: auto; scroll-snap-type: x proximity; scrollbar-width: none;
    overscroll-behavior-x: contain; flex: 1 1 0; min-width: 0; -webkit-mask-image: linear-gradient(90deg, transparent, #000 10px, #000 calc(100% - 10px), transparent); mask-image: linear-gradient(90deg, transparent, #000 10px, #000 calc(100% - 10px), transparent); padding: 0 6px; }
  .residents .strip::-webkit-scrollbar { display: none; }
  .residents .strip button { flex: none; white-space: nowrap; scroll-snap-align: center; }
  .residents .era { font-size: .78em; opacity: .7; margin-left: 4px; }
  .residents .arrow { flex: none; padding-left: 8px; padding-right: 8px; }
  .residents button { touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
  @media (max-width: 760px), (pointer: coarse) { .residents { flex-wrap: wrap; } .residents > span { flex-basis: 100%; } }`;
  document.head.append(css);
  const go = (k) => {
    if (k === key) return;
    const p = new URLSearchParams(location.search);
    if (k === "default") p.delete("skin"); else p.set("skin", S[k].id || k);
    const q = p.toString();
    location.href = location.pathname + (q ? "?" + q : "") + location.hash;
  };
  const row = document.createElement("div"); row.className = "residents";
  const label = document.createElement("span"); label.textContent = "Who's home"; row.append(label);
  const strip = document.createElement("div"); strip.className = "strip";
  strip.setAttribute("role", "group"); strip.setAttribute("aria-label", "Who's home");
  let onBtn = null;
  for (const k of keys) {
    const b = document.createElement("button"); b.type = "button";
    b.textContent = S[k].name;
    if (S[k].era === "past") {
      const e = document.createElement("span"); e.className = "era"; e.textContent = "CW";
      b.title = S[k].name + " (Crystal War era)"; b.append(e);
    }
    if (k === key) { b.className = "on"; b.setAttribute("aria-pressed", "true"); onBtn = b; }
    b.onclick = () => go(k);
    strip.append(b);
  }
  if (keys.length > 3) {
    const i = keys.indexOf(key);
    const mk = (txt, d, lab) => { const b = document.createElement("button"); b.type = "button"; b.className = "arrow";
      b.textContent = txt; b.setAttribute("aria-label", lab); b.onclick = () => go(keys[(i + d + keys.length) % keys.length]); return b; };
    row.append(mk("‹", -1, "Previous resident"), strip, mk("›", 1, "Next resident"));
  } else row.append(strip);
  panel.prepend(row);
  if (onBtn) requestAnimationFrame(() => { strip.scrollLeft = onBtn.offsetLeft - strip.offsetLeft - (strip.clientWidth - onBtn.offsetWidth) / 2; });
})();
