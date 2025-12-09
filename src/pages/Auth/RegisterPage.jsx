import React, { useState } from 'react';
import styles from './Login.module.css'; 
import PageContainer from '../../components/layout/PageContainer/PageContainer';
import Button from '../../components/ui/Button/Button';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';

const RegisterPage = () => {
  const { user, registerUser, loading, error } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    registerUser(email, password);
  };

  if (user) {
    return (
      <PageContainer>
        <div className={styles.loginBox}>
          <h1 className={styles.title}>Вітаємо!</h1>
          <p>Ви успішно зареєстровані як {user.email}</p>
          <Link to="/">
            <Button>Перейти на головну</Button>
          </Link>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Link to="/" className={styles.backLink}>&#8592; На Головну</Link>

      <div className={styles.loginBox}>
        <h1 className={styles.title}>Реєстрація</h1>
        
        <form className={styles.loginForm} onSubmit={handleSubmit}>
          <input 
            type="email" 
            placeholder="Введіть Email" 
            className={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          
          <input 
            type="password" 
            placeholder="Придумайте пароль (мін. 6 символів)" 
            className={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />
          
          {error && (
            <p style={{ color: 'red', margin: 0 }}>{error.message}</p>
          )}

          <Button disabled={loading}>
            {loading ? 'Реєстрація...' : 'Зареєструватися'}
          </Button>
        </form>

        <div style={{ marginTop: '20px', fontSize: '0.9rem' }}>
            Вже маєте акаунт? <Link to="/login" style={{color: '#ffc300'}}>Увійти</Link>
        </div>
      </div>
    </PageContainer>
  );
};

export default RegisterPage;