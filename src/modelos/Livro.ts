import { ItemAcervo } from "./ItemAcervo";

export class Livro extends ItemAcervo {
  prazoEmprestimoDias(): number {
    return 14;
  }
}
