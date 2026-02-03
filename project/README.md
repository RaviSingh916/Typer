# 🚀 TypePro - Professional Typing Test Application

<div align="center">

![TypePro](https://img.shields.io/badge/TypePro-Typing_Test-3b82f6?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.3-61dafb?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178c6?style=for-the-badge&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7.3-646cff?style=for-the-badge&logo=vite)

**A beautiful, modern typing test application with real-time WPM tracking, multiple themes, and keyboard sound effects.**

[Live Demo](#) • [Features](#-features) • [Getting Started](#-getting-started) • [Deployment](#-deployment)

</div>

---

## ✨ Features

### 🎯 Core Functionality
- **Real-time WPM Tracking** - Live words-per-minute calculation as you type
- **Accuracy Metrics** - Track your typing accuracy percentage
- **Personal Best** - Automatic tracking of your highest WPM score
- **Streak Counter** - Monitor your current typing streak

### 💻 Challenge Modes
- **Simple Code** - Basic code snippets for beginners
- **Advanced Code** - Complex algorithms and data structures
- **Fix Broken Code** - Debug and fix code with errors

### 🎨 Themes
- **Midnight** - Dark blue professional theme (default)
- **Snow** - Clean light theme for daytime use
- **Cyber** - Neon cyberpunk aesthetic

### 🔊 Sound Profiles
- **Cherry MX Blue** - Clicky mechanical keyboard sound
- **Linear Red** - Smooth linear switch sound
- **Silent** - No sound effects

### 📱 Responsive Design
- Mobile-optimized (< 768px)
- Tablet-friendly (768px - 1024px)
- Desktop-enhanced (> 1024px)

### 🎨 Visual Effects
- **Glassmorphism** - Beautiful frosted glass card effects
- **Mesh Gradients** - Animated background gradients
- **Smooth Animations** - Framer Motion powered transitions
- **Syntax Highlighting** - Color-coded code display

---

## 🛠️ Tech Stack

| Category | Technologies |
|----------|-------------|
| **Frontend** | React 18, TypeScript |
| **Styling** | Tailwind CSS, Custom CSS |
| **Animation** | Framer Motion |
| **Icons** | Lucide React |
| **Build Tool** | Vite 7 |
| **Backend (Optional)** | Supabase |
| **Analytics** | Vercel Analytics |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.x or higher
- **npm** 9.x or higher

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/typepro.git
   cd typepro
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables** (Optional)
   ```bash
   cp .env.example .env
   ```
   
   > **Note**: The app works perfectly in offline mode without a database. Environment variables are only needed for cloud features.

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   ```
   Navigate to http://localhost:3000
   ```

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (default: port 3000) |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type checking |

---

## 🗂️ Project Structure

```
typepro/
├── src/
│   ├── app/                    # Application pages
│   ├── components/             # React components
│   │   ├── ui/                # UI components (buttons, toggles)
│   │   ├── Stats-cards.tsx    # WPM/Accuracy display
│   │   ├── typing-terminal.tsx # Main typing interface
│   │   ├── challenge-selector.tsx
│   │   └── sound-selector.tsx
│   ├── data/
│   │   └── challenges/        # Typing challenge content
│   ├── lib/
│   │   └── supabase.ts        # Database configuration
│   ├── utils/
│   │   └── keyboardSounds.ts  # Sound effect utilities
│   ├── App.tsx                # Main application component
│   ├── main.tsx               # Application entry point
│   └── index.css              # Global styles & themes
├── public/                     # Static assets
├── .env.example               # Environment variable template
├── package.json               # Dependencies
├── vite.config.ts             # Vite configuration
└── tailwind.config.js         # Tailwind CSS configuration
```

---

## 🎮 Usage

### Starting a Typing Test

1. **Choose a challenge type**: Simple Code, Advanced Code, or Fix Broken Code
2. **Select a sound profile**: Cherry MX Blue, Linear Red, or Silent
3. **Pick your mode**: Code or English
4. **Click "New Challenge"** to get a fresh challenge
5. **Start typing** - WPM and accuracy update in real-time

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Esc` | Reset current test |
| `Tab` | New challenge |
| `Ctrl+Enter` | Submit test |

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/typepro)

**Manual Deployment:**

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow the prompts** to configure your project

### Deploy to Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to Netlify

---

## 🗄️ Optional: Database Setup

TypePro works offline by default, but you can enable cloud features with Supabase:

### 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Copy your project URL and anon key

### 2. Configure Environment Variables

Add to `.env`:
```env
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### 3. Run Database Migrations

```bash
# Install Supabase CLI
npm install -g supabase

# Link your project
supabase link --project-ref your-project-ref

# Run migrations
supabase db push
```

### Cloud Features (with database):
- ✅ User authentication
- ✅ Cloud-saved typing history
- ✅ Global leaderboard
- ✅ Cross-device sync

---

## 🎨 Customization

### Adding New Themes

Edit [`src/index.css`](src/index.css):

```css
[data-theme="yourtheme"] {
  --bg-primary: #yourcolor;
  --text-primary: #yourcolor;
  /* ... more variables */
}
```

### Adding New Challenges

Edit [`src/data/challenges/`](src/data/challenges/):

```typescript
export const yourChallenges = [
  {
    id: 'unique-id',
    code: 'Your code here...',
    difficulty: 'simple' | 'advanced' | 'broken',
    language: 'javascript'
  }
];
```

### Adding Sound Effects

Place audio files in `public/sounds/` and update [`src/utils/keyboardSounds.ts`](src/utils/keyboardSounds.ts)

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **[Framer Motion](https://www.framer.com/motion/)** - Animation library
- **[Lucide](https://lucide.dev/)** - Beautiful icon set
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Supabase](https://supabase.com/)** - Backend as a Service
- **[Vite](https://vitejs.dev/)** - Next generation frontend tooling

---

## 📧 Contact

**Project Maintainer**: Your Name

- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

---

<div align="center">

**Made with ❤️ and TypeScript**

⭐ Star this repo if you find it helpful!

</div>
#   T y p i n g  
 