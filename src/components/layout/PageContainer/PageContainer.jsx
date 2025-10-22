import React from 'react';
import styles from './PageContainer.module.css';

const PageContainer = ({ children }) => {
  return (
    <div className={styles.pageBackground}>
      <div className={styles.contentWrapper}>
        {children}
      </div>
    </div>
  );
};
export default PageContainer;