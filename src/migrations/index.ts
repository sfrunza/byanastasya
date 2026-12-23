import * as migration_20260918_151419_initial from './20260918_151419_initial';
import * as migration_20261223_201735_ugc_site from './20261223_201735_ugc_site';
import * as migration_20261223_221336_site_sections from './20261223_221336_site_sections';

export const migrations = [
  {
    up: migration_20260918_151419_initial.up,
    down: migration_20260918_151419_initial.down,
    name: '20260918_151419_initial',
  },
  {
    up: migration_20261223_201735_ugc_site.up,
    down: migration_20261223_201735_ugc_site.down,
    name: '20261223_201735_ugc_site',
  },
  {
    up: migration_20261223_221336_site_sections.up,
    down: migration_20261223_221336_site_sections.down,
    name: '20261223_221336_site_sections'
  },
];
