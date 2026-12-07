import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const slug = path.basename(here);
const runtime = path.join(os.homedir(), '.cache/codex-runtimes/codex-primary-runtime');
const runtimeModules = process.env.RUNTIME_NODE_MODULES || path.join(runtime, 'dependencies/node/node_modules');
process.env.RUNTIME_NODE_MODULES = runtimeModules;
const python = process.env.RUNTIME_PYTHON || path.join(runtime, 'dependencies/python/bin/python3');
const skill = process.env.PRESENTATIONS_SKILL_DIR || path.join(
  os.homedir(), '.codex/plugins/cache/openai-primary-runtime/presentations/26.1119.11507/skills/presentations'
);
const validators = path.join(skill, 'container_tools');
const require = createRequire(import.meta.url);
const { Presentation, PresentationFile, FileBlob } = await import(
  require.resolve('@oai/artifact-tool', { paths: [here, runtimeModules] })
);
const { finalizePresentation } = await import(pathToFileURL(path.join(validators, 'artifact_tool_utils.mjs')).href);

const blue = '#0078D7';
const navy = '#073766';
const gold = '#FFD166';
const cream = '#FFF2CF';
const font = 'Arial Rounded MT Bold';
const noLine = { fill: 'none', width: 0 };

const assets = {
  first: ['gerados/a-arvore-generosa/cena-1.png', 'Menino colhendo maçãs na macieira.'],
  video: ['gerados/a-arvore-generosa/menino-chega.png', 'Menino correndo pelo caminho em direção à árvore.'],
  rest: ['gerados/a-arvore-generosa/cena-5.png', 'Homem idoso sentado no toco ao pôr do sol.'],
  shade: ['gerados/a-arvore-generosa/sombra.png', 'Menino descansando junto às raízes da árvore.'],
  children: [`gerados/${slug}/jesus-acolhe-as-criancas.png`, 'Ilustração de Jesus recebendo as crianças.'],
  invitation: ['gerados/2026-07-27-cuidando-do-irmao-v2/05-criancas-cuidam.png', 'Crianças sentadas juntas nos degraus.'],
  company: ['gerados/a-arvore-generosa/idoso-descansa-detalhe.png', 'Homem idoso sorrindo enquanto descansa junto ao que restou da macieira.'],
  prayer: ['gerados/2026-08-24-jesus-cuida-de-mim/06-criancas-oram.png', 'Crianças reunidas em oração com uma professora.']
};

const bible = 'https://www.biblegateway.com/passage/?search=Mateus+11%3A28-30&version=NVI-PT';
const mark = 'https://www.biblegateway.com/passage/?search=Marcos+10%3A13-16&version=NVI-PT';
const videoSource = 'videos/a-arvore-generosa/README.md';

const presentation = Presentation.create({ slideSize: { width: 1280, height: 720 } });
const sources = [];

function newSlide(reference = videoSource) {
  const slide = presentation.slides.add();
  slide.background.fill = blue;
  sources.push([reference]);
  return slide;
}

function shape(slide, geometry, fill, x, y, width, height) {
  return slide.shapes.add({
    geometry, fill, line: noLine, position: { left: x, top: y, width, height }
  });
}

function rect(slide, fill, x, y, width, height) {
  return shape(slide, 'rect', fill, x, y, width, height);
}

function label(slide, value, x, y, width, height, fontSize) {
  if (fontSize < 32) throw new Error('O tamanho de fonte deve ser de pelo menos 24 pt.');
  const box = shape(slide, 'textbox', 'none', x, y, width, height);
  box.text = value;
  box.text.style = {
    typeface: font, fontSize, bold: true, color: '#FFFFFF',
    alignment: 'left', verticalAlignment: 'middle', autoFit: 'none', wrap: 'none',
    insets: { left: 0, right: 0, top: 0, bottom: 0 }
  };
}

async function picture(slide, key, x, y, width, height) {
  const [asset, alt] = assets[key];
  slide.images.add({
    blob: await fs.readFile(path.join(root, 'assets', asset)),
    contentType: 'image/png', alt, fit: 'cover',
    position: { left: x, top: y, width, height }
  });
  sources.at(-1).push(`assets/${asset}`);
}

function accent(slide, x, y) {
  rect(slide, gold, x, y, 72, 8);
}

function backdrop(slide) {
  rect(slide, navy, 30, 30, 1220, 660);
}

