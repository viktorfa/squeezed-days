import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { buildIcs, FEEDS } from './src/lib/ics.js';
import { makeT } from './src/i18n.js';

// Subscription feeds in /kalender/: one per bridge-day setting, with and
// without public holidays. Holidays are computed, so each feed covers last
// year and the next ten; a deploy once in a while keeps them going.
function feeds() {
  const t = makeT('no');
  const first = new Date().getFullYear() - 1;
  const years = Array.from({ length: 12 }, (_, i) => first + i);
  const make = (f) =>
    buildIcs({
      t,
      years,
      settings: { n: f.n },
      include: { squeezed: true, holidays: f.holidays, longWeekends: false },
      name: t.calName(f.n),
    });
  return {
    name: 'calendar-feeds',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const f = FEEDS.find((x) => req.url === `/kalender/${x.file}`);
        if (!f) return next();
        res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
        res.end(make(f));
      });
    },
    generateBundle() {
      FEEDS.forEach((f) => this.emitFile({ type: 'asset', fileName: `kalender/${f.file}`, source: make(f) }));
    },
  };
}

export default defineConfig({
  plugins: [react(), feeds()],
  // firebase.json serves the "build" folder.
  build: { outDir: 'build' },
});
