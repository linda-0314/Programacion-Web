import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonList, 
  IonItem, 
  IonLabel, 
  IonInfiniteScroll, 
  IonInfiniteScrollContent, 
  IonButtons, 
  IonBackButton,
  InfiniteScrollCustomEvent
} from '@ionic/angular';

@Component({
  selector: 'app-infinite-scroll',
  templateUrl: './infinite-scroll.page.html',
  styleUrls: ['./infinite-scroll.page.scss'],
  imports: [
    CommonModule,
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonList, 
    IonItem, 
    IonLabel, 
    IonInfiniteScroll, 
    IonInfiniteScrollContent, 
    IonButtons, 
    IonBackButton
  ]
})
export class InfiniteScrollPage implements OnInit {
  items: string[] = [];

  ngOnInit() {
    this.generarItems();
  }

  generarItems() {
    for (let i = 1; i <= 15; i++) {
      this.items.push(`Elemento #${this.items.length + 1}`);
    }
  }

  cargarMas(event: Event) {
    setTimeout(() => {
      this.generarItems();
      (event as InfiniteScrollCustomEvent).target.complete();
    }, 1500);
  }
}