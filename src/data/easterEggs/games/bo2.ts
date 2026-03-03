import type { Game } from "../types";

export const bo2: Game = {
    id: "bo2",
    name: "Call of Duty: Black Ops II",
    shortName: "BO2",
    year: 2012,
    developer: "Treyarch",
    coverImage: "https://static.wikia.nocookie.net/callofduty/images/b/ba/BO2_RP_Boxart.png/revision/latest?cb=20120621223442",
    maps: [
      {
        id: "tranzit",
        name: "TranZit",
        image: "https://callofdutymaps.com/wp-content/uploads/zombiestranzit1.jpg",
        mainEasterEgg: {
          id: "tranzit-main",
          name: "TranZit Main Quest",
          type: "main",
          description: "TranZit's main Easter egg involves powering the tower at the end of the bus route and choosing either Richtofen's or Maxis's side. You need to build the power (turn on the turbine at the power station), collect parts for the Jet Gun and EMP, and complete the tower sequence. The tower has a console where you input codes or complete steps depending on which character you're following. Use the bus and the fog areas carefully; the Denizens can be killed with the knife when they latch onto you.",
          steps: [
            "Power the map: go to the power station (end of the bus route or via the tunnel), turn on the turbine, and activate power.",
            "Build the Jet Gun: collect all parts from across the bus route (Town, Farm, Diner, etc.) and build at the workbench in the Diner.",
            "Build or obtain the EMP: needed for the tower step. Parts are found around the map.",
            "Go to the tower (past power). Use the turbine to open the door if needed. At the tower console, follow either Richtofen's or Maxis's instructions (different button sequences and steps).",
            "Complete the tower sequence: input the correct codes, use the Jet Gun/EMP where required, and trigger the cutscene or achievement for your chosen path.",
          ],
          reward: "Achievement, story path choice",
        },
        sideEasterEggs: [
          {
            id: "tranzit-jet-gun",
            name: "Jet Gun",
            type: "side",
            description: "The Jet Gun is built from parts found at each stop on the bus route: Town, Farm, Diner, etc. Collect all parts and build at the workbench in the Diner. It shoots a jet of fire but overheats; let it cool to avoid it breaking. Required for the main Easter egg tower step.",
          },
        ],
      },
      {
        id: "nuketown",
        name: "Nuketown Zombies",
        image: "https://callofdutymaps.com/wp-content/uploads/zombiesnuketown2.jpg",
        mainEasterEgg: {
          id: "nuketown-main",
          name: "No Main Quest",
          type: "main",
          description: "Nuketown Zombies has no main Easter egg. It is a survival map with random perk and box spawns. The map explodes at higher rounds, changing the layout.",
        },
        sideEasterEggs: [
          { id: "nuketown-perks", name: "Random Perks", type: "side", description: "Perk machines appear randomly in the backyard as rounds progress." },
        ],
      },
      {
        id: "die-rise",
        name: "Die Rise",
        image: "https://callofdutymaps.com/wp-content/uploads/zombiesdierise1.jpg",
        mainEasterEgg: {
          id: "die-rise-main",
          name: "Die Rise Main Quest (Tower of Babble)",
          type: "main",
          description: "Complete the Tower of Babble by building the trample steam and the sliquifier, then following Richtofen or Maxis's voice cues to place the drill and complete the tower mechanism. The map's vertical layout requires navigating elevators and the Buddha room.",
          steps: [
            "Power the map and collect parts for the Trample Steam and Sliquifier.",
            "Build the Sliquifier wonder weapon. Build the Trample Steam.",
            "Follow the voice (Richtofen or Maxis) to place the drill at the correct location and complete the tower steps.",
            "Complete the final sequence at the top of the tower to trigger the achievement.",
          ],
          reward: "Achievement, story path",
        },
        sideEasterEggs: [
          { id: "die-rise-sliquifier", name: "Sliquifier", type: "side", description: "Wonder weapon that shoots slime. Build from parts found around the map." },
          { id: "die-rise-trample", name: "Trample Steam", type: "side", description: "Build the Trample Steam to launch yourself or zombies. Used in the main quest." },
        ],
      },
      {
        id: "mob-of-the-dead",
        name: "Mob of the Dead",
        image: "https://callofdutymaps.com/wp-content/uploads/zombiesmobofthedead1.jpg",
        mainEasterEgg: {
          id: "motd-main",
          name: "Mob of the Dead Main Quest (Weeping Lady)",
          type: "main",
          description: "Free the Weeping Lady's soul by collecting the parts for the plane, building the plane, and flying to the Golden Gate Bridge. Collect the fuel, parts, and complete the ritual steps. At the bridge, defeat the boss and free the souls to break the cycle.",
          steps: [
            "Power the map and build the plane. Collect fuel and plane parts from around Alcatraz.",
            "Complete the ritual steps for the Hell's Retriever and upgrade it to the Hell's Redeemer.",
            "Build the plane and fly to the Golden Gate Bridge.",
            "On the bridge, complete the final steps and defeat the boss to free the Weeping Lady and break the cycle.",
          ],
          reward: "Achievement, cycle broken, ending cutscene",
        },
        sideEasterEggs: [
          { id: "motd-retriever", name: "Hell's Retriever / Redeemer", type: "side", description: "Obtain the Hell's Retriever from the afterlife and upgrade it to the Hell's Redeemer." },
          { id: "motd-plane", name: "Plane", type: "side", description: "Build the plane to fly to the bridge and access the main quest." },
        ],
      },
      {
        id: "buried",
        name: "Buried",
        image: "https://callofdutymaps.com/wp-content/uploads/zombiesburied9.jpg",
        mainEasterEgg: {
          id: "buried-main",
          name: "Buried Main Quest (Resolution)",
          type: "main",
          description: "Complete the final step of the Victis story. Build the trample steam and the guillotine, free the ghost, and complete the Richtofen or Maxis path. The final step involves the maze and the crystal to either secure Richtofen's victory or allow Maxis to take over.",
          steps: [
            "Power the map and open the mansion. Build the Trample Steam and other buildables.",
            "Free the ghost (Leroy) and use him to break barriers and collect items.",
            "Complete the maze and the crystal steps. Choose Richtofen or Maxis path.",
            "Finish the final sequence to trigger the Buried ending and the achievement.",
          ],
          reward: "Achievement, Victis story conclusion",
        },
        sideEasterEggs: [
          { id: "buried-paralyzer", name: "Paralyzer", type: "side", description: "Wonder weapon that paralyzes zombies and lets you float. Found in the mansion." },
          { id: "buried-leroy", name: "Leroy (Ghost)", type: "side", description: "Free the ghost to help break barriers and carry items for the main quest." },
        ],
      },
      {
        id: "origins",
        name: "Origins",
        image: "https://callofdutymaps.com/wp-content/uploads/zombiesorigins53.jpg",
        mainEasterEgg: {
          id: "origins-main",
          name: "Origins Main Quest (Little Lost Girl)",
          type: "main",
          description: "Complete the Origins Easter egg by upgrading all four staffs, filling the souls in the crazy place, and completing the final steps to capture the Agarthan and free Samantha. Build the staffs, upgrade them in the crazy place, then complete the excavation and the final ritual.",
          steps: [
            "Power the map (all six generators). Build the four staffs (Ice, Fire, Wind, Lightning) from parts around the map.",
            "Upgrade each staff in the Crazy Place by completing the elemental challenges.",
            "Fill the soul boxes in the Crazy Place and complete the excavation step.",
            "Complete the final ritual to capture the Agarthan and free Samantha. All four staffs are used in the final step.",
          ],
          reward: "Achievement, Samantha freed, story conclusion",
        },
        sideEasterEggs: [
          { id: "origins-staffs", name: "Elemental Staffs", type: "side", description: "Build and upgrade the four staffs: Ice, Fire, Wind, Lightning. Required for main quest." },
          { id: "origins-g-strike", name: "G-Strike", type: "side", description: "Build the G-Strike grenade from the plane and the zombie souls." },
        ],
      },
    ],
  };
