import { ServiceUnavailableException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { HealthController } from './health.controller';

describe('HealthController', () => {
  it('veritabanı cevap verince ok döner', async () => {
    const dataSource = { query: jest.fn().mockResolvedValue([{ '?column?': 1 }]) };
    const controller = new HealthController(dataSource as unknown as DataSource);

    await expect(controller.check()).resolves.toEqual({ status: 'tamam', db: 'up' });
    expect(dataSource.query).toHaveBeenCalledWith('SELECT 1');
  });

  it('veritabanı hata verince 503 fırlatır', async () => {
    const dataSource = { query: jest.fn().mockRejectedValue(new Error('connection refused')) };
    const controller = new HealthController(dataSource as unknown as DataSource);

    await expect(controller.check()).rejects.toBeInstanceOf(ServiceUnavailableException);
  });
});
