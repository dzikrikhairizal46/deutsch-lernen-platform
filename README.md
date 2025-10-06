# 🇩🇪 Deutsch Lernen - Platform Pembelajaran Bahasa Jerman

Platform gratis untuk berlatih percakapan bahasa Jerman dengan AI. Sempurna untuk persiapan tinggal di Jerman!

## ✨ Fitur Utama

### 🤖 Chatbot Bahasa Jerman
- Percakapan real-time dengan AI
- Koreksi grammar otomatis
- Berbagai topik percakapan (9 tema)
- Simpan riwayat percakapan
- Dukungan bahasa Jerman dan Indonesia

### 🎤 Voice Bot Bahasa Jerman
- Speech recognition gratis
- Respon suara dari AI
- Sistem penilaian pengucapan (0-100)
- Latihan pronunciation
- Simulasi percakapan nyata

### 📱 PWA (Progressive Web App)
- Bisa diinstall ke HP/desktop
- Support offline mode
- Native app experience
- Responsive design

### 🎯 9 Topik Pembelajaran
1. **Restaurant** - Pesan makanan dan minuman
2. **Transportation** - Cara menggunakan transportasi umum
3. **Shopping** - Belanja di supermarket dan toko
4. **Work** - Percakapan di tempat kerja
5. **Doctor** - Kunjungan ke dokter
6. **Bank** - Transaksi perbankan
7. **Hotel** - Check-in dan check-out
8. **Directions** - Menanyakan arah
9. **Small Talk** - Percakapan sehari-hari

## 🛠️ Teknologi yang Digunakan

### Frontend
- **Next.js 15** - React framework dengan App Router
- **TypeScript 5** - Type safety dan pengembangan yang lebih baik
- **Tailwind CSS 4** - Utility-first CSS framework
- **shadcn/ui** - Komponen UI modern dan accessible
- **Lucide Icons** - Icon library yang modern

### Backend & AI
- **Next.js API Routes** - Backend serverless
- **z-ai-web-dev-sdk** - AI integration untuk percakapan
- **Prisma ORM** - Database management
- **SQLite** - Database client-side

### Voice & PWA
- **Web Speech API** - Speech recognition dan TTS gratis
- **Service Worker** - Offline functionality
- **Web App Manifest** - PWA installation

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm atau yarn
- Akun GitHub (untuk Codespace)

### Installation

#### Option 1: Local Development
1. **Clone repository**
   ```bash
   git clone https://github.com/username/german-learning-platform.git
   cd german-learning-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup database**
   ```bash
   npx prisma generate
   npm run db:push
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Open browser**
   ```
   http://localhost:3000
   ```

#### Option 2: GitHub Codespace (Recommended) 🚀
1. **Buka repository di GitHub**
2. **Klik tombol "Code" → "Codespaces"**
3. **Klik "New codespace"**
4. **Tunggu 2-5 menit untuk setup**
5. **Otomatis jalan!** Akses di http://localhost:3000

*Lebih mudah, tidak perlu install apa-apa, coding langsung di browser!*

## 📱 Cara Menggunakan

### 1. Chatbot Mode
- Klik tombol "Chatbot" di navigasi
- Pilih topik percakapan
- Ketik pesan dalam bahasa Jerman
- AI akan merespon dan mengoreksi grammar jika needed
- Gunakan tombol speaker untuk mendengar pronunciation

### 2. Voice Bot Mode
- Klik tombol "Voice Bot" di navigasi
- Izinkan akses microphone
- Tekan tombol mic dan bicara dalam bahasa Jerman
- AI akan memberikan skor pronunciation (0-100)
- AI akan merespon dengan suara juga

### 3. Install sebagai App
- Di browser Chrome/Safari: klik icon "Install" di address bar
- Di mobile: add to home screen dari browser menu
- App akan muncul di desktop/home screen seperti native app

## 🏗️ Struktur Proyek

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── chatbot/      # Chatbot API
│   │   ├── download/     # Download API
│   │   └── socketio/     # WebSocket server
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── Chatbot.tsx       # Chatbot component
│   ├── VoiceBot.tsx      # Voice bot component
│   └── PWAInstallPrompt.tsx
├── hooks/                # Custom hooks
├── lib/                  # Utility functions
│   ├── db.ts            # Database client
│   ├── socket.ts        # Socket.io logic
│   └── utils.ts         # Helper functions
└── types/               # TypeScript types
```

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#3b82f6)
- **Secondary**: Purple (#8b5cf6)
- **Success**: Green (#10b981)
- **Background**: Gradient blue to indigo

### Components
- Menggunakan shadcn/ui components
- Responsive design (mobile-first)
- Dark mode support
- Accessibility compliant

## 🔧 Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:push      # Push database schema
npm run db:studio    # Open Prisma Studio
```

### Environment Variables
Buat file `.env.local`:
```env
# Database
DATABASE_URL="file:./dev.db"

# AI Configuration (jika needed)
ZAI_API_KEY="your_api_key_here"
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push ke GitHub
2. Connect repository ke Vercel
3. Set environment variables
4. Deploy otomatis

### Other Platforms
- **Netlify**: Support Next.js
- **Railway**: Full-stack deployment
- **Digital Ocean**: App Platform

## 🤝 Kontribusi

Contributions are welcome! Silakan fork repository ini dan buat pull request.

### Development Workflow
1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Next.js Team** - Amazing React framework
- **shadcn/ui** - Beautiful UI components
- **Tailwind CSS** - Utility-first CSS
- **Prisma** - Modern database toolkit

## 📞 Support

Jika ada pertanyaan atau masalah:
- Open issue di GitHub repository
- Email: [your-email@example.com]

---

Made with ❤️ for German language learners