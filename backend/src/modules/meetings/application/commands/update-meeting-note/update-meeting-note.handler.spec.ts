import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { UpdateMeetingNoteHandler } from './update-meeting-note.handler';
import { UpdateMeetingNoteCommand } from './update-meeting-note.command';
import { MeetingNote } from '../../../domain/entities/meeting-note.entity';

const existingNote = () =>
  MeetingNote.create({
    meetingId: 'm1',
    title: 'Eski başlık',
    content: 'Eski içerik',
    noteType: 'note',
    createdBy: 'ayse',
  });

function setup(note: MeetingNote | null) {
  const repo = {
    findById: jest.fn().mockResolvedValue(note),
    save: jest.fn((n: MeetingNote) => Promise.resolve(n)),
  };
  return { handler: new UpdateMeetingNoteHandler(repo as never), repo };
}

describe('UpdateMeetingNoteHandler', () => {
  it('başlık, içerik ve türü günceller (eskiden sadece içerik güncelleniyordu)', async () => {
    const { handler } = setup(existingNote());

    const note = await handler.execute(
      new UpdateMeetingNoteCommand('n1', 'ayse', {
        title: 'Yeni başlık',
        noteType: 'action_item',
      }),
    );

    expect(note.title).toBe('Yeni başlık');
    expect(note.content).toBe('Eski içerik'); // gönderilmeyen alan aynen kalır
    expect(note.noteType).toBe('action_item');
  });

  it('notu yazmayan kişi güncelleyemez → 403', async () => {
    const { handler, repo } = setup(existingNote());

    await expect(
      handler.execute(
        new UpdateMeetingNoteCommand('n1', 'mehmet', { title: 'Hack' }),
      ),
    ).rejects.toBeInstanceOf(ForbiddenException);
    expect(repo.save).not.toHaveBeenCalled();
  });

  it('not yoksa 404', async () => {
    const { handler } = setup(null);

    await expect(
      handler.execute(new UpdateMeetingNoteCommand('yok', 'ayse', {})),
    ).rejects.toBeInstanceOf(NotFoundException);
  });
});
