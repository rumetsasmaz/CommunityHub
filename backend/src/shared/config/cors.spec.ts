import { getAllowedOrigins } from './cors';

describe('getAllowedOrigins', () => {
  it('production: sadece FRONTEND_URL ve CORS_ORIGINS, yerel adresler yok', () => {
    const origins = getAllowedOrigins({
      NODE_ENV: 'production',
      FRONTEND_URL: 'https://hub.example.com/',
      CORS_ORIGINS: 'https://staging.example.com, https://admin.example.com',
    });

    expect(origins).toEqual([
      'https://hub.example.com',
      'https://staging.example.com',
      'https://admin.example.com',
    ]);
  });

  it('production: FRONTEND_URL yoksa hiçbir tarayıcı adresine izin vermez', () => {
    expect(getAllowedOrigins({ NODE_ENV: 'production' })).toEqual([]);
  });

  it('geliştirme: yerel frontend adreslerini ekler, tekrarları atar', () => {
    const origins = getAllowedOrigins({
      NODE_ENV: 'development',
      FRONTEND_URL: 'http://localhost:3001',
    });

    expect(origins).toContain('http://localhost:3001');
    expect(origins).toContain('http://127.0.0.1:3001');
    expect(origins.filter((o) => o === 'http://localhost:3001')).toHaveLength(
      1,
    );
  });

  it('rastgele bir siteye geliştirmede de izin vermez', () => {
    expect(getAllowedOrigins({ NODE_ENV: 'development' })).not.toContain(
      'https://kotu-site.example',
    );
  });
});
