# Gym Companion App - Project Outline

## File Structure

### Core HTML Pages
- **index.html** - Main app interface with bottom navigation
- **onboarding.html** - 3-screen onboarding flow
- **session.html** - Training session logging interface

### JavaScript Files
- **main.js** - Core app logic, navigation, and data management
- **storage.js** - Local storage management and data persistence
- **gamification.js** - XP system, missions, and achievements logic

### Resources Directory
- **resources/** - Images, icons, and media assets
  - **hero/** - Hero images for different sections
  - **achievements/** - Badge and title images
  - **exercises/** - Exercise demonstration images
  - **backgrounds/** - Background textures and patterns

## Page-by-Page Breakdown

### 1. Onboarding (onboarding.html)
**Purpose**: Introduce app philosophy and privacy focus
**Screens**:
- Welcome screen with hero image and core message
- How It Works with 3 animated cards
- Privacy statement with emphasis on data ownership
**Key Features**:
- Typewriter animation for main messages
- Smooth transitions between screens
- Direct navigation to main app after completion

### 2. Main App Interface (index.html)
**Purpose**: Primary app container with bottom navigation
**Sections**:
- Home Tab - Today's training, XP bar, quick stats
- Programs Tab - Program selection and creation
- Books Tab - Training history and session logs
- Motivation Tab - Insights and progress tracking
- Gamification Tab - XP, missions, titles, achievements
- Settings Tab - Backup, theme, privacy settings
**Key Features**:
- Floating Action Button for "Start Session"
- Bottom navigation with active states
- Smooth tab transitions
- Persistent XP bar across all tabs

### 3. Session Logger (session.html)
**Purpose**: Comprehensive training session tracking
**Components**:
- Part 1: General session info (date, bodyweight, mood, sleep)
- Part 2: Training table with three sections:
  - Warm-Up & Entry
  - Main Exercises
  - Exit/Health/Finisher
**Key Features**:
- Editable table rows with large touch targets
- Quick action buttons (AMRAP, superset)
- Auto-save functionality
- XP gain animation on completion

## Interactive Components Detail

### 1. Program Builder
**Location**: Programs Tab
**Functionality**:
- Manual program creation form
- AI program creator (simulated with questionnaire)
- Program library with pre-made options
- Full editing capabilities for all program elements

### 2. XP & Gamification System
**Location**: Multiple tabs
**Functionality**:
- XP calculation and level progression
- Mission tracking and completion
- Title unlock system with humorous names
- Achievement badges and celebrations

### 3. Training Insights
**Location**: Motivation Tab
**Functionality**:
- Volume, reps, sets tracking
- Personal record detection
- Sleep and mood correlation analysis
- Weekly and monthly trend visualization

### 4. Data Management
**Location**: Settings Tab
**Functionality**:
- Local storage management
- Email backup/export functionality
- Import backup with conflict resolution
- Privacy settings and data ownership

## Technical Implementation

### Storage Schema
1. **User Profile**: Basic user info and preferences
2. **Programs**: Custom and pre-made training programs
3. **Program Days**: Individual days within programs
4. **Training Sessions**: Logged workout data
5. **Training Session Rows**: Individual exercise data
6. **Missions**: Available and active missions
7. **Mission Progress**: User progress on missions
8. **Titles & Achievements**: Unlocked rewards
9. **App Settings**: Theme, backup preferences

### Animation Libraries Integration
- **Anime.js**: XP bar animations, celebration effects
- **Typed.js**: Motivational message reveals
- **ECharts.js**: Progress charts and data visualization
- **Splide**: Program and achievement galleries
- **p5.js**: Particle effects for celebrations

### Mobile Optimization
- Touch-friendly interface design
- Offline functionality with service worker
- Fast loading with minimal assets
- Thumb-zone optimization for navigation
- High contrast for outdoor visibility

## Content Strategy

### Motivational Messaging
- Encouraging tone with mythic humor
- Personal progress celebration
- Supportive failure messaging
- Achievement recognition

### Gamification Elements
- Creative title names ("The Eternal Beginner")
- Mission variety and progression
- XP system with meaningful rewards
- Social sharing integration (optional)

### Privacy Communication
- Clear messaging about data ownership
- Transparent backup processes
- No account requirement emphasis
- Trust-building design choices