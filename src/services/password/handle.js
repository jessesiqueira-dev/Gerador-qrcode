import chalk from "chalk";
import permittedCharacters from "./utils/permitted-characters.js";

function parseYesNo(value) {
  return value === undefined || value === "" || value.toLowerCase() === "s";
}

async function handle(result) {
  try {
    const length = Number(result.length);
    const options = {
      uppercase: parseYesNo(result.uppercase),
      lowercase: parseYesNo(result.lowercase),
      numbers: parseYesNo(result.numbers),
      special: parseYesNo(result.special),
    };

    const characters = permittedCharacters(options);

    if (characters.length === 0) {
      throw new Error(
        "Nenhum tipo de caractere selecionado. Marque ao menos uma opção."
      );
    }

    let password = "";

    for (let i = 0; i < length; i++) {
      const index = Math.floor(Math.random() * characters.length);
      password += characters[index];
    }

    return password;
  } catch (err) {
    console.error(chalk.red("\nErro ao gerar senha:"), err.message);
    process.exit(1);
  }
}

export default handle;
