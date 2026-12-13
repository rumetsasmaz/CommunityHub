# Yakup – Öğrenme notları

## Proje ne yapıyor?
CommunityHub, toplulukları yönetmek için bir platform. Bir topluluk üyelerini, kulüplerini, toplantılarını, görevlerini, bildirimlerini ve paylaşım akışını tek yerden yönetebiliyor. Backend NestJS, frontend Next.js ile yazılmış ve ikisi aynı repoda (monorepo) duruyor.

## Öğrendiğim 3 şey
<!-- Yakup: bunları kendi cümlelerinle doldur. Fikir için: monorepo, backend modülleri
     (iam, communities, clubs, meetings, tasks, notifications, activity-feed, security-moderation),
     domain / application / infrastructure / presentation katmanları, CQRS (command / query). -->
1. Backend modülleri 4 katmana ayrılmış: presentation istekleri alır, application işi yönetir, domain kuralları tutar, infrastructure veritabanıyla konuşur
2. Push sadece branch'imi GitHub'a yüklüyor; değişikliğin main'e girmesi için PR açıp review beklemem gerekiyor
3. Value object'ler (ör. TaskTitle) geçersiz bir değerle oluşturulamıyor; kural tek yerde olduğu için hatalı veri sisteme giremiyor

## Anlamadığım 1 şey
Push ettikten sonra neden rebase yapmamalıyım, merge ile farkı ne?

