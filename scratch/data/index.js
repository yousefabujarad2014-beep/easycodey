/* Scratch-track: zelfde 161 projecten als de andere routes, maar met
   Scratch-blokken, Nederlandse blokuitleg en beginblokken in de editor.
   Python en JavaScript gebruiken hun eigen, ongewijzigde data/index.js. */

import * as base from "../../data/index.js";
import { scratchifyIdeas } from "./scratchify.js";

export const IDEAS = scratchifyIdeas(base.IDEAS);

export const CATEGORIES = base.CATEGORIES;
export const CATEGORY_META = base.CATEGORY_META;
export const CATEGORY_COVERS = base.CATEGORY_COVERS;
export const LEVELS = base.LEVELS;
export const DURATION_FILTERS = base.DURATION_FILTERS;

export const coverFor = base.coverFor;
export function getBuiltinIdea(id) {
  return IDEAS.find((idea) => idea.id === id) || null;
}
export const minutesOf = base.minutesOf;
export const durationBucket = base.durationBucket;
export const haystackOf = base.haystackOf;
export const uniqueSkills = base.uniqueSkills;
