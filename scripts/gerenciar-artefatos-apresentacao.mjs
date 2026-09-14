#!/usr/bin/env node

import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const execFileAsync = promisify(execFile);
const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SCRIPT_DIR, '..');
const PRESENTATIONS_DIR = path.join(ROOT, 'apresentacoes');
const PUBLICATION_DIR = path.join(ROOT, 'tmp', 'publicacao');
const VISUAL_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg']);
const TEXT_EXTENSIONS = new Set(['.js', '.mjs', '.cjs', '.md', '.json', '.txt', '.sh', '.yml', '.yaml']);

function usage(message) {
  if (message) console.error(`Erro: ${message}\n`);
  console.error(`Uso:
  node scripts/gerenciar-artefatos-apresentacao.mjs status [apresentacoes/<slug>]
  node scripts/gerenciar-artefatos-apresentacao.mjs preparar apresentacoes/<slug> [--force]
  node scripts/gerenciar-artefatos-apresentacao.mjs limpar apresentacoes/<slug> --fontes-id <id> [--apply]
  node scripts/gerenciar-artefatos-apresentacao.mjs restaurar apresentacoes/<slug> --zip <arquivo.zip> [--apply]

Comportamento:
  preparar  cria em tmp/publicacao um pacote com o PPTX e as fontes necessárias;
  limpar    apenas simula por padrão; com --apply remove o PPTX e os assets liberados;
  restaurar repõe assets/PPTX a partir do pacote de fontes, sem substituir o manifesto atual;
  status    mostra o que está publicado, local e pronto para arquivamento.
`);
  process.exitCode = 2;
}

function parseArgs(argv) {
  const [command, ...rest] = argv;
  const options = {};
  const positional = [];
  for (let index = 0; index < rest.length; index += 1) {
    const token = rest[index];
    if (token === '--apply' || token === '--force') {
      options[token.slice(2)] = true;
    } else if (token.startsWith('--')) {
      const key = token.slice(2);
      const value = rest[index + 1];
      if (!value || value.startsWith('--')) return { error: `a opção ${token} precisa de um valor` };
      options[key] = value;
      index += 1;
    } else {
      positional.push(token);
    }
  }
  return { command, positional, options };
}

function relativeToRoot(filePath) {
  return path.relative(ROOT, filePath).split(path.sep).join('/');
}

function absoluteFromRoot(relativePath) {
  return path.resolve(ROOT, relativePath);
}

async function exists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function readJson(filePath) {
  return JSON.parse(await fs.readFile(filePath, 'utf8'));
}

async function hashFile(filePath) {
  const digest = createHash('sha256');
  digest.update(await fs.readFile(filePath));
  return digest.digest('hex');
}

async function walk(directory) {
  if (!(await exists(directory))) return [];
  const result = [];
  const entries = await fs.readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === '.DS_Store' || entry.name === 'node_modules') continue;
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) result.push(...await walk(entryPath));
    else if (entry.isFile()) result.push(entryPath);
  }
  return result;
}

function isTextFile(filePath) {
  return TEXT_EXTENSIONS.has(path.extname(filePath).toLowerCase());
}

function isVisualAsset(filePath) {
  return VISUAL_EXTENSIONS.has(path.extname(filePath).toLowerCase());
}

async function textFilesUnder(directory) {
  const files = await walk(directory);
  return files.filter(isTextFile);
}

async function readTextFiles(files) {
  const contents = [];
  for (const filePath of files) {
    contents.push({ filePath, text: await fs.readFile(filePath, 'utf8') });
  }
  return contents;
}

function assetReferences(text) {
  const matches = text.match(/assets\/[A-Za-z0-9_.\/-]+\.(?:png|jpe?g|webp|gif|svg)/gi) || [];
  return [...new Set(matches.map((item) => item.replaceAll('\\', '/')))];
}

