import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, getInputProps, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import timing from '@film/data/timing.json';
import conf from '@film/film.json';
import {SCENES} from '@film/scenes';
import {cl, L} from '@kit';
import {measure} from './kit/fit';

const FIT = !!getInputProps().fit; // npm run film -- fit
const BRIGHT = (conf as {look?: string}).look === 'bright';

/** A scene starts just before its line is spoken, on an exact frame. */
export const START = SCENES.map((_: unknown, i: number) => (i ? Math.round((L(i) - 0.32) * 60) / 60 : 0));

const grow = (p: number) => {
  const x = cl(p);
  return (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2) * 1980;
};

export const Film: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const svg = useRef<SVGSVGElement>(null);
  useLayoutEffect(() => {
    if (!FIT) return;
    const h = delayRender('fit');
    const wait = requestAnimationFrame(() =>
      document.fonts.ready.then(() => measure(svg.current!)).then((m) => {
        console.log('FIT ' + JSON.stringify({t, ...m}));
        continueRender(h);
      }),
    );
    return () => {
      cancelAnimationFrame(wait);
      continueRender(h);
    };
  }, [t]);
  let i = 0;
  START.forEach((s: number, k: number) => {
    if (t >= s) i = k;
  });
  const cur = SCENES[i];
  const Prev = i ? SCENES[i - 1].C : null;
  const el = t - START[i];
  const dur = cur.k === 'zoom' ? 0.5 : cur.k === 'dis' ? 0.7 : cur.k === 'cut' ? 0 : 0.68;
  const changing = !!Prev && el < dur;
  const [color, cx, cy] = cur.from || ['#000000', 960, 540];
  const wipe = cur.k ? 0 : grow((el - 0.03) / 0.55);
  const hole = cur.k === 'zoom' ? Math.pow(cl(el / 0.42), 1.7) * 1500 : grow((el - 0.13) / 0.55);

  return (
    <AbsoluteFill style={{background: BRIGHT ? '#eaf6fb' : '#07202b'}}>
      <svg ref={svg} viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {changing && Prev && (
          <g>
            <Prev t={t} />
          </g>
        )}
        {changing && !cur.k && <circle cx={cx} cy={cy} r={wipe} fill={color} />}
        {changing && cur.k !== 'dis' ? (
          <>
            <clipPath id="wipe">
              <circle cx={cx} cy={cy} r={hole} />
            </clipPath>
            <g clipPath="url(#wipe)">
              <cur.C t={t} />
            </g>
          </>
        ) : (
          <g opacity={changing ? el / dur : 1}>
            <cur.C t={t} />
          </g>
        )}
        <defs>
          <radialGradient id="vig" cx=".5" cy=".5" r=".75">
            <stop offset=".6" stopColor="#0a0524" stopOpacity="0" />
            <stop offset="1" stopColor="#0a0524" stopOpacity={BRIGHT ? 0.08 : 0.4} />
          </radialGradient>
        </defs>
        <rect width={1920} height={1080} fill="url(#vig)" />
      </svg>
      {timing.audio ? <Audio src={staticFile('audio/mix.m4a')} /> : null}
    </AbsoluteFill>
  );
};
