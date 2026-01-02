'use client';

import { useState, useRef, useEffect } from 'react';
import { Column, Row, Heading, Text, Button, Card, Input } from '@once-ui-system/core';
import Navbar from '@/components/Navbar';

const subjects = [
    { id: 'math', icon: '🔢', name: 'Math' },
    { id: 'science', icon: '🧪', name: 'Science' },
    { id: 'history', icon: '📖', name: 'History' },
    { id: 'english', icon: '📚', name: 'English' },
    { id: 'languages', icon: '🗣️', name: 'Languages' },
    { id: 'coding', icon: '💻', name: 'Coding' },
    { id: 'general', icon: '🎯', name: 'General' },
];

export default function ChatPage() {
    const [selectedSubject, setSelectedSubject] = useState('general');
    const [inputValue, setInputValue] = useState('');
    const [messages, setMessages] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const sendMessage = async (content) => {
        if (!content.trim()) return;

        const userMessage = { id: Date.now(), role: 'user', content };
        const newMessages = [...messages, userMessage];
        setMessages(newMessages);
        setIsLoading(true);

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    messages: newMessages.map(m => ({ role: m.role, content: m.content })),
                    subject: selectedSubject
                }),
            });

            if (!response.ok) throw new Error('Failed to get response');

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let assistantContent = '';
            const assistantMessageId = Date.now() + 1;

            setMessages(prev => [...prev, { id: assistantMessageId, role: 'assistant', content: '' }]);

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                const chunk = decoder.decode(value);
                assistantContent += chunk;

                setMessages(prev => prev.map(m =>
                    m.id === assistantMessageId
                        ? { ...m, content: assistantContent }
                        : m
                ));
            }
        } catch (error) {
            console.error('Chat error:', error);
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                role: 'assistant',
                content: 'Sorry, I encountered an error. Please try again.'
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;
        const message = inputValue;
        setInputValue('');
        await sendMessage(message);
    };

    return (
        <Column fillWidth minHeight="100vh">
            <Navbar />

            <Row fillWidth flex={1} style={{ height: 'calc(100vh - 60px)' }}>
                {/* Sidebar */}
                <Column
                    padding="24"
                    gap="32"
                    background="surface"
                    style={{
                        width: '280px',
                        borderRight: '1px solid var(--neutral-alpha-weak)',
                        overflowY: 'auto',
                        flexShrink: 0,
                    }}
                >
                    {/* Subject Selection */}
                    <Column gap="16">
                        <Text variant="label-strong-s" onBackground="neutral-weak">
                            SELECT SUBJECT
                        </Text>
                        <Column gap="6">
                            {subjects.map((subject) => (
                                <Button
                                    key={subject.id}
                                    variant={selectedSubject === subject.id ? 'primary' : 'tertiary'}
                                    size="m"
                                    fillWidth
                                    justifyContent="flex-start"
                                    onClick={() => setSelectedSubject(subject.id)}
                                    style={{ paddingLeft: '16px' }}
                                >
                                    <Row gap="12" alignItems="center">
                                        <span style={{ fontSize: '18px' }}>{subject.icon}</span>
                                        <Text>{subject.name}</Text>
                                    </Row>
                                </Button>
                            ))}
                        </Column>
                    </Column>

                    {/* Tips */}
                    <Column gap="16">
                        <Text variant="label-strong-s" onBackground="neutral-weak">
                            QUICK TIPS
                        </Text>
                        <Card padding="16" radius="l" background="page" border="neutral-alpha-weak">
                            <Row gap="12" alignItems="flex-start">
                                <Text style={{ fontSize: '20px' }}>💡</Text>
                                <Text variant="body-default-s" onBackground="neutral-weak" style={{ lineHeight: 1.5 }}>
                                    Be specific in your questions for better answers!
                                </Text>
                            </Row>
                        </Card>
                        <Card padding="16" radius="l" background="page" border="neutral-alpha-weak">
                            <Row gap="12" alignItems="flex-start">
                                <Text style={{ fontSize: '20px' }}>📝</Text>
                                <Text variant="body-default-s" onBackground="neutral-weak" style={{ lineHeight: 1.5 }}>
                                    Describe your homework problems in detail.
                                </Text>
                            </Row>
                        </Card>
                    </Column>
                </Column>

                {/* Chat Area */}
                <Column flex={1} fillWidth style={{ minWidth: 0 }}>
                    {/* Messages */}
                    <Column
                        flex={1}
                        padding="32"
                        gap="20"
                        style={{ overflowY: 'auto' }}
                    >
                        {messages.length === 0 ? (
                            <Column
                                flex={1}
                                justifyContent="center"
                                alignItems="center"
                                gap="28"
                            >
                                <Text style={{ fontSize: '72px' }}>🎓</Text>
                                <Heading variant="heading-strong-l">
                                    Welcome to LearnY Chat!
                                </Heading>
                                <Text variant="body-default-m" onBackground="neutral-weak">
                                    Ask me anything about {subjects.find(s => s.id === selectedSubject)?.name || 'any subject'}.
                                </Text>
                                <Row gap="12" wrap style={{ justifyContent: 'center', maxWidth: '600px' }}>
                                    {[
                                        'Explain the Pythagorean theorem',
                                        'What causes photosynthesis?',
                                        'Help me understand WWII',
                                        'How to solve quadratic equations?'
                                    ].map((suggestion, i) => (
                                        <Button
                                            key={i}
                                            variant="secondary"
                                            size="s"
                                            onClick={() => sendMessage(suggestion)}
                                        >
                                            {suggestion}
                                        </Button>
                                    ))}
                                </Row>
                            </Column>
                        ) : (
                            messages.map((message) => (
                                <Row
                                    key={message.id}
                                    gap="16"
                                    alignItems="flex-start"
                                    style={{
                                        flexDirection: message.role === 'user' ? 'row-reverse' : 'row',
                                    }}
                                >
                                    {/* Avatar */}
                                    <Column
                                        alignItems="center"
                                        justifyContent="center"
                                        style={{
                                            width: '44px',
                                            height: '44px',
                                            borderRadius: '50%',
                                            background: message.role === 'user'
                                                ? 'linear-gradient(135deg, var(--brand-solid-strong), var(--brand-solid-medium))'
                                                : 'linear-gradient(135deg, var(--accent-solid-strong), var(--accent-solid-medium))',
                                            fontSize: '22px',
                                            flexShrink: 0,
                                        }}
                                    >
                                        {message.role === 'user' ? '👤' : '🤖'}
                                    </Column>

                                    {/* Message Bubble */}
                                    <Card
                                        padding="20"
                                        radius="l"
                                        background={message.role === 'user' ? 'brand-weak' : 'surface'}
                                        border="neutral-alpha-weak"
                                        style={{ maxWidth: '70%' }}
                                    >
                                        <Column gap="8">
                                            <Text
                                                variant="label-strong-s"
                                                onBackground={message.role === 'user' ? 'brand-strong' : 'accent-strong'}
                                            >
                                                {message.role === 'user' ? 'You' : 'LearnY'}
                                            </Text>
                                            <Text variant="body-default-m" style={{ whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>
                                                {message.content}
                                            </Text>
                                        </Column>
                                    </Card>
                                </Row>
                            ))
                        )}

                        {/* Loading */}
                        {isLoading && messages[messages.length - 1]?.role !== 'assistant' && (
                            <Row gap="16" alignItems="flex-start">
                                <Column
                                    alignItems="center"
                                    justifyContent="center"
                                    style={{
                                        width: '44px',
                                        height: '44px',
                                        borderRadius: '50%',
                                        background: 'linear-gradient(135deg, var(--accent-solid-strong), var(--accent-solid-medium))',
                                        fontSize: '22px',
                                    }}
                                >
                                    🤖
                                </Column>
                                <Card padding="20" radius="l" background="surface" border="neutral-alpha-weak">
                                    <Row gap="6">
                                        {[0, 1, 2].map((i) => (
                                            <div
                                                key={i}
                                                style={{
                                                    width: '8px',
                                                    height: '8px',
                                                    borderRadius: '50%',
                                                    backgroundColor: 'var(--neutral-on-background-weak)',
                                                    animation: `pulse 1.4s ease-in-out ${i * 0.2}s infinite`,
                                                }}
                                            />
                                        ))}
                                    </Row>
                                </Card>
                            </Row>
                        )}
                        <div ref={messagesEndRef} />
                    </Column>

                    {/* Input Area */}
                    <Row
                        as="form"
                        fillWidth
                        padding="24"
                        gap="16"
                        background="surface"
                        style={{ borderTop: '1px solid var(--neutral-alpha-weak)' }}
                        onSubmit={handleFormSubmit}
                    >
                        <Input
                            id="chat-input"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Ask a question..."
                            disabled={isLoading}
                            style={{ flex: 1 }}
                        />
                        <Button
                            type="submit"
                            variant="primary"
                            size="m"
                            disabled={isLoading || !inputValue.trim()}
                        >
                            {isLoading ? '...' : 'Send →'}
                        </Button>
                    </Row>
                </Column>
            </Row>

            {/* Inline styles for animation */}
            <style jsx global>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.1); }
        }
      `}</style>
        </Column>
    );
}
