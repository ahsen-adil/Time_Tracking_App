# TimeBuddy - Professional Time Tracking App

A beautiful, full-featured time tracking application built with React, TypeScript, and Tailwind CSS. Track your time across projects, analyze your productivity, and export your data - all without requiring authentication.

![TimeBuddy Screenshot](https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800)

## ✨ Features

### 🎯 Core Timer Functionality
- **Start, pause, resume, and stop timers** with real-time duration display
- **Project-based time tracking** with color-coded organization
- **Live timer widget** always visible while tracking
- **Offline support** - timers work without internet connection

### 📊 Analytics & Dashboard
- **Daily, weekly, and monthly summaries** of your time
- **Interactive charts** showing time distribution by project
- **Activity trends** with 7-day activity overview
- **Project performance analytics** with total time tracking

### 📝 Time Entry Management
- **Manual time entry** for activities you forgot to track
- **Edit and delete entries** with full CRUD functionality
- **Bulk time management** with intuitive interface
- **Detailed time logs** with start/end times and descriptions

### 🎨 Project Organization
- **Create unlimited projects** with custom colors
- **Project categorization** for better organization
- **Time allocation tracking** per project
- **Visual project identification** with color coding

### 📤 Export & Reporting
- **CSV export** of time entries for external analysis
- **Filtered exports** by date range or project
- **Detailed reports** including duration in hours and formatted time
- **Data portability** for backup and migration

### 📱 Modern UI/UX
- **Responsive design** works on desktop, tablet, and mobile
- **Dark theme** optimized for extended use
- **Professional styling** with gradient accents and smooth animations
- **Intuitive navigation** with sidebar organization

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn
- Modern web browser

### Installation & Running

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd time-buddy-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:8080`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

## 🎮 How to Use

### Getting Started
1. **Create your first project** - Go to Projects tab and click "New Project"
2. **Start tracking time** - Select a project, add a description, and hit "Start Timer"
3. **Monitor your progress** - The timer runs in the background while you work
4. **View analytics** - Check the Dashboard for insights into your productivity

### Timer Controls
- **▶️ Start**: Begin tracking time for a selected project
- **⏸️ Pause**: Temporarily pause the timer without losing progress
- **⏹️ Stop**: Complete the time entry and save it to your history
- **🔄 Reset**: Clear the current timer without saving

### Managing Projects
- **Add projects** with custom names and colors
- **Edit existing projects** to update details
- **Delete projects** (time entries remain intact)
- **View total time** spent on each project

### Time Entries
- **Add manual entries** for work done offline
- **Edit entries** to correct mistakes or add details
- **Delete unwanted entries** 
- **Export data** to CSV for external analysis

## 🏗️ Technical Architecture

### Frontend Stack
- **React 18** with TypeScript for type safety
- **Vite** for fast development and building
- **Tailwind CSS** for utility-first styling
- **Recharts** for data visualization
- **Radix UI** for accessible components

### Data Storage
- **LocalStorage** for persistent data without backend
- **Custom hooks** for data management and state
- **Real-time updates** with React state management
- **Offline-first design** ensures reliability

### Key Components
- `Timer` - Main timer widget with controls
- `Dashboard` - Analytics and charts
- `TimeEntries` - Entry management interface
- `ProjectManager` - Project CRUD operations
- `Sidebar` - Navigation and app layout

### Custom Hooks
- `useTimer` - Timer state and controls
- `useTimeEntries` - Time entry data management
- `useProjects` - Project data management
- `useLocalStorage` - Persistent storage utility

## 📊 Data Structure

### Projects
```typescript
interface Project {
  id: string;
  name: string;
  color: string;
  createdAt: Date;
}
```

### Time Entries
```typescript
interface TimeEntry {
  id: string;
  projectId: string;
  description: string;
  startTime: Date;
  endTime?: Date;
  duration: number; // seconds
  isRunning: boolean;
  createdAt: Date;
}
```

## 🎨 Design System

The app uses a comprehensive design system with:
- **Dark theme** optimized for productivity
- **Semantic color tokens** for consistent theming
- **Custom gradients** and shadows for depth
- **Smooth animations** with CSS transitions
- **Professional typography** with system fonts

## 🔧 Customization

### Adding New Features
1. Create new components in `src/components/`
2. Add custom hooks in `src/hooks/`
3. Update routing in `src/pages/Index.tsx`
4. Extend types in `src/types/timer.ts`

### Theming
- Modify colors in `src/index.css`
- Update Tailwind config in `tailwind.config.ts`
- Add custom gradients and effects

## 📝 Sample Data

The app includes sample projects:
- **Development** (Green) - For coding and technical work
- **Design** (Blue) - For creative and design tasks  
- **Meetings** (Amber) - For calls and collaboration

## 🚀 Deployment

### Static Hosting (Recommended)
Deploy the `dist` folder to:
- **Vercel** - Zero-config deployment
- **Netlify** - Drag & drop deployment
- **GitHub Pages** - Free hosting for public repos
- **AWS S3** - Scalable cloud hosting

### Docker (Optional)
```dockerfile
FROM nginx:alpine
COPY dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes with tests
4. Submit a pull request

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🎯 Roadmap

Future enhancements:
- **Team collaboration** features
- **Backend integration** options
- **Advanced reporting** with PDF export
- **Calendar integration** 
- **Time blocking** and scheduling
- **Mobile app** with Capacitor

---

**Built with ❤️ using modern web technologies for maximum productivity.**