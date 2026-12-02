"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Periodico = void 0;
const ItemAcervo_1 = require("./ItemAcervo");
class Periodico extends ItemAcervo_1.ItemAcervo {
    prazoEmprestimoDias() {
        return 3;
    }
}
exports.Periodico = Periodico;
