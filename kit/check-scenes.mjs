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
  const out = film.at('work/check/scenes.cjs');
  await build({
    stdin: {
      resolveDir: ROOT,
      loader: 'tsx',
      contents: `
      import React from 'react';import {renderToStaticMarkup as R} from 'react-dom/server';import {START} from './src/Film';import {SCENES} from '@film/scenes';import timing from '@film/data/timing.json';
      const bad={};let n=0,big=0;const note=(k,m)=>{bad[k]??=m};
      if(SCENES.length!==timing.lines.length)note('count','scenes.tsx has '+SCENES.length+' scenes but the script has '+timing.lines.length+' lines');
      else for(let f=0;f<timing.length*10;f++){const t=f/10;let i=0;START.forEach((s,k)=>{if(t>=s)i=k});
        for(const k of [i,...(i&&t-START[i]<.72?[i-1]:[])]){const C=SCENES[k].C;try{const h=R(<svg><C t={t}/></svg>);n++;big=Math.max(big,h.length);
          const m=h.match(/.{0,60}(NaN|undefined|Infinity).{0,20}/);if(m)note(k+'v','scene '+k+' at '+t+' s: '+m[0]);
          const g=h.match(/ (?:r|rx|ry|width|height)="-[^"]+"/);if(g)note(k+'n','scene '+k+' at '+t+' s: negative size'+g[0])}catch(e){note(k+'c','scene '+k+' at '+t+' s stops: '+e.message.slice(0,220))}}}
      console.log(JSON.stringify({n,big,bad:Object.values(bad)}));`,
    },
    bundle: true,
    platform: 'node',
    format: 'cjs',
    jsx: 'automatic',
    outfile: out,
    logLevel: 'error',
    alias: {'@kit': path.join(ROOT, 'src/kit/index.ts'), '@film': film.dir},
    nodePaths: [path.join(ROOT, 'node_modules')],
  });
  const r = spawnSync(process.execPath, [out], {encoding: 'utf8', maxBuffer: 1e8, env: {...process.env, NODE_ENV: 'production'}});
  fs.rmSync(out, {force: true});
  const line = r.stdout.trim().split('\n').at(-1);
  if (r.status !== 0 || !line?.startsWith('{'))
    return {problems: [...problems, 'The scenes could not start: ' + (r.stderr || r.stdout).slice(-600)], frames: 0};
  const d = JSON.parse(line);
  return {problems: [...problems, ...d.bad], frames: d.n};
}
