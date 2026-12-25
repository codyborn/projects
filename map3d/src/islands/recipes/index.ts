import type { Kit } from '../kit';
import { austria } from './austria';
import { amsterdam } from './amsterdam';
import { antibes } from './antibes';
import { bangkok } from './bangkok';
import { boulder } from './boulder';
import { brussels } from './brussels';
import { buenos_aires } from './buenos_aires';
import { cannes } from './cannes';
import { chiang_mai } from './chiang_mai';
import { dakhla } from './dakhla';
import { denver } from './denver';
import { granada } from './granada';
import { hong_kong } from './hong_kong';
import { hyeres } from './hyeres';
import { iceland } from './iceland';
import { joshua_tree } from './joshua_tree';
import { la_ventana } from './la_ventana';
import { lisbon } from './lisbon';
import { london } from './london';
import { madrid } from './madrid';
import { miami } from './miami';
import { montana } from './montana';
import { montreal } from './montreal';
import { mumbai } from './mumbai';
import { munich } from './munich';
import { mystery } from './mystery';
import { nepal } from './nepal';
import { ny } from './ny';
import { oahu } from './oahu';
import { orange_county } from './orange_county';
import { patagonia } from './patagonia';
import { roatan } from './roatan';
import { santiago } from './santiago';
import { scotland } from './scotland';
import { seoul } from './seoul';
import { switzerland } from './switzerland';
import { tokyo } from './tokyo';
import { vegas } from './vegas';

export type Recipe = (k: Kit, ctx?: { snow?: boolean }) => void;

/** Keyed by the island image's file name in data.js (e.g. `./images/miami.png` → `miami`). */
export const recipes: Record<string, Recipe> = {
  miami,
  NY: ny,
  madrid,
  granada,
  hyeres,
  antibes,
  cannes,
  scotland,
  dakhla,
  lisbon,
  santiago,
  patagonia,
  buenos_aires,
  joshua_tree,
  oahu,
  orange_county,
  la_ventana,
  denver,
  montana,
  mystery,
  roatan,
  tokyo,
  london,
  brussels,
  amsterdam,
  vegas,
  montreal,
  iceland,
  switzerland,
  seoul,
  chiang_mai,
  bangkok,
  hong_kong,
  boulder,
  munich,
  austria,
  mumbai,
  nepal,
};
