import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = process.env.PROJECT_ROOT || path.resolve(SCRIPT_DIR, "../..");
const SOURCE_PPTX = process.env.MODEL_PPTX || path.join(
  PROJECT_ROOT,
  "apresentacoes/2026-08-24-jesus-cuida-de-mim/culto-kids-2026-08-24-jesus-cuida-de-mim.pptx"
);
const DEFAULT_STARTER_PPTX = path.join(PROJECT_ROOT, "tmp/2026-08-31-a-ovelha-perdida/template-starter.pptx");
const REQUESTED_STARTER_PPTX = process.env.TEMPLATE_STARTER_PPTX || DEFAULT_STARTER_PPTX;
const OUTPUT_PPTX = process.env.OUTPUT_PPTX || path.join(
  SCRIPT_DIR,
  "culto-kids-2026-08-31-a-ovelha-perdida.pptx"
);
const WORKSPACE = process.env.OUTPUT_DIR || path.join(
  PROJECT_ROOT,
  "tmp/2026-08-31-a-ovelha-perdida/final"
);

const assets = {
  coverSearch: "assets/gerados/2026-08-31-a-ovelha-perdida/01-capa-busca.png",
  lostSheep: "assets/gerados/2026-08-31-a-ovelha-perdida/02-ovelha-perdida.png",
  shepherdNotices: "assets/gerados/2026-08-31-a-ovelha-perdida/03-pastor-percebe.png",
  shepherdSearches: "assets/gerados/2026-08-31-a-ovelha-perdida/04-pastor-procura.png",
  shepherdFinds: "assets/gerados/2026-08-31-a-ovelha-perdida/05-pastor-encontra.png",
  shepherdReturns: "assets/gerados/2026-08-31-a-ovelha-perdida/06-pastor-volta-alegre.png",
  searchActivity: "assets/gerados/2026-08-31-a-ovelha-perdida/07-atividade-procurar-ovelha.png",
  weeklyChoices: "assets/gerados/2026-08-31-a-ovelha-perdida/08-orar-biblia-obedecer.png",
  previousCover: "assets/gerados/2026-08-24-jesus-cuida-de-mim/01-capa-bom-pastor.png",
  childrenPray: "assets/gerados/2026-08-24-jesus-cuida-de-mim/06-criancas-oram.png",
  vovoDocura: "assets/personagens/vovo-docura.png"
};

