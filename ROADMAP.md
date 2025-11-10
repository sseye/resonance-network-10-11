# Resonance Network - Development Roadmap

> A social networking app for introverts to connect deeply through compatibility-based matching

## Overview

**Project Goal:** Build a mobile app that helps introverts find meaningful connections through personality assessments and intelligent matching.

**Target Audience:** People seeking deeper social connections without the friction of traditional social media or dating apps.

**Tech Stack:**
- Frontend: Expo (React Native) + TypeScript
- Styling: Tailwind CSS (twrnc)
- Backend: Supabase (Database, Auth, Realtime)
- State Management: Zustand
- Forms: React Hook Form + Zod

---

## Phase 1: Foundation & Infrastructure (Weeks 1-2)

### 1.1 Backend Setup
- [ ] Install and configure Supabase client (`@supabase/supabase-js`)
- [ ] Set up Supabase project (database, authentication, storage)
- [ ] Create database schema for users, assessments, matches, chats
- [ ] Configure Row Level Security (RLS) policies

### 1.2 State Management & Data Layer
- [ ] Install Zustand for state management
- [ ] Install React Hook Form + Zod for form validation
- [ ] Set up AsyncStorage for offline persistence
- [ ] Create API service layer with error handling
- [ ] Implement authentication context/store

### 1.3 Core UI Components
- [ ] Build reusable form components (Input, Textarea, Radio, Checkbox, Slider)
- [ ] Create Progress indicators for assessments
- [ ] Build Modal/Dialog components
- [ ] Create Loading states and error boundaries
- [ ] Design system tokens (colors, spacing, typography)

---

## Phase 2: Authentication & Onboarding (Weeks 3-4)

### 2.1 Authentication Flows
- [ ] Welcome/Splash screen
- [ ] Sign up flow with email verification
- [ ] Login screen
- [ ] Password recovery
- [ ] Profile setup (name, photo, basic info)

### 2.2 Onboarding Experience
- [ ] App guidelines/intro screens
- [ ] Privacy and consent screens
- [ ] Tutorial on how assessments work
- [ ] Set location preferences

---

## Phase 3: Assessment System (Weeks 5-8)

### 3.1 Assessment Infrastructure
- [ ] Assessment question database schema
- [ ] Progress tracking system
- [ ] Answer storage and validation
- [ ] Assessment state management (pause/resume)

### 3.2 Assessment UI/UX
- [ ] Question screen with 15 assessment categories
- [ ] Response input components (scales, multiple choice, text)
- [ ] Progress bar and navigation
- [ ] Save draft functionality
- [ ] Review answers before submission

### 3.3 Assessment Categories (Build sequentially)
1. [ ] Love Map
2. [ ] Money Flow
3. [ ] Purpose & Flow
4. [ ] Mind & Emotion
5. [ ] Social Resonance
6. [ ] Creative Frequency
7. [ ] Work & Collaboration
8. [ ] Spiritual Compass
9. [ ] Body & Vitality
10. [ ] Home & Environment
11. [ ] Intellect & Curiosity
12. [ ] Power & Influence
13. [ ] Time & Structure
14. [ ] Knowledge & Learning
15. [ ] Legacy & Contribution

---

## Phase 4: Report Generation (Weeks 9-10)

### 4.1 Report Agent Integration
- [ ] Backend function to process assessment data
- [ ] Map answers to trait vectors (empathy, structure, risk, etc.)
- [ ] Generate personalized insights text
- [ ] Store report in database

### 4.2 Report UI
- [ ] Personal insights screen
- [ ] Trait visualization (charts, graphs)
- [ ] Strengths and growth areas
- [ ] Share report functionality

---

## Phase 5: Matching System (Weeks 11-14)

### 5.1 Matching Algorithm (Backend Agent)
- [ ] Compatibility scoring algorithm
- [ ] Trait vector comparison
- [ ] Weighted scoring by category
- [ ] Ranking and sorting logic
- [ ] Batch processing for all users

### 5.2 Matches Screen
- [ ] Match list with compatibility scores
- [ ] Filter by location (radius selector)
- [ ] Match profile preview cards
- [ ] Detailed match profile view
- [ ] Compatibility breakdown visualization

### 5.3 Match Interaction
- [ ] Like/pass on matches
- [ ] Send connection requests
- [ ] View mutual compatibility insights

---

## Phase 6: Chat & Messaging (Weeks 15-17)

### 6.1 Real-time Chat Infrastructure
- [ ] Supabase Realtime subscriptions
- [ ] Message database schema
- [ ] Typing indicators
- [ ] Read receipts
- [ ] Push notifications setup

### 6.2 Chat UI
- [ ] Chat list screen (conversations)
- [ ] Individual chat screen
- [ ] Message bubbles (sent/received)
- [ ] Image/media sharing
- [ ] Emoji reactions

