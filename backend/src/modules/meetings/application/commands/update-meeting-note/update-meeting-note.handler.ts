import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { ForbiddenException, Inject, NotFoundException } from '@nestjs/common';
import { UpdateMeetingNoteCommand } from './update-meeting-note.command';
import { MeetingNote } from '../../../domain/entities/meeting-note.entity';
import type { IMeetingNoteRepository } from '../../../domain/repositories/meeting-note.repository.interface';

@CommandHandler(UpdateMeetingNoteCommand)
export class UpdateMeetingNoteHandler implements ICommandHandler<UpdateMeetingNoteCommand> {
  constructor(
    @Inject('IMeetingNoteRepository')
    private readonly meetingNoteRepository: IMeetingNoteRepository,
  ) {}

  async execute(command: UpdateMeetingNoteCommand): Promise<MeetingNote> {
    const { noteId, userId, changes } = command;

    // Find meeting note
    const meetingNote = await this.meetingNoteRepository.findById(noteId);
    if (!meetingNote) {
      throw new NotFoundException('Meeting note not found');
    }

    // Only creator can update the note
    if (meetingNote.createdBy !== userId) {
      throw new ForbiddenException('Only the note creator can update this note');
    }

    // Gelen alanları güncelle (eskiden sadece içerik güncelleniyordu; başlık ve tür yok sayılıyordu)
    meetingNote.update(changes);

    // Save updated note
    const savedNote = await this.meetingNoteRepository.save(meetingNote);

    return savedNote;
  }
}
