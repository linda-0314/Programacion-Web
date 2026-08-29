import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface OperacionHistorial {
  numero1: number;
  operacion: string;
  numero2: number;
  resultado: number;
  fecha: Date;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  numero1: number | null = null;
  operacion: string = '+';
  numero2: number | null = null;
  resultado: number | null = null;

  historial: OperacionHistorial[] = [];

  operar() {
    if (this.numero1 === null || this.numero2 === null) {
      alert('Por favor, ingresa ambos números.');
      return;
    }

    let res = 0;
    switch (this.operacion) {
      case '+': res = this.numero1 + this.numero2; break;
      case '-': res = this.numero1 - this.numero2; break;
      case '*': res = this.numero1 * this.numero2; break;
      case '/': 
        if (this.numero2 === 0) {
          alert('No se puede dividir entre cero.');
          return;
        }
        res = this.numero1 / this.numero2; 
        break;
    }

    this.resultado = res;

    this.historial.unshift({
      numero1: this.numero1,
      operacion: this.operacion,
      numero2: this.numero2,
      resultado: res,
      fecha: new Date()
    });
  }
}