/**
 * Tarayıcıdan API'ye (HTTP ve WebSocket) hangi sitelerin istek atabileceği.
 *
 * Önceden geliştirmede `origin: true` vardı: tarayıcı HER siteye "izinli" cevabı alıyordu,
 * üstelik `credentials: true` ile. Şimdi her ortamda açık bir liste var:
 * - FRONTEND_URL (asıl frontend)
 * - CORS_ORIGINS: virgülle ayrılmış ek adresler (ör. staging, ikinci bir alan adı)
 * - Sadece production dışında: yerel geliştirme adresleri
 *
 * Origin başlığı olmayan istekler (curl, Postman, sunucudan sunucuya) CORS'un
 * konusu değildir; tarayıcı dışı oldukları için izin verilir. Yetki kontrolünü
 * zaten JWT ve guard'lar yapıyor.
 */
const DEV_ORIGINS = [
  'http://localhost:3001',
  'http://127.0.0.1:3001',
  // Backend'in kendi sunduğu test sayfaları (express.static)
  'http://localhost:3000',
];

export function getAllowedOrigins(
  env: NodeJS.ProcessEnv = process.env,
): string[] {
  const extra = (env.CORS_ORIGINS ?? '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  const origins = [env.FRONTEND_URL, ...extra];
  if (env.NODE_ENV !== 'production') {
    origins.push(...DEV_ORIGINS);
  }

  // Sondaki "/" Origin başlığında olmaz; karşılaştırma tutsun diye temizle
  return [
    ...new Set(
      origins
        .filter((o): o is string => Boolean(o))
        .map((o) => o.replace(/\/+$/, '')),
    ),
  ];
}

type OriginCallback = (err: Error | null, allow?: boolean) => void;

/** `enableCors` ve `@WebSocketGateway({ cors })` için ortak `origin` fonksiyonu. */
export function corsOrigin(
  origin: string | undefined,
  callback: OriginCallback,
): void {
  callback(null, !origin || getAllowedOrigins().includes(origin));
}
