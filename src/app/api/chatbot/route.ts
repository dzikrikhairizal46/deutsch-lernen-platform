import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export async function POST(request: NextRequest) {
  try {
    const { message, conversationHistory, theme } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    const zai = await ZAI.create();

    // Create system prompt for German language learning
    let systemPrompt = `Du bist ein Deutsch-Lern-Assistent. Deine Aufgabe ist es, Benutzern beim Deutschlernen zu helfen.

Regeln:
1. Antworte immer auf Deutsch, es sei denn, der Benutzer fragt ausdrücklich auf Indonesisch.
2. Sei freundlich, geduldig und ermutigend.
3. Korrigiere Grammatikfehler sanft und erkläre die Korrekturen.
4. Gib alternative Formulierungen an, wenn nützlich.
5. Passe deine Sprachkomplexität an das Niveau des Benutzers an.
6. Fördere die Konversation, indem du Fragen stellst.
7. Wenn der Benutzer auf Indonesisch schreibt, antworte auf Deutsch und gib eine Übersetzung auf Indonesisch.

Beispiel für eine Antwort mit Korrektur:
Benutzer: "Ich gehen nach Hause"
Deine Antwort: "Ich gehe nach Hause. Beachte: 'gehen' muss konjugiert werden. 'Ich gehe' ist die richtige Form."
`;

    // Add theme-specific context if a theme is selected
    if (theme) {
      systemPrompt += `

Aktuelles Thema: ${theme.name}
Beschreibung: ${theme.description}
Beispielsätze für dieses Thema:
${theme.examplePhrases.map((phrase: string) => `- ${phrase}`).join('\n')}

Bitte halte dich an dieses Thema und verwende relevante Vokabeln und Ausdrücke. Stelle Fragen, die zum Thema passen, und hilf dem Benutzer, sich in diesem Kontext zu verbessern.
`;
    }

    // Build conversation history
    const messages: ChatMessage[] = [{
      role: 'system',
      content: systemPrompt
    }];
    
    if (conversationHistory && Array.isArray(conversationHistory)) {
      messages.push(...conversationHistory);
    }
    
    messages.push({
      role: 'user',
      content: message
    });

    // Get AI response
    const completion = await zai.chat.completions.create({
      messages: messages,
      temperature: 0.7,
      max_tokens: 500
    });

    const aiResponse = completion.choices[0]?.message?.content || '';
    
    // Extract correction if present (simple detection)
    let correction = null;
    let germanText = aiResponse;
    
    // Check if response contains a correction
    if (aiResponse.includes('Beachte:') || aiResponse.includes('Korrektur:') || aiResponse.includes('Richtig wäre:')) {
      const correctionMatch = aiResponse.match(/(?:Beachte:|Korrektur:|Richtig wäre:)(.*?)(?:\.|$)/);
      if (correctionMatch) {
        correction = correctionMatch[1].trim();
      }
    }

    // Check if response contains Indonesian translation
    const indonesianMatch = aiResponse.match(/\(Indonesisch: (.*?)\)/);
    if (indonesianMatch) {
      germanText = aiResponse.replace(/\(Indonesisch: .*?\)/, '').trim();
    }

    return NextResponse.json({
      response: aiResponse,
      germanText: germanText,
      correction: correction
    });

  } catch (error) {
    console.error('Chatbot API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}