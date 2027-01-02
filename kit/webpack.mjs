import path from 'node:path';
import {fileURLToPath} from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
/** "@kit" is src/kit, "@class1" is src/class1 and "@film" is the folder of the film being made */
export const withFilm = (name) => (config) => ({
  ...config,
  devtool: false, // no source maps: they double what a cloud render has to upload
  resolve: {
    ...config.resolve,
    alias: {...config.resolve?.alias, '@kit': path.join(ROOT, 'src/kit/index.ts'), '@class1': path.join(ROOT, 'src/class1/index.tsx'), '@film': path.join(ROOT, 'films', name)},
  },
});
