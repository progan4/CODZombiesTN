import type { Game } from "../types";

export const bocw: Game = {
    id: "cold-war",
    name: "Call of Duty: Black Ops Cold War",
    shortName: "BOCW",
    year: 2020,
    developer: "Treyarch",
    coverImage: "https://upload.wikimedia.org/wikipedia/en/3/31/BOCW_Cover_Art.jpg",
    maps: [
      {
        id: "die-maschine",
        name: "Die Maschine",
        image: "https://callofdutymaps.com/wp-content/uploads/Die-Maschine-1.jpg",
        mainEasterEgg: {
          id: "dm-main",
          name: "Die Maschine Main Quest",
          type: "main",
          description: "Die Maschine's main Easter egg takes place in the bunker and the Dark Aether. Power the map and use the portal to enter the Dark Aether. Collect the three DIE shockwave parts (one in the Dark Aether, others in the bunker or the yard), build the DIE Machine at the workbench, and upgrade it using the upgrade steps (crystals and the machine in the Dark Aether). Defeat the Megaton (split it with the DIE or explosives, then kill both halves) and complete the rift-closing steps: place the canister, activate the machine, and close the rift to finish the quest.",
          steps: [
            "Power the map and open the portal to the Dark Aether (in the yard or the bunker). Enter the Dark Aether to access the other dimension.",
            "Collect the three DIE shockwave parts: one part is in the Dark Aether (often in the tunnel or the machine room), the other two in the main world (bunker, yard). Return to the workbench and build the DIE Machine.",
            "Upgrade the DIE: use the Aetherium crystals and the upgrade machine in the Dark Aether. Follow the prompts to apply the upgrade (e.g. ice, fire, or electric variant).",
            "Defeat the Megaton: the Megaton splits into two when damaged enough. Use the DIE Machine or explosives to split it, then kill both halves. You may need to do this multiple times during the quest.",
            "Close the rift: place the canister at the correct location, activate the machine (often in the bunker or the portal room), and complete the final step to close the rift and earn the achievement.",
          ],
          reward: "Achievement, story progression",
        },
        sideEasterEggs: [
          {
            id: "dm-die",
            name: "DIE Machine",
            type: "side",
            description: "The DIE Machine is built from three shockwave parts found in the bunker and the Dark Aether. Build it at the workbench and upgrade it in the Dark Aether using Aetherium crystals. It has multiple variants (base, ice, fire, electric) and is essential for the main quest and the Megaton.",
          },
        ],
      },
      {
        id: "firebase-z",
        name: "Firebase Z",
        image: "https://callofdutymaps.com/wp-content/uploads/firebase-z-1.jpg",
        mainEasterEgg: {
          id: "fbz-main",
          name: "Firebase Z Main Quest",
          type: "main",
          description: "Complete the main quest on the Vietnam base by powering the map, building the RAI K-84, and defeating the Orda boss. Use the portal to the Dark Aether and complete the mimic and reactor steps.",
          steps: [
            "Power the map and open the portal to the Dark Aether. Collect the RAI K-84 parts.",
            "Build the RAI K-84 at the workbench and complete the upgrade steps.",
            "Complete the reactor and the Orda steps. Defeat the Orda boss to finish the Easter egg.",
          ],
          reward: "Achievement, story progression",
        },
        sideEasterEggs: [
          { id: "fbz-rai-k84", name: "RAI K-84", type: "side", description: "Build the RAI K-84 wonder weapon from parts. Essential for main quest and Orda." },
          { id: "fbz-orda", name: "Orda", type: "side", description: "Defeat the Orda boss that spawns during the main quest." },
        ],
      },
      {
        id: "mauer-der-toten",
        name: "Mauer der Toten",
        image: "https://callofdutymaps.com/wp-content/uploads/Mauer-der-toten-2.jpg",
        mainEasterEgg: {
          id: "mdt-main",
          name: "Mauer der Toten Main Quest",
          type: "main",
          description: "Complete the main quest in Berlin by building the CRBR-S wonder weapon, completing the Klaus and reactor steps, and defeating the boss. Use the street and the underground for steps.",
          steps: [
            "Power the map and build Klaus the robot. Collect the CRBR-S parts.",
            "Build the CRBR-S and complete the reactor and fuse steps.",
            "Defeat the boss to complete the Easter egg.",
          ],
          reward: "Achievement, story progression",
        },
        sideEasterEggs: [
          { id: "mdt-crbrs", name: "CRBR-S", type: "side", description: "Build the CRBR-S wonder weapon. Has multiple variants from the box." },
          { id: "mdt-klaus", name: "Klaus", type: "side", description: "Build and upgrade Klaus the robot for combat and quest steps." },
        ],
      },
      {
        id: "forsaken",
        name: "Forsaken",
        image: "https://callofdutymaps.com/wp-content/uploads/Forsaken-3.jpg",
        mainEasterEgg: {
          id: "forsaken-main",
          name: "Forsaken Main Quest",
          type: "main",
          description: "Complete the final BOCW Easter egg by building the Chrysalax wonder weapon, completing the aether tunnel and boss steps, and defeating the boss. This concludes the Dark Aether story.",
          steps: [
            "Power the map and enter the aether tunnel. Collect the Chrysalax parts.",
            "Build the Chrysalax and complete the upgrade and soul steps.",
            "Defeat the boss in the boss arena to complete the Easter egg.",
          ],
          reward: "Achievement, Dark Aether story conclusion",
        },
        sideEasterEggs: [
          { id: "forsaken-chrysalax", name: "Chrysalax", type: "side", description: "Build the Chrysalax wonder weapon from parts. Essential for main quest." },
          { id: "forsaken-aether", name: "Aether Tunnel", type: "side", description: "Use the aether tunnel to navigate and complete quest steps." },
        ],
      },
    ],
  };
