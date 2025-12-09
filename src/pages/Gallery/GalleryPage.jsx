import React, { useState } from 'react';
import styles from './Gallery.module.css';
import { Link } from 'react-router-dom';
import PageContainer from '../../components/layout/PageContainer/PageContainer';
import PaintingCard from '../../components/layout/PageContainer/PaintingCard/PaintingCard';
import PaintingModal from '../../components/layout/PaintingModal/PaintingModal'; 
import { useFetch } from '../../hooks/useFetch.js';

const GalleryPage = () => {

  const { data: galleryData, loading, error } = useFetch('gallery');
  
  const [selectedPainting, setSelectedPainting] = useState(null);

  if (loading) {
    return (
      <PageContainer>
        <Link to="/" className={styles.backLink}>&#8592; На Головну</Link>
        <h1 className={styles.title}>Галерея</h1>
        <p style={{ color: 'white', textAlign: 'center', fontSize: '1.5rem' }}>Завантаження...</p>
      </PageContainer>
    );
  }

  if (error) {
    return (
      <PageContainer>
        <Link to="/" className={styles.backLink}>&#8592; На Головну</Link>
        <h1 className={styles.title}>Галерея</h1>
        <p style={{ color: 'red', textAlign: 'center', fontSize: '1.5rem' }}>
          Помилка завантаження даних: {error.message}
        </p>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Link to="/" className={styles.backLink}>&#8592; На Головну</Link>

      <h1 className={styles.title}>Галерея</h1>
      
      <section className={styles.galleryGrid}>
      
        {galleryData && galleryData.map((painting) => (
          <div 
            key={painting.id} 
            className={styles.cardWrapper} 
            onClick={() => setSelectedPainting(painting)}
          >
            <PaintingCard 
              imageSrc={painting.src} 
              title={painting.title}
            />
          </div>
        ))}
      </section>

      {}
      {selectedPainting && (
        <PaintingModal 
            painting={selectedPainting} 
            onClose={() => setSelectedPainting(null)} 
        />
      )}
    </PageContainer>
  );
};

export default GalleryPage;