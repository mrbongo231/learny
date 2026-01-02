'use client';

import { useState } from 'react';
import { Column, Row, Heading, Text, Button, Card, Input } from '@once-ui-system/core';
import Navbar from '@/components/Navbar';

const subjects = [
    'Math', 'Science', 'History', 'English', 'Geography',
    'Biology', 'Chemistry', 'Physics', 'Computer Science',
    'Art', 'Music', 'Languages',
];

export default function FlashcardsPage() {
    const [topic, setTopic] = useState('');
    const [subject, setSubject] = useState('');
    const [numCards, setNumCards] = useState(5);
    const [flashcards, setFlashcards] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);

    const generateFlashcards = async () => {
        if (!topic.trim()) return;

        setIsLoading(true);
        try {
            const response = await fetch('/api/study-tools', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    type: 'flashcards',
                    topic,
                    subject: subject || 'General',
                    numItems: numCards,
                }),
            });

            const data = await response.json();
            if (data.flashcards) {
                setFlashcards(data.flashcards);
                setCurrentIndex(0);
                setIsFlipped(false);
            }
        } catch (error) {
            console.error('Error generating flashcards:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const nextCard = () => {
        setIsFlipped(false);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % flashcards.length);
        }, 150);
    };

    const prevCard = () => {
        setIsFlipped(false);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
        }, 150);
    };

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
                        📇 Smart Flashcards
                    </Heading>
                    <Text variant="body-default-l" onBackground="neutral-weak">
                        Generate AI-powered flashcards on any topic to enhance your learning.
                    </Text>
                </Column>

                {flashcards.length === 0 ? (
                    /* Generation Form */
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
                                    id="topic-input"
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                    placeholder="e.g., Photosynthesis, French Revolution, Calculus..."
                                />
                            </Column>

                            {/* Subject Select */}
                            <Column gap="8">
                                <Text variant="label-strong-s" onBackground="neutral-weak">
                                    Subject (Optional)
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

                            {/* Number of Cards */}
                            <Column gap="12">
                                <Text variant="label-strong-s" onBackground="neutral-weak">
                                    Number of Cards
                                </Text>
                                <Row gap="12" fillWidth>
                                    {[3, 5, 10, 15].map((n) => (
                                        <Button
                                            key={n}
                                            variant={numCards === n ? 'primary' : 'secondary'}
                                            size="m"
                                            style={{ flex: 1 }}
                                            onClick={() => setNumCards(n)}
                                        >
                                            {n}
                                        </Button>
                                    ))}
                                </Row>
                            </Column>

                            {/* Generate Button */}
                            <Button
                                variant="primary"
                                size="l"
                                fillWidth
                                onClick={generateFlashcards}
                                disabled={isLoading || !topic.trim()}
                                style={{ marginTop: '8px' }}
                            >
                                {isLoading ? 'Generating...' : 'Generate Flashcards'}
                            </Button>
                        </Column>
                    </Card>
                ) : (
                    /* Flashcard Display */
                    <Column gap="32" alignItems="center" style={{ width: '100%', maxWidth: '600px' }}>
                        {/* Progress */}
                        <Row gap="16" alignItems="center">
                            <Text variant="body-default-m" onBackground="neutral-weak">
                                Card {currentIndex + 1} of {flashcards.length}
                            </Text>
                            <Row gap="4">
                                {flashcards.map((_, i) => (
                                    <div
                                        key={i}
                                        style={{
                                            width: '8px',
                                            height: '8px',
                                            borderRadius: '50%',
                                            backgroundColor: i === currentIndex
                                                ? 'var(--brand-solid-strong)'
                                                : 'var(--neutral-alpha-weak)',
                                            transition: 'background-color 0.2s ease',
                                        }}
                                    />
                                ))}
                            </Row>
                        </Row>

                        {/* Flashcard */}
                        <div
                            onClick={() => setIsFlipped(!isFlipped)}
                            style={{
                                width: '100%',
                                height: '320px',
                                perspective: '1000px',
                                cursor: 'pointer',
                            }}
                        >
                            <div
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    position: 'relative',
                                    transformStyle: 'preserve-3d',
                                    transition: 'transform 0.6s ease',
                                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                                }}
                            >
                                {/* Front */}
                                <Card
                                    padding="48"
                                    radius="xl"
                                    background="surface"
                                    border="neutral-alpha-weak"
                                    style={{
                                        position: 'absolute',
                                        width: '100%',
                                        height: '100%',
                                        backfaceVisibility: 'hidden',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                >
                                    <Column alignItems="center" gap="20">
                                        <Text variant="label-strong-s" onBackground="brand-strong">
                                            QUESTION
                                        </Text>
                                        <Heading variant="heading-strong-l" align="center" style={{ lineHeight: 1.4 }}>
                                            {flashcards[currentIndex]?.front}
                                        </Heading>
                                        <Text variant="body-default-s" onBackground="neutral-weak" style={{ marginTop: '16px' }}>
                                            Click to reveal answer
                                        </Text>
                                    </Column>
                                </Card>

                                {/* Back */}
                                <Card
                                    padding="48"
                                    radius="xl"
                                    style={{
                                        position: 'absolute',
                                        width: '100%',
                                        height: '100%',
                                        backfaceVisibility: 'hidden',
                                        transform: 'rotateY(180deg)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        background: 'linear-gradient(135deg, var(--brand-background-strong) 0%, var(--accent-background-strong) 100%)',
                                        border: '2px solid var(--brand-alpha-medium)',
                                    }}
                                >
                                    <Column alignItems="center" gap="20">
                                        <Text variant="label-strong-s" onBackground="accent-strong">
                                            ANSWER
                                        </Text>
                                        <Heading variant="heading-strong-l" align="center" style={{ lineHeight: 1.4 }}>
                                            {flashcards[currentIndex]?.back}
                                        </Heading>
                                    </Column>
                                </Card>
                            </div>
                        </div>

                        {/* Navigation */}
                        <Row gap="16" alignItems="center">
                            <Button variant="secondary" size="m" onClick={prevCard}>
                                ← Previous
                            </Button>
                            <Button variant="secondary" size="m" onClick={nextCard}>
                                Next →
                            </Button>
                        </Row>

                        <Button
                            variant="tertiary"
                            size="s"
                            onClick={() => {
                                setFlashcards([]);
                                setTopic('');
                            }}
                        >
                            Generate New Cards
                        </Button>
                    </Column>
                )}
            </Column>
        </Column>
    );
}
