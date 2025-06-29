// import { generateText } from 'ai';
// import { openai } from '@ai-sdk/openai';

// export async function GET() {
//   const prompt = `Create a list of three open-ended and engaging questions formatted as a single string. Each question should be separated by '||'. These questions are for an anonymous social messaging platform, like Qooh.me, and should be suitable for a diverse audience. Avoid personal or sensitive topics, focusing instead on universal themes that encourage friendly interaction. For example, your output should be structured like this: 'What’s a hobby you’ve recently started?||If you could have dinner with any historical figure, who would it be?||What’s a simple thing that makes you happy?'. Ensure the questions are intriguing, foster curiosity, and contribute to a positive and welcoming conversational environment.`;

//   try {
//     const { text } = await generateText({
//       model: openai('gpt-3.5-turbo'),
//       system: 'You are a helpful assistant.',
//       prompt,
//     });

//     return Response.json({ text });
//   } catch (error) {
//     console.error('Generation failed:', error);
//     return Response.json({ error: 'Something went wrong' }, { status: 500 });
//   }
// }


import { generateText } from 'ai';
import { google } from '@ai-sdk/google'; // ✅ Gemini provider

export async function POST() {
  const prompt = `Create a list of three open-ended and engaging questions formatted as a single string. Each question should be separated by '||'. These questions are for an anonymous social messaging platform, like Qooh.me, and should be suitable for a diverse audience. Avoid personal or sensitive topics, focusing instead on universal themes that encourage friendly interaction. For example, your output should be structured like this: 'What’s a hobby you’ve recently started?||If you could have dinner with any historical figure, who would it be?||What’s a simple thing that makes you happy?'. Ensure the questions are intriguing, foster curiosity, and contribute to a positive and welcoming conversational environment.`;

  try {
    const { text } = await generateText({
      model: google('models/gemini-2.5-flash'), // ✅ Gemini model name
      system: 'You are a helpful assistant.',
      prompt,
    });

    return Response.json({ text });
  } catch (error) {
    console.error('Generation failed:', error);
    return Response.json({ error: 'Something went wrong' }, { status: 500 });
  }
}
