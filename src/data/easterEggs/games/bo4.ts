import type { Game } from "../types";

export const bo4: Game = {
    id: "bo4",
    name: "Call of Duty: Black Ops 4",
    shortName: "BO4",
    year: 2018,
    developer: "Treyarch",
    maps: [
      {
        id: "voyage-of-despair",
        name: "Voyage of Despair",
        image: "https://callofdutymaps.com/wp-content/uploads/voyageofdespair12.jpg",
        mainEasterEgg: {
          id: "vod-main",
          name: "Voyage of Despair Main Quest",
          type: "main",
          description: "Voyage of Despair takes place on the Titanic. The main Easter egg requires completing the four elemental catalysts (fire, water, earth, wind) in different areas of the ship, finding the artifact, and building the shield and the Kraken wonder weapon. Use the planks and the ship layout to navigate. The boss fight is in the engine room: defeat the boss with the upgraded Kraken and the shield, then complete the final step to seal the Apothicon and finish the quest.",
          steps: [
            "Power the ship and open the key areas. Complete the four elemental catalyst steps: each element has a specific location and task (e.g. burn something for fire, use water for water, etc.). Follow guides for exact catalyst locations.",
            "Find the artifact: after the catalysts, the artifact becomes available. Retrieve it from its location (often in the cargo or the lower decks).",
            "Build the shield and the Kraken. Upgrade the Kraken using the upgrade quest (often involving the four elements again or the engine room).",
            "Trigger the boss: complete the remaining steps (e.g. place the artifact, activate the mechanism) to spawn the boss in the engine room.",
            "Defeat the boss using the upgraded Kraken and the shield. Complete the final step to seal the Apothicon and earn the achievement.",
          ],
          reward: "Achievement, story progression",
        },
        sideEasterEggs: [
          { id: "vod-kraken", name: "Kraken", type: "side", description: "The Kraken is the wonder weapon on Voyage. Build it from parts found around the ship (cargo, decks, engine room). Upgrade it by completing the upgrade steps (elemental variants). Essential for the main quest and the boss fight." },
          { id: "vod-shield", name: "Shield", type: "side", description: "Build the shield from parts found on the ship. It blocks damage and can be used offensively. Required for the boss fight and survival." },
        ],
      },
      {
        id: "ix",
        name: "IX",
        image: "https://callofdutymaps.com/wp-content/uploads/IX1-1024x576.jpg",
        mainEasterEgg: {
          id: "ix-main",
          name: "IX Main Quest",
          type: "main",
          description: "Complete the main quest in the arena by sacrificing zombies at the four temple altars, building the wonder weapon, and defeating the boss. Use the arena challenges and the underground for steps.",
          steps: [
            "Power the map and complete the four temple sacrifice steps (fire, water, earth, wind).",
            "Build the Death of Orion (wonder weapon) and complete the serket step.",
            "Defeat the boss in the arena to complete the Easter egg.",
          ],
          reward: "Achievement, story progression",
        },
        sideEasterEggs: [
          { id: "ix-death-of-orion", name: "Death of Orion", type: "side", description: "Build the Death of Orion wonder weapon from parts. Stuns and damages zombies." },
          { id: "ix-challenges", name: "Arena Challenges", type: "side", description: "Complete the arena challenges for rewards and quest steps." },
        ],
      },
      {
        id: "blood-of-the-dead",
        name: "Blood of the Dead",
        image: "https://callofdutymaps.com/wp-content/uploads/bloodofthedead10-1024x576.jpg",
        mainEasterEgg: {
          id: "botd-main",
          name: "Blood of the Dead Main Quest",
          type: "main",
          description: "Complete the main quest on Alcatraz by building the shield and the Magma Gat, upgrading the shield, and defeating the Warden in the boss fight. Free the souls and complete the portal steps.",
          steps: [
            "Power the map and build the shield. Complete the bird and soul steps.",
            "Build the Magma Gat and upgrade the shield. Complete the portal steps.",
            "Defeat the Warden in the boss fight to complete the Easter egg.",
          ],
          reward: "Achievement, story progression",
        },
        sideEasterEggs: [
          { id: "botd-magma-gat", name: "Magma Gat", type: "side", description: "Build the Magma Gat wonder weapon. Required for main quest." },
          { id: "botd-shield", name: "Shield", type: "side", description: "Build and upgrade the shield. Used for souls and boss fight." },
        ],
      },
      {
        id: "classified",
        name: "Classified",
        image: "https://callofdutymaps.com/wp-content/uploads/classified1.jpg",
        mainEasterEgg: {
          id: "classified-main",
          name: "Classified Main Quest (Escape)",
          type: "main",
          description: "Survive to round 150 to trigger the secret cutscene, or complete the main quest by doing the teleporter and punch card steps to escape the Pentagon. The map is a reimagining of Five.",
          steps: [
            "Power the map and collect the punch cards. Use the teleporters.",
            "Complete the cipher and teleporter steps for the escape ending.",
            "Alternatively, survive to round 150 for the secret cutscene.",
          ],
          reward: "Achievement, cutscene",
        },
        sideEasterEggs: [
          { id: "classified-winters-howl", name: "Winter's Howl", type: "side", description: "Obtain the Winter's Howl from the box or quest." },
          { id: "classified-pentagon-thief", name: "Pentagon Thief", type: "side", description: "The Pentagon Thief appears; kill him to get weapons back." },
        ],
      },
      {
        id: "dead-of-the-night",
        name: "Dead of the Night",
        image: "https://callofdutymaps.com/wp-content/uploads/deadofthenight1-1024x576.jpg",
        mainEasterEgg: {
          id: "dotn-main",
          name: "Dead of the Night Main Quest",
          type: "main",
          description: "Complete the main quest in the mansion by building the Alistair's Folly, upgrading it to the Annihilator, and defeating the vampire boss. Use the forest and the cemetery for steps.",
          steps: [
            "Power the map and complete the silver bullet and vampire steps.",
            "Build Alistair's Folly and upgrade it to the Annihilator.",
            "Defeat the vampire boss to complete the Easter egg.",
          ],
          reward: "Achievement, story progression",
        },
        sideEasterEggs: [
          { id: "dotn-alistair", name: "Alistair's Folly / Annihilator", type: "side", description: "Build and upgrade the wonder weapon. Essential for main quest." },
          { id: "dotn-silver", name: "Silver Bullets", type: "side", description: "Craft silver bullets for vampires and quest steps." },
        ],
      },
      {
        id: "ancient-evil",
        name: "Ancient Evil",
        image: "https://callofdutymaps.com/wp-content/uploads/ancientevil12-1024x576.jpg",
        mainEasterEgg: {
          id: "ae-main",
          name: "Ancient Evil Main Quest",
          type: "main",
          description: "Complete the main quest in the temple by building the four gauntlets (Charon, Hemet, Pegasus, Zeus), upgrading them, and defeating the boss. Use the underworld and the temple for steps.",
          steps: [
            "Power the map and build the four gauntlets from parts.",
            "Upgrade each gauntlet by completing the trials.",
            "Defeat the boss in the temple to complete the Easter egg.",
          ],
          reward: "Achievement, story progression",
        },
        sideEasterEggs: [
          { id: "ae-gauntlets", name: "Gauntlets", type: "side", description: "Build the four elemental gauntlets: Charon, Hemet, Pegasus, Zeus." },
          { id: "ae-trials", name: "Trials", type: "side", description: "Complete trials to upgrade the gauntlets." },
        ],
      },
      {
        id: "alpha-omega",
        name: "Alpha Omega",
        image: "https://callofdutymaps.com/wp-content/uploads/alphaomega2.jpg",
        mainEasterEgg: {
          id: "ao-main",
          name: "Alpha Omega Main Quest",
          type: "main",
          description: "Complete the main quest in Nuketown by building the Ray Gun Mark II variants, completing the bunker steps, and defeating the boss. Use the bunker and the houses for steps.",
          steps: [
            "Power the map and open the bunker. Complete the elemental ray gun steps.",
            "Build the Ray Gun Mark II variants and complete the code steps.",
            "Defeat the boss to complete the Easter egg.",
          ],
          reward: "Achievement, story progression",
        },
        sideEasterEggs: [
          { id: "ao-ray-gun", name: "Ray Gun Mark II", type: "side", description: "Build the Ray Gun Mark II and its elemental variants." },
          { id: "ao-bunker", name: "Bunker", type: "side", description: "Use the bunker for power and quest steps." },
        ],
      },
      {
        id: "tag-der-toten",
        name: "Tag der Toten",
        image: "https://callofdutymaps.com/wp-content/uploads/tagdertoten1.jpg",
        mainEasterEgg: {
          id: "tdt-main",
          name: "Tag der Toten Main Quest",
          type: "main",
          description: "Complete the final BO4 Easter egg by building the Tundragun, completing the ice and fire steps, and defeating the boss. This concludes the Aether story.",
          steps: [
            "Power the map and build the Tundragun. Complete the elemental steps.",
            "Complete the seal and the ritual steps.",
            "Defeat the boss to complete the Easter egg and the Aether story.",
          ],
          reward: "Achievement, Aether story conclusion",
        },
        sideEasterEggs: [
          { id: "tdt-tundragun", name: "Tundragun", type: "side", description: "Build the Tundragun wonder weapon from parts." },
          { id: "tdt-seals", name: "Seals", type: "side", description: "Complete the seal steps for the main quest." },
        ],
      },
    ],
  };
