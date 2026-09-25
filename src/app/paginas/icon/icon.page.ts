import { Component } from '@angular/core';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonIcon, 
  IonButtons, 
  IonBackButton 
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { heart, star, home } from 'ionicons/icons';

@Component({
  selector: 'app-icon',
  templateUrl: './icon.page.html',
  styleUrls: ['./icon.page.scss'],
  imports: [
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonIcon, 
    IonButtons, 
    IonBackButton
  ]
})
export class IconPage {
  constructor() {
    addIcons({ heart, star, home });
  }
}