// LearnY Once UI Configuration
const baseURL = "https://learny.app";

// Import and set font
import { Inter } from "next/font/google";
import { JetBrains_Mono } from "next/font/google";

const heading = Inter({
    variable: "--font-heading",
    subsets: ["latin"],
    display: "swap",
});

const body = Inter({
    variable: "--font-body",
    subsets: ["latin"],
    display: "swap",
});

const label = Inter({
    variable: "--font-label",
    subsets: ["latin"],
    display: "swap",
});

const code = JetBrains_Mono({
    variable: "--font-code",
    subsets: ["latin"],
    display: "swap",
});

const fonts = {
    heading: heading,
    body: body,
    label: label,
    code: code,
};

// Style customization for LearnY
const style = {
    theme: "dark",
    neutral: "gray",
    brand: "violet",
    accent: "cyan",
    solid: "contrast",
    solidStyle: "flat",
    border: "playful",
    surface: "translucent",
    transition: "all",
    scaling: "100",
};

const dataStyle = {
    variant: "gradient",
    mode: "categorical",
    height: 24,
    axis: {
        stroke: "var(--neutral-alpha-weak)",
    },
    tick: {
        fill: "var(--neutral-on-background-weak)",
        fontSize: 11,
        line: false
    },
};

const effects = {
    mask: {
        cursor: false,
        x: 50,
        y: 0,
        radius: 100,
    },
    gradient: {
        display: true,
        x: 50,
        y: 0,
        width: 100,
        height: 100,
        tilt: 0,
        colorStart: "brand-background-strong",
        colorEnd: "static-transparent",
        opacity: 30,
    },
    dots: {
        display: true,
        size: "2",
        color: "brand-on-background-weak",
        opacity: 20,
    },
    lines: {
        display: false,
        color: "neutral-alpha-weak",
        opacity: 100,
        thickness: 1,
        angle: 45,
        size: "8",
    },
    grid: {
        display: false,
        color: "neutral-alpha-weak",
        opacity: 100,
        width: "2",
        height: "2",
    },
};

// metadata for pages
const meta = {
    home: {
        path: "/",
        title: "LearnY - AI Study Assistant",
        description: "Your intelligent study companion powered by AI. Get help with homework, create flashcards, take quizzes, and chat with an AI tutor.",
        image: "/og-image.jpg",
        robots: "index,follow",
    },
};

// schema data
const schema = {
    type: "WebApplication",
    name: "LearnY",
    description: meta.home.description,
};

export { baseURL, fonts, style, meta, schema, effects, dataStyle };
