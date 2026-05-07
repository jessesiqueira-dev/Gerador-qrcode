import chalk from "chalk";

const promptSchemaMain = {
  name: "select",
  description: chalk.white(
    "Escolha a ferramenta " +
      chalk.bold.green("(1) QR Code") +
      " | " +
      chalk.bold.blue("(2) Senha") +
      chalk.dim(" [Ctrl+C p/ sair]")
  ),
  pattern: /^[1-2]$/,
  message: chalk.red("Opção inválida. Escolha apenas 1 ou 2."),
  required: true,
};

export default promptSchemaMain;