### 6.3 Chat Features
- [ ] Search conversations
- [ ] Archive/mute conversations
- [ ] Block/report users
- [ ] Delete messages

---

## Phase 7: Network Management (Weeks 18-19)

### 7.1 Network/Favorites System
- [ ] Add to favorites/network
- [ ] Network list screen
- [ ] Filter network by location
- [ ] Network member profiles
- [ ] Remove from network

### 7.2 Profile Management
- [ ] Edit personal profile
- [ ] Update assessment answers
- [ ] Privacy settings
- [ ] Notification preferences
- [ ] Account settings

---

## Phase 8: Polish & Optimization (Weeks 20-22)

### 8.1 Performance
- [ ] Optimize list rendering (FlatList)
- [ ] Image caching and optimization
- [ ] Reduce bundle size
- [ ] Database query optimization
- [ ] Implement pagination

### 8.2 User Experience
- [ ] Animations and transitions
- [ ] Haptic feedback
- [ ] Empty states
- [ ] Error handling improvements
- [ ] Accessibility (screen reader support)

### 8.3 Testing
- [ ] Unit tests for utilities
- [ ] Integration tests for flows
- [ ] E2E tests for critical paths
- [ ] User acceptance testing

---

## Phase 9: Launch Preparation (Weeks 23-24)

### 9.1 App Store Setup
- [ ] App store assets (screenshots, descriptions)
- [ ] Privacy policy and terms of service
- [ ] App review preparation
- [ ] Beta testing (TestFlight/Google Play Beta)

### 9.2 Final QA
- [ ] Cross-device testing
- [ ] Performance benchmarking
- [ ] Security audit
- [ ] Content moderation setup
- [ ] Analytics integration
- [ ] Remove dev-only conveniences (e.g., stored sign-in credentials) before release

---

## Technical Dependencies

### Immediate (Phase 1)
```bash
npm install @supabase/supabase-js zustand react-hook-form zod @react-native-async-storage/async-storage axios
```

### Mid-term (Phases 3-6)
```bash
npm install react-native-gesture-handler react-native-keyboard-aware-scroll-view expo-image-picker expo-notifications @gorhom/bottom-sheet victory-native
```

### Later (Phases 6-8)
```bash
npm install expo-av expo-location @sentry/react-native react-native-mmkv
```

---

## Key Architectural Decisions

1. **File Structure:** Feature-based folders (`features/auth`, `features/assessment`, `features/chat`)
2. **Navigation:** Expo Router with stack + tabs combination
3. **API Layer:** Centralized Supabase service with typed responses
4. **Forms:** React Hook Form + Zod for all user inputs
5. **Styling:** twrnc for Tailwind-style consistency
6. **Testing:** Jest + React Native Testing Library

---

## Assessment Question Mapping

Each of the 15 assessments maps to universal trait vectors:

**Trait Keys:**
- `empathy` - Understanding and sharing others' feelings
- `structure` - Preference for order and planning
- `risk` - Comfort with uncertainty and taking chances
- `energy` - Social and physical vitality
- `openness` - Receptivity to new experiences
- `discipline` - Self-control and consistency
- `focus` - Concentration and attention span
- `creativity` - Imaginative and artistic expression
- `trust` - Confidence in others and relationships
- `generosity` - Willingness to give and share
- `communication` - Expression and interpersonal skills
- `vision` - Long-term thinking and purpose

**Assessment Categories:**
1. Love Map → empathy, trust, communication
2. Money Flow → risk, discipline, generosity
3. Purpose & Flow → vision, focus, creativity
4. Mind & Emotion → empathy, structure, trust
5. Social Resonance → energy, communication, openness
6. Creative Frequency → creativity, openness, discipline
7. Work & Collaboration → structure, communication, generosity
8. Spiritual Compass → openness, trust, vision
9. Body & Vitality → energy, discipline, focus
10. Home & Environment → structure, creativity, openness
11. Intellect & Curiosity → openness, focus, communication
12. Power & Influence → energy, communication, vision
13. Time & Structure → structure, discipline, focus
14. Knowledge & Learning → openness, discipline, communication
15. Legacy & Contribution → vision, generosity, empathy

---

## User Flow (Version 1)

1. User enters app
2. Reads guidelines
3. Takes assessments (15 categories)
4. Gets personalized report based on assessment data
5. Opens up matches (filtered by compatibility)
6. Filters matches by location
7. Starts chats with compatible matches
8. Adds favorite chats to network
9. Manages network (filtered by location)

---

## Success Metrics

- User completion rate of assessments
- Quality of matches (user feedback)
- Conversation initiation rate
- Network growth per user
- User retention (30-day, 90-day)
- Time to first meaningful connection

---

## Next Steps

Start with Phase 1.1 - Backend Setup by creating a Supabase project and installing dependencies.
