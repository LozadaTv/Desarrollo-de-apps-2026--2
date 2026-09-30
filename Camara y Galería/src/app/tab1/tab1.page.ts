import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild, inject, signal } from '@angular/core';
import { IonButton, IonContent, IonHeader, IonIcon, IonTitle, IonToggle, IonToolbar } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { camera } from 'ionicons/icons';
import { PhotoService } from '../services/photo.service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon, IonToggle],
})
export class Tab1Page implements AfterViewInit, OnDestroy {
  readonly photoService = inject(PhotoService);
  readonly isHighDef = signal(false);
  @ViewChild('video') private videoElement?: ElementRef<HTMLVideoElement>;
  cameraActive = false;
  cameraError = '';
  savingPhoto = false;
  private cameraStream?: MediaStream;

  constructor() {
    addIcons({ camera });
  }

  async ngAfterViewInit(): Promise<void> {
    await this.startCamera();
  }

  ngOnDestroy(): void {
    this.stopCamera();
  }

  async startCamera(): Promise<void> {
    if (!navigator.mediaDevices?.getUserMedia) {
      this.cameraError = 'La cámara necesita abrirse en localhost o en una conexión HTTPS.';
      return;
    }

    try {
      this.cameraError = '';
      this.cameraStream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 } },
      });
      const video = this.videoElement?.nativeElement;
      if (!video) {
        return;
      }

      video.srcObject = this.cameraStream;
      this.cameraActive = true;
      video.muted = true;
      await video.play();
    } catch {
      this.cameraError = 'No se pudo acceder a la cámara. Revisa el permiso del navegador.';
      this.stopCamera();
    }
  }

  async capturePhoto(): Promise<void> {
    if (!this.cameraActive) {
      await this.startCamera();
    }

    const video = this.videoElement?.nativeElement;
    if (!video?.videoWidth || this.savingPhoto) {
      return;
    }

    const canvas = document.createElement('canvas');
    const maxWidth = this.isHighDef() ? 1920 : 800;
    const scale = Math.min(1, maxWidth / video.videoWidth);
    canvas.width = Math.round(video.videoWidth * scale);
    canvas.height = Math.round(video.videoHeight * scale);
    canvas.getContext('2d')?.drawImage(video, 0, 0, canvas.width, canvas.height);

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, 'image/jpeg', this.isHighDef() ? 0.95 : 0.6),
    );
    if (!blob) {
      return;
    }

    this.savingPhoto = true;
    try {
      await this.photoService.savePhoto(new File([blob], `photo-${Date.now()}.jpg`, { type: 'image/jpeg' }));
    } finally {
      this.savingPhoto = false;
    }
  }

  async onShutterClick(): Promise<void> {
    await this.capturePhoto();
  }

  toggleHighDefinition(enabled: boolean): void {
    this.isHighDef.set(enabled);
  }

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) {
      return;
    }

    this.savingPhoto = true;
    try {
      await this.photoService.savePhoto(file);
    } finally {
      this.savingPhoto = false;
      input.value = '';
    }
  }

  stopCamera(): void {
    this.cameraStream?.getTracks().forEach((track) => track.stop());
    this.cameraStream = undefined;
    this.cameraActive = false;
  }
}
