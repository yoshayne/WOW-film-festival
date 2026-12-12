import * as migration_20261204_005902_initial from './20261204_005902_initial';
import * as migration_20261204_013104_events from './20261204_013104_events';
import * as migration_20261204_014155_sponsors from './20261204_014155_sponsors';
import * as migration_20261204_014441_sponsors_mono from './20261204_014441_sponsors_mono';
import * as migration_20261204_014859_contact from './20261204_014859_contact';
import * as migration_20261204_015220_passes from './20261204_015220_passes';
import * as migration_20261204_015648_tiktok from './20261204_015648_tiktok';
import * as migration_20261204_020005_starter_pages from './20261204_020005_starter_pages';
import * as migration_20261204_020540_live_preview_autosave from './20261204_020540_live_preview_autosave';
import * as migration_20261204_023645_media_alt_optional from './20261204_023645_media_alt_optional';
import * as migration_20261204_025043_bucket_check from './20261204_025043_bucket_check';
import * as migration_20261204_034919_card_tag_patches from './20261204_034919_card_tag_patches';
import * as migration_20261204_035955_monologue_slam from './20261204_035955_monologue_slam';
import * as migration_20261205_122926_film_submissions from './20261205_122926_film_submissions';
import * as migration_20261205_160016_team_grid from './20261205_160016_team_grid';
import * as migration_20261206_003845_editable_pages from './20261206_003845_editable_pages';
import * as migration_20261212_191744_share_images from './20261212_191744_share_images';
import * as migration_20261212_231746_submissions_open_date from './20261212_231746_submissions_open_date';
import * as migration_20261212_233026_submissions_banner from './20261212_233026_submissions_banner';

export const migrations = [
  {
    up: migration_20261204_005902_initial.up,
    down: migration_20261204_005902_initial.down,
    name: '20261204_005902_initial',
  },
  {
    up: migration_20261204_013104_events.up,
    down: migration_20261204_013104_events.down,
    name: '20261204_013104_events',
  },
  {
    up: migration_20261204_014155_sponsors.up,
    down: migration_20261204_014155_sponsors.down,
    name: '20261204_014155_sponsors',
  },
  {
    up: migration_20261204_014441_sponsors_mono.up,
    down: migration_20261204_014441_sponsors_mono.down,
    name: '20261204_014441_sponsors_mono',
  },
  {
    up: migration_20261204_014859_contact.up,
    down: migration_20261204_014859_contact.down,
    name: '20261204_014859_contact',
  },
  {
    up: migration_20261204_015220_passes.up,
    down: migration_20261204_015220_passes.down,
    name: '20261204_015220_passes',
  },
  {
    up: migration_20261204_015648_tiktok.up,
    down: migration_20261204_015648_tiktok.down,
    name: '20261204_015648_tiktok',
  },
  {
    up: migration_20261204_020005_starter_pages.up,
    down: migration_20261204_020005_starter_pages.down,
    name: '20261204_020005_starter_pages',
  },
  {
    up: migration_20261204_020540_live_preview_autosave.up,
    down: migration_20261204_020540_live_preview_autosave.down,
    name: '20261204_020540_live_preview_autosave',
  },
  {
    up: migration_20261204_023645_media_alt_optional.up,
    down: migration_20261204_023645_media_alt_optional.down,
    name: '20261204_023645_media_alt_optional',
  },
  {
    up: migration_20261204_025043_bucket_check.up,
    down: migration_20261204_025043_bucket_check.down,
    name: '20261204_025043_bucket_check',
  },
  {
    up: migration_20261204_034919_card_tag_patches.up,
    down: migration_20261204_034919_card_tag_patches.down,
    name: '20261204_034919_card_tag_patches',
  },
  {
    up: migration_20261204_035955_monologue_slam.up,
    down: migration_20261204_035955_monologue_slam.down,
    name: '20261204_035955_monologue_slam',
  },
  {
    up: migration_20261205_122926_film_submissions.up,
    down: migration_20261205_122926_film_submissions.down,
    name: '20261205_122926_film_submissions',
  },
  {
    up: migration_20261205_160016_team_grid.up,
    down: migration_20261205_160016_team_grid.down,
    name: '20261205_160016_team_grid',
  },
  {
    up: migration_20261206_003845_editable_pages.up,
    down: migration_20261206_003845_editable_pages.down,
    name: '20261206_003845_editable_pages',
  },
  {
    up: migration_20261212_191744_share_images.up,
    down: migration_20261212_191744_share_images.down,
    name: '20261212_191744_share_images',
  },
  {
    up: migration_20261212_231746_submissions_open_date.up,
    down: migration_20261212_231746_submissions_open_date.down,
    name: '20261212_231746_submissions_open_date',
  },
  {
    up: migration_20261212_233026_submissions_banner.up,
    down: migration_20261212_233026_submissions_banner.down,
    name: '20261212_233026_submissions_banner'
  },
];
