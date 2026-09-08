import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = process.env.PROJECT_ROOT || path.resolve(HERE, '../..');
const SLUG = '2026-09-21-pouco-nas-maos-de-jesus-vira-muito';
const RUNTIME = process.env.CODEX_ARTIFACT_RUNTIME || path.join(os.homedir(), '.cache/codex-runtimes/codex-primary-runtime');
process.env.RUNTIME_NODE_MODULES ||= path.join(RUNTIME, 'dependencies/node/node_modules');
const PYTHON = process.env.RUNTIME_PYTHON || path.join(RUNTIME, 'dependencies/python/bin/python3');
const SKILL = process.env.PRESENTATIONS_SKILL_DIR || path.join(os.homedir(), '.codex/plugins/cache/openai-primary-runtime/presentations/26.905.11957/skills/presentations');
const BUILD = process.env.OUTPUT_DIR || path.join(ROOT, 'tmp', SLUG, `build-${Date.now()}`);
const FINAL_NAME = `culto-kids-${SLUG}.pptx`;
const FINAL = process.env.OUTPUT_PPTX || path.join(HERE, FINAL_NAME);
const FONT = 'Arial Rounded MT Bold';
const BLUE = '#0078D7';
const DARK = '#003B73';
const ASSETS = path.join(ROOT, 'assets/gerados', SLUG);
const BIBLE_URL = 'https://www.biblegateway.com/passage/?search=Jo%C3%A3o+6&version=NVI-PT%3BNVT%3BNTLH';

const { Presentation, PresentationFile, FileBlob } = await import(require.resolve('@oai/artifact-tool', { paths: [process.env.RUNTIME_NODE_MODULES] }));
const { finalizePresentation } = await import(pathToFileURL(path.join(SKILL, 'container_tools/artifact_tool_utils.mjs')).href);

await fs.mkdir(path.join(BUILD, 'draft'), { recursive: true });
await fs.mkdir(path.join(BUILD, 'output'), { recursive: true });
await fs.mkdir(path.join(BUILD, 'render'), { recursive: true });

