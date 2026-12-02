# Sistema de Biblioteca Universitária

Projeto em TypeScript baseado na atividade. O sistema controla usuários, itens do acervo,
empréstimos, devoluções e exceções específicas.

## Requisitos

- Node.js instalado.
- npm.

## Instalação e execução

No terminal, dentro da pasta do projeto:

```bash
npm install
npm run build
npm start
```

Para executar diretamente em modo de desenvolvimento:

```bash
npm run dev
```

## Organização

- `src/interfaces/Emprestavel.ts`: contrato dos itens emprestáveis.
- `src/modelos/ItemAcervo.ts`: classe abstrata comum aos itens.
- `src/modelos/`: Livro, DVD, Periódico, Equipamento, Usuário e Empréstimo.
- `src/excecoes/`: exceção base e exceções específicas.
- `src/servicos/Biblioteca.ts`: cadastro, empréstimo, devolução e consulta.
- `src/index.ts`: cenário de testes exigido na atividade.

## Regras

- Livro: 14 dias.
- DVD: 7 dias.
- Periódico: 3 dias.
- Equipamento: 1 dia.
- Usuário bloqueado não pode realizar empréstimos.
- Um item indisponível não pode ser emprestado novamente.
- Ao devolver, o item volta a ficar disponível.
