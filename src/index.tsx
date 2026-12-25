import React from 'react';
import {Composition, registerRoot} from 'remotion';
import timing from '@film/data/timing.json';
import {Film} from './Film';

registerRoot(() => <Composition id="Film" component={Film} width={1920} height={1080} fps={60} durationInFrames={Math.round(timing.length * 60)} />);
