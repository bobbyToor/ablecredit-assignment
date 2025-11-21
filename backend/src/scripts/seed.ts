import { db } from '../db';
import { registerUser } from '../services/authService';

const run = async () => {
  try {
    await registerUser('demo@ablecredit.com', 'password123');
    console.log('Seed user created: demo@ablecredit.com / password123');
  } catch (err) {
    console.error('Seed failed', err);
  } finally {
    await db.destroy();
  }
};

run();
