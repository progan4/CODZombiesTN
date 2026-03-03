import type { Game } from "../types";

export const bo1: Game = {
    id: "bo1",
    name: "Call of Duty: Black Ops",
    shortName: "BO1",
    year: 2010,
    developer: "Treyarch",
    coverImage: "https://preview.redd.it/cod-which-cod-game-has-the-best-cover-art-ill-go-first-v0-lhwczd71sel91.jpg?auto=webp&s=68ee52f75c50f7ba4539b8094b39b6654ef7b295",
    maps: [
      {
        id: "kino-der-toten",
        name: "Kino der Toten",
        image: "https://callofdutymaps.com/wp-content/uploads/zombieskino38.jpg",
        mainEasterEgg: {
          id: "kino-main",
          name: "No Main Quest",
          type: "main",
          description: "Kino der Toten does not have a traditional main Easter egg. The map focuses on survival, the teleporters, and story hints via the film reels and radios. Activate the reels in the projector room and listen to the radios around the map for Dr. Maxis and other lore.",
        },
        sideEasterEggs: [
          {
            id: "kino-radio",
            name: "Film Reels",
            type: "side",
            description:
              "There are film reels hidden in the random rooms the player teleports to after teleporting to the Pack-a-Punch room. They have Group 935's logo on them. While there are four random rooms, three reels can be found per match and are placed randomly within the four rooms. They are found in these locations:\n\nSamantha's room: On the table, on the bed or leaning against the rocking chair\nSamantha's room (Destroyed/zombified): On the bed, leaning on the over-turned table or near the window\nDentist's Office: On the cart next to the chair or on one of the two counters\nConference Room: On the television, under the projector or on the table in front of the player\n\nTo use a film reel, simply pick one up by clicking the \"use\" button. The next time somebody with a film reel teleports, they can click the \"use\" button again when facing the projector, putting the reel into the projector and playing the film.",
          },
          {
            id: "kino-musical-ee",
            name: "Musical Easter Egg",
            type: "side",
            description:
              "A classic hidden song can be activated on Kino der Toten. Around the theatre are several small film canisters and interactable objects tied to the track. Find and interact with all of the required triggers in a single game to start the musical Easter egg while you fight on the stage.",
          },
        ],
      },
      {
        id: "five",
        name: "Five",
        image: "https://callofdutymaps.com/wp-content/uploads/zombiesfive1.jpg",
        mainEasterEgg: {
          id: "five-main",
          name: "No Main Quest",
          type: "main",
          description: "Five has no traditional main Easter egg. The map features the Pentagon Thief and the Winter's Howl wonder weapon. Survive in the Pentagon with JFK, Nixon, Castro, and McNamara.",
        },
        sideEasterEggs: [
          {
            id: "five-musical-ee",
            name: "Musical Easter Egg",
            type: "side",
            description:
              "Trigger Five's hidden song by interacting with a sequence of secret objects around the Pentagon. Find and activate all of the required triggers in one game to start the track while you hold out in the war room.",
          },
        ],
      },
      {
        id: "ascension",
        name: "Ascension",
        image: "https://callofdutymaps.com/wp-content/uploads/zombiesascension17.jpg",
        mainEasterEgg: {
          id: "ascension-main",
          name: "Ascension Main Quest (Casimir Mechanism)",
          type: "main",
          description:
            "Dr. Gersh is trapped between dimensions, and the crew must restore the Casimir Mechanism to free him before he is lost for good. Completing the quest is about answering his calls for help and stopping his fate from being sealed inside the Ascension facility.",
          steps: [
            "Open the map and chase a Gersh Device from the Mystery Box as early as possible. Take it to the large mechanism near Widow's Wine and throw the device so the machine is pulled and repositioned. After it moves, go to the Stamin-Up lander side and interact with the monitor beneath the stairs to register the first node.",
            "Prepare for a monkey round before attempting the next phase. When monkeys spawn, split the team so one player is ready at each of the four wall buttons (Juggernog lane, Stamin-Up side, Speed Cola doorway side, and the Widow's Wine wall). Count down and hit all four together; if done correctly, you get the successful audio cue and Node 2 is confirmed.",
            "Get Pack-a-Punch active, then move the full squad to the rocket platform underneath the engine structure. Everyone must remain on that platform for roughly one full clock rotation; stepping off can fail the attempt. Keep zombies controlled while staying in bounds until the game confirms Node 3 activation.",
            "For Node 4, use the Lunar Landers in the proper order so the flight path passes through the floating letters that spell L-U-N-A. Coordinate who rides and who calls each lander station so the sequence is clean. Once the final pass is completed, the fourth node is announced as active.",
            "With all nodes lit, return to the Casimir Mechanism near Stamin-Up and locate the glowing orb in front of it. Start the final phase by combining a thrown Gersh Device with Matryoshka Dolls, then have the team unload upgraded weapons continuously into the orb. Keep damage consistent until the orb rises and Dr. Gersh's escape dialogue confirms completion.",
          ],
          reward: "Temporary Death Machine power-up (about 90 seconds).",
        },
        sideEasterEggs: [
          {
            id: "ascension-musical-ee",
            name: "Musical Easter Egg",
            type: "side",
            description:
              "Trigger the hidden song Abracadavre by interacting with three teddy bears holding a sickle around the map.",
          },
          {
            id: "ascension-gersch",
            name: "Red Telephones",
            type: "side",
            description:
              "Ascension has three red telephones hidden around the map. Every few minutes (roughly 2 to 5), one phone is randomly chosen to ring for about 10 seconds. If you press the action button while it is ringing, you will hear a voice quote from the Five cast.\n\n- Centrifuge room: left of the Lunar Lander, between the cluster of fuse boxes (President Kennedy line).\n- Power area path: from the power switch, go through the chain-link fence, head down the stairs, turn right, and check left of the Mystery Box spawn (Richard Nixon line).\n- PhD Flopper side: immediately to the right of the PhD Flopper machine (Fidel Castro line).",
          },
          {
            id: "ascension-matryoshka",
            name: "Matryoshka Dolls",
            type: "side",
            description:
              "Matryoshka Dolls modeled after each character are hidden around the map. Press the action button on each doll to hear a character-specific voice line.\n\n- Tank's doll is on top of the flaming barrels directly left of the Claymores.\n- Nikolai's doll is on the top shelf directly left of Speed Cola.\n- Takeo's doll is on the shelf directly left of PhD Flopper.\n- Richtofen's doll is in the room directly below the Stakeout, on a large table in the corner.",
          },
        ],
      },
      {
        id: "call-of-the-dead",
        name: "Call of the Dead",
        image: "https://callofdutymaps.com/wp-content/uploads/zombiescallofthedead1.jpg",
        mainEasterEgg: {
          id: "cotd-main",
          name: "Call of the Dead Main Quest",
          type: "main",
          description:
            "Trapped in the frozen Siberian outpost while George Romero stalks the island, the crew must follow Richtofen's instructions, restore key systems, and reclaim the Vril Device to break free and continue their journey to Paradise.",
          steps: [
            "Turn on the power at the top of the ship bridge so all major quest interactions can begin.",
            "Go to the vault door below PhD Flopper and knife it to trigger dialogue. Search around in the room above and on the same floor for a fuse. Insert it beside the door, then knife the panel again to continue.",
            "Disable the four security generators around the map. The best way to do this is to buy Semtex Grenades and throw them on top of the generators. Clear all four to remove the lockdown phase.",
            "CO-OP ONLY: Find a vodka bottle frozen in one of the possible spawn spots. One player breaks the ice with their knife while another catches it below, then place the bottle in the receptacle tube near the vault door.",
            "CO-OP ONLY: Activate four radios in the correct order around the map. Pressing the radios in the order will activate a light in the sky that flashes in Morse Code.",
            "At the ship's bridge controls, rotate the wheel so the brown peg is pointing to the bottom right.",
            "CO-OP ONLY: Hit the four map foghorns in the correct order to route the green beam from the submarine toward the lighthouse.",
            "CO-OP ONLY: Inside the lighthouse are 4 dials on each of the 4 floors of the lighthouse. From top to bottom they are:",
            "Get the V-R11 from the Mystery Box. After getting the V-R11, you will have to shoot a zombie on the bottom floor of the lighthouse. The zombie you shot will then turn into a human and run into the green light in the spiral staircase. The human will then scream and float upwards. Players will have to kill the human before he reaches the top of the staircase.",
            "After killing the human, he will reach the top of the staircase and enter the portal. The Vrill Device will then float down to the bottom of the staircase. Have a player grab the Vrill Device and then run over to the vault door. Place the Vrill Device in the same tube you put the vodka bottle in on the left side of the door.",
          ],
          reward: "Achievement, Wunderwaffe DG-2",
        },
        sideEasterEggs: [
          {
            id: "cotd-musical-ee",
            name: "Musical Easter Egg",
            type: "side",
            description:
              "Instead of teddy bears like some other maps, Call of the Dead uses three hidden Element 115 fragments (similar to Kino der Toten). Activating all three starts Not Ready to Die by Avenged Sevenfold.\n\n1. Spawn area: on a barrel beside the water where George first rises.\n2. Ship dining room: resting on a bench.\n3. Across from PhD Flopper: under a table.",
          },
        ],
      },
      {
        id: "shangri-la",
        name: "Shangri-La",
        image: "https://callofdutymaps.com/wp-content/uploads/zombiesshangrila1.jpg",
        mainEasterEgg: {
          id: "shangri-la-main",
          name: "Shangri-La Main Quest (Focusing Stone)",
          type: "main",
          description: "In the hidden jungle city of Shangri-La, the crew is drawn into an ancient ritual tied to the Focusing Stone, a relic with major power in the Aether story. The quest follows their attempt to harness the temple's elemental forces and survive the eclipse sequence to push the storyline forward. You will need Terrestrial Mines and the 31-79 JGb215 from the mystery box to complete this quest.",
          steps: [
            "Turn on power first. From spawn, open either route down into the underground chamber with two large wooden wheels, then activate both power switches in that room.",
            "Open Pack-a-Punch access by standing on the four rotating pressure plates near statues around the map: one in spawn, one in the tunnel toward the underground cavern, one after the wooden bridge, and one between the two power levers.",
            "Start an Eclipse in spawn by having all four players press the circular wall buttons around Quick Revive at the same time.",
            "Go to the first room on the right of spawn (when facing Pack-a-Punch). Down the hill, near the right of the tunnel's entrance, lies a brick construction. Press the button near the wall weapon by the tunnel entrance to trigger Brock and Gary dialogue.\n\nOnce they have stopped talking, 24 stone tiles will appear on the map, 12 in the area around the button that triggered the previous dialog and 12 others around the wooden bridge on the other side of the map.\n\nEach tile from a side is paired with a tile from the other side. The objective is to make them disappear by both standing on the pair. One player finds a tile and describe it to the second player. Player 1 moves away from any tiles, while Player 2 stand on his plates to find the one Player 1 described to him. When found, both of you will go onto the plate. If correct they will disappear. Repeat this for all the plates. If done wrong, the step need to be restarted.",
            "When the focusing crystal rises above the brick structure, send three players down the water slide and keep them on the pressure plate at the bottom. The fourth player slides last and interacts during the descent to lock the step and end the Eclipse. If done correctly, dialogue will play.",
            "At the waterfall area, knock the crystal down with an explosive or ray gun. Shrink it with the 31-79 JGb 215, then knife and escort it until it lodges in the geyser route back to spawn. Activate it (by simply standing on it) to project the crystal on a tower, completing the step.",
            "Activate a new Eclipse. Go to the tunnel, which contains a statue needed to open PaP. A valve is located in it, you will have to interact with it 4 times to turn it. You must now lure a napalm zombie into four gas leaks in the basements, make sure the napalm zombie does not blow up. The gas leaks look like this:",
            "Activate the eclipse. Go now on the other side of the map, after the wooden bridge in a tunnel leading to the waterfall. In this tunnel stands 4 holes on the walls. You need to use terrestrial mines to fill the holes. Place the mines near them and lure a zombie to blow it up.",
            "Activate the eclipse. 12 pannels have appeared on the map, you need to knife each and everyone of them. They are located:",
            "Activate Eclipse Phase and make your way into the Mud Maze. You will see 4 large dials that can be rotated. The goal is to have the dials represent the numbers \"16, 1, 3, 4\".\n\nThe symbols represent the values:\n[ = 10\nI = 5\n• = 1\n\nThis then means we need the symbols:\n[I• = 16\n• = 1\n••• = 3\n•••• = 4\n\n(Optional: A radio will have spawned on a crate nearby the Mine-cart which would give you the numerical code but never changes and thus is not required).",
            "Activate the eclipse. You will learn from a radio near the PaP staircase, that Brock has lost his bag of dynamite. It is currently hanging from the crystal tower, near the minecart entrance. To get it down, you will firstly need to knife 4 particular gongs in a total of 8.\nWhen a wrong gong is knifed, the crystals will glow red, if a correct gong is hit, nothing will glow.\n\nThe gongs are located:",
            "Activate the eclipse. At this point you will have to shoot the Focusing crystal above the mud maze with your Fractalizer. The beam will bounce and eventually end up hitting the element 115 meteorite, above the main temple, shrinking it.",
          ],
          reward: "Achievement, Perma Perks (one person only)",
        },
        sideEasterEggs: [
          {
            id: "shangri-la-musical",
            name: "Musical Easter Egg",
            type: "side",
            description:
              "You must activate 3 meteors around the map.\n\n1. The very first piece of the meteorite is located in the starting room, behind the Quick Revive perk machine. It can be found to the left of the window, in the rubble, behind the pillar lying on the ground.\n\n2. The second meteorite piece is near the bridge near the starting area and the moving walls. It is next to the Juggernog/Speed Cola vending machine.\n\n3. The third meteorite is near the pad in a mining area. The meteorite is located in the room after the AK74u room, within the broken wall across the room from the Semtex wall outline.\n\nAstra Malorum\nWhen arriving on Mars (when in eclipse mode), look to the right and aim down the sight at the gigantic head statue on top of a hill. The song will play shortly after.",
          },
        ],
      },
      {
        id: "moon",
        name: "Moon",
        image: "https://static.wikia.nocookie.net/callofdutyzombies/images/a/a9/Moon_Icon.png/revision/latest?cb=20130706010039",
        mainEasterEgg: {
          id: "moon-main",
          name: "Moon Main Quest",
          type: "main",
          description:
            "In Moon, you fight through a Group 935 base on the Moon while preparing the Vril Device to activate the MPD pyramid. You will help Richtofen swap souls with Samantha to gain control of the zombies and ultimately launch missiles that destroy Earth.\n\nIn Black Ops 1, you must complete the main quest for both Call of the Dead and Shangri-La before doing Moon.",
          steps: [],
          reward: "Achievement, Death Machine (90 sec.), Perma Perks, Earth Destroyed cutscene",
        },
        sideEasterEggs: [
          {
            id: "moon-wave-gun",
            name: "Musical Easter Egg",
            type: "side",
            description:
              "Find and hit the action button on three Teddy Bears with P.E.S Helmets on scattered around the map.\n\n1. The first one is in the outside of the Receiving Bay, on a pile of crates right below the building (just next to the Launch Pad).\n2. The second can be found on the wall opposite of the P.E.S. suit in the air lock between Tunnel 6 and the power switch area.\n3. The third one can be found close to the Stamin-Up in Tunnel 11 in a hole in the wall (the helmet will stick out).",
          },
          {
            id: "moon-excavator",
            name: "Musical Easter Egg 2",
            type: "side",
            description:
              "Activate by holding the action button by a computer in the lab next to the door to the Bio-Dome. It can be only heard in close proximity to the terminal.",
          },
        ],
      },
    ],
  };
