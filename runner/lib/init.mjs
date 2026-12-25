// The smallest valid workspace, as skills/start-here/references/workspace.md sets it out.
// Every file comes from the factory's own defaults. The context files are not made here:
// start-here writes them from the interview.
import fs from 'node:fs';
import path from 'node:path';
import { FACTORY } from './brief.mjs';

const FOLDERS = [
  'context/personas', 'signals', 'ideas', 'research', 'prds', 'models', 'designs', 'stories', 'tests', 'launch',
  'decisions', 'record/metrics', 'factory/runs',
];
const LAYOUT = path.join(FACTORY, 'skills', 'start-here', 'references', 'workspace.md');

function trackRecord() {
  const block = fs.readFileSync(LAYOUT, 'utf8').split(/^## The track record header\s*$/m)[1]?.match(/```markdown\n([\s\S]*?)```/)?.[1];
  if (!block) throw new Error(`${LAYOUT} no longer holds the track record header.`);
  return block;
}

const exists = (p) => Boolean(fs.lstatSync(p, { throwIfNoEntry: false }));

// { files: [[path, text]], clash: [path] }. Reads only.
export function planInit(root) {
  const line = (f) => fs.readFileSync(path.join(FACTORY, 'line', f), 'utf8');
  const files = [
    ['.factory/config.yaml', line('config.yaml')],
    ['factory/line.yaml', line('line.yaml')],
    ['factory/reversibility.yaml', line('reversibility.yaml')],
    ['record/track-record.md', trackRecord()],
  ];
  const clash = files.map(([f]) => f).filter((f) => exists(path.join(root, f)));
  for (const d of FOLDERS) {
    const dir = path.join(root, d);
    if (exists(dir) && !fs.statSync(dir, { throwIfNoEntry: false })?.isDirectory()) clash.push(d);
    else if (!exists(dir) || !fs.readdirSync(dir).length) files.push([`${d}/.gitkeep`, '']);
  }
  return { files, clash };
}

export function writeInit(root, files) {
  for (const [f, text] of files) {
    fs.mkdirSync(path.dirname(path.join(root, f)), { recursive: true });
    fs.writeFileSync(path.join(root, f), text, { flag: 'wx' }); // wx: fail rather than overwrite
  }
}
