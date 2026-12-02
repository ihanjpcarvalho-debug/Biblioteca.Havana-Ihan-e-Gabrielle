"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsuarioNaoEncontradoException = void 0;
const BibliotecaException_1 = require("./BibliotecaException");
class UsuarioNaoEncontradoException extends BibliotecaException_1.BibliotecaException {
    constructor(matricula) {
        super(`Usuário com matrícula ${matricula} não encontrado.`);
        this.name = "UsuarioNaoEncontradoException";
    }
}
exports.UsuarioNaoEncontradoException = UsuarioNaoEncontradoException;
