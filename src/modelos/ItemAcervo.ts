import { Emprestavel } from "../interfaces/Emprestavel";

export abstract class ItemAcervo implements Emprestavel {
  private disponivel = true;

  constructor(
    public readonly codigo: string,
    public titulo: string
  ) {}

  verificarDisponibilidade(): boolean {
    return this.disponivel;
  }

  marcarComoEmprestado(): void {
    this.disponivel = false;
  }

  marcarComoDevolvido(): void {
    this.disponivel = true;
  }

  abstract prazoEmprestimoDias(): number;
}
