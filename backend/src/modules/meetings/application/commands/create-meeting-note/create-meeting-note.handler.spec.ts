import { NotFoundException } from '@nestjs/common';
import { CreateMeetingNoteHandler } from './create-meeting-note.handler';
import { CreateMeetingNoteCommand } from './create-meeting-note.command';
import { MeetingNote } from '../../../domain/entities/meeting-note.entity';

function setup(meetingExists = true) {
  const meetingNoteRepository = {
    save: jest.fn((note: MeetingNote) => Promise.resolve(note)),
  };
  const meetingRepository = {
    findById: jest.fn().mockResolvedValue(meetingExists ? { id: 'm1' } : null),
  };
  const handler = new CreateMeetingNoteHandler(
    meetingNoteRepository as never,
    meetingRepository as never,
  );
  return { handler, meetingNoteRepository };
}

describe('CreateMeetingNoteHandler', () => {
  it('başlık ve türü istekten alır (eskiden başlık boş yazılıp 500 dönüyordu)', async () => {
    const { handler } = setup();

    const note = await handler.execute(
      new CreateMeetingNoteCommand(
        'm1',
        'ayse',
        'Karar',
        'Sunum perşembe yapılacak',
        'decision',
      ),
    );

    expect(note.title).toBe('Karar');
    expect(note.content).toBe('Sunum perşembe yapılacak');
    expect(note.noteType).toBe('decision'); // eskiden 'decision' → 'note' oluyordu
    expect(note.createdBy).toBe('ayse');
  });

  it('toplantı yoksa 404 (eskiden düz Error → 500)', async () => {
    const { handler, meetingNoteRepository } = setup(false);

    await expect(
      handler.execute(
        new CreateMeetingNoteCommand('yok', 'ayse', 'Not', 'İçerik', 'note'),
      ),
    ).rejects.toBeInstanceOf(NotFoundException);
    expect(meetingNoteRepository.save).not.toHaveBeenCalled();
  });
});
