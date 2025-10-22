import React from 'react';
import styles from './Login.module.css';
import PageContainer from '../../components/layout/PageContainer/PageContainer';
import Button from '../../components/ui/Button/Button';

const LoginPage = () => {
  return (
    <PageContainer>
      <div className={styles.loginBox}>
        <h1 className={styles.title}>Вхід до системи</h1>
        <form className={styles.loginForm}>
          <input type="text" placeholder="Логін" className={styles.input} />
          <input type="password" placeholder="Пароль" className={styles.input} />
          <Button type="submit" variant="primary">Увійти</Button>
        </form>
      </div>
    </PageContainer>
  );
};
export default LoginPage;