function resolvePresentationTarget(target) {
  if (!target) throw new Error('informe a pasta da apresentação');
  const candidate = target.startsWith('apresentacoes/') ? target : `apresentacoes/${target}`;
  const directory = absoluteFromRoot(candidate);
  const presentationsRoot = `${PRESENTATIONS_DIR}${path.sep}`;
  if (!directory.startsWith(presentationsRoot)) throw new Error('o alvo precisa estar dentro de apresentacoes/');
  return directory;
}

async function loadPresentation(target) {
  const directory = resolvePresentationTarget(target);
  const manifestPath = path.join(directory, 'publicacao.json');
  if (!(await exists(manifestPath))) throw new Error(`publicacao.json não encontrado em ${relativeToRoot(directory)}`);
  const manifest = await readJson(manifestPath);
  const slug = manifest.apresentacao?.slug || path.basename(directory);
  if (slug !== path.basename(directory)) {
    throw new Error(`o slug do manifesto (${slug}) não corresponde à pasta ${path.basename(directory)}`);
  }
  return { directory, manifestPath, manifest, slug };
}

async function collectAssetCandidates(presentation) {
  const candidates = new Set();
  const generatedDirectory = path.join(ROOT, 'assets', 'gerados', presentation.slug);
  for (const filePath of await walk(generatedDirectory)) {
    if (isVisualAsset(filePath)) candidates.add(filePath);
  }

  const sourceFiles = await textFilesUnder(presentation.directory);
  for (const { text } of await readTextFiles(sourceFiles)) {
    for (const reference of assetReferences(text)) {
      const filePath = absoluteFromRoot(reference);
      if (isVisualAsset(filePath) && await exists(filePath)) candidates.add(filePath);
    }
  }
  return [...candidates].sort();
}

async function repositoryTextFiles(excludedDirectory) {
  const files = [];
  for (const topLevel of await fs.readdir(ROOT, { withFileTypes: true })) {
    if (new Set(['.git', 'node_modules', 'tmp', 'temp', 'work', 'output', 'outputs', 'assets']).has(topLevel.name)) continue;
    const filePath = path.join(ROOT, topLevel.name);
    if (topLevel.isDirectory()) files.push(...await textFilesUnder(filePath));
    else if (topLevel.isFile() && isTextFile(filePath)) files.push(filePath);
  }
  return files.filter((filePath) => (
    !filePath.startsWith(`${excludedDirectory}${path.sep}`)
    && path.basename(filePath) !== 'publicacao.json'
  ));
}

async function externalReferences(targetRelativePath, excludedDirectory) {
  const references = [];
  const normalized = targetRelativePath.replaceAll(path.sep, '/');
  const basename = path.basename(targetRelativePath);
  const files = await repositoryTextFiles(excludedDirectory);
  for (const { filePath, text } of await readTextFiles(files)) {
    if (text.includes(normalized) || text.includes(basename)) {
      references.push(relativeToRoot(filePath));
    }
  }
  return references;
}

async function copyFileToRoot(filePath, destinationRoot, relativePath = relativeToRoot(filePath)) {
  const destination = path.join(destinationRoot, relativePath);
  await fs.mkdir(path.dirname(destination), { recursive: true });
  await fs.copyFile(filePath, destination);
  return destination;
}

