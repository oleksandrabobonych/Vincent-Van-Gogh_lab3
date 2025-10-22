import React from 'react';
import styles from './Gallery.module.css';
import PageContainer from '../../components/layout/PageContainer/PageContainer';
import PaintingCard from '../../components/layout/PageContainer/PaintingCard/PaintingCard';

const galleryData = [ 
   
    { title: 'Площа Сен-П’єр на заході сонця', src: '/img/square_saint_pierre.jpg' }, 
    { title: 'Соняшники', src: '/img/sunflowers.jpg' }, 
    { title: 'Червоні виноградники в Арлі', src: '/img/red_vineyard.jpg' }, 
    { title: 'Італійка', src: '/img/italiana.jpg' }, 
    { title: 'П’єта', src: '/img/pieta.jpg' }, 
    { title: 'Нічна тераса кафе', src: '/img/cafe_terrace_at_night.jpg' }, 
    { title: 'Натюрморт з яблуками', src: '/img/still_life_grapes_apples.jpg' }, 
    { title: 'Зоряна ніч над Роною', src: '/img/starry_night_rhone.jpg' }, 
];

const GalleryPage = () => {
    return (
        <PageContainer>
            <h1 className={styles.title}>Галерея</h1>
            <section className={styles.galleryGrid}>
                {galleryData.map((painting, index) => (
                    <PaintingCard 
                        key={index} 
                        imageSrc={painting.src} 
                        title={painting.title} 
                        onClick={() => window.location.href=`/gallery/${index}` } 
                    />
                ))}
            </section>
        </PageContainer>
    );
};
export default GalleryPage;