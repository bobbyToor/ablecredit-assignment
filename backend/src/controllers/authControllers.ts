import { Request, Response } from 'express';
import { registerUser, loginUser } from '../services/authService';
import { controllerV1 } from './generalController';
import { BadRequestException } from '../exceptions';

export async function register(req: Request, res: Response) {
  return controllerV1(req, res, async () => {
    const { email, password } = req.body;
    if (!email || !password) {
      throw new BadRequestException('Email and password are required');
    }
    const user = await registerUser(email, password);
    return { status: 201, data: { user } };
  });
}

export async function login(req: Request, res: Response) {
  return controllerV1(req, res, async () => {
    const { email, password } = req.body;
    if (!email || !password) {
      throw new BadRequestException('Email and password are required');
    }
    const { token } = await loginUser(email, password);
    return { data: { token } };
  });
}
