import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { Presentation, PresentationFile } = await import(
  require.resolve("@oai/artifact-tool", {
    paths: [
      path.join(
        os.tmpdir(),
        "codex-presentations",
        process.env.CODEX_THREAD_ID ?? "manual-cultokids",
        "2026-07-13-amigas-e-companheiras",
        "tmp",
        "node_modules",
      ),
      "/Users/rodrigosouza/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules",
    ],
  })
);

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "../..");
const ASSETS = path.join(ROOT, "assets");
const OUT = path.join(
  __dirname,
  "culto-kids-2026-07-13-amigas-e-companheiras.pptx",
);
const WORKSPACE = path.join(
  os.tmpdir(),
  "codex-presentations",
  process.env.CODEX_THREAD_ID ?? "manual-cultokids",
  "2026-07-13-amigas-e-companheiras",
);
const TMP = path.join(WORKSPACE, "tmp");
const PREVIEW = path.join(TMP, "preview");
const LAYOUT = path.join(TMP, "layout");
const QA = path.join(TMP, "qa");

const W = 1280;
const H = 720;
const FONT = "Arial";
const SOURCE = "Fonte: @flavia.gregio / Mala de Ideias - Ed. Betel";
const C = {
  bg: "#0078D7",
  darkBlue: "#005FAF",
  navy: "#034C8C",
  white: "#FFFFFF",
  yellow: "#FFD23B",
  green: "#27C468",
  coral: "#FF6B6B",
  pink: "#E95C74",
  lilac: "#B89CFF",
  cream: "#FFF8DB",
  red: "#E53935",
};

const vovoPath = path.join(ASSETS, "personagens", "vovo-docura.png");
const vovoSlidePath = path.join(ASSETS, "personagens", "vovo-docura-slide.png");

async function exists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function writeBlob(filePath, blob) {
  await fs.writeFile(filePath, new Uint8Array(await blob.arrayBuffer()));
}

function addShape(slide, geometry, position, fill, options = {}) {
  return slide.shapes.add({
    geometry,
    position,
    fill,
    line: options.line ?? { style: "solid", fill: "none", width: 0 },
    borderRadius: options.borderRadius,
    shadow: options.shadow,
  });
}

function addText(slide, value, position, fontSize, options = {}) {
  const box = addShape(slide, "textbox", position, "none");
  box.text = value;
  box.text.style = {
    typeface: FONT,
    fontSize: Math.max(fontSize, 32),
    bold: options.bold ?? true,
    color: options.color ?? C.white,
    alignment: options.align ?? "left",
    verticalAlignment: options.valign ?? "middle",
    wrap: "square",
    insets: options.insets ?? { top: 8, right: 10, bottom: 8, left: 10 },
  };
  return box;
}

function addPanel(slide, position, fill = C.darkBlue, options = {}) {
  return addShape(slide, "roundRect", position, fill, {
    borderRadius: options.borderRadius ?? 24,
    shadow: options.shadow ?? "shadow-md",
    line: options.line ?? { style: "solid", fill: "none", width: 0 },
  });
}

function addConfetti(slide) {
  const dots = [
    [8, 8, 72, C.navy],
    [68, 38, 58, C.green],
    [210, 8, 56, C.yellow],
    [1140, 8, 92, C.navy],
    [1212, 42, 58, C.green],
    [1006, 20, 72, C.yellow],
    [8, 628, 84, C.navy],
    [78, 648, 52, C.green],
    [236, 640, 66, C.yellow],
    [1058, 638, 76, C.navy],
    [1182, 650, 58, C.green],
    [1212, 628, 62, C.yellow],
  ];
  for (const [left, top, size, color] of dots) {
    addShape(slide, "ellipse", { left, top, width: size, height: size }, color);
  }
}

function addBackground(slide) {
  slide.background.fill = C.bg;
  addConfetti(slide);
}

function addTitle(slide, title, subtitle = "") {
  addText(slide, title, { left: 70, top: 50, width: 880, height: 76 }, 48);
  if (subtitle) {
    addText(slide, subtitle, { left: 76, top: 126, width: 910, height: 44 }, 30);
  }
}

function addFooter(slide, index) {
  addText(
    slide,
    `${index}/12`,
    { left: 1118, top: 654, width: 112, height: 44 },
    26,
    { align: "center" },
  );
}

function addNotes(slide, notes) {
  slide.speakerNotes.textFrame.setText(Array.isArray(notes) ? notes.join("\n") : notes);
  slide.speakerNotes.setVisible(true);
}

