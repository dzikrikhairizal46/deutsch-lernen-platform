'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Send, Bot, User, Loader2, Volume2, VolumeX, BookOpen } from 'lucide-react';
import ThemeSelector from './ThemeSelector';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  germanText?: string;
  correction?: string;
}

interface Theme {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  difficulty: 'Anfänger' | 'Mittel' | 'Fortgeschritten';
  color: string;
  examplePhrases: string[];
}

interface ChatbotProps {
  onBack: () => void;
}

export default function Chatbot({ onBack }: ChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: 'Hallo! Ich bin dein Deutsch-Lern-Assistent. Möchtest du ein bestimmtes Thema üben?',
      sender: 'bot',
      timestamp: new Date(),
      germanText: 'Hallo! Ich bin dein Deutsch-Lern-Assistent. Möchtest du ein bestimmtes Thema üben?'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showThemeSelector, setShowThemeSelector] = useState(false);
  const [currentTheme, setCurrentTheme] = useState<Theme | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleThemeSelect = (theme: Theme) => {
    setCurrentTheme(theme);
    setShowThemeSelector(false);
    
    const themeMessage: Message = {
      id: Date.now().toString(),
      content: `Super! Lass uns über ${theme.name} sprechen. ${theme.description}`,
      sender: 'bot',
      timestamp: new Date(),
      germanText: `Super! Lass uns über ${theme.name} sprechen. ${theme.description}`
    };
    
    setMessages(prev => [...prev, themeMessage]);
  };

  const resetTheme = () => {
    setCurrentTheme(null);
    const resetMessage: Message = {
      id: Date.now().toString(),
      content: 'Thema zurückgesetzt. Möchtest du ein neues Thema wählen?',
      sender: 'bot',
      timestamp: new Date(),
      germanText: 'Thema zurückgesetzt. Möchtest du ein neues Thema wählen?'
    };
    setMessages(prev => [...prev, resetMessage]);
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chatbot', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: inputValue,
          conversationHistory: messages.map(m => ({
            role: m.sender === 'user' ? 'user' : 'assistant',
            content: m.germanText || m.content
          })),
          theme: currentTheme ? {
            name: currentTheme.name,
            description: currentTheme.description,
            examplePhrases: currentTheme.examplePhrases
          } : null
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();
      
      const botMessage: Message = {
        id: Date.now().toString(),
        content: data.response,
        sender: 'bot',
        timestamp: new Date(),
        germanText: data.germanText,
        correction: data.correction
      };

      setMessages(prev => [...prev, botMessage]);

      // Play sound if enabled
      if (soundEnabled && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(data.germanText || data.response);
        utterance.lang = 'de-DE';
        utterance.rate = 0.9;
        speechSynthesis.speak(utterance);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: Date.now().toString(),
        content: 'Entschuldigung, es gab einen Fehler. Bitte versuche es später noch einmal.',
        sender: 'bot',
        timestamp: new Date(),
        germanText: 'Entschuldigung, es gab einen Fehler. Bitte versuche es später noch einmal.'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleSound = () => {
    setSoundEnabled(!soundEnabled);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('de-DE', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="flex flex-col h-[calc(100vh-200px)] max-w-4xl mx-auto">
      <Card className="flex-1 flex flex-col">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CardTitle className="flex items-center gap-2">
                <Bot className="h-5 w-5" />
                Deutsch Chatbot
              </CardTitle>
              {currentTheme && (
                <Badge variant="secondary" className="text-xs">
                  {currentTheme.name}
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowThemeSelector(true)}
                className="p-2"
                title="Thema wählen"
              >
                <BookOpen className="h-4 w-4" />
              </Button>
              {currentTheme && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={resetTheme}
                  className="p-2"
                  title="Thema zurücksetzen"
                >
                  ↺
                </Button>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleSound}
                className="p-2"
              >
                {soundEnabled ? (
                  <Volume2 className="h-4 w-4" />
                ) : (
                  <VolumeX className="h-4 w-4" />
                )}
              </Button>
              <Button variant="outline" size="sm" onClick={onBack}>
                Zurück
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="flex-1 flex flex-col p-0">
          <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-96">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {message.sender === 'bot' && (
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                      <Bot className="h-4 w-4 text-blue-600 dark:text-blue-300" />
                    </div>
                  </div>
                )}
                
                <div
                  className={`max-w-[70%] rounded-lg px-4 py-2 ${
                    message.sender === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100'
                  }`}
                >
                  <div className="text-sm whitespace-pre-wrap">
                    {message.content}
                  </div>
                  
                  {message.correction && (
                    <div className="mt-2 p-2 bg-yellow-100 dark:bg-yellow-900 rounded text-xs">
                      <strong>Korrektur:</strong> {message.correction}
                    </div>
                  )}
                  
                  <div className="text-xs opacity-70 mt-1">
                    {formatTime(message.timestamp)}
                  </div>
                </div>
                
                {message.sender === 'user' && (
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                      <User className="h-4 w-4 text-gray-600 dark:text-gray-300" />
                    </div>
                  </div>
                )}
              </div>
            ))}
            
            {isLoading && (
              <div className="flex gap-3 justify-start">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                    <Bot className="h-4 w-4 text-blue-600 dark:text-blue-300" />
                  </div>
                </div>
                <div className="bg-gray-100 dark:bg-gray-800 rounded-lg px-4 py-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
          
          <div className="border-t p-4">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Schreibe deine Nachricht auf Deutsch oder Indonesisch..."
                disabled={isLoading}
                className="flex-1"
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isLoading}
                size="sm"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="flex gap-2 mt-2">
              <Badge variant="secondary" className="text-xs">
                Tipp: Du kannst auf Deutsch oder Indonesisch schreiben
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {showThemeSelector && (
        <ThemeSelector
          onThemeSelect={handleThemeSelect}
          onClose={() => setShowThemeSelector(false)}
        />
      )}
    </div>
  );
}