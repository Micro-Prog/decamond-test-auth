'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AuthForm } from '@/components/forms/AuthForm/AuthForm';
import { Button } from '@/components/ui/button/Button';
import { userStorage } from '@/lib/storage/user';
import styles from './page.module.scss';

export default function AuthPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect if already authenticated
    const user = userStorage.get();
    if (user) {
      router.push('/dashboard');
    }
  }, [router]);

  const handleBackHome = () => {
    router.push('/');
  };

  return (
    <div className={styles.container}>
      <button className={styles.backButton} onClick={handleBackHome}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 12H5M12 19L5 12L12 5" />
        </svg>
        Back to Home
      </button>
      
      <div className={styles.authCard}>
        <div className={styles.header}>
          <h1 className={styles.title}>Welcome Back</h1>
          <p className={styles.subtitle}>Please sign in to your account</p>
        </div>
        
        <AuthForm />
      </div>
    </div>
  );
}