import { ItemAcervo } from "../modelos/ItemAcervo";
import { Usuario } from "../modelos/Usuario";
import { Emprestimo } from "../modelos/Emprestimo";
import { ItemIndisponivelException } from "../excecoes/ItemIndisponivelException";
import { UsuarioBloqueadoException } from "../excecoes/UsuarioBloqueadoException";
import { ItemNaoEncontradoException } from "../excecoes/ItemNaoEncontradoException";
import { UsuarioNaoEncontradoException } from "../excecoes/UsuarioNaoEncontradoException";

export class Biblioteca {
  private usuarios: Usuario[] = [];
  private itens: ItemAcervo[] = [];
  // A lista guarda somente empréstimos que ainda estão ativos.
  private emprestimos: Emprestimo[] = [];

  cadastrarUsuario(usuario: Usuario): void {
    if (this.usuarios.some((u) => u.matricula === usuario.matricula)) {
      throw new Error(`Já existe usuário com matrícula ${usuario.matricula}.`);
    }
    this.usuarios.push(usuario);
  }

  cadastrarItem(item: ItemAcervo): void {
    if (this.itens.some((i) => i.codigo === item.codigo)) {
      throw new Error(`Já existe item com código ${item.codigo}.`);
    }
    this.itens.push(item);
  }

  emprestar(matricula: string, codigo: string): Emprestimo {
    // A ordem das validações segue a orientação da atividade.
    const usuario = this.usuarios.find((u) => u.matricula === matricula);
    if (!usuario) {
      throw new UsuarioNaoEncontradoException(matricula);
    }

    const item = this.itens.find((i) => i.codigo === codigo);
    if (!item) {
      throw new ItemNaoEncontradoException(codigo);
    }

    if (usuario.estaBloqueado()) {
      throw new UsuarioBloqueadoException(matricula);
    }

    if (!item.verificarDisponibilidade()) {
      throw new ItemIndisponivelException(codigo);
    }

    const emprestimo = new Emprestimo(usuario, item);
    item.marcarComoEmprestado();
    this.emprestimos.push(emprestimo);

    return emprestimo;
  }

  devolver(codigo: string): void {
    const indice = this.emprestimos.findIndex(
      (emprestimo) => emprestimo.item.codigo === codigo
    );

    if (indice === -1) {
      const itemExiste = this.itens.some((item) => item.codigo === codigo);
      if (!itemExiste) {
        throw new ItemNaoEncontradoException(codigo);
      }
      throw new ItemIndisponivelException(codigo);
    }

    const emprestimo = this.emprestimos[indice];
    emprestimo.item.marcarComoDevolvido();
    this.emprestimos.splice(indice, 1);
  }

  itensDisponiveis(): ItemAcervo[] {
    return this.itens.filter((item) => item.verificarDisponibilidade());
  }

  listarEmprestimosAtivos(): Emprestimo[] {
    return [...this.emprestimos];
  }
}
