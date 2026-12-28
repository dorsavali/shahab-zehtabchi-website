import * as migration_20261222_072838_initial from './20261222_072838_initial';
import * as migration_20261222_080112_add_media from './20261222_080112_add_media';
import * as migration_20261227_105858_add_site_typography from './20261227_105858_add_site_typography';
import * as migration_20261227_120403_add_home_videos from './20261227_120403_add_home_videos';
import * as migration_20261227_194757_add_menu_fonts from './20261227_194757_add_menu_fonts';
import * as migration_20261228_063409_add_works from './20261228_063409_add_works';
import * as migration_20261228_064744_add_work_categories_and_about from './20261228_064744_add_work_categories_and_about';
import * as migration_20261228_100741_add_work_display_images from './20261228_100741_add_work_display_images';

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
    name: '20261227_194757_add_menu_fonts',
  },
  {
    up: migration_20261228_063409_add_works.up,
    down: migration_20261228_063409_add_works.down,
    name: '20261228_063409_add_works',
  },
  {
    up: migration_20261228_064744_add_work_categories_and_about.up,
    down: migration_20261228_064744_add_work_categories_and_about.down,
    name: '20261228_064744_add_work_categories_and_about',
  },
  {
    up: migration_20261228_100741_add_work_display_images.up,
    down: migration_20261228_100741_add_work_display_images.down,
    name: '20261228_100741_add_work_display_images'
  },
];
