import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = process.env.PROJECT_ROOT || path.resolve(HERE, '../..');
const SLUG = '2026-10-05-para-jesus-nao-existe-impossivel';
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
const BIBLE_URL = 'https://www.biblegateway.com/passage/?search=Jo%C3%A3o+11&version=NVI-PT';

const { Presentation, PresentationFile, FileBlob } = await import(require.resolve('@oai/artifact-tool', { paths: [process.env.RUNTIME_NODE_MODULES] }));
const { finalizePresentation } = await import(pathToFileURL(path.join(SKILL, 'container_tools/artifact_tool_utils.mjs')).href);

await fs.mkdir(path.join(BUILD, 'draft'), { recursive: true });
await fs.mkdir(path.join(BUILD, 'output'), { recursive: true });
await fs.mkdir(path.join(BUILD, 'render'), { recursive: true });

const presentation = Presentation.create({ slideSize: { width: 1280, height: 720 } });
const bibleRefs = ["João 11:1–44", "João 11:1–5", "João 11:3–6,17", "João 11:20–27", "João 11:33–36", "João 11:38–42", "João 11:43–44", "João 11:25, trecho NVI", "Aplicação", "Marcos 4:35–41; João 6:1–13; Marcos 10:46–52; João 11:1–44", "João 11:1–44", "Aplicação", "Encerramento"];
const roteiro = await fs.readFile(path.join(HERE, 'roteiro.md'), 'utf8');
const spoken = roteiro.split('## Roteiro do professor')[1].split('## Fontes e assets')[0];
const teacherNotes = [...spoken.matchAll(/### \d+\. ([\s\S]*?)(?=\n### \d+\.|$)/g)].map(match => match[1].trim());
if (teacherNotes.length !== 13) throw new Error('O roteiro deve conter 13 blocos de notas.');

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

// História de Lázaro, com objetos de texto editáveis.
{
 const s=addSlide();
 await img(s,'01-capa',0,0,1280,720,'Jesus com Lázaro vivo e suas irmãs no jardim.','cover');
 rect(s,0,0,560,720,DARK);
 text(s,'Para Jesus\nnão existe\nimpossível',50,130,500,285,60);
 text(s,'Os milagres de Jesus',50,465,510,55,34);
 ref(s,'05/10/2026',50,574);ref(s,'João 11:1–44',50);
}
await split({key:'02-amigos',title:'Jesus tinha\namigos',body:'Lázaro, Marta\ne Maria.',reference:bibleRefs[1],alt:'Jesus conversa com Lázaro, Marta e Maria.'});
await split({key:'03-tristeza',title:'Uma família\ntriste',body:'Lázaro morreu.\nSuas irmãs choraram.',reference:bibleRefs[2],leftImage:true,alt:'Marta e Maria tristes, apoiando uma à outra.',titleSize:60});
await split({key:'04-marta',title:'Marta\nencontrou\nJesus',body:'Ela confiava nele.',reference:bibleRefs[3],alt:'Marta conversa com Jesus no caminho para Betânia.'});
await split({key:'05-chorou',title:'Jesus também\nchorou',body:'Ele amava\naquela família.',reference:bibleRefs[4],leftImage:true,alt:'Jesus e Maria chorando com serenidade.',titleSize:56});
await split({key:'06-pedra',title:'Jesus orou\nao Pai',body:'A pedra já tinha\nsido retirada.',reference:bibleRefs[5],alt:'Jesus ora ao Pai perto do túmulo aberto.',titleSize:60});
await split({key:'07-lazaro',title:'Lázaro voltou\nà vida!',body:'Jesus\ntem poder!',reference:bibleRefs[6],leftImage:true,alt:'Lázaro vivo recebe ajuda para retirar as faixas, com Jesus e suas irmãs.',titleSize:56});
{
 const s=addSlide();await img(s,'01-capa',0,0,1280,720,'Fundo da memorização: Jesus com Lázaro e suas irmãs.','cover');rect(s,0,0,670,720,DARK);
 text(s,'“Eu sou a\nressurreição\ne a vida.”',56,145,600,290,62);
 text(s,'João 11:25\nTrecho NVI',60,542,560,110,36);
}
{
 const s=addSlide();text(s,'Jesus se importa comigo',60,56,1160,90,58);
 await img(s,'assets/gerados/2026-07-27-cuidando-do-irmao-v2/05-criancas-cuidam.png',600,215,640,400,'Crianças demonstram cuidado umas com as outras.');
 text(s,'Posso orar\ne pedir ajuda.',60,256,510,215,54);
}
{
 const s=addSlide();text(s,'Nosso mural dos milagres',60,50,1160,80,58);
 await img(s,'assets/gerados/2026-09-14-jesus-manda-ate-na-tempestade/03-barco.png',35,155,285,300,'Barco: pista da tempestade acalmada.');
 await img(s,'assets/gerados/2026-09-21-pouco-nas-maos-de-jesus-vira-muito/02-cinco-paes.png',335,155,285,300,'Cinco pães e dois peixes: pista da multiplicação.');
 await img(s,'assets/gerados/2026-07-27-cuidando-do-irmao-v2/06-binoculo-cuidado.png',635,155,285,300,'Binóculo: pista visual para Bartimeu, a quem Jesus viu e ouviu.');
 await img(s,'06-pedra',935,155,285,300,'Pedra e túmulo: pista da história de Lázaro.');
 text(s,'Que história cada imagem lembra?',60,545,1160,60,44);
}
{
 const s=addSlide();await img(s,'01-capa',0,0,1280,720,'Fundo da revisão: família reunida com Jesus.','cover');rect(s,0,0,670,720,DARK);
 text(s,'Você lembra?',60,80,590,90,60);
 text(s,'Quem eram as irmãs\nde Lázaro?',60,230,580,115,40);
 text(s,'Jesus se importou\ncom a tristeza delas?',60,375,580,115,40);
 text(s,'Quem voltou à vida?',60,548,580,70,40);
}
{
 const s=addSlide();await img(s,'assets/personagens/vovo-docura.png',710,45,520,640,'Vovó Doçura convida as crianças a cuidar de alguém.');
 text(s,'Posso cuidar\nde alguém',60,125,630,235,62);
 text(s,'Nesta semana:\norar e oferecer\numa palavra gentil.',60,430,630,200,40);
}
{
 const s=addSlide();await img(s,'01-capa',0,0,1280,720,'Fundo do encerramento: alegria de Lázaro e suas irmãs com Jesus.','cover');rect(s,0,0,610,720,DARK);
 text(s,'Jesus tem poder\ne se importa\ncomigo!',50,135,560,280,56);
 text(s,'Vamos orar',60,550,530,75,44);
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
  explicitTotalSlideCount: 13,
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
await fs.writeFile(path.join(HERE, 'ultima-geracao.json'), JSON.stringify({ pptx: FINAL_NAME, slides: 13, build: path.relative(ROOT, BUILD), renderedFromFinal: true }, null, 2) + '\n');
console.log(JSON.stringify({ pptx: FINAL, build: BUILD, validation: result }, null, 2));
