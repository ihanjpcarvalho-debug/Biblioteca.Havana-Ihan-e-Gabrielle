"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Equipamento = void 0;
const ItemAcervo_1 = require("./ItemAcervo");
class Equipamento extends ItemAcervo_1.ItemAcervo {
    prazoEmprestimoDias() {
        return 1;
    }
}
exports.Equipamento = Equipamento;
