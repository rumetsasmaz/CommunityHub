import { MeetingDuration } from './meeting-duration.vo';

describe('MeetingDuration Value Object', () => {
  const error = 'Meeting duration must be between 15 and 480 minutes';

  it('15 dakikanın katı olan geçerli bir süre oluşturur', () => {
    const duration = MeetingDuration.create(90);
    expect(duration.minutes).toBe(90);
    expect(duration.hours).toBe(1);
    expect(duration.remainingMinutes).toBe(30);
  });

  it('sınır değerler: 15 ve 480 dakika kabul edilir', () => {
    expect(MeetingDuration.create(15).minutes).toBe(15);
    expect(MeetingDuration.create(480).minutes).toBe(480);
  });

  it('sınır değerler: 0 ve 495 dakika reddedilir', () => {
    expect(() => MeetingDuration.create(0)).toThrow(error);
    expect(() => MeetingDuration.create(495)).toThrow(error);
  });

  it('15 dakikanın katı olmayan süreyi reddeder', () => {
    expect(() => MeetingDuration.create(20)).toThrow(error);
  });

  it('tam sayı olmayan ve negatif süreyi reddeder', () => {
    expect(() => MeetingDuration.create(15.5)).toThrow(error);
    expect(() => MeetingDuration.create(-15)).toThrow(error);
  });

  describe('toString', () => {
    it('bir saatten kısa süreyi dakika olarak yazar', () => {
      expect(MeetingDuration.create(45).toString()).toBe('45m');
    });

    it('tam saatleri sadece saat olarak yazar', () => {
      expect(MeetingDuration.create(120).toString()).toBe('2h');
    });

    it('saat ve dakikayı birlikte yazar', () => {
      expect(MeetingDuration.create(75).toString()).toBe('1h 15m');
    });
  });
});
