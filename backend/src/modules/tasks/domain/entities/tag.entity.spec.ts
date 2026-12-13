import { Tag } from './tag.entity';

describe('Tag Entity', () => {
  it('adı TagName kurallarıyla normalleştirir', () => {
    const tag = Tag.create({ name: ' Frontend ', color: '#ff0000' });
    expect(tag.name.value).toBe('frontend');
    expect(tag.color).toBe('#ff0000');
  });

  it('geçersiz adı reddeder', () => {
    expect(() => Tag.create({ name: 'a' })).toThrow();
  });
});
