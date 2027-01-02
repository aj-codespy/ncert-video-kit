// Runs every scene ten times a second without rendering: finds crashes, NaN, negative sizes and words the narrator never says.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {build} from 'esbuild';
import {ROOT, read} from './lib.mjs';

export async function checkScenes(film) {
  const problems = [],
    T = read(film.at('data/timing.json'));
  const text = T.lines.map((l) => l.text);
  if (JSON.stringify(text) !== JSON.stringify(film.lines)) problems.push('script.txt has changed since the time step. Run voice and time again.');
  for (const [i, words] of T.missing ?? []) problems.push(`Line ${i}: the narrator does not say "${words}". Record it again (voice ${film.name} --redo ${i}, then time) before you build on these times.`);
  const out = film.at('work/check/scenes.cjs');
  await build({
    stdin: {
      resolveDir: ROOT,
      loader: 'tsx',
      contents: `
      import React from 'react';import {renderToStaticMarkup as R} from 'react-dom/server';import {START} from './src/Film';import {SCENES} from '@film/scenes';import {SIGNS} from './src/kit/font';import timing from '@film/data/timing.json';
      const bad={},use={},odd={};let n=0,big=0;const plain=(s)=>s.replace(/&#x([0-9a-f]+);/gi,(_,x)=>String.fromCodePoint(parseInt(x,16))).replace(/&(amp|lt|gt|quot);/g,' ');const note=(k,m)=>{bad[k]??=m};
      if(SCENES.length!==timing.lines.length)note('count','scenes.tsx has '+SCENES.length+' scenes but the script has '+timing.lines.length+' lines');
      else for(let f=0;f<timing.length*10;f++){const t=f/10;let i=0;START.forEach((s,k)=>{if(t>=s)i=k});
        for(const k of [i,...(i&&t-START[i]<.72?[i-1]:[])]){const C=SCENES[k].C;try{const h=R(<svg><C t={t}/></svg>);n++;big=Math.max(big,h.length);
          if(k===i)for(const id of new Set([...h.matchAll(/art\\/([\\w-]+)\\.(?:jpg|webp)/g)].map((m)=>m[1]))){const u=(use[id]??={s:0,k:{}});u.s+=.1;u.k[k]=1}
          for(const x of h.matchAll(/<t(?:ext|span)[^>]*>([^<]+)/g))for(const c of plain(x[1]))if(!SIGNS.test(c))odd[c]=1;
          const m=h.match(/.{0,60}(NaN|undefined|Infinity).{0,20}/);if(m)note(k+'v','scene '+k+' at '+t+' s: '+m[0]);
          const g=h.match(/ (?:r|rx|ry|width|height)="-[^"]+"/);if(g)note(k+'n','scene '+k+' at '+t+' s: negative size'+g[0])}catch(e){note(k+'c','scene '+k+' at '+t+' s stops: '+e.message.slice(0,220))}}}
      console.log(JSON.stringify({n,big,use,signs:Object.keys(odd),bad:Object.values(bad)}));`,
    },
    bundle: true,
    platform: 'node',
    format: 'cjs',
    jsx: 'automatic',
    outfile: out,
    logLevel: 'error',
    alias: {'@kit': path.join(ROOT, 'src/kit/index.ts'), '@class1': path.join(ROOT, 'src/class1/index.tsx'), '@film': film.dir},
    nodePaths: [path.join(ROOT, 'node_modules')],
  });
  const r = spawnSync(process.execPath, [out], {encoding: 'utf8', maxBuffer: 1e8, env: {...process.env, NODE_ENV: 'production'}});
  fs.rmSync(out, {force: true});
  const line = r.stdout.trim().split('\n').at(-1);
  if (r.status !== 0 || !line?.startsWith('{'))
    return {problems: [...problems, 'The scenes could not start: ' + (r.stderr || r.stdout).slice(-600)], frames: 0};
  const d = JSON.parse(line);
  // every bought picture has to earn its place
  const all = fs.existsSync(film.at('data/art.json')) ? read(film.at('data/art.json')) : {},
    art = Object.keys(all);
  const pictures = art
    .filter((id) => !/_(sh|lit|blur)$/.test(id) || d.use[id])
    .map((id) => ({id, pack: !!all[id][3], seconds: Math.round(d.use[id]?.s ?? 0), scenes: Object.keys(d.use[id]?.k ?? {}).length}));
  return {problems: [...problems, ...d.bad], frames: d.n, pictures, signs: d.signs};
}