const textEdits = [
  [1, "JESUS É\nMEU PASTOR", "A OVELHA\nPERDIDA"],
  [1, "Jesus cuida de mim!", "Jesus não desiste de mim!"],
  [1, "24 DE AGOSTO DE\n2026", "31 DE AGOSTO DE\n2026"],
  [2, "O QUE FAZ UM PASTOR?", "RELEMBRANDO"],
  [2, "Ele conhece, guia\ne protege as ovelhas", "Jesus é o\nBom Pastor"],
  [2, "Jesus é o nosso Bom Pastor!", "JESUS CUIDA DE MIM!"],
  [3, "JOÃO 10:11", "LUCAS 15:4"],
  [3, "JESUS É\nO BOM\nPASTOR", "UMA OVELHA\nSE PERDEU"],
  [3, "“Eu sou o bom pastor.”", "O pastor tinha cem ovelhas."],
  [3, "Repita: JESUS CUIDA DE MIM", "MESMO UMA SÓ É IMPORTANTE"],
  [4, "JOÃO 10:14", "LUCAS 15:4"],
  [4, "Jesus conhece\nvocê", "O pastor\npercebeu"],
  [4, "MEU NOME", "CONHECIA"],
  [4, "MEU CORAÇÃO", "NOTOU"],
  [4, "Ele conhece cada ovelha!", "Uma ovelha estava longe."],
  [5, "SALMO 23:1", "LUCAS 15:4"],
  [5, "O Senhor é o meu\npastor", "O pastor foi\nprocurar"],
  [5, "Deus guia, alimenta e cuida.", "Foi atrás da ovelha perdida."],
  [5, "POSSO CONFIAR", "NÃO DESISTIU"],
  [6, "O BOM PASTOR", "ATÉ ENCONTRAR"],
  [6, "Jesus não abandona\nsuas ovelhas", "Ele continuou\nprocurando"],
  [6, "PROTEGE", "PROCUROU"],
  [6, "FICA PERTO", "ENCONTROU"],
  [6, "DÁ SEGURANÇA", "CUIDOU"],
  [7, "JOÃO 10:11", "LUCAS 15:5-6"],
  [7, "Jesus deu sua vida por nós e ressuscitou", "O pastor voltou alegre"],
  [7, "AMOR", "ENCONTROU"],
  [7, "VIDA", "CELEBROU"],
  [7, "Por que podemos confiar em Jesus?", "Como o pastor ficou?"],
  [8, "Jesus continua comigo em todos os momentos", "Jesus se alegra quando voltamos"],
  [8, "MEDO", "PERCEBER"],
  [8, "TRISTEZA", "PEDIR PERDÃO"],
  [8, "PROBLEMA", "VOLTAR"],
  [8, "SOLIDÃO", "RECOMEÇAR"],
  [8, "Posso orar e pedir ajuda.", "JESUS NÃO DESISTE DE MIM!"],
  [9, "QUANDO EU ESTIVER\nCOM MEDO", "PROCURE A\nOVELHINHA"],
  [9, "ORAR", "OLHAR"],
  [9, "PEDIR\nAJUDA", "PROCURAR\nJUNTOS"],
  [9, "CONFIAR EM\nJESUS", "ENCONTRAR\nE CELEBRAR"],
  [9, "EU NÃO ESTOU SOZINHO. JESUS CUIDA DE MIM!", "SEM CORRER. TODOS PARTICIPAM!"],
  [10, "HORA DA ATIVIDADE", "DESAFIO DA SEMANA"],
  [10, "Faça a ovelhinha\ndo Bom Pastor", "Como ficar perto\nde Jesus?"],
  [10, "PAPEL", "ORAR"],
  [10, "E", "E"],
  [10, "ALGODÃO", "OUVIR A BÍBLIA"],
  [10, "Escreva: “Jesus cuida de mim.”", "Também vou obedecer ao que Deus ensina."],
  [11, "O QUE APRENDEMOS?", "FECHAMENTO DE AGOSTO"],
  [11, "Quem é o Bom Pastor?", "Jesus me conhece."],
  [11, "Jesus conhece você?", "Jesus me ama.\nJesus cuida de mim."],
  [11, "O que faço com medo?", "Jesus não desiste\nde mim."],
  [12, "JESUS CUIDA\nDE MIM", "JESUS NÃO DESISTE\nDE MIM"],
  [12, "Desafio: quando ficar preocupado, ore e confie em Jesus.", "Desafio: escolha uma atitude para ficar perto de Jesus."],
  [12, "Vamos confiar juntos?", "Vamos voltar para perto?"],
  [12, "João 10:11-15  •  Salmo 23:1-4", "Lucas 15:1-7  •  Agosto"]
];

const imageEdits = [
  [1, 0, "coverSearch", "Pastor procurando uma ovelha perdida em colinas ensolaradas"],
  [2, 0, "previousCover", "Jesus é o Bom Pastor e cuida de suas ovelhas"],
  [3, 0, "lostSheep", "Uma ovelhinha sozinha em um campo seguro"],
  [4, 0, "shepherdNotices", "Pastor percebe que uma ovelha está longe do rebanho"],
  [5, 0, "shepherdSearches", "Pastor procura a ovelha perdida pelas colinas"],
  [6, 0, "shepherdFinds", "Pastor encontra a ovelhinha e a recebe com carinho"],
  [7, 0, "shepherdReturns", "Pastor volta alegre com a ovelha nos ombros"],
  [8, 0, "childrenPray", "Crianças oram e recebem orientação de uma adulta responsável"],
  [9, 0, "searchActivity", "Crianças procuram juntas uma ovelhinha de papel"],
  [10, 0, "weeklyChoices", "Crianças oram, ouvem a Bíblia e obedecem com ajuda da professora"],
  [11, 0, "previousCover", "Jesus é o Bom Pastor"],
  [11, 1, "lostSheep", "Uma ovelha se perdeu"],
  [11, 2, "shepherdReturns", "O pastor encontrou a ovelha e voltou alegre"],
  [12, 0, "vovoDocura", "Vovó Doçura sorri e convida as crianças para a oração final"]
];

