
import readline from "readline";
import { chatWithContext } from "./chat";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("💬 Chat RAG CLI - digita la tua domanda (o 'exit' per uscire)");


// ANSI escape code for celeste (light cyan): \x1b[36m, reset: \x1b[0m
const CELESTE = "\x1b[36m";
const RESET = "\x1b[0m";

function showLoader() {
  const loaderChars = ['|', '/', '-', '\\'];
  let i = 0;
  process.stdout.write('Attendere risposta AI ');
  return setInterval(() => {
    process.stdout.write(`\rAttendere risposta AI ${loaderChars[i++ % loaderChars.length]}   `);
  }, 200);
}

function chatLoop() {
  rl.question("USER: ", async (input) => {
    if (input.trim().toLowerCase() === "exit") {
      rl.close();
      process.exit(0);
    }
    // Show loader
    const loader = showLoader();
    try {
      const answer = await chatWithContext(input);
      clearInterval(loader);
      process.stdout.write("\r" + ' '.repeat(40) + "\r"); // Clear loader line
      console.log(`\nAI: ${CELESTE}${answer}${RESET}\n`);
    } catch (err) {
      clearInterval(loader);
      process.stdout.write("\r" + ' '.repeat(40) + "\r");
      console.error("Errore:", err);
    }
    chatLoop();
  });
}

chatLoop();
