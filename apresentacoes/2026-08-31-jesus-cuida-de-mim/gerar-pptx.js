import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = process.env.PROJECT_ROOT || path.resolve(SCRIPT_DIR, "../..");
const MODEL_PPTX = process.env.MODEL_PPTX || path.join(PROJECT_ROOT, "templates/apresentacoes/caminhos-de-luz/modelo-caminhos-de-luz.pptx");
// No fluxo de template-following, TEMPLATE_STARTER_PPTX aponta para tmp/2026-08-31-jesus-cuida-de-mim/template-starter.pptx,
// que é importado abaixo por PresentationFile.importPptx antes das edições.
const STARTER_PPTX = process.env.TEMPLATE_STARTER_PPTX || MODEL_PPTX;
const OUTPUT_PPTX = process.env.OUTPUT_PPTX || path.join(SCRIPT_DIR, "culto-kids-2026-08-31-jesus-cuida-de-mim.pptx");
const WORKSPACE = process.env.OUTPUT_DIR || path.join(PROJECT_ROOT, "tmp/2026-08-31-jesus-cuida-de-mim/final");

const assets = {
  cover: "assets/gerados/2026-08-31-jesus-cuida-de-mim/01-capa-bom-pastor.png",
  care: "assets/gerados/2026-08-31-jesus-cuida-de-mim/02-jesus-cuida-da-ovelha.png",
  protect: "assets/gerados/2026-08-31-jesus-cuida-de-mim/03-bom-pastor-protege.png",
  resurrection: "assets/gerados/2026-08-31-jesus-cuida-de-mim/04-cruz-e-tumulo-vazio.png",
  craft: "assets/gerados/2026-08-31-jesus-cuida-de-mim/05-atividade-ovelhinha.png",
  prayer: "assets/gerados/2026-08-31-jesus-cuida-de-mim/06-criancas-oram.png"
};

