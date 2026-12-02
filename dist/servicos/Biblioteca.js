"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Biblioteca = void 0;
const Emprestimo_1 = require("../modelos/Emprestimo");
const ItemIndisponivelException_1 = require("../excecoes/ItemIndisponivelException");
const UsuarioBloqueadoException_1 = require("../excecoes/UsuarioBloqueadoException");
const ItemNaoEncontradoException_1 = require("../excecoes/ItemNaoEncontradoException");
const UsuarioNaoEncontradoException_1 = require("../excecoes/UsuarioNaoEncontradoException");
class Biblioteca {
    constructor() {
        this.usuarios = [];
        this.itens = [];
        // A lista guarda somente empréstimos que ainda estão ativos.
        this.emprestimos = [];
    }
    cadastrarUsuario(usuario) {
        if (this.usuarios.some((u) => u.matricula === usuario.matricula)) {
            throw new Error(`Já existe usuário com matrícula ${usuario.matricula}.`);
        }
        this.usuarios.push(usuario);
    }
    cadastrarItem(item) {
        if (this.itens.some((i) => i.codigo === item.codigo)) {
            throw new Error(`Já existe item com código ${item.codigo}.`);
        }
        this.itens.push(item);
    }
    emprestar(matricula, codigo) {
        // A ordem das validações segue a orientação da atividade.
        const usuario = this.usuarios.find((u) => u.matricula === matricula);
        if (!usuario) {
            throw new UsuarioNaoEncontradoException_1.UsuarioNaoEncontradoException(matricula);
        }
        const item = this.itens.find((i) => i.codigo === codigo);
        if (!item) {
            throw new ItemNaoEncontradoException_1.ItemNaoEncontradoException(codigo);
        }
        if (usuario.estaBloqueado()) {
            throw new UsuarioBloqueadoException_1.UsuarioBloqueadoException(matricula);
        }
        if (!item.verificarDisponibilidade()) {
            throw new ItemIndisponivelException_1.ItemIndisponivelException(codigo);
        }
        const emprestimo = new Emprestimo_1.Emprestimo(usuario, item);
        item.marcarComoEmprestado();
        this.emprestimos.push(emprestimo);
        return emprestimo;
    }
    devolver(codigo) {
        const indice = this.emprestimos.findIndex((emprestimo) => emprestimo.item.codigo === codigo);
        if (indice === -1) {
            const itemExiste = this.itens.some((item) => item.codigo === codigo);
            if (!itemExiste) {
                throw new ItemNaoEncontradoException_1.ItemNaoEncontradoException(codigo);
            }
            throw new ItemIndisponivelException_1.ItemIndisponivelException(codigo);
        }
        const emprestimo = this.emprestimos[indice];
        emprestimo.item.marcarComoDevolvido();
        this.emprestimos.splice(indice, 1);
    }
    itensDisponiveis() {
        return this.itens.filter((item) => item.verificarDisponibilidade());
    }
    listarEmprestimosAtivos() {
        return [...this.emprestimos];
    }
}
exports.Biblioteca = Biblioteca;
