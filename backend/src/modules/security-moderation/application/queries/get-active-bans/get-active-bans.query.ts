export class GetActiveBansQuery {
  constructor(
    public readonly limit: number = 20,
    public readonly offset: number = 0,
  ) {}
}
