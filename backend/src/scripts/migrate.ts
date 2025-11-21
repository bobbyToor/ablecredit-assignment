import { initTables, db } from '../db';

initTables()
  .then(() => {
    console.log('Init tables created');
  })
  .catch((err) => {
    console.error(err);
  })
  .finally(() => db.destroy());
