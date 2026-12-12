# Atacan – Öğrenme notları

## Proje ne yapıyor?
CommunityHub, toplulukları yönetmek için yapılmış bir platform. Bir topluluğun üyelerini, kulüplerini, toplantılarını, görevlerini ve bildirimlerini tek yerden yönetmeyi sağlıyor. Backend NestJS ile, frontend Next.js ile yazılmış ve ikisi aynı repoda duruyor.

## Öğrendiğim 3 şey
1. **Monorepo:** Backend ve frontend ayrı uygulamalar ama tek repoda tutuluyor. Her birinin kendi `package.json` dosyası var, yani ayrı ayrı kurulup çalıştırılabiliyorlar.
2. **Modül içindeki 4 katman:** `domain` işin kurallarını ve varlıkları (`Club`, `ClubMember`) tutuyor, `application` yapılacak işleri, `infrastructure` veritabanı tarafını (TypeORM), `presentation` ise HTTP isteklerini karşılayan controller'ı. Bir istek controller → command/query → domain → veritabanı yolunu izliyor.
3. **CQRS:** Veriyi değiştiren işler `commands` (örneğin `create-club`, `approve-member-application`), sadece okuyan işler `queries` (örneğin `get-all-clubs`) olarak ayrı klasörlerde duruyor.

## Anlamadığım 1 şey
Domain katmanında repository için sadece arayüz (`IClubRepository`) yazılıp asıl kodun `infrastructure` içinde olmasının avantajı ne? Doğrudan TypeORM kullansak ne kaybederiz?
