import { EventBus } from '@nestjs/cqrs';
import { CreateMeetingHandler } from './create-meeting.handler';
import { CreateMeetingCommand } from './create-meeting.command';
import { Meeting } from '../../../domain/entities/meeting.entity';
import { MeetingCreatedEvent } from '../../../domain/events/meeting-created.event';
import { ParticipantAddedEvent } from '../../../domain/events/participant-added.event';

/**
 * Gerçek repository gibi davranan sahte: kaydettiği nesneyi değil, veritabanından
 * yeniden oluşturulmuş (olay listesi BOŞ) bir kopyayı döndürür. #44'teki hata tam olarak
 * buydu: handler olayları bu kopyadan okuyordu ve hiçbir olay yayınlanmıyordu.
 */
function repositoryReturningFreshCopy() {
  return {
    save: jest.fn((meeting: Meeting) => {
      const copy = Object.create(Object.getPrototypeOf(meeting)) as Meeting;
      Object.assign(copy, meeting, { domainEvents: [] });
      return Promise.resolve(copy);
    }),
  };
}

describe('CreateMeetingHandler — olay yayınlama (#44)', () => {
  it('repository olaysız bir kopya döndürse bile MeetingCreated ve ParticipantAdded olaylarını yayınlar', async () => {
    const repo = repositoryReturningFreshCopy();
    const publish = jest.fn<void, [unknown]>();
    const eventBus = { publish } as unknown as EventBus;
    const handler = new CreateMeetingHandler(repo as never, eventBus);

    await handler.execute(
      new CreateMeetingCommand(
        'Haftalık toplantı',
        undefined,
        new Date(Date.now() + 86_400_000),
        30,
        'organizator',
        undefined,
        ['mehmet', 'zeynep'],
      ),
    );

    const published = publish.mock.calls.map(([e]) => e);
    expect(
      published.filter((e) => e instanceof MeetingCreatedEvent),
    ).toHaveLength(1);
    expect(
      published.filter((e) => e instanceof ParticipantAddedEvent),
    ).toHaveLength(2);
  });
});
