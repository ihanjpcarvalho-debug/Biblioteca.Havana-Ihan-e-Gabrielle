"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Usuario = void 0;
class Usuario {
    constructor(matricula, nome, bloqueado = false) {
        this.matricula = matricula;
        this.nome = nome;
        this.bloqueado = bloqueado;
    }
    estaBloqueado() {
        return this.bloqueado;
    }
    bloquear() {
        this.bloqueado = true;
    }
    desbloquear() {
        this.bloqueado = false;
    }
}
exports.Usuario = Usuario;
