# Mesajlaşma ve sesli kanallar: tasarım ve yol haritası

> Durum: **Taslak / kabul edildi (karar: 15 Aralık 2026)** · Sahibi: Rumet
> Hedef: Özel mesaj (DM), WhatsApp tarzı gruplar, Discord tarzı topluluk kanalları ve sesli kanallar.

## Karar özeti

| Konu | Karar |
|---|---|
| Kim yapıyor | Rumet (+ Claude). Ekip mevcut turlardaki işlerine devam ediyor. |
| Ne zaman | **Faz 0 ve Faz 1 şimdi** başlıyor, mevcut turlarla paralel. **Faz 2, 3 ve 4, mevcut turların (Tur 1-3) ve yayına hazırlık işlerinin tamamı bitince** başlıyor. |
| Model | Üç ayrı özellik değil, tek bir **Konuşma (Conversation)** kavramı: `DIRECT`, `GROUP`, `CHANNEL` |
| Yazılı sohbet | Mevcut altyapıyla: Socket.IO, Redis/Bull, CQRS olayları, PostgreSQL |
| Ses | Medya sunucusu yazılmıyor; hazır, açık kaynak bir SFU (öneri: **LiveKit**). Bizim backend sadece yetki verir. |

## Neden önce yazılı, sonra ses?

| | Yazılı sohbet | Sesli kanal |
|---|---|---|
| Veri nereden geçer | Bizim sunucu; veritabanına kaydedilir | Kullanıcılar arasında canlı akar (WebRTC); kaydedilmez |
| Gereken altyapı | Elimizde var | Ayrı bir medya sunucusu (SFU) + TURN sunucusu |
| Zorluk | Orta | Yüksek |

Discord'da da sesli kanal, kanal listesindeki bir kanal türüdür. Ses, yazılı kanalların üstüne kurulur.

---

## Domain modeli (yeni `messaging` modülü)

Diğer modüllerle aynı 4 katman: `presentation / application / domain / infrastructure`.

```
Conversation
├── id, type: DIRECT | GROUP | CHANNEL
├── tenantId?      → CHANNEL için zorunlu (topluluğa bağlı); DIRECT/GROUP için boş (topluluktan bağımsız)
├── clubId?        → kulüp kanalıysa
├── kind?          → CHANNEL için: TEXT | VOICE (VOICE = Faz 4)
├── name?, topic?  → GROUP ve CHANNEL için
├── createdBy, createdAt
└── kurallar:
    - DIRECT tam olarak 2 katılımcıdan oluşur ve aynı iki kişi arasında tektir
    - GROUP'ta en az bir yönetici (OWNER/ADMIN) kalmak zorundadır
    - CHANNEL'a erişim topluluk/kulüp üyeliğinden ve rolden gelir

Participant
├── conversationId, userId, role: OWNER | ADMIN | MEMBER
├── lastReadMessageId   → okunmamış sayısı ve okundu bilgisi
├── mutedUntil?
└── joinedAt, leftAt?

Message
├── id, conversationId, authorId
├── content (metin; Faz 3'te ekler)
├── replyToId?          → yanıt (Faz 3)
├── editedAt?, deletedAt?  → silinen mesaj "silindi" olarak kalır, içerik temizlenir
└── createdAt
```

**Tek model kullanmanın faydası:** Mesaj gönderme, okundu bilgisi, bildirim ve moderasyon kodu bir kez yazılıyor ve üç türde de çalışıyor.

### Olaylar (domain events)
`ConversationCreated`, `ParticipantAdded`, `ParticipantRemoved`, `MessageSent`, `MessageEdited`, `MessageDeleted`

> ⚠️ **Ön koşul:** Bugün projede domain olayları işleyicilere ulaşmıyor (örnek veri yüklenirken bulundu: görev atama ve toplantı daveti hiç bildirim üretmedi). Mesajlaşma tamamen olaylara dayandığı için Faz 0'da düzeltiliyor.

## Bir mesajın yolu

```
Tarayıcı ──WebSocket (namespace /messaging)──▶ MessagingGateway
   └─ 'message:send' ──▶ SendMessageCommand ──▶ SendMessageHandler
                                                 ├─ katılımcı mı? yasaklı mı? (yetki + moderasyon)
                                                 ├─ veritabanına kaydet
                                                 └─ MessageSentEvent
                                                      ├─▶ Socket.IO odası "conversation:<id>" → çevrimiçi katılımcılara anında
                                                      └─▶ notifications modülü → çevrimdışı katılımcılara bildirim
```

