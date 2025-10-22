import React from 'react';
import styles from './Quiz.module.css';
import PageContainer from '../../components/layout/PageContainer/PageContainer';
import Button from '../../components/ui/Button/Button';

const QuizPage = () => {
    const question = { text: "У якій країні народився Вінсент ван Гог?", options: ['а) Франція', 'б) Нідерланди', 'в) Бельгія', 'г) Італія'] };
    
    return (
        <PageContainer>
            <div className={styles.quizBox}>
                <p className={styles.questionCounter}>Запитання 1/5</p>
                <h2 className={styles.introText}>Пройдіть невеличке опитування про Вінсент ван Гога</h2>
                
                <div className={styles.questionSection}>
                    <p className={styles.questionText}>1. {question.text}</p>
                    <div className={styles.options}>
                        {question.options.map((option, index) => (
                            <label key={index} className={styles.optionLabel}>
                                <input type="radio" name="q1" value={option.charAt(0)} className={styles.radioInput} /> {option}
                            </label>
                        ))}
                    </div>
                </div>
                
                <div className={styles.buttonGroup}>
                    <Button variant="secondary">Назад</Button>
                    <Button variant="primary">Наступне запитання</Button> {/* <-- ВИПРАВЛЕНО: додано закриваючу лапку */}
                </div>
            </div>
        </PageContainer>
    );
};
export default QuizPage;