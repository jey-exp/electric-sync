// This file is created with the suggesions made from out-dated docs.
// So it needs some up-to-date fix to work

import { electrify } from 'electric-sql';
import schema from '@/electric/schema';
import { DatabaseAdapter } from 'electric-sql/op-sqlite';

export const initElectric = async () => {
  const electric = await electrify(
    'local-postgres',
    schema,
    DatabaseAdapter,
    undefined,
    { url: 'ws://localhost:5133' }
  );
  return electric;
};
