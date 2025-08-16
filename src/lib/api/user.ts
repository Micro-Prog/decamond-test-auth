import type { RandomUserResponse } from '@/types/user';

export async function fetchRandomUser(): Promise<RandomUserResponse> {
  const response = await fetch('https://randomuser.me/api/?results=1&nat=us');
  
  if (!response.ok) {
    throw new Error('Failed to fetch user data');
  }
  
  return response.json();
}