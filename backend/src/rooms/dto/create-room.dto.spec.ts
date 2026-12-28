import { describe, it, expect } from 'vitest';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CreateRoomDto } from './create-room.dto.js';

async function errorsFor(body: unknown): Promise<string[]> {
  const dto = plainToInstance(CreateRoomDto, body);
  const errors = await validate(dto);
  return errors.flatMap((error) => Object.values(error.constraints ?? {}));
}

describe('CreateRoomDto', () => {
  it('accepts a valid body', async () => {
    expect(await errorsFor({ name: 'Sprint 3', deck: 'fibonacci' })).toEqual(
      [],
    );
  });

  it('trims the name', () => {
    const dto = plainToInstance(CreateRoomDto, {
      name: '  Sprint 3  ',
      deck: 'tshirt',
    });
    expect(dto.name).toBe('Sprint 3');
  });

  it('rejects a name that is only spaces', async () => {
    expect(await errorsFor({ name: '   ', deck: 'fibonacci' })).toContain(
      'name must be 1 to 40 characters',
    );
  });

  it('rejects a name over 40 characters', async () => {
    expect(
      await errorsFor({ name: 'a'.repeat(41), deck: 'fibonacci' }),
    ).toContain('name must be 1 to 40 characters');
  });

  it('rejects an unknown deck', async () => {
    expect(await errorsFor({ name: 'Sprint 3', deck: 'bogus' })).toContain(
      'deck must be fibonacci or tshirt',
    );
  });
});
