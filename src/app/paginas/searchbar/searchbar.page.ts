import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonSearchbar, 
  IonList, 
  IonItem, 
  IonLabel, 
  IonButtons, 
  IonBackButton 
} from '@ionic/angular';

@Component({
  selector: 'app-searchbar',
  templateUrl: './searchbar.page.html',
  styleUrls: ['./searchbar.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonSearchbar, 
    IonList, 
    IonItem, 
    IonLabel, 
    IonButtons, 
    IonBackButton
  ]
})
export class SearchbarPage {
  termino: string = '';
  elementos: string[] = ['Manzana', 'Pera', 'Uva', 'Plátano', 'Naranja', 'Fresa', 'Mango'];

  filtrar(): string[] {
    if (!this.termino) {
      return this.elementos;
    }
    return this.elementos.filter(item => 
      item.toLowerCase().includes(this.termino.toLowerCase())
    );
  }
}