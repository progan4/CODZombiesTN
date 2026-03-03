import type { Game } from "../types";

export const infiniteWarfare: Game = {
    id: "infinite-warfare",
    name: "Call of Duty: Infinite Warfare",
    shortName: "IW",
    year: 2016,
    developer: "Infinity Ward",
    coverImage: "https://static.wikia.nocookie.net/callofduty/images/0/09/Game_cover_art_IW.jpg/revision/latest?cb=20160611145249",
    maps: [
      {
        id: "zombies-in-spaceland",
        name: "Zombies in Spaceland",
        image:
          "https://preview.redd.it/would-you-want-iw-zombies-to-come-back-v0-jokqlrd01xg91.jpg?width=1080&crop=smart&auto=webp&s=8e4f2ef442b5b59705b7cd3d03fb0acd2c98e6ed",
        mainEasterEgg: {
          id: "zis-main",
          name: "Zombies in Spaceland Main Quest",
          type: "main",
          description: "Theme park. Defeat the aliens and complete the main quest with the seti-com.",
          steps: [
            "Complete the seti-com steps",
            "Build the wonder weapons and defeat the alien boss",
            "Finish the main quest",
          ],
          reward: "Achievement, director's cut",
        },
        sideEasterEggs: [
          { id: "zis-shredder", name: "Shredder", type: "side", description: "Obtain the Shredder wonder weapon." },
          { id: "zis-rides", name: "Rides", type: "side", description: "Use the theme park rides for perks and rewards." },
        ],
      },
      {
        id: "rave-in-the-redwoods",
        name: "Rave in the Redwoods",
        image:
          "https://static.wikia.nocookie.net/callofduty/images/1/1c/RaveInTheRedwoods_IW.jpg/revision/latest?cb=20161220181158",
        mainEasterEgg: {
          id: "rave-main",
          name: "Rave Main Quest",
          type: "main",
          description: "Complete the main quest by powering the map, building the crossbow, and defeating the slasher boss. Use the rave mode and the seti-com for steps.",
          steps: [
            "Power the map and complete the seti-com steps.",
            "Build the crossbow wonder weapon and complete the ritual steps.",
            "Defeat the slasher boss to complete the Easter egg.",
          ],
          reward: "Achievement, director's cut progression",
        },
        sideEasterEggs: [
          { id: "rave-crossbow", name: "Crossbow", type: "side", description: "Build the crossbow wonder weapon from parts." },
          { id: "rave-rave-mode", name: "Rave Mode", type: "side", description: "Activate rave mode for special effects and quest steps." },
        ],
      },
      {
        id: "shaolin-shuffle",
        name: "Shaolin Shuffle",
        image:
          "https://static.wikia.nocookie.net/callofduty/images/9/9a/Shaolin_Shuffle_Artwork_Large.png/revision/latest/scale-to-width-down/1200?cb=20170907222735",
        mainEasterEgg: {
          id: "shaolin-main",
          name: "Shaolin Main Quest",
          type: "main",
          description: "Complete the main quest by unlocking the kung fu abilities, building the nunchucks, and defeating the rat king. Use the dojo and the sewer areas for steps.",
          steps: [
            "Power the map and unlock the kung fu abilities.",
            "Build the nunchucks wonder weapon and complete the rat king steps.",
            "Defeat the rat king boss to complete the Easter egg.",
          ],
          reward: "Achievement, director's cut progression",
        },
        sideEasterEggs: [
          { id: "shaolin-nunchucks", name: "Nunchucks", type: "side", description: "Obtain and upgrade the nunchucks wonder weapon." },
          { id: "shaolin-kung-fu", name: "Kung Fu", type: "side", description: "Unlock kung fu abilities in the dojo for melee and movement." },
        ],
      },
      {
        id: "attack-of-the-radioactive-thing",
        name: "Attack of the Radioactive Thing",
        image: "/photos/AOTRTBackground.jpg",
        mainEasterEgg: {
          id: "attack-main",
          name: "Attack Main Quest",
          type: "main",
          description: "Complete the main quest by building the MAD wonder weapon, completing the chemistry steps, and defeating the radioactive beast. Use the beach and the lab for steps.",
          steps: [
            "Power the map and complete the chemistry/seti-com steps.",
            "Build the MAD wonder weapon and complete the upgrade steps.",
            "Defeat the radioactive beast boss to complete the Easter egg.",
          ],
          reward: "Achievement, director's cut progression",
        },
        sideEasterEggs: [
          { id: "attack-mad", name: "MAD", type: "side", description: "Build the MAD (Massive Atomic Detonator) wonder weapon." },
          { id: "attack-chemistry", name: "Chemistry", type: "side", description: "Use the chemistry set for perks and quest steps." },
        ],
      },
      {
        id: "the-beast-from-beyond",
        name: "The Beast from Beyond",
        image:
          "https://i.redd.it/would-you-want-iw-zombies-to-come-back-v0-2mfrbe411xg91.jpg?width=1920&format=pjpg&auto=webp&s=2c74503c1e5e8f7e068e45da5634665237d5a16e",
        mainEasterEgg: {
          id: "beast-main",
          name: "Beast Main Quest (Mephistopheles)",
          type: "main",
          description: "Complete the main quest by surviving the theater, building the wonder weapon, and defeating Mephistopheles in the boss fight. This is the IW Zombies finale.",
          steps: [
            "Power the map and survive the theater waves.",
            "Build the wonder weapon and complete the seti-com steps.",
            "Defeat Mephistopheles in the boss fight to complete the Easter egg and unlock Director's Cut.",
          ],
          reward: "Achievement, Director's Cut unlock",
        },
        sideEasterEggs: [
          { id: "beast-wonder", name: "Wonder Weapon", type: "side", description: "Obtain the wonder weapon from the theater or quest." },
          { id: "beast-theater", name: "Theater", type: "side", description: "Survive the theater waves for rewards and progression." },
        ],
      },
    ],
  };
