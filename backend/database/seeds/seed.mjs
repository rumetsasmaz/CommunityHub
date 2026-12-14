// Geliştirme için örnek veri (#17).
//
// Veriyi doğrudan veritabanına yazmak yerine gerçek API'yi bir kullanıcı gibi çağırır.
// Böylece domain kuralları, yetki kontrolleri ve olaylar (bildirimler dahil) gerçek akışla çalışır.
// Bu dosya aynı zamanda API'nin baştan sona bir kullanım örneğidir.
//
// Kullanım (backend açıkken, backend klasöründe):
//   npm run seed
//
// Ayarlar (isteğe bağlı ortam değişkenleri):
//   SEED_API_URL   varsayılan http://localhost:3000/api
//   SEED_PASSWORD  tüm örnek hesapların şifresi; varsayılan aşağıda. Sadece yerel geliştirme içindir.
//
// İki kez çalıştırmak güvenli: ilk örnek hesap zaten varsa hiçbir şey yapmadan çıkar.
// Baştan kurmak için veritabanını sıfırla (docker compose down -v → VERİ SİLER) ve tekrar çalıştır.

const API = process.env.SEED_API_URL ?? 'http://localhost:3000/api';
const PASSWORD = process.env.SEED_PASSWORD ?? 'seed-sifre-123';

const USERS = {
  ayse: { email: 'ayse@seed.test', displayName: 'Ayşe Kurucu' },
  mehmet: { email: 'mehmet@seed.test', displayName: 'Mehmet Üye' },
  zeynep: { email: 'zeynep@seed.test', displayName: 'Zeynep Üye' },
  can: { email: 'can@seed.test', displayName: 'Can Başvuran' },
};

// ---------------------------------------------------------------- yardımcılar

async function request(method, path, { token, tenantId, body } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (tenantId) headers['X-Tenant-Id'] = tenantId;

  let res;
  try {
    res = await fetch(`${API}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (err) {
    throw new Error(`Backend'e ulaşılamadı (${API}). Backend açık mı? (${err.message})`);
  }

  const text = await res.text();
  const data = text ? JSON.parse(text) : undefined;
  if (!res.ok) {
    const message = Array.isArray(data?.message) ? data.message.join(', ') : data?.message;
    const error = new Error(`${method} ${path} → ${res.status} ${message ?? text}`);
    error.status = res.status;
    throw error;
  }
  return data;
}

const step = (msg) => console.log(`• ${msg}`);
const inDays = (days, hour = 19) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
};

async function login(user) {
  const res = await request('POST', '/auth/login', {
    body: { email: user.email, password: PASSWORD },
  });
  return res.accessToken;
}

async function registerOrLogin(user) {
  try {
    const res = await request('POST', '/auth/register', {
      body: { email: user.email, displayName: user.displayName, password: PASSWORD },
    });
    return { token: res.accessToken, id: res.user.id };
  } catch (err) {
    if (err.status !== 409) throw err;
    const token = await login(user);
    const me = await request('GET', '/users/me', { token });
    return { token, id: me.id };
  }
}

// ---------------------------------------------------------------- akış

