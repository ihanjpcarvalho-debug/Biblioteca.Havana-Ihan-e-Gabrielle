import { Biblioteca } from "./servicos/Biblioteca";
import { Usuario } from "./modelos/Usuario";
import { Livro } from "./modelos/Livro";
import { DVD } from "./modelos/DVD";
import { Periodico } from "./modelos/Periodico";
import { Equipamento } from "./modelos/Equipamento";
import { BibliotecaException } from "./excecoes/BibliotecaException";
import { ItemIndisponivelException } from "./excecoes/ItemIndisponivelException";
import { UsuarioBloqueadoException } from "./excecoes/UsuarioBloqueadoException";
import { ItemNaoEncontradoException } from "./excecoes/ItemNaoEncontradoException";
import { UsuarioNaoEncontradoException } from "./excecoes/UsuarioNaoEncontradoException";

const biblioteca = new Biblioteca();

function exibirData(data: Date): string {
  return data.toLocaleDateString("pt-BR");
}

function executarTeste(titulo: string, acao: () => void): void {
  console.log(`\\n--- ${titulo} ---`);
  try {
    acao();
  } catch (erro) {
    if (erro instanceof ItemIndisponivelException) {
      console.log(`[Item indisponível] ${erro.message}`);
    } else if (erro instanceof UsuarioBloqueadoException) {
      console.log(`[Usuário bloqueado] ${erro.message}`);
    } else if (erro instanceof ItemNaoEncontradoException) {
      console.log(`[Item não encontrado] ${erro.message}`);
    } else if (erro instanceof UsuarioNaoEncontradoException) {
      console.log(`[Usuário não encontrado] ${erro.message}`);
    } else if (erro instanceof BibliotecaException) {
      console.log(`[Erro da biblioteca] ${erro.message}`);
    } else if (erro instanceof Error) {
      console.log(`[Erro] ${erro.message}`);
    }
  }
}

// Usuários para os testes.
const usuario1 = new Usuario("2024-001", "Ana Souza");
const usuario2 = new Usuario("2024-002", "Bruno Lima");
const usuarioBloqueado = new Usuario("2024-003", "Carla Mendes", true);

biblioteca.cadastrarUsuario(usuario1);
biblioteca.cadastrarUsuario(usuario2);
biblioteca.cadastrarUsuario(usuarioBloqueado);

// Dois exemplares de cada tipo de item.
const livros = [
  new Livro("L001", "Dom Casmurro"),
  new Livro("L002", "O Cortiço")
];
const periodicos = [
  new Periodico("P001", "Revista de Ciência"),
  new Periodico("P002", "Revista de Tecnologia")
];
const dvds = [
  new DVD("D001", "Documentário sobre o oceano"),
  new DVD("D002", "Introdução à História")
];
const equipamentos = [
  new Equipamento("E001", "Calculadora científica"),
  new Equipamento("E002", "Projetor multimídia")
];

[...livros, ...periodicos, ...dvds, ...equipamentos].forEach((item) => {
  biblioteca.cadastrarItem(item);
});

console.log("SISTEMA DE BIBLIOTECA UNIVERSITÁRIA");
console.log("8 itens cadastrados: 2 livros, 2 periódicos, 2 DVDs e 2 equipamentos.");

// Três empréstimos bem-sucedidos.
executarTeste("Empréstimo de um livro", () => {
  const emprestimo = biblioteca.emprestar("2024-001", "L001");
  console.log(`Livro: ${emprestimo.item.titulo}`);
  console.log(`Usuário: ${emprestimo.usuario.nome}`);
  console.log(`Devolver até: ${exibirData(emprestimo.dataPrevistaDevolucao)}`);
});

executarTeste("Empréstimo de um DVD", () => {
  const emprestimo = biblioteca.emprestar("2024-002", "D001");
  console.log(`DVD: ${emprestimo.item.titulo}`);
  console.log(`Prazo: ${emprestimo.item.prazoEmprestimoDias()} dias`);
  console.log(`Devolver até: ${exibirData(emprestimo.dataPrevistaDevolucao)}`);
});

executarTeste("Empréstimo de um equipamento", () => {
  const emprestimo = biblioteca.emprestar("2024-001", "E001");
  console.log(`Equipamento: ${emprestimo.item.titulo}`);
  console.log(`Prazo: ${emprestimo.item.prazoEmprestimoDias()} dia(s)`);
  console.log(`Devolver até: ${exibirData(emprestimo.dataPrevistaDevolucao)}`);
});

// Testes dos erros específicos.
executarTeste("Tentar emprestar novamente o mesmo livro", () => {
  biblioteca.emprestar("2024-002", "L001");
});

executarTeste("Tentar emprestar para usuário bloqueado", () => {
  biblioteca.emprestar("2024-003", "P001");
});

executarTeste("Tentar emprestar para matrícula inexistente", () => {
  biblioteca.emprestar("9999-999", "P001");
});

executarTeste("Tentar emprestar item inexistente", () => {
  biblioteca.emprestar("2024-001", "X999");
});

// Duas devoluções e conferência da disponibilidade.
executarTeste("Devolver o DVD", () => {
  biblioteca.devolver("D001");
  console.log("DVD devolvido. Disponível novamente.");
});

executarTeste("Devolver o equipamento", () => {
  biblioteca.devolver("E001");
  console.log("Equipamento devolvido. Disponível novamente.");
});

console.log("\\n--- Situação final ---");
console.log(`Empréstimos ativos: ${biblioteca.listarEmprestimosAtivos().length}`);
console.log("Itens disponíveis:");
biblioteca.itensDisponiveis().forEach((item) => {
  console.log(`- ${item.codigo}: ${item.titulo}`);
});
