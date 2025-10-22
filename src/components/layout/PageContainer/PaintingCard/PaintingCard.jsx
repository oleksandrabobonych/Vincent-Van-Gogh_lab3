import React from 'react';
import styles from './PaintingCard.module.css';

const PaintingCard = ({ imageSrc, title, onClick }) => {
  return (
    <div className={styles.cardContainer} onClick={onClick}>
      <div className={styles.imageWrapper}>
        <img src={imageSrc} alt={title} className={styles.paintingImage} />
      </div>
      <p className={styles.paintingTitle}>{title}</p>
    </div>
  );
};
export default PaintingCard;