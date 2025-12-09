import React, { useState } from 'react';
import styles from './Login.module.css';
import PageContainer from '../../components/layout/PageContainer/PageContainer';
import Button from '../../components/ui/Button/Button';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';

const LoginPage = () => {
  const { user, loginUser, logoutUser, loading, error } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    loginUser(email, password);
  };

  if (user) {
    return (
      <PageContainer>
        <Link to="/" className={styles.backLink}>&#8592; На Головну</Link>
        <div className={styles.loginBox}>
          <h1 className={styles.title}>Вітаємо!</h1>
          <p style={{ marginBottom: '30px' }}>Ви увійшли як <strong>{user.email}</strong></p>
          
          {}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <Link to="/">
                 <Button>Перейти на головну</Button>
              </Link>
              
              {}
              <Button onClick={logoutUser}>
                 Вийти з акаунту
              </Button>
          </div>

        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Link to="/" className={styles.backLink}>&#8592; На Головну</Link>

      <div className={styles.loginBox}>
        <h1 className={styles.title}>Вхід</h1>
        
        <form className={styles.loginForm} onSubmit={handleSubmit}>
          <input 
            type="email" 
            placeholder="Email" 
            className={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          
          <input 
            type="password" 
            placeholder="Пароль" 
            className={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <p style={{ color: 'red', margin: 0 }}>
                {error.message || "Сталася помилка"}
            </p>
          )}

          <Button disabled={loading}>
            {loading ? 'Вхід...' : 'Увійти'}
          </Button>
        </form>

        <div style={{ marginTop: '20px', fontSize: '0.9rem' }}>
            Немає акаунту? <Link to="/register" style={{color: '#ffc300', fontWeight: 'bold'}}>Зареєструватися</Link>
        </div>

      </div>
    </PageContainer>
  );
};

export default LoginPage;