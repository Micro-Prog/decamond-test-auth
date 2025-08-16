'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button/Button';
import { userStorage } from '@/lib/storage/user';
import { useAuth } from '@/hooks/useAuth';
import type { RandomUser } from '@/types/user';
import styles from './page.module.scss';

export default function DashboardPage() {
  const [user, setUser] = useState<RandomUser | null>(null);
  const router = useRouter();
  const { logout } = useAuth();

  useEffect(() => {
    const userData = userStorage.get();
    if (!userData) {
      router.push('/auth');
    } else {
      setUser(userData);
    }
  }, [router]);

  if (!user) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Welcome to the Dashboard</h1>
        <Button 
          variant="outline" 
          onClick={logout}
          className={styles.logoutButton}
        >
          Logout
        </Button>
      </header>
      
      <main className={styles.main}>
        <div className={styles.welcomeCard}>
          <div className={styles.userInfo}>
            <img 
              src={user.picture.large} 
              alt={`${user.name.first} ${user.name.last}`}
              className={styles.avatar}
            />
            <div className={styles.details}>
              <h2 className={styles.userName}>
                {user.name.first} {user.name.last}
              </h2>
              <p className={styles.userEmail}>{user.email}</p>
              <p className={styles.userLocation}>
                {user.location.city}, {user.location.state}
              </p>
            </div>
          </div>
        </div>
        
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <h3>Username</h3>
            <p>{user.login.username}</p>
          </div>
          <div className={styles.statCard}>
            <h3>Phone</h3>
            <p>{user.phone}</p>
          </div>
          <div className={styles.statCard}>
            <h3>Age</h3>
            <p>{user.dob.age} years old</p>
          </div>
          <div className={styles.statCard}>
            <h3>Country</h3>
            <p>{user.location.country}</p>
          </div>
        </div>
      </main>
    </div>
  );
}