import { Component } from '@angular/core';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonTextarea, 
  IonButtons, 
  IonBackButton 
}  from '@ionic/angular';

@Component({
  selector: 'app-textarea',
  templateUrl: './textarea.page.html',
  styleUrls: ['./textarea.page.scss'],
  imports: [
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonTextarea, 
    IonButtons, 
    IonBackButton
  ]
})
export class TextareaPage {}