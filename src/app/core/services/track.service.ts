import { Injectable, inject, signal, computed } from '@angular/core';
import { StorageService } from './storage.service';
import { Track } from '../models/track.model';

@Injectable({
  providedIn: 'root'
})
export class TrackService {
  private storage = inject(StorageService);


  private tracksState = signal<Track[]>([]);


  tracks = computed(() => this.tracksState());

  constructor() {
    this.loadTracks();
  }

  async addTrack(track: Track) {
    try {
      await this.storage.saveTrack(track);
      this.tracksState.update(prev => [...prev, track]);
    } catch (error) {
      console.error('Erreur lors de l’ajout:', error);
    }
  }






}
