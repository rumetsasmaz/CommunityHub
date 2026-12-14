import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClsService } from 'nestjs-cls';
import { BAN_ACTIONS, UserBan } from '../../../../domain/entities/user-ban.entity';
import { IUserBanRepository } from '../../../../domain/repositories/user-ban.repository.interface';
import { UserBanOrmEntity } from '../entities/user-ban.orm-entity';
import { UserBanMapper } from '../mappers/user-ban.mapper';
import { TENANT_CONTEXT_KEY, TenantContext } from 'src/shared/context/tenant-context';

@Injectable()
export class UserBanRepository implements IUserBanRepository {
  constructor(
    @InjectRepository(UserBanOrmEntity)
    private ormRepository: Repository<UserBanOrmEntity>,
    private cls: ClsService,
  ) {}

  protected getTenantId(): string {
    const tenantContext = this.cls.get<TenantContext>(TENANT_CONTEXT_KEY);
    if (!tenantContext || !tenantContext.tenantId) {
      throw new Error('Tenant context is not set');
    }
    return tenantContext.tenantId;
  }

  protected createTenantQueryBuilder(alias: string) {
    const tenantId = this.getTenantId();
    return this.ormRepository
      .createQueryBuilder(alias)
      .where(`${alias}.tenantId = :tenantId`, { tenantId });
  }

  async save(ban: UserBan): Promise<void> {
    const orm = UserBanMapper.toPersistence(ban);
    const tenantId = this.getTenantId();
    (orm as any).tenantId = tenantId;
    await this.ormRepository.save(orm);
  }

  async findById(id: string): Promise<UserBan | null> {
    const orm = await this.createTenantQueryBuilder('userBan')
      .andWhere('userBan.id = :id', { id })
      .getOne();
    return orm ? UserBanMapper.toDomain(orm) : null;
  }

  /**
   * "Yürürlükteki ban" koşulu. Domain'deki UserBan.isActiveAt ile aynı tanım:
   * gerçek bir ban işlemi, kaldırılmamış, süresiz ya da süresi dolmamış.
   */
  private activeBansQuery(alias: string) {
    return this.createTenantQueryBuilder(alias)
      .andWhere(`${alias}.action IN (:...banActions)`, { banActions: [...BAN_ACTIONS] })
      .andWhere(`${alias}.liftedAt IS NULL`)
      .andWhere(`(${alias}.banUntil IS NULL OR ${alias}.banUntil > :now)`, { now: new Date() });
  }

  async findActiveByUserId(userId: string): Promise<UserBan | null> {
    const orm = await this.activeBansQuery('userBan')
      .andWhere('userBan.userId = :userId', { userId })
      .orderBy('userBan.createdAt', 'DESC')
      .getOne();
    return orm ? UserBanMapper.toDomain(orm) : null;
  }

  async findAllActiveByUserId(userId: string): Promise<UserBan[]> {
    const orms = await this.activeBansQuery('userBan')
      .andWhere('userBan.userId = :userId', { userId })
      .orderBy('userBan.createdAt', 'DESC')
      .getMany();
    return orms.map((orm) => UserBanMapper.toDomain(orm));
  }

  async findActive(limit: number, offset: number): Promise<UserBan[]> {
    const orms = await this.activeBansQuery('userBan')
      .orderBy('userBan.createdAt', 'DESC')
      .take(limit)
      .skip(offset)
      .getMany();
    return orms.map((orm) => UserBanMapper.toDomain(orm));
  }

  async countActive(): Promise<number> {
    return this.activeBansQuery('userBan').getCount();
  }

  async findByUserId(userId: string, limit: number, offset: number): Promise<UserBan[]> {
    const orms = await this.createTenantQueryBuilder('userBan')
      .andWhere('userBan.userId = :userId', { userId })
      .orderBy('userBan.createdAt', 'DESC')
      .take(limit)
      .skip(offset)
      .getMany();
    return orms.map(orm => UserBanMapper.toDomain(orm));
  }

  async findAll(limit: number, offset: number): Promise<UserBan[]> {
    const orms = await this.createTenantQueryBuilder('userBan')
      .orderBy('userBan.createdAt', 'DESC')
      .take(limit)
      .skip(offset)
      .getMany();
    return orms.map(orm => UserBanMapper.toDomain(orm));
  }

  async delete(id: string): Promise<void> {
    await this.createTenantQueryBuilder('userBan')
      .delete()
      .andWhere('userBan.id = :id', { id })
      .execute();
  }

  async countByUserId(userId: string): Promise<number> {
    return this.createTenantQueryBuilder('userBan')
      .andWhere('userBan.userId = :userId', { userId })
      .getCount();
  }
}
