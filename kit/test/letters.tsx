// Used by npm test: draws words in all the kit's fonts, and measures in the browser that the letters really come from them.
// A green square means true. The test reads the squares; a person can look at the words (films/zz-letters is deleted afterwards).
import React, {useEffect, useState} from 'react';
import {continueRender, delayRender} from 'remotion';
import {Label, Txt, fontFamily} from '@kit';

/** the ink of one word as a picture, so that two words can be compared */
const ink = (text: string, family: string) => {
  const c = document.createElement('canvas');
  [c.width, c.height] = [400, 160];
  const x = c.getContext('2d')!;
  x.font = `800 80px ${family}`;
  x.fillText(text, 20, 110);
  return {w: x.measureText(text).width, px: c.toDataURL()};
};
const NONE = 'NoSuchFont';
const checks = (): [string, boolean][] => {
  const has = (s: string, own: string) => ink(s, fontFamily).px === ink(s, `${own}, ${NONE}`).px,
    letters = ['क', 'ज', 'म', 'श'].map((s) => ink(s, fontFamily).px);
  return [
    ['fonts loaded', ['KitDevanagari', 'KitSanskritLatin', 'Montserrat'].every((f) => [...(document.fonts as any)].some((x: any) => x.family === f && x.status === 'loaded'))],
    ['Devanagari from our font', has('क', 'KitDevanagari') && has('हिन्दी', 'KitDevanagari')],
    ['not one box for all', new Set(letters).size === 4],
    ['conjunct is joined', ink('क्ष', fontFamily).w < ink('क', fontFamily).w + ink('ष', fontFamily).w && ink('क्ष', fontFamily).px !== ink('क्‌ष', fontFamily).px],
    ['rupee from our font', has('₹', 'KitDevanagari') && ink('₹', fontFamily).px !== letters[0]],
    ['Sanskrit in Latin letters', has('ā', 'Montserrat') && has('ṛ', 'Montserrat') && has('ṅ', 'KitSanskritLatin')],
    ['English unchanged', has('Ray 5', 'Montserrat')],
  ];
};

const C: React.FC<{t: number}> = ({t}) => {
  const [r, set] = useState<[string, boolean][]>([]);
  useEffect(() => {
    const h = delayRender('letters');
    document.fonts.ready.then(() => {
      set(checks());
      requestAnimationFrame(() => continueRender(h));
    });
  }, []);
  return (
    <g>
      <rect width={1920} height={1080} fill="#17364a" />
      <Txt x={960} y={170} s={110}>हिन्दी विज्ञान क्ष त्र श्री</Txt>
      <Txt x={960} y={330} s={110}>₹ 1,250 = Rs 1,250</Txt>
      <Txt x={960} y={490} s={90}>saṃskṛtam, vidyā, saṅkhyā</Txt>
      <Label t={t} a={-5} b={99} x={960} y={620} c="#e0562f">संधि ₹५०</Label>
      {r.map(([name, ok], i) => (
        <g key={name}>
          <rect x={60 + i * 260} y={760} width={120} height={120} fill={ok ? '#00ff00' : '#ff0000'} />
          <Txt x={120 + i * 260} y={930} s={17}>
            {name}
          </Txt>
        </g>
      ))}
    </g>
  );
};
export const SCENES = [{C}];
