import * as migration_20251028_101414 from './20251028_101414';

export const migrations = [
  {
    up: migration_20251028_101414.up,
    down: migration_20251028_101414.down,
    name: '20251028_101414'
  },
];
