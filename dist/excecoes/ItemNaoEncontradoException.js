"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemNaoEncontradoException = void 0;
const BibliotecaException_1 = require("./BibliotecaException");
class ItemNaoEncontradoException extends BibliotecaException_1.BibliotecaException {
    constructor(codigo) {
        super(`Item com código ${codigo} não encontrado.`);
        this.name = "ItemNaoEncontradoException";
    }
}
exports.ItemNaoEncontradoException = ItemNaoEncontradoException;
