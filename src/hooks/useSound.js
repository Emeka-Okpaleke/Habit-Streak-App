/**
 * useSound - Sound management hook using expo-av
 * Handles button clicks, success sounds, and ambient background music
 * 
 * IMPORTANT: Add your sound files to /assets/sounds/ folder:
 * - click.mp3 - Button tap sound
 * - success.mp3 - Check-in success sound  
 * - select.mp3 - Selection sound
 * - ambient.mp3 - Background music loop
 */
import { useState, useEffect, useRef, useCallback } from 'react';
import { Audio } from 'expo-av';
import { AppState } from 'react-native';

// Sound assets - direct imports
// Add your sound files to /assets/sounds/
const SOUND_ASSETS = {
  click: require('../../assets/sounds/click.wav'),
  success: require('../../assets/sounds/success.wav'),
  select: null, // Add select.wav if you want selection sounds
  ambient: null, // Add ambient.wav/mp3 for background music
};

// Volume settings
const VOLUMES = {
  click: 0.6,
  success: 0.7,
  select: 0.5,
  ambient: 0.3,
};

export const useSound = (options = {}) => {
  const { enableAmbient = false } = options;
  
  const [isReady, setIsReady] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isAmbientPlaying, setIsAmbientPlaying] = useState(false);
  
  const clickSoundRef = useRef(null);
  const successSoundRef = useRef(null);
  const selectSoundRef = useRef(null);
  const ambientSoundRef = useRef(null);
  const appState = useRef(AppState.currentState);

  // Initialize audio
  useEffect(() => {
    const setupAudio = async () => {
      try {
        // Configure audio mode
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: false,
          playsInSilentModeIOS: true,
          staysActiveInBackground: false,
          shouldDuckAndroid: true,
        });

        let loadedCount = 0;

        // Load click sound
        if (SOUND_ASSETS.click) {
          const { sound } = await Audio.Sound.createAsync(SOUND_ASSETS.click, {
            volume: VOLUMES.click,
          });
          clickSoundRef.current = sound;
          loadedCount++;
          console.log('🔊 Click sound loaded');
        }

        // Load success sound
        if (SOUND_ASSETS.success) {
          const { sound } = await Audio.Sound.createAsync(SOUND_ASSETS.success, {
            volume: VOLUMES.success,
          });
          successSoundRef.current = sound;
          loadedCount++;
          console.log('🔊 Success sound loaded');
        }

        // Load select sound
        if (SOUND_ASSETS.select) {
          const { sound } = await Audio.Sound.createAsync(SOUND_ASSETS.select, {
            volume: VOLUMES.select,
          });
          selectSoundRef.current = sound;
          loadedCount++;
        }

        // Load ambient sound
        if (SOUND_ASSETS.ambient && enableAmbient) {
          const { sound } = await Audio.Sound.createAsync(SOUND_ASSETS.ambient, {
            volume: VOLUMES.ambient,
            isLooping: true,
          });
          ambientSoundRef.current = sound;
          loadedCount++;
        }

        setIsReady(true);
        console.log(`🔊 Sound system ready (${loadedCount} sounds loaded)`);
      } catch (error) {
        console.log('🔇 Error setting up audio:', error.message);
      }
    };

    setupAudio();

    // Cleanup on unmount
    return () => {
      const cleanup = async () => {
        if (clickSoundRef.current) await clickSoundRef.current.unloadAsync();
        if (successSoundRef.current) await successSoundRef.current.unloadAsync();
        if (selectSoundRef.current) await selectSoundRef.current.unloadAsync();
        if (ambientSoundRef.current) await ambientSoundRef.current.unloadAsync();
      };
      cleanup();
    };
  }, [enableAmbient]);

  // Handle app state changes for ambient music
  useEffect(() => {
    if (!enableAmbient) return;

    const subscription = AppState.addEventListener('change', async (nextAppState) => {
      if (appState.current === 'active' && nextAppState.match(/inactive|background/)) {
        // App going to background - pause ambient
        await stopAmbient();
      } else if (appState.current.match(/inactive|background/) && nextAppState === 'active') {
        // App coming to foreground - resume ambient if it was playing
        if (isAmbientPlaying && !isMuted) {
          await playAmbient();
        }
      }
      appState.current = nextAppState;
    });

    return () => subscription?.remove();
  }, [enableAmbient, isAmbientPlaying, isMuted]);

  // Play click sound
  const playClick = useCallback(async () => {
    if (isMuted || !clickSoundRef.current) return;
    try {
      await clickSoundRef.current.replayAsync();
    } catch (error) {
      console.log('Error playing click:', error.message);
    }
  }, [isMuted]);

  // Play success sound
  const playSuccess = useCallback(async () => {
    if (isMuted || !successSoundRef.current) return;
    try {
      await successSoundRef.current.replayAsync();
    } catch (error) {
      console.log('Error playing success:', error.message);
    }
  }, [isMuted]);

  // Play select sound
  const playSelect = useCallback(async () => {
    if (isMuted || !selectSoundRef.current) return;
    try {
      await selectSoundRef.current.replayAsync();
    } catch (error) {
      console.log('Error playing select:', error.message);
    }
  }, [isMuted]);

  // Start ambient music
  const playAmbient = useCallback(async () => {
    if (isMuted || !ambientSoundRef.current) return;
    try {
      await ambientSoundRef.current.playAsync();
      setIsAmbientPlaying(true);
    } catch (error) {
      console.log('Error playing ambient:', error.message);
    }
  }, [isMuted]);

  // Stop ambient music
  const stopAmbient = useCallback(async () => {
    if (!ambientSoundRef.current) return;
    try {
      await ambientSoundRef.current.pauseAsync();
      await ambientSoundRef.current.setPositionAsync(0);
      setIsAmbientPlaying(false);
    } catch (error) {
      console.log('Error stopping ambient:', error.message);
    }
  }, []);

  // Toggle mute
  const toggleMute = useCallback(async () => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    
    if (newMuted && ambientSoundRef.current) {
      await ambientSoundRef.current.pauseAsync();
    } else if (!newMuted && isAmbientPlaying && ambientSoundRef.current) {
      await ambientSoundRef.current.playAsync();
    }
  }, [isMuted, isAmbientPlaying]);

  // Set ambient volume
  const setAmbientVolume = useCallback(async (volume) => {
    if (!ambientSoundRef.current) return;
    try {
      await ambientSoundRef.current.setVolumeAsync(Math.max(0, Math.min(1, volume)));
    } catch (error) {
      console.log('Error setting volume:', error.message);
    }
  }, []);

  return {
    isReady,
    isMuted,
    isAmbientPlaying,
    playClick,
    playSuccess,
    playSelect,
    playAmbient,
    stopAmbient,
    toggleMute,
    setAmbientVolume,
  };
};

export default useSound;
