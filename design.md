# Gym Companion App - Design Style Guide

## Design Philosophy

### Visual Language
- **Mythic Minimalism**: Clean, powerful aesthetics that feel both ancient and futuristic
- **Supportive Humor**: Playful elements that motivate without mocking
- **Privacy-First**: Design choices that reinforce data ownership and trust
- **Thumb-Friendly**: Every interaction optimized for single-handed mobile use

### Color Palette
- **Deep Iron Black** (#0F0F0F): Primary background, text
- **Electric Steel Blue** (#3A7AFE): Primary accent, CTAs, XP bars
- **Emerald Lift Green** (#2ECC71): Success states, achievements, progress
- **Warm Amber** (#F1C40F): Highlights, warnings, special elements
- **Soft Graphite** (#1A1A1A): Secondary backgrounds, cards

### Typography
- **Primary Font**: Inter (fallback: SF Pro, system fonts)
- **Display**: Bold weights for headings and important metrics
- **Body**: Regular weights for readable content
- **Monospace**: For numbers, stats, and data tables
- **Hierarchy**: Large headings, medium subheadings, small body text for mobile

## Visual Effects & Styling

### Used Libraries
- **Anime.js**: XP bar animations, mission completion celebrations
- **Typed.js**: Typewriter effect for motivational messages
- **ECharts.js**: Progress charts and data visualization
- **Splide**: Image carousels for program galleries
- **p5.js**: Particle effects for achievement unlocks

### Animation Effects
- **XP Bar Pulse**: Gentle glow animation when gaining experience
- **Confetti Burst**: Particle celebration on mission/title unlock
- **Typewriter Text**: Motivational messages appear character by character
- **Card Hover States**: Subtle elevation changes (mobile-friendly)
- **Progress Morphing**: Smooth transitions between different data states

### Header & Background Effects
- **Solid Background**: Deep Iron Black (#0F0F0F) throughout
- **Gradient Accents**: Subtle gradients using primary colors on cards
- **Glow Effects**: Soft outer glow on interactive elements
- **Particle System**: Floating particles for achievement celebrations

### Component Styling

#### Cards
- Rounded corners (12px radius)
- Subtle shadows with colored tints
- Full-width on mobile with small margins
- High contrast text

#### Buttons
- Large touch targets (minimum 48px height)
- Full-width for primary actions
- Rounded corners matching cards
- Clear hierarchy with color and size

#### Input Fields
- Large, thumb-friendly sizing
- Clear labels and placeholders
- Real-time validation feedback
- Auto-focus on mobile

#### Navigation
- Bottom-fixed with backdrop blur
- Active state indicators
- Badge notifications for achievements
- Smooth transition animations

### Gamification Visual Design

#### XP System
- Animated progress bar with Electric Steel Blue
- Pulsing glow effects on XP gain
- Level milestone celebrations
- Visual hierarchy for different XP amounts

#### Missions
- Card-based layout with progress indicators
- Color-coded difficulty levels
- Completion animations with particle effects
- Streak counters with flame icons

#### Titles
- Unlock animations with dramatic reveals
- Mythic naming with humorous undertones
- Badge-style visual representation
- Collection gallery layout

### Data Visualization
- **Monochromatic Charts**: Using variations of Electric Steel Blue
- **High Contrast**: Ensuring readability in all lighting conditions
- **Touch Interactions**: Tap for details, swipe for time periods
- **Animated Transitions**: Smooth data updates and changes

### Mobile Optimization
- **Thumb Zones**: All primary actions within comfortable reach
- **Large Touch Targets**: Minimum 44px for accessibility
- **High Contrast**: Optimized for outdoor gym use
- **Fast Loading**: Minimal assets, optimized images
- **Offline Indicators**: Clear visual feedback for connection status

### Accessibility Features
- **High Contrast Mode**: Alternative color scheme for visibility
- **Large Text Options**: Scalable typography
- **Color-Blind Friendly**: Patterns and shapes supplement color
- **Voice-Over Support**: Semantic HTML structure
- **Keyboard Navigation**: Full app functionality without touch

## Content Tone Guidelines
- **Encouraging**: "You crushed that session!" instead of "Session completed"
- **Playful**: Mythic titles with humor ("The Eternal Beginner")
- **Supportive**: Focus on progress over perfection
- **Personal**: Direct address to user
- **Celebratory**: Make every achievement feel significant