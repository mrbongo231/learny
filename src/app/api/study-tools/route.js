import { groq } from '@ai-sdk/groq';
import { generateText } from 'ai';

export const runtime = 'edge';

export async function POST(req) {
    try {
        const { type, topic, content, difficulty, count } = await req.json();

        let prompt = '';
        let formatInstructions = '';

        if (type === 'flashcards') {
            prompt = `Create ${count || 5} flashcards about: "${topic || content}"

Each flashcard should have a clear, concise question/term on the front and a comprehensive answer/definition on the back.`;

            formatInstructions = `
Return ONLY a valid JSON array with this exact structure:
[
  { "front": "question or term", "back": "answer or definition" }
]
Do not include any text before or after the JSON array.`;

        } else if (type === 'quiz') {
            prompt = `Create a ${count || 5} question quiz about: "${topic || content}"
Difficulty level: ${difficulty || 'medium'}

Create multiple choice questions with 4 options each. Only one option should be correct.`;

            formatInstructions = `
Return ONLY a valid JSON array with this exact structure:
[
  {
    "question": "the question text",
    "options": ["option A", "option B", "option C", "option D"],
    "correctIndex": 0,
    "explanation": "brief explanation of why this answer is correct"
  }
]
Do not include any text before or after the JSON array.`;

        } else if (type === 'summarize') {
            prompt = `Summarize the following content into clear, organized key points:

${content}`;

            formatInstructions = `
Return ONLY a valid JSON object with this exact structure:
{
  "title": "Topic Title",
  "keyPoints": ["point 1", "point 2", "point 3"],
  "summary": "A 2-3 sentence overall summary"
}
Do not include any text before or after the JSON object.`;
        }

        const result = await generateText({
            model: groq('llama-3.3-70b-versatile'),
            prompt: prompt + '\n\n' + formatInstructions,
        });

        // Parse the JSON response
        const jsonMatch = result.text.match(/\[[\s\S]*\]|\{[\s\S]*\}/);
        if (!jsonMatch) {
            throw new Error('Invalid JSON response from AI');
        }

        const data = JSON.parse(jsonMatch[0]);

        return new Response(JSON.stringify({ data }), {
            headers: { 'Content-Type': 'application/json' },
        });

    } catch (error) {
        console.error('Study tools API error:', error);
        return new Response(
            JSON.stringify({ error: 'Failed to generate content' }),
            { status: 500, headers: { 'Content-Type': 'application/json' } }
        );
    }
}
