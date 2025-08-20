import { InteractionManager } from 'react-native';

import { Storage } from '../../helpers/storage';

/**
 * Local storage for migrations only. Should not be exported.
 */
const storage = new Storage({ id: 'migrations' });

export type Migration = {
  name: string;
  migrate: () => Promise<void>;
  isDeferable: boolean;
};

/**
 * All migrations should be added here IN the ORDER in which we need them to
 * run.
 */
const migrations: Migration[] = [];
const runMigration = async ({ name, migrate }: Migration) => {
  console.log('Apply migration: ', name);
  await migrate();
  storage.set(name, new Date().toUTCString());
};

const runMigrations = async (migrations: Migration[]) => {
  for (const migration of migrations) {
    const migratedAt = storage.get(migration.name);

    if (!migratedAt) {
      if (migration.isDeferable) {
        InteractionManager.runAfterInteractions(() => runMigration(migration));
      } else {
        await runMigration(migration);
      }
    }
  }
};

/**
 * Run all migrations
 */
export async function migrate() {
  await runMigrations(migrations);
}
