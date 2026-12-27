export * from './core';
export * from './face';
export * from './parts';
export * from './people';
export * from './world';
/** One scene per script line. `from` = the colour and centre of the circle that wipes into it; or use k: 'zoom' | 'dis' | 'cut'. */
export type Scene = {C: React.FC<{t: number}>; from?: [string, number, number]; k?: 'zoom' | 'dis' | 'cut'};
export * from './maps';
