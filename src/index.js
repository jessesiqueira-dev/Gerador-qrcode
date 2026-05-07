import prompt from "prompt";
import chalk from "chalk";

import promptSchemaMain from "./prompts-schema/main.js";
import createQRCode from "./services/qr-code/create.js";
import createPassword from "./services/password/create.js";

function showHeader() {
  console.clear();
  console.log(chalk.bold.cyan("\n╔══════════════════════════════════╗"));
  console.log(chalk.bold.cyan("║      KIT DE UTILIDADES DEV       ║"));
  console.log(chalk.bold.cyan("╚══════════════════════════════════╝"));
  console.log(chalk.dim("   Gerador de QR Code & Senhas\n"));
}

async function main() {
  try {
    showHeader();

    const result = await prompt.get([promptSchemaMain]);
    const choice = Number(result.select);

    if (choice === 1) {
      await createQRCode();
    } else if (choice === 2) {
      await createPassword();
    }
  } catch (err) {
    if (err.message === "canceled") {
      console.log(chalk.yellow("\nOperação cancelada. Até logo!\n"));
      return;
    }
    console.error(chalk.red("\nErro inesperado:"), err.message);
    process.exit(1);
  }
}

prompt.message = "";
prompt.delimiter = chalk.dim(" > ");
prompt.start();

main();
