
import React from 'react';
import styles from './Timeline.module.css';
import PageContainer from '../../components/layout/PageContainer/PageContainer';
import TimelineItem from '../../components/layout/PageContainer/TimelineItem/TimelineItem'; 
import { Link } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch.js';

const TimelinePage = () => {
    const { data: timelineData, loading, error } = useFetch('timeline');

    if (loading) {
        return (
            <PageContainer>
                <Link to="/" className={styles.backLink}>&#8592; На Головну</Link>
                <h1 className={styles.title}>Хронологія життя Вінсента Ван Гога</h1>
                <p style={{ color: 'white', textAlign: 'center', fontSize: '1.5rem' }}>Завантаження...</p>
            </PageContainer>
        );
    }

    if (error) {
        return (
            <PageContainer>
                <Link to="/" className={styles.backLink}>&#8592; На Головну</Link>
                <h1 className={styles.title}>Хронологія життя Вінсента Ван Гога</h1>
                <p style={{ color: 'red', textAlign: 'center', fontSize: '1.5rem' }}>
                    Помилка завантаження даних: {error.message}
                </p>
            </PageContainer>
        );
    }

  
    const sortedData = timelineData 
        ? [...timelineData].sort((a, b) => {
            const yearA = parseInt(String(a.year).substring(0, 4));
            const yearB = parseInt(String(b.year).substring(0, 4));
            return yearA - yearB;
        })
        : [];

    return (
        <PageContainer>
            <Link to="/" className={styles.backLink}>&#8592; На Головну</Link>

            <h1 className={styles.title}>Хронологія життя Вінсента Ван Гога</h1>
            
            <div className={styles.timelineContainer}>
               
                {sortedData.length > 0 ? (
                    sortedData.map((item, index) => (
                        <TimelineItem 
                            key={item.id}
                            year={item.year}
                            description={item.description}
                            isLast={index === sortedData.length - 1}
                        />
                    ))
                ) : (
                    <p style={{textAlign: 'center', color: 'white'}}>Даних немає</p>
                )}
            </div>
        </PageContainer>
    );
};

export default TimelinePage;