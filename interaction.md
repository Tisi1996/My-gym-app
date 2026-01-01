# Gym Companion App - Interaction Design

## Core Philosophy
A privacy-first, gamified gym companion that users buy once and own forever. No subscriptions, no data collection, no accounts required.

## Navigation Structure
- **Bottom Navigation**: 6 main tabs (Home, Programs, Books, Motivation, Gamification, Settings)
- **Floating Action Button**: "Start Session" visible on all screens
- **Onboarding**: 3-screen flow before main app

## Interactive Components

### 1. Program Builder (Manual & AI)
**Location**: Programs Tab
**Interaction Flow**:
- User chooses between manual creation or AI assistant
- Manual: Form with fields for program name, days per week, exercises per day
- AI: Trigger copilot dialog with guided questionnaire
- Real-time preview of program structure
- Save and activate program

### 2. Training Session Logger
**Location**: Books Tab & FAB
**Interaction Flow**:
- Tap "Start Session" → Select program day
- Part 1: Quick form (bodyweight, mood, sleep, notes)
- Part 2: Training table with expandable sections
- Each exercise row: tap to edit sets/reps/weight
- Swipe gestures for quick actions (AMRAP, superset)
- Save session → XP gain animation

### 3. XP & Progress Tracker
**Location**: Home Tab & Gamification Tab
**Interaction Flow**:
- Animated XP bar with pulse effect on gains
- Level progression with visual milestones
- Mission cards with progress indicators
- Title unlock with confetti animation
- Weekly streak counter

### 4. Insights Dashboard
**Location**: Motivation Tab
**Interaction Flow**:
- Swipe between different insight categories
- Tap on metrics for detailed charts
- Trend visualization with touch interactions
- Correlation highlights (sleep vs performance)

## Key Interactive Elements

### Bottom Navigation
- Always visible with active state indicators
- Smooth transitions between tabs
- Badge notifications for missions/achievements

### Floating Action Button
- Prominent "Start Session" button
- Expands to show quick program selection
- Morphing animation on press

### Form Interactions
- Large touch targets (minimum 44px)
- Smart keyboard types for different inputs
- Auto-save functionality
- Validation with friendly error messages

### Gamification Elements
- XP gain animations
- Progress bars with smooth transitions
- Achievement unlock sequences
- Mission completion celebrations

## Data Interaction Patterns

### Local Storage
- All data stored in browser localStorage
- Automatic backup reminders
- Export functionality with email integration
- Import with conflict resolution

### Offline Functionality
- Service worker for offline capability
- Sync indicators when online
- Queue actions when offline

## Mobile-First Interactions
- Thumb-friendly button placement
- Swipe gestures for navigation
- Pull-to-refresh on data screens
- Haptic feedback for important actions
- Large, readable typography
- High contrast for outdoor use

## Accessibility Features
- High contrast mode
- Large text options
- Voice-over support
- Keyboard navigation
- Color-blind friendly indicators