// Background clip sequence for studio.html. It plays top to bottom, then starts over.
// "repeat" = how many times that clip plays before moving on (each loop is 5 s).
// Clips that don't exist yet are skipped. You can also drop several clips on the page at once.
// Seconds of crossfade between clips, to hide small mismatches at the joins (0 = hard cut).
// Check the joins with:  python check-clips.py
window.CLIP_XFADE = 0.4;
window.CLIPS = [
  { src: "art/curilla-chamber-loop.mp4", repeat: 1 },   // pose A: sipping tea, swaying to the music
  // Optional later (same idea as Bastok's pose B): add a second pose and the two transitions.
  // { src: "art/curilla-a-to-b.mp4",      repeat: 1 },
  // { src: "art/curilla-pose-b-loop.mp4", repeat: 8 },
  // { src: "art/curilla-b-to-a.mp4",      repeat: 1 },
];
