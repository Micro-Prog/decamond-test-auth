import type { RandomUser } from '@/types/user';

const USER_STORAGE_KEY = 'auth_user';

export const userStorage = {
  set: (user: RandomUser): void => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    }
  },
  
  get: (): RandomUser | null => {
    if (typeof window === 'undefined') return null;
    
    const stored = localStorage.getItem(USER_STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  },
  
  remove: (): void => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(USER_STORAGE_KEY);
    }
  },
};