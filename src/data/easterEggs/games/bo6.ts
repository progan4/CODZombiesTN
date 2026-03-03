import type { Game } from "../types";

export const bo6: Game = {
    id: "bo6",
    name: "Call of Duty: Black Ops 6",
    shortName: "BO6",
    year: 2024,
    developer: "Treyarch",
    maps: [
      {
        id: "liberty-falls",
        name: "Liberty Falls",
        image: "https://static.wikia.nocookie.net/callofduty/images/b/bb/LibertyFalls_AARSummary_Background_BO6.png/revision/latest?cb=20241028192735",
        mainEasterEgg: {
          id: "liberty-main",
          name: "Liberty Falls Main Quest",
          type: "main",
          description: "Round-based BO6 zombies. Complete the main Easter egg quest.",
          steps: [
            "Power the map and complete objectives",
            "Build the wonder weapon and defeat the boss",
            "Finish the main quest",
          ],
          reward: "Achievement, story progression",
        },
        sideEasterEggs: [
          { id: "liberty-side", name: "Side Easter Eggs", type: "side", description: "Complete side quests and secrets." },
        ],
      },
      {
        id: "terminus",
        name: "Terminus",
        image: "https://static.wikia.nocookie.net/callofduty/images/6/6e/Terminus_AARSummary_Background_BO6.png/revision/latest?cb=20241028192737",
        mainEasterEgg: {
          id: "terminus-main",
          name: "Terminus Main Quest",
          type: "main",
          description: "Round-based map set at a remote Project Janus research facility. Complete the main Easter egg quest by powering the map, building the wonder weapon, and defeating the boss.",
          steps: [
            "Power the map and complete objectives at the facility.",
            "Build the wonder weapon and complete the Janus steps.",
            "Defeat the boss to finish the main quest.",
          ],
          reward: "Achievement, story progression",
        },
        sideEasterEggs: [
          { id: "terminus-wonder", name: "Wonder Weapon", type: "side", description: "Obtain the map's wonder weapon from quest or box." },
          { id: "terminus-side", name: "Side Easter Eggs", type: "side", description: "Complete side quests and secrets." },
        ],
      },
      {
        id: "citadelle-des-morts",
        name: "Citadelle des Morts",
        mainEasterEgg: {
          id: "citadelle-main",
          name: "Citadelle des Morts Main Quest",
          type: "main",
          description: "Post-launch round-based map. Complete the main Easter egg in the citadel by powering the map, building the wonder weapon, and defeating the boss.",
          steps: [
            "Power the map and open key areas.",
            "Build the wonder weapon and complete the ritual steps.",
            "Defeat the boss to complete the Easter egg.",
          ],
          reward: "Achievement, story progression",
        },
        sideEasterEggs: [
          { id: "citadelle-wonder", name: "Wonder Weapon", type: "side", description: "Obtain the wonder weapon from quest or box." },
          { id: "citadelle-side", name: "Side Easter Eggs", type: "side", description: "Complete side quests and secrets." },
        ],
      },
      {
        id: "the-tomb",
        name: "The Tomb",
        image:
          "https://preview.redd.it/the-tomb-easter-egg-hunt-general-map-discussion-v0-q5dh4piwhife1.jpg?width=1920&format=pjpg&auto=webp&s=c735fb3e11b34e0df9e7ea215ac986ca51a98201",
        mainEasterEgg: {
          id: "the-tomb-main",
          name: "The Tomb Main Quest",
          type: "main",
          description: "Post-launch round-based map. Complete the main Easter egg by powering the map, building the wonder weapon, and defeating the boss.",
          steps: [
            "Power the map and complete objectives.",
            "Build the wonder weapon and complete the tomb steps.",
            "Defeat the boss to finish the main quest.",
          ],
          reward: "Achievement, story progression",
        },
        sideEasterEggs: [
          { id: "the-tomb-wonder", name: "Wonder Weapon", type: "side", description: "Obtain the wonder weapon from quest or box." },
          { id: "the-tomb-side", name: "Side Easter Eggs", type: "side", description: "Complete side quests and secrets." },
        ],
      },
      {
        id: "shattered-veil",
        name: "Shattered Veil",
        mainEasterEgg: {
          id: "shattered-veil-main",
          name: "Shattered Veil Main Quest",
          type: "main",
          description: "Round-based map set at Colton Hall, an old manor house with a T-Rex exhibit. Complete the main Easter egg by powering the map, building the wonder weapon, and defeating the boss.",
          steps: [
            "Power the map and open Colton Hall areas.",
            "Build the wonder weapon and complete the manor steps.",
            "Defeat the boss to complete the Easter egg.",
          ],
          reward: "Achievement, story progression",
        },
        sideEasterEggs: [
          { id: "shattered-veil-wonder", name: "Wonder Weapon", type: "side", description: "Obtain the wonder weapon from quest or box." },
          { id: "shattered-veil-trex", name: "T-Rex Exhibit", type: "side", description: "Explore the T-Rex exhibit for secrets and rewards." },
        ],
      },
      {
        id: "reckoning",
        name: "Reckoning",
        image: "https://static.wikia.nocookie.net/callofduty/images/b/b9/Reckoning_LobbyScreen_BO6.jpg/revision/latest/scale-to-width-down/1200?cb=20250810235458",
        mainEasterEgg: {
          id: "reckoning-main",
          name: "Reckoning Main Quest",
          type: "main",
          description: "The sixth and final BO6 map, set in Janus Towers—the largest Zombies map in the game. Discover Maxis' fate and choose between two endings. Complete the main Easter egg by powering the map, building the wonder weapon, and defeating the boss.",
          steps: [
            "Power the map and navigate Janus Towers.",
            "Build the wonder weapon and complete the tower steps.",
            "Reach the finale, discover Maxis' fate, and choose your ending to complete the Easter egg.",
          ],
          reward: "Achievement, story conclusion, two possible endings",
        },
        sideEasterEggs: [
          { id: "reckoning-wonder", name: "Wonder Weapon", type: "side", description: "Obtain the wonder weapon from quest or box." },
          { id: "reckoning-endings", name: "Dual Endings", type: "side", description: "Complete the quest to unlock both ending choices." },
        ],
      },
    ],
  };
