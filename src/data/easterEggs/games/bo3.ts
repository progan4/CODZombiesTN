import type { Game } from "../types";

export const bo3: Game = {
    id: "bo3",
    name: "Call of Duty: Black Ops III",
    shortName: "BO3",
    year: 2015,
    developer: "Treyarch",
    coverImage: "https://static.wikia.nocookie.net/callofduty/images/7/76/Game_cover_art_BOIII.jpg/revision/latest/scale-to-width/360?cb=20160211194000",
    maps: [
      {
        id: "shadows-of-evil",
        name: "Shadows of Evil",
        image: "https://callofdutymaps.com/wp-content/uploads/shadowsofevil1-1024x576.jpg",
        mainEasterEgg: {
          id: "soe-main",
          name: "Shadows of Evil Main Quest",
          type: "main",
          description: "Shadows of Evil's main Easter egg ('Apocalypse Averted') requires all four players to complete their character rituals (obtain Gateworms and unlock Pack-a-Punch), then obtain and upgrade the Apothicon Sword, defeat the Shadowman, and trap the Apothicon. Rituals are done at each character's altar (Nero, Jack, Jessica, Floyd) using the Summoning Key and ritual items. For the sword: find three cuneiform symbols from the train (two in Footlight, one in Canals), zap them in Beast mode in the subway to reveal holsters, then charge the egg on four Cthulhu statues and upgrade by killing Margwas at four glittering circles. Finally, complete the anti-ritual and trap the Apothicon.",
          steps: [
            "Complete all four character rituals: each player goes to their altar (Nero Easy Street, Jack Canals, Jessica Footlight, Floyd Waterfront), uses the Summoning Key and places ritual items to spawn Keepers and get Gateworms. This unlocks the Sacred Place and Pack-a-Punch.",
            "Get the Apothicon Sword: take the train from Waterfront to Footlight and look right for two red cuneiform symbols; Footlight to Canals for one more. In the subway, use Beast mode and zap all three symbols on the brick wall to reveal sword holsters.",
            "Charge the sword egg: place the egg from the holsters on the four Cthulhu statues (in breakable boxes in Beast mode—subway, Canals, Footlight, Waterfront). Kill zombies near each until the egg glows.",
            "Upgrade the sword: each player gets an Arch-Ovum from the Keeper at their ritual altar. Place the egg on the four glittering red circles around the map and kill the Margwas that spawn at each. Do all four locations (one per round) to get the upgraded sword.",
            "Defeat the Shadowman: complete the anti-ritual (flag steps) and fight the Shadowman. Trap the Apothicon in the ritual to complete the Easter egg and earn the Summoning Key.",
          ],
          reward: "Achievement, summoning key",
        },
        sideEasterEggs: [
          {
            id: "soe-sword",
            name: "Rune Prison Sword",
            type: "side",
            description: "The Apothicon Sword is obtained by finding three cuneiform symbols from the train windows, zapping them in Beast mode in the subway, then charging the egg on the four Cthulhu statues. Upgrade it by killing Margwas at the four red circles (one per round). Required for the main quest and very strong for high rounds.",
          },
        ],
      },
      {
        id: "the-giant",
        name: "The Giant",
        image: "https://callofdutymaps.com/wp-content/uploads/giant1.jpg",
        mainEasterEgg: {
          id: "the-giant-main",
          name: "Fly Trap",
          type: "main",
          description: "The Giant's Fly Trap Easter egg: shoot the three glowing flies on the map (near Teleporter A, in the main room by the fly trap machine, and in the corner by the stairs). After all three are shot, a max ammo and the achievement unlock. This is the BO3 remake of Der Riese.",
          steps: [
            "Shoot the fly near Teleporter A (by the door to the main area).",
            "Shoot the fly in the main room (near the fly trap machine).",
            "Shoot the third fly in the corner by the stairs leading down.",
            "After all three are shot, the Fly Trap activates and a max ammo spawns.",
          ],
          reward: "Achievement, max ammo",
        },
        sideEasterEggs: [
          { id: "the-giant-radio", name: "Radio Messages", type: "side", description: "Radios around the factory contain story transmissions." },
          { id: "the-giant-teleporter", name: "Teleporter / Pack-a-Punch", type: "side", description: "Use the three teleporters to link them and unlock Pack-a-Punch in the middle." },
        ],
      },
      {
        id: "der-eisendrache",
        name: "Der Eisendrache",
        image: "https://callofdutymaps.com/wp-content/uploads/dereisendracheloadscreen.jpg",
        mainEasterEgg: {
          id: "de-main",
          name: "Der Eisendrache Main Quest (The Gift)",
          type: "main",
          description: "Complete the main quest by upgrading the bow (one of four elemental bows), building the Ragnarok DG-4, and defeating the Keeper boss. Fill the soul boxes, upgrade your bow, then complete the teleporter and the final boss fight in the underground area.",
          steps: [
            "Power the map and build one of the four elemental bows (Wolf, Fire, Void, Lightning).",
            "Fill the soul boxes around the map and upgrade the Ragnarok DG-4.",
            "Complete the teleporter step and enter the boss arena.",
            "Defeat the Keeper boss using the upgraded bow and the Ragnarok to complete the Easter egg.",
          ],
          reward: "Achievement, summoning key",
        },
        sideEasterEggs: [
          { id: "de-bows", name: "Elemental Bows", type: "side", description: "Build and upgrade one of the four bows: Wolf, Fire, Void, or Lightning. Required for main quest." },
          { id: "de-ragnarok", name: "Ragnarok DG-4", type: "side", description: "Build the Ragnarok DG-4 from parts. Used to hold zombies and in the boss fight." },
        ],
      },
      {
        id: "zetsubou-no-shima",
        name: "Zetsubou no Shima",
        image: "https://callofdutymaps.com/wp-content/uploads/zetsubounoshima2.jpg",
        mainEasterEgg: {
          id: "zns-main",
          name: "Zetsubou no Shima Main Quest (A Better Tomorrow)",
          type: "main",
          description: "Complete the main quest by growing the plants, building the KT-4 and upgrading it to the Masamune, and defeating the spider boss. Use the bunker and the lab to complete the plant and cocoon steps.",
          steps: [
            "Power the map and grow the required plants in the bunker. Collect the three KT-4 parts.",
            "Build the KT-4 and upgrade it to the Masamune using the spider venom and the upgrade process.",
            "Complete the cocoon and the underwater steps.",
            "Defeat the spider boss in the boss arena to complete the Easter egg.",
          ],
          reward: "Achievement, summoning key",
        },
        sideEasterEggs: [
          { id: "zns-kt4", name: "KT-4 / Masamune", type: "side", description: "Build the KT-4 and upgrade it to the Masamune. Wonder weapon for the map." },
          { id: "zns-plants", name: "Plants", type: "side", description: "Grow plants in the bunker for perks, weapons, and quest steps." },
        ],
      },
      {
        id: "gorod-krovi",
        name: "Gorod Krovi",
        image: "https://callofdutymaps.com/wp-content/uploads/gorodkrovi29.jpg",
        mainEasterEgg: {
          id: "gk-main",
          name: "Gorod Krovi Main Quest (Ascension)",
          type: "main",
          description: "Complete the main quest by building the Gauntlet of Siegfried, completing the six challenges (valve, escort, etc.), and defeating Nikolai in the boss fight. Use the dragon and the shield to navigate the map.",
          steps: [
            "Power the map and build the shield and the Gauntlet of Siegfried.",
            "Complete the six challenges around the map (valve, escort, bomb, etc.).",
            "Enter the boss arena and defeat Nikolai 1.0 in the dragon fight.",
            "Complete the final step to trigger the achievement and the cutscene.",
          ],
          reward: "Achievement, summoning key",
        },
        sideEasterEggs: [
          { id: "gk-gauntlet", name: "Gauntlet of Siegfried", type: "side", description: "Build the Gauntlet wonder weapon from parts. Essential for the main quest." },
          { id: "gk-shield", name: "Dragon Shield", type: "side", description: "Build the shield from parts. Used for defense and in the boss fight." },
        ],
      },
      {
        id: "revelations",
        name: "Revelations",
        image: "https://callofdutymaps.com/wp-content/uploads/revelations1.jpg",
        mainEasterEgg: {
          id: "rev-main",
          name: "Revelations Main Quest (The End)",
          type: "main",
          description: "The final BO3 Easter egg. Collect the three souls (from the Apothicon, the Keeper, and the Margwa), place them in the device, and complete the boss fight against the Shadowman and the Apothicon. Use the Ragnarok and the upgraded weapons.",
          steps: [
            "Power the map and open the key areas. Build the Ragnarok and the Keeper Protector.",
            "Collect the three souls from the Apothicon, the Keeper, and the Margwa. Place them in the device.",
            "Complete the final steps and enter the boss arena.",
            "Defeat the Shadowman and the Apothicon to complete the Easter egg and trigger the ending.",
          ],
          reward: "Achievement, Primis story conclusion",
        },
        sideEasterEggs: [
          { id: "rev-ragnarok", name: "Ragnarok DG-4", type: "side", description: "Build the Ragnarok from parts. Used in the boss fight." },
          { id: "rev-keeper", name: "Keeper Protector", type: "side", description: "Build the Keeper Protector from parts. Helps in combat and quest steps." },
        ],
      },
      {
        id: "nacht-der-untoten-chronicles",
        name: "Nacht der Untoten (Chronicles)",
        image: "https://callofdutymaps.com/wp-content/uploads/nachtderuntoten1-1024x576.jpg",
        mainEasterEgg: {
          id: "nacht-chronicles-main",
          name: "No Main Quest",
          type: "main",
          description: "Remastered version of Nacht der Untoten included in Zombies Chronicles for BO3. The gameplay and lack of a traditional main Easter egg are the same as the original World at War map.",
        },
        sideEasterEggs: [
          {
            id: "nacht-chronicles-radio",
            name: "Radio Messages",
            type: "side",
            description: "Listen to radios in the map for classic Zombies story messages, similar to the original Nacht der Untoten.",
          },
        ],
      },
      {
        id: "verruckt-chronicles",
        name: "Verrückt (Chronicles)",
        image: "https://www.zombacus.com/images/bo3/verruckt.webp",
        mainEasterEgg: {
          id: "verruckt-chronicles-main",
          name: "No Main Quest",
          type: "main",
          description: "Remastered version of Verrückt in Zombies Chronicles. No traditional main Easter egg, but updated visuals and mechanics compared to the World at War original.",
        },
        sideEasterEggs: [
          {
            id: "verruckt-chronicles-radio",
            name: "Radio Messages",
            type: "side",
            description: "Radios around the asylum play story audio from Dr. Maxis and other characters, just like the original map.",
          },
        ],
      },
      {
        id: "shi-no-numa-chronicles",
        name: "Shi No Numa (Chronicles)",
        image: "https://imgsvc.trackercdn.com/url/size(1280x720),fit(cover),quality(100)/https%3A%2F%2Ftrackercdn.com%2Fghost%2Fimages%2F2020%2F7%2F27413_maxresdefault.jpg/image.jpg",
        mainEasterEgg: {
          id: "shi-no-numa-chronicles-main",
          name: "No Main Quest",
          type: "main",
          description: "Remastered version of Shi No Numa in Zombies Chronicles. The swamp layout and lack of a traditional main quest are preserved with updated visuals.",
        },
        sideEasterEggs: [
          {
            id: "shi-no-numa-chronicles-radio",
            name: "Radio Messages",
            type: "side",
            description: "Radios around the swamp play story transmissions from the original characters and Dr. Maxis.",
          },
        ],
      },
      {
        id: "kino-der-toten-chronicles",
        name: "Kino der Toten (Chronicles)",
        image: "https://callofdutymaps.com/wp-content/uploads/kinodertoten1-1024x576.jpg",
        mainEasterEgg: {
          id: "kino-chronicles-main",
          name: "No Main Quest",
          type: "main",
          description: "Remastered version of Kino der Toten in Zombies Chronicles. Same survival-focused gameplay and lack of a traditional main Easter egg as the BO1 original.",
        },
        sideEasterEggs: [
          {
            id: "kino-chronicles-radio",
            name: "Radio / Film Reel",
            type: "side",
            description: "Activate film reels in the projector room and listen to radios around the theatre for classic story audio.",
          },
        ],
      },
      {
        id: "ascension-chronicles",
        name: "Ascension (Chronicles)",
        image: "https://preview.redd.it/ewfy4ofwmawy.jpg?auto=webp&s=0ef97c98c0b96cc31b94831c2d321d106e699907",
        mainEasterEgg: {
          id: "ascension-chronicles-main",
          name: "Ascension Main Quest (Casimir Mechanism)",
          type: "main",
          description: "Remastered version of Ascension in Zombies Chronicles. The main Easter egg is the same Casimir Mechanism quest from BO1, now with updated visuals.",
        },
        sideEasterEggs: [
          {
            id: "ascension-chronicles-gersch",
            name: "Gersch Device",
            type: "side",
            description: "Build and use the Gersch Device, a portable black hole that sucks in zombies and is used in Easter egg steps.",
          },
        ],
      },
      {
        id: "shangri-la-chronicles",
        name: "Shangri-La (Chronicles)",
        image: "https://i.redd.it/28wdndlkxhf91.jpg",
        mainEasterEgg: {
          id: "shangri-la-chronicles-main",
          name: "Shangri-La Main Quest (Focusing Stone)",
          type: "main",
          description: "Remastered version of Shangri-La in Zombies Chronicles. The Focusing Stone main quest from BO1 returns with visual and mechanical updates.",
        },
        sideEasterEggs: [
          {
            id: "shangri-la-chronicles-baby-gun",
            name: "31-79 JGB215 (Baby Gun)",
            type: "side",
            description: "Obtain and use the Baby Gun wonder weapon, which shrinks zombies and is featured in Easter egg and high-round strategies.",
          },
        ],
      },
      {
        id: "moon-chronicles",
        name: "Moon (Chronicles)",
        image: "https://i.redd.it/uburgpl5uyx91.jpg",
        mainEasterEgg: {
          id: "moon-chronicles-main",
          name: "Moon Main Quest (Big Bang)",
          type: "main",
          description: "Remastered version of Moon in Zombies Chronicles. The iconic Big Bang main quest from BO1 is preserved, including blowing up the Earth.",
        },
        sideEasterEggs: [
          {
            id: "moon-chronicles-wave-gun",
            name: "Wave Gun",
            type: "side",
            description: "Obtain the Wave Gun wonder weapon, which can split into dual-wield form and is used heavily in the main quest and high rounds.",
          },
        ],
      },
      {
        id: "origins-chronicles",
        name: "Origins (Chronicles)",
        image: "https://i.redd.it/4l3uxzqijtg91.jpg",
        mainEasterEgg: {
          id: "origins-chronicles-main",
          name: "Origins Main Quest (Little Lost Girl)",
          type: "main",
          description: "Remastered version of Origins in Zombies Chronicles. The Little Lost Girl main quest returns with upgraded visuals and minor mechanical tweaks, still focused on building and upgrading the four Elemental Staffs.",
        },
        sideEasterEggs: [
          {
            id: "origins-chronicles-staffs",
            name: "Elemental Staffs",
            type: "side",
            description: "Build and upgrade the four Elemental Staffs (Ice, Fire, Wind, Lightning), required for the main Easter egg.",
          },
        ],
      },
    ],
  };
