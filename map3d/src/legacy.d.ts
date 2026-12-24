declare module 'virtual:legacy-data' {
  import type { City } from './data';
  const data: { cities: City[]; quotes: string[] };
  export default data;
}

declare module 'virtual:kenney-files' {
  const files: string[];
  export default files;
}

interface Window {
  /** The post the page opened from a deep link before the bundle loaded (see index.html). */
  __pre?: { blog: string; handoff?: boolean } | null;
}
