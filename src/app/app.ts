import { Component, signal } from '@angular/core';

interface LugarTuristico {
  id: number;
  nombre: string;
  ciudad: string;
  calificacion: number;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})

export class App {
  lugar: LugarTuristico[] = [];
  nombre: string = '';
  ciudad: string = '';
  calificacion: number | null = null;
  editando: boolean = false;
  idEditando: number | null = null;

  guardar() {
    if (!this.nombre || !this.ciudad || this.calificacion === null || this.calificacion <= 0) return;

    if (this.editando) {
      this.lugar = this.lugar.map(e => e.id === this.idEditando ? {
         id: e.id, 
         nombre: this.nombre, 
         ciudad: this.ciudad,
         calificacion: this.calificacion as number
        } : e);
    } else {
      this.lugar.push({
        id: Date.now(),
        nombre: this.nombre,
        ciudad: this.ciudad,
        calificacion: this.calificacion  as number
      });
    }
    this.limpiar();
  }

  editar(lugar: LugarTuristico) {
      this.nombre = lugar.nombre;
      this.ciudad = lugar.ciudad;
      this.calificacion = lugar.calificacion;
      this.editando = true;
      this.idEditando = lugar.id;
  }

  eliminar(id: number) {
      this.lugar = this.lugar.filter(e => e.id !== id);
      if(this.idEditando === id) {
        this.limpiar();
      }
  }

  limpiar() {    
      this.nombre = '';
      this.ciudad = '';
      this.calificacion = 0;
      this.editando = false;
      this.idEditando = null;
  }
}