import { ItemAcervo } from "./ItemAcervo";

export class Periodico extends ItemAcervo {
  prazoEmprestimoDias(): number {
    return 3;
  }
}
