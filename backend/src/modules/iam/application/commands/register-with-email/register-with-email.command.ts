export class RegisterWithEmailCommand {
  constructor(
    public readonly email: string,
    public readonly displayName: string,
    public readonly password: string,
  ) {}
}