const textEdits = [
  [1, "AMIGOS\nDE FÉ", "JESUS É\nMEU PASTOR"],
  [1, "Servimos a Jesus juntos", "Jesus cuida de mim!"],
  [1, "20 DE JULHO DE 2026", "31 DE AGOSTO DE\n2026"],
  [2, "DIA DO AMIGO", "O QUE FAZ UM PASTOR?"],
  [2, "Uma boa amizade\né presente de Deus", "Ele conhece, guia\ne protege as ovelhas"],
  [2, "Que presente uma boa amizade traz?", "Jesus é o nosso Bom Pastor!"],
  [3, "FILIPENSES 2:20", "JOÃO 10:11"],
  [3, "TIMÓTEO\nCUIDAVA\nDE VERDADE", "JESUS É\nO BOM\nPASTOR"],
  [3, "“...sinceramente, cuide dos interesses de vocês.”", "“Eu sou o bom pastor.”"],
  [3, "Repita: CUIDAR COM SINCERIDADE", "Repita: JESUS CUIDA DE MIM"],
  [4, "QUEM ERA PAULO?", "JOÃO 10:14"],
  [4, "Paulo levava a\nmensagem de Jesus", "Jesus conhece\nvocê"],
  [4, "ANUNCIAR", "MEU NOME"],
  [4, "AJUDAR", "MEU CORAÇÃO"],
  [4, "Atos 16:1-5", "Ele conhece cada ovelha!"],
  [5, "QUEM ERA TIMÓTEO?", "SALMO 23:1"],
  [5, "Timóteo aprendeu a fé\ndesde pequeno", "O Senhor é o meu\npastor"],
  [5, "Criança também pode aprender, crer e servir!", "Deus guia, alimenta e cuida."],
  [5, "2 Timóteo 1:5", "POSSO CONFIAR"],
  [6, "ATOS 16:1-5", "O BOM PASTOR"],
  [6, "Paulo convidou Timóteo\npara caminhar junto", "Jesus não abandona\nsuas ovelhas"],
  [6, "APRENDER", "PROTEGE"],
  [6, "AJUDAR", "FICA PERTO"],
  [6, "SERVIR", "DÁ SEGURANÇA"],
  [7, "FILIPENSES 2:19-22", "JOÃO 10:11"],
  [7, "Juntos, eles cuidavam das pessoas", "Jesus deu sua vida por nós e ressuscitou"],
  [7, "CUIDAR", "AMOR"],
  [7, "AJUDAR", "VIDA"],
  [7, "Como uma criança pode cuidar da igreja?", "Por que podemos confiar em Jesus?"],
  [8, "Amigos de fé mostram Jesus com atitudes", "Jesus continua comigo em todos os momentos"],
  [8, "CONVIDAR", "MEDO"],
  [8, "ORAR", "TRISTEZA"],
  [8, "AJUDAR", "PROBLEMA"],
  [8, "FALAR COM AMOR", "SOLIDÃO"],
  [8, "Qual atitude você vai praticar?", "Posso orar e pedir ajuda."],
  [9, "EU TAMBÉM POSSO SER\nAMIGO DE FÉ", "QUANDO EU ESTIVER\nCOM MEDO"],
  [9, "OUVIR A BÍBLIA", "ORAR"],
  [9, "ORAR PELOS AMIGOS", "PEDIR\nAJUDA"],
  [9, "SERVIR COM ALEGRIA", "CONFIAR EM\nJESUS"],
  [9, "A idade não impede uma fé verdadeira.", "EU NÃO ESTOU SOZINHO. JESUS CUIDA DE MIM!"],
  [10, "Faça um presente\nque encoraja a fé", "Faça a ovelhinha\ndo Bom Pastor"],
  [10, "PULSEIRA", "PAPEL"],
  [10, "OU", "E"],
  [10, "CARTINHA", "ALGODÃO"],
  [10, "“Jesus ama você!”  •  “Estou orando por você!”", "Escreva: “Jesus cuida de mim.”"],
  [11, "Quem ajudou Paulo?", "Quem é o Bom Pastor?"],
  [11, "Como Timóteo cuidava?", "Jesus conhece você?"],
  [11, "Como posso servir?", "O que faço com medo?"],
  [12, "SIRVA A JESUS\nCOM UM AMIGO", "JESUS CUIDA\nDE MIM"],
  [12, "Desafio: ore com um amigo ou ajude alguém na igreja.", "Desafio: quando ficar preocupado, ore e confie em Jesus."],
  [12, "Vamos servir juntos?", "Vamos confiar juntos?"],
  [12, "Fonte: @flavia.gregio / Mala de Ideias - Ed. Betel", "João 10:11-15  •  Salmo 23:1-4"]
];

const imageEdits = [
  [1, 0, "cover", "Jesus, o Bom Pastor, caminhando com suas ovelhas"],
  [2, 0, "care", "Jesus cuidando com carinho de uma ovelha"],
  [3, 0, "cover", "Jesus, o Bom Pastor, com seu rebanho"],
  [4, 0, "care", "Jesus conhece e cuida de cada ovelha"],
  [5, 0, "care", "O Bom Pastor cuida de sua ovelha junto às águas tranquilas"],
  [6, 0, "protect", "O Bom Pastor permanece perto e protege as ovelhas"],
  [7, 0, "resurrection", "Cruz, túmulo vazio e cordeiro ao amanhecer"],
  [8, 0, "prayer", "Crianças orando e recebendo ajuda de uma adulta responsável"],
  [9, 0, "prayer", "Crianças orando juntas com uma professora"],
  [10, 0, "craft", "Crianças decorando ovelhinhas de papel com algodão"],
  [11, 0, "cover", "Jesus é o Bom Pastor"],
  [11, 1, "care", "Jesus conhece e cuida de cada ovelha"],
  [11, 2, "prayer", "Crianças podem orar e pedir ajuda"]
];

