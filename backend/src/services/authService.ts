import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../db';
import { config } from '../config';
import { AppError, ForbiddenException } from '../exceptions';
import { User } from '../types/user';

export async function registerUser(email: string, password: string) {
  const user = await db.transaction(async (trx) => {
    await trx.raw('SELECT pg_advisory_lock(1001)');

    const exists = await trx('users').where({ email }).first();
    if (exists) {
      throw new ForbiddenException('Email already registered');
    }

    // create new user
    const user: User = {
      id: uuidv4(),
      email,
      password_hash: await bcrypt.hash(password, 10),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    await trx('users').insert(user);
    return user;
  });

  return user;
}

export async function loginUser(email: string, password: string) {
  const user = await db<User>('users').where({ email }).first();
  if (!user) {
    throw new ForbiddenException('Invalid credentials');
  }

  // verify password
  const match = await bcrypt.compare(password, user.password_hash);
  if (!match) {
    throw new AppError('Invalid credentials', 401);
  }

  // generate JWT
  const token = jwt.sign({ id: user.id, email: user.email }, config.jwtSecret, {
    expiresIn: '100h',
  });
  return { token };
}
