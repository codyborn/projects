// Looks for the face away from the main thread, so the picture of the flight stays smooth.
import { findFaces } from './face.js';
onmessage = e => postMessage(findFaces(e.data));
postMessage('ready');
