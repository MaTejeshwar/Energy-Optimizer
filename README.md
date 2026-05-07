# VoltMind: AI-Powered Energy Optimizer

VoltMind is a high-fidelity, futuristic energy optimization dashboard designed for college hostels and large campuses. It leverages simulated AI-driven insights to monitor, predict, and optimize energy consumption across multiple blocks in real-time.

![VoltMind Dashboard](https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop)

## 🚀 Key Features

- **Real-time Telemetry**: Live monitoring of campus-wide energy consumption with dynamic updates.
- **AI Forecasting**: Predictive models that estimate future usage and identify potential savings.
- **Block-Level Analytics**: Detailed breakdown of energy load, occupancy, and efficiency ratings for individual hostel blocks.
- **Smart Insights**: AI-generated recommendations for automated lighting control and peak load shifting.
- **Gamification**: A leaderboard system that ranks blocks based on their "Eco Score" to encourage energy-saving behavior.
- **Modern UI/UX**: A sleek, dark-themed interface built with glassmorphism, neon accents, and smooth Framer Motion transitions.

## 🛠️ Technology Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS 4, Vanilla CSS
- **Animations**: Framer Motion
- **Visualizations**: Recharts
- **Icons**: Lucide React
- **Deployment**: Optimized for Vercel

## 📂 Project Structure

```text
├── src/
│   ├── components/      # Reusable UI components (Header, Sidebar, LoadingScreen)
│   ├── pages/           # Application views (Dashboard, Analytics, AIInsights, etc.)
│   ├── assets/          # Static assets and global styles
│   ├── App.tsx          # Root component and routing
│   └── main.tsx         # Application entry point
├── public/              # Static assets
└── vercel.json          # Deployment configuration
```

## ⚙️ Getting Started

### Prerequisites

- Node.js (Latest LTS recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## 🧠 Backend & AI Engine

Currently, the AI engine and energy analytics are **simulated within the frontend layer** to provide a high-fidelity prototype experience. The data logic is designed to be easily swappable with a real Node.js/Python backend via REST or GraphQL APIs in future iterations.

## 📄 License

This project is open-source and available for hackathons and educational purposes.
```
