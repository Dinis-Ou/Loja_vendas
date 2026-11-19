const fs = require("fs");
const path = require("path");

// Uso:
//   node renumerar-ids.js                -> processa todos os .js da pasta atual
//   node renumerar-ids.js ficheiro1.js ficheiro2.js
//   node renumerar-ids.js pasta/         -> processa todos os .js dessa pasta

const IGNORAR = ["renumerar-ids.js", "categorias.js"];

function listarFicheiros(args) {
  if (args.length === 0) args = ["."];
  const ficheiros = [];
  for (const a of args) {
    if (fs.existsSync(a) && fs.statSync(a).isDirectory()) {
      for (const f of fs.readdirSync(a)) {
        if (f.endsWith(".js") && !IGNORAR.includes(f)) ficheiros.push(path.join(a, f));
      }
    } else {
      ficheiros.push(a);
    }
  }
  return ficheiros;
}

// Apanha comentários /* ... */ (e deixa-os intactos) OU "{ id: 1" / "{ num: 2"
const REGEX = /\/\*[\s\S]*?\*\/|(\{\s*)(id|num)(\s*:\s*)\d+/g;

function renumerar(texto) {
  let contador = 0;
  const resultado = texto.replace(REGEX, (match, abre, campo, dois) => {
    if (!abre) return match; // é um comentário, não mexer
    contador++;
    return `${abre}${campo}${dois}${contador}`;
  });
  return { resultado, total: contador };
}

for (const ficheiro of listarFicheiros(process.argv.slice(2))) {
  const original = fs.readFileSync(ficheiro, "utf8");
  const { resultado, total } = renumerar(original);

  if (total === 0) {
    console.log(`- ${ficheiro}: nenhum produto encontrado, ignorado`);
    continue;
  }

  fs.writeFileSync(ficheiro, resultado, "utf8");
  console.log(`✔ ${ficheiro}: ${total} produtos renumerados (1 a ${total})`);
}