- **Göndermek** WebSocket ile (anlık); **geçmiş** REST ile, imleç tabanlı sayfalama: `GET /conversations/:id/messages?before=<messageId>&limit=50`
- Tarayıcı tek bir WebSocket bağlantısı açar; bildirimler (#7) ve mesajlaşma aynı kimlik doğrulamayı (`ws-auth.adapter.ts`) kullanır.

## API taslağı (Faz 1)

| Metot | Yol | Ne |
|---|---|---|
| POST | `/conversations/direct` | `{ userId }` → var olan DM'i döndürür ya da oluşturur |
| POST | `/conversations/groups` | `{ name, participantIds }` |
| GET | `/conversations` | Benim konuşmalarım + son mesaj + okunmamış sayısı |
| GET | `/conversations/:id/messages` | Geçmiş (sayfalı) |
| POST | `/conversations/:id/participants` | Gruba üye ekle (yönetici) |
| DELETE | `/conversations/:id/participants/:userId` | Çıkar / gruptan ayrıl |
| POST | `/conversations/:id/read` | `{ messageId }` okundu işareti |

WebSocket olayları: `message:send`, `message:new`, `conversation:read`, sonra (Faz 3) `typing:start`, `typing:stop`, `presence:update`.

---

## Fazlar

### Faz 0: Ön koşullar — **şimdi**
- [ ] Domain olaylarının işleyicilere ulaşmaması (ayrı issue, Rumet)
- [ ] #7 Gerçek zamanlı bildirimler (Şuayb): frontend'in WebSocket'e bağlanması
- [ ] #19 Sayfalama, #23 e2e testleri (gerçek zamanlı özellikler elle test edilemeyecek kadar karmaşık)

### Faz 1: Özel mesaj ve gruplar (WhatsApp çekirdeği) — **şimdi, Rumet**
- [ ] `messaging` modülü: model, migration, repository, CQRS komut ve sorguları
- [ ] `MessagingGateway` (Socket.IO odaları), REST geçmişi
- [ ] Frontend: konuşma listesi, sohbet ekranı, profil sayfasında "Mesaj gönder" (#37 ile bağlantı)
- [ ] Gruplar: oluştur, üye ekle/çıkar, yönetici, gruptan ayrıl
- [ ] Testler: domain kuralları (birim), mesaj akışı (e2e)

### Faz 2: Topluluk kanalları (Discord yazı kanalları) — **mevcut her şey bitince**
- [ ] Topluluk ve kulüplere bağlı `CHANNEL` konuşmaları; sol menüde kanal listesi
- [ ] Kanal yetkileri: mevcut roller (FOUNDER/ADMIN) ve kulüp rolleri yeniden kullanılır
- [ ] Moderasyon: mesaj raporlama, kanalda susturma; mevcut `security-moderation` modülüne bağlanır (ban'ler mesajlaşmada da uygulanır)
- [ ] Duyuruların kanala sabitlenmesi

### Faz 3: Sohbeti zenginleştirme — **mevcut her şey bitince**
- [ ] Çevrimiçi durumu (presence), "yazıyor…", okundu bilgisi
- [ ] Dosya/resim ekleri: S3 uyumlu depolama (yerelde MinIO, Docker'da)
- [ ] Tepkiler (emoji), yanıtlar, mesajda `@bahsetme` → bildirim
- [ ] Mesaj arama (PostgreSQL tam metin araması ile başlangıç)
- [ ] Mesaj düzenleme/silme kuralları, spam için hız sınırı

### Faz 4: Sesli kanallar — **mevcut her şey bitince**
- [ ] SFU seçimi ve kurulumu (öneri: LiveKit; Docker'da çalışır, NestJS için sunucu SDK'sı ve React bileşenleri var). Alternatif: mediasoup (daha esnek, çok daha fazla iş).
- [ ] TURN sunucusu (kullanıcılar güvenlik duvarı arkasındayken bağlantı için)
- [ ] Backend'in rolü: "Bu kullanıcı bu ses kanalına girebilir mi?" kontrolü + SFU için kısa ömürlü giriş token'ı. **Ses verisi bizim sunucumuzdan geçmez.**
- [ ] Frontend: kanala katıl/ayrıl, konuşan kişi göstergesi, sustur
- [ ] Sonra: kamera ve ekran paylaşımı (aynı altyapı)
- [ ] **Toplantılarla bütünleşme:** Toplantının "Katıl" butonu sesli odaya götürür, katılım kaydı (attendance) otomatik tutulur

### Faz 5: Ölçek ve güvenlik — gerektiğinde
- [ ] Birden fazla backend sunucusu için Socket.IO Redis adaptörü
- [ ] Mesaj saklama süresi ve veri silme
- [ ] Uçtan uca şifreleme (sadece DM): ayrı ve büyük bir karar

## Mevcut özelliklerin gelişmiş hali (Faz 2-4 ile birlikte)

| Bugün | Mesajlaşma ile |
|---|---|
| Görevler | Her görevin sohbet odası, görevde `@bahsetme` |
| Toplantılar | Tek tıkla sesli oda, otomatik katılım kaydı, notların kanala düşmesi |
| Kulüpler | Kulübe ait kanallar, duyurular kanalda sabitli |
| Bildirimler | Okunmamış mesaj sayısı, sessize alma, kanal bazında tercihler |
| Moderasyon | Mesaj raporlama, kanalda susturma |
| Profil | "Mesaj gönder", çevrimiçi durumu |

## Sıralama (genel yol haritası)

1. **Şimdi:** Faz 0 (olay hatası) + Faz 1 (DM ve gruplar), Rumet. Ekip Tur 1-2'ye devam ediyor.
2. **Tur 3 ile birlikte:** Yayına hazırlık (üretim Docker imajları, ban'lerin uygulanması, veritabanı log seviyesi, şifre sıfırlama, e-posta doğrulama, deploy).
3. **Mevcut her şey bitince:** Faz 2 → Faz 3 → Faz 4.

## Açık sorular
- DM'ler topluluktan bağımsız mı (herkes herkese yazabilir mi), yoksa sadece ortak bir topluluğun üyeleri mi birbirine yazabilir? *Öneri: ortak topluluk şartı (spam'e karşı).*
- Mesaj geçmişi ne kadar saklanacak?
- LiveKit'i kendimiz mi barındıracağız, bulut hizmetini mi kullanacağız? (Yayına hazırlık turunda karar)
