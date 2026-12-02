"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemAcervo = void 0;
class ItemAcervo {
    constructor(codigo, titulo) {
        this.codigo = codigo;
        this.titulo = titulo;
        this.disponivel = true;
    }
    verificarDisponibilidade() {
        return this.disponivel;
    }
    marcarComoEmprestado() {
        this.disponivel = false;
    }
    marcarComoDevolvido() {
        this.disponivel = true;
    }
}
exports.ItemAcervo = ItemAcervo;
