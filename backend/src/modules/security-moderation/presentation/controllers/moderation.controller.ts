import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  Query,
  HttpCode,
  HttpStatus,
  Req,
  UseGuards,
  ValidationPipe,
  DefaultValuePipe,
  ParseIntPipe,
  BadRequestException,
  ParseEnumPipe,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { JwtAuthGuard } from 'src/modules/iam/infrastructure/guards/jwt-auth.guard';
import { TenantAccessGuard } from 'src/shared/guards/tenant-access.guard';
import { TenantContextCompleteGuard } from 'src/shared/guards/tenant-context-complete.guard';
import { RolesGuard } from 'src/modules/iam/infrastructure/guards/roles.guard';
import { Roles } from 'src/modules/iam/infrastructure/decorators/roles.decorator';
import { RoleType } from 'src/modules/iam/domain/enums/role-type.enum';
import { CurrentUser } from 'src/shared/infrastructure/decorators/current-user.decorator';
import { CreateReportCommand } from '../../application/commands/create-report/create-report.command';
import { ResolveReportCommand } from '../../application/commands/resolve-report/resolve-report.command';
import { BanUserCommand } from '../../application/commands/ban-user/ban-user.command';
import { GetReportsQuery } from '../../application/queries/get-reports/get-reports.query';
import { GetRolesQuery } from '../../application/queries/get-roles/get-roles.query';
import { CreateReportDto } from '../../application/dto/create-report.dto';
import { ResolveReportDto } from '../../application/dto/resolve-report.dto';
import { BanUserDto } from '../../application/dto/ban-user.dto';
import { UnbanUserDto } from '../../application/dto/unban-user.dto';
import { UnbanUserCommand } from '../../application/commands/unban-user/unban-user.command';
import { ReportStatus } from '../../domain/enums/report-status.enum';
import { GetActiveBansQuery } from '../../application/queries/get-active-bans/get-active-bans.query';

/**
 * Projede henüz global ValidationPipe yok (bkz. issue #3). O gelene kadar yeni
 * endpoint'lerin DTO kurallarını burada çalıştırıyoruz.
 */
const validate = new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true });

@Controller('security-moderation')
@UseGuards(JwtAuthGuard, TenantContextCompleteGuard, TenantAccessGuard, RolesGuard)
export class ModerationController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post('reports')
  async createReport(
    @CurrentUser('id') userId: string,
    @Body(validate) dto: CreateReportDto,
  ): Promise<{ reportId: string }> {
    const reportId = await this.commandBus.execute(
      new CreateReportCommand(
        userId,
        dto.targetUserId,
        dto.targetContentId,
        dto.reason,
        dto.description,
      ),
    );
    return { reportId };
  }

  @Get('reports')
  @Roles(RoleType.ADMIN, RoleType.SUPER_ADMIN)
  async getReports(
    @Query('status', new ParseEnumPipe(ReportStatus, { optional: true }))
    status: ReportStatus | undefined,
    @Query('limit', new DefaultValuePipe(20), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(0), ParseIntPipe) offset: number,
  ): Promise<any> {
    return this.queryBus.execute(
      new GetReportsQuery(status, limit, offset),
    );
  }

  @Post('reports/:reportId/resolve')
  @Roles(RoleType.ADMIN, RoleType.SUPER_ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  async resolveReport(
    @Param('reportId') reportId: string,
    @Body(validate) dto: ResolveReportDto,
    @CurrentUser('id') userId: string,
  ): Promise<void> {
    await this.commandBus.execute(
      new ResolveReportCommand(reportId, userId, dto.resolutionNotes),
    );
  }

  @Post('users/:userId/ban')
  @Roles(RoleType.SUPER_ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  async banUser(
    @Param('userId') userId: string,
    @Body(validate) dto: BanUserDto,
    @CurrentUser('id') moderatorId: string,
  ): Promise<void> {
    const banUntil = dto.banUntil ? new Date(dto.banUntil) : undefined;
    if (banUntil && banUntil.getTime() <= Date.now()) {
      throw new BadRequestException('banUntil must be in the future');
    }
    await this.commandBus.execute(
      new BanUserCommand(userId, dto.action, dto.reason, moderatorId, banUntil),
    );
  }

  /** Kullanıcının yürürlükteki banlarını kaldırır. Ban gibi sadece SUPER_ADMIN yapabilir. */
  @Post('users/:userId/unban')
  @Roles(RoleType.SUPER_ADMIN)
  @HttpCode(HttpStatus.OK)
  async unbanUser(
    @Param('userId') userId: string,
    @Body(validate) dto: UnbanUserDto,
    @CurrentUser('id') moderatorId: string,
  ): Promise<{ liftedBanIds: string[] }> {
    const liftedBanIds: string[] = await this.commandBus.execute(
      new UnbanUserCommand(userId, moderatorId, dto.reason),
    );
    return { liftedBanIds };
  }

  /** Topluluktaki yürürlükteki banlar (moderasyon paneli için). */
  @Get('bans')
  @Roles(RoleType.ADMIN, RoleType.SUPER_ADMIN)
  async getActiveBans(
    @Query('limit', new DefaultValuePipe(20), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(0), ParseIntPipe) offset: number,
  ): Promise<unknown> {
    return this.queryBus.execute(new GetActiveBansQuery(limit, offset));
  }

  @Get('roles')
  async getRoles(): Promise<any> {
    return this.queryBus.execute(new GetRolesQuery());
  }
}
