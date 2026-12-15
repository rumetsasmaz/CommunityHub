import type { NoteType } from '../../dto/create-meeting-note.dto';

export class UpdateMeetingNoteCommand {
  constructor(
    public readonly noteId: string,
    public readonly userId: string,
    public readonly changes: {
      title?: string;
      content?: string;
      noteType?: NoteType;
    },
  ) {}
}
