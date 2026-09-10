import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = process.env.PROJECT_ROOT || path.resolve(HERE, '../..');
const SLUG = '2026-09-28-jesus-ve-quem-ninguem-ve';
const RUNTIME = process.env.CODEX_ARTIFACT_RUNTIME || path.join(os.homedir(), '.cache/codex-runtimes/codex-primary-runtime');
process.env.RUNTIME_NODE_MODULES ||= path.join(RUNTIME, 'dependencies/node/node_modules');
const PYTHON = process.env.RUNTIME_PYTHON || path.join(RUNTIME, 'dependencies/python/bin/python3');
const SKILL = process.env.PRESENTATIONS_SKILL_DIR || path.join(os.homedir(), '.codex/plugins/cache/openai-primary-runtime/presentations/26.909.12148/skills/presentations');
const BUILD = process.env.OUTPUT_DIR || path.join(ROOT, 'tmp', SLUG, `build-${Date.now()}`);
const FINAL_NAME = `culto-kids-${SLUG}.pptx`;
const FINAL = process.env.OUTPUT_PPTX || path.join(HERE, FINAL_NAME);
const FONT = 'Arial Rounded MT Bold';
const BLUE = '#0078D7';
const DARK = '#003B73';
const ASSETS = path.join(ROOT, 'assets/gerados', SLUG);
const BIBLE_URL = 'https://www.biblegateway.com/passage/?search=Marcos+10&version=NVI-PT';

const { Presentation, PresentationFile, FileBlob } = await import(require.resolve('@oai/artifact-tool', { paths: [process.env.RUNTIME_NODE_MODULES] }));
const { finalizePresentation } = await import(pathToFileURL(path.join(SKILL, 'container_tools/artifact_tool_utils.mjs')).href);

await fs.mkdir(path.join(BUILD, 'draft'), { recursive: true });
await fs.mkdir(path.join(BUILD, 'output'), { recursive: true });
await fs.mkdir(path.join(BUILD, 'render'), { recursive: true });

const presentation = Presentation.create({ slideSize: { width: 1280, height: 720 } });
const bibleRefs = [
  'Marcos 10:46–52', 'Marcos 10:46', 'Marcos 10:47', 'Marcos 10:47',
  'Marcos 10:48', 'Marcos 10:49', 'Marcos 10:49–50', 'Marcos 10:51–52',
  'Marcos 10:47, trecho NVI', 'Aplicação', 'Marcos 10:46–52', 'Aplicação'
];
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
async function split({ key, title, body, reference, leftImage = false, alt, titleSize = 58 }) {
  const slide = addSlide();
  const imageX = leftImage ? 40 : 600;
  const textX = leftImage ? 728 : 60;
  const textW = leftImage ? 510 : 510;
  await img(slide, key, imageX, 40, 640, 640, alt);
  text(slide, title, textX, 115, textW, 235, titleSize);
  if (body) text(slide, body, textX, 400, textW, 150, 38);
  if (reference) ref(slide, reference, textX, 622, textW);
  return slide;
}

{
  const s = addSlide();
  await img(s, '01-capa', 0, 0, 1280, 720, 'Bartimeu à beira do caminho enquanto Jesus passa.', 'cover');
  rect(s, 0, 0, 575, 720, DARK);
  text(s, 'Jesus vê\nquem ninguém\nvê', 50, 125, 510, 270, 60);
  text(s, 'Os milagres de Jesus', 50, 455, 510, 55, 34);
  ref(s, '28/09/2026', 50, 565);
  ref(s, 'Marcos 10:46–52', 50, 620);
}
await split({ key: '02-bartimeu-ouve', title: 'Bartimeu estava\nà beira do caminho', body: 'Ele precisava\nde ajuda.', reference: bibleRefs[1], alt: 'Bartimeu sentado com dignidade à beira do caminho.' });
await split({ key: '03-multidao', title: 'Jesus estava\npassando', body: 'Bartimeu ouviu\na multidão.', reference: bibleRefs[2], leftImage: true, alt: 'Multidão passando pela estrada de Jericó.' });
await split({ key: '02-bartimeu-ouve', title: 'Bartimeu clamou\npor Jesus', body: '“Jesus, Filho\nde Davi!”', reference: bibleRefs[3], alt: 'Bartimeu chama por Jesus com esperança.' });
await split({ key: '03-multidao', title: 'Não fique\nquieto!', body: 'Bartimeu clamou\nainda mais.', reference: bibleRefs[4], leftImage: true, alt: 'Bartimeu continua chamando enquanto a multidão passa.' });
await split({ key: '04-jesus-para', title: 'Jesus\nparou', body: 'Jesus ouviu\nBartimeu.', reference: bibleRefs[5], alt: 'Jesus para e se volta para Bartimeu.' });
await split({ key: '05-jesus-chama', title: 'Jesus chamou\nBartimeu', body: '“Venha!\nJesus chama você.”', reference: bibleRefs[6], leftImage: true, alt: 'Jesus conversa com Bartimeu com atenção.' });
await split({ key: '06-bartimeu-ve', title: 'Jesus curou\nBartimeu', body: 'Ele começou\na enxergar!', reference: bibleRefs[7], alt: 'Bartimeu segue Jesus com alegria.' });
{
  const s = addSlide();
  await img(s, '01-capa', 0, 0, 1280, 720, 'Fundo da memorização com Bartimeu e a estrada.', 'cover');
  rect(s, 0, 0, 760, 720, DARK);
  text(s, '“Jesus, Filho\nde Davi, tem\nmisericórdia\nde mim!”', 50, 120, 680, 300, 50);
  text(s, 'Marcos 10:47 • NVI', 55, 535, 650, 70, 36);
}
{
  const s = addSlide();
  await img(s, '07-eu-vejo-voce', 600, 150, 640, 500, 'Crianças praticam inclusão e amizade.');
  text(s, 'Eu vejo\nvocê', 60, 160, 500, 180, 64);
  text(s, 'Você é importante.', 60, 390, 500, 80, 42);
}
{
  const s = addSlide();
  await img(s, '01-capa', 0, 0, 1280, 720, 'Fundo da revisão com Bartimeu e a estrada.', 'cover');
  rect(s, 0, 0, 700, 720, DARK);
  text(s, 'Você lembra?', 60, 70, 610, 90, 60);
  text(s, 'Quem era Bartimeu?', 60, 210, 610, 70, 40);
  text(s, 'O que ele gritou?', 60, 320, 610, 70, 40);
  text(s, 'Jesus parou?', 60, 430, 610, 70, 40);
  text(s, 'O que aconteceu?', 60, 540, 610, 70, 40);
}
{
  const s = addSlide();
  await img(s, 'assets/personagens/vovo-docura.png', 720, 45, 500, 640, 'Vovó Doçura convida as crianças a perceberem e acolherem alguém.');
  text(s, 'Jesus me vê\ne me ouve!', 60, 130, 610, 180, 60);
  text(s, 'Nesta semana:\nveja alguém\ne demonstre amizade.', 60, 390, 610, 190, 42);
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
