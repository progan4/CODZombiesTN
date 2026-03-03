export interface EasterEgg {
  id: string;
  name: string;
  type: "main" | "side";
  description: string;
  steps?: string[];
  videoUrl?: string;
  reward?: string;
}

export interface Map {
  id: string;
  name: string;
  image?: string;
  mainEasterEgg: EasterEgg;
  sideEasterEggs: EasterEgg[];
}

export interface Game {
  id: string;
  name: string;
  shortName: string;
  year: number;
  developer: string;
  coverImage?: string;
  maps: Map[];
}
