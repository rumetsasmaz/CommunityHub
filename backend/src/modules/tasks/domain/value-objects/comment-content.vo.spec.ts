import { CommentContent } from './comment-content.vo';

describe('CommentContent Value Object', () => {
  const error = 'Comment content must be between 1 and 1000 characters';

  it('geçerli bir yorum oluşturur ve boşlukları siler', () => {
    expect(CommentContent.create('  Harika iş!  ').value).toBe('Harika iş!');
  });

  it('boş ya da sadece boşluk olan yorumu reddeder', () => {
    expect(() => CommentContent.create('')).toThrow(error);
    expect(() => CommentContent.create('  \n ')).toThrow(error);
  });

  it('sınır değerler: 1 ve 1000 karakter kabul edilir', () => {
    expect(CommentContent.create('a').value).toBe('a');
    expect(CommentContent.create('a'.repeat(1000)).value).toHaveLength(1000);
  });

  it('1001 karakter reddedilir', () => {
    expect(() => CommentContent.create('a'.repeat(1001))).toThrow(error);
  });
});
