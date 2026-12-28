import { describe, it, expect } from 'vitest';
import { DECKS, DEFAULT_DECK, type Room } from '@scrum-grooming-poker/shared';

describe('shared package link', () => {
  it('exposes the deck list', () => {
    expect(Object.keys(DECKS)).toEqual(['fibonacci', 'tshirt']);
  });

  it('uses fibonacci as the default deck and builds a Room', () => {
    const room: Room = {
      code: 'K7XQ2M',
      name: 'Test room',
      deck: DEFAULT_DECK,
      participants: [],
    };
    expect(room.deck).toBe('fibonacci');
  });
});