{
  const s = newSlide();
  await picture(s, 'first', 400, 0, 880, 720);
  rect(s, navy, 0, 0, 526, 720);
  rect(s, gold, 526, 0, 8, 720);
  accent(s, 62, 171);
  label(s, 'A Árvore\nGenerosa', 62, 209, 454, 219, 87);
  label(s, 'O cuidado de Jesus', 65, 475, 425, 55, 38);
}
{
  const s = newSlide();
  backdrop(s);
  await picture(s, 'video', 550, 55, 675, 610);
  shape(s, 'ellipse', gold, 71, 143, 66, 66);
  const play = shape(s, 'triangle', navy, 91, 162, 27, 28);
  play.rotation = 90;
  label(s, 'Hora do vídeo', 71, 227, 472, 80, 60);
  label(s, 'O que o menino procura\nquando volta pela\núltima vez?', 72, 333, 470, 153, 39);
}
{
  const s = newSlide();
  await picture(s, 'rest', 0, 0, 1280, 526);
  rect(s, navy, 0, 526, 1280, 194);
  accent(s, 60, 551);
  label(s, 'O que ele encontrou?', 58, 576, 760, 71, 58);
  label(s, 'Um lugar para descansar.', 60, 651, 690, 46, 37);
}
{
  const s = newSlide(bible);
  backdrop(s);
  accent(s, 72, 89);
  label(s, 'O convite de Jesus', 71, 112, 1000, 83, 63);
  label(s, '“Venham a mim,\ntodos os que estão cansados\ne sobrecarregados,\ne eu lhes darei descanso.”', 72, 235, 770, 284, 49);
  label(s, 'Mateus 11:28 (NVI)', 74, 572, 520, 49, 36);
  // O livro usa peças nativas para continuar editável.
  shape(s, 'ellipse', '#09518A', 872, 235, 301, 301);
  shape(s, 'roundRect', gold, 868, 301, 306, 166);
  shape(s, 'roundRect', cream, 878, 288, 139, 164);
  shape(s, 'roundRect', cream, 1024, 288, 139, 164);
  rect(s, '#D79548', 1017, 307, 7, 147);
  for (const y of [328, 356, 384]) {
    rect(s, '#C38C5B', 899, y, 95, 5);
    rect(s, '#C38C5B', 1046, y, 95, 5);
  }
}
{
  const s = newSlide(bible);
  backdrop(s);
  await picture(s, 'shade', 55, 113, 640, 494);
  accent(s, 731, 192);
  label(s, 'Jesus me\nacolhe', 729, 229, 474, 166, 74);
  label(s, 'Posso falar com ele\nem oração.', 733, 430, 463, 110, 39);
}
{
  const s = newSlide(mark);
  backdrop(s);
  await picture(s, 'children', 570, 112, 655, 496);
  accent(s, 69, 192);
  label(s, 'Jesus recebe\nas crianças', 69, 228, 495, 160, 65);
  label(s, 'Marcos 10:13–16', 72, 432, 450, 48, 36);
}
{
  const s = newSlide(mark);
  await picture(s, 'invitation', 0, 0, 1280, 720);
  rect(s, navy, 46, 169, 513, 380);
  accent(s, 76, 233);
  label(s, 'Quer sentar\ncomigo?', 74, 274, 470, 190, 74);
}
{
  const s = newSlide(mark);
  backdrop(s);
  await picture(s, 'company', 55, 95, 627, 530);
  accent(s, 721, 162);
  label(s, 'Meu desafio\nda semana', 721, 195, 482, 159, 63);
  label(s, 'Vou separar um\ntempo para alguém.', 724, 400, 472, 117, 41);
}
{
  const s = newSlide(bible);
  await picture(s, 'prayer', 0, 0, 1280, 720);
  rect(s, navy, 40, 142, 511, 402);
  accent(s, 72, 229);
  label(s, 'Vamos orar?', 70, 268, 474, 87, 67);
  label(s, 'Jesus, obrigado\npor nos acolher.', 73, 381, 461, 105, 40);
}

const roteiro = await fs.readFile(path.join(here, 'roteiro.md'), 'utf8');
const talk = roteiro.split('## Roteiro do professor')[1].split('## Fontes e assets')[0];
const notes = [...talk.matchAll(/^### (\d+)\. /gm)];
if (notes.length !== presentation.slides.items.length) {
  throw new Error('O roteiro deve ter um bloco de condução por slide.');
}
for (const [index, slide] of presentation.slides.items.entries()) {
  if (Number(notes[index][1]) !== index + 1) throw new Error('A numeração do roteiro está fora de ordem.');
  const end = notes[index + 1]?.index ?? talk.length;
  const body = talk.slice(notes[index].index + notes[index][0].length, end).trim().replaceAll('**', '');
  const refs = sources[index].map(source => `- ${source}`).join('\n');
  const cue = index === 1
    ? '\n\nArquivo para a equipe de mídia: output/a-arvore-generosa/A-Arvore-Generosa-Culto-Kids-pt-BR-24-Planos-Com-Legendas.mp4'
    : '';
  slide.speakerNotes.textFrame.setText(`${body}${cue}\n\nFontes\n${refs}`);
}

const output = path.join(here, `culto-kids-${slug}.pptx`);
const work = path.join(root, 'tmp', slug);
await fs.mkdir(work, { recursive: true });
const build = await fs.mkdtemp(path.join(work, 'build-'));
const candidate = path.join(build, 'rascunho.pptx');
const finalPath = path.join(build, 'validado', path.basename(output));
await fs.mkdir(path.dirname(finalPath), { recursive: true });
await (await PresentationFile.exportPptx(presentation)).save(candidate);
await finalizePresentation({
  workspaceDir: build,
  candidatePath: candidate,
  finalPath,
  pythonExecutable: python,
  integrityValidatorPath: path.join(validators, 'inspect_presentation_package_integrity.py'),
  layoutValidatorPath: path.join(validators, 'inspect_presentation_layout_geometry.py'),
  layoutArgs: ['--expected-slide-size-emu', '12192000,6858000', '--validate-heading-fit'],
  explicitTotalSlideCount: notes.length,
  fontPolicy: { basis: 'design', families: [font] },
  verifyArtifactToolImport: true,
  receiptPath: path.join(build, 'validacao.json')
});

const renderDir = path.join(work, 'render');
await fs.mkdir(renderDir, { recursive: true });
const exported = await PresentationFile.importPptx(await FileBlob.load(finalPath));
for (const [index, slide] of exported.slides.items.entries()) {
  const stem = `slide-${String(index + 1).padStart(2, '0')}`;
  const png = await exported.export({ slide, format: 'png', scale: 1 });
  await fs.writeFile(path.join(renderDir, `${stem}.png`), new Uint8Array(await png.arrayBuffer()));
  console.log(`Renderizado: ${stem}`);
}
await fs.copyFile(finalPath, output);
console.log(output);
