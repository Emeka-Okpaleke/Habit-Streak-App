# Expo Habit Streak Mini-Game - Project Walkthrough

## Overview

This document outlines my approach to building the **Gamified Habit Tracker** — an Expo + React Native app that encourages daily habit completion through streaks, points, and playful animations.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Expo SDK (latest compatible with Expo Go) |
| UI Library | React Native core components |
| Navigation | `@react-navigation/native` + `@react-navigation/stack` |
| State Management | React hooks (`useState`, `useEffect`, `useContext`) |
| Persistence | `@react-native-async-storage/async-storage` |
| Animations | `react-native-reanimated` + `moti` (lightweight & Expo Go compatible) |
| Confetti | `react-native-confetti-cannon` |

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        App.js                               │
│                   (Navigation Container)                    │
└─────────────────────────────────────────────────────────────┘
                              │
         ┌────────────────────┼────────────────────┐
         ▼                    ▼                    ▼
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│ HabitSelection  │  │   HomeScreen    │  │  HistoryScreen  │
│     Screen      │  │                 │  │   (Optional)    │
└─────────────────┘  └─────────────────┘  └─────────────────┘
         │                    │
         │    ┌───────────────┼───────────────┐
         │    ▼               ▼               ▼
         │  Avatar    CheckInButton    StreakBadge
         │    │               │
         │    └───────┬───────┘
         │            ▼
         │    ConfettiAnimation
         │
         └────────────────────────────────────────────────────┐
                                                              │
┌─────────────────────────────────────────────────────────────┤
│                      Hooks Layer                            │
├─────────────────────────────────────────────────────────────┤
│  useHabit.js         │  useStreakLogic.js                   │
│  - selectedHabit     │  - checkStreak()                     │
│  - setHabit()        │  - resetStreak()                     │
│  - points            │  - incrementStreak()                 │
│  - streak            │  - isCompletedToday()                │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────┐
│                      Utils Layer                            │
├─────────────────────────────────────────────────────────────┤
│  storage.js          │  date.js                             │
│  - saveData()        │  - isToday()                         │
│  - loadData()        │  - isYesterday()                     │
│  - clearData()       │  - formatDate()                      │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
                      AsyncStorage (Local)
```

---

## Implementation Phases

### Phase 1: Project Setup & Foundation
**Estimated: 15 min**

1. Initialize Expo project with `expo init` or use existing folder
2. Install dependencies:
   ```bash
   npx expo install @react-navigation/native @react-navigation/stack
   npx expo install react-native-screens react-native-safe-area-context
   npx expo install @react-native-async-storage/async-storage
   npx expo install react-native-reanimated moti
   npx expo install react-native-confetti-cannon
   npx expo install react-native-gesture-handler
   ```
3. Create folder structure as specified
4. Set up theme files (`colors.js`, `spacing.js`)

### Phase 2: Utils & Data Layer
**Estimated: 20 min**

1. **`src/data/habits.js`** — Predefined habit list:
   - Drink Water 💧
   - Read 10 min 📖
   - Exercise 🏃
   - Meditate 🧘
   - Sleep Early 😴
   - No Social Media 📵

2. **`src/utils/date.js`** — Date comparison helpers:
   - `isToday(dateString)` — Check if date matches today
   - `isYesterday(dateString)` — Check if date was yesterday
   - `getDateString()` — Get today's date as YYYY-MM-DD

3. **`src/utils/storage.js`** — AsyncStorage wrapper:
   - `saveHabitData(data)` — Persist all habit data
   - `loadHabitData()` — Load persisted data
   - `clearHabitData()` — Reset all data (for testing)

### Phase 3: Hooks Layer
**Estimated: 25 min**

1. **`src/hooks/useStreakLogic.js`**:
   - Core logic for streak management
   - Determines if streak should reset (missed a day)
   - Returns streak state and helper functions

2. **`src/hooks/useHabit.js`**:
   - Main state management hook
   - Manages: `selectedHabit`, `points`, `streak`, `lastCheckInDate`, `history`
   - Provides: `selectHabit()`, `checkIn()`, `isCompletedToday`
   - Auto-loads from AsyncStorage on mount
   - Auto-saves on state changes

### Phase 4: Theme & Styling
**Estimated: 10 min**

1. **`src/theme/colors.js`**:
   ```js
   export const colors = {
     primary: '#6C63FF',      // Purple - main accent
     secondary: '#FF6584',    // Pink - secondary accent
     success: '#4CAF50',      // Green - streak active
     warning: '#FFC107',      // Yellow - points
     background: '#F8F9FF',   // Light blue-ish white
     card: '#FFFFFF',
     text: '#2D3436',
     textLight: '#636E72',
     streak: '#FF9F43',       // Orange - streak fire
   };
   ```

2. **`src/theme/spacing.js`**:
   ```js
   export const spacing = {
     xs: 4,
     sm: 8,
     md: 16,
     lg: 24,
     xl: 32,
     xxl: 48,
   };
   ```

### Phase 5: Components
**Estimated: 40 min**

1. **`Avatar.js`**:
   - Displays emoji-based avatar (🎮 or images if provided)
   - Happy state: 😊 bouncing animation
   - Sad state: 😢 slight shake
   - Uses `moti` for smooth animations

2. **`StreakBadge.js`**:
   - Shows current streak with 🔥 icon
   - Animated number counter
   - Glowing effect when streak > 0

3. **`CheckInButton.js`**:
   - Large, prominent button
   - Disabled state when already checked in today
   - Press animation (scale bounce)
   - Changes text: "Check In!" → "Done for Today ✓"

4. **`ConfettiAnimation.js`**:
   - Triggers confetti burst on successful check-in
   - Uses `react-native-confetti-cannon`
   - Auto-hides after animation

### Phase 6: Screens
**Estimated: 35 min**

1. **`HabitSelectionScreen.js`**:
   - Welcome message
   - Grid/list of habit options with icons
   - Each habit is a touchable card
   - Selection saves to storage & navigates to Home

2. **`HomeScreen.js`**:
   - Header with selected habit name
   - Avatar component (mood-reactive)
   - Points display with coin icon 🪙
   - Streak badge with fire 🔥
   - Check-in button (centered, prominent)
   - Confetti animation overlay
   - "Change Habit" button (secondary)

3. **`HistoryScreen.js`** (Optional):
   - Calendar-style view of completed days
   - Simple list of check-in dates
   - Stats summary

### Phase 7: Navigation
**Estimated: 15 min**

1. **`AppNavigator.js`**:
   - Stack navigator with two main screens
   - Conditional initial route:
     - No habit selected → `HabitSelection`
     - Habit exists → `Home`
   - Smooth transitions

### Phase 8: Integration & Polish
**Estimated: 20 min**

1. Wire everything in `App.js`
2. Test streak reset logic
3. Add loading states
4. Handle edge cases (app reopened after days)
5. Final styling tweaks

---

## Data Model

```javascript
// Stored in AsyncStorage as JSON
{
  selectedHabit: {
    id: 'water',
    name: 'Drink Water',
    icon: '💧'
  },
  points: 150,
  streak: 7,
  lastCheckInDate: '2024-12-01',  // YYYY-MM-DD format
  history: [
    '2024-11-25',
    '2024-11-26',
    '2024-11-27',
    // ... all check-in dates
  ]
}
```

---

## Streak Logic Flow

```
User Opens App
      │
      ▼
