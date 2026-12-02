"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BibliotecaException = void 0;
class BibliotecaException extends Error {
    constructor(message) {
        super(message);
        this.name = "BibliotecaException";
        Object.setPrototypeOf(this, new.target.prototype);
    }
}
exports.BibliotecaException = BibliotecaException;
