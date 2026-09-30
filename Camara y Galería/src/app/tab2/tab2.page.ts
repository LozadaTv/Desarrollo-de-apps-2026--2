import { Component, inject } from '@angular/core';
import { IonButton, IonCard, IonContent, IonHeader, IonImg, IonTitle, IonToolbar } from '@ionic/angular';
import { PhotoService } from '../services/photo.service';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonImg, IonButton]
})
export class Tab2Page {
  readonly photoService = inject(PhotoService);
}
