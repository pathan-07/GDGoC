# GDG Leaderboard

A modern, responsive React.js web application built with Shadcn UI and Tailwind CSS for tracking Google Developer Groups community achievements.

## ✨ Features

- **Responsive Design**: Fully responsive across all devices (desktop, tablet, mobile)
- **Modern UI**: Built with Shadcn UI components and Tailwind CSS
- **Cyan Theme**: Beautiful cyan-100 background theme throughout the website
- **Interactive Navbar**: 
  - Full-size navbar on initial visit
  - Smooth blur effect and shadow on scroll
  - Mobile-responsive hamburger menu
  - Logo placeholder with clean design
- **Clean Homepage**: Hero section, stats, features, and call-to-action sections
- **Advanced Leaderboard**: 
  - Handles 200+ participants with smooth scrolling
  - Medals for top 3 positions (🥇🥈🥉)
  - Redemption status badges (Claimed/Not Claimed)
  - Progress bars for skill badges and arcade games
  - Study Jam completion status with congratulations badge
  - Real-time sorting and ranking
- **Comprehensive Syllabus**: 
  - 20+ skill badge and arcade game cards
  - Tabbed interface for different content types
  - Card-based layout with images, descriptions, and links
  - Difficulty levels and estimated completion time
  - Progress tracking and point system
  - Direct links to Google Cloud Skills Boost
- **Credits Footer**: Small, clean footer with community credits and links

## 🚀 Tech Stack

- **React 19** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast development and build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn UI** - Reusable component library
- **React Router** - Client-side routing
- **Radix UI** - Headless UI primitives
- **Lucide React** - Beautiful icons

## 🛠️ Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd gdg-leaderboard-final
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5174/`

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## 🎨 Design Features

### Navbar
- Fixed positioning with smooth scroll detection
- Blur effect (`backdrop-blur-md`) when scrolled
- Responsive mobile menu with hamburger icon
- Logo placeholder with cyan accent color
- Clean navigation links with hover effects

### Homepage
- **Hero Section**: Large title, description, and action buttons
- **Stats Section**: Community statistics with icons
- **Features Section**: Key platform features with descriptions
- **CTA Section**: Call-to-action with prominent styling

### Leaderboard
- **Rank Display**: Medal icons for top 3 (🏆 Gold, 🥈 Silver, 🥉 Bronze)
- **Participant Info**: Avatar, name, and total score
- **Redemption Status**: Claimed (✅) or Not Claimed (⏳) badges
- **Progress Tracking**: 
  - Skill badges progress with purple bars
  - Arcade games progress with green bars
  - Format: current/total (e.g., 8/19)
- **Study Jam Status**: Completion badge with star icon
- **Responsive Table**: Smooth scrolling for 200+ participants
- **Real-time Updates**: Mock data with sorting capabilities

### Syllabus
- **Card-Based Layout**: Modern cards with hover effects and animations
- **Skill Badge Cards**: 
  - Cloud, ML, Web Development, Mobile, Data Analytics categories
  - Difficulty badges (Beginner/Intermediate/Advanced)
  - Estimated completion time
  - Icon-based visual representation
  - Direct "Go to Lab" buttons
- **Arcade Game Cards**: 
  - Game-style challenges with point systems
  - Purple/pink gradient design theme
  - "Play Game" action buttons
  - Points and completion tracking
- **Tabbed Navigation**: Switch between Skill Badges and Arcade Games
- **Progress Stats**: Overview cards showing completion statistics
- **Responsive Grid**: 1-4 columns based on screen size

### Footer
- Community credits with heart icon
- Quick links for important pages
- Responsive layout
- Clean, minimal design

## 🔧 Customization

The project uses Tailwind CSS for styling. Key color scheme:
- Primary: `cyan-600`
- Background: `cyan-100`
- Secondary: `cyan-50`

To customize colors, update the Tailwind classes throughout the components.

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- Mobile: `< 768px`
- Tablet: `768px - 1024px`
- Desktop: `> 1024px`

## 🔗 Live URLs

- **Homepage**: http://localhost:5174/
- **Leaderboard**: http://localhost:5174/leaderboard
- **Syllabus**: http://localhost:5174/syllabus

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

---

Made with ❤️ by the GDG Community
