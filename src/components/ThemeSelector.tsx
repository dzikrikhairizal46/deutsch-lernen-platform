'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Utensils, 
  Train, 
  ShoppingBag, 
  Briefcase, 
  Home, 
  Heart,
  BookOpen,
  Plane,
  Coffee,
  HelpCircle
} from 'lucide-react';

interface Theme {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  difficulty: 'Anfänger' | 'Mittel' | 'Fortgeschritten';
  color: string;
  examplePhrases: string[];
}

interface ThemeSelectorProps {
  onThemeSelect: (theme: Theme) => void;
  onClose: () => void;
}

export default function ThemeSelector({ onThemeSelect, onClose }: ThemeSelectorProps) {
  const [selectedTheme, setSelectedTheme] = useState<Theme | null>(null);

  const themes: Theme[] = [
    {
      id: 'restaurant',
      name: 'Restaurant & Essen',
      description: 'Bestellungen aufgeben, nach dem Menü fragen, bezahlen',
      icon: <Utensils className="h-6 w-6" />,
      difficulty: 'Anfänger',
      color: 'bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-300',
      examplePhrases: [
        'Ich möchte bestellen.',
        'Was empfehlen Sie?',
        'Die Rechnung bitte.',
        'Ist das vegetarisch?'
      ]
    },
    {
      id: 'transportation',
      name: 'Transport & Reise',
      description: 'Fahrkarten kaufen, nach dem Weg fragen, Ankunftszeiten',
      icon: <Train className="h-6 w-6" />,
      difficulty: 'Anfänger',
      color: 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300',
      examplePhrases: [
        'Wie komme ich zum Hauptbahnhof?',
        'Eine Fahrkarte nach Berlin, bitte.',
        'Wann fährt der nächste Zug?',
        'Ist dieser Platz frei?'
      ]
    },
    {
      id: 'shopping',
      name: 'Einkaufen',
      description: 'Preise fragen, Größen finden, umtauschen',
      icon: <ShoppingBag className="h-6 w-6" />,
      difficulty: 'Anfänger',
      color: 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300',
      examplePhrases: [
        'Wie viel kostet das?',
        'Haben Sie das in Größe 38?',
        'Ich möchte das umtauschen.',
        'Kann ich mit Karte zahlen?'
      ]
    },
    {
      id: 'work',
      name: 'Arbeit & Beruf',
      description: 'Vorstellungsgespräche, Bürokommunikation, Termine',
      icon: <Briefcase className="h-6 w-6" />,
      difficulty: 'Mittel',
      color: 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300',
      examplePhrases: [
        'Ich habe ein Vorstellungsgespräch.',
        'Können wir einen Termin vereinbaren?',
        'Ich arbeite als Entwickler.',
        'Das Projekt ist pünktlich fertig.'
      ]
    },
    {
      id: 'home',
      name: 'Zuhause & Alltag',
      description: 'Wohnungssuche, Nachbarschaft, Haushaltsgegenstände',
      icon: <Home className="h-6 w-6" />,
      difficulty: 'Anfänger',
      color: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-600 dark:text-yellow-300',
      examplePhrases: [
        'Ich suche eine Wohnung.',
        'Wie hoch ist die Miete?',
        'Der Nachbar ist sehr freundlich.',
        'Wo ist der nächste Supermarkt?'
      ]
    },
    {
      id: 'health',
      name: 'Gesundheit & Arzt',
      description: 'Arztbesuche, Symptome beschreiben, Medikamente',
      icon: <Heart className="h-6 w-6" />,
      difficulty: 'Mittel',
      color: 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-300',
      examplePhrases: [
        'Ich habe Kopfschmerzen.',
        'Ich möchte einen Termin vereinbaren.',
        'Seit wann haben Sie diese Symptome?',
        'Dieses Rezept bitte.'
      ]
    },
    {
      id: 'education',
      name: 'Bildung & Lernen',
      description: 'Schule, Universität, Sprachkurse',
      icon: <BookOpen className="h-6 w-6" />,
      difficulty: 'Mittel',
      color: 'bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300',
      examplePhrases: [
        'Ich lerne Deutsch.',
        'Wo ist die Bibliothek?',
        'Ich habe eine Prüfung.',
        'Können Sie das erklären?'
      ]
    },
    {
      id: 'travel',
      name: 'Urlaub & Tourismus',
      description: 'Hotelbuchungen, Sehenswürdigkeiten, Ausflüge',
      icon: <Plane className="h-6 w-6" />,
      difficulty: 'Anfänger',
      color: 'bg-cyan-100 dark:bg-cyan-900 text-cyan-600 dark:text-cyan-300',
      examplePhrases: [
        'Ich möchte ein Zimmer buchen.',
        'Was gibt es hier zu sehen?',
        'Wie komme ich zum Flughafen?',
        'Ist das Museum heute offen?'
      ]
    },
    {
      id: 'social',
      name: 'Soziales & Freizeit',
      description: 'Freunde treffen, Hobbys, Verabredungen',
      icon: <Coffee className="h-6 w-6" />,
      difficulty: 'Anfänger',
      color: 'bg-pink-100 dark:bg-pink-900 text-pink-600 dark:text-pink-300',
      examplePhrases: [
        'Lass uns einen Kaffee trinken.',
        'Was machst du am Wochenende?',
        'Ich habe Geburtstag.',
        'Hast du Lust ins Kino?'
      ]
    }
  ];

  const handleThemeClick = (theme: Theme) => {
    setSelectedTheme(theme);
  };

  const handleConfirmTheme = () => {
    if (selectedTheme) {
      onThemeSelect(selectedTheme);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Anfänger':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'Mittel':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'Fortgeschritten':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Wähle ein Gesprächsthema
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                Wähle ein Thema, um deine Deutschkenntnisse zu üben
              </p>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              ✕
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {themes.map((theme) => (
              <Card
                key={theme.id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  selectedTheme?.id === theme.id
                    ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20'
                    : ''
                }`}
                onClick={() => handleThemeClick(theme)}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className={`p-2 rounded-lg ${theme.color}`}>
                      {theme.icon}
                    </div>
                    <Badge className={getDifficultyColor(theme.difficulty)}>
                      {theme.difficulty}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{theme.name}</CardTitle>
                  <CardDescription className="text-sm">
                    {theme.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                      Beispielsätze:
                    </p>
                    <div className="space-y-1">
                      {theme.examplePhrases.slice(0, 2).map((phrase, index) => (
                        <p key={index} className="text-xs text-gray-600 dark:text-gray-400 italic">
                          "{phrase}"
                        </p>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {selectedTheme && (
            <div className="border-t pt-6">
              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 mb-4">
                <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                  <div className={`p-1 rounded ${selectedTheme.color}`}>
                    {selectedTheme.icon}
                  </div>
                  {selectedTheme.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-3">
                  {selectedTheme.description}
                </p>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Nützliche Phrasen:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {selectedTheme.examplePhrases.map((phrase, index) => (
                      <div
                        key={index}
                        className="bg-white dark:bg-gray-800 rounded p-2 text-sm text-gray-700 dark:text-gray-300"
                      >
                        "{phrase}"
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={onClose}>
                  Abbrechen
                </Button>
                <Button onClick={handleConfirmTheme}>
                  Mit diesem Thema beginnen
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}