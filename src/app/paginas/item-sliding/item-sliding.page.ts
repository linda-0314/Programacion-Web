import { Component } from '@angular/core';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonList, 
  IonItemSliding, 
  IonItem, 
  IonLabel, 
  IonItemOptions, 
  IonItemOption, 
  IonButtons, 
  IonBackButton 
} from '@ionic/angular';

@Component({
  selector: 'app-item-sliding',
  templateUrl: './item-sliding.page.html',
  styleUrls: ['./item-sliding.page.scss'],
  imports: [
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonList, 
    IonItemSliding, 
    IonItem, 
    IonLabel, 
    IonItemOptions, 
    IonItemOption, 
    IonButtons, 
    IonBackButton
  ]
})
export class ItemSlidingPage {}