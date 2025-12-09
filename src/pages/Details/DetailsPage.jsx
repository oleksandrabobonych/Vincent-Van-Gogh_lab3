import React from 'react';
import styles from './Details.module.css';
import PageContainer from '../../components/layout/PageContainer/PageContainer';
import RedVineyard from '../../assets/images/red_vineyard.jpg'; 
import { Link } from 'react-router-dom'; 

const paintingDetails = { 
    title: "Червоні виноградники в Арлі",
    year: "1888",
    location: "Арлі",
    description: `Написана у 1888 році під час перебування в Арлі. Довгий час необґрунтовано вважалася єдиною проданою за життя художника його роботою. Картина написана під час перебування Ван Гога в містечку Арль на півдні Франції. У Ван Гога цей пейзаж набуває характеру притчі. Люди, що збирають урожай, стають символом життя, представленого художником як важкий щоденний труд.`,
    imageSrc: RedVineyard
};

const DetailsPage = () => {
    return (
        <PageContainer>
            {}
            <Link to="/" className={styles.backLink}>&#8592; На Головну</Link>

            <div className={styles.detailsContainer}>
                <div className={styles.imageSection}>
                    <img src={paintingDetails.imageSrc} alt={paintingDetails.title} className={styles.paintingImage} />
                </div>
                <div className={styles.textSection}>
                    <h1 className={styles.title}>{`«${paintingDetails.title}»`}</h1>
                    <p className={styles.description}>
                        {paintingDetails.description}
                    </p>
                </div>
            </div>
        </PageContainer>
    );
};
export default DetailsPage;