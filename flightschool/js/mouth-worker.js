// Measures the mouth away from the main thread.
import { mouthOpen } from './mouth.js';
onmessage = e => postMessage(mouthOpen(e.data));
postMessage('ready');