Load data from AsyncStorage
      │
      ▼
Check lastCheckInDate
      │
      ├── Is Today? ────────────► Already checked in (disable button)
      │
      ├── Is Yesterday? ────────► Streak intact (enable button)
      │
      └── Older than Yesterday? ► Reset streak to 0, show sad avatar
      
User Taps "Check In"
      │
      ▼
├── Add +10 points
├── Add +1 streak
├── Set lastCheckInDate = today
├── Add today to history
├── Save to AsyncStorage
├── Trigger confetti 🎉
└── Show happy avatar 😊
```

---

## UI/UX Design Decisions

### Color Psychology
- **Purple (`#6C63FF`)**: Creativity, wisdom — main brand color
- **Orange (`#FF9F43`)**: Energy, enthusiasm — streak fire
- **Green (`#4CAF50`)**: Growth, success — completion states
- **Pink (`#FF6584`)**: Playfulness — secondary highlights

### Animation Philosophy
- Micro-interactions on every tap (subtle scale/bounce)
- Celebratory confetti only on check-in (keeps it special)
- Avatar mood changes are smooth, not jarring
- Keep animations under 500ms for snappiness

### Gamification Elements
1. **Points**: Simple accumulation, visible progress
2. **Streak**: Creates "don't break the chain" motivation
3. **Avatar Mood**: Emotional connection, accountability
4. **Confetti**: Dopamine hit on completion

---

## File Creation Order

I'll create files in this order to ensure dependencies are satisfied:

1. `package.json` (dependencies)
2. `app.json` (Expo config)
3. `src/theme/colors.js`
4. `src/theme/spacing.js`
5. `src/data/habits.js`
6. `src/utils/date.js`
7. `src/utils/storage.js`
8. `src/hooks/useStreakLogic.js`
9. `src/hooks/useHabit.js`
10. `src/components/Avatar.js`
11. `src/components/StreakBadge.js`
12. `src/components/CheckInButton.js`
13. `src/components/ConfettiAnimation.js`
14. `src/screens/HabitSelectionScreen.js`
15. `src/screens/HomeScreen.js`
16. `src/screens/HistoryScreen.js`
17. `src/navigation/AppNavigator.js`
18. `App.js`
19. `README.md`

---

## Potential Enhancements (Future)

With more time, I would add:

1. **Sound Effects**: Satisfying "ding" on check-in
2. **Weekly/Monthly Stats**: Charts showing progress
3. **Multiple Habits**: Track more than one habit
4. **Notifications**: Daily reminders
5. **Themes**: Dark mode, custom colors
6. **Achievements/Badges**: Unlock at milestones (7-day, 30-day, etc.)
7. **Social Sharing**: Share streak screenshots
8. **Widget**: Home screen widget for quick check-in

---

## Questions Before I Proceed

1. **Avatar Style**: Should I use emoji (😊/😢) or would you prefer I create simple placeholder images? Emoji is faster and works universally.

2. **History Screen**: Should I implement this optional screen, or skip it for MVP?

3. **Any specific habits** you want in the predefined list, or should I use the defaults from the spec?

4. **Color preferences**: Are the proposed colors acceptable, or do you have a specific palette in mind?

---

## Ready to Build?

Once you've reviewed this walkthrough and answered any questions (or confirmed defaults are fine), I'll generate all the code files following this plan.

**Estimated total implementation time: ~2-3 hours of focused coding**

Let me know if you'd like me to proceed! 🚀
