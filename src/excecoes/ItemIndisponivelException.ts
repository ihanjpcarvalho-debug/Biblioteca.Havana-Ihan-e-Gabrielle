import { BibliotecaException } from "./BibliotecaException";

export class ItemIndisponivelException extends BibliotecaException {
  constructor(codigo: string) {
    super(`O item com código ${codigo} está indisponível para empréstimo.`);
    this.name = "ItemIndisponivelException";
  }
}