const notes = [
  `Apresente a frase central e peça que todos repitam: Jesus cuida de mim!\n\n[Sources]\n- Bíblia: João 10:11-15; Salmo 23:1-4.\n- Imagem: assets/gerados/2026-08-31-jesus-cuida-de-mim/01-capa-bom-pastor.png; gerada com OpenAI imagegen em 23/08/2026.`,
  `Pergunte o que um pastor faz. Explique: ele conhece, guia, alimenta e protege as ovelhas.\n\n[Sources]\n- Bíblia: João 10:11-15; Salmo 23:1-4.\n- Imagem: assets/gerados/2026-08-31-jesus-cuida-de-mim/02-jesus-cuida-da-ovelha.png; gerada com OpenAI imagegen em 23/08/2026.`,
  `Leia João 10:11. O slide mostra apenas a primeira frase para facilitar a memorização. Repita: Jesus cuida de mim.\n\n[Sources]\n- Bíblia: João 10:11, NVI, conforme o roteiro-base.\n- Imagem: assets/gerados/2026-08-31-jesus-cuida-de-mim/01-capa-bom-pastor.png; gerada com OpenAI imagegen em 23/08/2026.`,
  `Explique que Jesus conhece cada pessoa. Ele sabe nosso nome e percebe quando estamos felizes, tristes ou com medo.\n\n[Sources]\n- Bíblia: João 10:14.\n- Imagem: assets/gerados/2026-08-31-jesus-cuida-de-mim/02-jesus-cuida-da-ovelha.png; gerada com OpenAI imagegen em 23/08/2026.`,
  `Leia Salmo 23:1. Diga que Deus pode nos orientar e cuidar de nós por meio de pessoas responsáveis.\n\n[Sources]\n- Bíblia: Salmo 23:1-4.\n- Imagem: assets/gerados/2026-08-31-jesus-cuida-de-mim/02-jesus-cuida-da-ovelha.png; gerada com OpenAI imagegen em 23/08/2026.`,
  `Reforce: um bom pastor não abandona as ovelhas. Quando algo ruim acontecer, a criança deve procurar um adulto responsável.\n\n[Sources]\n- Bíblia: João 10:11-15.\n- Imagem: assets/gerados/2026-08-31-jesus-cuida-de-mim/03-bom-pastor-protege.png; gerada com OpenAI imagegen em 23/08/2026.`,
  `Explique de forma simples e sem detalhes assustadores: Jesus mostrou seu amor ao morrer por nós e depois ressuscitou.\n\n[Sources]\n- Bíblia: João 10:11.\n- Imagem: assets/gerados/2026-08-31-jesus-cuida-de-mim/04-cruz-e-tumulo-vazio.png; gerada com OpenAI imagegen em 23/08/2026.`,
  `Leia cada situação e permita que as crianças indiquem quando já precisaram de ajuda, sem pedir relatos pessoais. Repita: posso orar e pedir ajuda.\n\n[Sources]\n- Aplicação pedagógica baseada em João 10:11-15 e Salmo 23:1-4.\n- Imagem: assets/gerados/2026-08-31-jesus-cuida-de-mim/06-criancas-oram.png; gerada com OpenAI imagegen em 23/08/2026.`,
  `Pratique os três passos em voz alta: orar, pedir ajuda, confiar em Jesus. Reforce que pedir ajuda a um adulto responsável é uma atitude de coragem.\n\n[Sources]\n- Aplicação pedagógica baseada em João 10:11-15 e Salmo 23:1-4.\n- Imagem: assets/gerados/2026-08-31-jesus-cuida-de-mim/06-criancas-oram.png; gerada com OpenAI imagegen em 23/08/2026.`,
  `Entregue a ovelha de papel. As crianças decoram com algodão e escrevem Jesus cuida de mim. As maiores acrescentam João 10:11.\n\n[Sources]\n- Atividade fornecida no roteiro-base.\n- Imagem: assets/gerados/2026-08-31-jesus-cuida-de-mim/05-atividade-ovelhinha.png; gerada com OpenAI imagegen em 23/08/2026.`,
  `Faça uma pergunta por vez e dê espaço para respostas curtas. Conclua repetindo: Jesus cuida de mim.\n\n[Sources]\n- Revisão baseada em João 10:11-15 e Salmo 23:1-4.\n- Imagens geradas com OpenAI imagegen em 23/08/2026 e registradas no roteiro.`,
  `Apresente o desafio. Depois ore: Jesus, obrigado porque o Senhor é o nosso Bom Pastor. Ajuda-nos a confiar em Ti. Amém.\n\n[Sources]\n- Bíblia: João 10:11-15; Salmo 23:1-4.\n- Personagem: assets/personagens/vovo-docura.png, asset aprovado do projeto.`
];

