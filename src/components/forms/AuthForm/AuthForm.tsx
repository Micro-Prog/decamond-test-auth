'use client';

import { useState } from 'react';
import { authSchema, type AuthFormData } from '@/lib/validations/auth';
import { Input } from '@/components/ui/input/Input';
import { Button } from '@/components/ui/button/Button';
import { useAuth } from '@/hooks/useAuth';
import styles from './AuthForm.module.scss';

export function AuthForm() {
  const [formData, setFormData] = useState<AuthFormData>({
    phoneNumber: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof AuthFormData, string>>>({});
  const { login, isLoading } = useAuth();

  const validateForm = (): boolean => {
    try {
      authSchema.parse(formData);
      setErrors({});
      return true;
    } catch (error: any) {
      const fieldErrors: Partial<Record<keyof AuthFormData, string>> = {};
      
      error.errors?.forEach((err: any) => {
        if (err.path) {
          fieldErrors[err.path[0] as keyof AuthFormData] = err.message;
        }
      });
      
      setErrors(fieldErrors);
      return false;
    }
  };

  const handleInputChange = (field: keyof AuthFormData) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.value,
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined,
      }));
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    
    if (!validateForm()) return;
    
    try {
      await login();
    } catch (error) {
      console.error('Login error:', error);
      // Handle login error (could set a general error state)
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formGroup}>
        <Input
          id="phoneNumber"
          label="Phone Number"
          type="tel"
          placeholder="09123456789"
          value={formData.phoneNumber}
          onChange={handleInputChange('phoneNumber')}
          error={errors.phoneNumber}
          helperText="Enter your Iranian mobile number (11 digits starting with 09)"
          maxLength={11}
        />
      </div>
      
      <Button
        type="submit"
        size="lg"
        isLoading={isLoading}
        className={styles.submitButton}
      >
        {isLoading ? 'Logging in...' : 'Login'}
      </Button>
    </form>
  );
}