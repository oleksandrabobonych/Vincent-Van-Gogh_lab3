import React from 'react';
import styles from './Timeline.module.css';
import PageContainer from '../../components/layout/PageContainer/PageContainer';
import TimelineItem from '../../components/layout/PageContainer/TimelineItem/TimelineItem'; 

const timelineData = [
    { year: '1853', description: 'народився у Гроот-Зюндерт (Нідерланди).' },
    { year: '1869-1876', description: 'працював у художній фірмі, жив у Лондоні й Парижі.' },
    { year: '1876-1880', description: 'намагався стати священником, працював місіонером у шахтарському регіоні.' },
    { year: '1886-1888', description: 'почав малювати, створив «Їдців картоплі».' },
    { year: '1888-1889', description: 'жив у Парижі, познайомився з імпресіоністами, написав «Зоряну ніч».' },
    { year: '1889-1890', description: 'психіатрична лікарня в Сен-Ремі, експерименти з кольором.' },
    { year: '1890', description: 'останні місяці в Овер-сюр-Уаз, створив понад 70 картин; помер у віці 37 років.' }
];

const TimelinePage = () => {
    return (
        <PageContainer>
            <h1 className={styles.title}>Хронологія життя Вінсента Ван Гога</h1>
            <div className={styles.timelineContainer}>
                {timelineData.map((item, index) => (
                    <TimelineItem 
                        key={index} 
                        year={item.year} 
                        description={item.description} 
                        isLast={index === timelineData.length - 1} 
                    />
                ))}
            </div>
        </PageContainer>
    );
};
export default TimelinePage;