async function addImage(slide, filePath, position, alt, fit = "contain", options = {}) {
  if (!(await exists(filePath))) return false;
  slide.images.add({
    blob: await fs.readFile(filePath),
    contentType: "image/png",
    alt,
    fit,
    position,
    geometry: options.geometry,
    borderRadius: options.borderRadius,
  });
  return true;
}

async function addVovo(slide, position) {
  if (
    await addImage(slide, vovoSlidePath, position, "Vovó Doçura", "contain", {
      geometry: "roundRect",
      borderRadius: 24,
    })
  ) {
    return;
  }
  await addImage(slide, vovoPath, position, "Vovó Doçura", "contain", {
    geometry: "roundRect",
    borderRadius: 24,
  });
}

function addChip(slide, text, left, top, width, fill, options = {}) {
  const height = options.height ?? 58;
  addPanel(slide, { left, top, width, height }, fill, { borderRadius: height / 2 });
  const color = fill === C.yellow || fill === C.cream ? C.navy : C.white;
  addText(
    slide,
    text,
    { left: left + 8, top: top + 6, width: width - 16, height: height - 12 },
    options.fontSize ?? 28,
    {
      align: "center",
      color,
      insets: { top: 0, right: 4, bottom: 0, left: 4 },
    },
  );
}

function addHeart(slide, position, fill = C.coral) {
  addShape(slide, "heart", position, fill, { shadow: "shadow-lg" });
}

function addEnvelope(slide, left, top, width, height, fill = C.cream) {
  addShape(slide, "rect", { left, top, width, height }, fill, {
    borderRadius: 18,
    shadow: "shadow-md",
    line: { style: "solid", fill: C.white, width: 4 },
  });
  addShape(
    slide,
    "chevron",
    { left: left + 16, top: top + 12, width: width - 32, height: height - 24, rotation: 90 },
    C.yellow,
    { line: { style: "solid", fill: C.yellow, width: 1 } },
  );
}

function addBasket(slide, left, top, width, height) {
  addShape(slide, "arc", { left: left + width * 0.18, top: top - height * 0.35, width: width * 0.64, height: height * 0.65 }, C.cream, {
    line: { style: "solid", fill: C.white, width: 5 },
  });
  addShape(slide, "roundRect", { left, top, width, height }, C.yellow, {
    borderRadius: 22,
    shadow: "shadow-md",
    line: { style: "solid", fill: C.white, width: 4 },
  });
  addShape(slide, "rect", { left: left + 16, top: top + height * 0.42, width: width - 32, height: 10 }, C.cream);
  addShape(slide, "rect", { left: left + width * 0.27, top: top + 12, width: 10, height: height - 24 }, C.cream);
  addShape(slide, "rect", { left: left + width * 0.58, top: top + 12, width: 10, height: height - 24 }, C.cream);
}

function addCone(slide, left, top, width, height) {
  addShape(slide, "triangle", { left, top, width, height }, C.coral, {
    line: { style: "solid", fill: C.white, width: 4 },
    shadow: "shadow-md",
  });
  addShape(slide, "rect", { left: left - 14, top: top + height - 8, width: width + 28, height: 20 }, C.yellow, {
    line: { style: "solid", fill: C.white, width: 3 },
  });
}

function addBible(slide, left, top, width, height) {
  addShape(slide, "roundRect", { left: left + 12, top: top + 12, width, height }, C.cream, {
    borderRadius: 18,
    shadow: "shadow-md",
    line: { style: "solid", fill: C.white, width: 3 },
  });
  addShape(slide, "roundRect", { left, top, width, height }, C.navy, {
    borderRadius: 18,
    shadow: "shadow-md",
    line: { style: "solid", fill: C.white, width: 4 },
  });
  addShape(slide, "rect", { left: left + width * 0.42, top: top + 20, width: 12, height: 52 }, C.yellow);
  addShape(slide, "rect", { left: left + width * 0.34, top: top + 40, width: 54, height: 12 }, C.yellow);
  addText(slide, "BÍBLIA", { left: left + 22, top: top + height * 0.58, width: width - 44, height: 42 }, 26, {
    align: "center",
  });
}

