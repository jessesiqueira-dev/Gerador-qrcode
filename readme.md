# Gerador de QR Codes com Node.js

Projeto desenvolvido como **desafio de código** do treinamento **Formação Node.js** da [Digital Innovation One (DIO)](https://www.dio.me/).

## Sobre o Projeto

Kit de utilidades para e-commerce com duas funcionalidades:

- **QR Code** — Gera QR Codes a partir de links, com saída no terminal e/ou arquivo PNG
- **Senha** — Gera senhas aleatórias com opções configuráveis de tipos de caracteres

## Tecnologias

- Node.js (ES Modules)
- [`qrcode`](https://www.npmjs.com/package/qrcode) — geração de QR Code no terminal e exportação PNG
- [`chalk`](https://www.npmjs.com/package/chalk) — saída colorida no terminal
- [`prompt`](https://www.npmjs.com/package/prompt) — entrada interativa via terminal

## Como Usar

```bash
npm start
```

1. Escolha entre **QR Code** ou **Senha**
2. Siga as instruções na tela

### Exemplo: QR Code

```
Escolha a ferramenta (1) QR Code | (2) Senha > 1
Digite o link para gerar o QR Code > https://github.com
Tipo de saída (1) Normal + PNG | (2) Apenas Terminal > 1
```

### Exemplo: Senha

```
Escolha a ferramenta (1) QR Code | (2) Senha > 2
Digite o tamanho da senha (mín. 4, máx. 64) > 16
Incluir letras maiúsculas? (S/n) > s
Incluir letras minúsculas? (S/n) > s
Incluir números? (S/n) > s
Incluir caracteres especiais? (S/n) > s
```

## Melhorias em Relação ao Projeto Base

O projeto base fornecido pela DIO foi estendido com as seguintes melhorias:

| Melhoria | Descrição |
|---|---|
| **QR Code em PNG** | Além de exibir no terminal, o QR Code também pode ser salvo como imagem `.png` na pasta `qrcodes/` |
| **Tamanho da senha configurável** | O usuário define o comprimento da senha diretamente no prompt, com validação entre 4 e 64 caracteres |
| **Menu interativo aprimorado** | Interface mais amigável com cabeçalho estilizado, cores por opção e indicador de saída (`Ctrl+C`) |
| **Opções de caracteres no prompt** | O usuário escolhe individualmente se deseja maiúsculas, minúsculas, números e/ou especiais em cada geração |
| **Validações** | Validação de URL e patterns nos inputs, evitando entradas inválidas |
| **Tratamento de erros** | Try/catch nos serviços, mensagens claras e graceful shutdown com `Ctrl+C` |

## Estrutura do Projeto

```
src/
├── index.js                        # Entry point
├── prompts-schema/                 # Schemas de validação dos prompts
│   ├── main.js
│   ├── qrcode.js
│   └── password.js
└── services/                       # Lógica de negócio
    ├── qr-code/
    │   ├── create.js
    │   └── handle.js
    └── password/
        ├── create.js
        ├── handle.js
        └── utils/
            └── permitted-characters.js
```

## Licença

Este projeto é apenas para fins educacionais.
