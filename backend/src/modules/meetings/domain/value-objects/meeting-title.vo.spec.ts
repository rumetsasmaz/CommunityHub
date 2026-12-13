import { MeetingTitle } from './meeting-title.vo';

describe('MeetingTitle Value Object', () => {
  const error = 'Meeting title must be between 3 and 200 characters';

  it('geçerli bir başlık oluşturur ve boşlukları siler', () => {
    const title = MeetingTitle.create('  Haftalık toplantı ');
    expect(title.value).toBe('Haftalık toplantı');
    expect(title.toString()).toBe('Haftalık toplantı');
  });

  it('boş ya da sadece boşluk olan başlığı reddeder', () => {
    expect(() => MeetingTitle.create('')).toThrow(error);
    expect(() => MeetingTitle.create('   ')).toThrow(error);
  });

  it('sınır değerler: 3 ve 200 karakter kabul edilir', () => {
    expect(MeetingTitle.create('abc').value).toBe('abc');
    expect(MeetingTitle.create('a'.repeat(200)).value).toHaveLength(200);
  });

  it('sınır değerler: 2 ve 201 karakter reddedilir', () => {
    expect(() => MeetingTitle.create('ab')).toThrow(error);
    expect(() => MeetingTitle.create('a'.repeat(201))).toThrow(error);
  });
});
