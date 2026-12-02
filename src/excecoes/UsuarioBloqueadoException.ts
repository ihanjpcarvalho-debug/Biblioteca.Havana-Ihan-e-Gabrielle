import { BibliotecaException } from "./BibliotecaException";

export class UsuarioBloqueadoException extends BibliotecaException {
  constructor(matricula: string) {
    super(`O usuário com matrícula ${matricula} está bloqueado e não pode realizar empréstimos.`);
    this.name = "UsuarioBloqueadoException";
  }
}
