"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Biblioteca_1 = require("./servicos/Biblioteca");
const Usuario_1 = require("./modelos/Usuario");
const Livro_1 = require("./modelos/Livro");
const DVD_1 = require("./modelos/DVD");
const Periodico_1 = require("./modelos/Periodico");
const Equipamento_1 = require("./modelos/Equipamento");
const BibliotecaException_1 = require("./excecoes/BibliotecaException");
const ItemIndisponivelException_1 = require("./excecoes/ItemIndisponivelException");
const UsuarioBloqueadoException_1 = require("./excecoes/UsuarioBloqueadoException");
const ItemNaoEncontradoException_1 = require("./excecoes/ItemNaoEncontradoException");
const UsuarioNaoEncontradoException_1 = require("./excecoes/UsuarioNaoEncontradoException");
const biblioteca = new Biblioteca_1.Biblioteca();
function exibirData(data) {
    return data.toLocaleDateString("pt-BR");
}
function executarTeste(titulo, acao) {
    console.log(`\\n--- ${titulo} ---`);
    try {
        acao();
    }
    catch (erro) {
        if (erro instanceof ItemIndisponivelException_1.ItemIndisponivelException) {
            console.log(`[Item indisponível] ${erro.message}`);
        }
        else if (erro instanceof UsuarioBloqueadoException_1.UsuarioBloqueadoException) {
            console.log(`[Usuário bloqueado] ${erro.message}`);
        }
        else if (erro instanceof ItemNaoEncontradoException_1.ItemNaoEncontradoException) {
            console.log(`[Item não encontrado] ${erro.message}`);
        }
        else if (erro instanceof UsuarioNaoEncontradoException_1.UsuarioNaoEncontradoException) {
            console.log(`[Usuário não encontrado] ${erro.message}`);
        }
        else if (erro instanceof BibliotecaException_1.BibliotecaException) {
            console.log(`[Erro da biblioteca] ${erro.message}`);
        }
        else if (erro instanceof Error) {
            console.log(`[Erro] ${erro.message}`);
        }
    }
}
// Usuários para os testes.
const usuario1 = new Usuario_1.Usuario("2024-001", "Ana Souza");
const usuario2 = new Usuario_1.Usuario("2024-002", "Bruno Lima");
const usuarioBloqueado = new Usuario_1.Usuario("2024-003", "Carla Mendes", true);
biblioteca.cadastrarUsuario(usuario1);
biblioteca.cadastrarUsuario(usuario2);
biblioteca.cadastrarUsuario(usuarioBloqueado);
// Dois exemplares de cada tipo de item.
const livros = [
    new Livro_1.Livro("L001", "Dom Casmurro"),
    new Livro_1.Livro("L002", "O Cortiço")
];
const periodicos = [
    new Periodico_1.Periodico("P001", "Revista de Ciência"),
    new Periodico_1.Periodico("P002", "Revista de Tecnologia")
];
const dvds = [
    new DVD_1.DVD("D001", "Documentário sobre o oceano"),
    new DVD_1.DVD("D002", "Introdução à História")
];
const equipamentos = [
    new Equipamento_1.Equipamento("E001", "Calculadora científica"),
    new Equipamento_1.Equipamento("E002", "Projetor multimídia")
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
