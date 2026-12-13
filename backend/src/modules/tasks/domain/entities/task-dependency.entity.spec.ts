import { TaskDependency } from './task-dependency.entity';

describe('TaskDependency Entity', () => {
  it('iki farklı görev arasında bağımlılık kurar', () => {
    const dep = TaskDependency.create({ taskId: 'task-2', dependsOnTaskId: 'task-1' });
    expect(dep.taskId).toBe('task-2');
    expect(dep.dependsOnTaskId).toBe('task-1');
  });

  it('bir görev kendisine bağımlı olamaz', () => {
    expect(() => TaskDependency.create({ taskId: 'task-1', dependsOnTaskId: 'task-1' })).toThrow(
      'A task cannot depend on itself',
    );
  });
});
