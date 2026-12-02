"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsuarioBloqueadoException = void 0;
const BibliotecaException_1 = require("./BibliotecaException");
class UsuarioBloqueadoException extends BibliotecaException_1.BibliotecaException {
    constructor(matricula) {
        super(`O usuário com matrícula ${matricula} está bloqueado e não pode realizar empréstimos.`);
        this.name = "UsuarioBloqueadoException";
    }
}
exports.UsuarioBloqueadoException = UsuarioBloqueadoException;
