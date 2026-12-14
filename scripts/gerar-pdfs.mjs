// Gera pdf/<arquivo>.pdf para cada resumo configurado em window.PDF_RESUMO nos apps.
// Uso: npm install && npx playwright install chromium && npm run pdfs
// Opcional: CHROME_PATH=/caminho/do/chrome para usar um Chrome já instalado; node scripts/gerar-pdfs.mjs adn rhl para gerar só alguns apps.
import { chromium } from "playwright";
import { readdirSync, readFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const pastaPdf = join(raiz, "pdf");
mkdirSync(pastaPdf, { recursive: true });
const so = process.argv.slice(2);

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;

const navegador = await chromium.launch({
  ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}),
  ...(proxy ? { proxy: { server: proxy, bypass: "localhost,127.0.0.1" } } : {}),
});
const contexto = await navegador.newContext({ colorScheme: "light", locale: "pt-BR", timezoneId: "America/Sao_Paulo" });

let total = 0;
for (const nome of readdirSync(join(raiz, "apps")).filter((f) => f.endsWith(".html")).sort()) {
  const id = nome.replace(/\.html$/, "");
  if (so.length && !so.includes(id)) continue;
  if (!readFileSync(join(raiz, "apps", nome), "utf8").includes("window.PDF_RESUMO")) continue;

  const pagina = await contexto.newPage();
  pagina.on("pageerror", (e) => console.warn(`  [${id}] erro na página: ${e.message}`));
  await pagina.goto(pathToFileURL(join(raiz, "apps", nome)).href, { waitUntil: "networkidle" });
  const lista = await pagina.evaluate(() => (window.__pdfResumo ? window.__pdfResumo.lista : []));

  for (let i = 0; i < lista.length; i++) {
    const r = lista[i];
    await pagina.evaluate((i) => window.__pdfResumo.ativarAba(i), i);
    await pagina.waitForTimeout(400);
    const ok = await pagina.evaluate((i) => window.__pdfResumo.preparar(i), i);
    if (!ok) { console.warn(`  [${id}] não achei o resumo "${r.raiz}"`); continue; }
    await pagina.evaluate(() => document.fonts.ready);
    await pagina.waitForTimeout(300);
    const destino = join(pastaPdf, r.arquivo + ".pdf");
    await pagina.pdf({
      path: destino,
      format: "A4",
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate:
        '<div style="width:100%;margin:0 12mm;font:7.5px/1.2 system-ui,sans-serif;color:#667085;display:flex;justify-content:space-between">' +
        `<span>Estudos SMV · ${esc(r.titulo)}</span>` +
        '<span>Página <span class="pageNumber"></span> de <span class="totalPages"></span></span></div>',
      margin: { top: "14mm", bottom: "15mm", left: "12mm", right: "12mm" },
    });
    await pagina.evaluate(() => window.__pdfResumo.restaurar());
    total++;
    console.log(`ok  pdf/${r.arquivo}.pdf`);
  }
  await pagina.close();
}
await navegador.close();
console.log(`${total} PDF(s) gerados em pdf/.`);
