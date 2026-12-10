export class UnbanUserCommand {
  constructor(
    public readonly userId: string,
    public readonly moderatorId: string,
    public readonly reason: string,
  ) {}
}
