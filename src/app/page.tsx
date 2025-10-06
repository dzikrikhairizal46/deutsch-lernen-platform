'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageSquare, Mic, BookOpen, Users, Download } from 'lucide-react';
import Chatbot from '@/components/Chatbot';
import VoiceBot from '@/components/VoiceBot';
import PWAInstallPrompt from '@/components/PWAInstallPrompt';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'home' | 'chatbot' | 'voicebot'>('home');
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      const response = await fetch('/api/download');
      if (!response.ok) {
        throw new Error('Download failed');
      }
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = 'german-learning-platform.tar.gz';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Download error:', error);
      alert('Download failed. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Deutsch Lernen
              </h1>
              <Button
                onClick={handleDownload}
                disabled={isDownloading}
                variant="outline"
                size="sm"
                className="ml-4"
              >
                <Download className="h-4 w-4 mr-2" />
                {isDownloading ? 'Mengunduh...' : 'Download Project'}
              </Button>
            </div>
            <nav className="flex space-x-4">
              <Button
                variant={activeTab === 'home' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('home')}
              >
                Beranda
              </Button>
              <Button
                variant={activeTab === 'chatbot' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('chatbot')}
              >
                Chatbot
              </Button>
              <Button
                variant={activeTab === 'voicebot' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('voicebot')}
              >
                Voice Bot
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {activeTab === 'home' && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Selamat Datang di Platform Latihan Bahasa Jerman
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Platform gratis untuk berlatih percakapan bahasa Jerman dengan AI. 
                Sempurna untuk persiapan tinggal di Jerman!
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setActiveTab('chatbot')}>
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <MessageSquare className="h-8 w-8 text-blue-600" />
                    <CardTitle>Chatbot Bahasa Jerman</CardTitle>
                  </div>
                  <CardDescription>
                    Berlatih percakapan bahasa Jerman melalui teks dengan AI yang responsif
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                    <li>• Percakapan real-time</li>
                    <li>• Koreksi grammar otomatis</li>
                    <li>• Berbagai topik percakapan</li>
                    <li>• Simpan riwayat percakapan</li>
                  </ul>
                  <Button className="w-full mt-4">
                    Mulai Chatbot
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setActiveTab('voicebot')}>
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <Mic className="h-8 w-8 text-green-600" />
                    <CardTitle>Voice Bot Bahasa Jerman</CardTitle>
                  </div>
                  <CardDescription>
                    Berlatih percakapan bahasa Jerman dengan suara dan speech recognition
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                    <li>• Speech recognition gratis</li>
                    <li>• Respon suara dari AI</li>
                    <li>• Latihan pronunciation</li>
                    <li>• Simulasi percakapan nyata</li>
                  </ul>
                  <Button className="w-full mt-4">
                    Mulai Voice Bot
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div className="mt-16 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
              <div className="flex items-center space-x-3 mb-6">
                <BookOpen className="h-8 w-8 text-purple-600" />
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Fitur Utama
                </h3>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="bg-blue-100 dark:bg-blue-900 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-8 w-8 text-blue-600 dark:text-blue-300" />
                  </div>
                  <h4 className="font-semibold mb-2">Untuk Pasangan</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Platform ini dirancang untuk Anda dan istri berlatih bersama
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-green-100 dark:bg-green-900 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Mic className="h-8 w-8 text-green-600 dark:text-green-300" />
                  </div>
                  <h4 className="font-semibold mb-2">Voice Recognition</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Teknologi speech recognition gratis untuk latihan berbicara
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-purple-100 dark:bg-purple-900 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <MessageSquare className="h-8 w-8 text-purple-600 dark:text-purple-300" />
                  </div>
                  <h4 className="font-semibold mb-2">AI Responsif</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    AI yang cerdas untuk membantu latihan percakapan bahasa Jerman
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-lg p-8 text-white">
              <div className="text-center">
                <div className="flex items-center justify-center space-x-3 mb-4">
                  <Download className="h-10 w-10" />
                  <h3 className="text-3xl font-bold">
                    Download Project Ini
                  </h3>
                </div>
                <p className="text-lg mb-6 max-w-2xl mx-auto">
                  Dapatkan source code lengkap platform pembelajaran bahasa Jerman ini. 
                  Buka di VS Code dan kembangkan sesuai kebutuhan Anda!
                </p>
                <Button
                  onClick={handleDownload}
                  disabled={isDownloading}
                  variant="secondary"
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-gray-100"
                >
                  <Download className="h-5 w-5 mr-2" />
                  {isDownloading ? 'Sedang Membuat File...' : 'Download Sekarang'}
                </Button>
                <p className="text-sm mt-4 opacity-90">
                  Ukuran file: ~80MB | Format: .tar.gz
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'chatbot' && (
          <div>
            <Chatbot onBack={() => setActiveTab('home')} />
          </div>
        )}

        {activeTab === 'voicebot' && (
          <div>
            <VoiceBot onBack={() => setActiveTab('home')} />
          </div>
        )}
      </main>

      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600 dark:text-gray-300">
            <p>&copy; 2024 Deutsch Lernen. Platform gratis untuk latihan bahasa Jerman.</p>
          </div>
        </div>
      </footer>
      
      <PWAInstallPrompt />
    </div>
  );
}