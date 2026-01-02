import '@once-ui-system/core/css/styles.css';
import '@once-ui-system/core/css/tokens.css';
import '@/resources/custom.css';

import classNames from "classnames";
import { fonts, style, dataStyle, effects } from "@/resources/once-ui.config";
import { Flex, Column, Background } from "@once-ui-system/core";
import { Providers } from '@/components/Providers';

export const metadata = {
  title: 'LearnY - AI Study Assistant',
  description: 'Your AI-powered study companion. Solve homework problems, generate flashcards, take quizzes, and ace your exams.',
  keywords: ['AI tutor', 'homework help', 'study assistant', 'flashcards', 'quiz generator'],
  authors: [{ name: 'LearnY' }],
  openGraph: {
    title: 'LearnY - AI Study Assistant',
    description: 'Your AI-powered study companion for homework help and learning.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <Flex
      suppressHydrationWarning
      as="html"
      lang="en"
      fillWidth
      className={classNames(
        fonts.heading.variable,
        fonts.body.variable,
        fonts.label.variable,
        fonts.code.variable,
      )}
    >
      <head>
        <script
          id="theme-init"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const root = document.documentElement;
                  const config = ${JSON.stringify({
              theme: style.theme,
              brand: style.brand,
              accent: style.accent,
              neutral: style.neutral,
              solid: style.solid,
              'solid-style': style.solidStyle,
              border: style.border,
              surface: style.surface,
              transition: style.transition,
              scaling: style.scaling,
              'viz-style': dataStyle.variant,
            })};
                  Object.entries(config).forEach(([key, value]) => {
                    root.setAttribute('data-' + key, value);
                  });
                  const savedTheme = localStorage.getItem('data-theme');
                  const resolvedTheme = savedTheme || config.theme;
                  root.setAttribute('data-theme', resolvedTheme);
                } catch (e) {
                  document.documentElement.setAttribute('data-theme', 'dark');
                }
              })();
            `,
          }}
        />
      </head>
      <Providers>
        <Column as="body" background="page" fillWidth margin="0" padding="0">
          <Background
            position="absolute"
            mask={{
              x: effects.mask.x,
              y: effects.mask.y,
              radius: effects.mask.radius,
              cursor: effects.mask.cursor,
            }}
            gradient={{
              display: effects.gradient.display,
              opacity: effects.gradient.opacity,
              x: effects.gradient.x,
              y: effects.gradient.y,
              width: effects.gradient.width,
              height: effects.gradient.height,
              tilt: effects.gradient.tilt,
              colorStart: effects.gradient.colorStart,
              colorEnd: effects.gradient.colorEnd,
            }}
            dots={{
              display: effects.dots.display,
              opacity: effects.dots.opacity,
              size: effects.dots.size,
              color: effects.dots.color,
            }}
          />
          {children}
        </Column>
      </Providers>
    </Flex>
  );
}
