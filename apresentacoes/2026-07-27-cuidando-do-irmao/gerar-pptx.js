import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);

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
  cream: "#FFF8DB",
};

async function importArtifactTool(slug) {
  return import(
    require.resolve("@oai/artifact-tool", {
      paths: [
        path.join(
          os.tmpdir(),
          "codex-presentations",
          process.env.CODEX_THREAD_ID ?? "manual-cultokids",
          slug,
          "tmp",
          "node_modules",
        ),
        "/Users/rodrigosouza/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules",
      ],
    })
  );
}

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
  addText(slide, title, { left: 70, top: 50, width: 980, height: 76 }, 48);
  if (subtitle) {
    addText(slide, subtitle, { left: 76, top: 126, width: 880, height: 44 }, 30);
  }
}

function addFooter(slide, index) {
  addText(slide, `${index}/12`, { left: 1118, top: 654, width: 112, height: 44 }, 26, {
    align: "center",
  });
}

function addNotes(slide, notes) {
  slide.speakerNotes.textFrame.setText(Array.isArray(notes) ? notes.join("\n") : notes);
  slide.speakerNotes.setVisible(true);
}

async function addImage(slide, filePath, position, alt, fit = "contain") {
  if (!(await exists(filePath))) return false;
  slide.images.add({
    blob: await fs.readFile(filePath),
    contentType: "image/png",
    alt,
    fit,
    position,
    geometry: "roundRect",
    borderRadius: 24,
  });
  return true;
}

async function addVovo(slide, assetsDir, position) {
  const slidePath = path.join(assetsDir, "personagens", "vovo-docura-slide.png");
  const regularPath = path.join(assetsDir, "personagens", "vovo-docura.png");
  if (await addImage(slide, slidePath, position, "Vovó Doçura")) return;
  await addImage(slide, regularPath, position, "Vovó Doçura");
}

function addChip(slide, text, left, top, width, fill, options = {}) {
  const height = options.height ?? 58;
  addPanel(slide, { left, top, width, height }, fill, { borderRadius: height / 2 });
  const color = fill === C.yellow || fill === C.cream ? C.navy : C.white;
  addText(slide, text, { left: left + 8, top: top + 6, width: width - 16, height: height - 12 }, options.fontSize ?? 28, {
    align: "center",
    color,
    insets: { top: 0, right: 4, bottom: 0, left: 4 },
  });
}

function addHeart(slide, position, fill = C.coral) {
  addShape(slide, "heart", position, fill, { shadow: "shadow-lg" });
}

function addEnvelope(slide, left, top, width, height) {
  addShape(slide, "roundRect", { left, top, width, height }, C.cream, {
    borderRadius: 18,
    shadow: "shadow-md",
    line: { style: "solid", fill: C.white, width: 4 },
  });
  addShape(slide, "rect", { left: left + 18, top: top + 26, width: width - 36, height: 8 }, C.yellow);
  addText(slide, "cartinha", { left: left + 18, top: top + 46, width: width - 36, height: 42 }, 28, {
    align: "center",
    color: C.navy,
  });
}

