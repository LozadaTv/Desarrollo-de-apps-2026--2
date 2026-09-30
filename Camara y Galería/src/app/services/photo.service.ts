import { Injectable, signal } from '@angular/core';
import { UserPhoto } from '../models/photo.model';

@Injectable({
  providedIn: 'root',
})
export class PhotoService {
  private readonly storageKey = 'gallery-photos';
  private readonly photosSignal = signal<UserPhoto[]>(this.loadPhotos());
  readonly photos = this.photosSignal.asReadonly();

  async savePhoto(file: File): Promise<void> {
    const dataUrl = await this.readFile(file);
    const photo: UserPhoto = {
      id: crypto.randomUUID(),
      dataUrl,
      createdAt: new Date().toISOString(),
    };

    this.photosSignal.update((photos) => {
      const updatedPhotos = [photo, ...photos];
      this.persist(updatedPhotos);
      return updatedPhotos;
    });
  }

  deletePhoto(id: string): void {
    this.photosSignal.update((photos) => {
      const updatedPhotos = photos.filter((photo) => photo.id !== id);
      this.persist(updatedPhotos);
      return updatedPhotos;
    });
  }

  private loadPhotos(): UserPhoto[] {
    if (typeof localStorage === 'undefined') {
      return [];
    }

    try {
      const storedPhotos = localStorage.getItem(this.storageKey);
      return storedPhotos ? (JSON.parse(storedPhotos) as UserPhoto[]) : [];
    } catch {
      return [];
    }
  }

  private persist(photos: UserPhoto[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(photos));
  }

  private readFile(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(new Error('No se pudo leer la imagen.'));
      reader.readAsDataURL(file);
    });
  }
}
