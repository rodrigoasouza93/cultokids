import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = process.env.PROJECT_ROOT || path.resolve(HERE, '../..');
const SLUG = '2026-09-14-jesus-manda-ate-na-tempestade';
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
const BIBLE_URL = 'https://www.bible.com/pt/bible/129/MRK.4.35-41.NVI';

const { Presentation, PresentationFile, FileBlob } = await import(require.resolve('@oai/artifact-tool', { paths: [process.env.RUNTIME_NODE_MODULES] }));
const { finalizePresentation } = await import(pathToFileURL(path.join(SKILL, 'container_tools/artifact_tool_utils.mjs')).href);

await fs.mkdir(path.join(BUILD, 'draft'), { recursive: true });
await fs.mkdir(path.join(BUILD, 'output'), { recursive: true });
await fs.mkdir(path.join(BUILD, 'render'), { recursive: true });

const presentation = Presentation.create({ slideSize: { width: 1280, height: 720 } });
const bibleRefs = ['Marcos 4:35–41', 'Aplicação', 'Marcos 4:35–36', 'Marcos 4:37–38', 'Marcos 4:38', 'Marcos 4:39', 'Marcos 4:40–41', 'Adaptado de Marcos 4:41', 'Marcos 4:35–41', 'Aplicação', 'Marcos 4:35–41', 'Aplicação'];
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

// 1. Capa: imagem em tela inteira, faixa de leitura, texto editável.
{
  const s = addSlide();
  await img(s, '01-capa', 0, 0, 1280, 720, 'Jesus no barco com os discípulos, ao lado de ondas se acalmando.', 'cover');
  rect(s, 0, 0, 600, 720, DARK);
  text(s, 'Jesus manda\naté na\ntempestade', 56, 142, 528, 280, 68);
  text(s, 'Os milagres de Jesus', 60, 484, 520, 60, 36);
  ref(s, '14/09/2026', 60, 574);
  ref(s, 'Marcos 4:35–41');
}

// 2–7. História em cenas grandes, alternando a posição da imagem.
await split({ key: '02-chuva', title: 'Quando o\nmedo chega', body: 'Podemos conversar\ne pedir ajuda.', alt: 'Criança abrigada dentro de casa, acolhida por uma adulta enquanto chove.' });
await split({ key: '03-barco', title: 'Jesus entrou\nno barco', body: 'Os discípulos\nforam com ele.', reference: bibleRefs[2], leftImage: true, alt: 'Jesus e discípulos entrando em um barco junto à margem.' });
await split({ key: '04-tempestade', title: 'O vento\nficou forte', body: 'As ondas cresceram.\nJesus dormia.', reference: bibleRefs[3], alt: 'Discípulos preocupados no barco durante a tempestade; Jesus dorme sobre uma almofada.' });
await split({ key: '05-chamaram', title: 'Eles\nchamaram\nJesus', body: 'Os discípulos\npediram ajuda.', reference: bibleRefs[4], leftImage: true, alt: 'Um discípulo toca o ombro de Jesus para acordá-lo.' });
await split({ key: '06-jesus-falou', title: 'Jesus falou.\nTudo se\nacalmou!', body: 'O vento parou.\nO mar ficou calmo.', reference: bibleRefs[5], alt: 'Jesus estende a mão sobre o lago enquanto as ondas se acalmam.' });
await split({ key: '07-calmaria', title: 'Jesus\ntem poder!', body: 'Os discípulos\nficaram admirados.', reference: bibleRefs[6], leftImage: true, alt: 'Jesus e os discípulos no barco sobre águas calmas.' });

// 8. Frase adaptada identificada, sem aspas de citação literal.
{
  const s = addSlide();
  await img(s, '01-capa', 0, 0, 1280, 720, 'Fundo da história: Jesus e os discípulos no barco.', 'cover');
  rect(s, 0, 0, 654, 720, DARK);
  text(s, 'Até o vento\ne o mar\nobedecem\na Jesus!', 60, 118, 580, 352, 66);
  text(s, 'Adaptado de\nMarcos 4:41', 60, 550, 580, 102, 36);
}

// 9. Atividade, com instruções completas nas notas do professor.
{
  const s = addSlide();
  await img(s, '08-brincadeira', 600, 40, 640, 640, 'Crianças sentadas fazendo sons suaves com os dedos e observando o sinal da professora.');
  text(s, 'Tempestade\ne calmaria', 60, 76, 510, 170, 60);
  text(s, 'TEMPESTADE\nSom baixinho', 60, 302, 510, 110, 38);
  text(s, 'JESUS ESTÁ NO BARCO!\nTodo mundo para.', 60, 474, 510, 112, 32);
}

// 10. Aplicação: a imagem inteira conserva todas as crianças e a adulta.
{
  const s = addSlide();
  text(s, 'Quando eu sentir medo', 60, 56, 1160, 90, 60);
  await img(s, 'assets/gerados/2026-08-24-jesus-cuida-de-mim/06-criancas-oram.png', 560, 228, 680, 382, 'Crianças e uma adulta orando juntas.');
  text(s, 'Posso orar.', 60, 260, 480, 85, 52);
  text(s, 'Posso pedir\najuda.', 60, 380, 480, 142, 52);
  text(s, 'Um adulto de confiança pode me ajudar.', 60, 630, 1160, 48, 32);
}

// 11. Revisão com o fundo da capa para recuperar a história.
{
  const s = addSlide();
  await img(s, '01-capa', 0, 0, 1280, 720, 'Fundo da revisão: Jesus no barco com os discípulos.', 'cover');
  rect(s, 0, 0, 654, 720, DARK);
  text(s, 'Você lembra?', 60, 90, 570, 90, 62);
  text(s, 'Quem estava no barco?', 60, 267, 570, 70, 40);
  text(s, 'Quem acalmou o mar?', 60, 375, 570, 70, 40);
  text(s, 'O que fazer com medo?', 60, 483, 570, 70, 40);
  ref(s, 'Marcos 4:35–41');
}

// 12. Encerramento com a personagem aprovada.
{
  const s = addSlide();
  await img(s, 'assets/personagens/vovo-docura.png', 710, 45, 520, 640, 'Vovó Doçura sorrindo de forma acolhedora.');
  text(s, 'Com Jesus,\neu posso\nconfiar!', 60, 110, 630, 296, 70);
  text(s, 'Nesta semana:\norar e pedir ajuda.', 60, 463, 630, 140, 40);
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
