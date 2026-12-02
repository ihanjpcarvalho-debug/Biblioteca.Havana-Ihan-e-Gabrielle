import { ItemAcervo } from "./ItemAcervo";

export class Equipamento extends ItemAcervo {
  prazoEmprestimoDias(): number {
    return 1;
  }
}
