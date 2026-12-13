import { AssignmentHistory } from './assignment-history.entity';

describe('AssignmentHistory Entity', () => {
  it('bir atama kaydını önceki atananla birlikte oluşturur', () => {
    const history = AssignmentHistory.create({
      taskId: 'task-1',
      assignedBy: 'lead-1',
      assignedTo: 'user-2',
      previousAssignee: 'user-1',
    });

    expect(history.id).toBeDefined();
    expect(history.taskId).toBe('task-1');
    expect(history.assignedBy).toBe('lead-1');
    expect(history.assignedTo).toBe('user-2');
    expect(history.previousAssignee).toBe('user-1');
  });

  it('atamanın kaldırılması (assignedTo yok) da kaydedilebilir', () => {
    const history = AssignmentHistory.create({ taskId: 'task-1', assignedBy: 'lead-1', previousAssignee: 'user-1' });
    expect(history.assignedTo).toBeUndefined();
  });

  it('restore veritabanındaki kimliği ve tarihi korur', () => {
    const createdAt = new Date('2026-01-01T00:00:00Z');
    const history = AssignmentHistory.restore('h-1', { taskId: 'task-1', assignedBy: 'lead-1' }, createdAt);
    expect(history.id).toBe('h-1');
    expect(history.createdAt).toBe(createdAt);
  });
});
