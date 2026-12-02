"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DVD = void 0;
const ItemAcervo_1 = require("./ItemAcervo");
class DVD extends ItemAcervo_1.ItemAcervo {
    prazoEmprestimoDias() {
        return 7;
    }
}
exports.DVD = DVD;
