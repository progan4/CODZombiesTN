import type { Game } from "../types";

export const wwii: Game = {
    id: "wwii",
    name: "Call of Duty: WWII",
    shortName: "WWII",
    year: 2017,
    developer: "Sledgehammer",
    coverImage: "https://upload.wikimedia.org/wikipedia/en/1/18/Call_of_Duty_WWII_Cover_Art.jpg",
    maps: [
      {
        id: "the-final-reich",
        name: "The Final Reich",
        image: "https://static.wikia.nocookie.net/callofduty/images/f/f4/The_Final_Reich_Menu_Icon_WWII.png/revision/latest?cb=20260222051105",
        mainEasterEgg: {
          id: "tfr-main",
          name: "The Final Reich Main Quest",
          type: "main",
          description: "Mittelberg. Complete the battery and pest steps to defeat the boss.",
          steps: [
            "Power the map and complete the battery steps",
            "Build the Tesla Gun and defeat the pest",
            "Complete the main quest",
          ],
          reward: "Achievement, story progression",
        },
        sideEasterEggs: [
          { id: "tfr-tesla", name: "Tesla Gun", type: "side", description: "Build the Tesla Gun wonder weapon." },
          { id: "tfr-mods", name: "Tesla Mods", type: "side", description: "Upgrade the Tesla Gun with mods." },
        ],
      },
      {
        id: "the-darkest-shore",
        name: "The Darkest Shore",
        image: "https://static.wikia.nocookie.net/callofduty/images/e/eb/The_Darkest_Shore_icon_WWII.png/revision/latest?cb=20260222051005",
        mainEasterEgg: {
          id: "tds-main",
          name: "The Darkest Shore Main Quest",
          type: "main",
          description: "Complete the main quest on the island by powering the map, building the Tesla Gun variant, and defeating the pest boss. Use the bunkers and the beach for steps.",
          steps: [
            "Power the map and complete the battery steps.",
            "Build the Tesla Gun and complete the pest ritual steps.",
            "Defeat the pest boss to complete the Easter egg.",
          ],
          reward: "Achievement, story progression",
        },
        sideEasterEggs: [
          { id: "tds-tesla", name: "Tesla Gun", type: "side", description: "Build the Tesla Gun variant for this map." },
          { id: "tds-pest", name: "Pest", type: "side", description: "Deal with the pest enemies for quest steps." },
        ],
      },
      {
        id: "the-shadowed-throne",
        name: "The Shadowed Throne",
        image: "https://static.wikia.nocookie.net/callofduty/images/2/2b/The_Shadowed_Throne_Loading_Screen_WWII.jpg/revision/latest?cb=20180726050335",
        mainEasterEgg: {
          id: "tst-main",
          name: "The Shadowed Throne Main Quest",
          type: "main",
          description: "Complete the main quest in Berlin by powering the map, building the Tesla Gun, and defeating the boss. Use the cathedral and the streets for steps.",
          steps: [
            "Power the map and complete the battery and ritual steps.",
            "Build the Tesla Gun and upgrade it.",
            "Defeat the boss to complete the Easter egg.",
          ],
          reward: "Achievement, story progression",
        },
        sideEasterEggs: [
          { id: "tst-tesla", name: "Tesla Gun", type: "side", description: "Build the Tesla Gun wonder weapon." },
          { id: "tst-boss", name: "Boss Fight", type: "side", description: "Prepare for the boss fight with the Tesla and mods." },
        ],
      },
      {
        id: "the-tortured-path",
        name: "The Tortured Path",
        image: "https://gameranx.com/wp-content/uploads/2018/06/CALL-OF-DUTY-WW2-Zombies-The-Tortured-Path-Trailer-NEW-2018.mp4_000024045-700x394.jpg",
        mainEasterEgg: {
          id: "ttp-main",
          name: "The Tortured Path Main Quest",
          type: "main",
          description: "Objective-based map set across three chapters. Complete the main quest by finishing objectives in each region and defeating the boss. Uses the same Tesla and battery mechanics.",
          steps: [
            "Complete objectives in each chapter of the Tortured Path.",
            "Build the Tesla Gun and complete the ritual steps.",
            "Defeat the final boss to complete the Easter egg.",
          ],
          reward: "Achievement, story progression",
        },
        sideEasterEggs: [
          { id: "ttp-tesla", name: "Tesla Gun", type: "side", description: "Build and upgrade the Tesla Gun across the chapters." },
          { id: "ttp-objectives", name: "Objectives", type: "side", description: "Complete side objectives for rewards." },
        ],
      },
      {
        id: "the-frozen-dawn",
        name: "The Frozen Dawn",
        image: "https://static.wikia.nocookie.net/callofduty/images/e/e4/The_Frozen_Dawn_Menu_Icon_WWII.png/revision/latest?cb=20260222051204",
        mainEasterEgg: {
          id: "tfd-main",
          name: "The Frozen Dawn Main Quest",
          type: "main",
          description: "Complete the final WWII Zombies main quest by powering the map, building the Tesla Gun, and defeating the boss. The Frozen Dawn concludes the Darkest Shore story.",
          steps: [
            "Power the map and complete the battery and ritual steps.",
            "Build the Tesla Gun and complete the upgrade steps.",
            "Defeat the boss to complete the Easter egg and the WWII Zombies story.",
          ],
          reward: "Achievement, WWII Zombies story conclusion",
        },
        sideEasterEggs: [
          { id: "tfd-tesla", name: "Tesla Gun", type: "side", description: "Build the Tesla Gun wonder weapon." },
          { id: "tfd-upgrades", name: "Tesla Upgrades", type: "side", description: "Upgrade the Tesla Gun with mods for the boss fight." },
        ],
      },
    ],
  };
