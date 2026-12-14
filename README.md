# Estudos SMV

O material de estudo do CFO/SMV 2026 num só lugar, separado por matéria: resumos, flashcards, simulados e o PDF de cada resumo.

Feito por alunos, **não é material oficial**. Pode ter erros: na dúvida, vale a FI (Folha de Informação).

**Site:** https://gbsantana.github.io/estudos-smv/

## PDFs dos resumos

| Matéria | Resumo | PDF |
| --- | --- | --- |
| ADN | Administração Naval, os 4 capítulos do guia | [adn.pdf](pdf/adn.pdf) |
| COM | Comunicações Navais | [comunicacoes.pdf](pdf/comunicacoes.pdf) |
| NODAM | Documentação Administrativa | [nodam.pdf](pdf/nodam.pdf) |
| FMN · PMN | Guia de Organização da Marinha do Brasil | [org-mb.pdf](pdf/org-mb.pdf) |
| FMN · PMN | Guia de Conduta Militar na MB | [conduta.pdf](pdf/conduta.pdf) |
| FMN · PMN | Prova 2, resumo dos capítulos 5 a 7 | [pmn-prova2.pdf](pdf/pmn-prova2.pdf) |
| FMN · PMN | Prova 2, anotações corrigidas | [pmn-caderno.pdf](pdf/pmn-caderno.pdf) |
| HTN | História e Tradições Navais | [htn.pdf](pdf/htn.pdf) |
| NSI | Intendência, UE 01 a UE 10 | [intendencia.pdf](pdf/intendencia.pdf) |
| OPNAV | Operações Navais | [opnav.pdf](pdf/opnav.pdf) |
| RHL | Os 12 módulos da FI | [rhl.pdf](pdf/rhl.pdf) |
| RHL | O que o resumo da turma acrescenta | [rhl-resumo-da-turma.pdf](pdf/rhl-resumo-da-turma.pdf) |

Dentro de cada app, o botão **Gerar PDF** no topo do resumo abre a impressão do navegador. Escolha **Salvar como PDF** e o arquivo sai com o conteúdo que está no site naquele momento. Do lado do botão tem o link para o PDF pronto.

Os PDFs desta pasta são gerados de novo, sozinhos, sempre que um app muda (veja [Como os PDFs são gerados](#como-os-pdfs-são-gerados)).

## Como está organizado

```
index.html          menu com as matérias; abre cada app dentro da página
apps/<id>.html      um arquivo por app, completo (HTML, CSS e JavaScript juntos)
img/                ilustrações do menu
pdf/                PDF de cada resumo
scripts/            código do botão de PDF e os geradores
```

Cada app funciona sozinho: dá para abrir `apps/htn.html` direto no navegador.

## Como corrigir ou atualizar o material

Antes de mudar, vale combinar estas regras, que a turma já vem seguindo:

- **A FI vale sobre os slides.** E a lei em vigor vale sobre guia ou apostila desatualizados.
- Quando a correção diverge do material da aula, deixe uma nota curta no próprio app, do tipo "o guia traz X".
- Diga a fonte da correção (ex.: "FI-HTN 3.2", "Lei 13.109/2015, art. 4º").
- Nada de nomes de instrutores, dados pessoais ou material sigiloso: o repositório é público.

### Pelo site do GitHub (sem instalar nada)

1. Abra o arquivo do app em [`apps/`](apps/) (ex.: `apps/htn.html`) e clique no lápis (**Edit this file**).
2. Use Ctrl+F para achar o trecho e corrija o texto.
3. Em **Commit changes**, escreva o que mudou e a fonte.
4. Se você não tem permissão de escrita, o GitHub cria uma cópia sua (fork) e abre um **pull request**. Quem cuida do repositório revisa e aceita.

Depois que a mudança entra na branch `main`, o site atualiza em um ou dois minutos e os PDFs são refeitos.

Achou um erro mas não quer mexer no código? Use o botão **Avisar erro** do site ou abra uma [issue](../../issues).

### No computador

Precisa do [Node.js](https://nodejs.org) 18 ou mais novo.

```
npm run site
```

Abre o site em http://localhost:8080. Abrir o `index.html` direto do disco não funciona, porque o menu carrega os apps pela rede; os arquivos de `apps/` abrem direto.

## Como os PDFs são gerados

O GitHub Actions roda [`.github/workflows/pdfs.yml`](.github/workflows/pdfs.yml) a cada mudança em `apps/` ou `scripts/`: abre cada app num Chrome sem janela, monta o PDF de cada resumo e salva em `pdf/`. Dá para rodar na mão pela aba **Actions** (botão **Run workflow**).

Para gerar no seu computador:

```
npm install
npx playwright install chromium
npm run pdfs              # todos os resumos
npm run pdfs -- htn rhl   # só alguns apps
```

### O botão "Gerar PDF" de cada app

No fim de cada app com resumo existe uma configuração `window.PDF_RESUMO`, com um item por resumo:

| Campo | Para que serve |
| --- | --- |
| `arquivo` | nome do PDF em `pdf/` |
| `titulo` | título que aparece no topo do PDF |
| `raiz` | seletor CSS da parte da página que vira PDF |
| `aba` | aba do resumo, que o gerador abre antes de imprimir (seletor, ou `{ "sel": ..., "texto": ... }` para achar o botão pelo texto) |
| `depois` | onde o botão aparece: logo depois deste elemento (sem isso, no começo do resumo) |
| `esconder`, `mostrar`, `umaColuna` | ajustes que valem só no PDF |

O código do botão fica em [`scripts/pdf-resumo.html`](scripts/pdf-resumo.html) e é copiado igual para todos os apps. Se mudar esse arquivo, rode `npm run aplicar-pdf`. Para pôr o botão num app novo, copie a configuração de outro app, ajuste os seletores e rode o mesmo comando.

## Adicionar um app novo

1. Salve o HTML completo em `apps/<id>.html`.
2. No `index.html`, registre o app em `APPS` (título, tipo, descrição e capítulos) e coloque o `id` na matéria certa em `MATERIAS`.
3. Se ele tiver resumo, siga o passo acima para ganhar o botão de PDF.

## Versão no Claude

O mesmo material também roda como app dentro do Claude. Lá a impressão é bloqueada, então o botão vira **Baixar PDF** e abre o PDF deste site.

## Contato

Avisos de erro: botão **Avisar erro** no site, [issues](../../issues) aqui no GitHub ou contatogbsantana@gmail.com.
