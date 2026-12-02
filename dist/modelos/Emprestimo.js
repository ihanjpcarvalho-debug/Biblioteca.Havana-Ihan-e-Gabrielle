"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Emprestimo = void 0;
class Emprestimo {
    constructor(usuario, item, dataEmprestimo = new Date()) {
        this.usuario = usuario;
        this.item = item;
        this.dataEmprestimo = new Date(dataEmprestimo);
        this.dataPrevistaDevolucao = this.calcularDataPrevista();
    }
    calcularDataPrevista() {
        const data = new Date(this.dataEmprestimo);
        data.setDate(data.getDate() + this.item.prazoEmprestimoDias());
        return data;
    }
}
exports.Emprestimo = Emprestimo;
