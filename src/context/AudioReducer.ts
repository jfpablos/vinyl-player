import type { AudioState, AudioAction } from '../types/audio.types';

export const initialAudioState: AudioState = {
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 70,
  playlist: [],
  currentTrackIndex: -1,
  isLoading: false,
  error: null,
};

export function audioReducer(state: AudioState, action: AudioAction): AudioState {
  switch (action.type) {
    case 'PLAY':
      return { ...state, isPlaying: true, error: null };

    case 'PAUSE':
      return { ...state, isPlaying: false };

    case 'TOGGLE_PLAY':
      return { ...state, isPlaying: !state.isPlaying };

    case 'SET_CURRENT_TIME':
      return { ...state, currentTime: action.payload };

    case 'SET_DURATION':
      return { ...state, duration: action.payload };

    case 'SET_VOLUME':
      return { ...state, volume: Math.max(0, Math.min(100, action.payload)) };

    case 'ADD_TRACKS': {
      const newPlaylist = [...state.playlist, ...action.payload];
      const newCurrentIndex = state.currentTrackIndex === -1 && newPlaylist.length > 0
        ? 0
        : state.currentTrackIndex;

      return {
        ...state,
        playlist: newPlaylist,
        currentTrackIndex: newCurrentIndex,
        error: null,
      };
    }

    case 'REMOVE_TRACK': {
      const trackIndex = state.playlist.findIndex(track => track.id === action.payload);
      if (trackIndex === -1) return state;

      const newPlaylist = state.playlist.filter(track => track.id !== action.payload);

      let newCurrentIndex = state.currentTrackIndex;
      if (trackIndex === state.currentTrackIndex) {
        // If removing current track, pause and select next track if available
        newCurrentIndex = newPlaylist.length > 0
          ? Math.min(state.currentTrackIndex, newPlaylist.length - 1)
          : -1;

        return {
          ...state,
          playlist: newPlaylist,
          currentTrackIndex: newCurrentIndex,
          isPlaying: false,
          currentTime: 0,
        };
      } else if (trackIndex < state.currentTrackIndex) {
        // If removing track before current, adjust index
        newCurrentIndex = state.currentTrackIndex - 1;
      }

      return {
        ...state,
        playlist: newPlaylist,
        currentTrackIndex: newCurrentIndex,
      };
    }

    case 'SET_CURRENT_TRACK':
      if (action.payload < 0 || action.payload >= state.playlist.length) {
        return state;
      }
      return {
        ...state,
        currentTrackIndex: action.payload,
        currentTime: 0,
        error: null,
      };

    case 'NEXT_TRACK': {
      if (state.playlist.length === 0) return state;

      const nextIndex = (state.currentTrackIndex + 1) % state.playlist.length;
      return {
        ...state,
        currentTrackIndex: nextIndex,
        currentTime: 0,
        error: null,
      };
    }

    case 'PREVIOUS_TRACK': {
      if (state.playlist.length === 0) return state;

      // If more than 3 seconds into track, restart current track
      if (state.currentTime > 3) {
        return { ...state, currentTime: 0 };
      }

      const previousIndex = state.currentTrackIndex === 0
        ? state.playlist.length - 1
        : state.currentTrackIndex - 1;

      return {
        ...state,
        currentTrackIndex: previousIndex,
        currentTime: 0,
        error: null,
      };
    }

    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };

    case 'SET_ERROR':
      return { ...state, error: action.payload, isPlaying: false };

    case 'CLEAR_PLAYLIST':
      return {
        ...state,
        playlist: [],
        currentTrackIndex: -1,
        isPlaying: false,
        currentTime: 0,
        duration: 0,
      };

    default:
      return state;
  }
}
