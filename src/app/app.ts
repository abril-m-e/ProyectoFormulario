import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TablaCompras } from './tabla-compras/tabla-compras'; // 👈 Importar componente

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, TablaCompras], // 👈 Agregar TablaCompras
  styleUrl: './app.css'
})
export class App {

  miFormulario: FormGroup;
  tablaVisible = false; // 👈 Controla si la tabla se muestra

  constructor(private fb: FormBuilder) {
    this.miFormulario = this.fb.group({
      nombreLista: ['', Validators.required],
      items: this.fb.array([])
    });
  }

  get listaItems() {
    return this.miFormulario.get('items') as FormArray;
  }

  agregarItem() {
    const nuevoGrupo = this.fb.group({
      producto: ['', Validators.required],
      descripcion: ['', Validators.required],
      cantidad: [1, [Validators.required, Validators.min(1)]]
    });
    this.listaItems.push(nuevoGrupo);
  }

  eliminarItem(indice: number) {
    this.listaItems.removeAt(indice);
  }

  mostrarTabla() {           // 👈 Solo muestra la tabla, sin navegar
    this.tablaVisible = true;
  }
}