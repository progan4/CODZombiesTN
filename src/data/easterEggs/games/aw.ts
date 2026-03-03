import type { Game } from "../types";

export const aw: Game = {
    id: "advanced-warfare",
    name: "Call of Duty: Advanced Warfare",
    shortName: "AW",
    year: 2014,
    developer: "Sledgehammer",
    coverImage: "https://static.wikia.nocookie.net/callofduty/images/1/1b/Call_of_Duty_Advanced_Warfare_cover.jpg/revision/latest/scale-to-width-down/1000?cb=20190303204428",
    maps: [
      {
        id: "outbreak-aw",
        name: "Outbreak",
        image: "https://static.wikia.nocookie.net/callofduty/images/d/db/Outbreak_Environment_AW.jpg/revision/latest?cb=20150116235718",
        mainEasterEgg: {
          id: "outbreak-aw-main",
          name: "Outbreak Main Quest",
          type: "main",
          description: "Exo Zombies. Complete the main quest using exo abilities.",
          steps: [
            "Power the map and collect parts",
            "Build the weapon and complete the sequence",
            "Finish the main quest",
          ],
          reward: "Achievement",
        },
        sideEasterEggs: [
          { id: "outbreak-aw-exo", name: "Exo Abilities", type: "side", description: "Use exo suit abilities and upgrades." },
        ],
      },
      {
        id: "infection",
        name: "Infection",
        image:
          "https://static.wikia.nocookie.net/callofduty/images/2/2e/Infection_environment_AW.jpg/revision/latest/scale-to-width-down/1200?cb=20150318181252",
        mainEasterEgg: {
          id: "infection-main",
          name: "Infection Main Quest",
          type: "main",
          description: "Exo Zombies. Complete the main quest by powering the map, collecting parts, and defeating the boss. Use exo abilities to navigate and survive.",
          steps: [
            "Power the map and collect parts for the wonder weapon.",
            "Build the weapon and complete the sequence steps.",
            "Defeat the boss and finish the main quest.",
          ],
          reward: "Achievement",
        },
        sideEasterEggs: [
          { id: "infection-exo", name: "Exo Upgrades", type: "side", description: "Upgrade exo suit abilities for survival and movement." },
        ],
      },
      {
        id: "carrier",
        name: "Carrier",
        image: "https://static.wikia.nocookie.net/callofduty/images/b/bd/Carrier_Ingame_Icon_AW.jpg/revision/latest?cb=20180805025428",
        mainEasterEgg: {
          id: "carrier-main",
          name: "Carrier Main Quest",
          type: "main",
          description: "Exo Zombies on a carrier ship. Complete the main quest by powering the ship, building the wonder weapon, and defeating the boss.",
          steps: [
            "Power the carrier and open key areas.",
            "Build the wonder weapon and complete the quest steps.",
            "Defeat the boss to complete the Easter egg.",
          ],
          reward: "Achievement",
        },
        sideEasterEggs: [
          { id: "carrier-exo", name: "Exo Abilities", type: "side", description: "Use exo abilities to traverse the carrier." },
        ],
      },
      {
        id: "descent",
        name: "Descent",
        image: "https://cdnb.artstation.com/p/assets/images/images/023/383/833/large/david-hauptman-dhauptman-aw-descent-002.jpg?1579026723",
        mainEasterEgg: {
          id: "descent-main",
          name: "Descent Main Quest",
          type: "main",
          description: "Exo Zombies finale. Complete the main quest in the underground facility. Build the weapon, complete the steps, and defeat the boss to finish the Exo Zombies story.",
          steps: [
            "Power the facility and collect parts.",
            "Build the wonder weapon and complete the sequence.",
            "Defeat the boss and complete the main quest.",
          ],
          reward: "Achievement, Exo Zombies story conclusion",
        },
        sideEasterEggs: [
          { id: "descent-exo", name: "Exo Upgrades", type: "side", description: "Upgrade exo abilities for the final map." },
        ],
      },
    ],
  };
