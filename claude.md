# Resonance Network - Project Context

> Context document for AI assistants working on the Resonance Network mobile application

---

## Project Overview

**Name:** Resonance Network
**Type:** Social Networking Mobile Application
**Platform:** iOS, Android, Web (via Expo)
**Status:** In Development (Phase 1)

---

## The Big Picture

### What is Resonance Network?

Resonance Network is a new type of social networking application focused on bringing introverts together in a way that makes sense to them - at their own pace, in their own way. It's a more personal way of connecting.

### Problem Statement

**The Problem:** Loneliness and isolation among introverts who struggle with:
- Traditional social media's performative nature
- Awkward group social situations
- Dating app dynamics that require "marketing yourself"
- Shallow connections that don't lead to meaningful relationships

**The Solution:** Reduce friction and work required to meet people that make sense to you through:
- Deep personality assessments
- Intelligent compatibility matching
- Private, meaningful conversations
- Authentic connection without performance pressure

### Value Proposition

**Real connection** - Not followers, likes, or swipes. Genuine compatibility-based relationships.

---

## Target Audience

### Primary Users

People who:
- Don't have active social lives but want to connect
- Desire deeper connections without "marketing themselves"
- Feel uncomfortable in traditional social or dating scenarios
- Feel "out" and want to find people they genuinely resonate with
- Are introverted or socially selective
- Value authenticity over popularity

### User Needs

- Low-pressure environment to meet compatible people
- Scientific/data-driven approach to compatibility
- Privacy and control over their social interactions
- Time to process and respond at their own pace
- Meaningful connections over quantity

---

## Tech Stack

### Frontend
- **Framework:** Expo (React Native) SDK 54
- **Language:** TypeScript
- **Styling:** Tailwind CSS via twrnc
- **UI Components:** Custom shadcn-style components
- **Icons:** Lucide React Native
- **Navigation:** Expo Router v6 (file-based routing)
- **Animations:** React Native Reanimated v4
- **State Management:** Zustand (to be installed)
- **Forms:** React Hook Form + Zod (to be installed)

### Backend
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **Real-time:** Supabase Realtime
- **Storage:** Supabase Storage
- **Edge Functions:** Supabase Edge Functions (for agents)

### Backend Agents
1. **Matching Agent** - Reads user data, scores compatibility, creates rankings
2. **Report Agent** - Generates personalized insights from assessment data

---

## Application Architecture

### High-Level Flow (Version 1)

