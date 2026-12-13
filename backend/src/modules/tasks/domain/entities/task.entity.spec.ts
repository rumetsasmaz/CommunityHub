import { Task } from './task.entity';
import { TaskStatus } from '../enums/task-status.enum';
import { TaskVisibility } from '../enums/task-visibility.enum';
import { TaskPriority as TaskPriorityEnum } from '../enums/task-priority.enum';

describe('Task Entity', () => {
  const assignerId = 'assigner-1';
  const assigneeId = 'assignee-1';
  const strangerId = 'stranger-1';

  const createTask = (overrides: Partial<Parameters<typeof Task.create>[0]> = {}) =>
    Task.create({ title: 'Sunum hazırla', assignerId, assigneeId, ...overrides });

  describe('create', () => {
    it('varsayılan değerlerle yeni bir görev oluşturur', () => {
      const task = Task.create({ title: 'Sunum hazırla', assignerId });

      expect(task.id).toBeDefined();
      expect(task.title.value).toBe('Sunum hazırla');
      expect(task.status).toBe(TaskStatus.TODO);
      expect(task.visibility).toBe(TaskVisibility.PRIVATE);
      expect(task.priority.getValue()).toBe(TaskPriorityEnum.MEDIUM);
      expect(task.isRecurring).toBe(false);
      expect(task.tags).toEqual([]);
      expect(task.description).toBeUndefined();
      expect(task.createdAt).toBeInstanceOf(Date);
    });

    it('verilen alanları kullanır', () => {
      const task = createTask({
        description: 'Slaytlar',
        visibility: TaskVisibility.PUBLIC,
        priority: TaskPriorityEnum.CRITICAL,
        points: 5,
        isRecurring: true,
      });

      expect(task.description?.value).toBe('Slaytlar');
      expect(task.visibility).toBe(TaskVisibility.PUBLIC);
      expect(task.priority.getValue()).toBe(TaskPriorityEnum.CRITICAL);
      expect(task.points).toBe(5);
      expect(task.isRecurring).toBe(true);
    });

    it('her görevin kimliği farklıdır', () => {
      expect(createTask().id).not.toBe(createTask().id);
    });

    it('geçersiz başlıkla görev oluşturulamaz (kural value object\'te)', () => {
      expect(() => createTask({ title: 'ab' })).toThrow(
        'Task title must be between 3 and 200 characters',
      );
    });
  });

  describe('restore', () => {
    it('veritabanından gelen kimliği ve tarihleri korur', () => {
      const original = createTask();
      const createdAt = new Date('2026-01-01T00:00:00Z');
      const restored = Task.restore(
        'task-42',
        {
          title: original.title,
          status: TaskStatus.DONE,
          visibility: TaskVisibility.PUBLIC,
          assignerId,
          priority: original.priority,
          isRecurring: false,
          tags: [],
        },
        createdAt,
      );

      expect(restored.id).toBe('task-42');
      expect(restored.createdAt).toBe(createdAt);
      expect(restored.status).toBe(TaskStatus.DONE);
    });
  });

  describe('updateTask', () => {
    it('sadece verilen alanları değiştirir', () => {
      const task = createTask({ description: 'Eski', points: 3 });
      task.updateTask({ title: 'Yeni başlık', priority: TaskPriorityEnum.HIGH });

      expect(task.title.value).toBe('Yeni başlık');
      expect(task.priority.getValue()).toBe(TaskPriorityEnum.HIGH);
      expect(task.description?.value).toBe('Eski');
      expect(task.points).toBe(3);
      expect(task.updatedAt).toBeInstanceOf(Date);
    });

    it('boş açıklama verilince açıklamayı kaldırır', () => {
      const task = createTask({ description: 'Silinecek' });
      task.updateTask({ description: '' });
      expect(task.description).toBeUndefined();
    });

    it('geçersiz başlığı reddeder', () => {
      const task = createTask();
      expect(() => task.updateTask({ title: 'x' })).toThrow();
    });
  });

  describe('durum, atama ve mentor', () => {
    it('updateStatus durumu değiştirir', () => {
      const task = createTask();
      task.updateStatus(TaskStatus.IN_PROGRESS);
      expect(task.status).toBe(TaskStatus.IN_PROGRESS);
    });

    it('assignTo görevi başka birine atar', () => {
      const task = createTask();
      task.assignTo('assignee-2');
      expect(task.assigneeId).toBe('assignee-2');
    });

    it('assignMentor ve removeMentor mentoru ekler ve kaldırır', () => {
      const task = createTask();
      task.assignMentor('mentor-1');
      expect(task.mentorId).toBe('mentor-1');
      task.removeMentor();
      expect(task.mentorId).toBeUndefined();
    });
  });

  describe('yetki kuralları', () => {
    it('özel görevi sadece atayan ve atanan görebilir', () => {
      const task = createTask();
      expect(task.canBeViewedBy(assignerId)).toBe(true);
      expect(task.canBeViewedBy(assigneeId)).toBe(true);
      expect(task.canBeViewedBy(strangerId)).toBe(false);
    });

    it('herkese açık görevi herkes görebilir', () => {
      const task = createTask({ visibility: TaskVisibility.PUBLIC });
      expect(task.canBeViewedBy(strangerId)).toBe(true);
    });

    it('görevi atayan ve atanan düzenleyebilir, başkası düzenleyemez', () => {
      const task = createTask({ visibility: TaskVisibility.PUBLIC });
      expect(task.canBeModifiedBy(assignerId)).toBe(true);
      expect(task.canBeModifiedBy(assigneeId)).toBe(true);
      expect(task.canBeModifiedBy(strangerId)).toBe(false);
    });

    it('görevi sadece atayan silebilir', () => {
      const task = createTask();
      expect(task.canBeDeletedBy(assignerId)).toBe(true);
      expect(task.canBeDeletedBy(assigneeId)).toBe(false);
    });

    it('durumu sadece atanan kişi güncelleyebilir', () => {
      const task = createTask();
      expect(task.canUpdateStatusBy(assigneeId)).toBe(true);
      expect(task.canUpdateStatusBy(assignerId)).toBe(false);
    });
  });

  describe('teslim tarihi', () => {
    const hoursFromNow = (hours: number) => new Date(Date.now() + hours * 60 * 60 * 1000);

    it('teslim tarihi yoksa ne yakın ne gecikmiş sayılır', () => {
      const task = createTask();
      expect(task.isDueSoon()).toBe(false);
      expect(task.isOverdue()).toBe(false);
    });

    it('24 saat içindeki teslim tarihi yakın sayılır', () => {
      const task = createTask({ dueDate: hoursFromNow(5) });
      expect(task.isDueSoon()).toBe(true);
      expect(task.isOverdue()).toBe(false);
    });

    it('eşik değeri değiştirilebilir', () => {
      const task = createTask({ dueDate: hoursFromNow(30) });
      expect(task.isDueSoon()).toBe(false);
      expect(task.isDueSoon(48)).toBe(true);
    });

    it('geçmişteki teslim tarihi gecikmiş sayılır ve yakın sayılmaz', () => {
      const task = createTask({ dueDate: hoursFromNow(-1) });
      expect(task.isOverdue()).toBe(true);
      expect(task.isDueSoon()).toBe(false);
    });
  });

  describe('yetenek eşleştirme', () => {
    it('gerekli yetenek yoksa herkes uyar', () => {
      const task = createTask();
      expect(task.hasRequiredSkills()).toBe(false);
      expect(task.matchesSkills([])).toBe(true);
    });

    it('en az bir yetenek eşleşirse uyar, büyük/küçük harf önemsiz', () => {
      const task = createTask({ requiredSkills: ['React', 'NestJS'] });
      expect(task.hasRequiredSkills()).toBe(true);
      expect(task.matchesSkills(['nestjs'])).toBe(true);
      expect(task.matchesSkills(['python'])).toBe(false);
    });
  });

  describe('domain event\'leri', () => {
    it('başlangıçta event yoktur, clearEvents listeyi boşaltır', () => {
      const task = createTask();
      expect(task.events).toEqual([]);
      task.clearEvents();
      expect(task.events).toEqual([]);
    });
  });
});
