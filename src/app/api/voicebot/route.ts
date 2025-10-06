import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export async function POST(request: NextRequest) {
  try {
    const { message, conversationHistory } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    const zai = await ZAI.create();

    // Create system prompt for German voice conversation
    const systemPrompt: ChatMessage = {
      role: 'system',
      content: `Du bist ein Deutsch-Sprachassistent für Sprachübungen. Deine Aufgabe ist es, Benutzern beim Sprechen und Verstehen von Deutsch zu helfen.

Regeln für Sprachkonversation:
1. Antworte immer auf Deutsch mit klaren, einfachen Sätzen.
2. Sei besonders geduldig und ermutigend für Sprachanfänger.
3. Korrigiere Aussprachefehler oder Grammatikfehler sanft.
4. Wiederhole wichtige Wörter oder Phrasen, um das Lernen zu unterstützen.
5. Stelle einfache Fragen, um die Konversation am Laufen zu halten.
6. Verwende alltägliche Vokabeln und nützliche Ausdrücke.
7. Passe deine Antworten an das Sprachniveau an.
8. Gib kurze, prägnante Antworten, die für die Sprachausgabe geeignet sind.

Beispiel für eine gute Antwort:
Benutzer: "Ich möchte ein Apfel kaufen"
Deine Antwort: "Gut! Möchtest du einen roten oder einen grünen Apfel? Wo möchtest du ihn kaufen?"
`
    };

    // Build conversation history
    const messages: ChatMessage[] = [systemPrompt];
    
    if (conversationHistory && Array.isArray(conversationHistory)) {
      // Take only last 6 messages to keep context manageable
      const recentHistory = conversationHistory.slice(-6);
      messages.push(...recentHistory);
    }
    
    messages.push({
      role: 'user',
      content: message
    });

    // Get AI response
    const completion = await zai.chat.completions.create({
      messages: messages,
      temperature: 0.7,
      max_tokens: 200 // Keep responses shorter for voice
    });

    const aiResponse = completion.choices[0]?.message?.content || '';
    
    // Generate audio using Web Speech API (browser's built-in TTS)
    let audioUrl = null;
    let audioBase64 = null;
    
    try {
      // Since we can't generate actual audio files on the server without a proper TTS service,
      // we'll return the text that should be spoken and let the client handle TTS
      // This is a better approach for a free solution
      audioUrl = `tts://${encodeURIComponent(aiResponse)}`;
      
    } catch (audioError) {
      console.error('Error preparing audio:', audioError);
      // Continue without audio if generation fails
    }

    return NextResponse.json({
      response: aiResponse,
      germanText: aiResponse,
      audioUrl: audioUrl,
      audioText: aiResponse // Include the text to be spoken
    });

  } catch (error) {
    console.error('Voice bot API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}