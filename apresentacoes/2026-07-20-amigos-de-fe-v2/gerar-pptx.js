import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Presentation, PresentationFile } from "@oai/artifact-tool";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = process.env.PROJECT_ROOT || path.resolve(SCRIPT_DIR, "../..");
const OUTPUT_DIR = process.env.OUTPUT_DIR || path.join(PROJECT_ROOT, "tmp", "presentation-builds", "2026-07-20-amigos-de-fe-v2");
const OUTPUT_PPTX = process.env.OUTPUT_PPTX || path.join(SCRIPT_DIR, "culto-kids-2026-07-20-amigos-de-fe-v2.pptx");

const W = 1280;
const H = 720;
const BLUE = "#0078D7";
const DEEP = "#003B73";
const NAVY = "#082A4A";
const GOLD = "#FFC83D";
const CORAL = "#FF6B5F";
const GREEN = "#38B87C";
const CREAM = "#FFF6D9";
const WHITE = "#FFFFFF";
const FONT = "Arial Rounded MT Bold";

const assets = {
  cover: "assets/gerados/2026-07-20-amigos-de-fe-v2/01-capa-paulo-timoteo.png",
  friendship: "assets/gerados/2026-07-20-amigos-de-fe-v2/02-amizade-presente.png",
  care: "assets/gerados/2026-07-20-amigos-de-fe-v2/03-cuidado-sincero.png",
  paul: "assets/gerados/2026-07-20-amigos-de-fe-v2/04-paulo-anunciava.png",
  faith: "assets/gerados/2026-07-20-amigos-de-fe-v2/05-fe-desde-pequeno.png",
  grandma: "assets/personagens/vovo-docura.png",
};

async function bytes(rel) {
  const data = await fs.readFile(path.join(PROJECT_ROOT, rel));
  return data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength);
}

const imageBytes = Object.fromEntries(
  await Promise.all(Object.entries(assets).map(async ([key, rel]) => [key, await bytes(rel)])),
);

function addShape(slide, geometry, position, fill, options = {}) {
  return slide.shapes.add({
    geometry,
    position,
    fill,
    line: options.line || { style: "solid", fill: "none", width: 0 },
    borderRadius: options.borderRadius,
    shadow: options.shadow,
    name: options.name,
  });
}

function addText(slide, text, position, options = {}) {
  const box = addShape(slide, "textbox", position, options.fill || "none", {
    borderRadius: options.borderRadius,
    shadow: options.shadow,
    name: options.name,
  });
  box.text = text;
  box.text.style = {
    fontSize: options.fontSize || 36,
    bold: options.bold ?? true,
    color: options.color || WHITE,
    typeface: FONT,
    alignment: options.alignment || "left",
    verticalAlignment: options.verticalAlignment || "middle",
    autoFit: "shrinkText",
    insets: options.insets || { top: 6, right: 8, bottom: 6, left: 8 },
  };
  return box;
}

function addImage(slide, key, position, options = {}) {
  return slide.images.add({
    blob: imageBytes[key],
    contentType: "image/png",
    alt: options.alt || key,
    fit: options.fit || "cover",
    position,
    crop: options.crop,
    geometry: options.geometry,
    borderRadius: options.borderRadius,
  });
}

function baseSlide(presentation, fill = BLUE) {
  const slide = presentation.slides.add();
  slide.background.fill = fill;
  return slide;
}

function addTopLabel(slide, text, color = GOLD, width = 300) {
  const pill = addShape(slide, "roundRect", { left: 64, top: 42, width, height: 48 }, color, {
    borderRadius: "rounded-full",
    shadow: "shadow-sm",
  });
  pill.text = text;
  pill.text.style = {
    fontSize: 32,
    bold: true,
    color: NAVY,
    typeface: FONT,
    alignment: "center",
    verticalAlignment: "middle",
    autoFit: "shrinkText",
    insets: { top: 2, right: 12, bottom: 2, left: 12 },
  };
}

