import { EventBus } from '@nestjs/cqrs';
import { CreateTaskHandler } from './create-task.handler';
import { CreateTaskCommand } from './create-task.command';
import { Task } from '../../../domain/entities/task.entity';
import { TaskAssignedEvent } from '../../../domain/events/task-assigned.event';

function setup() {
  const taskRepository = { save: jest.fn((t: Task) => Promise.resolve(t)) };
  const activityLogRepository = {
    save: jest.fn().mockResolvedValue(undefined),
  };
  const taskTagRepository = {
    attachTags: jest.fn().mockResolvedValue(undefined),
  };
  const assignmentHistoryRepository = {
    save: jest.fn().mockResolvedValue(undefined),
  };
  const publish = jest.fn<void, [unknown]>();
  const eventBus = { publish } as unknown as EventBus;
  const handler = new CreateTaskHandler(
    taskRepository as never,
    activityLogRepository as never,
    taskTagRepository as never,
    assignmentHistoryRepository as never,
    eventBus,
  );
  return { handler, publish };
}

describe('CreateTaskHandler — atama bildirimi (#44)', () => {
  it('oluştururken birine atanan görev için TaskAssignedEvent yayınlar', async () => {
    const { handler, publish } = setup();

    const task = await handler.execute(
      new CreateTaskCommand('Tasarım taslağı', 'ayse', undefined, 'mehmet'),
    );

    expect(publish).toHaveBeenCalledTimes(1);
    const event = publish.mock.calls[0][0];
    expect(event).toBeInstanceOf(TaskAssignedEvent);
    expect(event).toMatchObject({
      taskId: task.id,
      assignerId: 'ayse',
      assigneeId: 'mehmet',
    });
  });

  it('kimseye atanmayan görev için olay yayınlamaz', async () => {
    const { handler, publish } = setup();

    await handler.execute(new CreateTaskCommand('README güncellemesi', 'ayse'));

    expect(publish).not.toHaveBeenCalled();
  });
});
