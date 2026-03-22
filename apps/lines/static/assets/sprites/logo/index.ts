import { createAsset } from 'pixi-svelte';

import img from './logo.png';
import atlas from './logo.json';

export default createAsset({ img, atlas, preload: true });
