# 🎮 Winka Game Hub

A modern web-based gaming platform built with React, TypeScript, and Vite. This application hosts multiple interactive games alongside a comprehensive admin dashboard for tracking game analytics.

## 🌟 Features

- **Multiple Games**: 4 interactive games with different gameplay mechanics
  - 🖱️ Button Clicker - Test your clicking speed
  - 🎨 Color Match - Match colors and build streaks
  - 🧠 Memory Test - Challenge your memory with number sequences
  - ⚡ Quick Reflex - Test your reaction time

- **Admin Dashboard**: Comprehensive analytics panel for game management
  - Real-time game statistics
  - Player leaderboards
  - Daily activity tracking
  - Performance metrics

- **Modern Architecture**
  - Lazy loading for optimal performance
  - React Query for server state management
  - Protected routes with authentication
  - Responsive design with Tailwind CSS
  - Mock API for demo purposes

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Routing**: React Router v6
- **State Management**: TanStack Query (React Query)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **HTTP Client**: Axios

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd winka-game-hub
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 🏗️ Project Structure

```
src/
├── admin/              # Admin panel pages
│   └── pages/
├── components/         # Shared components
│   ├── layout/        # Layout components (Header, Footer, etc.)
│   └── ui/            # UI components (Card, Table, Tabs, etc.)
├── games/             # Game modules
│   ├── hub/           # Individual game directories
│   └── games.config.ts # Game registry
├── lib/               # Core utilities
│   ├── api/          # API client and mock data
│   ├── auth/         # Authentication logic
│   └── hooks/        # Custom React hooks
├── pages/            # Static pages (404, Unauthorized, etc.)
├── types/            # TypeScript type definitions
├── App.tsx           # Main app component
├── router.tsx        # Route configuration
└── main.tsx          # Application entry point
```

## 🎮 How to Play

1. **Access the Hub**: Navigate to `/hub` to see all available games
2. **Select a Game**: Click on any game card to start playing
3. **Track Progress**: Your score and cards are updated in real-time
4. **Admin Access**: Login as admin to view analytics (demo mode: use `admin_token`)

## 🔐 Authentication

The application includes a demo authentication system:
- **Player Mode**: Auto-login enabled (uses `demo_token`)
- **Admin Mode**: Change token to `admin_token` in localStorage for admin access
- Tokens are verified against a mock API in demo mode

## 📊 Admin Panel

Access the admin panel at `/admin` (requires admin privileges):
- View aggregated statistics across all games
- Monitor daily play activity
- Check top player leaderboards
- Analyze game-specific metrics

## 🚀 Deployment

### GitHub Pages Deployment

1. Build the project:
```bash
npm run build
```

2. The project includes a 404.html trick for client-side routing on GitHub Pages

3. Deploy using one of these methods:

**Method A: Using gh-pages package**
```bash
npm install -g gh-pages
gh-pages -d dist
```

**Method B: Manual deployment**
```bash
# Run the deploy script
bash deploy.sh

# Then push to GitHub
git add .
git commit -m "Deploy to GitHub Pages"
git push origin main
```

4. Enable GitHub Pages in repository settings:
   - Go to Settings > Pages
   - Source: Deploy from a branch
   - Select your branch and root/dist folder

### Configuration for Different Deployment Paths

If deploying to a subdirectory (e.g., `username.github.io/winka-game-hub`):

1. Update `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/winka-game-hub/', // Your repository name
  // ... rest of config
})
```

2. Rebuild and redeploy

## 🧪 Demo Mode

The application runs in demo mode by default (`VITE_DEMO_MODE=true`):
- All API calls are mocked
- No backend required
- Simulated network delays for realism
- Perfect for demonstrations and testing

To connect to a real backend:
1. Set `VITE_DEMO_MODE=false` in `.env`
2. Configure `VITE_API_BASE_URL` to your backend URL
3. Implement the required API endpoints (see `/src/lib/api/client.ts`)

## 📝 Environment Variables

Create a `.env` file based on `.env.example`:

```env
VITE_API_BASE_URL=http://localhost:4000/api
VITE_DEMO_MODE=true
```

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Adding New Games

1. Create a new game directory in `src/games/hub/`
2. Implement the game component
3. Add game configuration to `src/games/games.config.ts`
4. The game will automatically appear in the hub

## 📄 License

This project is for demonstration purposes.

## 👥 Contributors

Built for Winka Gaming Platform

---

**Note**: This is a demo application with mock data. For production use, replace the mock API with real backend endpoints.

