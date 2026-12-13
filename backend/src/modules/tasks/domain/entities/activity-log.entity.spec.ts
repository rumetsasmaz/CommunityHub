import { ActivityLog } from './activity-log.entity';
import { ActivityAction } from '../enums/activity-action.enum';

describe('ActivityLog Entity', () => {
  it('detayları JSON olarak saklar ve geri çözer', () => {
    const log = ActivityLog.create({
      taskId: 'task-1',
      userId: 'user-1',
      action: ActivityAction.STATUS_UPDATED,
      details: { from: 'TODO', to: 'DONE' },
    });
    expect(log.getParsedDetails()).toEqual({ from: 'TODO', to: 'DONE' });
  });

  it('detay yoksa null döner', () => {
    const log = ActivityLog.create({ taskId: 'task-1', userId: 'user-1', action: ActivityAction.CREATED });
    expect(log.getParsedDetails()).toBeNull();
  });
});
