import { ItemAcervo } from "./ItemAcervo";

export class DVD extends ItemAcervo {
  prazoEmprestimoDias(): number {
    return 7;
  }
}
