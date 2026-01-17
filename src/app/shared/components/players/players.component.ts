import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AudioPlayerService } from '../../../core/services/audio-player.service';

@Component({
  selector: 'app-player',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './player.component.html',
  styleUrl: './player.component.css'
})
export class PlayerComponent {

  public player = inject(AudioPlayerService);


  onSeek(event: any) {
    const time = event.target.value;
    this.player.seekTo(time);
  }

  onVolumeChange(event: any) {
    const volume = event.target.value;
    this.player.setVolume(volume);
  }
}
