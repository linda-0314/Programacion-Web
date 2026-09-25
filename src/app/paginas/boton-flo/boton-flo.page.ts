import { Component,  } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonFab, IonFabButton, IonIcon,IonButtons, IonBackButton }  from '@ionic/angular';
import { addIcons } from 'ionicons';
import { add } from 'ionicons/icons';
@Component({
  selector: 'app-boton-flo',
  templateUrl: './boton-flo.page.html',
  styleUrls: ['./boton-flo.page.scss'],
  imports: [ IonHeader, IonToolbar, IonTitle, IonContent, IonFab, IonFabButton, IonIcon,IonButtons, IonBackButton ]
})
export class BotonFloPage {
  constructor() {
    addIcons({ add });
  }
}