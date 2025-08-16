'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { RandomUser } from '@/types/user';
import { userStorage } from '@/lib/storage/user';
import { fetchRandomUser } from '@/lib/api/user';

export function useAuth() {
  const [user, setUser] = useState<RandomUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const storedUser = userStorage.get();
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  const login = async (): Promise<void> => {
    setIsLoading(true);
    try {
      const response = await fetchRandomUser();
      const userData = response.results[0];
      
      userStorage.set(userData);
      setUser(userData);
      router.push('/dashboard');
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = (): void => {
    userStorage.remove();
    setUser(null);
    router.push('/auth');
  };

  return {
    user,
    isLoading,
    login,
    logout,
    isAuthenticated: !!user,
  };
}
