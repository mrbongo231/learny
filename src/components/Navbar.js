'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Row, Text, Button, Icon } from '@once-ui-system/core';

const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/chat', label: 'AI Chat' },
    { href: '/flashcards', label: 'Flashcards' },
    { href: '/quiz', label: 'Quiz' },
];

export default function Navbar() {
    const pathname = usePathname();

    return (
        <Row
            as="nav"
            fillWidth
            paddingX="l"
            paddingY="s"
            justifyContent="space-between"
            alignItems="center"
            background="surface"
            style={{
                position: 'sticky',
                top: 0,
                zIndex: 100,
                borderBottom: '1px solid var(--neutral-alpha-weak)',
                backdropFilter: 'blur(16px)',
            }}
        >
            {/* Logo */}
            <Link href="/" style={{ textDecoration: 'none' }}>
                <Row alignItems="center" gap="8">
                    <Text variant="heading-strong-l" onBackground="brand-strong">
                        🎓 LearnY
                    </Text>
                </Row>
            </Link>

            {/* Navigation Links */}
            <Row gap="4" alignItems="center">
                {navLinks.map((link) => (
                    <Link key={link.href} href={link.href} style={{ textDecoration: 'none' }}>
                        <Button
                            variant={pathname === link.href ? 'primary' : 'tertiary'}
                            size="s"
                        >
                            {link.label}
                        </Button>
                    </Link>
                ))}
            </Row>
        </Row>
    );
}
