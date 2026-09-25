import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonRadioGroup, 
  IonRadio, 
  IonButtons, 
  IonBackButton 
} from '@ionic/angular';

@Component({
  selector: 'app-radio',
  templateUrl: './radio.page.html',
  styleUrls: ['./radio.page.scss'],
  imports: [
    FormsModule,
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonRadioGroup, 
    IonRadio, 
    IonButtons, 
    IonBackButton
  ]
})
export class RadioPage {
  opcion: string = 'uno';
}