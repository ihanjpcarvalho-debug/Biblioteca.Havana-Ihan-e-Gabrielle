export interface Emprestavel {
  verificarDisponibilidade(): boolean;
  marcarComoEmprestado(): void;
  marcarComoDevolvido(): void;
  prazoEmprestimoDias(): number;
}