function addPrayerHands(slide, left, top) {
  addShape(slide, "arc", { left, top, width: 126, height: 150, rotation: 8 }, C.cream, {
    line: { style: "solid", fill: C.white, width: 5 },
  });
  addShape(slide, "arc", { left: left + 74, top, width: 126, height: 150, rotation: -8 }, C.cream, {
    line: { style: "solid", fill: C.white, width: 5 },
  });
  addShape(slide, "ellipse", { left: left + 80, top: top + 132, width: 38, height: 38 }, C.yellow);
}

function addQuestion(slide, number, question, top, fill) {
  addShape(slide, "ellipse", { left: 116, top, width: 64, height: 64 }, fill);
  addText(slide, String(number), { left: 124, top: top + 8, width: 48, height: 44 }, 30, {
    align: "center",
    color: fill === C.yellow ? C.navy : C.white,
    insets: { top: 0, right: 0, bottom: 0, left: 0 },
  });
  addPanel(slide, { left: 212, top: top - 8, width: 880, height: 80 }, number % 2 ? C.navy : C.darkBlue);
  addText(slide, question, { left: 242, top: top + 6, width: 820, height: 48 }, 30);
}

async function cover(presentation) {
  const slide = presentation.slides.add();
  addBackground(slide);
  addChip(slide, "AMIGOS SÃO PRESENTES DE DEUS", 72, 54, 560, C.green);
  addText(slide, "13/07/2026", { left: 72, top: 128, width: 310, height: 44 }, 30);
  addText(slide, "AMIGAS E\nCOMPANHEIRAS", { left: 70, top: 184, width: 720, height: 166 }, 58);
  addPanel(slide, { left: 72, top: 392, width: 660, height: 88 }, C.navy);
  addText(slide, "Amigo de verdade caminha junto", { left: 96, top: 410, width: 612, height: 54 }, 34, {
    align: "center",
  });
  addText(slide, "Base: Rute e Noemi", { left: 80, top: 512, width: 460, height: 44 }, 30);
  addHeart(slide, { left: 850, top: 98, width: 170, height: 160 });
  await addVovo(slide, { left: 930, top: 342, width: 220, height: 292 });
  addFooter(slide, 1);
  addNotes(slide, "Abra apresentando Rute e Noemi como amigas que caminharam juntas em dias difíceis.");
}

async function monthlyTheme(presentation) {
  const slide = presentation.slides.add();
  addBackground(slide);
  addTitle(slide, "Amigos são presentes de Deus", "Tema mensal de julho");
  addPanel(slide, { left: 96, top: 190, width: 670, height: 166 }, C.navy);
  addText(
    slide,
    "Deus nos ensina a cuidar dos amigos em todos os dias.",
    { left: 132, top: 218, width: 598, height: 108 },
    38,
    { align: "center" },
  );
  addChip(slide, "AMAR", 126, 436, 170, C.coral);
  addChip(slide, "CUIDAR", 332, 436, 190, C.green);
  addChip(slide, "CAMINHAR", 558, 436, 240, C.yellow);
  await addVovo(slide, { left: 852, top: 194, width: 248, height: 356 });
  addFooter(slide, 2);
  addNotes(slide, "Pergunte: quem já ajudou você em um dia difícil?");
}

function verse(presentation) {
  const slide = presentation.slides.add();
  addBackground(slide);
  addTitle(slide, "Rute escolheu ficar perto", "Vamos repetir juntos");
  addPanel(slide, { left: 116, top: 184, width: 1048, height: 276 }, C.navy);
  addText(
    slide,
    "“O seu povo será o meu povo,\ne o seu Deus será o meu Deus.”",
    { left: 160, top: 224, width: 960, height: 136 },
    44,
    { align: "center" },
  );
  addText(slide, "Rute 1:16", { left: 160, top: 368, width: 960, height: 54 }, 34, {
    align: "center",
  });
  addPanel(slide, { left: 252, top: 512, width: 776, height: 82 }, C.green);
  addText(slide, "Amizade fiel ajuda nos dias difíceis.", { left: 282, top: 530, width: 716, height: 48 }, 34, {
    align: "center",
  });
  addFooter(slide, 3);
  addNotes(slide, "Repita o versículo em partes curtas e explique que Rute escolheu seguir o Deus verdadeiro.");
}

