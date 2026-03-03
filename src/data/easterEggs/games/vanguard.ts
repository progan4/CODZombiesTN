import type { Game } from "../types";

export const vanguard: Game = {
    id: "vanguard",
    name: "Call of Duty: Vanguard",
    shortName: "Vanguard",
    year: 2021,
    developer: "Sledgehammer",
    coverImage: "https://upload.wikimedia.org/wikipedia/en/0/06/Call_of_Duty_Vanguard_cover_art.jpg",
    maps: [
      {
        id: "der-anfang",
        name: "Der Anfang",
        mainEasterEgg: {
          id: "der-anfang-main",
          name: "Der Anfang Main Quest",
          type: "main",
          description: "Objective-based zombies. Complete the main quest across the hub and portals.",
          steps: [
            "Complete objectives in each region",
            "Build the wonder weapon and defeat the boss",
            "Finish the main quest",
          ],
          reward: "Achievement, story progression",
        },
        sideEasterEggs: [
          { id: "der-anfang-wonder", name: "Wonder Weapon", type: "side", description: "Obtain the wonder weapon from trials or objectives." },
        ],
      },
      {
        id: "terra-maledicta",
        name: "Terra Maledicta",
        mainEasterEgg: {
          id: "terra-main",
          name: "Terra Maledicta Main Quest",
          type: "main",
          description: "Objective-based map. Complete the main quest by finishing objectives in the hub and portals, building the wonder weapon, and defeating the boss.",
          steps: [
            "Complete objectives in each region and portal.",
            "Build the wonder weapon and complete the ritual steps.",
            "Defeat the boss to complete the Easter egg.",
          ],
          reward: "Achievement, story progression",
        },
        sideEasterEggs: [
          { id: "terra-wonder", name: "Wonder Weapon", type: "side", description: "Obtain the wonder weapon from trials or objectives." },
          { id: "terra-objectives", name: "Objectives", type: "side", description: "Complete side objectives for rewards." },
        ],
      },
      {
        id: "shi-no-numa-vanguard",
        name: "Shi No Numa",
        mainEasterEgg: {
          id: "snn-vanguard-main",
          name: "Shi No Numa Main Quest",
          type: "main",
          description: "Round-based Shi No Numa in Vanguard. Complete the main quest by powering the map, building the wonder weapon, and defeating the boss. Uses the classic swamp layout with new mechanics.",
          steps: [
            "Power the map and open key areas.",
            "Build the wonder weapon and complete the ritual steps.",
            "Defeat the boss to complete the Easter egg.",
          ],
          reward: "Achievement, story progression",
        },
        sideEasterEggs: [
          { id: "snn-vanguard-wonder", name: "Wonder Weapon", type: "side", description: "Obtain the wonder weapon from the box or quest." },
          { id: "snn-vanguard-radios", name: "Radios", type: "side", description: "Listen to radios for story and hints." },
        ],
      },
      {
        id: "the-archon",
        name: "The Archon",
        mainEasterEgg: {
          id: "the-archon-main",
          name: "The Archon Main Quest",
          type: "main",
          description: "Final Vanguard round-based Zombies map set in a Dark Aether temple. Complete the main quest by powering the map, building the wonder weapon, and defeating Kortifex in the boss fight.",
          steps: [
            "Power the map and open the temple and surrounding areas.",
            "Build or obtain the wonder weapon and complete the ritual and crystal steps.",
            "Enter the boss arena and defeat Kortifex to complete the Easter egg.",
          ],
          reward: "Achievement, Vanguard Zombies story conclusion",
        },
        sideEasterEggs: [
          {
            id: "the-archon-wonder",
            name: "Wonder Weapon",
            type: "side",
            description: "Obtain and upgrade the map's wonder weapon for use in the main quest and boss fight.",
          },
          {
            id: "the-archon-runes",
            name: "Runes and Rituals",
            type: "side",
            description: "Complete rune and ritual side objectives for rewards and story details.",
          },
        ],
      },
    ],
  };
