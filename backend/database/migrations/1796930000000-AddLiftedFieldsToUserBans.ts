import { MigrationInterface, QueryRunner } from "typeorm";

/**
 * Ban kaldırma (#5): ban kaydı silinmeden "kaldırıldı" bilgisi tutulur.
 * Sütun adları bu tablodaki diğerleri gibi camelCase ("userId", "banUntil").
 */
export class AddLiftedFieldsToUserBans1796930000000 implements MigrationInterface {
    name = 'AddLiftedFieldsToUserBans1796930000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user_bans" ADD "liftedAt" TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "user_bans" ADD "liftedBy" character varying`);
        await queryRunner.query(`ALTER TABLE "user_bans" ADD "liftReason" text`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user_bans" DROP COLUMN "liftReason"`);
        await queryRunner.query(`ALTER TABLE "user_bans" DROP COLUMN "liftedBy"`);
        await queryRunner.query(`ALTER TABLE "user_bans" DROP COLUMN "liftedAt"`);
    }

}
