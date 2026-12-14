import { MigrationInterface, QueryRunner } from "typeorm";

/**
 * Bir toplulukta (tenant) birden fazla kulüp olabilmesi için clubs.tenantId'deki
 * benzersizlik kısıtı ve benzersiz index kaldırılır; yerine normal (benzersiz olmayan)
 * bir index konur. Önceden bir toplulukta ikinci kulübü oluşturmak 500 veriyordu.
 */
export class AllowMultipleClubsPerTenant1796940000000 implements MigrationInterface {
    name = 'AllowMultipleClubsPerTenant1796940000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "clubs" DROP CONSTRAINT "UQ_b903a61ba85fad52421c4d077d9"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_b903a61ba85fad52421c4d077d"`);
        await queryRunner.query(`CREATE INDEX "IDX_b903a61ba85fad52421c4d077d" ON "clubs" ("tenantId") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        // Not: Aynı toplulukta birden fazla kulüp varsa benzersizlik geri eklenemez ve bu adım başarısız olur.
        await queryRunner.query(`DROP INDEX "public"."IDX_b903a61ba85fad52421c4d077d"`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_b903a61ba85fad52421c4d077d" ON "clubs" ("tenantId") `);
        await queryRunner.query(`ALTER TABLE "clubs" ADD CONSTRAINT "UQ_b903a61ba85fad52421c4d077d9" UNIQUE ("tenantId")`);
    }

}
