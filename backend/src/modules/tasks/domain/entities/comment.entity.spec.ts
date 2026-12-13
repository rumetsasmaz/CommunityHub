import { Comment } from './comment.entity';

describe('Comment Entity', () => {
  it('içeriği CommentContent ile oluşturur', () => {
    const comment = Comment.create({ taskId: 'task-1', userId: 'user-1', content: '  Güzel ' });
    expect(comment.content.value).toBe('Güzel');
    expect(comment.taskId).toBe('task-1');
  });

  it('boş yorumu reddeder', () => {
    expect(() => Comment.create({ taskId: 'task-1', userId: 'user-1', content: ' ' })).toThrow();
  });
});
