# Netflix Clone - Streaming Dashboard

A modern, responsive Netflix-inspired streaming platform built with Next.js 14, TypeScript, and Tailwind CSS. This project features a clean, pixel-perfect recreation of Netflix's UI with movie and TV show data from The Movie Database (TMDB) API.

## ✨ Features

- 🎬 **Hero Banner** - Dynamic featured content with random Netflix Originals
- 📱 **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- 🎯 **Movie Categories** - 10+ categorized movie rows (Action, Comedy, Horror, etc.)
- 🔍 **Movie Details** - Comprehensive detail pages with cast, crew, and metadata
- ⚡ **Server-Side Rendering** - Fast loading with Next.js App Router
- 🎨 **Pixel-Perfect UI** - Faithful recreation of Netflix's design language
- 🖼️ **Image Optimization** - Optimized images with Next.js Image component
- 🎭 **Smooth Animations** - Netflix-like hover effects and transitions
- 📊 **TypeScript** - Fully typed codebase for better developer experience

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Heroicons](https://heroicons.com/)
- **API**: [The Movie Database (TMDB)](https://www.themoviedb.org/)
- **Deployment**: [Vercel](https://vercel.com/) (ready)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm
- TMDB API key (free at [themoviedb.org](https://www.themoviedb.org/))

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd netflix-streaming
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Set up environment variables**
```bash
# Copy the example environment file
cp .env.example .env.local

# Add your TMDB API key to .env.local
TMDB_API_KEY=your_tmdb_api_key_here
NEXT_PUBLIC_TMDB_BASE_URL=https://api.themoviedb.org/3
NEXT_PUBLIC_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p
```

4. **Run the development server**
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

5. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## 📁 Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with metadata
│   ├── page.tsx                 # Homepage with all movie rows
│   ├── movie/[id]/
│   │   └── page.tsx             # Dynamic movie detail pages
│   └── globals.css              # Global styles and Netflix theme
├── components/                   # Reusable UI components
│   ├── Header.tsx               # Navigation with scroll effects
│   ├── HeroBanner.tsx           # Featured content banner
│   └── MovieRow.tsx             # Horizontal scrolling movie rows
├── lib/                         # Utility functions
│   └── tmdb.ts                  # TMDB API integration
└── types/                       # TypeScript type definitions
    └── movie.ts                 # Movie and API response types
```

## 🎨 Design Features

### Component Overview

- **Header**: Responsive navigation with scroll-based background transitions
- **HeroBanner**: Full-screen featured content with action buttons
- **MovieRow**: Horizontal scrolling carousels with hover effects
- **MovieDetail**: Comprehensive movie information pages

### UI/UX Highlights

- ✅ Netflix-accurate color scheme (#111 background, red accents)
- ✅ Smooth hover animations and transitions
- ✅ Hidden scrollbars with custom styling
- ✅ Responsive breakpoints for all device sizes
- ✅ Accessible markup with semantic HTML
- ✅ Loading states and error handling

## 🎭 Movie Categories

1. **Netflix Originals** (Large poster format)
2. **Trending Now**
3. **Top Rated**
4. **Action Movies**
5. **Comedy Movies**
6. **Horror Movies**
7. **Romance Movies**
8. **Sci-Fi Movies**
9. **Thriller Movies**
10. **Documentaries**

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `TMDB_API_KEY` | Your TMDB API key | ✅ Yes |
| `NEXT_PUBLIC_TMDB_BASE_URL` | TMDB API base URL | ✅ Yes |
| `NEXT_PUBLIC_TMDB_IMAGE_BASE_URL` | TMDB images base URL | ✅ Yes |

### Getting TMDB API Key

1. Create an account at [themoviedb.org](https://www.themoviedb.org/)
2. Go to Settings → API
3. Request an API key (free)
4. Copy your API key to `.env.local`

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

## ⚡ Performance Features

- Server-side rendering for fast initial loads
- Image optimization with Next.js Image component
- Parallel data fetching for movie categories
- Efficient caching with Next.js built-in features
- Optimized bundle size with tree-shaking

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com/)
3. Add environment variables in Vercel dashboard:
   - `TMDB_API_KEY=your_key_here`
4. Deploy automatically

### Other Platforms

This is a standard Next.js application and can be deployed to:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 🛠️ Development

### Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Linting
npm run lint

# Type checking
npm run type-check
```

### Key Development Notes

- All components are fully typed with TypeScript
- API calls use Next.js built-in `fetch` with caching
- Images are optimized automatically
- The app follows Next.js 14 App Router conventions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is for educational purposes only. All movie data and images are provided by The Movie Database (TMDB). Netflix is a trademark of Netflix, Inc.

## 🙏 Acknowledgments

- [The Movie Database (TMDB)](https://www.themoviedb.org/) for movie data and images
- [Netflix](https://netflix.com/) for design inspiration
- [Next.js](https://nextjs.org/) team for the amazing framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework

---

**Note**: This is a clone project created for educational purposes. It is not affiliated with Netflix, Inc.