```
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ 1. User enters app                              â”‚
â”‚ 2. Reads guidelines                             â”‚
â”‚ 3. Takes assessments (15 categories)            â”‚
â”‚ 4. Gets personalized report                     â”‚
â”‚ 5. Opens matches (compatibility-based)          â”‚
â”‚ 6. Filters matches by location                  â”‚
â”‚ 7. Initiates chats                              â”‚
â”‚ 8. Adds favorites to network                    â”‚
â”‚ 9. Manages network (filterable by location)     â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

### Core Features

1. **Assessments** - Users answer questions across 15 life categories
2. **Database** - Secure storage of user answers and profiles
3. **Matching Agent** - Scores and ranks user compatibility
4. **Report Agent** - Generates insights about each user
5. **Matches** - Browse compatible users (with location filters)
6. **Chats** - Private conversations with matches
7. **Network** - Favorite/saved connections (with location filters)

---

## Assessment System

### 15 Assessment Categories

Each assessment contains 10 questions designed to map to universal personality traits.

#### 1. Love Map
**Goal:** Emotional connection and relationship style
**Traits Measured:** empathy, trust, communication

**Questions:**
1. How comfortable are you with expressing affection openly?
2. When conflict arises, do you tend to withdraw or confront it?
3. How much alone time do you need to feel balanced?
4. Which feels more natural: giving or receiving love?
5. How secure do you feel when your partner is distant?
6. What's your favorite way to show care? (acts, words, time, touch, gifts)
7. Do you value shared goals or emotional closeness more?
8. How important is deep communication over physical chemistry?
9. What usually restores harmony after disagreement?
10. What do you most want to experience in love right now?

#### 2. Money Flow
**Goal:** Relationship to value and resources
**Traits Measured:** risk, discipline, generosity

**Questions:**
1. How confident are you in managing money day to day?
2. Do you enjoy taking financial risks?
3. How stable are your current income sources?
4. Do you usually spend for comfort or invest for growth?
5. How organized are you with budgeting or saving?
6. What do you most enjoy doing that could earn income?
7. How important is freedom vs. security in your work life?
8. When money flows in, do you share, reinvest, or hold?
9. What skill or asset do you think you're underusing?
10. What kind of partnership could improve your financial life?

#### 3. Purpose & Flow
**Goal:** Natural motivation and direction
**Traits Measured:** vision, focus, creativity

**Questions:**
1. What activities make you lose track of time?
2. Do you work best alone or in a group?
3. How often do you feel connected to a larger purpose?
4. Do you prefer to start things or finish them?
5. How comfortable are you with uncertainty in life direction?
6. What themes keep reappearing in your interests?
7. What kind of environment makes you feel "in flow"?
8. When you hit obstacles, do you persist or pivot?
9. What's one contribution you want to make to others?
10. How supported do you feel in pursuing that purpose?

#### 4. Mind & Emotion
**Goal:** Emotional intelligence and resilience
**Traits Measured:** empathy, structure, trust

**Questions:**
1. How aware are you of your emotions in real time?
2. How easily do you recover after setbacks?
3. How often do you suppress emotion to stay composed?
4. Do you process feelings internally or by sharing them?
5. How well do you understand what others feel?
6. When stressed, what helps you regain balance fastest?
7. How do you react to criticism?
8. How do you usually make important decisionsâ€”logic or intuition?
9. What emotion are you most comfortable showing?
10. What emotion do you find hardest to express?

#### 5. Social Resonance
**Goal:** Social energy and communication
**Traits Measured:** energy, communication, openness

**Questions:**
1. How energized do you feel by social gatherings?
2. How comfortable are you initiating conversations?
3. Do people often seek your advice or approval?
4. How much do you rely on humor to connect?
5. How do you handle awkward silence?
6. Do you prefer small groups or large crowds?
7. How easily do you read social cues?
8. How often do you lead versus follow in group settings?
9. How open are you to new people?
10. What makes you feel most seen socially?

#### 6. Creative Frequency
**Goal:** Creativity and expression
**Traits Measured:** creativity, openness, discipline

**Questions:**
1. How often do you create purely for pleasure?
2. Do ideas come in bursts or gradually?
3. How disciplined are you about finishing creative work?
4. Do you prefer structure or improvisation when creating?
5. How do you handle creative blocks?
6. What inspires your imagination most often?
7. How sensitive are you to beauty, color, or sound?
8. Do you like sharing your creations publicly?
9. How do you respond to feedback on your work?
10. What creative dream would you pursue if nothing held you back?

#### 7. Work & Collaboration
**Goal:** Team and productivity style
**Traits Measured:** structure, communication, generosity

**Questions:**
1. How reliable are you with deadlines?
2. Do you prefer clear instructions or open freedom?
3. How do you handle team conflict?
4. How comfortable are you delegating work?
5. What motivates you more: recognition or results?
6. How do you respond when plans change suddenly?
7. Do you thrive in leadership or support roles?
8. How do you track your progress toward goals?
9. How do you prefer feedback: gentle or direct?
10. What type of teammate brings out your best?

#### 8. Spiritual Compass
**Goal:** Inner belief and sense of meaning
**Traits Measured:** openness, trust, vision

**Questions:**
1. Do you feel life has an underlying purpose?
2. How often do you reflect or meditate?
3. How comfortable are you with uncertainty or mystery?
4. Where do you find strength during difficulty?
5. How much do you value ritual or sacred practice?
6. What beliefs guide your daily choices?
7. How do you experience connection to something larger than yourself?
8. How tolerant are you of differing beliefs?
9. How often do you feel gratitude spontaneously?
10. What brings you the deepest peace?

#### 9. Body & Vitality
**Goal:** Physical energy and embodiment
**Traits Measured:** energy, discipline, focus

**Questions:**
1. How much energy do you typically have during the day?
2. How consistent are your sleep habits?
3. How active are you weekly?
4. How aware are you of signals from your body?
5. How do you handle physical stress or pain?
6. Do you prefer stillness or movement for restoration?
7. How mindful are you about food and nutrition?
8. How do you manage rest vs. drive?
9. How often do you feel physically confident?
10. What physical practice grounds you most?

#### 10. Home & Environment
**Goal:** Relationship to place and order
**Traits Measured:** structure, creativity, openness

**Questions:**
1. How important is aesthetic beauty in your surroundings?
2. Do you keep your space minimal or filled with life?
3. How affected are you by clutter or disorder?
4. How attached are you to your current location?
5. How often do you rearrange or refresh your space?
6. How do you feel in nature?
7. Do you prefer stability or frequent change of environment?
8. How do you welcome guests or visitors?
9. How well does your space reflect your inner self?
10. What's missing from your ideal environment?

#### 11. Intellect & Curiosity
**Goal:** Thinking style and learning orientation
**Traits Measured:** openness, focus, communication

**Questions:**
1. How often do you seek out new ideas or knowledge?
2. How comfortable are you with abstract thinking?
3. Do you prefer theory or practical application?
4. How do you organize what you learn?
5. How often do you question assumptions?
6. How do you respond to unfamiliar perspectives?
7. Do you enjoy teaching others what you know?
8. Do you work better with structure or exploration?
9. How easily do you focus for long periods?
10. What topic could you talk about endlessly?

#### 12. Power & Influence
**Goal:** Confidence and leadership energy
**Traits Measured:** energy, communication, vision

**Questions:**
1. How easily do you speak up in groups?
2. Do you enjoy taking responsibility for outcomes?
3. How persuasive are you when presenting ideas?
4. How comfortable are you with competition?
5. How do you handle authority figures?
6. Do others naturally follow your lead?
7. How often do you stand up for others?
8. Do you prefer guiding or collaborating?
9. How do you respond when challenged publicly?
10. What cause or mission would you champion if you had full influence?

#### 13. Time & Structure
**Goal:** Relationship with time, order, and planning
**Traits Measured:** structure, discipline, focus

**Questions:**
1. How punctual are you naturally?
2. Do you plan ahead or act spontaneously?
3. How do you track your tasks or goals?
4. How often do you feel rushed?
5. How comfortable are you with routine?
6. How do you respond when plans collapse?
7. Do you multitask or focus deeply on one thing?
8. How long can you stay disciplined on repetitive work?
9. How often do you reflect on how you spend time?
10. What one habit would make your life smoother?

#### 14. Knowledge & Learning
**Goal:** Learning process and communication
**Traits Measured:** openness, discipline, communication

**Questions:**
1. Do you learn best by reading, watching, or doing?
2. How often do you seek feedback on your learning?
3. Do you prefer solitary or group learning?
4. How do you handle not knowing something?
5. How often do you teach or mentor others?
6. How do you track your progress when learning new things?
7. Do you enjoy mastery or exploration more?
8. How often do you update your beliefs with new information?
9. How do you evaluate sources of truth?
10. What skill are you most excited to learn next?

#### 15. Legacy & Contribution
**Goal:** Meaning, service, and long-term impact
**Traits Measured:** vision, generosity, empathy

**Questions:**
1. What kind of mark do you hope to leave on others?
2. How much do you think about your long-term impact?
3. How often do you contribute to something beyond yourself?
4. How comfortable are you sharing credit for success?
5. How do you define success personally?
6. What problem in the world pulls at you most?
7. How much do you value recognition vs. quiet influence?
8. Who do you most want to help or empower?
9. How consistent are your actions with your values?
10. If you had full resources, what would you build or change first?

---

## Universal Trait Mapping

### 12 Core Traits

All assessment questions map to these universal trait vectors for matching:

1. **empathy** - Understanding and sharing others' feelings
2. **structure** - Preference for order and planning
3. **risk** - Comfort with uncertainty and taking chances
4. **energy** - Social and physical vitality
5. **openness** - Receptivity to new experiences
6. **discipline** - Self-control and consistency
7. **focus** - Concentration and attention span
8. **creativity** - Imaginative and artistic expression
9. **trust** - Confidence in others and relationships
10. **generosity** - Willingness to give and share
11. **communication** - Expression and interpersonal skills
12. **vision** - Long-term thinking and purpose

### Trait-to-Assessment Mapping

| Assessment | Primary Traits Measured |
|-----------|------------------------|
| Love Map | empathy, trust, communication |
| Money Flow | risk, discipline, generosity |
| Purpose & Flow | vision, focus, creativity |
| Mind & Emotion | empathy, structure, trust |
| Social Resonance | energy, communication, openness |
| Creative Frequency | creativity, openness, discipline |
| Work & Collaboration | structure, communication, generosity |
| Spiritual Compass | openness, trust, vision |
| Body & Vitality | energy, discipline, focus |
| Home & Environment | structure, creativity, openness |
| Intellect & Curiosity | openness, focus, communication |
| Power & Influence | energy, communication, vision |
| Time & Structure | structure, discipline, focus |
| Knowledge & Learning | openness, discipline, communication |
| Legacy & Contribution | vision, generosity, empathy |

---

## Data Architecture

### Key Database Tables

#### users
- id (uuid, primary key)
- email (text, unique)
- name (text)
- photo_url (text)
- location (geography/point)
- location_name (text)
- created_at (timestamp)
- updated_at (timestamp)

#### assessments
- id (uuid, primary key)
- user_id (uuid, foreign key)
- category (text) - one of 15 categories
- answers (jsonb) - array of question answers
- completed_at (timestamp)
- created_at (timestamp)

#### trait_scores
- id (uuid, primary key)
- user_id (uuid, foreign key)
- empathy (float)
- structure (float)
- risk (float)
- energy (float)
- openness (float)
- discipline (float)
- focus (float)
- creativity (float)
- trust (float)
- generosity (float)
- communication (float)
- vision (float)
- updated_at (timestamp)

#### user_reports
- id (uuid, primary key)
- user_id (uuid, foreign key)
- insights (text) - generated by Report Agent
- strengths (jsonb)
- growth_areas (jsonb)
- generated_at (timestamp)

#### matches
- id (uuid, primary key)
- user_id (uuid, foreign key)
- matched_user_id (uuid, foreign key)
- compatibility_score (float)
- category_scores (jsonb)
- created_at (timestamp)
- status (text) - pending, accepted, rejected

#### conversations
- id (uuid, primary key)
- user_1_id (uuid)
- user_2_id (uuid)
- last_message_at (timestamp)
- created_at (timestamp)

#### messages
- id (uuid, primary key)
- conversation_id (uuid, foreign key)
- sender_id (uuid, foreign key)
- content (text)
- read_at (timestamp)
- created_at (timestamp)

#### network
- id (uuid, primary key)
- user_id (uuid, foreign key)
- connection_id (uuid, foreign key)
- added_at (timestamp)

---

## Matching Algorithm

### Compatibility Scoring

1. **Calculate Trait Vectors** - Convert assessment answers to 12 trait scores (0-100)
2. **Compare Vectors** - Calculate similarity between user pairs
3. **Weighted Scoring** - Apply category weights based on importance
4. **Final Score** - Aggregate to overall compatibility percentage

### Scoring Formula

```
compatibility_score = Î£(weight_i Ã— similarity_i) / Î£(weight_i)