function hardDays(presentation) {
  const slide = presentation.slides.add();
  addBackground(slide);
  addTitle(slide, "Noemi viveu dias difíceis");
  addPanel(slide, { left: 92, top: 178, width: 650, height: 160 }, C.navy);
  addText(
    slide,
    "Noemi ficou triste e precisava de cuidado e esperança.",
    { left: 126, top: 206, width: 582, height: 104 },
    38,
    { align: "center" },
  );
  addText(slide, "Rute 1:3-5", { left: 110, top: 382, width: 390, height: 46 }, 30);
  addChip(slide, "cuidado", 108, 488, 210, C.green);
  addChip(slide, "esperança", 354, 488, 230, C.yellow);
  addChip(slide, "delicadeza", 620, 488, 250, C.coral);
  addHeart(slide, { left: 916, top: 182, width: 190, height: 178 }, C.pink);
  addBasket(slide, 902, 438, 190, 120);
  addFooter(slide, 4);
  addNotes(slide, "Conte com delicadeza: Noemi passou por perdas, mas Deus não a esqueceu.");
}

function ruthChoice(presentation) {
  const slide = presentation.slides.add();
  addBackground(slide);
  addTitle(slide, "Rute poderia ir embora");
  addText(
    slide,
    "Rute tinha uma escolha, mas decidiu permanecer com Noemi.",
    { left: 92, top: 176, width: 760, height: 120 },
    40,
  );
  addPanel(slide, { left: 106, top: 354, width: 816, height: 112 }, C.green);
  addText(
    slide,
    "Pergunta: é fácil ficar perto quando tudo está difícil?",
    { left: 142, top: 378, width: 744, height: 64 },
    38,
    { align: "center" },
  );
  addShape(slide, "ellipse", { left: 974, top: 188, width: 150, height: 150 }, C.yellow);
  addText(slide, "ficar\nperto", { left: 980, top: 222, width: 138, height: 82 }, 34, {
    align: "center",
    color: C.navy,
  });
  addFooter(slide, 5);
  addNotes(slide, "Dê espaço para respostas simples e conecte a decisão de Rute com amizade fiel.");
}

function ruthStays(presentation) {
  const slide = presentation.slides.add();
  addBackground(slide);
  addTitle(slide, "Rute ficou ao lado de Noemi");
  addPanel(slide, { left: 94, top: 174, width: 660, height: 180 }, C.navy);
  addText(
    slide,
    "Rute mostrou amizade com presença, coragem e fé.",
    { left: 130, top: 204, width: 588, height: 116 },
    38,
    { align: "center" },
  );
  addText(slide, "Rute 1:16-17", { left: 112, top: 390, width: 430, height: 46 }, 30);
  addPanel(slide, { left: 160, top: 510, width: 738, height: 78 }, C.darkBlue);
  addText(slide, "Companhia, coragem e fé caminham juntas.", { left: 188, top: 526, width: 682, height: 48 }, 32, {
    align: "center",
  });
  addFooter(slide, 6);
  addNotes(slide, "Mostre que Rute não ajudou só com palavras; ela caminhou junto de Noemi.");
}

function godCares(presentation) {
  const slide = presentation.slides.add();
  addBackground(slide);
  addTitle(slide, "Deus cuida no caminho");
  const items = [
    ["Deus vê", 116, 194, C.green],
    ["Deus guia", 396, 194, C.coral],
    ["Deus acolhe", 676, 194, C.yellow],
    ["Deus sustenta", 956, 194, C.pink],
  ];
  for (const [label, left, top, color] of items) {
    addShape(slide, "ellipse", { left, top, width: 142, height: 142 }, color);
    addText(slide, label, { left: left - 52, top: top + 166, width: 246, height: 70 }, 28, {
      align: "center",
      color: C.white,
    });
  }
  addPanel(slide, { left: 166, top: 512, width: 948, height: 86 }, C.navy);
  addText(slide, "Deus não esquece quem confia nele. Rute 2:12", { left: 198, top: 530, width: 884, height: 50 }, 34, {
    align: "center",
  });
  addFooter(slide, 7);
  addNotes(slide, "Explique que Deus preparou cuidado para Rute e Noemi sem alongar detalhes da história.");
}

async function jesusFriend(presentation) {
  const slide = presentation.slides.add();
  addBackground(slide);
  addTitle(slide, "Amigos ajudam sem desistir");
  addPanel(slide, { left: 96, top: 182, width: 676, height: 164 }, C.navy);
  addText(
    slide,
    "Uma boa amizade encoraja, escuta e caminha junto.",
    { left: 132, top: 210, width: 604, height: 108 },
    38,
    { align: "center" },
  );
  addText(slide, "Palavras, oração e atitudes simples", { left: 112, top: 384, width: 560, height: 46 }, 30);
  addPanel(slide, { left: 146, top: 508, width: 650, height: 78 }, C.green);
  addText(slide, "Eu posso ser companhia com amor.", { left: 176, top: 524, width: 590, height: 48 }, 34, {
    align: "center",
  });
  await addVovo(slide, { left: 870, top: 192, width: 250, height: 360 });
  addFooter(slide, 8);
  addNotes(slide, "Peça exemplos de palavras bondosas e atitudes simples para ajudar alguém triste.");
}

