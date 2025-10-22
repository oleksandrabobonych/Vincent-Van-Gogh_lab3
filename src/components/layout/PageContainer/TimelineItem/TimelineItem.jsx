import React from 'react';
import styles from './TimelineItem.module.css';

const TimelineItem = ({ year, description, isLast = false }) => {
  return (
    <div className={styles.itemContainer}>
      <div className={styles.year}>{year}</div>
      <div className={styles.dot}></div> 
      {/* Лінія з'єднує всі елементи, крім останнього */}
      {!isLast && <div className={styles.connectorLine}></div>}
      <p className={styles.description}>{description}</p>
    </div>
  );
};
export default TimelineItem;