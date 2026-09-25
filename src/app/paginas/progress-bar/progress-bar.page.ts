import { Component } from '@angular/core';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonProgressBar, 
  IonButtons, 
  IonBackButton 
} from '@ionic/angular';

@Component({
  selector: 'app-progress-bar',
  templateUrl: './progress-bar.page.html',
  styleUrls: ['./progress-bar.page.scss'],
  imports: [
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonProgressBar, 
    IonButtons, 
    IonBackButton
  ]
})
export class ProgressBarPage {
  progreso: number = 0.5; // Representa el 50%
}