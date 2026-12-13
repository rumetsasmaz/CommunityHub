import { Tag } from './tag.entity';
import { SubTask } from './subtask.entity';
import { Comment } from './comment.entity';
import { TaskDependency } from './task-dependency.entity';
import { Attachment } from './attachment.entity';
import { ActivityLog } from './activity-log.entity';
import { TaskStatus } from '../enums/task-status.enum';
import { ActivityAction } from '../enums/activity-action.enum';

describe('Görevle ilişkili entity\'ler', () => {
  describe('Tag', () => {
    it('adı TagName kurallarıyla normalleştirir', () => {
      const tag = Tag.create({ name: ' Frontend ', color: '#ff0000' });
      expect(tag.name.value).toBe('frontend');
      expect(tag.color).toBe('#ff0000');
    });

    it('geçersiz adı reddeder', () => {
      expect(() => Tag.create({ name: 'a' })).toThrow();
    });
  });

  describe('SubTask', () => {
    it('TODO durumunda oluşur ve durumu güncellenebilir', () => {
      const subtask = SubTask.create({ parentId: 'task-1', title: 'Taslak yaz' });
      expect(subtask.parentId).toBe('task-1');
      expect(subtask.status).toBe(TaskStatus.TODO);

      subtask.updateStatus(TaskStatus.DONE);
      expect(subtask.status).toBe(TaskStatus.DONE);
      expect(subtask.updatedAt).toBeInstanceOf(Date);
    });
  });

  describe('Comment', () => {
    it('içeriği CommentContent ile oluşturur', () => {
      const comment = Comment.create({ taskId: 'task-1', userId: 'user-1', content: '  Güzel ' });
      expect(comment.content.value).toBe('Güzel');
      expect(comment.taskId).toBe('task-1');
    });

    it('boş yorumu reddeder', () => {
      expect(() => Comment.create({ taskId: 'task-1', userId: 'user-1', content: ' ' })).toThrow();
    });
  });

  describe('TaskDependency', () => {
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

  describe('Attachment', () => {
    const create = (mimeType: string) =>
      Attachment.create({
        taskId: 'task-1',
        uploadedBy: 'user-1',
        fileName: 'dosya',
        fileUrl: '/uploads/dosya',
        fileSize: 1024,
        mimeType,
      });

    it('resim türünü tanır', () => {
      expect(create('image/png').isImage()).toBe(true);
      expect(create('application/pdf').isImage()).toBe(false);
    });

    it('belge türlerini tanır', () => {
      expect(create('application/pdf').isDocument()).toBe(true);
      expect(create('text/plain').isDocument()).toBe(false);
    });
  });

  describe('ActivityLog', () => {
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
});
