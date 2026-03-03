import type { Game } from "../types";

export const waw: Game = {
    id: "waw",
    name: "Call of Duty: World at War",
    shortName: "WaW",
    year: 2008,
    developer: "Treyarch",
    coverImage: "https://static.wikia.nocookie.net/callofduty/images/1/19/Call_of_Duty_World_at_War_cover.png/revision/latest?cb=20151106221451",
    maps: [
      {
        id: "nacht-der-untoten",
        name: "Nacht der Untoten",
        image: "https://callofdutymaps.com/wp-content/uploads/worldatwarnachtderuntoten1.jpg",
        mainEasterEgg: {
          id: "nacht-main",
          name: "No Main Quest",
          type: "main",
          description: "This map does not have a main Easter egg quest. It is the original zombies experience.",
        },
        sideEasterEggs: [
          {
            id: "nacht-musical-ee",
            name: "Musical Easter Egg",
            type: "side",
            description:
              "In the Help Room, between the mystery box and the stairs, there is a radio. Knifing or shooting the radio will start a musical Easter egg and will skip to the next track each time you hit it. The songs include: WTF, Dogfire, True Crime, All Mixed Up, Dusk, Koniggratzer Marsch, Pel 1B, Russian Theme, Sand, Stag Push, PBY Old, and Wildcard.",
          },
        ],
      },
      {
        id: "verruckt",
        name: "Verrückt",
        image: "https://callofdutymaps.com/wp-content/uploads/worldatwarverruckt24.jpg",
        mainEasterEgg: {
          id: "verruckt-main",
          name: "No Main Quest",
          type: "main",
          description:
            "Verrückt does not have a main Easter egg quest.\nIt introduced the first Perk-a-Cola (Juggernog) and the first trap (electric trap).",
        },
        sideEasterEggs: [
          {
            id: "verruckt-dentist-chair",
            name: "Dentist Chair",
            type: "side",
            description:
              "In the left spawn room containing Juggernog, there is a dentist chair that can be activated by using the action button on the wheel attached to the side of the chair. Upon activation, a drill will be heard and a former patient screaming in agony.",
          },
          {
            id: "verruckt-musical-ee",
            name: "Musical Easter Egg",
            type: "side",
            description:
              "The musical Easter egg Lullaby for a Dead Man, by Kevin Sherwood and Elena Siegman, can be activated on this map. The song will start once the player flushes the leftmost toilet in the left upstairs three times.",
          },
        ],
      },
      {
        id: "shi-no-numa",
        name: "Shi No Numa",
        image: "https://callofdutymaps.com/wp-content/uploads/wordatwarshinonuma20.jpg",
        mainEasterEgg: {
          id: "shi-no-numa-main",
          name: "No Main Quest",
          type: "main",
          description: "Shi No Numa has no traditional main Easter egg. It introduced the Wunderwaffe DG-2, the Flogger trap, and the first appearance of the original characters (Richtofen, Takeo, Nikolai, Dempsey).",
        },
        sideEasterEggs: [
          {
            id: "shi-no-numa-musical-ee",
            name: "Musical Easter Egg",
            type: "side",
            description:
              "The musical Easter egg on the map can be activated by shooting or using the action button on the telephone found inside the Comm Room. The song that plays is The One, from Treyarch Music, sung by Elena Siegman. Each character will make a comment if they are the one to activate it.",
          },
          {
            id: "shi-no-numa-peter-mccain",
            name: "Peter McCain",
            type: "side",
            description:
              "Peter McCain is a Marine whose body can be found in the swamp, hanging from a tree. He appears on Shi No Numa and is tied to the map's story. He was sent to find the original characters and is important to the Ultimis timeline and the teleporter experiments, bridging the broader Zombies narrative.",
          },
        ],
      },
      {
        id: "der-riese",
        name: "Der Riese",
        image: "https://callofdutymaps.com/wp-content/uploads/worldatwwarderriese1.jpg",
        mainEasterEgg: {
          id: "der-riese-main",
          name: "Fly Trap",
          type: "main",
          description: "",
          steps: [
            "Pack-a-Punch your weapon.",
            "Shoot the panel down the alleyway to the right of the Mainframe.",
            "A teddy bear holding a Bowie Knife, a Monkey Bomb holding a Molotov Cocktail, and a teddy bear holding Juggernog will fly into the sky, spin in a circle, and then spawn in random locations. Samantha will say: “I want to play a game… let’s play, hide and seek!”.",
            "Find and shoot the teddy bear holding the Bowie Knife in a window high above the M1A1 Carbine wall weapon.",
            "Find and shoot the Monkey Bomb holding the Molotov Cocktail in the furnace.",
            "Find and shoot the teddy bear holding Juggernog in a cage next to the M1897 Trench Gun.",
            "After you find them all, Samantha will say: “You win… GAME OVER!”.",
          ],
        },
        sideEasterEggs: [
          {
            id: "der-riese-musical-ee",
            name: "Musical Easter Egg",
            type: "side",
            description:
              "To activate the musical Easter egg, press the action button on three green glowing jars around the map that appear to have spines in them. Two jars are in the Animal Testing Lab and the third is near Teleporter B in a side room. They can be activated in any order. Once all three are activated, the song “Beauty of Annihilation” will play for all players.",
          },
        ],
      },
    ],
  };
