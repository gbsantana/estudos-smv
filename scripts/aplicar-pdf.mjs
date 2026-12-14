// Copia o bloco do botão "Gerar PDF" (scripts/pdf-resumo.html) para todos os apps que têm window.PDF_RESUMO.
// Uso: npm run aplicar-pdf
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const bloco = readFileSync(join(raiz, "scripts", "pdf-resumo.html"), "utf8").trim();
const INICIO = "<!-- pdf-resumo:inicio";
const FIM = "<!-- pdf-resumo:fim -->";

let mudou = 0;
for (const nome of readdirSync(join(raiz, "apps")).filter((f) => f.endsWith(".html"))) {
  const arq = join(raiz, "apps", nome);
  const html = readFileSync(arq, "utf8");
  if (!html.includes("window.PDF_RESUMO")) continue;
  const a = html.indexOf(INICIO);
  const b = html.indexOf(FIM);
  let novo;
  if (a >= 0 && b > a) {
    novo = html.slice(0, a) + bloco + html.slice(b + FIM.length);
  } else {
    // ainda sem o bloco: entra logo depois da configuração
    const cfg = html.indexOf("window.PDF_RESUMO");
    const fimCfg = html.indexOf("</script>", cfg) + "</script>".length;
    novo = html.slice(0, fimCfg) + "\n" + bloco + html.slice(fimCfg);
  }
  if (novo !== html) { writeFileSync(arq, novo); mudou++; console.log("atualizado:", nome); }
}
console.log(mudou ? `${mudou} app(s) atualizados.` : "Nada a mudar: os apps já têm a versão atual do bloco.");
