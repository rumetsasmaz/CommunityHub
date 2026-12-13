import { TaskPriority } from './task-priority.vo';
import { TaskPriority as TaskPriorityEnum } from '../enums/task-priority.enum';

describe('TaskPriority Value Object', () => {
  it('enum içindeki her değerle oluşturulabilir', () => {
    for (const value of Object.values(TaskPriorityEnum)) {
      expect(TaskPriority.create(value).getValue()).toBe(value);
    }
  });

  it('enum dışındaki bir değeri reddeder', () => {
    expect(() => TaskPriority.create('URGENT' as TaskPriorityEnum)).toThrow(
      'Invalid task priority',
    );
  });

  it('aynı öncelikler eşittir', () => {
    const a = TaskPriority.create(TaskPriorityEnum.HIGH);
    const b = TaskPriority.create(TaskPriorityEnum.HIGH);
    expect(a.equals(b)).toBe(true);
    expect(a.equals(TaskPriority.create(TaskPriorityEnum.LOW))).toBe(false);
  });

  it('isHigherThan sıralamayı LOW < MEDIUM < HIGH < CRITICAL olarak kullanır', () => {
    const low = TaskPriority.create(TaskPriorityEnum.LOW);
    const medium = TaskPriority.create(TaskPriorityEnum.MEDIUM);
    const high = TaskPriority.create(TaskPriorityEnum.HIGH);
    const critical = TaskPriority.create(TaskPriorityEnum.CRITICAL);

    expect(critical.isHigherThan(high)).toBe(true);
    expect(high.isHigherThan(medium)).toBe(true);
    expect(medium.isHigherThan(low)).toBe(true);
    expect(low.isHigherThan(critical)).toBe(false);
  });

  it('bir öncelik kendisinden yüksek değildir', () => {
    const high = TaskPriority.create(TaskPriorityEnum.HIGH);
    expect(high.isHigherThan(TaskPriority.create(TaskPriorityEnum.HIGH))).toBe(false);
  });
});
