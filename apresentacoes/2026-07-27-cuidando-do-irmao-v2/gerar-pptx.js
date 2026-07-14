import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = process.env.PROJECT_ROOT || path.resolve(SCRIPT_DIR, "../..");
const MODEL_PPTX = process.env.MODEL_PPTX || path.join(PROJECT_ROOT, "templates/apresentacoes/caminhos-de-luz/modelo-caminhos-de-luz.pptx");
const starterPptxPath = process.env.TEMPLATE_STARTER_PPTX || MODEL_PPTX;
const OUTPUT_PPTX = process.env.OUTPUT_PPTX || path.join(SCRIPT_DIR, "culto-kids-2026-07-27-cuidando-do-irmao-v2.pptx");
const WORKSPACE = process.env.OUTPUT_DIR || path.join(os.tmpdir(), "codex-presentations", "cultokids-27-v2", "tmp", "final");

const assets = {
  cover: "assets/gerados/2026-07-27-cuidando-do-irmao-v2/01-capa-miria-moises.png",
  family: "assets/gerados/2026-07-27-cuidando-do-irmao-v2/02-familia-prepara-cesto.png",
  watch: "assets/gerados/2026-07-27-cuidando-do-irmao-v2/03-miria-observa.png",
  speak: "assets/gerados/2026-07-27-cuidando-do-irmao-v2/04-miria-fala.png",
  careToday: "assets/gerados/2026-07-27-cuidando-do-irmao-v2/05-criancas-cuidam.png",
  craft: "assets/gerados/2026-07-27-cuidando-do-irmao-v2/06-binoculo-cuidado.png",
  basket: "assets/gerados/2026-07-27-cuidando-do-irmao-v2/07-cesto-no-rio.png",
  usedMiriam: "assets/gerados/2026-07-27-cuidando-do-irmao-v2/08-deus-usou-miria.png"
};

