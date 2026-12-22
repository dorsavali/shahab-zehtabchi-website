import * as migration_20261222_072838_initial from './20261222_072838_initial';
import * as migration_20261222_080112_add_media from './20261222_080112_add_media';

export const migrations = [
  {
    up: migration_20261222_072838_initial.up,
    down: migration_20261222_072838_initial.down,
    name: '20261222_072838_initial',
  },
  {
    up: migration_20261222_080112_add_media.up,
    down: migration_20261222_080112_add_media.down,
    name: '20261222_080112_add_media'
  },
];
