import * as migration_20261204_005902_initial from './20261204_005902_initial';
import * as migration_20261204_013104_events from './20261204_013104_events';

export const migrations = [
  {
    up: migration_20261204_005902_initial.up,
    down: migration_20261204_005902_initial.down,
    name: '20261204_005902_initial',
  },
  {
    up: migration_20261204_013104_events.up,
    down: migration_20261204_013104_events.down,
    name: '20261204_013104_events'
  },
];
