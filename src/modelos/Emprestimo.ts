import { ItemAcervo } from "./ItemAcervo";
import { Usuario } from "./Usuario";

export class Emprestimo {
  public readonly dataEmprestimo: Date;
  public readonly dataPrevistaDevolucao: Date;

  constructor(
    public readonly usuario: Usuario,
    public readonly item: ItemAcervo,
    dataEmprestimo: Date = new Date()
  ) {
    this.dataEmprestimo = new Date(dataEmprestimo);
    this.dataPrevistaDevolucao = this.calcularDataPrevista();
  }

  calcularDataPrevista(): Date {
    const data = new Date(this.dataEmprestimo);
    data.setDate(data.getDate() + this.item.prazoEmprestimoDias());
    return data;
  }
}
