import type { NoteType } from '../../dto/create-meeting-note.dto';

export class CreateMeetingNoteCommand {
  constructor(
    public readonly meetingId: string,
    public readonly creatorId: string,
    public readonly title: string,
    public readonly content: string,
    public readonly noteType: NoteType,
  ) {}
}
