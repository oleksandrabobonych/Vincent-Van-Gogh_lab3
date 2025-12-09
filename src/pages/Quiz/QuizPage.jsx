import React, { useState } from 'react';
import styles from './Quiz.module.css';
import PageContainer from '../../components/layout/PageContainer/PageContainer';
import Button from '../../components/ui/Button/Button';
import { Link } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch.js';

const QuizPage = () => {
    const { data: questions, loading, error } = useFetch('quiz');

    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswerIndex, setSelectedAnswerIndex] = useState(null);
    const [score, setScore] = useState(0);
    const [showScore, setShowScore] = useState(false);

    if (loading) {
        return (
            <PageContainer>
                <Link to="/" className={styles.backLink}>&#8592; На Головну</Link>
                <div className={styles.quizBox}>
                   <p>Завантаження тесту...</p>
                </div>
            </PageContainer>
        );
    }

    if (error || !questions || questions.length === 0) {
        return (
            <PageContainer>
                <Link to="/" className={styles.backLink}>&#8592; На Головну</Link>
                <div className={styles.quizBox}>
                   <p style={{ color: 'red', textAlign: 'center' }}>
                       Помилка завантаження даних або тест порожній.
                   </p>
                </div>
            </PageContainer>
        );
    }

    const currentQuestion = questions[currentQuestionIndex];

    const handleAnswerClick = (index) => {
        if (selectedAnswerIndex === null) {
            setSelectedAnswerIndex(index);
            if (index === currentQuestion.correctAnswerIndex) {
                setScore(score + 1);
            }
        }
    };

    const handleNextClick = () => {
        const nextQuestion = currentQuestionIndex + 1;
        
        if (nextQuestion < questions.length) {
            setCurrentQuestionIndex(nextQuestion);
            setSelectedAnswerIndex(null);
        } else {
            setShowScore(true);
        }
    };
    const getOptionClass = (index) => {
        let className = styles.optionLabel;

        if (selectedAnswerIndex !== null) {
            if (index === currentQuestion.correctAnswerIndex) {
            
                className = `${className} ${styles.correctOption}`;
            } else if (index === selectedAnswerIndex) {
                className = `${className} ${styles.incorrectOption}`;
            }
        }
        return className;
    };

    return (
        <PageContainer>
            <Link to="/" className={styles.backLink}>&#8592; На Головну</Link>

            <div className={styles.quizBox}>
                {showScore ? (
                    
                    <div className={styles.scoreSection}>
                        <h2 className={styles.scoreTitle}>Ваш результат</h2>
                        <p className={styles.scoreText}>
                            Ви відповіли правильно на {score} з {questions.length} запитань!
                        </p>
                        <Button onClick={() => window.location.reload()}>
                            Спробувати ще раз
                        </Button>
                    </div>
                ) : (
                
                    <>
                        <p className={styles.questionCounter}>
                            Запитання {currentQuestionIndex + 1} / {questions.length}
                        </p>

                        <div className={styles.questionSection}>
                            <h2 className={styles.questionText}>{currentQuestion.question}</h2>

                            <div className={styles.options}>
                                {currentQuestion.options && currentQuestion.options.map((option, index) => (
                                    <label key={index} className={getOptionClass(index)}>
                                        <input
                                            type="radio"
                                            name={`q${currentQuestionIndex}`}
                                            className={styles.radioInput}
                                            checked={index === selectedAnswerIndex}
                                            disabled={selectedAnswerIndex !== null}
                                            onChange={() => handleAnswerClick(index)}
                                        /> 
                                        {option}
                                    </label>
                                ))}
                            </div>
                        </div>
                        
                        <div className={styles.buttonGroup}>
                            {selectedAnswerIndex !== null && (
                                <Button onClick={handleNextClick}>
                                    {currentQuestionIndex === questions.length - 1 ? 'Завершити' : 'Наступне запитання'}
                                </Button>
                            )}
                        </div>
                    </>
                )}
            </div>
        </PageContainer>
    );
};

export default QuizPage;