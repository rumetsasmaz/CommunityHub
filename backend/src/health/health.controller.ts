import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { DataSource } from 'typeorm';

/**
 * Uygulamanın ve veritabanının ayakta olup olmadığını söyler.
 * main.ts'teki `setGlobalPrefix('api')` sayesinde adresi `/api/health` olur.
 * Docker healthcheck ve izleme araçları bu adresi kullanır; giriş (JWT) ya da
 * X-Tenant-Id gerektirmez.
 */
@ApiTags('health')
@Controller('health')
export class HealthController {
  constructor(private readonly dataSource: DataSource) {}

  @Get()
  @ApiOperation({ summary: 'Uygulama ve veritabanı sağlık kontrolü' })
  @ApiResponse({ status: 200, description: 'Her şey ayakta', schema: { example: { status: 'ok', db: 'up' } } })
  @ApiResponse({ status: 503, description: 'Veritabanına ulaşılamıyor' })
  async check(): Promise<{ status: 'ok'; db: 'up' }> {
    try {
      await this.dataSource.query('SELECT 1');
    } catch {
      throw new ServiceUnavailableException({ status: 'error', db: 'down' });
    }
    return { status: 'ok', db: 'up' };
  }
}
