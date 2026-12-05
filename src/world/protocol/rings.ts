import { Vector3 } from 'three';
import { journey } from '../../lib/scroll';
import { poseAt } from '../timeline';

/** Distance between the camera and a ring at the moment its text panel is centred. */
export const AHEAD = 19;
const a = new Vector3(), b = new Vector3();
export const layerTime = (i: number) => journey.layers[i] ?? 5.25 + i * 0.2;
export const ringZ = (i: number) => { poseAt(layerTime(i), a, b); return a.z - AHEAD; };
