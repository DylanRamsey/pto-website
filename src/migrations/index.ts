import * as migration_20261229_232441_initial from './20261229_232441_initial';
import * as migration_20261229_234144_homepage_content from './20261229_234144_homepage_content';

export const migrations = [
  {
    up: migration_20261229_232441_initial.up,
    down: migration_20261229_232441_initial.down,
    name: '20261229_232441_initial',
  },
  {
    up: migration_20261229_234144_homepage_content.up,
    down: migration_20261229_234144_homepage_content.down,
    name: '20261229_234144_homepage_content'
  },
];