const presentation = Presentation.create({ slideSize: { width: 1280, height: 720 } });
const bibleRefs = ['João 6:1–13', 'João 6:9', 'João 6:1–7', 'João 6:8–9', 'João 6:10–11', 'João 6:11–12', 'João 6:12–13', 'Adaptado de João 6:9', 'Aplicação', 'Aplicação', 'João 6:9–13', 'Aplicação'];
const roteiro = await fs.readFile(path.join(HERE, 'roteiro.md'), 'utf8');
const spoken = roteiro.split('## Roteiro do professor')[1].split('## Fontes e assets')[0];
const teacherNotes = [...spoken.matchAll(/### \d+\. ([\s\S]*?)(?=\n### \d+\.|$)/g)].map(match => match[1].trim());
if (teacherNotes.length !== 12) throw new Error('O roteiro deve conter 12 blocos de notas.');

const imageManifest = [];
function addSlide() {
  const slide = presentation.slides.add();
  slide.background.fill = BLUE;
  return slide;
}
function rect(slide, x, y, w, h, fill) {
  return slide.shapes.add({ geometry: 'rect', position: { left: x, top: y, width: w, height: h }, fill, line: { fill: 'none', width: 0 } });
}
function text(slide, value, x, y, w, h, size = 48) {
  if (size < 32) throw new Error('Fonte abaixo de 24 pt.');
  const box = slide.shapes.add({ geometry: 'textbox', position: { left: x, top: y, width: w, height: h }, fill: 'none', line: { fill: 'none', width: 0 } });
  box.text = value;
  box.text.style = { typeface: FONT, fontSize: size, bold: true, color: '#FFFFFF', alignment: 'left', verticalAlignment: 'top', autoFit: 'none', wrap: 'none', insets: { left: 0, right: 0, top: 0, bottom: 0 } };
  return box;
}
async function img(slide, key, x, y, w, h, alt, fit = 'contain') {
  const file = key.startsWith('assets/') ? path.join(ROOT, key) : path.join(ASSETS, `${key}.png`);
  const bytes = await fs.readFile(file);
  slide.images.add({ blob: bytes, contentType: 'image/png', alt, fit, position: { left: x, top: y, width: w, height: h } });
  imageManifest.push({ slide: presentation.slides.items.length, file: path.relative(ROOT, file), alt });
}
function ref(slide, value, x = 60, y = 638, w = 520) { text(slide, value, x, y, w, 44, 32); }
async function split({ key, title, body, reference, leftImage = false, alt, titleSize = 64 }) {
  const slide = addSlide();
  const imageX = leftImage ? 40 : 600;
  const textX = leftImage ? 728 : 60;
  const textW = leftImage ? 510 : 510;
  await img(slide, key, imageX, 40, 640, 640, alt);
  text(slide, title, textX, 125, textW, 255, titleSize);
  if (body) text(slide, body, textX, 426, textW, 142, 38);
  if (reference) ref(slide, reference, textX, 622, textW);
  return slide;
}

// Capa com faixa de contraste e texto editável.
{
  const s = addSlide();
  await img(s, '01-capa-v3', 0, 0, 1280, 720, 'Jesus ao lado de um menino com alimento, diante de uma multidão no campo.', 'cover');
  rect(s, 0, 0, 600, 720, DARK);
  text(s, 'Pouco nas mãos\nde Jesus\nvira muito', 56, 140, 528, 280, 60);
  text(s, 'Os milagres de Jesus', 60, 480, 520, 60, 36);
  ref(s, '21/09/2026', 60, 574);
  ref(s, 'João 6:1–13');
}
await split({ key: '02-cinco-paes', title: 'Cinco pães\ne dois peixes', body: 'Daria para\numa multidão?', reference: bibleRefs[1], alt: 'Exatamente cinco pães separados e dois peixes, sobre um pano claro.', titleSize: 58 });
await split({ key: '03-multidao', title: 'Como alimentar\ntanta gente?', body: 'Jesus viu\na multidão.', reference: bibleRefs[2], leftImage: true, alt: 'Jesus e os discípulos observam muitas pessoas sentadas no campo.', titleSize: 54 });
await split({ key: '04-menino', title: 'Um menino\ntinha alimento', body: 'André contou\na Jesus.', reference: bibleRefs[3], alt: 'Menino com uma pequena cesta de alimento ao lado de André.', titleSize: 58 });
await split({ key: '05-agradeceu', title: 'Jesus\nagradeceu', body: 'E distribuiu\no alimento.', reference: bibleRefs[4], leftImage: true, alt: 'Jesus dá graças pelo pão, com discípulos atentos ao seu lado.' });
await split({ key: '06-todos-comeram', title: 'Todos\ncomeram!', body: 'Jesus\ntem poder!', reference: bibleRefs[5], alt: 'Jesus distribui pão enquanto famílias comem juntas no campo.' });
await split({ key: '07-doze-cestos', title: 'Doze cestos\ncheios', body: 'Ainda sobrou\nalimento!', reference: bibleRefs[6], leftImage: true, alt: 'Doze cestos com pedaços de pão, organizados em três fileiras de quatro.', titleSize: 60 });
// Memorização: adaptação identificada junto ao texto.
{
  const s = addSlide();
  await img(s, '01-capa-v3', 0, 0, 1280, 720, 'Fundo da história: Jesus e o menino com alimento.', 'cover');
  rect(s, 0, 0, 654, 720, DARK);
  text(s, 'Um menino\ntinha cinco pães\ne dois\npeixinhos.', 60, 112, 580, 352, 56);
  text(s, 'Adaptado de\nJoão 6:9', 60, 550, 580, 102, 36);
}
// Aplicação concreta com ilustração existente.
{
  const s = addSlide();
  text(s, 'Eu também posso ajudar', 60, 56, 1160, 90, 60);
  await img(s, 'assets/gerados/2026-07-27-cuidando-do-irmao-v2/05-criancas-cuidam.png', 600, 215, 640, 400, 'Crianças demonstram cuidado e ajudam umas às outras.');
  text(s, 'O que eu tenho\npara fazer\no bem?', 60, 248, 510, 245, 54);
  text(s, 'Eu entrego a Jesus o que tenho!', 60, 630, 1160, 48, 36);
}
await split({ key: '08-minha-cestinha-v2', title: 'Minha\ncestinha', body: 'Desenhe ou escreva:\ncomo posso ajudar?', alt: 'Crianças desenhando em folhas com uma cestinha, acompanhadas pela professora.' });
// Revisão com o fundo da capa.
{
  const s = addSlide();
  await img(s, '01-capa-v3', 0, 0, 1280, 720, 'Fundo da revisão: Jesus ao lado do menino.', 'cover');
  rect(s, 0, 0, 654, 720, DARK);
  text(s, 'Você lembra?', 60, 90, 570, 90, 62);
  text(s, 'Quantos pães e peixes?', 60, 255, 570, 70, 40);
  text(s, 'Quem alimentou\na multidão?', 60, 360, 570, 118, 40);
  text(s, 'Quantos cestos sobraram?', 60, 520, 570, 70, 38);
  ref(s, 'João 6:9–13');
}
// Desafio e oração nas notas, com a personagem aprovada.
{
  const s = addSlide();
  await img(s, 'assets/personagens/vovo-docura.png', 710, 45, 520, 640, 'Vovó Doçura sorrindo de forma acolhedora.');
  text(s, 'Jesus pode usar\no que\neu tenho!', 60, 110, 630, 296, 64);
  text(s, 'Nesta semana:\najudar alguém.', 60, 463, 630, 140, 40);
}

for (const [i, slide] of presentation.slides.items.entries()) {
  const assets = imageManifest.filter(item => item.slide === i + 1).map(item => `- Imagem: ${item.file}`).join('\n');
  slide.speakerNotes.textFrame.setText(`${teacherNotes[i]}\n\n[Sources]\n- Roteiro oficial: apresentacoes/${SLUG}/roteiro.md\n- Base: ${bibleRefs[i]}.\n- Conferência: ${BIBLE_URL}\n${assets}`);
}

const candidatePath = path.join(BUILD, 'draft', FINAL_NAME);
const checkedPath = path.join(BUILD, 'output', FINAL_NAME);
await (await PresentationFile.exportPptx(presentation)).save(candidatePath);
const result = await finalizePresentation({
  workspaceDir: BUILD,
  candidatePath,
  finalPath: checkedPath,
  pythonExecutable: PYTHON,
  integrityValidatorPath: path.join(SKILL, 'container_tools/inspect_presentation_package_integrity.py'),
  layoutValidatorPath: path.join(SKILL, 'container_tools/inspect_presentation_layout_geometry.py'),
  layoutArgs: ['--expected-slide-size-emu', '12192000,6858000', '--validate-bullet-geometry', '--validate-heading-fit'],
  explicitTotalSlideCount: 12,
  requiredNativeTableOwnerSlides: [],
  requiredNativeChartOwnerSlides: [],
  fontPolicy: { basis: 'design', families: [FONT] },
  verifyArtifactToolImport: true,
  receiptPath: path.join(BUILD, 'validation.json'),
});

// Renderizar a versão final reimportada, não apenas o objeto em memória.
const checked = await PresentationFile.importPptx(await FileBlob.load(checkedPath));
for (const [i, slide] of checked.slides.items.entries()) {
  const stem = `slide-${String(i + 1).padStart(2, '0')}`;
  const png = await checked.export({ slide, format: 'png', scale: 1 });
  await fs.writeFile(path.join(BUILD, 'render', `${stem}.png`), new Uint8Array(await png.arrayBuffer()));
  const layout = await slide.export({ format: 'layout' });
  await fs.writeFile(path.join(BUILD, 'render', `${stem}.layout.json`), await layout.text());
  console.log(`Renderizado: ${stem}`);
}
await fs.writeFile(path.join(BUILD, 'assets.json'), JSON.stringify(imageManifest, null, 2));
await fs.copyFile(checkedPath, FINAL);
await fs.writeFile(path.join(HERE, 'ultima-geracao.json'), JSON.stringify({ pptx: FINAL_NAME, slides: 12, build: path.relative(ROOT, BUILD), renderedFromFinal: true }, null, 2) + '\n');
console.log(JSON.stringify({ pptx: FINAL, build: BUILD, validation: result }, null, 2));
