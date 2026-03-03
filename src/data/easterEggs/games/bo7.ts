import type { Game } from "../types";

export const bo7: Game = {
    id: "bo7",
    name: "Call of Duty: Black Ops 7",
    shortName: "BO7",
    year: 2025,
    developer: "Treyarch",
    coverImage: "https://upload.wikimedia.org/wikipedia/en/a/a3/Call_of_Duty_Black_Ops_7_Key_Art.png",
    maps: [
      {
        id: "ashes-of-the-damned",
        name: "Ashes of the Damned",
        mainEasterEgg: {
          id: "ashes-main",
          name: "Ashes of the Damned Main Quest",
          type: "main",
          description: "The launch map and biggest round-based Zombies map in Black Ops history. Locations include Janus Towers Plaza, Vandorn Farm, Blackwater Lake, Ashwood, Exit 115, Zarya Cosmodrome, and The Fog. Complete the main quest using the Necrofluid Gauntlet wonder weapon and the Ol' Tessie wonder vehicle.",
          steps: [
            "Power the map and open key areas across the regions.",
            "Obtain the Necrofluid Gauntlet and complete the ritual steps.",
            "Use Ol' Tessie to traverse and complete the main quest. Defeat the boss to finish.",
          ],
          reward: "Achievement, story progression",
        },
        sideEasterEggs: [
          { id: "ashes-necrofluid", name: "Necrofluid Gauntlet", type: "side", description: "Wonder weapon. Obtain from quest or trials." },
          { id: "ashes-tessie", name: "Ol' Tessie", type: "side", description: "Wonder vehicle for traversal and combat." },
        ],
      },
      {
        id: "astra-malorum",
        name: "Astra Malorum",
        mainEasterEgg: {
          id: "astra-main",
          name: "Astra Malorum Main Quest",
          type: "main",
          description: "Season 1 map set at an observatory in Saturn's rings. Complete the main Easter egg using the O.S.C.A.R. sentinel robot and the LGM-1 wonder weapon.",
          steps: [
            "Power the map and open the observatory areas.",
            "Build or obtain the O.S.C.A.R. sentinel and the LGM-1 wonder weapon.",
            "Complete the ritual steps and defeat the boss to finish the main quest.",
          ],
          reward: "Achievement, story progression",
        },
        sideEasterEggs: [
          { id: "astra-oscar", name: "O.S.C.A.R. Sentinel", type: "side", description: "Robot companion for combat and quest steps." },
          { id: "astra-lgm1", name: "LGM-1", type: "side", description: "Wonder weapon. Obtain from quest or box." },
        ],
      },
      {
        id: "paradox-junction",
        name: "Paradox Junction",
        mainEasterEgg: {
          id: "paradox-main",
          name: "Paradox Junction Main Quest",
          type: "main",
          description: "Season 2 round-based map. Complete the main Easter egg by powering the map, building the wonder weapon, and defeating the boss.",
          steps: [
            "Power the map and complete objectives.",
            "Build the wonder weapon and complete the junction steps.",
            "Defeat the boss to complete the Easter egg.",
          ],
          reward: "Achievement, story progression",
        },
        sideEasterEggs: [
          { id: "paradox-wonder", name: "Wonder Weapon", type: "side", description: "Obtain the wonder weapon from quest or box." },
          { id: "paradox-side", name: "Side Easter Eggs", type: "side", description: "Complete side quests and secrets." },
        ],
      },
    ],
  };