const textEdits = [
  [1, "AMIGOS\nDE FÉ", "CUIDANDO\nDO IRMÃO"],
  [1, "Servimos a Jesus juntos", "Cuidar também é amar"],
  [1, "20 DE JULHO DE 2026", "27 DE JULHO DE 2026"],
  [2, "DIA DO AMIGO", "TEMA DO MÊS"],
  [2, "Uma boa amizade\né presente de Deus", "Amigos também\ncuidam uns dos outros"],
  [2, "Que presente uma boa amizade traz?", "Quem já cuidou de alguém menor?"],
  [3, "FILIPENSES 2:20", "GÁLATAS 6:9a"],
  [3, "TIMÓTEO\nCUIDAVA\nDE VERDADE", "NÃO DEIXEMOS\nDE FAZER\nO BEM"],
  [3, "“...sinceramente, cuide dos interesses de vocês.”", "“Não deixemos de fazer o bem aos outros.”"],
  [3, "Repita: CUIDAR COM SINCERIDADE", "Repita: CUIDAR TAMBÉM É AMAR"],
  [4, "QUEM ERA PAULO?", "ÊXODO 2:1-2"],
  [4, "Paulo levava a\nmensagem de Jesus", "Moisés nasceu,\ne Deus cuidava"],
  [4, "ANUNCIAR", "AMOR"],
  [4, "AJUDAR", "FAMÍLIA"],
  [4, "Atos 16:1-5", "Deus estava perto"],
  [5, "QUEM ERA TIMÓTEO?", "ÊXODO 2:3"],
  [5, "Timóteo aprendeu a fé\ndesde pequeno", "Um cesto seguro\nprotegia Moisés"],
  [5, "Criança também pode aprender, crer e servir!", "Cuidar é proteger com amor!"],
  [5, "2 Timóteo 1:5", "Deus via tudo"],
  [6, "ATOS 16:1-5", "ÊXODO 2:4"],
  [6, "Paulo convidou Timóteo\npara caminhar junto", "Miriã ficou atenta\npara cuidar"],
  [6, "APRENDER", "ATENÇÃO"],
  [6, "AJUDAR", "CORAGEM"],
  [6, "SERVIR", "CUIDADO"],
  [7, "FILIPENSES 2:19-22", "ÊXODO 2:7"],
  [7, "Juntos, eles cuidavam das pessoas", "Miriã falou na hora certa"],
  [7, "CUIDAR", "FALAR"],
  [7, "AJUDAR", "AJUDAR"],
  [7, "Como uma criança pode cuidar da igreja?", "Quando podemos falar para ajudar alguém?"],
  [8, "Amigos de fé mostram Jesus com atitudes", "Deus usou uma criança para fazer o bem"],
  [8, "CONVIDAR", "OBSERVAR"],
  [8, "ORAR", "AGIR"],
  [8, "AJUDAR", "AJUDAR"],
  [8, "FALAR COM AMOR", "CUIDAR COM AMOR"],
  [8, "Qual atitude você vai praticar?", "Como Deus pode usar você hoje?"],
  [9, "EU TAMBÉM POSSO SER\nAMIGO DE FÉ", "EU TAMBÉM POSSO\nCUIDAR COM AMOR"],
  [9, "OUVIR A BÍBLIA", "CHAMAR UM ADULTO"],
  [9, "ORAR PELOS AMIGOS", "DIVIDIR E CONSOLAR"],
  [9, "SERVIR COM ALEGRIA", "ORAR E AJUDAR"],
  [9, "A idade não impede uma fé verdadeira.", "Cuidar não é mandar; é amar e proteger."],
  [10, "Faça um presente\nque encoraja a fé", "Faça um binóculo\npara observar o bem"],
  [10, "PULSEIRA", "ROLINHOS"],
  [10, "OU", "E"],
  [10, "CARTINHA", "FITA"],
  [10, "“Jesus ama você!”  •  “Estou orando por você!”", "O que posso observar para ajudar hoje?"],
  [11, "Quem ajudou Paulo?", "Quem observou o cesto?"],
  [11, "Como Timóteo cuidava?", "Como Miriã ajudou?"],
  [11, "Como posso servir?", "Como posso cuidar?"],
  [12, "SIRVA A JESUS\nCOM UM AMIGO", "OBSERVE E\nFAÇA O BEM"],
  [12, "Desafio: ore com um amigo ou ajude alguém na igreja.", "Desafio: ajude um irmão, amigo ou familiar."],
  [12, "Vamos servir juntos?", "Vamos cuidar com amor?"]
];

const imageEdits = [
  [1, 0, "cover", "Miriã cuidando de Moisés", false],
  [2, 0, "careToday", "Crianças cuidando umas das outras", false],
  [3, 0, "cover", "Miriã e Moisés junto ao rio", false],
  [4, 0, "family", "Família acolhendo Moisés com cuidado", false],
  [5, 0, "basket", "Moisés seguro no cesto e Miriã observando", true],
  [6, 0, "watch", "Miriã observando Moisés com atenção", false],
  [7, 0, "speak", "Miriã oferecendo ajuda na hora certa", false],
  [8, 0, "usedMiriam", "Miriã com sua família e Moisés seguro", false],
  [9, 0, "careToday", "Crianças praticando atitudes de cuidado", false],
  [10, 0, "craft", "Crianças fazendo um binóculo de cuidado", true],
  [11, 0, "watch", "Miriã observando o cesto", false],
  [11, 1, "speak", "Miriã falando para ajudar", false],
  [11, 2, "careToday", "Crianças cuidando hoje", false]
];

