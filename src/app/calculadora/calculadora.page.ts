import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonList, 
  IonItem, 
  IonLabel, 
  IonInput, 
  IonSelect, 
  IonSelectOption, 
  IonButton, 
  IonListHeader, 
  IonNote 
} from '@ionic/angular';

interface HistorialItem {
  numero1: number;
  operacion: string;
  numero2: number;
  resultado: number;
  fecha: Date;
}

@Component({
  selector: 'app-calculadora',
  templateUrl: './calculadora.page.html',
  styleUrls: ['./calculadora.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonInput,
    IonSelect,
    IonSelectOption,
    IonButton,
    IonListHeader,
    IonNote
  ]
})
export class CalculadoraPage implements OnInit {

  numero1: number | null = null;
  numero2: number | null = null;
  operacion: string = '+';
  resultado: number | null = null;
  historial: HistorialItem[] = [];

  constructor() { }

  ngOnInit() {
  }

  operar() {
    if (this.numero1 === null || this.numero2 === null) {
      return;
    }

    const num1 = Number(this.numero1);
    const num2 = Number(this.numero2);
    let res = 0;

    switch (this.operacion) {
      case '+':
        res = num1 + num2;
        break;
      case '-':
        res = num1 - num2;
        break;
      case '*':
        res = num1 * num2;
        break;
      case '/':
        res = num2 !== 0 ? num1 / num2 : 0;
        break;
    }

    this.resultado = res;

    // Guarda los datos desacoplados para alinearse con item.numero1, item.operacion, etc.
    this.historial.unshift({
      numero1: num1,
      operacion: this.operacion,
      numero2: num2,
      resultado: res,
      fecha: new Date()
    });
  }

}