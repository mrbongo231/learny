'use client';

import Link from 'next/link';
import { Column, Row, Heading, Text, Button, Card } from '@once-ui-system/core';
import Navbar from '@/components/Navbar';

const features = [
    {
        icon: '💬',
        title: 'AI Chat Tutor',
        description: 'Get instant help with homework questions. Our AI explains concepts step-by-step.',
        href: '/chat',
    },
    {
        icon: '📇',
        title: 'Smart Flashcards',
        description: 'Generate flashcards on any topic. Study smarter with AI-powered content.',
        href: '/flashcards',
    },
    {
        icon: '📝',
        title: 'Practice Quizzes',
        description: 'Test your knowledge with custom quizzes. Get instant feedback and improve.',
        href: '/quiz',
    },
];

export default function HomePage() {
    return (
        <Column fillWidth minHeight="100vh">
            <Navbar />

            {/* Hero Section */}
            <Column
                fillWidth
                flex={1}
                paddingX="32"
                paddingTop="80"
                paddingBottom="64"
                alignItems="center"
                justifyContent="center"
                gap="32"
            >
                <Column alignItems="center" gap="28" style={{ maxWidth: '720px', textAlign: 'center' }}>
                    {/* Badge */}
                    <Row
                        paddingX="20"
                        paddingY="10"
                        radius="full"
                        background="surface"
                        border="neutral-alpha-weak"
                        alignItems="center"
                        gap="8"
                    >
                        <Text variant="label-default-s" onBackground="accent-strong">
                            ✨ Powered by AI
                        </Text>
                    </Row>

                    {/* Main Heading */}
                    <Column gap="12">
                        <Heading variant="display-strong-xl">
                            Your AI-Powered
                        </Heading>
                        <Heading variant="display-strong-xl" onBackground="brand-strong">
                            Study Companion
                        </Heading>
                    </Column>

                    {/* Subheading */}
                    <Text
                        variant="body-default-l"
                        onBackground="neutral-weak"
                        style={{ maxWidth: '560px', lineHeight: 1.7 }}
                    >
                        Get instant homework help, create smart flashcards, and practice with
                        AI-generated quizzes. Learn faster and study smarter with LearnY.
                    </Text>

                    {/* CTA Buttons */}
                    <Row gap="16" marginTop="8">
                        <Link href="/chat" style={{ textDecoration: 'none' }}>
                            <Button variant="primary" size="l">
                                Start Learning →
                            </Button>
                        </Link>
                        <Link href="/flashcards" style={{ textDecoration: 'none' }}>
                            <Button variant="secondary" size="l">
                                Try Flashcards
                            </Button>
                        </Link>
                    </Row>
                </Column>
            </Column>

            {/* Features Section */}
            <Column
                fillWidth
                paddingX="32"
                paddingY="80"
                alignItems="center"
                gap="56"
                background="surface"
            >
                <Column alignItems="center" gap="16" style={{ textAlign: 'center' }}>
                    <Heading variant="display-strong-m">
                        Everything You Need to Succeed
                    </Heading>
                    <Text variant="body-default-l" onBackground="neutral-weak">
                        Powerful AI tools designed to help you learn better and faster.
                    </Text>
                </Column>

                <Row
                    gap="24"
                    wrap
                    justifyContent="center"
                    style={{ maxWidth: '1100px' }}
                >
                    {features.map((feature, index) => (
                        <Link
                            key={index}
                            href={feature.href}
                            style={{ textDecoration: 'none', flex: '1 1 320px', maxWidth: '360px' }}
                        >
                            <Card
                                fillWidth
                                padding="36"
                                radius="xl"
                                background="page"
                                border="neutral-alpha-weak"
                                style={{
                                    cursor: 'pointer',
                                    transition: 'all 0.25s ease',
                                    height: '100%',
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-4px)';
                                    e.currentTarget.style.borderColor = 'var(--brand-alpha-medium)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.borderColor = 'var(--neutral-alpha-weak)';
                                }}
                            >
                                <Column gap="20">
                                    <Text style={{ fontSize: '48px' }}>{feature.icon}</Text>
                                    <Heading variant="heading-strong-l">{feature.title}</Heading>
                                    <Text variant="body-default-m" onBackground="neutral-weak" style={{ lineHeight: 1.6 }}>
                                        {feature.description}
                                    </Text>
                                    <Row alignItems="center" gap="8" marginTop="8">
                                        <Text variant="label-strong-s" onBackground="brand-strong">
                                            Get started
                                        </Text>
                                        <Text onBackground="brand-strong">→</Text>
                                    </Row>
                                </Column>
                            </Card>
                        </Link>
                    ))}
                </Row>
            </Column>

            {/* Footer */}
            <Row
                fillWidth
                paddingX="32"
                paddingY="28"
                justifyContent="center"
                alignItems="center"
                style={{ borderTop: '1px solid var(--neutral-alpha-weak)' }}
            >
                <Text variant="body-default-s" onBackground="neutral-weak">
                    © 2026 LearnY. Built with ❤️ for students everywhere.
                </Text>
            </Row>
        </Column>
    );
}
