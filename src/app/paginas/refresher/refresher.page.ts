import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonRefresher, 
  IonRefresherContent, 
  IonList, 
  IonItem, 
  IonLabel, 
  IonButtons, 
  IonBackButton,
  RefresherCustomEvent
} from '@ionic/angular';

@Component({
  selector: 'app-refresher',
  templateUrl: './refresher.page.html',
  styleUrls: ['./refresher.page.scss'],
  imports: [
    CommonModule,
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonRefresher, 
    IonRefresherContent, 
    IonList, 
    IonItem, 
    IonLabel, 
    IonButtons, 
    IonBackButton
  ]
})
export class RefresherPage {
  items: string[] = ['Elemento 1', 'Elemento 2', 'Elemento 3'];

  refrescar(event: Event) {
    setTimeout(() => {
      this.items = Array.from({ length: 5 }, (_, i) => `Elemento actualizado ${i + 1}`);
      (event as RefresherCustomEvent).target.complete();
    }, 2000);
  }
}