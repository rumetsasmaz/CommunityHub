import { TaskDescription } from './task-description.vo';

describe('TaskDescription Value Object', () => {
  const error = 'Task description must not exceed 2000 characters';

  it('geçerli bir açıklama oluşturur ve boşlukları siler', () => {
    expect(TaskDescription.create('  Slaytları hazırla  ').value).toBe('Slaytları hazırla');
  });

  it('açıklama isteğe bağlıdır: boş metin kabul edilir', () => {
    expect(TaskDescription.create('').value).toBe('');
  });

  it('tam 2000 karakter kabul edilir', () => {
    expect(TaskDescription.create('a'.repeat(2000)).value).toHaveLength(2000);
  });

  it('2001 karakter reddedilir', () => {
    expect(() => TaskDescription.create('a'.repeat(2001))).toThrow(error);
  });

  it('uzunluğu boşluklar silindikten sonra ölçer', () => {
    expect(TaskDescription.create(` ${'a'.repeat(2000)} `).value).toHaveLength(2000);
  });
});