function addNumberBadge(slide, number, color = GOLD) {
  const badge = addShape(slide, "ellipse", { left: 1120, top: 42, width: 72, height: 72 }, color, {
    shadow: "shadow-md",
  });
  badge.text = String(number);
  badge.text.style = {
    fontSize: 34,
    bold: true,
    color: NAVY,
    typeface: FONT,
    alignment: "center",
    verticalAlignment: "middle",
  };
}

function addKeyword(slide, text, position, fill) {
  const chip = addShape(slide, "roundRect", position, fill, {
    borderRadius: "rounded-2xl",
    shadow: "shadow-md",
  });
  chip.text = text;
  chip.text.style = {
    fontSize: 34,
    bold: true,
    color: WHITE,
    typeface: FONT,
    alignment: "center",
    verticalAlignment: "middle",
    autoFit: "shrinkText",
    insets: { top: 8, right: 12, bottom: 8, left: 12 },
  };
}

async function writeBlob(filePath, blob) {
  await fs.writeFile(filePath, new Uint8Array(await blob.arrayBuffer()));
}

async function build() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  const presentation = Presentation.create({ slideSize: { width: W, height: H } });

  // 1 — Capa cinematográfica, com espaço negativo real para o título.
  {
    const slide = baseSlide(presentation);
    addImage(slide, "cover", { left: 0, top: 0, width: W, height: H }, { alt: "Paulo e Timóteo caminhando juntos" });
    addShape(slide, "rect", { left: 0, top: 0, width: 610, height: H }, "#003B73/88");
    addText(slide, "AMIGOS\nDE FÉ", { left: 62, top: 122, width: 500, height: 220 }, { fontSize: 76, name: "titulo-capa" });
    addText(slide, "Servimos a Jesus juntos", { left: 70, top: 356, width: 470, height: 78 }, { fontSize: 38, bold: true, color: GOLD });
    const date = addShape(slide, "roundRect", { left: 70, top: 486, width: 310, height: 58 }, CORAL, { borderRadius: "rounded-full", shadow: "shadow-md" });
    date.text = "20 DE JULHO DE 2026";
    date.text.style = { fontSize: 32, bold: true, color: WHITE, typeface: FONT, alignment: "center", verticalAlignment: "middle", autoFit: "shrinkText" };
  }

  // 2 — Amizade como presente de Deus.
  {
    const slide = baseSlide(presentation);
    addImage(slide, "friendship", { left: 0, top: 0, width: W, height: H }, { alt: "Duas crianças compartilhando uma cartinha e a Bíblia" });
    addShape(slide, "rect", { left: 0, top: 0, width: 650, height: H }, "#0078D7/94");
    addTopLabel(slide, "DIA DO AMIGO", GOLD, 300);
    addText(slide, "Uma boa amizade\né presente de Deus", { left: 62, top: 122, width: 520, height: 180 }, { fontSize: 52 });
    addText(slide, "Que presente uma boa amizade traz?", { left: 64, top: 386, width: 500, height: 120 }, { fontSize: 38, fill: "#003B73/82", borderRadius: "rounded-2xl", insets: { top: 16, right: 20, bottom: 16, left: 20 } });
    addNumberBadge(slide, 2, CORAL);
  }

  // 3 — Versículo e cuidado sincero.
  {
    const slide = baseSlide(presentation);
    addImage(slide, "care", { left: 0, top: 0, width: W, height: H }, { alt: "Timóteo cuidando com carinho de uma pessoa triste" });
    addShape(slide, "rect", { left: 0, top: 0, width: 650, height: H }, "#003B73/90");
    addTopLabel(slide, "FILIPENSES 2:20", GOLD, 350);
    addText(slide, "TIMÓTEO\nCUIDAVA\nDE VERDADE", { left: 64, top: 132, width: 500, height: 230 }, { fontSize: 58 });
    addText(slide, "“...sinceramente, cuide dos interesses de vocês.”", { left: 64, top: 396, width: 520, height: 150 }, { fontSize: 36, bold: true, color: CREAM });
    addText(slide, "Repita: CUIDAR COM SINCERIDADE", { left: 64, top: 584, width: 560, height: 60 }, { fontSize: 32, color: GOLD });
  }

  // 4 — Paulo e a missão.
  {
    const slide = baseSlide(presentation, DEEP);
    addImage(slide, "paul", { left: 0, top: 0, width: 735, height: H }, { alt: "Paulo caminhando entre cidades para anunciar Jesus" });
    addShape(slide, "rect", { left: 660, top: 0, width: 620, height: H }, DEEP);
    addTopLabel(slide, "QUEM ERA PAULO?", CORAL, 350);
    addText(slide, "Paulo levava a\nmensagem de Jesus", { left: 738, top: 150, width: 470, height: 180 }, { fontSize: 54 });
    addKeyword(slide, "ANUNCIAR", { left: 738, top: 382, width: 240, height: 72 }, CORAL);
    addKeyword(slide, "AJUDAR", { left: 996, top: 382, width: 190, height: 72 }, GREEN);
    addText(slide, "Atos 16:1-5", { left: 742, top: 536, width: 420, height: 62 }, { fontSize: 34, color: GOLD });
  }

  // 5 — Timóteo aprende desde pequeno.
  {
    const slide = baseSlide(presentation);
    addShape(slide, "roundRect", { left: 592, top: 150, width: 646, height: 404 }, "#003B73/42", { borderRadius: "rounded-3xl", shadow: "shadow-xl" });
    addImage(slide, "faith", { left: 600, top: 158, width: 630, height: 388 }, { alt: "Timóteo criança aprendendo a Palavra com sua mãe e avó", fit: "contain", geometry: "roundRect", borderRadius: "rounded-2xl" });
    addShape(slide, "rect", { left: 0, top: 0, width: 610, height: H }, "#0078D7/96");
    addTopLabel(slide, "QUEM ERA TIMÓTEO?", GREEN, 390);
    addText(slide, "Timóteo aprendeu a fé\ndesde pequeno", { left: 62, top: 144, width: 520, height: 176 }, { fontSize: 54 });
    addText(slide, "Criança também pode aprender, crer e servir!", { left: 64, top: 382, width: 500, height: 132 }, { fontSize: 38, fill: "#003B73/84", borderRadius: "rounded-2xl", insets: { top: 16, right: 18, bottom: 16, left: 18 } });
    addText(slide, "2 Timóteo 1:5", { left: 66, top: 568, width: 420, height: 62 }, { fontSize: 34, color: GOLD });
  }

  // 6 — Convite para caminhar junto.
  {
    const slide = baseSlide(presentation);
    addImage(slide, "cover", { left: 0, top: 0, width: W, height: H }, { alt: "Paulo e Timóteo caminhando na missão" });
    addShape(slide, "rect", { left: 0, top: 0, width: W, height: H }, "#003B73/34");
    addShape(slide, "roundRect", { left: 58, top: 70, width: 600, height: 530 }, "#003B73/90", { borderRadius: "rounded-3xl", shadow: "shadow-xl" });
    addTopLabel(slide, "ATOS 16:1-5", GOLD, 300);
    addText(slide, "Paulo convidou Timóteo\npara caminhar junto", { left: 92, top: 150, width: 520, height: 170 }, { fontSize: 50 });
    addKeyword(slide, "APRENDER", { left: 92, top: 370, width: 220, height: 70 }, CORAL);
    addKeyword(slide, "AJUDAR", { left: 332, top: 370, width: 210, height: 70 }, GREEN);
    addKeyword(slide, "SERVIR", { left: 212, top: 466, width: 210, height: 70 }, GOLD);
  }

  // 7 — Cuidado com pessoas e igreja.
  {
    const slide = baseSlide(presentation, DEEP);
    addImage(slide, "care", { left: 54, top: 108, width: 650, height: 520 }, { alt: "Timóteo demonstrando cuidado sincero", geometry: "roundRect", borderRadius: "rounded-3xl" });
    addTopLabel(slide, "FILIPENSES 2:19-22", GOLD, 400);
    addText(slide, "Juntos, eles cuidavam das pessoas", { left: 748, top: 126, width: 460, height: 160 }, { fontSize: 52 });
    addKeyword(slide, "CUIDAR", { left: 750, top: 338, width: 200, height: 78 }, CORAL);
    addKeyword(slide, "AJUDAR", { left: 976, top: 338, width: 200, height: 78 }, GREEN);
    addText(slide, "Como uma criança pode cuidar da igreja?", { left: 750, top: 470, width: 430, height: 120 }, { fontSize: 36, color: CREAM });
  }

  // 8 — Atitudes visíveis.
  {
    const slide = baseSlide(presentation);
    addImage(slide, "friendship", { left: 0, top: 0, width: W, height: H }, { alt: "Amigos compartilhando fé e encorajamento" });
    addShape(slide, "rect", { left: 0, top: 0, width: 650, height: H }, "#0078D7/96");
    addText(slide, "Amigos de fé mostram Jesus com atitudes", { left: 64, top: 52, width: 520, height: 150 }, { fontSize: 49 });
    addKeyword(slide, "CONVIDAR", { left: 64, top: 248, width: 240, height: 84 }, CORAL);
    addKeyword(slide, "ORAR", { left: 330, top: 248, width: 240, height: 84 }, GREEN);
    addKeyword(slide, "AJUDAR", { left: 64, top: 360, width: 240, height: 84 }, GOLD);
    addKeyword(slide, "FALAR COM AMOR", { left: 330, top: 360, width: 240, height: 84 }, "#8B72D9");
    addText(slide, "Qual atitude você vai praticar?", { left: 64, top: 514, width: 520, height: 96 }, { fontSize: 36, color: CREAM });
  }

  // 9 — Aplicação pessoal com trilha visual de três passos.
  {
    const slide = baseSlide(presentation, DEEP);
    addText(slide, "EU TAMBÉM POSSO SER\nAMIGO DE FÉ", { left: 64, top: 60, width: 690, height: 150 }, { fontSize: 58 });
    addImage(slide, "faith", { left: 800, top: 46, width: 410, height: 300 }, { alt: "Timóteo aprendendo a Bíblia desde criança", geometry: "roundRect", borderRadius: "rounded-3xl" });
    addShape(slide, "rect", { left: 120, top: 296, width: 960, height: 18 }, GOLD);
    const steps = [
      ["1", "OUVIR A BÍBLIA", CORAL, 92],
      ["2", "ORAR PELOS AMIGOS", GREEN, 436],
      ["3", "SERVIR COM ALEGRIA", "#8B72D9", 780],
    ];
    for (const [n, label, color, x] of steps) {
      const circle = addShape(slide, "ellipse", { left: x, top: 264, width: 82, height: 82 }, color, { shadow: "shadow-lg" });
      circle.text = n;
      circle.text.style = { fontSize: 40, bold: true, color: WHITE, typeface: FONT, alignment: "center", verticalAlignment: "middle" };
      addText(slide, label, { left: x - 28, top: 378, width: 270, height: 110 }, { fontSize: 34, alignment: "center", color: WHITE });
    }
    addText(slide, "A idade não impede uma fé verdadeira.", { left: 210, top: 582, width: 850, height: 62 }, { fontSize: 36, alignment: "center", color: GOLD });
  }

  // 10 — Atividade manual.
  {
    const slide = baseSlide(presentation);
    addImage(slide, "friendship", { left: 0, top: 0, width: W, height: H }, { alt: "Amigos trocando uma cartinha de encorajamento" });
    addShape(slide, "rect", { left: 0, top: 0, width: 650, height: H }, "#0078D7/96");
    addTopLabel(slide, "HORA DA ATIVIDADE", CORAL, 390);
    addText(slide, "Faça um presente\nque encoraja a fé", { left: 62, top: 142, width: 560, height: 168 }, { fontSize: 54 });
    addKeyword(slide, "PULSEIRA", { left: 64, top: 372, width: 220, height: 80 }, GOLD);
    addText(slide, "OU", { left: 288, top: 374, width: 72, height: 76 }, { fontSize: 34, alignment: "center" });
    addKeyword(slide, "CARTINHA", { left: 364, top: 372, width: 240, height: 80 }, GREEN);
    addText(slide, "“Jesus ama você!”  •  “Estou orando por você!”", { left: 64, top: 516, width: 540, height: 96 }, { fontSize: 32, color: CREAM, alignment: "center" });
  }

  // 11 — Revisão visual, com três cenas como pistas.
  {
    const slide = baseSlide(presentation, DEEP);
    addText(slide, "O QUE APRENDEMOS?", { left: 64, top: 42, width: 780, height: 92 }, { fontSize: 58 });
    const cards = [
      ["paul", "Quem ajudou Paulo?", 60, CORAL],
      ["care", "Como Timóteo cuidava?", 440, GREEN],
      ["friendship", "Como posso servir?", 820, "#8B72D9"],
    ];
    for (const [key, question, x, color] of cards) {
      addShape(slide, "roundRect", { left: x, top: 164, width: 340, height: 470 }, "#FFFFFF/12", { borderRadius: "rounded-3xl", shadow: "shadow-lg" });
      addImage(slide, key, { left: x + 20, top: 184, width: 300, height: 250 }, { alt: question, geometry: "roundRect", borderRadius: "rounded-2xl" });
      addText(slide, question, { left: x + 24, top: 464, width: 292, height: 120 }, { fontSize: 34, alignment: "center" });
      addShape(slide, "rect", { left: x + 70, top: 606, width: 200, height: 10 }, color);
    }
  }

  // 12 — Encerramento com a personagem aprovada.
  {
    const slide = baseSlide(presentation);
    addShape(slide, "rect", { left: 0, top: 0, width: W, height: H }, BLUE);
    addShape(slide, "rightArrow", { left: 0, top: 474, width: 900, height: 190 }, GOLD, { shadow: "shadow-md" });
    addText(slide, "SIRVA A JESUS\nCOM UM AMIGO", { left: 64, top: 82, width: 680, height: 180 }, { fontSize: 64 });
    addText(slide, "Desafio: ore com um amigo ou ajude alguém na igreja.", { left: 66, top: 300, width: 660, height: 110 }, { fontSize: 38, color: CREAM });
    addText(slide, "Vamos servir juntos?", { left: 82, top: 500, width: 580, height: 88 }, { fontSize: 46, color: NAVY, alignment: "center" });
    addShape(slide, "roundRect", { left: 792, top: 44, width: 426, height: 560 }, WHITE, { borderRadius: "rounded-3xl", shadow: "shadow-xl" });
    addImage(slide, "grandma", { left: 810, top: 60, width: 390, height: 528 }, { alt: "Vovó Doçura convidando as crianças a servir juntas", fit: "cover", geometry: "roundRect", borderRadius: "rounded-2xl" });
    addText(slide, "Fonte: @flavia.gregio / Mala de Ideias - Ed. Betel", { left: 64, top: 654, width: 1120, height: 46 }, { fontSize: 32, color: WHITE, alignment: "left" });
  }

  for (const [index, slide] of presentation.slides.items.entries()) {
    const stem = `slide-${String(index + 1).padStart(2, "0")}`;
    await writeBlob(path.join(OUTPUT_DIR, `${stem}.png`), await presentation.export({ slide, format: "png", scale: 1 }));
    const layout = await slide.export({ format: "layout" });
    await fs.writeFile(path.join(OUTPUT_DIR, `${stem}.layout.json`), await layout.text());
  }
  await writeBlob(path.join(OUTPUT_DIR, "montage.webp"), await presentation.export({ format: "webp", montage: true, scale: 1 }));
  const pptx = await PresentationFile.exportPptx(presentation);
  await pptx.save(OUTPUT_PPTX);
  await fs.rm(`${OUTPUT_PPTX}.inspect.ndjson`, { force: true });
  console.log(OUTPUT_PPTX);
}

build().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
