import { TaskTitle } from './task-title.vo';

describe('TaskTitle Value Object', () => {
  const error = 'Task title must be between 3 and 200 characters';

  it('geçerli bir başlık oluşturur', () => {
    expect(TaskTitle.create('Sunum hazırla').value).toBe('Sunum hazırla');
  });

  it('baştaki ve sondaki boşlukları siler', () => {
    expect(TaskTitle.create('   Sunum hazırla  ').value).toBe('Sunum hazırla');
  });

  it('boş başlığı reddeder', () => {
    expect(() => TaskTitle.create('')).toThrow(error);
  });

  it('sadece boşluktan oluşan başlığı reddeder', () => {
    expect(() => TaskTitle.create('    ')).toThrow(error);
  });

  it('sınır değerler: 3 ve 200 karakter kabul edilir', () => {
    expect(TaskTitle.create('abc').value).toBe('abc');
    expect(TaskTitle.create('a'.repeat(200)).value).toHaveLength(200);
  });

  it('sınır değerler: 2 ve 201 karakter reddedilir', () => {
    expect(() => TaskTitle.create('ab')).toThrow(error);
    expect(() => TaskTitle.create('a'.repeat(201))).toThrow(error);
  });

  it('uzunluğu boşluklar silindikten sonra ölçer', () => {
    expect(() => TaskTitle.create('  ab  ')).toThrow(error);
  });

  it('aynı değerli iki başlık eşittir', () => {
    expect(TaskTitle.create('Sunum').equals(TaskTitle.create(' Sunum '))).toBe(true);
    expect(TaskTitle.create('Sunum').equals(TaskTitle.create('Rapor'))).toBe(false);
  });
});
