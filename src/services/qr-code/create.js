import prompt from "prompt";
import chalk from "chalk";
import promptSchemaQRCode from "../../prompts-schema/qrcode.js";
import handle from "./handle.js";

async function createQRCode() {
  console.log(chalk.bold.magenta("\n◆ GERADOR DE QR CODE ◆\n"));

  const result = await prompt.get(promptSchemaQRCode);

  await handle(result);
}

export default createQRCode;
