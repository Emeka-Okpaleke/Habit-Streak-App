/**
 * SoundContext - Global sound provider for the app
 * Wraps the app to provide sound functions throughout all screens
 */
import React, { createContext, useContext } from 'react';
import { useSound } from '../hooks/useSound';

const SoundContext = createContext(null);

export const SoundProvider = ({ children, enableAmbient = false }) => {
  const sound = useSound({ enableAmbient });
  
  return (
    <SoundContext.Provider value={sound}>
      {children}
    </SoundContext.Provider>
  );
};

export const useSoundContext = () => {
  const context = useContext(SoundContext);
  if (!context) {
    // Return no-op functions if used outside provider
    return {
      isReady: false,
      isMuted: false,
      isAmbientPlaying: false,
      playClick: () => {},
      playSuccess: () => {},
      playSelect: () => {},
      playAmbient: () => {},
      stopAmbient: () => {},
      toggleMute: () => {},
      setAmbientVolume: () => {},
    };
  }
  return context;
};

export default SoundContext;
