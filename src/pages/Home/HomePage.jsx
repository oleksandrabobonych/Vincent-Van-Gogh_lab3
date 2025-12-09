import React from 'react';
import styles from './Home.module.css';
import Button from '../../components/ui/Button/Button';
import PageContainer from '../../components/layout/PageContainer/PageContainer';
import Portrait from '../../assets/images/van_gogh_portrait.jpg'; 
import { Link } from 'react-router-dom';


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
        <Link to="/Login" className={styles.navLink}>Логін</Link>
        <Link to="/details" className={styles.navLink}>Деталі</Link>
        <Link to="/timeline" className={styles.navLink}>Таймлайн</Link>
        <Link to="/quiz" className={styles.navLink}>Опитування</Link>
      </nav>

      <h2 className={styles.sectionTitle}>Найвідоміші картини</h2>
      
      <section className={styles.paintingsGrid}>
      </section>

      <div className={styles.viewAllWrapper}>
        <Link to="/gallery"><Button>Дивитися всі</Button></Link>
      </div>
    </PageContainer>

  );
};
export default HomePage;