const notes = [
  `Apresente o tema e peça que todos repitam: Jesus não desiste de mim!\n\n[Sources]\n- Bíblia: Lucas 15:1-7.\n- Imagem: assets/gerados/2026-08-31-a-ovelha-perdida/01-capa-busca.png; gerada com OpenAI imagegen em 24/08/2026.`,
  `Relembre a aula de 24/08: Jesus é o Bom Pastor e cuida de nós. Pergunte o que um bom pastor faz.\n\n[Sources]\n- Bíblia: João 10:11-15; Lucas 15:1-7.\n- Imagem: assets/gerados/2026-08-24-jesus-cuida-de-mim/01-capa-bom-pastor.png; gerada com OpenAI imagegen em 23/08/2026.`,
  `Conte que Jesus falou de um pastor que tinha cem ovelhas e percebeu que uma se perdeu. Reforce: mesmo uma só continua importante.\n\n[Sources]\n- Bíblia: Lucas 15:4; conteúdo visível em paráfrase.\n- Imagem: assets/gerados/2026-08-31-a-ovelha-perdida/02-ovelha-perdida.png; gerada com OpenAI imagegen em 24/08/2026.`,
  `Explique que o pastor conhecia seu rebanho e notou quem estava longe. Não é preciso pedir que crianças contem situações pessoais.\n\n[Sources]\n- Bíblia: Lucas 15:4; conteúdo visível em paráfrase.\n- Imagem: assets/gerados/2026-08-31-a-ovelha-perdida/03-pastor-percebe.png; gerada com OpenAI imagegen em 24/08/2026.`,
  `Diga que o pastor foi atrás da ovelha perdida. Ele tomou a iniciativa de procurar.\n\n[Sources]\n- Bíblia: Lucas 15:4; conteúdo visível em paráfrase.\n- Imagem: assets/gerados/2026-08-31-a-ovelha-perdida/04-pastor-procura.png; gerada com OpenAI imagegen em 24/08/2026.`,
  `Leia Lucas 15:4 e destaque a expressão até encontrá-la. Repita: procurou, encontrou e cuidou.\n\n[Sources]\n- Bíblia: Lucas 15:4; explicação sem citação literal de uma tradução específica.\n- Imagem: assets/gerados/2026-08-31-a-ovelha-perdida/05-pastor-encontra.png; gerada com OpenAI imagegen em 24/08/2026.`,
  `Conte que o pastor colocou a ovelha nos ombros e voltou alegre. Pergunte: como ele ficou quando a encontrou?\n\n[Sources]\n- Bíblia: Lucas 15:5-6; conteúdo visível em paráfrase.\n- Imagem: assets/gerados/2026-08-31-a-ovelha-perdida/06-pastor-volta-alegre.png; gerada com OpenAI imagegen em 24/08/2026.`,
  `Explique arrependimento com palavras simples: perceber o caminho errado, pedir perdão, voltar e recomeçar com Jesus. Reforce que errar não tira o valor da criança.\n\n[Sources]\n- Bíblia: Lucas 15:7.\n- Imagem: assets/gerados/2026-08-24-jesus-cuida-de-mim/06-criancas-oram.png; gerada com OpenAI imagegen em 23/08/2026.`,
  `Convide as crianças a procurar uma ovelhinha de papel escondida em lugar seguro e acessível. Todos participam, sem correr e sem competição. Ao encontrar, repitam: Jesus não desiste de mim!\n\n[Sources]\n- Atividade pedagógica baseada em Lucas 15:4-6.\n- Imagem: assets/gerados/2026-08-31-a-ovelha-perdida/07-atividade-procurar-ovelha.png; gerada com OpenAI imagegen em 24/08/2026.`,
  `Apresente o desafio: cada criança escolhe uma atitude para a semana — orar, ouvir a Bíblia ou obedecer ao que Deus ensina. Não é necessário revelar a escolha ao grupo.\n\n[Sources]\n- Aplicação fornecida pelo responsável do projeto em 24/08/2026.\n- Imagem: assets/gerados/2026-08-31-a-ovelha-perdida/08-orar-biblia-obedecer.png; gerada com OpenAI imagegen em 24/08/2026.`,
  `Faça a revisão do mês. Todos repetem, uma frase por vez: Jesus me conhece. Jesus me ama. Jesus cuida de mim. Jesus não desiste de mim.\n\n[Sources]\n- Revisão baseada em João 10:11-15 e Lucas 15:1-7.\n- Imagens versionadas das aulas de 24/08 e 31/08, registradas no roteiro.`,
  `Apresente o desafio e ore: Jesus, obrigado porque somos importantes para Ti. Obrigado porque o Senhor é o nosso Bom Pastor e não desiste de nós. Quando errarmos ou nos afastarmos, ajuda-nos a voltar para perto de Ti. Amém.\n\n[Sources]\n- Bíblia: Lucas 15:1-7.\n- Oração fornecida pelo responsável do projeto em 24/08/2026.\n- Personagem: assets/personagens/vovo-docura.png, asset aprovado do projeto.`
];

async function importArtifactTool() {
  const modulePaths = [
    process.env.RUNTIME_NODE_MODULES,
    "/Users/rodrigosouza/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
  ].filter(Boolean);
  return import(require.resolve("@oai/artifact-tool", { paths: modulePaths }));
}

