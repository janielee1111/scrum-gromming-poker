import { Transform } from 'class-transformer';
import { IsIn, IsString, Length } from 'class-validator';
import { DECKS, type DeckType } from '@scrum-grooming-poker/shared';

export class CreateRoomDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'name is required' })
  @Length(1, 40, { message: 'name must be 1 to 40 characters' })
  name!: string;

  @IsIn(Object.keys(DECKS), { message: 'deck must be fibonacci or tshirt' })
  deck!: DeckType;
}
