"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Livro = void 0;
const ItemAcervo_1 = require("./ItemAcervo");
class Livro extends ItemAcervo_1.ItemAcervo {
    prazoEmprestimoDias() {
        return 14;
    }
}
exports.Livro = Livro;
