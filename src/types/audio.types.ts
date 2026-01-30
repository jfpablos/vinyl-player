export interface Track {
  id: string;
  file: File;
  title: string;
  duration: number;
  url: string; // Object URL
}

export interface AudioState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  playlist: Track[];
  currentTrackIndex: number;
  isLoading: boolean;
  error: string | null;
}

export type AudioAction =
  | { type: 'PLAY' }
  | { type: 'PAUSE' }
  | { type: 'TOGGLE_PLAY' }
  | { type: 'SET_CURRENT_TIME'; payload: number }
  | { type: 'SET_DURATION'; payload: number }
  | { type: 'SET_VOLUME'; payload: number }
  | { type: 'ADD_TRACKS'; payload: Track[] }
  | { type: 'REMOVE_TRACK'; payload: string }
  | { type: 'SET_CURRENT_TRACK'; payload: number }
  | { type: 'NEXT_TRACK' }
  | { type: 'PREVIOUS_TRACK' }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'CLEAR_PLAYLIST' };

export interface AudioContextType {
  state: AudioState;
  dispatch: React.Dispatch<AudioAction>;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  seek: (time: number) => void;
  setVolume: (volume: number) => void;
  addTracks: (tracks: Track[]) => void;
  removeTrack: (trackId: string) => void;
  selectTrack: (index: number) => void;
  nextTrack: () => void;
  previousTrack: () => void;
}
