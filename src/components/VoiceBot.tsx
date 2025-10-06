'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Mic, 
  MicOff, 
  Bot, 
  User, 
  Loader2, 
  Volume2, 
  VolumeX,
  Play,
  Square,
  RotateCcw,
  Star,
  TrendingUp,
  RefreshCw
} from 'lucide-react';

interface VoiceMessage {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  germanText?: string;
  audioUrl?: string;
  audioText?: string;
  isAudio?: boolean;
  pronunciationScore?: number;
  feedback?: string;
}

interface PronunciationStats {
  totalAttempts: number;
  averageScore: number;
  bestScore: number;
  recentScores: number[];
}

interface VoiceBotProps {
  onBack: () => void;
}

export default function VoiceBot({ onBack }: VoiceBotProps) {
  const [messages, setMessages] = useState<VoiceMessage[]>([
    {
      id: '1',
      content: 'Hallo! Ich bin dein Deutsch-Sprachassistent. Klicke auf das Mikrofon, um zu sprechen.',
      sender: 'bot',
      timestamp: new Date(),
      germanText: 'Hallo! Ich bin dein Deutsch-Sprachassistent. Klicke auf das Mikrofon, um zu sprechen.',
      isAudio: true
    }
  ]);
  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showStats, setShowStats] = useState(false);
  const [microphoneAvailable, setMicrophoneAvailable] = useState(false);
  const [microphonePermission, setMicrophonePermission] = useState<'prompt' | 'granted' | 'denied'>('prompt');
  const [pronunciationStats, setPronunciationStats] = useState<PronunciationStats>({
    totalAttempts: 0,
    averageScore: 0,
    bestScore: 0,
    recentScores: []
  });
  const [recognition, setRecognition] = useState<any>(null);
  const [audioContext, setAudioContext] = useState<AudioContext | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const calculatePronunciationScore = (transcript: string, expectedPhrases: string[]): number => {
    // Simple scoring based on word matching and sentence structure
    const userWords = transcript.toLowerCase().split(' ');
    let totalScore = 0;
    let maxScore = 0;

    expectedPhrases.forEach(phrase => {
      const phraseWords = phrase.toLowerCase().split(' ');
      maxScore += phraseWords.length;
      
      phraseWords.forEach(word => {
        if (userWords.includes(word)) {
          totalScore += 1;
        }
      });
    });

    // Calculate score as percentage (0-100)
    const score = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
    
    // Add some randomness for demo purposes (in real app, this would be actual speech analysis)
    const randomFactor = Math.random() * 20 - 10; // -10 to +10
    return Math.max(0, Math.min(100, score + randomFactor));
  };

  const generateFeedback = (score: number): string => {
    if (score >= 90) return "Ausgezeichnet! Deine Aussprache ist fast perfekt.";
    if (score >= 80) return "Sehr gut! Nur kleine Verbesserungen möglich.";
    if (score >= 70) return "Gut! Mit etwas Übung wird es noch besser.";
    if (score >= 60) return "Nicht schlecht! Konzentriere dich auf die Aussprache.";
    return "Weiter üben! Höre dir die Beispiele genau an.";
  };

  const updatePronunciationStats = (score: number) => {
    setPronunciationStats(prev => {
      const newRecentScores = [...prev.recentScores, score].slice(-10); // Keep last 10 scores
      const newTotalAttempts = prev.totalAttempts + 1;
      const newAverageScore = Math.round(
        (prev.averageScore * prev.totalAttempts + score) / newTotalAttempts
      );
      const newBestScore = Math.max(prev.bestScore, score);

      return {
        totalAttempts: newTotalAttempts,
        averageScore: newAverageScore,
        bestScore: newBestScore,
        recentScores: newRecentScores
      };
    });
  };

  const checkMicrophoneAvailability = async () => {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) {
        setMicrophoneAvailable(false);
        return;
      }

      const devices = await navigator.mediaDevices.enumerateDevices();
      const microphones = devices.filter(device => device.kind === 'audioinput');
      setMicrophoneAvailable(microphones.length > 0);

      // Check permission status
      if (navigator.permissions) {
        const permission = await navigator.permissions.query({ name: 'microphone' as PermissionName });
        setMicrophonePermission(permission.state as 'prompt' | 'granted' | 'denied');
      }
    } catch (error) {
      console.error('Error checking microphone availability:', error);
      setMicrophoneAvailable(false);
    }
  };

  useEffect(() => {
    checkMicrophoneAvailability();
  }, []);

  useEffect(() => {
    // Initialize speech recognition
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      
      if (SpeechRecognition) {
        const recognitionInstance = new SpeechRecognition();
        recognitionInstance.continuous = false;
        recognitionInstance.interimResults = false;
        recognitionInstance.lang = 'de-DE';
        
        recognitionInstance.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          handleVoiceMessage(transcript);
        };
        
        recognitionInstance.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error);
          setIsRecording(false);
          
          // Handle specific error cases
          switch (event.error) {
            case 'not-allowed':
              alert('Mikrofon-Zugriff verweigert. Bitte erlaube den Mikrofon-Zugriff in deinen Browser-Einstellungen und versuche es erneut.');
              break;
            case 'no-speech':
              alert('Keine Sprache erkannt. Bitte sprache lauter und klarer.');
              break;
            case 'audio-capture':
              alert('Kein Mikrofon gefunden. Bitte schließe ein Mikrofon an und versuche es erneut.');
              break;
            case 'network':
              alert('Netzwerkfehler. Bitte überprüfe deine Internetverbindung.');
              break;
            default:
              alert('Spracherkennung fehlgeschlagen. Bitte versuche es später erneut.');
          }
        };
        
        recognitionInstance.onend = () => {
          setIsRecording(false);
        };
        
        setRecognition(recognitionInstance);
      } else {
        console.warn('Speech recognition not supported');
      }
    }

    // Initialize audio context
    if (typeof window !== 'undefined') {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContext) {
        setAudioContext(new AudioContext());
      }
    }

    return () => {
      if (recognition) {
        recognition.abort();
      }
    };
  }, []);

  const requestMicrophonePermission = async () => {
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        // Stop the stream immediately after getting permission
        stream.getTracks().forEach(track => track.stop());
        setMicrophonePermission('granted');
        return true;
      }
      return false;
    } catch (error: any) {
      console.error('Microphone permission denied:', error);
      if (error.name === 'NotAllowedError') {
        setMicrophonePermission('denied');
      }
      return false;
    }
  };

  const startRecording = async () => {
    if (!recognition) {
      alert('Spracherkennung wird in diesem Browser nicht unterstützt. Bitte verwende Chrome, Edge oder Safari.');
      return;
    }

    if (!microphoneAvailable) {
      alert('Kein Mikrofon gefunden. Bitte schließe ein Mikrofon an und versuche es erneut.');
      return;
    }

    if (microphonePermission === 'denied') {
      alert('Mikrofon-Zugriff wurde verweigert. Bitte aktiviere den Mikrofon-Zugriff in deinen Browser-Einstellungen.');
      return;
    }

    // Request microphone permission first
    const hasPermission = await requestMicrophonePermission();
    if (!hasPermission) {
      alert('Mikrofon-Zugriff erforderlich. Bitte erlaube den Mikrofon-Zugriff, um die Spracherkennung zu verwenden.');
      return;
    }

    if (!isRecording) {
      setIsRecording(true);
      recognition.start();
    }
  };

  const stopRecording = () => {
    if (recognition && isRecording) {
      recognition.stop();
      setIsRecording(false);
    }
  };

  const handleVoiceMessage = async (transcript: string) => {
    // Calculate pronunciation score
    const commonGermanPhrases = [
      'hallo', 'guten tag', 'danke', 'bitte', 'ja', 'nein', 'entschuldigung',
      'ich möchte', 'wie viel', 'wo ist', 'wann', 'wie', 'was', 'warum',
      'guten morgen', 'guten abend', 'auf wiedersehen', 'bis bald'
    ];
    
    const score = calculatePronunciationScore(transcript, commonGermanPhrases);
    const feedback = generateFeedback(score);
    updatePronunciationStats(score);

    const userMessage: VoiceMessage = {
      id: Date.now().toString(),
      content: transcript,
      sender: 'user',
      timestamp: new Date(),
      isAudio: true,
      pronunciationScore: score,
      feedback: feedback
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/voicebot', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: transcript,
          conversationHistory: messages.map(m => ({
            role: m.sender === 'user' ? 'user' : 'assistant',
            content: m.germanText || m.content
          })),
          pronunciationScore: score
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();
      
      const botMessage: VoiceMessage = {
        id: Date.now().toString(),
        content: data.response,
        sender: 'bot',
        timestamp: new Date(),
        germanText: data.germanText,
        audioUrl: data.audioUrl,
        audioText: data.audioText,
        isAudio: true
      };

      setMessages(prev => [...prev, botMessage]);

      // Auto-play response if sound is enabled
      if (soundEnabled && data.audioUrl) {
        playAudio(data.audioUrl, data.audioText);
      }

    } catch (error) {
      console.error('Error processing voice message:', error);
      const errorMessage: VoiceMessage = {
        id: Date.now().toString(),
        content: 'Entschuldigung, es gab einen Fehler. Bitte versuche es später noch einmal.',
        sender: 'bot',
        timestamp: new Date(),
        germanText: 'Entschuldigung, es gab einen Fehler. Bitte versuche es später noch einmal.',
        isAudio: true
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const playAudio = (audioUrl: string, audioText?: string) => {
    // If it's a TTS URL, use Web Speech API
    if (audioUrl?.startsWith('tts://') && audioText && 'speechSynthesis' in window) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(audioText);
      utterance.lang = 'de-DE';
      utterance.rate = 0.9;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;
      
      utterance.onstart = () => setIsPlaying(true);
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => {
        setIsPlaying(false);
        console.error('Speech synthesis error');
      };
      
      window.speechSynthesis.speak(utterance);
      return;
    }

    // Fallback to regular audio playback
    if (audioRef) {
      audioRef.current?.pause();
    }
    
    const audio = new Audio(audioUrl);
    audioRef.current = audio;
    
    audio.onplay = () => setIsPlaying(true);
    audio.onended = () => setIsPlaying(false);
    audio.onerror = () => {
      setIsPlaying(false);
      console.error('Audio playback error');
    };
    
    audio.play().catch(error => {
      console.error('Failed to play audio:', error);
      setIsPlaying(false);
    });
  };

  const stopAudio = () => {
    // Stop speech synthesis if active
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setIsPlaying(false);
  };

  const toggleSound = () => {
    setSoundEnabled(!soundEnabled);
  };

  const resetConversation = () => {
    setMessages([
      {
        id: '1',
        content: 'Hallo! Ich bin dein Deutsch-Sprachassistent. Klicke auf das Mikrofon, um zu sprechen.',
        sender: 'bot',
        timestamp: new Date(),
        germanText: 'Hallo! Ich bin dein Deutsch-Sprachassistent. Klicke auf das Mikrofon, um zu sprechen.',
        isAudio: true
      }
    ]);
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
            <CardTitle className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              Deutsch Voice Bot
            </CardTitle>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowStats(!showStats)}
                className="p-2"
                title="Aussprache-Statistik"
              >
                <TrendingUp className="h-4 w-4" />
              </Button>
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
              <Button
                variant="ghost"
                size="sm"
                onClick={resetConversation}
                className="p-2"
              >
                <RotateCcw className="h-4 w-4" />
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
                  
                  {message.isAudio && (
                    <div className="mt-2 flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {message.sender === 'user' ? '🎤 Sprachnachricht' : '🔊 Antwort'}
                      </Badge>
                      {message.sender === 'bot' && message.audioText && soundEnabled && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => playAudio(message.audioUrl || '', message.audioText)}
                          className="p-1 h-6"
                          title="Antwort abspielen"
                        >
                          <Play className="h-3 w-3" />
                        </Button>
                      )}
                    </div>
                  )}
                  
                  {message.isAudio && message.sender === 'user' && (
                    <div className="mt-1 p-2 bg-blue-50 dark:bg-blue-900/20 rounded">
                      <div className="flex items-center gap-2 mb-1">
                        <Mic className="h-3 w-3 text-blue-600" />
                        <span className="text-xs font-medium">Spracherkennung:</span>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400 italic">
                        Erkannt: "{message.content}"
                      </p>
                    </div>
                  )}
                  
                  {message.pronunciationScore && (
                    <div className="mt-2 p-2 bg-blue-50 dark:bg-blue-900/20 rounded">
                      <div className="flex items-center gap-2 mb-1">
                        <Star className="h-3 w-3 text-yellow-500" />
                        <span className="text-xs font-medium">Aussprache-Bewertung:</span>
                        <Badge variant="outline" className="text-xs">
                          {message.pronunciationScore}/100
                        </Badge>
                      </div>
                      <Progress value={message.pronunciationScore} className="h-1 mb-1" />
                      {message.feedback && (
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                          {message.feedback}
                        </p>
                      )}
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
            <div className="flex flex-col items-center gap-4">
              <div className="flex gap-2">
                <Button
                  onClick={isRecording ? stopRecording : startRecording}
                  disabled={isLoading || !recognition || !microphoneAvailable || microphonePermission === 'denied'}
                  size="lg"
                  className={`rounded-full w-16 h-16 ${
                    isRecording 
                      ? 'bg-red-600 hover:bg-red-700' 
                      : !microphoneAvailable || microphonePermission === 'denied'
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-green-600 hover:bg-green-700'
                  }`}
                >
                  {isRecording ? (
                    <MicOff className="h-6 w-6" />
                  ) : (
                    <Mic className="h-6 w-6" />
                  )}
                </Button>
                
                {isPlaying && (
                  <Button
                    onClick={stopAudio}
                    size="lg"
                    variant="outline"
                    className="rounded-full w-16 h-16"
                  >
                    <Square className="h-6 w-6" />
                  </Button>
                )}
              </div>
              
              <div className="text-center">
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                  {isRecording ? 'Höre zu... Spreche jetzt auf Deutsch!' : 'Klicke auf das Mikrofon, um zu sprechen'}
                </p>
                
                {/* Microphone status indicators */}
                <div className="flex gap-2 justify-center mb-2">
                  {!microphoneAvailable && (
                    <Badge variant="destructive" className="text-xs">
                      Kein Mikrofon gefunden
                    </Badge>
                  )}
                  {microphoneAvailable && microphonePermission === 'denied' && (
                    <Badge variant="destructive" className="text-xs">
                      Mikrofon-Zugriff verweigert
                    </Badge>
                  )}
                  {microphoneAvailable && microphonePermission === 'prompt' && (
                    <Badge variant="secondary" className="text-xs">
                      Mikrofon-Berechtigung erforderlich
                    </Badge>
                  )}
                  {microphoneAvailable && microphonePermission === 'granted' && (
                    <Badge variant="outline" className="text-xs bg-green-50 text-green-700">
                      Mikrofon bereit
                    </Badge>
                  )}
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={checkMicrophoneAvailability}
                  className="p-2"
                  title="Mikrofon-Status aktualisieren"
                >
                  <RefreshCw className="h-4 w-4" />
                </Button>
                <Badge variant="secondary" className="text-xs">
                  Unterstützt: Chrome, Edge, Safari
                </Badge>
                {!recognition && (
                  <Badge variant="destructive" className="text-xs">
                    Spracherkennung nicht verfügbar
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {showStats && (
        <Card className="mt-4">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <TrendingUp className="h-5 w-5" />
              Aussprache-Statistik
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {pronunciationStats.totalAttempts}
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  Versuche
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {pronunciationStats.averageScore}%
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  Durchschnitt
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600">
                  {pronunciationStats.bestScore}%
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  Beste Note
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {pronunciationStats.recentScores.length > 0 
                    ? Math.round(pronunciationStats.recentScores.reduce((a, b) => a + b, 0) / pronunciationStats.recentScores.length)
                    : 0}%
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  Letzte 5
                </div>
              </div>
            </div>
            
            {pronunciationStats.recentScores.length > 0 && (
              <div>
                <h4 className="text-sm font-medium mb-2">Letzte Bewertungen:</h4>
                <div className="flex gap-2">
                  {pronunciationStats.recentScores.map((score, index) => (
                    <div key={index} className="flex-1">
                      <div className="text-xs text-center mb-1">{score}%</div>
                      <Progress value={score} className="h-2" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}