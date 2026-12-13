import { SubTask } from './subtask.entity';
import { TaskStatus } from '../enums/task-status.enum';

describe('SubTask Entity', () => {
  it('TODO durumunda oluşur ve durumu güncellenebilir', () => {
    const subtask = SubTask.create({ parentId: 'task-1', title: 'Taslak yaz' });
    expect(subtask.parentId).toBe('task-1');
    expect(subtask.status).toBe(TaskStatus.TODO);

    subtask.updateStatus(TaskStatus.DONE);
    expect(subtask.status).toBe(TaskStatus.DONE);
    expect(subtask.updatedAt).toBeInstanceOf(Date);
  });
});
