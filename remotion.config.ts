import {Config} from '@remotion/cli/config';
import {withFilm} from './kit/webpack.mjs';

const film = process.env.FILM || 'moon-demo';
Config.setEntryPoint('src/index.tsx');
Config.setPublicDir(`films/${film}/public`);
Config.overrideWebpackConfig(withFilm(film));