where:
- similarity_i = 100 - |trait_A_i - trait_B_i|
- weight_i = importance factor for trait i
```

### Category Weights (Adjustable)

- empathy: 10%
- trust: 10%
- communication: 10%
- openness: 8%
- vision: 8%
- energy: 8%
- creativity: 8%
- generosity: 8%
- structure: 8%
- discipline: 7%
- focus: 7%
- risk: 8%

---

## Report Generation

### Report Agent Process

1. **Data Input** - Receive user's assessment answers
2. **Trait Calculation** - Map answers to 12 trait scores
3. **Pattern Analysis** - Identify patterns, strengths, contradictions
4. **Insight Generation** - Create personalized text using AI
5. **Storage** - Save report to database

### Report Sections

1. **Overview** - General personality summary
2. **Core Strengths** - Top 3-5 trait strengths
3. **Growth Opportunities** - Areas for development
4. **Relationship Style** - How they connect with others
5. **Work & Purpose** - Career and life direction insights
6. **Recommendations** - Actionable next steps

---

## Development Guidelines

### Code Organization

```
src/
â”œâ”€â”€ features/           # Feature-based modules
â”‚   â”œâ”€â”€ auth/          # Authentication
â”‚   â”œâ”€â”€ assessment/    # Assessment flows
â”‚   â”œâ”€â”€ matching/      # Match browsing
â”‚   â”œâ”€â”€ chat/          # Messaging
â”‚   â”œâ”€â”€ network/       # User network
â”‚   â””â”€â”€ profile/       # User profiles
â”œâ”€â”€ components/        # Shared UI components
â”‚   â””â”€â”€ ui/           # Design system components
â”œâ”€â”€ services/         # API and backend services
â”‚   â”œâ”€â”€ supabase.ts   # Supabase client
â”‚   â”œâ”€â”€ auth.ts       # Auth service
â”‚   â””â”€â”€ api.ts        # API wrapper
â”œâ”€â”€ stores/           # Zustand state stores
â”œâ”€â”€ utils/            # Helper functions
â”œâ”€â”€ types/            # TypeScript types
â””â”€â”€ constants/        # App constants
```

### Naming Conventions

- **Files:** PascalCase for components, camelCase for utilities
- **Components:** PascalCase (e.g., `AssessmentCard.tsx`)
- **Hooks:** camelCase with `use` prefix (e.g., `useAuth.ts`)
- **Types:** PascalCase (e.g., `User`, `Assessment`)
- **Constants:** UPPER_SNAKE_CASE (e.g., `MAX_MATCHES`)

### Styling with twrnc

```typescript
import tw from 'twrnc';

