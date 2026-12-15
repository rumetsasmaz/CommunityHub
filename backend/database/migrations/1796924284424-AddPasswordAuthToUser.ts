import { MigrationInterface, QueryRunner } from "typeorm";

/**
 * E-posta/şifre ile giriş (#8):
 * - users.password_hash: bcrypt hash'i (Google kullanıcılarında NULL)
 * - users.google_id artık NULL olabilir (e-posta kullanıcılarının Google kimliği yok)
 */
export class AddPasswordAuthToUser1796924284424 implements MigrationInterface {
    name = 'AddPasswordAuthToUser1796924284424'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" ADD "password_hash" character varying`);
        await queryRunner.query(`ALTER TABLE "users" ALTER COLUMN "google_id" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        // Not: Google kimliği olmayan (e-postayla kayıtlı) kullanıcı varsa SET NOT NULL başarısız olur.
        // Geri almadan önce o kullanıcıların ne olacağına karar verilmeli.
        await queryRunner.query(`ALTER TABLE "users" ALTER COLUMN "google_id" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "password_hash"`);
    }

}
