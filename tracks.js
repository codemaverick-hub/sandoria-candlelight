// Albums for studio.html. Pick one from the "Album" menu on the page.
// Local files (optional): tracks/<album>/<NN Title>.mp3. Each song plays its MP3 when the file is there, else streams from Suno.
// Order = the order the songs were made (track 1 first). Side A = take 1, Side B = take 2.
window.ALBUMS = {
  "San d'Oria Candlelight (Side A)": [
    "01 Candles in the Knight's Chamber.mp3",
    "02 Rain on the Cathedral Steps.mp3",
    "03 Ronfaure Oak Lullaby.mp3",
    "04 Vespers Bell at Dusk.mp3",
    "05 The Captain's Tea.mp3",
    "06 Gryphon Banner in the Wind.mp3",
    "07 Rampart Lanterns.mp3",
    "08 Stained Glass Moonlight.mp3",
    "09 Old Wounds, Quiet Heart.mp3",
    "10 Chateau Night Watch.mp3",
  ],
  "San d'Oria Candlelight (Side B)": [
    "01 Candles in the Knight's Chamber.mp3",
    "02 Rain on the Cathedral Steps.mp3",
    "03 Ronfaure Oak Lullaby.mp3",
    "04 Vespers Bell at Dusk.mp3",
    "05 The Captain's Tea.mp3",
    "06 Gryphon Banner in the Wind.mp3",
    "07 Rampart Lanterns.mp3",
    "08 Stained Glass Moonlight.mp3",
    "09 Old Wounds, Quiet Heart.mp3",
    "10 Chateau Night Watch.mp3",
  ],
  "San d'Oria Knightsong (Side A)": [
    "01 Oath of the Temple Knights.mp3",
    "02 Morning Drill in the Courtyard.mp3",
    "03 Ronfaure Hunt.mp3",
    "04 Cathedral Organ Prelude.mp3",
    "05 Sparring with the Prince.mp3",
    "06 Requiem for a Red Mage.mp3",
    "07 Gryphon Crest Pavane.mp3",
    "08 Lantern Procession.mp3",
    "09 Savage Blade, Gentle Hand.mp3",
    "10 Moonrise over the Spires.mp3",
  ],
  "San d'Oria Knightsong (Side B)": [
    "01 Oath of the Temple Knights.mp3",
    "02 Morning Drill in the Courtyard.mp3",
    "03 Ronfaure Hunt.mp3",
    "04 Cathedral Organ Prelude.mp3",
    "05 Sparring with the Prince.mp3",
    "06 Requiem for a Red Mage.mp3",
    "07 Gryphon Crest Pavane.mp3",
    "08 Lantern Procession.mp3",
    "09 Savage Blade, Gentle Hand.mp3",
    "10 Moonrise over the Spires.mp3",
  ],
};

window.TRACKS = [];