function addSimpleBracelet(slide, left, top, size) {
  addShape(slide, "ellipse", { left, top, width: size, height: size }, C.yellow, {
    line: { style: "solid", fill: C.white, width: 6 },
    shadow: "shadow-md",
  });
  addShape(slide, "ellipse", { left: left + size * 0.22, top: top + size * 0.22, width: size * 0.56, height: size * 0.56 }, C.bg, {
    line: { style: "solid", fill: C.bg, width: 0 },
  });
  addText(slide, "fé", { left, top: top + size + 10, width: size, height: 42 }, 30, {
    align: "center",
  });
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

function addBinocular(slide, left, top) {
  addShape(slide, "roundRect", { left, top, width: 96, height: 142 }, C.navy, {
    borderRadius: 24,
    line: { style: "solid", fill: C.white, width: 5 },
    shadow: "shadow-md",
  });
  addShape(slide, "roundRect", { left: left + 112, top, width: 96, height: 142 }, C.navy, {
    borderRadius: 24,
    line: { style: "solid", fill: C.white, width: 5 },
    shadow: "shadow-md",
  });
  addShape(slide, "rect", { left: left + 86, top: top + 58, width: 36, height: 24 }, C.yellow);
  addText(slide, "olhar\npara ajudar", { left: left - 24, top: top + 160, width: 256, height: 70 }, 30, {
    align: "center",
  });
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

function addIcon(slide, icon, left = 900, top = 190) {
  if (icon === "heart") {
    addHeart(slide, { left, top, width: 190, height: 176 }, C.pink);
    return;
  }
  if (icon === "envelope") {
    addEnvelope(slide, left, top, 220, 130);
    return;
  }
  if (icon === "bracelet") {
    addSimpleBracelet(slide, left + 24, top, 150);
    return;
  }
  if (icon === "cones") {
    addCone(slide, left, top, 92, 128);
    addCone(slide, left + 126, top + 34, 92, 128);
    return;
  }
  if (icon === "binocular") {
    addBinocular(slide, left, top);
    return;
  }
  if (icon === "circle") {
    addShape(slide, "ellipse", { left, top, width: 170, height: 170 }, C.yellow);
    return;
  }
  addHeart(slide, { left, top, width: 190, height: 176 }, C.coral);
}

function contentSlide(presentation, data, index) {
  const slide = presentation.slides.add();
  addBackground(slide);
  addTitle(slide, data.title, data.subtitle ?? "");
  addPanel(slide, { left: 94, top: 174, width: 690, height: 174 }, C.navy);
  addText(slide, data.body, { left: 130, top: 204, width: 618, height: 114 }, data.bodySize ?? 38, {
    align: "center",
  });
  if (data.reference) {
    addText(slide, data.reference, { left: 112, top: 390, width: 520, height: 46 }, 30);
  }
  if (data.chips?.length) {
    const colors = [C.green, C.yellow, C.coral];
    data.chips.slice(0, 3).forEach((chip, i) => addChip(slide, chip, 110 + i * 244, 488, 210, colors[i]));
  }
  if (data.callout) {
    addPanel(slide, { left: 150, top: 508, width: 762, height: 82 }, data.calloutFill ?? C.green);
    addText(slide, data.callout, { left: 180, top: 526, width: 702, height: 48 }, 32, { align: "center" });
  }
  addIcon(slide, data.icon ?? "heart", 906, 190);
  addFooter(slide, index);
  addNotes(slide, data.notes ?? data.body);
}

function listSlide(presentation, data, index) {
  const slide = presentation.slides.add();
  addBackground(slide);
  addTitle(slide, data.title);
  data.items.slice(0, 4).forEach((item, i) => {
    const colors = [C.green, C.coral, C.yellow, C.pink];
    const left = 126 + i * 280;
    addShape(slide, "ellipse", { left, top: 194, width: 142, height: 142 }, colors[i]);
    addText(slide, item, { left: left - 52, top: 360, width: 246, height: 70 }, 28, {
      align: "center",
      color: i === 2 ? C.white : C.white,
    });
  });
  addPanel(slide, { left: 166, top: 512, width: 948, height: 86 }, C.navy);
  addText(slide, data.callout, { left: 198, top: 530, width: 884, height: 50 }, 34, { align: "center" });
  addFooter(slide, index);
  addNotes(slide, data.notes ?? data.callout);
}

async function generateCultoKidsDeck(config) {
  const { Presentation, PresentationFile } = await importArtifactTool(config.slug);
  const deckDir = path.dirname(fileURLToPath(config.deckUrl));
  const root = path.resolve(deckDir, "../..");
  const assetsDir = path.join(root, "assets");
  const out = path.join(deckDir, config.outputFile);
  const workspace = path.join(os.tmpdir(), "codex-presentations", process.env.CODEX_THREAD_ID ?? "manual-cultokids", config.slug);
  const tmp = path.join(workspace, "tmp");
  const preview = path.join(tmp, "preview");
  const layout = path.join(tmp, "layout");
  const qa = path.join(tmp, "qa");

  await fs.mkdir(preview, { recursive: true });
  await fs.mkdir(layout, { recursive: true });
  await fs.mkdir(qa, { recursive: true });

  const presentation = Presentation.create({ slideSize: { width: W, height: H } });

  {
    const slide = presentation.slides.add();
    addBackground(slide);
    addChip(slide, "AMIGOS SÃO PRESENTES DE DEUS", 72, 54, 560, C.green);
    addText(slide, config.dateLabel, { left: 72, top: 128, width: 310, height: 44 }, 30);
    addText(slide, config.coverTitle, { left: 70, top: 190, width: 700, height: 158 }, config.coverTitleSize ?? 68);
    addPanel(slide, { left: 72, top: 392, width: 660, height: 88 }, C.navy);
    addText(slide, config.memoryPhrase, { left: 96, top: 410, width: 612, height: 54 }, 34, { align: "center" });
    addText(slide, `Base: ${config.bibleStory}`, { left: 80, top: 512, width: 540, height: 44 }, 30);
    addHeart(slide, { left: 850, top: 112, width: 170, height: 160 });
    await addVovo(slide, assetsDir, { left: 930, top: 342, width: 220, height: 292 });
    addFooter(slide, 1);
    addNotes(slide, config.coverNotes);
  }

  {
    const slide = presentation.slides.add();
    addBackground(slide);
    addTitle(slide, config.monthlyTitle, config.monthlySubtitle);
    addPanel(slide, { left: 96, top: 190, width: 680, height: 166 }, C.navy);
    addText(slide, config.monthlyBody, { left: 132, top: 218, width: 608, height: 108 }, 38, { align: "center" });
    config.monthlyChips.forEach((chip, i) => {
      const colors = [C.coral, C.green, C.yellow];
      const widths = [190, 220, 250];
      addChip(slide, chip, 126 + i * 250, 436, widths[i], colors[i]);
    });
    await addVovo(slide, assetsDir, { left: 852, top: 194, width: 248, height: 356 });
    addFooter(slide, 2);
    addNotes(slide, config.monthlyNotes);
  }

  {
    const slide = presentation.slides.add();
    addBackground(slide);
    addTitle(slide, config.verseTitle, "Vamos repetir juntos");
    addPanel(slide, { left: 116, top: 184, width: 1048, height: 276 }, C.navy);
    addText(slide, config.verseText, { left: 160, top: 224, width: 960, height: 136 }, config.verseSize ?? 40, { align: "center" });
    addText(slide, config.verseRef, { left: 160, top: 368, width: 960, height: 54 }, 34, { align: "center" });
    addPanel(slide, { left: 252, top: 512, width: 776, height: 82 }, C.green);
    addText(slide, config.verseCallout, { left: 282, top: 530, width: 716, height: 48 }, 34, { align: "center" });
    addFooter(slide, 3);
    addNotes(slide, config.verseNotes);
  }

  contentSlide(presentation, config.slides[0], 4);
  contentSlide(presentation, config.slides[1], 5);
  contentSlide(presentation, config.slides[2], 6);
  listSlide(presentation, config.listSlide, 7);
  contentSlide(presentation, config.slides[3], 8);

  {
    const slide = presentation.slides.add();
    addBackground(slide);
    addTitle(slide, config.todayTitle);
    config.todayChips.forEach((chip, i) => {
      const colors = [C.green, C.yellow, C.coral, C.pink];
      addChip(slide, chip, 116 + i * 276, 192, 224, colors[i], { height: 82, fontSize: 34 });
    });
    addPanel(slide, { left: 164, top: 370, width: 952, height: 132 }, C.navy);
    addText(slide, config.todayBody, { left: 198, top: 396, width: 884, height: 80 }, 38, { align: "center" });
    addFooter(slide, 9);
    addNotes(slide, config.todayNotes);
  }

  {
    const slide = presentation.slides.add();
    addBackground(slide);
    addTitle(slide, config.activityTitle);
    addIcon(slide, config.activityIcon, 138, 188);
    addPanel(slide, { left: 406, top: 180, width: 468, height: 222 }, C.navy);
    addText(slide, config.activityBody, { left: 438, top: 220, width: 404, height: 118 }, 36, { align: "center" });
    addPanel(slide, { left: 224, top: 508, width: 832, height: 82 }, C.green);
    addText(slide, config.activityCallout, { left: 254, top: 526, width: 772, height: 48 }, 32, { align: "center" });
    addFooter(slide, 10);
    addNotes(slide, config.activityNotes);
  }

  {
    const slide = presentation.slides.add();
    addBackground(slide);
    addTitle(slide, config.reviewTitle);
    config.reviewQuestions.forEach((q, i) => addQuestion(slide, i + 1, q, 168 + i * 104, [C.green, C.yellow, C.coral, C.pink][i]));
    addFooter(slide, 11);
    addNotes(slide, "Faça a revisão em voz alta e deixe as crianças responderem com frases curtas.");
  }

  {
    const slide = presentation.slides.add();
    addBackground(slide);
    addTitle(slide, "Desafio da semana");
    addPanel(slide, { left: 92, top: 174, width: 710, height: 156 }, C.green);
    addText(slide, config.challengeTitle, { left: 126, top: 218, width: 642, height: 68 }, 44, { align: "center" });
    addText(slide, config.challengeBody, { left: 118, top: 382, width: 710, height: 100 }, 36, { align: "center" });
    addPanel(slide, { left: 104, top: 548, width: 690, height: 62 }, C.navy);
    addText(slide, config.prayer, { left: 132, top: 558, width: 634, height: 42 }, 30, { align: "center" });
    await addVovo(slide, assetsDir, { left: 878, top: 182, width: 250, height: 350 });
    addPanel(slide, { left: 100, top: 626, width: 798, height: 44 }, C.darkBlue);
    addText(slide, SOURCE, { left: 120, top: 631, width: 758, height: 34 }, 24, { align: "center" });
    addFooter(slide, 12);
    addNotes(slide, config.challengeNotes);
  }

  for (const [index, slide] of presentation.slides.items.entries()) {
    const stem = `slide-${String(index + 1).padStart(2, "0")}`;
    await writeBlob(path.join(preview, `${stem}.png`), await presentation.export({ slide, format: "png", scale: 1 }));
    await fs.writeFile(path.join(layout, `${stem}.layout.json`), await (await slide.export({ format: "layout" })).text());
  }

  await writeBlob(path.join(preview, "deck-montage.webp"), await presentation.export({ format: "webp", montage: true, scale: 1 }));
  const pptx = await PresentationFile.exportPptx(presentation);
  await pptx.save(out);
  await fs.rm(`${out}.inspect.ndjson`, { force: true });

  await fs.writeFile(
    path.join(tmp, "source-notes.txt"),
    [
      `Culto Kids - ${config.dateIso} - ${config.title}`,
      `Roteiro local: apresentacoes/${config.slug}/roteiro.md`,
      "Roteiro-base: imagens fornecidas pelo professor a partir da postagem do Instagram @flavia.gregio, com indicação de conteúdo do Livro Mala de Ideias - Ed. Betel.",
      `Fonte curta inserida no slide 12: ${SOURCE}`,
      `Versiculo principal: ${config.verseRef}.`,
      `Textos de apoio: ${config.references.join("; ")}.`,
      "Assets: assets/personagens/vovo-docura.png e assets/personagens/vovo-docura-slide.png.",
      "Nenhum asset externo novo foi usado.",
      "",
    ].join("\n"),
  );

  await fs.writeFile(
    path.join(qa, "visual-qa.txt"),
    [
      "# Visual QA",
      "",
      "- PPTX exists and is non-empty: pending command verification.",
      "- Expected slide count: 12.",
      "- Every final slide rendered: yes.",
      "- Contact sheet or montage generated: deck-montage.webp.",
      "- Intended fonts: Arial with minimum visible text >= 32px.",
      "- Recommendations preserved: clean cover, no Bible on first slide, no coffin-like shapes, no paw/footprint abstractions.",
      "",
    ].join("\n"),
  );

  console.log(`PPTX: ${out}`);
  console.log(`Workspace: ${workspace}`);
}


const config = {
  slug: "2026-07-27-cuidando-do-irmao",
  deckUrl: import.meta.url,
  outputFile: "culto-kids-2026-07-27-cuidando-do-irmao.pptx",
  dateIso: "2026-07-27",
  dateLabel: "27/07/2026",
  title: "Cuidando do irmão",
  coverTitle: "CUIDANDO\nDO IRMÃO",
  coverTitleSize: 64,
  bibleStory: "Moisés e Miriã",
  memoryPhrase: "Cuidar também é amar",
  coverNotes: "Abra apresentando Miriã como uma menina atenta que cuidou do irmão com coragem.",
  monthlyTitle: "Amigos são presentes de Deus",
  monthlySubtitle: "Tema mensal de julho",
  monthlyBody: "Deus se alegra quando cuidamos dos amigos, irmãos e pessoas da família.",
  monthlyChips: ["AMAR", "CUIDAR", "AJUDAR"],
  monthlyNotes: "Pergunte: quem já cuidou de alguém menor?",
  verseTitle: "Deus nos chama a fazer o bem",
  verseText: "“Não deixemos de fazer o bem aos outros.”",
  verseRef: "Gálatas 6:9a",
  verseSize: 44,
  verseCallout: "Cuidar também é amar.",
  verseNotes: "Repita com as crianças: não deixemos de fazer o bem.",
  references: ["Êxodo 2:1-10", "Gálatas 6:9a"],
  slides: [
    {
      title: "O bebê Moisés nasceu",
      body: "Moisés nasceu em um tempo difícil, mas Deus estava cuidando.",
      reference: "Êxodo 2:1-2",
      chips: ["Deus cuida", "família", "amor"],
      icon: "heart",
      notes: "Conte com suavidade, sem assustar as crianças.",
    },
    {
      title: "Um plano de cuidado",
      body: "A mãe de Moisés preparou um jeito de protegê-lo com amor.",
      reference: "Êxodo 2:3",
      callout: "Deus via tudo e continuava cuidando.",
      icon: "circle",
      notes: "Evite criar clima de perigo; foque no cuidado e na confiança em Deus.",
    },
    {
      title: "Miriã ficou observando",
      body: "A irmã de Moisés ficou atenta para ver o que aconteceria.",
      reference: "Êxodo 2:4",
      chips: ["atenção", "coragem", "cuidado"],
      icon: "binocular",
      notes: "Mostre que Miriã ajudou ficando atenta e perto o suficiente para agir.",
    },
    {
      title: "Deus usou uma criança",
      body: "Miriã era jovem, mas Deus usou sua atenção e coragem.",
      callout: "Crianças também podem fazer o bem.",
      icon: "heart",
      notes: "Aplique: Deus também pode usar crianças para cuidar com amor.",
    },
  ],
  listSlide: {
    title: "Miriã falou na hora certa",
    items: ["atenção", "coragem", "ajuda", "amor"],
    callout: "Miriã ofereceu ajuda quando chegou o momento certo. Êxodo 2:7",
    notes: "Pergunte: quando podemos falar para ajudar alguém?",
  },
  todayTitle: "Como cuidar hoje?",
  todayChips: ["chamar", "dividir", "consolar", "orar"],
  todayBody: "Cuidar não é mandar em tudo; é amar, proteger e ajudar.",
  todayNotes: "Fale sobre chamar um adulto quando alguém precisar de ajuda.",
  activityTitle: "Atividade: binóculo de cuidado",
  activityIcon: "binocular",
  activityBody: "Faça um binóculo para lembrar de observar oportunidades de ajudar.",
  activityCallout: "O que posso observar para ajudar hoje?",
  activityNotes: [
    "Atividade: binóculo com dois rolinhos de papel, fita, barbante e decoração colorida.",
    "Durante a montagem, pergunte: o que posso observar para ajudar alguém hoje?",
    "Conecte com Miriã, que ficou atenta para cuidar de Moisés.",
  ],
  reviewTitle: "Revisão do cuidado",
  reviewQuestions: [
    "Quem ficou olhando o cesto?",
    "Como Miriã ajudou?",
    "Quando devo chamar um adulto?",
    "Que cuidado posso praticar?",
  ],
  challengeTitle: "Observe e faça o bem.",
  challengeBody: "Procure uma forma de ajudar um irmão, amigo ou familiar.",
  prayer: "Deus, ajuda-nos a cuidar com amor.",
  challengeNotes: "Convide as crianças a praticar uma atitude concreta de cuidado durante a semana.",
};

generateCultoKidsDeck(config).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