const notes = [
  "Apresente Miriã como uma menina atenta. Repita: cuidar também é amar.",
  "Pergunte: quem já cuidou de alguém menor? Valorize respostas simples.",
  "Leia Gálatas 6:9a e repita devagar com as crianças.",
  "Conte com suavidade que Moisés nasceu em um tempo difícil, mas Deus cuidava da família.",
  "Explique que a mãe de Moisés preparou o cesto com amor e cuidado. Êxodo 2:3.",
  "Mostre que Miriã ficou atenta e pronta para ajudar. Êxodo 2:4.",
  "Miriã falou na hora certa e ofereceu ajuda. Pergunte quando devemos chamar um adulto. Êxodo 2:7.",
  "Aplique: Deus também pode usar crianças para fazer o bem.",
  "Converse sobre chamar um adulto, dividir, consolar, orar e ajudar com gentileza.",
  "Monte o binóculo com rolinhos, fita e decoração. Pergunte o que podemos observar para ajudar.",
  "Faça as três perguntas e permita respostas curtas em voz alta.",
  "Convide cada criança a escolher uma atitude de cuidado para praticar durante a semana."
];

async function readBytes(rel) {
  const data = await fs.readFile(path.join(PROJECT_ROOT, assets[rel]));
  return data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength);
}

async function writeBlob(filePath, blob) {
  await fs.writeFile(filePath, new Uint8Array(await blob.arrayBuffer()));
}

async function importArtifactTool() {
  return import(
    require.resolve("@oai/artifact-tool", {
      paths: [
        path.join(os.tmpdir(), "codex-presentations", "cultokids-27-v2", "tmp", "node_modules"),
        "/Users/rodrigosouza/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
      ]
    })
  );
}

async function build() {
  await fs.mkdir(WORKSPACE, { recursive: true });
  const { FileBlob, PresentationFile } = await importArtifactTool();
  const presentation = await PresentationFile.importPptx(await FileBlob.load(starterPptxPath));
  const snapshot = await presentation.inspect({ kind: "slide,textbox,image,notes", maxChars: 100000 });
  const records = snapshot.ndjson.split(/\r?\n/).filter(Boolean).map((line) => JSON.parse(line));

  for (const [slide, oldText, newText] of textEdits) {
    const record = records.find((item) => item.kind === "textbox" && item.slide === slide && item.text === oldText);
    if (!record) throw new Error(`Texto não encontrado no modelo: slide ${slide}: ${oldText}`);
    const target = presentation.resolve(record.id);
    target.text = newText;
    if (newText === "CORAGEM") {
      target.text.style = { ...target.text.style, fontSize: 30 };
    }
  }

  const imageRecords = records.filter((item) => item.kind === "image");
  const imageBytes = Object.fromEntries(await Promise.all([...new Set(imageEdits.map((item) => item[2]))].map(async (key) => [key, await readBytes(key)])));
  for (const [slide, imageIndex, assetKey, alt, flip] of imageEdits) {
    const record = imageRecords.filter((item) => item.slide === slide)[imageIndex];
    if (!record) throw new Error(`Imagem ${imageIndex} não encontrada no slide ${slide}`);
    const image = presentation.resolve(record.id);
    const frame = image.frame;
    const geometry = image.geometry;
    const borderRadius = image.borderRadius;
    image.replace({ blob: imageBytes[assetKey], contentType: "image/png", alt, fit: "cover" });
    image.frame = frame;
    image.crop = { left: 0, top: 0, right: 0, bottom: 0 };
    image.geometry = geometry;
    image.borderRadius = borderRadius;
    image.flipHorizontal = flip;
  }

  for (let i = 0; i < notes.length; i += 1) {
    const noteRecord = records.find((item) => item.kind === "notes" && item.slide === i + 1);
    if (noteRecord) presentation.resolve(noteRecord.id).setText(notes[i]);
  }

  for (const [index, slide] of presentation.slides.items.entries()) {
    const stem = `slide-${String(index + 1).padStart(2, "0")}`;
    await writeBlob(path.join(WORKSPACE, `${stem}.png`), await presentation.export({ slide, format: "png", scale: 1 }));
    await fs.writeFile(path.join(WORKSPACE, `${stem}.layout.json`), await (await slide.export({ format: "layout" })).text());
  }
  await writeBlob(path.join(WORKSPACE, "deck-montage.webp"), await presentation.export({ format: "webp", montage: true, scale: 1 }));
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
