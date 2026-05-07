import chalk from "chalk";

const promptSchemaPassword = [
  {
    name: "length",
    description: chalk.white("Digite o tamanho da senha") + chalk.dim(" (mín. 4, máx. 16)"),
    pattern: /^([4-9]|[1-5]\d|6[0-4])$/,
    message: chalk.red("Tamanho inválido. Escolha entre 4 e 64."),
    required: true,
    default: process.env.PASSWORD_LENGTH || "12",
  },
  {
    name: "uppercase",
    description: chalk.white("Incluir letras maiúsculas?") + chalk.dim(" (S/n)"),
    pattern: /^[SsNn]?$/,
    required: false,
    default: "S",
  },
  {
    name: "lowercase",
    description: chalk.white("Incluir letras minúsculas?") + chalk.dim(" (S/n)"),
    pattern: /^[SsNn]?$/,
    required: false,
    default: "S",
  },
  {
    name: "numbers",
    description: chalk.white("Incluir números?") + chalk.dim(" (S/n)"),
    pattern: /^[SsNn]?$/,
    required: false,
    default: "S",
  },
  {
    name: "special",
    description: chalk.white("Incluir caracteres especiais?") + chalk.dim(" (S/n)"),
    pattern: /^[SsNn]?$/,
    required: false,
    default: "S",
  },
];

export default promptSchemaPassword;
