export class Usuario {
  constructor(
    public readonly matricula: string,
    public nome: string,
    private bloqueado = false
  ) {}

  estaBloqueado(): boolean {
    return this.bloqueado;
  }

  bloquear(): void {
    this.bloqueado = true;
  }

  desbloquear(): void {
    this.bloqueado = false;
  }
}
