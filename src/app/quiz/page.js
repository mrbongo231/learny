'use client';

import { useState } from 'react';
import { Column, Row, Heading, Text, Button, Card, Input } from '@once-ui-system/core';
import Navbar from '@/components/Navbar';

const subjects = [
    'Math', 'Science', 'History', 'English', 'Geography',
    'Biology', 'Chemistry', 'Physics', 'Computer Science',
];

const difficulties = [
    { id: 'easy', label: 'Easy' },
    { id: 'medium', label: 'Medium' },
    { id: 'hard', label: 'Hard' },
];

export default function QuizPage() {
    const [topic, setTopic] = useState('');
    const [subject, setSubject] = useState('');
    const [difficulty, setDifficulty] = useState('medium');
    const [numQuestions, setNumQuestions] = useState(5);
    const [quiz, setQuiz] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [answers, setAnswers] = useState([]);
    const [showResults, setShowResults] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const generateQuiz = async () => {
        if (!topic.trim()) return;

        setIsLoading(true);
        try {
            const response = await fetch('/api/study-tools', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    type: 'quiz',
                    topic,
                    subject: subject || 'General',
                    difficulty,
                    numItems: numQuestions,
                }),
            });

            const data = await response.json();
            if (data.questions) {
                setQuiz(data.questions);
                setCurrentIndex(0);
                setAnswers([]);
                setShowResults(false);
                setSelectedAnswer(null);
            }
        } catch (error) {
            console.error('Error generating quiz:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const selectAnswer = (answer) => {
        if (selectedAnswer !== null) return;
        setSelectedAnswer(answer);
        setAnswers([...answers, { question: currentIndex, answer, correct: answer === quiz[currentIndex].correct }]);
    };

    const nextQuestion = () => {
        if (currentIndex < quiz.length - 1) {
            setCurrentIndex(currentIndex + 1);
            setSelectedAnswer(null);
        } else {
            setShowResults(true);
        }
    };

    const score = answers.filter(a => a.correct).length;
    const percentage = quiz.length > 0 ? Math.round((score / quiz.length) * 100) : 0;

    return (
        <Column fillWidth minHeight="100vh">
            <Navbar />

            <Column
                fillWidth
                flex={1}
                padding="48"
                gap="48"
                alignItems="center"
                justifyContent="center"
            >
                {/* Header */}
                <Column alignItems="center" gap="16" style={{ textAlign: 'center' }}>
                    <Heading variant="display-strong-l">
                        📝 Practice Quiz
                    </Heading>
                    <Text variant="body-default-l" onBackground="neutral-weak">
                        Test your knowledge with AI-generated quizzes on any topic.
                    </Text>
                </Column>

                {quiz.length === 0 ? (
                    /* Quiz Setup Form */
                    <Card
                        padding="48"
                        radius="xl"
                        background="surface"
                        border="neutral-alpha-weak"
                        style={{ width: '100%', maxWidth: '480px' }}
                    >
                        <Column gap="28">
                            {/* Topic Input */}
                            <Column gap="8">
                                <Text variant="label-strong-s" onBackground="neutral-weak">
                                    Topic *
                                </Text>
                                <Input
                                    id="quiz-topic"
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                    placeholder="e.g., World War II, Algebra, Climate Change..."
                                />
                            </Column>

                            {/* Subject Select */}
                            <Column gap="8">
                                <Text variant="label-strong-s" onBackground="neutral-weak">
                                    Subject
                                </Text>
                                <select
                                    value={subject}
                                    onChange={(e) => setSubject(e.target.value)}
                                    style={{
                                        width: '100%',
                                        padding: '14px 16px',
                                        borderRadius: '12px',
                                        border: '1px solid var(--neutral-alpha-medium)',
                                        background: 'var(--surface-background)',
                                        color: 'var(--neutral-on-background)',
                                        fontSize: '15px',
                                        cursor: 'pointer',
                                        outline: 'none',
                                    }}
                                >
                                    <option value="">Select a subject</option>
                                    {subjects.map((s) => (
                                        <option key={s} value={s}>{s}</option>
                                    ))}
                                </select>
                            </Column>

                            {/* Difficulty */}
                            <Column gap="12">
                                <Text variant="label-strong-s" onBackground="neutral-weak">
                                    Difficulty
                                </Text>
                                <Row gap="12" fillWidth>
                                    {difficulties.map((d) => (
                                        <Button
                                            key={d.id}
                                            variant={difficulty === d.id ? 'primary' : 'secondary'}
                                            size="m"
                                            style={{ flex: 1 }}
                                            onClick={() => setDifficulty(d.id)}
                                        >
                                            {d.label}
                                        </Button>
                                    ))}
                                </Row>
                            </Column>

                            {/* Number of Questions */}
                            <Column gap="12">
                                <Text variant="label-strong-s" onBackground="neutral-weak">
                                    Number of Questions
                                </Text>
                                <Row gap="12" fillWidth>
                                    {[5, 10, 15, 20].map((n) => (
                                        <Button
                                            key={n}
                                            variant={numQuestions === n ? 'primary' : 'secondary'}
                                            size="m"
                                            style={{ flex: 1 }}
                                            onClick={() => setNumQuestions(n)}
                                        >
                                            {n}
                                        </Button>
                                    ))}
                                </Row>
                            </Column>

                            {/* Submit Button */}
                            <Button
                                variant="primary"
                                size="l"
                                fillWidth
                                onClick={generateQuiz}
                                disabled={isLoading || !topic.trim()}
                                style={{ marginTop: '8px' }}
                            >
                                {isLoading ? 'Generating Quiz...' : 'Start Quiz'}
                            </Button>
                        </Column>
                    </Card>
                ) : showResults ? (
                    /* Results Card */
                    <Card
                        padding="56"
                        radius="xl"
                        background="surface"
                        border="neutral-alpha-weak"
                        style={{ width: '100%', maxWidth: '480px', textAlign: 'center' }}
                    >
                        <Column alignItems="center" gap="24">
                            <Text style={{ fontSize: '72px' }}>
                                {percentage >= 80 ? '🎉' : percentage >= 60 ? '👍' : '📚'}
                            </Text>
                            <Heading variant="display-strong-l">Quiz Complete!</Heading>
                            <Column alignItems="center" gap="8">
                                <Text variant="display-strong-xl" onBackground="brand-strong">
                                    {score}/{quiz.length}
                                </Text>
                                <Text variant="body-default-l" onBackground="neutral-weak">
                                    {percentage}% correct
                                </Text>
                            </Column>
                            <Text variant="body-default-m" onBackground="neutral-weak" style={{ maxWidth: '320px' }}>
                                {percentage >= 80 ? 'Excellent work! You really know your stuff!' :
                                    percentage >= 60 ? 'Good job! Keep studying to improve!' :
                                        'Keep practicing! Review the material and try again.'}
                            </Text>
                            <Button
                                variant="primary"
                                size="l"
                                onClick={() => {
                                    setQuiz([]);
                                    setTopic('');
                                    setAnswers([]);
                                    setShowResults(false);
                                }}
                                style={{ marginTop: '8px' }}
                            >
                                Start New Quiz
                            </Button>
                        </Column>
                    </Card>
                ) : (
                    /* Quiz Questions */
                    <Column gap="32" alignItems="center" style={{ width: '100%', maxWidth: '640px' }}>
                        {/* Progress Header */}
                        <Row fillWidth justifyContent="space-between" alignItems="center">
                            <Text variant="label-strong-s" onBackground="neutral-weak">
                                Question {currentIndex + 1} of {quiz.length}
                            </Text>
                            <Text variant="label-strong-s" onBackground="brand-strong">
                                Score: {score}/{answers.length}
                            </Text>
                        </Row>

                        {/* Progress Bar */}
                        <div style={{
                            width: '100%',
                            height: '6px',
                            backgroundColor: 'var(--neutral-alpha-weak)',
                            borderRadius: '3px',
                            overflow: 'hidden',
                        }}>
                            <div style={{
                                width: `${((currentIndex + 1) / quiz.length) * 100}%`,
                                height: '100%',
                                background: 'linear-gradient(90deg, var(--brand-solid-strong), var(--accent-solid-strong))',
                                borderRadius: '3px',
                                transition: 'width 0.3s ease',
                            }} />
                        </div>

                        {/* Question Card */}
                        <Card
                            padding="32"
                            radius="xl"
                            background="surface"
                            border="neutral-alpha-weak"
                            fillWidth
                        >
                            <Heading variant="heading-strong-l" style={{ lineHeight: 1.4 }}>
                                {quiz[currentIndex]?.question}
                            </Heading>
                        </Card>

                        {/* Answer Options */}
                        <Column gap="12" fillWidth>
                            {quiz[currentIndex]?.options.map((option, idx) => {
                                const isSelected = selectedAnswer === option;
                                const isCorrect = option === quiz[currentIndex].correct;
                                const showFeedback = selectedAnswer !== null;

                                let backgroundColor = 'var(--surface-background)';
                                let borderColor = 'var(--neutral-alpha-medium)';

                                if (showFeedback) {
                                    if (isCorrect) {
                                        backgroundColor = 'rgba(34, 197, 94, 0.15)';
                                        borderColor = 'rgba(34, 197, 94, 0.5)';
                                    } else if (isSelected && !isCorrect) {
                                        backgroundColor = 'rgba(239, 68, 68, 0.15)';
                                        borderColor = 'rgba(239, 68, 68, 0.5)';
                                    }
                                } else if (isSelected) {
                                    borderColor = 'var(--brand-solid-strong)';
                                }

                                return (
                                    <Card
                                        key={idx}
                                        padding="20"
                                        radius="l"
                                        onClick={() => selectAnswer(option)}
                                        style={{
                                            cursor: selectedAnswer === null ? 'pointer' : 'default',
                                            transition: 'all 0.2s ease',
                                            backgroundColor,
                                            border: `2px solid ${borderColor}`,
                                        }}
                                    >
                                        <Row gap="16" alignItems="center">
                                            <Column
                                                alignItems="center"
                                                justifyContent="center"
                                                style={{
                                                    width: '36px',
                                                    height: '36px',
                                                    borderRadius: '50%',
                                                    backgroundColor: 'var(--neutral-alpha-weak)',
                                                    fontWeight: 600,
                                                    fontSize: '14px',
                                                    flexShrink: 0,
                                                }}
                                            >
                                                {String.fromCharCode(65 + idx)}
                                            </Column>
                                            <Text variant="body-default-m" style={{ flex: 1 }}>{option}</Text>
                                            {showFeedback && isCorrect && (
                                                <Text style={{ color: 'rgb(34, 197, 94)', fontSize: '20px' }}>✓</Text>
                                            )}
                                            {showFeedback && isSelected && !isCorrect && (
                                                <Text style={{ color: 'rgb(239, 68, 68)', fontSize: '20px' }}>✗</Text>
                                            )}
                                        </Row>
                                    </Card>
                                );
                            })}
                        </Column>

                        {/* Next Button */}
                        {selectedAnswer !== null && (
                            <Button variant="primary" size="l" onClick={nextQuestion}>
                                {currentIndex < quiz.length - 1 ? 'Next Question →' : 'See Results'}
                            </Button>
                        )}
                    </Column>
                )}
            </Column>
        </Column>
    );
}
