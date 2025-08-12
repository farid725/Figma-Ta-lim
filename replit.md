# Figma Academy - Interactive Learning Platform

## Overview

Figma Academy is a comprehensive interactive web-based learning platform designed to teach Figma design skills in Uzbek language. The application features a complete curriculum with 32 professional lessons, 52 practice exercises, searchable keyboard shortcuts reference, 50-question quiz system, and daily challenges. Built as a single-page application with responsive design, it provides an engaging educational experience for users learning Figma design from beginner to advanced levels. Developed by Design13 team.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Single Page Application (SPA)**: Built with vanilla HTML, CSS, and JavaScript without any frontend frameworks
- **Component-based Structure**: Modular design with separate sections for different functionalities (lessons, practice, quiz, shortcuts, daily challenges)
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox for layout management
- **Navigation System**: Dynamic section switching using JavaScript without page refreshes

### Styling Architecture
- **CSS Custom Properties**: Extensive use of CSS variables for consistent theming and easy maintenance
- **Design System**: Well-defined color palette, spacing, shadows, and border radius variables
- **Modular CSS**: Organized styles with clear separation of concerns (reset, base styles, components)
- **Icon Integration**: Font Awesome icons for visual enhancement throughout the interface

### Data Management
- **Client-side Data Storage**: Lesson data, quiz questions, and user progress stored in JavaScript objects
- **Local State Management**: Application state managed through vanilla JavaScript without external state management libraries
- **Progressive Lesson Structure**: Hierarchical lesson organization with difficulty levels (beginner, intermediate, advanced)

### Interactive Features
- **Multi-section Interface**: Home, lessons (32), practice (52), shortcuts (50+), quiz (50 questions), and daily challenge sections
- **Dynamic Content Rendering**: JavaScript-driven content updates based on user navigation
- **Educational Components**: Structured learning modules with descriptions, difficulty indicators, and progress tracking
- **Quiz System**: Complete scoring system with percentage calculation and performance feedback
- **Practice Solutions**: Toggle-able solution viewing for all practice exercises
- **Search Functionality**: Real-time search through keyboard shortcuts with platform filtering (Windows/Mac)
- **Daily Challenges**: Random challenge generator with difficulty levels and time estimates
- **Mobile Navigation**: Hamburger menu with smooth animations for mobile devices

### Content Features
- **32 Professional Lessons**: Covering beginner to advanced Figma techniques
- **52 Practice Exercises**: Hands-on exercises with detailed solutions
- **50+ Keyboard Shortcuts**: Comprehensive shortcuts table with Windows/Mac variants
- **50 Quiz Questions**: Multiple choice questions with immediate scoring feedback
- **10 Daily Challenges**: Rotating design challenges to keep users engaged
- **Progress Tracking**: Visual indicators for lesson difficulty and quiz progress

## External Dependencies

### Third-party Libraries
- **Font Awesome 6.0.0**: Icon library loaded via CDN for UI iconography
- **Inter Font Family**: Modern typography stack with system font fallbacks

### Browser APIs
- **DOM Manipulation**: Native JavaScript DOM APIs for dynamic content management
- **Local Storage** (implied): Browser storage for user progress and preferences
- **CSS Grid and Flexbox**: Modern CSS layout systems for responsive design

### Development Stack
- **Pure Web Technologies**: No build tools or bundlers required - direct HTML/CSS/JavaScript implementation
- **CDN Dependencies**: External resources loaded via content delivery networks for optimal performance