function beLoyalToday(presentation) {
  const slide = presentation.slides.add();
  addBackground(slide);
  addTitle(slide, "Jesus caminha conosco");
  addChip(slide, "Jesus", 144, 192, 210, C.green, { height: 82, fontSize: 34 });
  addChip(slide, "está", 402, 192, 180, C.yellow, { height: 82, fontSize: 34 });
  addChip(slide, "sempre", 630, 192, 220, C.coral, { height: 82, fontSize: 34 });
  addChip(slide, "comigo", 898, 192, 250, C.pink, { height: 82, fontSize: 34 });
  addPanel(slide, { left: 164, top: 370, width: 952, height: 132 }, C.navy);
  addText(
    slide,
    "Jesus é o amigo que nunca nos abandona.\nMateus 28:20",
    { left: 198, top: 396, width: 884, height: 80 },
    38,
    { align: "center" },
  );
  addFooter(slide, 9);
  addNotes(slide, "Repita com as crianças: Jesus está comigo.");
}

function activity(presentation) {
  const slide = presentation.slides.add();
  addBackground(slide);
  addTitle(slide, "Atividade: circuito em duplas");
  addCone(slide, 142, 190, 96, 130);
  addCone(slide, 270, 226, 96, 130);
  addPanel(slide, { left: 406, top: 180, width: 468, height: 222 }, C.navy);
  addText(
    slide,
    "Complete o caminho ajudando sua dupla com cuidado.",
    { left: 438, top: 220, width: 404, height: 118 },
    36,
    { align: "center" },
  );
  addPanel(slide, { left: 224, top: 508, width: 832, height: 82 }, C.green);
  addText(slide, "No final, diga uma frase de encorajamento.", { left: 254, top: 526, width: 772, height: 48 }, 32, {
    align: "center",
  });
  addFooter(slide, 10);
  addNotes(slide, [
    "Atividade: circuito em duplas.",
    "Materiais: cones, cadeiras ou garrafas para marcar o caminho; uma bolinha ou objeto leve.",
    "Explique: ninguém vence sozinho; a missão é ajudar a dupla a chegar bem.",
    "Etapas: caminhar lado a lado, levar a bolinha juntos, passar pelos cones e dizer uma frase de encorajamento.",
    "Frases: você consegue; estou com você; vamos juntos; Deus cuida de você.",
    "Feche perguntando: como Rute ajudou Noemi? Quem posso encorajar esta semana?",
  ]);
}

function review(presentation) {
  const slide = presentation.slides.add();
  addBackground(slide);
  addTitle(slide, "Revisão da caminhada");
  addQuestion(slide, 1, "Quem ficou com Noemi?", 168, C.green);
  addQuestion(slide, 2, "O que Rute disse?", 272, C.yellow);
  addQuestion(slide, 3, "Como Jesus caminha conosco?", 376, C.coral);
  addQuestion(slide, 4, "Como posso ajudar em dia difícil?", 480, C.pink);
  addFooter(slide, 11);
  addNotes(slide, "Faça a revisão em voz alta e deixe as crianças responderem com frases curtas.");
}

async function challenge(presentation) {
  const slide = presentation.slides.add();
  addBackground(slide);
  addTitle(slide, "Desafio da semana");
  addPanel(slide, { left: 92, top: 174, width: 710, height: 156 }, C.green);
  addText(slide, "Caminhe junto de alguém.", { left: 126, top: 218, width: 642, height: 68 }, 44, {
    align: "center",
  });
  addText(
    slide,
    "Encoraje uma pessoa com uma palavra bondosa e uma oração.",
    { left: 118, top: 382, width: 710, height: 100 },
    36,
    { align: "center" },
  );
  addPanel(slide, { left: 104, top: 548, width: 690, height: 62 }, C.navy);
  addText(slide, "Jesus, ajuda-nos a caminhar juntos com amor.", { left: 132, top: 558, width: 634, height: 42 }, 30, {
    align: "center",
  });
  await addVovo(slide, { left: 878, top: 182, width: 250, height: 350 });
  addPanel(slide, { left: 100, top: 626, width: 798, height: 44 }, C.darkBlue);
  addText(slide, SOURCE, { left: 120, top: 631, width: 758, height: 34 }, 24, {
    align: "center",
  });
  addFooter(slide, 12);
  addNotes(slide, "Convide as crianças para orar por pessoas que estão tristes ou precisando de ajuda.");
}

