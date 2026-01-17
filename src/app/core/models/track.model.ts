export interface Track {
  id: string;
  title: string;
  artist: string;
  description?: string;
  category: 'pop' | 'rock' | 'rap' | 'jazz';
  addedDate: Date;
  duration: number;
  blob: Blob;
}
