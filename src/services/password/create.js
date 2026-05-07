import prompt from "prompt";
import chalk from "chalk";
import promptSchemaPassword from "../../prompts-schema/password.js";
import handle from "./handle.js";

async function createPassword() {
  console.log(chalk.bold.blue("\n◆ GERADOR DE SENHAS ◆\n"));

  const result = await prompt.get(promptSchemaPassword);

  const password = await handle(result);
  console.log(chalk.green.bold("\n✔ Senha gerada com sucesso!\n"));
  console.log(chalk.bold.yellow(`   ${password}\n`));
}

export default createPassword;
