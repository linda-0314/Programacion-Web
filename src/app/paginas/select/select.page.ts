import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonItem, 
  IonSelect, 
  IonSelectOption, 
  IonButtons, 
  IonBackButton 
} from '@ionic/angular';

@Component({
  selector: 'app-select',
  templateUrl: './select.page.html',
  styleUrls: ['./select.page.scss'],
  imports: [
    FormsModule,
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonItem, 
    IonSelect, 
    IonSelectOption, 
    IonButtons, 
    IonBackButton
  ]
})
export class SelectPage {
  color: string = '';
}