async function writeTextFiles() {
  await fs.mkdir(QA, { recursive: true });
  await fs.mkdir(PREVIEW, { recursive: true });
  await fs.mkdir(LAYOUT, { recursive: true });
  await fs.writeFile(
    path.join(TMP, "source-notes.txt"),
    [
      "Culto Kids - 2026-07-13 - Amigas e companheiras",
      "Roteiro local: apresentacoes/2026-07-13-amigas-e-companheiras/roteiro.md",
      "Roteiro-base: imagens fornecidas pelo professor a partir da postagem do Instagram @flavia.gregio, com indicação de conteúdo do Livro Mala de Ideias - Ed. Betel.",
      `Fonte curta inserida no slide 12: ${SOURCE}`,
      "Versiculo principal: Rute 1:16.",
      "Textos de apoio: Rute 1:1-22; Rute 2:11-12; Mateus 28:20.",
      "Assets: assets/personagens/vovo-docura.png e assets/personagens/vovo-docura-slide.png.",
      "Nenhum asset externo novo foi usado.",
      "",
    ].join("\n"),
  );
  await fs.writeFile(
    path.join(TMP, "slide-plan.txt"),
    [
      "Modo: create",
      "Destino: apresentacoes/2026-07-13-amigas-e-companheiras/culto-kids-2026-07-13-amigas-e-companheiras.pptx",
      "Slide size: 1280 x 720, 16:9.",
      "Paleta: fundo #0078D7; apoio #005FAF/#034C8C; acentos #27C468, #FFD23B, #FF6B6B, #E95C74, #B89CFF.",
      "Tipografia: Arial, minimo 32px em texto visivel; fonte curta com 32px.",
      "Slides: capa, tema mensal, versiculo, dias dificeis, escolha de Rute, Rute permanece, Deus cuida, amigos ajudam, Jesus conosco, atividade, revisao, desafio.",
      "Objetos: textos, shapes, chips, Biblia, coracoes, cesta, cones e imagem da Vovo Docura.",
      "",
    ].join("\n"),
  );
}

async function main() {
  await writeTextFiles();

  const presentation = Presentation.create({
    slideSize: { width: W, height: H },
  });

  await cover(presentation);
  await monthlyTheme(presentation);
  verse(presentation);
  hardDays(presentation);
  ruthChoice(presentation);
  ruthStays(presentation);
  godCares(presentation);
  await jesusFriend(presentation);
  beLoyalToday(presentation);
  activity(presentation);
  review(presentation);
  await challenge(presentation);

  for (const [index, slide] of presentation.slides.items.entries()) {
    const stem = `slide-${String(index + 1).padStart(2, "0")}`;
    await writeBlob(
      path.join(PREVIEW, `${stem}.png`),
      await presentation.export({ slide, format: "png", scale: 1 }),
    );
    await fs.writeFile(
      path.join(LAYOUT, `${stem}.layout.json`),
      await (await slide.export({ format: "layout" })).text(),
    );
  }

  await writeBlob(
    path.join(PREVIEW, "deck-montage.webp"),
    await presentation.export({ format: "webp", montage: true, scale: 1 }),
  );

  const pptx = await PresentationFile.exportPptx(presentation);
  await pptx.save(OUT);
  await fs.rm(`${OUT}.inspect.ndjson`, { force: true });

  await fs.writeFile(
    path.join(QA, "visual-qa.txt"),
    [
      "# Visual QA",
      "",
      "- PPTX exists and is non-empty: pending command verification.",
      "- Expected slide count: 12.",
      "- Every final slide rendered: yes, see preview/slide-01.png through slide-12.png.",
      "- Contact sheet or montage generated: deck-montage.webp.",
      "- Intended fonts: Arial with minimum visible text >= 32px.",
      "- Source citation visible on slide 12.",
      "- Source notes reviewed: source-notes.txt.",
      "- Known caveat: final human visual review should inspect preview PNGs before Drive publication.",
      "",
    ].join("\n"),
  );

  console.log(`PPTX: ${OUT}`);
  console.log(`Workspace: ${WORKSPACE}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
