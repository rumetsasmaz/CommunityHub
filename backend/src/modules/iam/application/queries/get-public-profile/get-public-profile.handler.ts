import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { Inject, NotFoundException } from '@nestjs/common';
import { GetPublicProfileQuery } from './get-public-profile.query';
import { PublicUserProfileDto } from '../../dto/public-user-profile.dto';
import type { IUserRepository } from '../../../domain/repositories/user.repository.interface';

@QueryHandler(GetPublicProfileQuery)
export class GetPublicProfileHandler
  implements IQueryHandler<GetPublicProfileQuery>
{
  constructor(
    @Inject('IUserRepository')
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(query: GetPublicProfileQuery): Promise<PublicUserProfileDto> {
    const user = await this.userRepository.findById(query.userId);

    // Askıya alınmış kullanıcıyı "yok" gibi gösteriyoruz: aynı 404 mesajı,
    // böylece hesabın varlığı ya da durumu dışarı sızmıyor.
    if (!user || !user.isActive()) {
      throw new NotFoundException('User not found');
    }

    return PublicUserProfileDto.fromDomain(user);
  }
}
