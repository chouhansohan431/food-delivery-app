import {DUMMY_USERS} from '../data/users';
import {User} from '../types/models';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface SignupPayload {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export const authService = {
  login: async ({email, password}: LoginPayload): Promise<User> => {
    const user = DUMMY_USERS.find(
      item => item.email.toLowerCase() === email.toLowerCase() && item.password === password,
    );

    if (!user) {
      throw new Error('Invalid email or password. Try emma@example.com / password1');
    }

    return user;
  },

  signup: async (payload: SignupPayload): Promise<User> => {
    const existingUser = DUMMY_USERS.find(
      item => item.email.toLowerCase() === payload.email.toLowerCase(),
    );

    if (existingUser) {
      throw new Error('User already exists with this email');
    }

    return {
      id: `usr-${Date.now()}`,
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      password: payload.password,
    };
  },
};
