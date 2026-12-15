import { IsString, IsNotEmpty, IsIn, MaxLength } from 'class-validator';
import { ApiProperty, PartialType } from '@nestjs/swagger';

export type NoteType = 'note' | 'decision' | 'action_item';

export class CreateMeetingNoteDto {
  @ApiProperty({
    description: 'Title of the note',
    example: 'Action: Update user documentation',
    maxLength: 200,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  title: string;

  @ApiProperty({
    description: 'Content of the note',
    example: 'We need to update the user documentation to reflect the new features discussed in this meeting.',
  })
  @IsString()
  @IsNotEmpty()
  content: string;

  @ApiProperty({
    description: 'Type of the note',
    enum: ['note', 'decision', 'action_item'],
    example: 'action_item',
  })
  // IsEnum düz dizide hata mesajını boş liste ile yazıyor; IsIn izin verilen değerleri sayar
  @IsIn(['note', 'decision', 'action_item'])
  noteType: NoteType;
}

/** PUT /meetings/notes/:noteId: aynı kurallar, tüm alanlar isteğe bağlı. */
export class UpdateMeetingNoteDto extends PartialType(CreateMeetingNoteDto) {}
