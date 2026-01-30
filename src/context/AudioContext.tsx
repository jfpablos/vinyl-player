import { createContext, useContext, useReducer } from 'react';
import type { ReactNode } from 'react';
import type { AudioContextType, Track } from '../types/audio.types';
import { audioReducer, initialAudioState } from './AudioReducer';

const AudioContext = createContext<AudioContextType | undefined>(undefined);

interface AudioProviderProps {
  children: ReactNode;
}

export function AudioProvider({ children }: AudioProviderProps) {
  const [state, dispatch] = useReducer(audioReducer, initialAudioState);

  // Action creators
  const play = () => dispatch({ type: 'PLAY' });
  const pause = () => dispatch({ type: 'PAUSE' });
  const togglePlay = () => dispatch({ type: 'TOGGLE_PLAY' });
  const seek = (time: number) => dispatch({ type: 'SET_CURRENT_TIME', payload: time });
  const setVolume = (volume: number) => dispatch({ type: 'SET_VOLUME', payload: volume });
  const addTracks = (tracks: Track[]) => dispatch({ type: 'ADD_TRACKS', payload: tracks });
  const removeTrack = (trackId: string) => dispatch({ type: 'REMOVE_TRACK', payload: trackId });
  const selectTrack = (index: number) => dispatch({ type: 'SET_CURRENT_TRACK', payload: index });
  const nextTrack = () => dispatch({ type: 'NEXT_TRACK' });
  const previousTrack = () => dispatch({ type: 'PREVIOUS_TRACK' });

  const value: AudioContextType = {
    state,
    dispatch,
    play,
    pause,
    togglePlay,
    seek,
    setVolume,
    addTracks,
    removeTrack,
    selectTrack,
    nextTrack,
    previousTrack,
  };

  return <AudioContext.Provider value={value}>{children}</AudioContext.Provider>;
}

export function useAudioContext(): AudioContextType {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudioContext must be used within an AudioProvider');
  }
  return context;
}
