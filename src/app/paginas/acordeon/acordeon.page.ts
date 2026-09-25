import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonAccordion, IonAccordionGroup, IonItem, IonLabel, 
  IonButtons, IonBackButton 
} from '@ionic/angular';

@Component({
  selector: 'app-acordeon',
  templateUrl: './acordeon.page.html',
  styleUrls: ['./acordeon.page.scss'],
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent, IonAccordion, IonAccordionGroup, IonItem, IonLabel, 
    IonButtons, IonBackButton
  ]
})
export class AcordeonPage {}