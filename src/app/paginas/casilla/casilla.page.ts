import { Component,  } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {IonHeader, IonToolbar, IonTitle, IonContent, IonCheckbox, IonButtons, IonBackButton } from '@ionic/angular';

@Component({
  selector: 'app-casilla',
  templateUrl: './casilla.page.html',
  styleUrls: ['./casilla.page.scss'],
  imports: [FormsModule,IonHeader, IonToolbar, IonTitle, IonContent, IonCheckbox,IonButtons, IonBackButton ]
})
export class CasillaPage  {

  constructor() { }

aceptado: boolean = false;
}