async function main() {
  console.log(`Örnek veri yükleniyor → ${API}\n`);

  // 0. Zaten yüklendiyse dokunma (idempotent)
  try {
    await login(USERS.ayse);
    console.log('Örnek veri zaten yüklü görünüyor (ayse@seed.test giriş yapabiliyor). Hiçbir şey yapılmadı.');
    console.log('Baştan kurmak için veritabanını sıfırlayıp tekrar çalıştır.');
    return;
  } catch (err) {
    if (err.status !== 401) throw err;
  }

  // 1. Kullanıcılar
  const u = {};
  for (const [key, user] of Object.entries(USERS)) {
    u[key] = await registerOrLogin(user);
  }
  step(`${Object.keys(u).length} kullanıcı`);

  // 2. Topluluk: Ayşe kurar (kurucu olarak FOUNDER rolünü ve tenant'ı alır)
  const community = await request('POST', '/communities', {
    token: u.ayse.token,
    body: {
      name: 'Happy Hacking Topluluğu',
      description: 'Örnek veri: birlikte proje geliştirip öğrenen bir topluluk.',
      visibility: 'PUBLIC',
    },
  });
  const tenantId = community.tenantId;
  const ayse = { token: u.ayse.token, tenantId };
  step(`Topluluk "Happy Hacking Topluluğu" (tenant ${tenantId})`);

  // 3. Üyelik: Mehmet, Zeynep ve Can başvurur; Ayşe ikisini onaylar, Can bekler
  for (const key of ['mehmet', 'zeynep', 'can']) {
    await request('POST', `/communities/${community.id}/apply`, { token: u[key].token });
  }
  const pending = await request('GET', `/communities/${community.id}/pending-members`, ayse);
  for (const key of ['mehmet', 'zeynep']) {
    const membership = pending.find((m) => m.userId === u[key].id);
    await request('POST', `/communities/${community.id}/members/${membership.id}/approve`, ayse);
  }
  step('Üyelikler: Mehmet ve Zeynep onaylı, Can onay bekliyor');

  const as = (key) => ({ token: u[key].token, tenantId });

  // 4. Kulüp: Ayşe kurar; Mehmet onaylı üye, Zeynep başvurmuş; bir duyuru
  const club = await request('POST', '/clubs', {
    ...ayse,
    body: {
      name: 'Web Geliştirme Kulübü',
      description: 'Örnek veri: Next.js ve NestJS ile web uygulamaları geliştiriyoruz.',
      visibility: 'PUBLIC',
    },
  });
  await request('POST', `/clubs/${club.id}/apply`, as('mehmet'));
  await request('POST', `/clubs/${club.id}/apply`, as('zeynep'));
  const clubPending = await request('GET', `/clubs/${club.id}/pending-applications`, ayse);
  const mehmetApplication = clubPending.find((m) => m.userId === u.mehmet.id);
  await request('POST', `/clubs/${club.id}/members/${mehmetApplication.id}/approve`, ayse);
  await request('POST', `/clubs/${club.id}/announcements`, {
    ...ayse,
    body: {
      title: 'Kulübe hoş geldiniz!',
      content: 'İlk buluşmamız gelecek hafta. Takvimden toplantıya göz atın.',
      scope: 'CLUB_ONLY',
      isPinned: true,
    },
  });
  step('Kulüp "Web Geliştirme Kulübü": Mehmet üye, Zeynep başvurmuş, 1 duyuru');

  // 5. Görevler
  const tasks = [
    {
      title: 'Kulüp sayfası için tasarım taslağı',
      description: 'Örnek veri: kulüp detay sayfasının ilk taslağı.',
      assigneeId: u.mehmet.id,
      priority: 'HIGH',
      dueDate: inDays(5),
      points: 20,
    },
    {
      title: 'README güncellemesi',
      description: 'Örnek veri: kurulum adımlarını gözden geçir.',
      priority: 'MEDIUM',
      visibility: 'PUBLIC',
      points: 5,
    },
    {
      title: 'Toplantı notlarını derle',
      description: 'Örnek veri: geçen haftanın notlarını özetle.',
      assigneeId: u.zeynep.id,
      priority: 'LOW',
      dueDate: inDays(10),
      points: 10,
    },
  ];
  for (const task of tasks) {
    await request('POST', '/tasks', { ...ayse, body: task });
  }
  step(`${tasks.length} görev`);

  // 6. Toplantı (gelecek hafta, Mehmet ve Zeynep davetli)
  await request('POST', '/meetings', {
    ...ayse,
    body: {
      title: 'Haftalık durum toplantısı',
      description: 'Örnek veri: ne yaptık, ne yapacağız, nerede takıldık.',
      startTime: inDays(7),
      duration: 30,
      meetingUrl: 'https://meet.example.com/haftalik',
      participantIds: [u.mehmet.id, u.zeynep.id],
    },
  });
  step('1 toplantı (gelecek hafta)');

  // 7. Akış gönderileri
  await request('POST', '/activity-feed/posts', {
    ...as('mehmet'),
    body: { content: 'Merhaba! Topluluğa yeni katıldım, kulüp sayfası görevine başlıyorum 👋' },
  });
  await request('POST', '/activity-feed/posts', {
    ...as('zeynep'),
    body: { content: 'Haftalık toplantıdan önce notları derleyeceğim.' },
  });
  step('2 gönderi');

  console.log('\n✅ Örnek veri yüklendi. Giriş: http://localhost:3001/login\n');
  console.table(
    Object.values(USERS).map((user) => ({ e_posta: user.email, ad: user.displayName, sifre: PASSWORD })),
  );
  console.log('Not: Can topluluğa başvurdu ama onaylanmadı; onay akışını denemek için Ayşe ile girip "Members" sayfasına bak.');
}

main().catch((err) => {
  console.error(`\n❌ ${err.message}`);
  process.exit(1);
});
