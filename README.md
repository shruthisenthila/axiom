# Axiom

A modern React application providing accessibility-focused AI tools for students with learning disabilities. Built with Vite for fast development and optimized builds.

## Mission

At Axiom, we believe accessibility is the foundation of innovation in education. Our mission is to design technology that removes learning barriers and supports neurodiverse students — creating tools that are intuitive, adaptive, and inclusive for all.

## Features

- **Sidebar Navigation**: Toggleable sidebar menu for easy access to all tools
- **Flashcard Generator**: Transform content into interactive learning cards with AI-powered question generation
- **Reading Companion**: Personalized reading assistance with text simplification and comprehension support
- **Note Assist**: Smart note-taking with voice-to-text and accessibility features
- **Modern UI**: Clean, responsive design with glassmorphism effects and purple theme
- **Accessibility First**: Designed with neurodiverse students in mind

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Technology Stack

- **React 19** - UI library with modern hooks
- **React Router** - Client-side routing and navigation
- **Vite** - Build tool and dev server
- **CSS3** - Styling with modern features (gradients, backdrop-filter, grid, animations)
- **ESLint** - Code linting

## Project Structure

```
src/
├── components/
│   ├── HomePage.jsx + HomePage.css      # Landing page with mission statement
│   ├── Sidebar.jsx + Sidebar.css        # Navigation sidebar with toggle
│   ├── Layout.jsx + Layout.css          # Main layout wrapper
│   ├── FlashcardGenerator.jsx           # Flashcard tool page
│   ├── ReadingCompanion.jsx             # Reading tool page
│   ├── NoteAssist.jsx                   # Note-taking tool page
│   └── ToolPage.css                     # Shared tool page styles
├── App.jsx + App.css                    # Main application component
├── main.jsx                             # Application entry point
└── index.css                            # Global styles
```

## Features in Detail

### Sidebar Navigation
- Toggleable sidebar with smooth animations
- Active page highlighting
- Mobile-responsive design
- Accessibility-friendly navigation

### Homepage
- Mission statement and company branding
- Feature overview cards
- Call-to-action directing users to sidebar
- Purple gradient theme with glassmorphism effects

### Tool Pages
- Individual pages for each accessibility tool
- Feature lists and descriptions
- Consistent styling and layout
- Placeholder content ready for implementation

### Design System
- **Colors**: Purple gradient theme (#667eea to #764ba2)
- **Typography**: Inter font family for accessibility
- **Effects**: Glassmorphism with backdrop blur
- **Animations**: Smooth transitions and hover effects
- **Responsive**: Mobile-first design approach

## Accessibility Features

- High contrast colors for better readability
- Proper focus indicators for keyboard navigation
- Semantic HTML structure
- Screen reader friendly markup
- Smooth transitions and animations
- Responsive design for all devices

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under the MIT License.