async function importArtifactTool() {
  const modulePaths = [
    process.env.RUNTIME_NODE_MODULES,
    "/Users/rodrigosouza/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
  ].filter(Boolean);
  return import(require.resolve("@oai/artifact-tool", { paths: modulePaths }));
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
  const { FileBlob, PresentationFile } = await importArtifactTool();
  const presentation = await PresentationFile.importPptx(await FileBlob.load(STARTER_PPTX));
  const snapshot = await presentation.inspect({ kind: "slide,textbox,image,notes", maxChars: 100000 });
  const records = snapshot.ndjson.split(/\r?\n/).filter(Boolean).map((line) => JSON.parse(line));

  // O modelo trazia um marcador numérico somente no slide 2. A apresentação
  // não usa paginação nos demais slides, então removemos esse elemento.
  presentation.resolve("sh/x4r21kru").delete();

  for (const [slideNumber, oldText, newText] of textEdits) {
    const record = records.find((item) => item.kind === "textbox" && item.slide === slideNumber && item.text === oldText);
    if (!record) throw new Error(`Texto não encontrado no modelo: slide ${slideNumber}: ${oldText}`);
    const target = presentation.resolve(record.id);
    target.text = newText;

    if (newText === "MEU NOME" || newText === "MEU CORAÇÃO") {
      target.text.style = { fontSize: 26 };
    }

    if (newText === "MEU CORAÇÃO") {
      target.frame = { ...target.frame, width: 240 };
    }

    if (["PROTEGE", "FICA PERTO", "DÁ SEGURANÇA"].includes(newText)) {
      target.text.style = { fontSize: 24 };
      const leftByLabel = {
        "PROTEGE": 72,
        "FICA PERTO": 332,
        "DÁ SEGURANÇA": 212
      };
      target.frame = { ...target.frame, left: leftByLabel[newText], width: 240 };
    }
  }

  const imageRecords = records.filter((item) => item.kind === "image");
  const imageBytes = Object.fromEntries(await Promise.all([...new Set(imageEdits.map((item) => item[2]))].map(async (key) => [key, await readBytes(key)])));

  for (const [slideNumber, imageIndex, assetKey, alt] of imageEdits) {
    const record = imageRecords.filter((item) => item.slide === slideNumber)[imageIndex];
    if (!record) throw new Error(`Imagem ${imageIndex} não encontrada no slide ${slideNumber}`);
    const image = presentation.resolve(record.id);
    const frame = image.frame;
    const geometry = image.geometry;
    const borderRadius = image.borderRadius;
    const rotation = image.rotation;
    image.replace({ blob: imageBytes[assetKey], contentType: "image/png", alt, fit: "cover" });
    image.frame = frame;
    image.crop = { left: 0, top: 0, right: 0, bottom: 0 };
    image.geometry = geometry;
    image.borderRadius = borderRadius;
    image.rotation = rotation;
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
  const finalInspect = await presentation.inspect({ kind: "slide,textbox,image,notes", maxChars: 100000 });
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
