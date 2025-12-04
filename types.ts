export interface LyricLine {
  time: number;
  text: string;
}

export interface PlayerState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
}