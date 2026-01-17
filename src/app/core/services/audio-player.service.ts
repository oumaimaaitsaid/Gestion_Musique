import { Injectable, signal } from '@angular/core';
import { Track } from '../models/track.model';

@Injectable({ providedIn: 'root' })
export class AudioPlayerService {
  private audio = new Audio();

  currentTrack = signal<Track | null>(null);
  isPlaying = signal<boolean>(false);
  currentTime = signal<number>(0);
  duration = signal<number>(0);
  volume = signal<number>(0.5);

  constructor() {

    this.audio.ontimeupdate = () => this.currentTime.set(this.audio.currentTime);

    this.audio.onloadedmetadata = () => this.duration.set(this.audio.duration);

    this.audio.onended = () => this.isPlaying.set(false);
  }

  play(track: Track) {
    const url = URL.createObjectURL(track.blob);
    this.audio.src = url;
    this.audio.load();
    this.audio.play();
    this.currentTrack.set(track);
    this.isPlaying.set(true);
  }

  toggle() {
    if (this.isPlaying()) {
      this.audio.pause();
    } else {
      this.audio.play();
    }
    this.isPlaying.set(!this.isPlaying());
  }

  seekTo(time: number) {
    this.audio.currentTime = time;
  }

  setVolume(val: number) {
    this.audio.volume = val;
    this.volume.set(val);
  }
}
