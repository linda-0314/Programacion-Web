import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonRange, 
  IonLabel, 
  IonButtons, 
  IonBackButton 
} from '@ionic/angular';

@Component({
  selector: 'app-range',
  templateUrl: './range.page.html',
  styleUrls: ['./range.page.scss'],
  imports: [
    FormsModule,
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonRange, 
    IonLabel, 
    IonButtons, 
    IonBackButton
  ]
})
export class RangePage {
  valor: number = 20;
}