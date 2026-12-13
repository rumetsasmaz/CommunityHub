import { TagName } from './tag-name.vo';

describe('TagName Value Object', () => {
  const error = 'Tag name must be between 2 and 50 characters';

  it('etiket adını küçük harfe çevirir ve boşlukları siler', () => {
    expect(TagName.create('  Frontend ').value).toBe('frontend');
  });

  it('boş ya da sadece boşluk olan adı reddeder', () => {
    expect(() => TagName.create('')).toThrow(error);
    expect(() => TagName.create('   ')).toThrow(error);
  });

  it('sınır değerler: 2 ve 50 karakter kabul edilir', () => {
    expect(TagName.create('ui').value).toBe('ui');
    expect(TagName.create('a'.repeat(50)).value).toHaveLength(50);
  });

  it('sınır değerler: 1 ve 51 karakter reddedilir', () => {
    expect(() => TagName.create('a')).toThrow(error);
    expect(() => TagName.create('a'.repeat(51))).toThrow(error);
  });

  it('büyük/küçük harf farkı olan iki ad eşittir', () => {
    expect(TagName.create('Backend').equals(TagName.create('BACKEND'))).toBe(true);
  });
});