// Suno song ids, same order as ALBUMS (track 01 first). With no local MP3s, studio.html streams these
// through Suno's embedded player (works for signed-out visitors too). sec = length, used to auto-advance.
window.SUNO = {
  "San d'Oria Candlelight (Side A)": [
    { title: "Candles in the Knight's Chamber", id: "847786b7-c69d-4f9e-8047-b2d8077a7bad", sec: 163 },
    { title: "Rain on the Cathedral Steps", id: "e601dd8f-bf8c-409d-a332-bfd4069c8ff0", sec: 197 },
    { title: "Ronfaure Oak Lullaby", id: "7d298d85-4463-49c5-8934-30054571a14d", sec: 188 },
    { title: "Vespers Bell at Dusk", id: "bd6831ef-bbfa-402d-a0d5-4010c570b7b3", sec: 194 },
    { title: "The Captain's Tea", id: "fa76b5ce-9892-4329-9d98-219aa215e85f", sec: 146 },
    { title: "Gryphon Banner in the Wind", id: "aa700ae1-9749-49c9-8946-d0e442415b5b", sec: 203 },
    { title: "Rampart Lanterns", id: "fc3c35eb-1815-40b1-88d2-1aa2940a8fc7", sec: 177 },
    { title: "Stained Glass Moonlight", id: "5a2cf557-2477-43d0-8d2f-c240bc2b0b0c", sec: 202 },
    { title: "Old Wounds, Quiet Heart", id: "109cade6-35c6-46b1-a2ec-6de30d9b23e7", sec: 188 },
    { title: "Chateau Night Watch", id: "618897ce-6b2f-4bcd-b04a-13e2a0c3da71", sec: 169 },
  ],
  "San d'Oria Candlelight (Side B)": [
    { title: "Candles in the Knight's Chamber", id: "9b0dcb53-f679-4759-879a-201007ac1aa9", sec: 179 },
    { title: "Rain on the Cathedral Steps", id: "3a36def1-54f8-470c-9023-b836d5f18d22", sec: 190 },
    { title: "Ronfaure Oak Lullaby", id: "6d39d47d-70df-4c01-b0ef-fe004f4255a8", sec: 187 },
    { title: "Vespers Bell at Dusk", id: "6ae9c4f5-205c-43d0-998c-a221d1b954a2", sec: 182 },
    { title: "The Captain's Tea", id: "18aaf7e1-c971-4426-8a08-40f203ed7d5d", sec: 77 },
    { title: "Gryphon Banner in the Wind", id: "4f7fde17-6d77-4674-84b5-ecef078b858b", sec: 190 },
    { title: "Rampart Lanterns", id: "b7917b86-c4da-4c39-8f31-fa533ca114b6", sec: 188 },
    { title: "Stained Glass Moonlight", id: "2ab79bef-0422-48d2-8dd5-c19e7fbe24cb", sec: 194 },
    { title: "Old Wounds, Quiet Heart", id: "4c4a9fce-f8c1-42cd-b7c5-bc7afe60b946", sec: 188 },
    { title: "Chateau Night Watch", id: "1dd74d35-820c-47b6-8c3d-7945fe1b347b", sec: 184 },
  ],
  "San d'Oria Knightsong (Side A)": [
    { title: "Oath of the Temple Knights", id: "57ae940a-f91e-495e-9514-7f8bff2d09ae", sec: 188 },
    { title: "Morning Drill in the Courtyard", id: "7e853efe-fdab-40e6-99c8-3ff2c2a7b53d", sec: 91 },
    { title: "Ronfaure Hunt", id: "c8b8a6de-238a-49f4-9908-2a593478247e", sec: 153 },
    { title: "Cathedral Organ Prelude", id: "8c4247d2-db30-43ef-a5a4-0bcd6a9c9295", sec: 183 },
    { title: "Sparring with the Prince", id: "20169a9f-ac88-4c35-ad6f-7e55bb62374d", sec: 104 },
    { title: "Requiem for a Red Mage", id: "28abb182-b99d-4baf-916f-31e3c2235092", sec: 207 },
    { title: "Gryphon Crest Pavane", id: "0d2f0f30-6053-4a20-8e55-b65a45633f28", sec: 142 },
    { title: "Lantern Procession", id: "a5162cf4-a452-41ae-acd5-643acd5def2d", sec: 180 },
    { title: "Savage Blade, Gentle Hand", id: "c98fd8a7-54a8-4039-9ba2-feeff004f8e7", sec: 203 },
    { title: "Moonrise over the Spires", id: "038cd33f-1ea6-4684-9237-6bfde98f7868", sec: 150 },
  ],
  "San d'Oria Knightsong (Side B)": [
    { title: "Oath of the Temple Knights", id: "aebf9a2b-8fb4-46e9-8a10-b6839e29c8c7", sec: 213 },
    { title: "Morning Drill in the Courtyard", id: "0c44218f-caf9-4851-b048-95e6e3bf285b", sec: 105 },
    { title: "Ronfaure Hunt", id: "d19e39cc-142c-4306-b3f7-d25a1988285e", sec: 149 },
    { title: "Cathedral Organ Prelude", id: "00d0bb80-8585-4562-ad20-cb351cc7b295", sec: 193 },
    { title: "Sparring with the Prince", id: "618d7b5c-a72d-4ffd-abad-68c3342e0a54", sec: 101 },
    { title: "Requiem for a Red Mage", id: "0dd3877e-f74f-48e4-a127-aca92ab38ebb", sec: 209 },
    { title: "Gryphon Crest Pavane", id: "d46aaed9-5c44-4a46-80e2-8962afda60f7", sec: 157 },
    { title: "Lantern Procession", id: "9b7f47de-b0af-4656-b419-f42c9332935b", sec: 120 },
    { title: "Savage Blade, Gentle Hand", id: "496667f9-c87c-4edc-b90a-d40f20222277", sec: 167 },
    { title: "Moonrise over the Spires", id: "fc4e15bf-d2b1-44e6-9f1f-740169403605", sec: 175 },
  ],
};

// Private Suno playlists for each album (checked 2026-12-01: 10 songs each, album order).
window.SUNO_PLAYLISTS = {
  "San d'Oria Candlelight (Side A)": "faca30bf-17cb-472f-a229-142c5feaf017",
  "San d'Oria Candlelight (Side B)": "051c0968-0261-419f-82d4-1d5474323930",
  "San d'Oria Knightsong (Side A)": "6fb56c01-35dc-4714-8351-66dbd2725d61",
  "San d'Oria Knightsong (Side B)": "3e3c3d6d-cbd1-4d02-b292-fce4ef1b60f3",
};
