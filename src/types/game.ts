import { Console } from './console';

export type Game = {
  name: string;
  slug: string;
  consoles: string[];
  owned: boolean;
  played: boolean;
  ownedOn?: string[];
}

export interface GameProps {
  games: Game[];
  chosenConsole: string;
  consoles: Console[];
}

export interface GameItemProps {
  game: Game;
  chosenConsole: string;
  consoles: Console[];
}