async function prepare(presentation, options) {
  const artifactName = presentation.manifest.fonte_oficial?.artefato;
  if (!artifactName) throw new Error('fonte_oficial.artefato não está preenchido');
  const artifactPath = path.join(presentation.directory, artifactName);
  if (!(await exists(artifactPath))) throw new Error(`PPTX não encontrado: ${relativeToRoot(artifactPath)}`);

  const output = path.resolve(options['output-dir'] || path.join(PUBLICATION_DIR, presentation.slug));
  if (await exists(output) && !options.force) {
    throw new Error(`a pasta de saída já existe: ${relativeToRoot(output)} (use --force para recriar)`);
  }
  if (options.force) await fs.rm(output, { recursive: true, force: true });
  await fs.mkdir(output, { recursive: true });

  const sourceRoot = path.join(output, 'fontes');
  const sourceFiles = await walk(presentation.directory);
  for (const filePath of sourceFiles) {
    await copyFileToRoot(filePath, path.join(sourceRoot, 'presentation'), path.relative(presentation.directory, filePath));
  }

  const assets = await collectAssetCandidates(presentation);
  for (const filePath of assets) {
    await copyFileToRoot(filePath, sourceRoot);
  }

  const pptxCopy = path.join(output, artifactName);
  await fs.copyFile(artifactPath, pptxCopy);
  const archiveName = `culto-kids-${presentation.slug}-fontes.zip`;
  const archivePath = path.join(output, archiveName);
  const packageManifest = {
    tipo: 'pacote-fontes-apresentacao',
    versao: 1,
    slug: presentation.slug,
    criado_em: new Date().toISOString(),
    origem: {
      pasta: relativeToRoot(presentation.directory),
      artefato: artifactName,
      versao_git: presentation.manifest.publicacao_drive?.versao_git || ''
    },
    pptx: {
      nome: artifactName,
      tamanho_bytes: (await fs.stat(artifactPath)).size,
      sha256: await hashFile(artifactPath)
    },
    assets: assets.map(relativeToRoot)
  };
  await fs.writeFile(path.join(sourceRoot, 'manifest.json'), `${JSON.stringify(packageManifest, null, 2)}\n`);
  await execFileAsync('zip', ['-q', '-r', archivePath, 'presentation', 'assets', 'manifest.json'], { cwd: sourceRoot });
  await fs.writeFile(path.join(output, 'pacote-publicacao.json'), `${JSON.stringify({
    ...packageManifest,
    pacote_fontes: {
      nome: archiveName,
      caminho: relativeToRoot(archivePath),
      tamanho_bytes: (await fs.stat(archivePath)).size,
      sha256: await hashFile(archivePath)
    },
    pptx: { ...packageManifest.pptx, caminho: relativeToRoot(pptxCopy) }
  }, null, 2)}\n`);

  console.log(JSON.stringify({
    status: 'preparado',
    slug: presentation.slug,
    pasta_saida: relativeToRoot(output),
    pptx: relativeToRoot(pptxCopy),
    pacote_fontes: relativeToRoot(archivePath),
    assets_incluidos: assets.length
  }, null, 2));
}

