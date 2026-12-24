import type { Kit } from '../kit';
import { lakeside } from './denver';

/** Summer visit: the same lakeside cabin, green. */
export function boulder(k: Kit, ctx?: { snow?: boolean }) {
  lakeside(k, ctx?.snow ?? false);
}
