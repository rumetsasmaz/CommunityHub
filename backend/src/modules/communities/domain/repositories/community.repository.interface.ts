import { Community } from '../entities/community.entity';

export interface ICommunityRepository {
  create(community: Community): Promise<void>;
  findById(id: string): Promise<Community | null>;
  findByName(name: string): Promise<Community | null>;
  findAll(): Promise<Community[]>;
  /** En yeniden eskiye; `skip` kadar atlayıp `take` kadar döner, toplam sayıyla birlikte. */
  findPage(skip: number, take: number): Promise<{ data: Community[]; total: number }>;
  findByFounderId(founderId: string): Promise<Community[]>;
  update(community: Community): Promise<void>;
  delete(id: string): Promise<void>;
}