async function clean(presentation, options) {
  const state = presentation.manifest.estado;
  if (state !== 'publicado') {
    throw new Error(`limpeza bloqueada: o manifesto está em estado ${state || 'não informado'}, não em publicado`);
  }
  const remote = presentation.manifest.publicacao_drive || {};
  if (!remote.arquivo_id || !remote.url || !remote.versao_git) {
    throw new Error('limpeza bloqueada: o manifesto precisa ter arquivo_id, url e versao_git da publicação');
  }
  if (state === 'edicao-mobile-pendente') throw new Error('limpeza bloqueada: há edição mobile pendente');

  const artifactName = presentation.manifest.fonte_oficial?.artefato;
  if (!artifactName) throw new Error('fonte_oficial.artefato não está preenchido');
  const artifactPath = path.join(presentation.directory, artifactName);
  if (!(await exists(artifactPath))) throw new Error(`PPTX não encontrado: ${relativeToRoot(artifactPath)}`);

  const output = path.resolve(options['output-dir'] || path.join(PUBLICATION_DIR, presentation.slug));
  const packageManifestPath = path.join(output, 'pacote-publicacao.json');
  const packageZip = path.join(output, `culto-kids-${presentation.slug}-fontes.zip`);
  if (!(await exists(packageManifestPath)) || !(await exists(packageZip))) {
    throw new Error(`pacote de fontes não encontrado em ${relativeToRoot(output)}; execute preparar antes de limpar`);
  }
  const packageManifest = await readJson(packageManifestPath);
  const sourceId = options['fontes-id'] || presentation.manifest.fonte_oficial?.pacote_fontes?.arquivo_id || '';
  const assets = await collectAssetCandidates(presentation);
  const removableAssets = [];
  const retainedAssets = [];
  for (const assetPath of assets) {
    const rel = relativeToRoot(assetPath);
    const references = await externalReferences(rel, presentation.directory);
    if (references.length) retainedAssets.push({ arquivo: rel, referencias: references });
    else removableAssets.push(rel);
  }

  const artifactRelative = relativeToRoot(artifactPath);
  const artifactReferences = await externalReferences(artifactRelative, presentation.directory);
  const canRemoveArtifact = artifactReferences.length === 0;
  const report = {
    status: options.apply ? 'aplicacao-solicitada' : 'simulacao',
    slug: presentation.slug,
    pronto_para_aplicar: Boolean(sourceId),
    motivo_se_bloqueado: sourceId ? '' : 'informe --fontes-id com o ID do ZIP de fontes já enviado ao Drive',
    publicacao_drive: { arquivo_id: remote.arquivo_id, url: remote.url, versao_git: remote.versao_git },
    pacote_fontes: {
      caminho: relativeToRoot(packageZip),
      arquivo_id: sourceId,
      sha256: packageManifest.pacote_fontes?.sha256 || await hashFile(packageZip)
    },
    assets: {
      remover: removableAssets,
      manter_por_referencia: retainedAssets
    },
    pptx: {
      arquivo: artifactRelative,
      remover: canRemoveArtifact && Boolean(sourceId),
      manter_por_referencia: artifactReferences
    }
  };

  if (!options.apply) {
    console.log(JSON.stringify(report, null, 2));
    return;
  }
  if (!sourceId) throw new Error(report.motivo_se_bloqueado);

  for (const rel of removableAssets) await fs.rm(absoluteFromRoot(rel), { force: true });
  if (canRemoveArtifact) await fs.rm(artifactPath, { force: true });

  const manifest = structuredClone(presentation.manifest);
  manifest.fonte_oficial = {
    ...manifest.fonte_oficial,
    assets_estado: removableAssets.length ? 'arquivados-fora-do-repositorio' : 'preservados-por-dependencia',
    pacote_fontes: {
      nome: path.basename(packageZip),
      formato: 'zip',
      arquivo_id: sourceId,
      sha256: packageManifest.pacote_fontes?.sha256 || await hashFile(packageZip)
    }
  };
  manifest.artefato_local = {
    estado: canRemoveArtifact ? 'removido-apos-publicacao' : 'mantido-por-dependencia',
    nome: artifactName,
    tamanho_bytes: packageManifest.pptx?.tamanho_bytes || 0,
    sha256: packageManifest.pptx?.sha256 || await hashFile(artifactPath)
  };
  manifest.limpeza_artefatos = {
    realizada_em: new Date().toISOString(),
    assets_removidos: removableAssets,
    assets_retidos: retainedAssets,
    artefato_removido: canRemoveArtifact,
    referencias_externas_pptx: artifactReferences
  };
  await fs.writeFile(presentation.manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

  console.log(JSON.stringify({
    ...report,
    status: 'limpeza-aplicada',
    manifesto_atualizado: relativeToRoot(presentation.manifestPath),
    observacao: 'As remoções ficaram no worktree para serem revisadas e commitadas intencionalmente.'
  }, null, 2));
}

async function restore(presentation, options) {
  const zipPath = path.resolve(options.zip || '');
  if (!options.zip || !(await exists(zipPath))) throw new Error('informe --zip com um pacote de fontes existente');
  const output = path.join(ROOT, 'tmp', 'restauracao', presentation.slug);
  await fs.rm(output, { recursive: true, force: true });
  await fs.mkdir(output, { recursive: true });
  await execFileAsync('unzip', ['-q', zipPath, '-d', output]);
  const extractedRoot = output;
  const extractedAssets = path.join(extractedRoot, 'assets');
  const extractedPresentation = path.join(extractedRoot, 'presentation');
  if (!(await exists(extractedAssets)) || !(await exists(extractedPresentation))) {
    throw new Error('o ZIP não tem a estrutura esperada de pacote-fontes-apresentacao');
  }

  const restored = [];
  if (options.apply) {
    for (const source of await walk(extractedAssets)) {
      const destination = path.join(ROOT, path.relative(extractedRoot, source));
      await fs.mkdir(path.dirname(destination), { recursive: true });
      await fs.copyFile(source, destination);
      restored.push(relativeToRoot(destination));
    }
    const artifactName = presentation.manifest.fonte_oficial?.artefato;
    if (artifactName) {
      const sourceArtifact = path.join(extractedPresentation, artifactName);
      const destinationArtifact = path.join(presentation.directory, artifactName);
      if (await exists(sourceArtifact)) {
        await fs.copyFile(sourceArtifact, destinationArtifact);
        restored.push(relativeToRoot(destinationArtifact));
      }
    }
  }
  const extractedAssetFiles = await walk(extractedAssets);
  console.log(JSON.stringify({
    status: options.apply ? 'restaurado' : 'simulacao',
    slug: presentation.slug,
    arquivos: options.apply
      ? restored
      : extractedAssetFiles.map((filePath) => path.relative(extractedRoot, filePath).split(path.sep).join('/')),
    observacao: options.apply ? 'O manifesto atual não foi substituído; revise e regenere antes de publicar.' : 'Use --apply para repor os arquivos.'
  }, null, 2));
}

async function status(target) {
  const targets = target ? [target] : (await fs.readdir(PRESENTATIONS_DIR, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory())
    .map((entry) => `apresentacoes/${entry.name}`);
  const rows = [];
  for (const item of targets) {
    try {
      const presentation = await loadPresentation(item);
      const artifactName = presentation.manifest.fonte_oficial?.artefato || '';
      const artifactPath = path.join(presentation.directory, artifactName);
      const assets = await collectAssetCandidates(presentation);
      let assetBytes = 0;
      for (const asset of assets) assetBytes += (await fs.stat(asset)).size;
      rows.push({
        slug: presentation.slug,
        estado: presentation.manifest.estado || 'não informado',
        pptx_local: await exists(artifactPath),
        pptx_bytes: await exists(artifactPath) ? (await fs.stat(artifactPath)).size : 0,
        assets_visuais: assets.length,
        assets_bytes: assetBytes,
        pacote_fontes_drive: Boolean(presentation.manifest.fonte_oficial?.pacote_fontes?.arquivo_id),
        pacote_fontes_local: await exists(path.join(PUBLICATION_DIR, presentation.slug, `culto-kids-${presentation.slug}-fontes.zip`)),
        assets_estado: presentation.manifest.fonte_oficial?.assets_estado || 'não arquivados'
      });
    } catch (error) {
      rows.push({ slug: item, erro: error.message });
    }
  }
  console.log(JSON.stringify(rows, null, 2));
}

async function main() {
  const parsed = parseArgs(process.argv.slice(2));
  if (parsed.error) return usage(parsed.error);
  if (!parsed.command) return usage();
  try {
    if (parsed.command === 'status') return status(parsed.positional[0]);
    const presentation = await loadPresentation(parsed.positional[0]);
    if (parsed.command === 'preparar') return prepare(presentation, parsed.options);
    if (parsed.command === 'limpar') return clean(presentation, parsed.options);
    if (parsed.command === 'restaurar') return restore(presentation, parsed.options);
    return usage(`comando desconhecido: ${parsed.command}`);
  } catch (error) {
    console.error(`Erro: ${error.message}`);
    process.exitCode = 1;
  }
}

await main();