<View style={tw`flex-1 bg-white p-4`}>
  <Text style={tw`text-lg font-bold text-gray-900`}>
    Title
  </Text>
</View>
```

### TypeScript Standards

- Always type function parameters and returns
- Use interfaces for data structures
- Avoid `any` - use `unknown` if type is truly unknown
- Use type guards for runtime type checking

---

## Testing Strategy

### Unit Tests
- Utility functions
- Trait calculation logic
- Compatibility scoring
- Data transformations

### Integration Tests
- API service layer
- State management stores
- Navigation flows
- Form validation

### E2E Tests
- Authentication flow
- Assessment completion
- Match browsing
- Chat functionality

---

## Security & Privacy

### Data Protection
- End-to-end encryption for messages (future)
- Row Level Security (RLS) on all tables
- No sharing of raw assessment data between users
- Anonymous browsing until connection is made

### User Controls
- Delete account and all data
- Block/report users
- Privacy settings for profile visibility
- Control over location sharing precision

---

## Performance Targets

- App startup: < 2 seconds
- Screen transitions: < 300ms
- Assessment save: < 500ms
- Match list load: < 1 second
- Message send/receive: < 200ms

---

## Accessibility

- Screen reader support (VoiceOver, TalkBack)
- Minimum touch target: 44x44 points
- Color contrast ratio: 4.5:1 minimum
- Font scaling support
- Keyboard navigation (web)

---

## Future Enhancements (Post-V1)

- Voice/video calls
- Group matching and events
- Interest-based communities
- Advanced filters (age, interests, values)
- Premium features (unlimited matches, etc.)
- AI conversation starters
- Compatibility insights during chat
- Success stories and testimonials
- Gamified progress unlocks (see â€œProgression Modelâ€ section)

---

## Success Metrics

### User Engagement
- Assessment completion rate > 80%
- Average time to complete all assessments
- Daily active users (DAU)
- Weekly active users (WAU)

### Matching Quality
- Match acceptance rate
- Conversation initiation rate from matches
- Average message response time
- Conversations lasting > 5 exchanges

### Network Growth
- Network additions per user
- Network retention (90-day)
- User-reported connection quality

### Business Metrics
- User acquisition cost (UAC)
- Monthly active users (MAU)
- Retention rates (7-day, 30-day, 90-day)
- Time to first meaningful connection

---

## Questions for Development

When working on features, consider:

1. **User Experience**
   - Is this intuitive for an introvert?
   - Does this reduce social anxiety?
   - Is there too much pressure or friction?

2. **Privacy & Safety**
   - Is user data protected?
   - Can users control their visibility?
   - Are there abuse prevention mechanisms?

3. **Matching Quality**
   - Does this improve compatibility accuracy?
   - Are we measuring the right traits?
   - How do we validate matching quality?

4. **Technical Excellence**
   - Is this performant?
   - Is the code maintainable?
   - Are we following best practices?

---

## Progression Model (Gamified Unlocks)

To keep introverted users motivated without overwhelming them, Resonance Network should introduce features gradually through visible progress indicators and â€œunlockâ€ moments. This provides a sense of purpose, reduces decision fatigue, and celebrates meaningful milestones.

### Core Principles

1. **Clear Progress Feedback**
   - Persistent progress bars for assessments, onboarding, and connection-building.
   - Micro-achievements (e.g., â€œCompleted 5/15 categoriesâ€, â€œLogged 3 deep conversationsâ€).
2. **Purposeful Unlocks**
   - New capabilities become available only after the user demonstrates readiness (measured via assessments, chats, or network activity).
3. **Narrative of Growth**
   - Each unlock should feel like another layer of the Resonance journey, highlighting how deeper participation enriches their experience.

### Sample Unlock Flow

1. **Assessments Completed â†’ Matches Unlocked**
   - Finish core assessment progress (e.g., 80% of categories) to reveal the first batch of compatibility-based matches.
2. **Chats Progress â†’ Enhanced Media**
   - Sustained, meaningful chats with a match (e.g., 5+ exchanges) unlock voice notes, and later video/voice calls.
3. **Matches â†’ Network**
   - Once a conversation reaches a certain resonance score (based on mutual engagement), the user can add that match to their personal network. Network view supports local filtering.
4. **Network Size â†’ Group Chats**
   - Building a minimum number of high-quality network connections unlocks curated group chat spaces for deeper community.
5. **Local Network Density â†’ Events**
   - When the user connects with enough local members, they unlock nearby events, meetups, or future in-person experiences.

### Implementation Notes

- Unlock thresholds can be tuned per phase; start simple (e.g., â€œcomplete 10 categoriesâ€, â€œ3 active chatsâ€) and refine with telemetry.
- Each unlock state should have:
  - **Progress UI**: clear indicator showing how close the user is.
  - **Celebration moment**: modal/card that congratulates and explains the new feature.
  - **Onboarding snippet**: 1-2 slides or tooltips describing how to use the unlocked feature.
- Consider storing unlock states in Supabase (per user) so they sync across devices.
- Design UI components (badges, lock icons, tooltips) that clearly communicate locked vs. unlocked states without discouraging the user.

Use this progression mindset when prioritizing features—every major capability should feel earned through authentic engagement rather than being immediately available. This reinforces intentionality, respects introverted pacing, and keeps users curious about what's next.

## Implementation Notes - 2025-11-09

- **Testing login autofill:** Sign-in hydrates the last-used credentials from AsyncStorage keys `resonance:last_sign_in_email` / `resonance:last_sign_in_password`. Keep this for QA only—add a dev flag or strip it before shipping.
- **Chat -> Network unlock:** Adding someone to your network now requires at least 3 outbound and 3 inbound messages. The chat screen surfaces progress; keep backend unlock logic in sync once real chats are stored in Supabase.
- **Match pool tiers:** Starter matches unlock at 20% assessment completion. Remind users at 50% and 75% that more depth unlocks bigger pools—later we can map those tiers to Supabase filters.
- **Navigation pattern:** The floating Layers button is the only persistent bottom control. The glass menu pops up near the bottom for thumb reach; keep the default tab bar hidden.
- **Gamified roadmap:** Future unlocks should maintain the ladder (voice notes -> calls -> network -> group chats -> local events) so every capability feels earned.
- **Menu highlights:** `NavigationMenu` now highlights the active route. Keep the link list lean so the sheet stays thumb-friendly.
- **Matches overview card:** The matches tab shows a progress banner with tier callouts. Update the copy/thresholds if assessment gating changes.
- **Network screen:** `/network` lists accepted matches and shows upcoming unlocks. Treat it as the single source for “add to network” education until the dedicated store/backend ships.
- **Network filtering:** Screen now supports name/location search and inline removal. Keep `useNetworkStore` filters in sync if you extend with distance or status chips.
- **Matches filtering:** The matches tab includes chips for All/New/Connected. Any future filters should reuse this pattern and, if persisted, flow through `useMatchStore`.
- **Home mini recap:** Home shows a “Latest Connections” panel fed by `useMatchStore`. Update or hide it if matches are unavailable to avoid empty UI.

---

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [Supabase Documentation](https://supabase.com/docs)
- [React Native Documentation](https://reactnative.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

**Last Updated:** 2025-11-09
**Version:** 1.0.0
**Status:** Active Development



