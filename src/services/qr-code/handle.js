import qr from "qrcode";
import chalk from "chalk";
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const QRCODES_DIR = path.resolve(__dirname, "../../../qrcodes");

async function generatePNG(link) {
  const timestamp = Date.now();
  const filename = `qrcode-${timestamp}.png`;
  const filepath = path.join(QRCODES_DIR, filename);

  await fs.mkdir(QRCODES_DIR, { recursive: true });
  await qr.toFile(filepath, link, { type: "png", width: 400, margin: 2 });

  return filepath;
}

async function handle(result) {
  try {
    const { link, type } = result;
    const isSmall = type === "2";

    console.log(chalk.dim("\nGerando QR Code..."));

    const qrcode = await qr.toString(link, {
      type: "terminal",
      small: isSmall,
    });

    console.log(chalk.green.bold("\n✔ QR Code gerado com sucesso!\n"));
    console.log(qrcode);

    if (type === "1") {
      const filepath = await generatePNG(link);
      console.log(chalk.cyan(`\n📁 PNG salvo em: ${chalk.underline(filepath)}`));
    }
  } catch (err) {
    console.error(chalk.red("\nErro ao gerar QR Code:"), err.message);
  }
}

export default handle;
