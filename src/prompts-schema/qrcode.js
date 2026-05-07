import chalk from "chalk";

const promptSchemaQRCode = [
  {
    name: "link",
    description: chalk.white("Digite o link para gerar o QR Code"),
    pattern:
      /^(https?:\/\/)?([\w\-]+\.)+[\w\-]+(\/[\w\-._~:/?#[\]@!$&'()*+,;=]*)?$/,
    message: chalk.red("Link inválido. Insira uma URL válida."),
    required: true,
  },
  {
    name: "type",
    description: chalk.white(
      "Tipo de saída " +
        chalk.bold.green("(1) Normal + PNG") +
        " | " +
        chalk.bold.cyan("(2) Apenas Terminal")
    ),
    pattern: /^[1-2]$/,
    message: chalk.red("Opção inválida. Escolha apenas 1 ou 2."),
    required: true,
  },
];

export default promptSchemaQRCode;
