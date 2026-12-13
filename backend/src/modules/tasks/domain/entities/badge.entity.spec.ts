import { Badge } from './badge.entity';
import { BadgeType } from '../enums/badge-type.enum';

describe('Badge Entity', () => {
  it('verilen bilgilerle yeni bir rozet oluşturur', () => {
    const badge = Badge.create({
      userId: 'user-1',
      type: BadgeType.FIRST_TASK,
      name: 'İlk görev',
      description: 'İlk görevini tamamladın',
      points: 10,
      metadata: { taskCount: 1 },
    });

    expect(badge.id).toBeDefined();
    expect(badge.userId).toBe('user-1');
    expect(badge.type).toBe(BadgeType.FIRST_TASK);
    expect(badge.name).toBe('İlk görev');
    expect(badge.description).toBe('İlk görevini tamamladın');
    expect(badge.points).toBe(10);
    expect(badge.metadata).toEqual({ taskCount: 1 });
  });

  it('restore veritabanındaki kimliği ve tarihi korur', () => {
    const createdAt = new Date('2026-01-01T00:00:00Z');
    const badge = Badge.restore(
      'badge-1',
      { userId: 'user-1', type: BadgeType.MENTOR, name: 'Mentor', description: '-', points: 50 },
      createdAt,
    );

    expect(badge.id).toBe('badge-1');
    expect(badge.createdAt).toBe(createdAt);
    expect(badge.metadata).toBeUndefined();
  });
});
