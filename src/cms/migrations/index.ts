import * as migration_20261222_072838_initial from './20261222_072838_initial';
import * as migration_20261222_080112_add_media from './20261222_080112_add_media';
import * as migration_20261227_105858_add_site_typography from './20261227_105858_add_site_typography';
import * as migration_20261227_120403_add_home_videos from './20261227_120403_add_home_videos';
import * as migration_20261227_194757_add_menu_fonts from './20261227_194757_add_menu_fonts';

export const migrations = [
  {
    up: migration_20261222_072838_initial.up,
    down: migration_20261222_072838_initial.down,
    name: '20261222_072838_initial',
  },
  {
    up: migration_20261222_080112_add_media.up,
    down: migration_20261222_080112_add_media.down,
    name: '20261222_080112_add_media',
  },
  {
    up: migration_20261227_105858_add_site_typography.up,
    down: migration_20261227_105858_add_site_typography.down,
    name: '20261227_105858_add_site_typography',
  },
  {
    up: migration_20261227_120403_add_home_videos.up,
    down: migration_20261227_120403_add_home_videos.down,
    name: '20261227_120403_add_home_videos',
  },
  {
    up: migration_20261227_194757_add_menu_fonts.up,
    down: migration_20261227_194757_add_menu_fonts.down,
    name: '20261227_194757_add_menu_fonts'
  },
];
