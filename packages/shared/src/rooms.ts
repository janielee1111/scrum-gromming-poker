import type { DeckType } from './decks.js';

export type Role = 'voter' | 'observer';

export type Participant = {
  id: string;
  name: string;
  role: Role;
  online: boolean;
};

export type Room = {
  code: string;
  name: string;
  deck: DeckType;
  participants: Participant[];
};
