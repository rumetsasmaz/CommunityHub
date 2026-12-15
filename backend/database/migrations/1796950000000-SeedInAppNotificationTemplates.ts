import { MigrationInterface, QueryRunner } from 'typeorm';

/**
 * NotificationService bir bildirim oluşturmadan önce (type, channel) için şablon arar;
 * şablon yoksa bildirimi sessizce atlar. Tablo hiç doldurulmadığı için hiçbir uygulama içi
 * bildirim oluşmuyordu (#44). Her tür için varsayılan bir IN_APP şablonu ekler.
 *
 * {{anahtar}} yer tutucuları, işleyicilerin metadata'sından doldurulur. Sadece işleyicilerin
 * gerçekten gönderdiği anahtarlar kullanıldı; bilinmeyen bir anahtar metinde olduğu gibi kalır.
 * ON CONFLICT: Elle düzenlenmiş bir şablonun üzerine yazmaz.
 */
const TEMPLATES: Array<[type: string, subject: string, body: string]> = [
  [
    'TASK_ASSIGNED',
    'New task assigned',
    'You have been assigned to "{{taskTitle}}".',
  ],
  ['TASK_UPDATED', 'Task updated', 'A task you are involved in was updated.'],
  [
    'TASK_STATUS_CHANGED',
    'Task status changed',
    'The status of a task you are involved in changed.',
  ],
  [
    'TASK_COMMENT_ADDED',
    'New comment',
    'There is a new comment on "{{taskTitle}}".',
  ],
  ['TASK_DUE_SOON', 'Task due soon', 'A task assigned to you is due soon.'],
  ['TASK_OVERDUE', 'Task overdue', 'A task assigned to you is overdue.'],
  [
    'MEETING_INVITATION',
    'Meeting invitation',
    'You have been invited to a meeting.',
  ],
  [
    'MEETING_UPDATED',
    'Meeting updated',
    'A meeting you are invited to was updated.',
  ],
  [
    'MEETING_CANCELLED',
    'Meeting cancelled',
    'A meeting you are invited to was cancelled.',
  ],
  ['MEETING_REMINDER', 'Meeting reminder', 'You have an upcoming meeting.'],
  [
    'MEETING_STARTING_SOON',
    'Meeting starting soon',
    'A meeting you are invited to is starting soon.',
  ],
  [
    'MEETING_RESPONSE_NEEDED',
    'Response needed',
    'Please respond to a meeting invitation.',
  ],
  ['ROLE_ASSIGNED', 'New role', 'You have been given a new role.'],
  ['ACCOUNT_UPDATED', 'Account updated', 'Your account details were updated.'],
  ['DAILY_DIGEST', 'Daily digest', 'Here is your daily summary.'],
  ['WEEKLY_DIGEST', 'Weekly digest', 'Here is your weekly summary.'],
];

export class SeedInAppNotificationTemplates1796950000000
  implements MigrationInterface
{
  name = 'SeedInAppNotificationTemplates1796950000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    for (const [type, subject, body] of TEMPLATES) {
      await queryRunner.query(
        `INSERT INTO "notification_templates" ("id", "type", "channel", "subject", "bodyTemplate")
         VALUES (gen_random_uuid(), $1, 'IN_APP', $2, $3)
         ON CONFLICT ("type", "channel") DO NOTHING`,
        [type, subject, body],
      );
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DELETE FROM "notification_templates"
       WHERE "channel" = 'IN_APP' AND "type" = ANY($1::"public"."notification_templates_type_enum"[])`,
      [TEMPLATES.map(([type]) => type)],
    );
  }
}
