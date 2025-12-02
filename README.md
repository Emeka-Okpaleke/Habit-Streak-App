# 🔥 Habit Streak

A beautiful, gamified habit tracking app built with Expo + React Native. Track multiple habits, build streaks, earn points, level up through ranks, and celebrate your progress with satisfying animations and sounds!

## 📸 Screenshots

<p align="center">
  <img src="assets/screenshots/IMG_2446.png" width="250" alt="Habit Selection" />
  <img src="assets/screenshots/IMG_2447.png" width="250" alt="Home Screen" />
  <img src="assets/screenshots/IMG_2448.png" width="250" alt="Profile Screen" />
</p>

## ✨ Features

### 🎯 Multi-Habit Tracking
- **Track Multiple Habits**: Select and track up to 10 habits simultaneously
- **Individual Progress**: Each habit maintains its own streak and history
- **Easy Switching**: Navigate between habits with intuitive swipe gestures
- **Visual Indicators**: See completion status at a glance with dot indicators

### 🏆 Gamification System
- **Ranking System**: Progress through 6 ranks (Beginner → Legend)
- **Points System**: Earn 10 points per check-in
- **Streak Tracking**: Build consecutive day streaks for each habit
- **Achievements**: Unlock badges at milestones (7-day, 30-day streaks)
- **XP Progress Bar**: Visual progress toward next rank

### 🎨 Beautiful UI/UX
- **Animated Onboarding**: Smooth Lottie animations introduce the app
- **Splash Screen**: Branded animated splash experience
- **Confetti Celebrations**: Satisfying explosion on check-ins
- **Success Animations**: Visual feedback for completed actions
- **Mood Avatar**: Dynamic emoji reacts to your progress

### 🔊 Sound Effects
- **Click Sounds**: Audio feedback on all button taps
- **Success Sounds**: Celebratory audio on check-ins
- **Mute Toggle**: Easy sound control in header

### 📊 Comprehensive Stats
- **Profile Screen**: View your rank, total stats, and achievements
- **History Screen**: Calendar view with check-in history
- **Weekly Activity Chart**: Animated progress visualization
- **Per-Habit Stats**: Individual streak and history for each habit

### 📱 Cross-Platform
- **iOS & Android**: Full native support via Expo
- **Web Support**: Runs in browser with react-native-web
- **Responsive Design**: Adapts to all screen sizes

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo Go app on your phone (iOS/Android)

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd expo-habit-streak

# Install dependencies
npm install

# Start development server
npx expo start
```

### Running the App

- **Mobile**: Scan QR code with Expo Go
- **iOS Simulator**: Press `i` in terminal
- **Android Emulator**: Press `a` in terminal
- **Web Browser**: Press `w` in terminal

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| Expo SDK 54 | Development framework |
| React Native | Cross-platform UI |
| React Navigation | Screen navigation |
| AsyncStorage | Local data persistence |
| expo-av | Sound effects |
| lottie-react-native | Smooth animations |
| expo-haptics | Tactile feedback |
| react-native-confetti-cannon | Celebration effects |
| react-native-safe-area-context | Safe area handling |

## 📁 Project Structure

```
expo-habit-streak/
├── App.js                    # Entry point with SoundProvider
├── app.json                  # Expo configuration
├── package.json
│
├── assets/
│   ├── animations/           # Lottie JSON files
│   │   ├── splash.json
│   │   ├── success.json
│   │   └── onboarding/*.json
│   └── sounds/               # Audio files
│       ├── click.wav
│       └── success.wav
│
└── src/
    ├── screens/
    │   ├── SplashScreen.js       # Animated splash
    │   ├── OnboardingScreen.js   # First-time user intro
    │   ├── HabitSelectionScreen.js # Habit picker carousel
    │   ├── HomeScreen.js         # Main dashboard
    │   ├── HistoryScreen.js      # Check-in history
    │   └── ProfileScreen.js      # User stats & achievements
    │
    ├── components/
    │   ├── ui/                   # Reusable UI components
    │   │   ├── Header.js
    │   │   ├── Card.js
    │   │   ├── Button.js
    │   │   └── StatCard.js
    │   ├── home/                 # Home screen components
    │   │   ├── AvatarSection.js
    │   │   ├── RankCard.js
    │   │   ├── HabitSwitcher.js
    │   │   └── CheckInButton.js
    │   ├── LottieWrapper.js      # Animation wrapper
    │   ├── AnimatedChart.js      # Progress visualizations
    │   ├── ConfettiAnimation.js
    │   └── SuccessAnimation.js
    │
    ├── styles/                   # Extracted stylesheets
    │   ├── colors.js             # Color palette
    │   ├── common.js             # Shared styles
    │   ├── homeStyles.js
    │   ├── profileStyles.js
    │   ├── historyStyles.js
    │   ├── habitSelectionStyles.js
    │   ├── onboardingStyles.js
    │   └── index.js              # Barrel export
    │
    ├── hooks/
    │   ├── useHabit.js           # Habit state management
    │   └── useSound.js           # Sound effect hook
    │
    ├── context/
    │   └── SoundContext.js       # Global sound provider
    │
    ├── utils/
    │   ├── date.js               # Date utilities
    │   └── storage.js            # AsyncStorage helpers
    │
    ├── data/
    │   └── habits.js             # Predefined habits list
    │
    └── navigation/
        └── AppNavigator.js       # Navigation stack
```

## 🎨 Design System

### Color Palette
```javascript
Primary:    #6C63FF (Purple)
Background: #F0F4FF (Light blue-gray)
Success:    #4CAF50 (Green)
Streak:     #FF6B35 (Orange)
Points:     #FFD700 (Gold)
```

### Rank System
| Rank | Points Required | Emoji |
|------|-----------------|-------|
| Beginner | 0 | 🌱 |
| Achiever | 50 | 🎯 |
| Rising Star | 100 | 🌟 |
| Expert | 200 | ⭐ |
| Master | 500 | 🏆 |
| Legend | 1000 | 👑 |

### Streak Logic
- ✅ Check-in counts once per day per habit
- ⚠️ Missing a day resets that habit's streak to 0
- 💰 Points accumulate across all habits (never reset)
- 😢 Streak break shows notification

## 🔮 Future Enhancements

Potential additions:

- [ ] **Push Notifications** - Daily reminders
- [ ] **Dark Mode** - Theme toggle
- [ ] **Custom Habits** - User-defined habits with icons
- [ ] **Social Sharing** - Share streak achievements
- [ ] **Widgets** - Home screen quick check-in
- [ ] **Cloud Sync** - Backup/restore with account
- [ ] **Streak Freeze** - Skip a day without losing streak
- [ ] **Statistics Export** - Download habit data

## 🐛 Troubleshooting

### Web Shows White Screen
Check browser console for errors. Common fixes:
- Run `npm install @lottiefiles/dotlottie-react`
- Clear browser cache and refresh

### Sounds Not Playing
- Ensure device is not on silent mode
- Check mute toggle in app header
- Verify sound files exist in `assets/sounds/`

### Metro Bundler Issues
```bash
npx expo start --clear
```

## 📝 License

MIT License - feel free to use for learning or personal projects.

## 🙏 Acknowledgments

- Lottie animations from [LottieFiles](https://lottiefiles.com)
- Icons and emojis for universal compatibility
- Built with [Expo](https://expo.dev)

---

Built with 💜 using Expo & React Native
