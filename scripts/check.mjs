// Confere cada skill antes do merge: cabeçalho do SKILL.md, nome igual à pasta,
// descrição presente e curta, versão, e se o plugin do Claude Code lista todas.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const erros = [];
const achadas = [];

for (const fase of readdirSync('skills')) {
  const dirFase = join('skills', fase);
  if (!statSync(dirFase).isDirectory()) continue;
  for (const nome of readdirSync(dirFase)) {
    const dir = join(dirFase, nome);
    const arq = join(dir, 'SKILL.md');
    if (!existsSync(arq)) { erros.push(`${dir}: falta SKILL.md`); continue; }
    achadas.push(`./${dir}`);
    const txt = readFileSync(arq, 'utf8');
    const m = txt.match(/^---\n([\s\S]*?)\n---\n/);
    if (!m) { erros.push(`${arq}: sem cabeçalho YAML`); continue; }
    const cab = m[1];
    const campo = (k) => (cab.match(new RegExp(`^${k}:\\s*(.+)$`, 'm')) || [])[1]?.trim();
    const name = campo('name');
    const desc = campo('description');
    if (name !== nome) erros.push(`${arq}: name "${name}" diferente da pasta "${nome}"`);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name || '')) erros.push(`${arq}: name precisa ser minúsculo com hífen`);
    if (!desc) erros.push(`${arq}: falta description`);
    else if (desc.length > 1024) erros.push(`${arq}: description passa de 1024 caracteres (${desc.length})`);
    if (!/^\s+version:\s*\d+\.\d+\.\d+/m.test(cab)) erros.push(`${arq}: falta metadata.version`);
    if (txt.includes('—')) erros.push(`${arq}: tem travessão (—); a casa não usa`);
  }
}

const plugin = JSON.parse(readFileSync('.claude-plugin/plugin.json', 'utf8'));
const listadas = new Set(plugin.skills);
for (const s of achadas) if (!listadas.has(s)) erros.push(`plugin.json não lista ${s}`);
for (const s of listadas) if (!achadas.includes(s)) erros.push(`plugin.json lista ${s}, que não existe`);

const mkt = JSON.parse(readFileSync('.claude-plugin/marketplace.json', 'utf8'));
if (mkt.plugins[0].version !== plugin.version) erros.push('versão do marketplace.json diferente da do plugin.json');

if (erros.length) { console.error(erros.map((e) => `✗ ${e}`).join('\n')); process.exit(1); }
console.log(`✓ ${achadas.length} skills conferidas`);