async function fileExists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function readBytes(assetKey) {
  const data = await fs.readFile(path.join(PROJECT_ROOT, assets[assetKey]));
  return data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength);
}

async function writeBlob(filePath, blob) {
  await fs.writeFile(filePath, new Uint8Array(await blob.arrayBuffer()));
}

async function build() {
  await fs.mkdir(WORKSPACE, { recursive: true });
  const starterPptx = await fileExists(REQUESTED_STARTER_PPTX) ? REQUESTED_STARTER_PPTX : SOURCE_PPTX;
  const { FileBlob, PresentationFile } = await importArtifactTool();
  const presentation = await PresentationFile.importPptx(await FileBlob.load(starterPptx));
  const snapshot = await presentation.inspect({ kind: "slide,textbox,image,notes,layout", maxChars: 120000 });
  const records = snapshot.ndjson.split(/\r?\n/).filter(Boolean).map((line) => JSON.parse(line));

  for (const [slideNumber, oldText, newText] of textEdits) {
    const record = records.find((item) => item.kind === "textbox" && item.slide === slideNumber && item.text === oldText);
    if (!record) throw new Error(`Texto não encontrado no modelo: slide ${slideNumber}: ${oldText}`);
    const target = presentation.resolve(record.id);
    target.text = newText;

    if (["PROCUROU", "ENCONTROU", "CUIDOU"].includes(newText)) {
      target.text.style = { fontSize: 24 };
    }
    if (["ENCONTROU", "CELEBROU", "PEDIR PERDÃO", "OUVIR A BÍBLIA"].includes(newText)) {
      target.text.style = { fontSize: 24 };
    }
    if (newText === "OUVIR A BÍBLIA") {
      target.frame = { ...target.frame, left: 346, width: 270 };
    }
  }

  const imageRecords = records.filter((item) => item.kind === "image");
  const imageBytes = Object.fromEntries(await Promise.all(
    [...new Set(imageEdits.map((item) => item[2]))].map(async (key) => [key, await readBytes(key)])
  ));

  for (const [slideNumber, imageIndex, assetKey, alt] of imageEdits) {
    const record = imageRecords.filter((item) => item.slide === slideNumber)[imageIndex];
    if (!record) throw new Error(`Imagem ${imageIndex} não encontrada no slide ${slideNumber}`);
    const image = presentation.resolve(record.id);
    const frame = image.frame;
    const crop = image.crop;
    const fit = image.fit;
    const geometry = image.geometry;
    const borderRadius = image.borderRadius;
    const rotation = image.rotation;
    const flipHorizontal = image.flipHorizontal;
    const flipVertical = image.flipVertical;
    const lockAspectRatio = image.lockAspectRatio;
    image.replace({ blob: imageBytes[assetKey], contentType: "image/png", alt, fit: fit || "cover" });
    image.frame = frame;
    image.crop = crop;
    image.geometry = geometry;
    image.borderRadius = borderRadius;
    image.rotation = rotation;
    image.flipHorizontal = flipHorizontal;
    image.flipVertical = flipVertical;
    image.lockAspectRatio = lockAspectRatio;
  }

  for (let index = 0; index < notes.length; index += 1) {
    const noteRecord = records.find((item) => item.kind === "notes" && item.slide === index + 1);
    if (noteRecord) presentation.resolve(noteRecord.id).setText(notes[index]);
  }

  for (const [index, slide] of presentation.slides.items.entries()) {
    const stem = `slide-${String(index + 1).padStart(2, "0")}`;
    await writeBlob(path.join(WORKSPACE, `${stem}.png`), await presentation.export({ slide, format: "png", scale: 1 }));
    await fs.writeFile(path.join(WORKSPACE, `${stem}.layout.json`), await (await slide.export({ format: "layout" })).text());
  }

  await writeBlob(path.join(WORKSPACE, "deck-montage.webp"), await presentation.export({ format: "webp", montage: true, scale: 1 }));
  const finalInspect = await presentation.inspect({ kind: "slide,textbox,image,notes,layout", maxChars: 120000 });
  await fs.writeFile(path.join(WORKSPACE, "final-inspect.ndjson"), finalInspect.ndjson);

  const pptx = await PresentationFile.exportPptx(presentation);
  await pptx.save(OUTPUT_PPTX);
  await fs.rm(`${OUTPUT_PPTX}.inspect.ndjson`, { force: true });
  console.log(`PPTX: ${OUTPUT_PPTX}`);
  console.log(`QA: ${WORKSPACE}`);
}

build().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
