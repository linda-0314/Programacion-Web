import { Component,  } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonDatetime, IonButtons, 
  IonBackButton} from '@ionic/angular';

@Component({
  selector: 'app-datetime',
  templateUrl: './datetime.page.html',
  styleUrls: ['./datetime.page.scss'],
  imports: [ IonHeader, IonToolbar, IonTitle, IonContent, IonDatetime, IonButtons, 
  IonBackButton]
})
export class DatetimePage  {}
