import React from 'react';
import styles from './PaintingModal.module.css';

const PaintingModal = ({ painting, onClose }) => {
    
   
    const handleContentClick = (e) => {
        e.stopPropagation();
    };

    return (
    
        <div className={styles.modalBackdrop} onClick={onClose}>
            
            {}
            <div className={styles.modalContent} onClick={handleContentClick}>
                
                {}
                <button className={styles.closeButton} onClick={onClose}>&times;</button>
                
                {}
                <div className={styles.imageWrapper}>
                    <img 
                        src={painting.src} 
                        alt={painting.title} 
                        className={styles.modalImage} 
                    />
                </div>
                
                {}
                <div className={styles.textWrapper}>
                    <h2 className={styles.modalTitle}>{painting.title}</h2>
                    <p className={styles.modalDescription}>{painting.description}</p>
                </div>

            </div>
        </div>
    );
};

export default PaintingModal;