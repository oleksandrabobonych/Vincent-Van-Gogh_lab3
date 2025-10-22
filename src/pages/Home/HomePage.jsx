import React from 'react';
import styles from './Home.module.css';
import Button from '../../components/ui/Button/Button';
import PageContainer from '../../components/layout/PageContainer/PageContainer';
import Portrait from '../../assets/images/van_gogh_portrait.jpg'; 


const HomePage = () => {
  return (
    <PageContainer>
      <header className={styles.header}>
        <img src={Portrait} alt="Портрет Ван Гога" className={styles.portrait} />
        <p className={styles.quote}>
          "Нормальність — це асфальтована дорога: по ній зручно йти, але квіти на ній не ростуть"
        </p>
      </header>

      <nav className={styles.mainNav}>
        <a href="/Login" className={styles.navLink}>Логін</a>
        <a href="/details" className={styles.navLink}>Деталі</a>
        <a href="/timeline" className={styles.navLink}>Таймлайн</a>
        <a href="/quiz" className={styles.navLink}>Опитування</a>
      </nav>

      <h2 className={styles.sectionTitle}>Найвідоміші картини</h2>
      
      <section className={styles.paintingsGrid}>
        {} 
      </section>

      <div className={styles.viewAllWrapper}>
        <Button onClick={() => window.location.href='/gallery'}>Дивитися всі</Button>
      </div>
    </PageContainer>

  );
};
export default HomePage;